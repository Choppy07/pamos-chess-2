/* Đăng nhập online và đồng bộ tiến độ qua Supabase. Không làm gì nếu config.js để trống. */
(function () {
  "use strict";
  const PA = window.PA;
  const COURSE = PA.course.id;
  const LIB = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.118.0/dist/umd/supabase.js";
  const cfg = window.PAMOS_CONFIG || {};
  const url = String(cfg.supabaseUrl || "").trim().replace(/\/+$/, "");
  const key = String(cfg.supabaseKey || "").trim();
  const C = (PA.cloud = { enabled: !!(url || key), state: "off", user: null, isTeacher: false, problem: "", sync: "" });
  if (!C.enabled) return;
  C.state = "loading";
  C.pending = 0;

  let sb = null, timer = null, chain = Promise.resolve();
  const emit = () => { paintGate(); window.dispatchEvent(new CustomEvent("pamos:cloud")); };
  const missing = e => !!e && (e.code === "PGRST202" || /could not find the function/i.test(e.message || ""));
  const fail = msg => { C.state = "error"; C.problem = msg; emit(); };

  /* Chặn trường hợp dán nhầm khóa bí mật. */
  function isSecretKey(k) {
    if (/^sb_secret_/i.test(k)) return true;
    const part = k.split(".")[1];
    if (!part) return false;
    try { return JSON.parse(atob(part.replace(/-/g, "+").replace(/_/g, "/"))).role === "service_role"; }
    catch (err) { return false; }
  }

  const idOf = uid => "hv" + String(uid).toLowerCase().replace(/[^a-z0-9]/g, "");
  const local = () => (C.user ? PA.db().students[idOf(C.user.id)] : null);
  const approvedBefore = id => !!((PA.db().approved || {})[id]);

  /* Trang bài học: che kín cho tới khi người học đã đăng nhập và được giáo viên đồng ý.
     Đây là chặn ở giao diện; phần lưu bài và bảng xếp hạng do máy chủ chặn. */
  const IS_LESSON = /buoi-\d+(\.html)?$/.test(location.pathname);
  function paintGate() {
    if (!IS_LESSON) return;
    const me = PA.me();
    const open = C.state === "ready" || (C.state === "loading" && !!me && approvedBefore(me.id));
    let gate = document.getElementById("gate");
    document.documentElement.classList.toggle("locked", !open);
    if (open) { if (gate) gate.remove(); return; }
    if (!gate) {
      gate = document.createElement("div"); gate.id = "gate"; gate.setAttribute("role", "dialog");
      gate.innerHTML = '<div class="panel"><h2></h2><p></p><a class="pill primary big" href="index.html">Về trang đăng nhập</a></div>';
      document.body.appendChild(gate);
    }
    const text = {
      loading: ["⏳ Đang kiểm tra…", "Đợi một chút nhé."],
      pending: ["🕒 Đang chờ giáo viên đồng ý", "Tài khoản của bạn chưa được duyệt nên chưa xem được bài học."],
      needProfile: ["🐣 Còn một bước", "Hãy chọn avatar ở trang chủ rồi quay lại học."],
      error: ["⚠️ Chưa vào được", C.problem]
    }[C.state] || ["🔐 Bạn chưa đăng nhập", "Đăng nhập để xem bài học."];
    gate.querySelector("h2").textContent = text[0];
    gate.querySelector("p").textContent = text[1];
    gate.querySelector("a").hidden = C.state === "loading";
  }
  const isDirty = id => !!((PA.db().dirty || {})[id]);
  const markDirty = id => PA.update(db => { db.dirty = db.dirty || {}; db.dirty[id] = (db.dirty[id] || 0) + 1; });

  function setSync(state) {
    C.sync = state;
    const box = document.getElementById("sync");
    if (!box) return;
    const map = { saved: ["☁️", "Đã lưu online"], saving: ["⏳", "Đang lưu"], unsaved: ["⚠️", "Chưa lưu online"] }[state];
    box.hidden = !map;
    if (map) { box.className = "sync " + state; box.innerHTML = "<i>" + map[0] + "</i><span>" + map[1] + "</span>"; box.title = map[1]; }
  }

  const toRow = s => ({ user_id: C.user.id, course: COURSE, name: s.name, animal: s.animal, color: s.color, goal: s.goal, data: { ans: s.ans, days: s.days, drill: s.drill, duels: s.duels || {}, created: s.created, pt: s.pt || 0 } });
  const fromRow = r => {
    const d = r.data && typeof r.data === "object" ? r.data : {};
    return PA.sanitize({ name: r.name, animal: r.animal, color: r.color, goal: r.goal, ans: d.ans, days: d.days, drill: d.drill, duels: d.duels, created: d.created, pt: d.pt }, idOf(r.user_id));
  };
  async function fetchRow() {
    const { data, error } = await sb.from("progress").select("*").eq("user_id", C.user.id).eq("course", COURSE).maybeSingle();
    if (error) throw error;
    return data;
  }

  /* Đẩy lên: luôn đọc bản trên máy chủ, gộp, rồi mới ghi để không đè mất bài làm ở máy khác. */
  async function doPush() {
    if (!sb || !C.user || C.state === "pending") return false;
    const uid = C.user.id, id = idOf(uid);
    if (!local()) return true;
    const rev = (PA.db().dirty || {})[id] || 0;
    try {
      setSync("saving");
      const row = await fetchRow();
      if (!C.user || C.user.id !== uid) return false;
      if (row) PA.update(db => { if (db.students[id]) db.students[id] = PA.merge(db.students[id], fromRow(row)); });
      const { error } = await sb.from("progress").upsert(toRow(local()), { onConflict: "user_id,course" });
      if (error) throw error;
      let clean = false;
      PA.update(db => { if (db.dirty && (db.dirty[id] || 0) === rev) { delete db.dirty[id]; clean = true; } });
      if (clean || !isDirty(id)) setSync("saved"); else schedule(800);
      return true;
    } catch (err) {
      /* Bị giáo viên khóa giữa chừng thì quay về màn chờ, không thử gửi lại mãi. */
      if (!C.isTeacher && (await isApproved().catch(() => true)) === false) { hold(id); return false; }
      C.problem = (err && err.message) || "Không kết nối được máy chủ";
      setSync("unsaved"); schedule(15000);
      return false;
    }
  }
  const push = () => (chain = chain.then(doPush, doPush));
  function schedule(ms) { clearTimeout(timer); timer = setTimeout(push, ms); }

  PA.onChange = () => {
    if (!C.user || !local() || C.state === "pending") return;
    markDirty(idOf(C.user.id)); setSync("saving"); schedule(1200);
  };

  function signedOut() {
    C.user = null; C.isTeacher = false; C.state = "signedOut";
    clearTimeout(timer); setSync("");
    PA.update(db => { db.current = null; });
    emit();
  }

  /* Hỏi máy chủ xem tài khoản đã được đồng ý chưa. Chưa chạy duyet-thanh-vien.sql thì ai cũng vào được như cũ. */
  async function isApproved() {
    const { data, error } = await sb.rpc("my_access");
    if (error) { if (missing(error)) return true; throw error; }
    return data === true;
  }
  function hold(id) {
    clearTimeout(timer); setSync("");
    PA.update(db => { db.current = null; if (db.approved) delete db.approved[id]; });
    C.state = "pending"; emit();
  }

  async function enter(user) {
    C.user = user; C.problem = "";
    const id = idOf(user.id), cached = !!PA.db().students[id] && approvedBefore(id);
    PA.update(db => { db.current = cached ? id : null; });
    C.isTeacher = !!(PA.db().teacher || {})[id];
    if (cached) { C.state = "ready"; emit(); }
    try {
      const t = await sb.from("teachers").select("user_id").eq("user_id", user.id).maybeSingle();
      if (t.error) throw t.error;
      C.isTeacher = !!t.data;
      PA.update(db => { db.teacher = db.teacher || {}; db.teacher[id] = C.isTeacher; });
      if (!C.isTeacher && !(await isApproved())) { hold(id); return; }
      PA.update(db => { db.approved = db.approved || {}; db.approved[id] = true; });
      if (C.isTeacher) await C.listMembers().catch(() => {});
      const row = await fetchRow();
      if (row) {
        const remote = fromRow(row);
        PA.update(db => { db.students[id] = db.students[id] ? PA.merge(db.students[id], remote) : remote; db.current = id; });
        C.state = "ready";
        if (isDirty(id)) push(); else setSync("saved");
      } else if (local()) {
        C.state = "ready"; markDirty(id); push();
      } else C.state = "needProfile";
      emit();
    } catch (err) {
      C.problem = (err && err.message) || "Không kết nối được máy chủ";
      if (cached) { setSync("unsaved"); schedule(15000); emit(); } else fail("Đăng nhập được nhưng không đọc được dữ liệu: " + C.problem);
    }
  }

  const friendly = msg => /invalid login credentials/i.test(msg) ? "Email hoặc mật khẩu chưa đúng."
    : /email not confirmed/i.test(msg) ? "Tài khoản chưa được xác nhận. Hãy nhờ giáo viên kiểm tra."
    : /fetch|network/i.test(msg) ? "Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại."
    : "Không đăng nhập được: " + msg;

  C.signIn = async (email, password) => {
    if (!sb) return "Chưa kết nối được máy chủ đăng nhập.";
    try {
      const { data, error } = await sb.auth.signInWithPassword({ email: email.trim(), password });
      if (error) return friendly(error.message);
      await enter(data.user);
      return "";
    } catch (err) { return friendly(String((err && err.message) || err)); }
  };
  const friendlySignUp = msg => /already (been )?registered/i.test(msg) ? "Email này đã đăng ký rồi. Hãy bấm “Đăng nhập”."
    : /signups? (are |is )?(not allowed|disabled)/i.test(msg) ? "Lớp đang đóng đăng ký. Hãy hỏi giáo viên."
    : /not authorized|error sending/i.test(msg) ? "Máy chủ không gửi được email xác nhận. Hãy báo giáo viên."
    : /rate limit|too many|only request this after/i.test(msg) ? "Có quá nhiều lượt đăng ký trong thời gian ngắn. Đợi một lúc rồi thử lại."
    : /email.*invalid|invalid.*email|validate email/i.test(msg) ? "Email chưa hợp lệ. Hãy kiểm tra lại."
    : /password/i.test(msg) ? "Máy chủ chưa nhận mật khẩu này. Hãy đặt mật khẩu dài và khó đoán hơn."
    : /fetch|network/i.test(msg) ? "Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại."
    : "Không đăng ký được: " + msg;

  /* Trả về { error } hoặc { notice }; trả về {} khi đã tạo tài khoản và đăng nhập luôn. */
  C.signUp = async (email, password) => {
    if (!sb) return { error: "Chưa kết nối được máy chủ đăng ký." };
    try {
      const { data, error } = await sb.auth.signUp({ email: email.trim(), password });
      if (error) return { error: friendlySignUp(error.message) };
      /* Không có phiên đăng nhập nghĩa là máy chủ đang bật "Confirm email". */
      if (!data || !data.session) return { notice: "Chưa vào được ngay vì máy chủ đang yêu cầu xác nhận email. Nếu không nhận được thư, hãy báo giáo viên. Nếu email này đã đăng ký rồi, hãy bấm “Đăng nhập”." };
      await enter(data.session.user);
      return {};
    } catch (err) { return { error: friendlySignUp(String((err && err.message) || err)) }; }
  };

  /* Trả về false nếu còn bài chưa đẩy lên được và chưa ép đăng xuất. */
  C.signOut = async force => {
    const id = C.user ? idOf(C.user.id) : null;
    if (id && isDirty(id)) await push();
    const unsaved = !!(id && isDirty(id));
    if (unsaved && !force) return false;
    try { if (sb) await sb.auth.signOut({ scope: "local" }); } catch (err) { /* vẫn đăng xuất trên máy này */ }
    /* Máy dùng chung: xóa bản lưu tạm nếu máy chủ đã giữ đủ. Còn bài chưa đẩy thì giữ lại cho lần sau. */
    if (id && !unsaved) PA.update(db => { delete db.students[id]; if (db.teacher) delete db.teacher[id]; if (db.approved) delete db.approved[id]; });
    signedOut();
    return true;
  };
  C.createProfile = info => {
    if (!C.user) return;
    const id = idOf(C.user.id), now = Date.now();
    PA.update(db => { db.students[id] = PA.sanitize({ name: info.name.trim(), animal: info.animal, color: info.color, goal: info.goal, created: now, pt: now, ans: {}, days: {} }, id); db.current = id; });
    C.state = "ready"; markDirty(id); push();
  };
  C.changePassword = async password => {
    const { error } = await sb.auth.updateUser({ password });
    return error ? "Chưa đổi được mật khẩu: " + error.message : "";
  };
  C.recheck = () => (C.user ? enter(C.user) : Promise.resolve());
  /* Giáo viên: danh sách tài khoản (null nếu chưa chạy SQL duyệt) và đồng ý / khóa. */
  C.listMembers = async () => {
    const { data, error } = await sb.rpc("list_members");
    if (error) { if (missing(error)) return null; throw error; }
    C.pending = (data || []).filter(m => !m.approved).length;
    return data || [];
  };
  C.setApproval = async (uid, ok) => {
    const { error } = await sb.rpc("set_approval", { p_user: uid, p_ok: ok });
    if (error) throw error;
  };
  C.listClass = async () => {
    const { data, error } = await sb.from("progress").select("*").eq("course", COURSE).order("name", { ascending: true });
    if (error) throw error;
    return (data || []).map(r => Object.assign(fromRow(r), { updatedAt: r.updated_at, mine: !!C.user && r.user_id === C.user.id }));
  };
  /* Bảng xếp hạng: máy chủ chỉ trả tên, avatar và số câu (hàm class_ranking). */
  C.ranking = async () => {
    const ids = (window.PAMOS_LESSONS || []).reduce((all, l) => all.concat(l.ids), []);
    const { data, error } = await sb.rpc("class_ranking", { p_course: COURSE, p_ids: ids });
    if (error) {
      if (error.code === "PGRST202" || /could not find the function/i.test(error.message)) throw new Error("Bảng xếp hạng chưa được bật. Giáo viên cần chạy đoạn SQL mới trên Supabase.");
      throw error;
    }
    return (data || []).map(r => ({ name: String(r.name || "").slice(0, 24), animal: String(r.animal), color: String(r.color), first: Number(r.first_correct) || 0, now: Number(r.now_correct) || 0, done: Number(r.done) || 0, mine: !!r.is_me }));
  };
  C.flush = () => (C.user && isDirty(idOf(C.user.id)) ? push() : Promise.resolve(true));
  C.paintSync = () => setSync(C.sync);

  window.addEventListener("online", () => C.flush());
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") C.flush(); });

  function loadLib() {
    if (window.supabase && window.supabase.createClient) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = LIB; s.onload = resolve; s.onerror = () => reject(new Error("lib"));
      document.head.appendChild(s);
    });
  }

  paintGate();
  if (isSecretKey(key)) { fail("config.js đang chứa SECRET KEY. Gỡ ngay, vào Supabase thu hồi khóa đó, rồi dùng Publishable key."); return; }
  if (!/^https:\/\/[^\s/]+$/.test(url) || !key) { fail("config.js chưa điền đúng: cần cả supabaseUrl (https://...) và supabaseKey."); return; }

  loadLib().then(async () => {
    sb = window.supabase.createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false, storageKey: "pamos-auth" } });
    sb.auth.onAuthStateChange(event => { if (event === "SIGNED_OUT" && C.user) setTimeout(signedOut, 0); });
    const { data } = await sb.auth.getSession();
    if (data && data.session) await enter(data.session.user); else signedOut();
  }).catch(() => {
    if (PA.me()) { C.state = "ready"; C.problem = "Không tải được thư viện đăng nhập"; setSync("unsaved"); emit(); }
    else fail("Không tải được thư viện đăng nhập. Kiểm tra mạng rồi tải lại trang.");
  });
})();
