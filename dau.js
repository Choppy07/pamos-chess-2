/* Thẻ Đấu (đấu với máy): bạn chạm quân để đi, máy là Stockfish 16 chạy ngay trong trình duyệt. */
(function () {
  "use strict";
  const PA = window.PA, el = PA.el;
  /* Nút "Đấu máy từ thế này" ở bài học mở index.html?fen=…&tu=…#dau. Đọc xong thì gỡ khỏi địa chỉ. */
  const params = new URLSearchParams(location.search);
  if (params.has("fen")) history.replaceState(null, "", location.pathname + location.hash);
  const eloName = elo => (elo ? "Elo " + elo : "Mạnh nhất");
  const lower = (x, y) => ((x || 9999) <= (y || 9999) ? x : y);
  const newId = () => "d" + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36);
  /* Giao diện bàn cờ: "vui" (như các bài học) hoặc "hiepsi" (đá cẩm thạch). Nhớ theo máy. */
  const SKINS = [["vui", "<span class='ic'>🌿 </span>Vui tươi"], ["hiepsi", "<span class='ic'>🛡️ </span>Hiệp sĩ"]];
  let skin = "vui";
  try { if (localStorage.getItem("pamos-ban-co") === "hiepsi") skin = "hiepsi"; } catch (err) { /* dùng mặc định */ }
  /* Đồng hồ: số giây mỗi bên, 0 = không tính giờ. Chọn cho ván sau, nhớ theo máy. */
  const TIMES = [[600, "<span class='ic'>⏱️ </span>10 phút"], [0, "Không giờ"]];
  let pref = 600;
  try { if (localStorage.getItem("pamos-dau-gio") === "0") pref = 0; } catch (err) { /* dùng mặc định */ }
  const pieceOf = code => (skin === "hiepsi" ? PA.knightSVG(code) : PA.pieceSVG(code));
  const dress = b => { b.classList.toggle("marble", skin === "hiepsi"); b.style.backgroundImage = skin === "hiepsi" ? PA.marbleBoard() : ""; };
  function put(sq, code) {
    const p = sq.querySelector(".pc"), key = code ? skin + code : "";
    if ((p.dataset.code || "") === key) return;
    p.dataset.code = key;
    p.innerHTML = code ? pieceOf(code) : "";
    p.style.animationDelay = code ? (-Math.random() * 6).toFixed(2) + "s" : "";
    p.className = "pc" + (code ? " on " + (code === code.toUpperCase() ? "w" : "b") : "");
  }
  /* Bản 16 một luồng: cho đặt thẳng mức Elo (UCI_Elo). Dùng hàm lượng giá cổ điển để khỏi tải mạng NNUE 40 MB. */
  const ENGINE_BASE = "https://cdn.jsdelivr.net/npm/stockfish@16.0.0/src/stockfish-nnue-16-single";
  const FILES = "abcdefgh";
  const START = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
  /* elo = 0: không giới hạn sức máy */
  const LEVELS = [
    { name: "Elo 1800", elo: 1800, go: "movetime 1000" },
    { name: "Elo 1850", elo: 1850, go: "movetime 1000" },
    { name: "Elo 1900", elo: 1900, go: "movetime 1000" },
    { name: "Elo 2100", elo: 2100, go: "movetime 1000" },
    { name: "Elo 2300", elo: 2300, go: "movetime 1200" },
    { name: "Elo 2500", elo: 2500, go: "movetime 1500" },
    { name: "Mạnh nhất", elo: 0, go: "movetime 2500" }
  ];
  /* Mỗi học viên một ván riêng, vì nhiều bạn có thể dùng chung một máy. */
  const makeStore = id => ({
    read() { try { return JSON.parse(localStorage.getItem("pamos-dau-" + id)) || {}; } catch (err) { return {}; } },
    write(v) { try { localStorage.setItem("pamos-dau-" + id, JSON.stringify(v)); } catch (err) { /* không lưu được thì thôi */ } }
  });

  /* ---------- Máy cờ ---------- */
  const engine = (() => {
    let w = null, up = false, ready = null, done = null, lose = null, chain = Promise.resolve(), lines = [], looking = false;
    function boot() {
      if (ready) return ready;
      ready = new Promise((ok, fail) => {
        const dead = () => { clearTimeout(timer); if (w) w.terminate(); w = null; up = false; ready = null; done = null; chain = Promise.resolve(); const err = new Error("engine"); fail(err); if (lose) lose(err); lose = null; };
        const timer = setTimeout(dead, 30000);
        try {
          const code = 'importScripts("' + ENGINE_BASE + '.js");';
          w = new Worker(URL.createObjectURL(new Blob([code], { type: "application/javascript" })) + "#" + encodeURIComponent(ENGINE_BASE + ".wasm"));
        } catch (err) { setTimeout(dead, 0); return; }   // đợi ready gán xong rồi mới xóa, để lần sau thử lại được
        w.onerror = dead;
        w.onmessage = e => {
          const line = String(e.data);
          if (line === "uciok") { clearTimeout(timer); w.postMessage("setoption name Use NNUE value false"); up = true; ok(); }
          else if (line.indexOf("info") === 0) {   // điểm và nước đầu của từng phương án (dùng cho khai cuộc)
            const m = / multipv (\d+) score (cp|mate) (-?\d+) .* pv (\S+)/.exec(line);
            if (m && !/bound/.test(line)) lines[m[1] - 1] = { cp: m[2] === "cp" ? +m[3] : (m[3] > 0 ? 100000 : -100000), move: m[4] };
          } else if (line.indexOf("bestmove") === 0 && done) { const cb = done; done = null; cb(line.split(" ")[1]); }
        };
        w.postMessage("uci");
      });
      return ready;
    }
    return {
      boot,
      isUp: () => up,
      /* Các lượt nghĩ xếp hàng: lượt sau chỉ gửi khi máy đã trả xong lượt trước. */
      /* book: chọn ngẫu nhiên một trong các nước tốt gần bằng nhau, cho khai cuộc đàng hoàng mà không lặp. */
      best(position, elo, go, book) {
        const run = chain.then(boot).then(() => new Promise((ok, no) => {
          lines = []; lose = no; looking = false;
          done = !book ? ok : u => {
            const top = lines.filter(x => x && lines[0] && x.cp >= lines[0].cp - 30);
            ok(top.length ? top[Math.floor(Math.random() * top.length)].move : u);
          };
          w.postMessage("setoption name MultiPV value " + (book ? 3 : 1));
          w.postMessage("setoption name UCI_LimitStrength value " + (elo ? "true" : "false"));
          if (elo) w.postMessage("setoption name UCI_Elo value " + elo);
          w.postMessage(position);
          w.postMessage("go " + go);
        }));
        chain = run.catch(() => {});
        return run;
      },
      /* Chấm một thế cờ: nước tốt nhất và cơ hội thắng (0–100) của bên đang đến lượt. */
      look(position, ms) {
        const run = chain.then(boot).then(() => new Promise((ok, no) => {
          lines = []; lose = no; looking = true;
          done = u => { const cp = lines[0] ? lines[0].cp : 0; ok({ move: u, win: Math.abs(cp) >= 100000 ? (cp > 0 ? 100 : 0) : 100 / (1 + Math.exp(-0.00368208 * cp)) }); };
          ["setoption name MultiPV value 1", "setoption name UCI_LimitStrength value false", position, "go movetime " + ms].forEach(m => w.postMessage(m));
        }));
        chain = run.catch(() => {});
        return run;
      },
      stop() { if (w && done && !looking) w.postMessage("stop"); }
    };
  })();

  /* Dựng một lần rồi giữ lại: trang chủ vẽ lại (đổi thẻ, đồng bộ) không làm mất ván đang chơi. */
  let view = null, owner = null;
  PA.viewDuel = s => {
    if (!view || owner !== s.id) { if (view && view.stop) view.stop(); engine.stop(); owner = s.id; view = build(makeStore(s.id), s.id); params.delete("fen"); params.delete("tu"); }
    else if (view.refresh) view.refresh();   // có thể vừa nhận ván từ máy khác
    return view.node;
  };

  function build(store, sid) {
  const box = el("section", "stack wide");
  if (typeof Chess !== "function") { box.appendChild(el("p", "tip", "Không tải được thư viện cờ vua. Hãy kiểm tra kết nối mạng rồi tải lại trang.")); return { node: box }; }

  /* ---------- Trạng thái ván ---------- */
  const validFen = f => f && new Chess().validate_fen(f).valid;
  const saved = store.read();
  const asked = validFen(params.get("fen")) ? params.get("fen") : null;
  const resume = saved.start && validFen(saved.start) && (!asked || (saved.start === asked && (saved.moves || []).length));
  let startFen = resume ? saved.start : asked || START;
  let level = LEVELS.findIndex(l => l.elo === saved.elo);
  if (level < 0) level = LEVELS.findIndex(l => l.elo === 1900);
  let me = resume ? saved.me : null;           // "w" | "b" | null khi chưa chọn
  let game = new Chess(startFen), flipped = me === "b", picked = null, token = 0, thinking = false, over = false, resigned = false, failed = false, hint = null;
  if (resume) (saved.moves || []).forEach(u => play(u));
  /* gid: mã ván để ghi thành tích; low: mức thấp nhất đã dùng trong ván; help: số lần gợi ý và đi lại */
  let gid = resume ? saved.gid || (me && !game.game_over() ? newId() : null) : null, low = resume && Number.isInteger(saved.low) ? saved.low : LEVELS[level].elo, help = (resume && Number(saved.help)) || 0;

  /* tc: giây mỗi bên của ván này; left: mili giây còn lại; run: bên đang bị trừ giờ; flag: bên hết giờ */
  let tc = (resume && me && Number(saved.tc)) || 0, flag = (resume && me && saved.flag) || null, run = null, since = Date.now(), savedAt = 0;
  let left = tc && saved.left ? { w: Number(saved.left.w) || 0, b: Number(saved.left.b) || 0 } : { w: tc * 1000, b: tc * 1000 };

  function play(u) { return game.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || "q" }); }
  const uciList = () => game.history({ verbose: true }).map(m => m.from + m.to + (m.promotion || ""));
  const position = () => "position fen " + startFen + (uciList().length ? " moves " + uciList().join(" ") : "");
  const myMoves = () => Math.floor((game.history().length + (startFen.split(" ")[1] === me ? 1 : 0)) / 2);
  const persist = () => store.write(resigned ? { elo: LEVELS[level].elo } : { start: startFen, me, elo: LEVELS[level].elo, moves: uciList(), gid, low, help, tc, left, flag });

  /* ---------- Giao diện ---------- */
  const back = params.get("tu");
  box.appendChild(el("h2", null, "⚔️ Đấu với máy"));
  box.appendChild(el("p", null, "Chạm vào quân của bạn rồi chạm ô muốn đi. Ván này không tính sao."));
  if (back && /^buoi-\d+\.html$/.test(back)) box.appendChild(el("p")).appendChild(el("a", "back", "← Về bài đang học")).setAttribute("href", back);

  const panel = el("div", "panel"); box.appendChild(panel);
  const row = (label) => { const r = el("div", "ctl center"); r.setAttribute("role", "group"); r.setAttribute("aria-label", label); panel.appendChild(r); return r; };
  const button = (host, text, fn, cls) => { const b = el("button", "pill" + (cls ? " " + cls : ""), text); b.type = "button"; b.addEventListener("click", fn); host.appendChild(b); return b; };

  const levelRow = row("Chọn độ khó"); levelRow.classList.add("dau-levels");
  const levelButtons = LEVELS.map((lv, i) => button(levelRow, lv.name, () => { level = i; low = me && !over ? lower(low, lv.elo) : low; persist(); paintLevels(); paintBars(); }, "small"));
  const paintLevels = () => levelButtons.forEach((b, i) => { b.classList.toggle("primary", i === level); b.setAttribute("aria-pressed", String(i === level)); });

  /* Giờ và giao diện nằm chung một dòng, kể cả trên điện thoại. */
  const opts = el("div", "dau-opts"); panel.appendChild(opts);
  const timeRow = row("Chọn thời gian"), skinRow = row("Chọn giao diện bàn cờ"); opts.append(timeRow, skinRow);
  const timeButtons = TIMES.map(([sec, name]) => button(timeRow, name, () => {
    pref = sec; try { localStorage.setItem("pamos-dau-gio", String(sec)); } catch (err) { /* không lưu được thì thôi */ }
    if (me && !over) { if (myMoves()) PA.toast("Ván đang đánh giữ nguyên giờ. Ván sau sẽ theo lựa chọn mới."); else { setClock(); persist(); } }
    paintTimes(); paintBars();
  }, "small"));
  const paintTimes = () => timeButtons.forEach((b, i) => { const on = TIMES[i][0] === pref; b.classList.toggle("primary", on); b.setAttribute("aria-pressed", String(on)); });

  const skinButtons = SKINS.map(([key, name]) => button(skinRow, name, () => {
    skin = key; try { localStorage.setItem("pamos-ban-co", key); } catch (err) { /* không lưu được thì thôi */ }
    paintSkin(); draw(); repaint();
  }, "small"));
  function paintSkin() {
    skinButtons.forEach((b, i) => { const on = SKINS[i][0] === skin; b.classList.toggle("primary", on); b.setAttribute("aria-pressed", String(on)); });
    table.classList.toggle("marble", skin === "hiepsi"); dress(boardEl);
  }

  const status = el("p", "dau-status"); status.setAttribute("aria-live", "polite"); panel.appendChild(status);
  status.addEventListener("click", () => { if (failed) reply(); });
  const card = el("div", "dau-card"); card.hidden = true; panel.appendChild(card);
  const pick = row("Chọn màu quân");
  button(pick, "⚪ Tôi cầm Trắng", () => begin("w"), "big primary");
  button(pick, "⚫ Tôi cầm Đen", () => begin("b"), "big primary");
  button(pick, "🎲 Ngẫu nhiên", () => begin(Math.random() < 0.5 ? "w" : "b"), "big");

  /* Hai thanh tên người chơi, kèm đồng hồ nếu ván có tính giờ. */
  const table = el("div", "dau-table"), barTop = el("div", "dau-bar"), boardEl = el("div", "board dau-board"), barBot = el("div", "dau-bar");
  table.append(barTop, boardEl, barBot); panel.appendChild(table);
  function paintBars() {
    const s = PA.db().students[sid] || {}, mine = me || "w", dot = c => '<i class="' + c + '" title="' + (c === "w" ? "Trắng" : "Đen") + '"></i>' + ((me ? tc : pref) ? '<span class="clk" role="timer" data-side="' + c + '"></span>' : "");
    const bot = '<span class="ava">' + pieceOf(mine === "w" ? "n" : "N") + "</span><b>Máy cờ</b><small>(" + (LEVELS[level].elo || LEVELS[level].name) + ")</small>" + dot(mine === "w" ? "b" : "w");
    const you = '<span class="ava">' + PA.avatarOf(s) + "</span><b>" + PA.esc(s.name || "Bạn") + "</b>" + dot(mine);
    const youTop = flipped === (mine === "w");
    barTop.innerHTML = youTop ? you : bot; barBot.innerHTML = youTop ? bot : you;
    const turn = me && !over ? (game.turn() === mine) === youTop : null;
    barTop.classList.toggle("on", turn === true); barBot.classList.toggle("on", turn === false);
    paintClock();
  }

  /* ---------- Đồng hồ ---------- */
  const clockText = ms => { const t = Math.max(0, ms), s = t < 20000 ? Math.floor(t / 100) / 10 : Math.ceil(t / 1000); return Math.floor(s / 60) + ":" + (t < 20000 ? s.toFixed(1).padStart(4, "0") : String(s % 60).padStart(2, "0")); };
  function paintClock() {
    table.querySelectorAll(".clk").forEach(n => {
      const ms = me ? left[n.dataset.side] : pref * 1000, text = clockText(ms);
      if (n.textContent !== text) n.textContent = text;
      n.classList.toggle("low", ms < 30000);
    });
  }
  function setClock() { tc = pref; left = { w: tc * 1000, b: tc * 1000 }; run = null; flag = null; since = Date.now(); }
  /* Trừ thời gian vừa qua cho bên đang nghĩ, rồi xác định bên tiếp theo. Gọi ngay sau mỗi nước đi và theo nhịp. */
  function settle() {
    const now = Date.now();
    /* Khoảng trống dài là do máy ngủ hoặc khóa màn hình: coi như tạm dừng. */
    if (run) left[run] = Math.max(0, left[run] - Math.min(3000, now - since));
    since = now;
    run = tc && me && !over && !failed && box.isConnected && game.history().length >= 2 && (game.turn() === me || engine.isUp()) ? game.turn() : null;
  }
  function beat() {
    if (!tc || !me || over) return;
    settle();
    if (run && left[run] <= 0) { flagDown(run); return; }
    paintClock();
    if (run && since - savedAt > 5000) { savedAt = since; persist(); }
  }
  const saveClock = () => { if (tc && me && !over) { settle(); persist(); } };
  const beatTimer = setInterval(beat, 200);
  window.addEventListener("pagehide", saveClock);
  /* Bên còn giờ phải đủ quân để có thể chiếu hết, nếu không thì hòa. */
  function canMate(color) {
    const own = [].concat(...game.board()).filter(p => p && p.color === color && p.type !== "k").map(p => p.type);
    return own.length > 1 || own.some(t => t === "p" || t === "r" || t === "q");
  }
  function flagDown(side) {
    token++; engine.stop(); thinking = false; over = true; run = null; flag = side; left[side] = 0; picked = null; hint = null; promo.hidden = true;
    persist(); finish(!canMate(side === "w" ? "b" : "w") ? "d" : side === me ? "l" : "w", "gio"); draw();
  }
  const promo = row("Chọn quân phong cấp"); promo.hidden = true;
  const ctl = row("Điều khiển ván đấu");
  const bUndo = button(ctl, "↶ Đi lại", undo), bHint = button(ctl, "💡 Gợi ý", askHint);
  button(ctl, "🔄 Xoay bàn", () => { flipped = !flipped; buildBoard(); draw(); });
  /* Đang đánh dở thì phải bấm hai lần, để bấm nhầm không mất ván. */
  function twice(b, ask, fn) {
    const label = b.innerHTML; let timer = 0;
    const calm = () => { clearTimeout(timer); timer = 0; b.innerHTML = label; };
    b.addEventListener("click", () => { if (timer || !me || over || !myMoves()) { calm(); fn(); return; } b.innerHTML = ask; timer = setTimeout(calm, 3500); });
  }
  const none = () => {};
  const bResign = button(ctl, "🏳️ Đầu hàng", none, "danger"), bNew = button(ctl, "✨ Ván mới", none), bAgain = button(ctl, "⟲ Lại từ thế này", none);
  twice(bNew, "✨ Bỏ ván này?", () => reset(START));
  twice(bAgain, "⟲ Bỏ ván này?", () => reset(startFen));
  twice(bResign, "🏳️ Thua thật nhé?", () => { if (over || !me) return; token++; engine.stop(); thinking = false; failed = false; over = true; resigned = true; picked = null; hint = null; promo.hidden = true; run = null; store.write({ elo: LEVELS[level].elo }); draw(); keep("l", "xin"); });
  const list = el("p", "dau-moves"); panel.appendChild(list);
  panel.appendChild(el("p", "src dau-note", "Đồng hồ bắt đầu chạy khi mỗi bên đã đi một nước; rời thẻ Đấu thì tạm dừng. 6 nước đầu máy đi khai cuộc bài bản, sau đó chơi theo mức bạn chọn. Elo do máy cờ Stockfish tự ước lượng, có thể lệch so với Elo thi đấu thật."));

  let sqs = {};
  function buildBoard() {
    boardEl.textContent = ""; sqs = {};
    for (let row = 0; row < 8; row++) for (let col = 0; col < 8; col++) {
      const c = flipped ? 7 - col : col, r = flipped ? row : 7 - row, name = FILES[c] + (r + 1);
      const b = el("button"); b.type = "button";
      b.className = "sq " + ((c + r) % 2 === 0 ? "d" : "l");
      b.innerHTML = (col === 0 ? '<span class="lab lr">' + (r + 1) + "</span>" : "") + (row === 7 ? '<span class="lab lf">' + FILES[c] + "</span>" : "") + '<span class="pc"></span>';
      b.addEventListener("click", () => tap(name));
      boardEl.appendChild(b); sqs[name] = b;
    }
  }

  const NAMES = { p: "Tốt", n: "Mã", b: "Tượng", r: "Xe", q: "Hậu", k: "Vua" };
  function result() {
    if (resigned) return "Bạn đã xin thua. Bấm “Ván mới” để chơi lại.";
    if (flag) return !canMate(flag === "w" ? "b" : "w") ? "Hết giờ. Hòa vì bên còn giờ không đủ quân để chiếu hết." : flag === me ? "⏰ Bạn hết giờ. Máy thắng ván này." : "🏆 Máy hết giờ. Bạn thắng!";
    if (game.in_checkmate()) return game.turn() === me ? "Chiếu hết. Máy thắng ván này." : "🏆 Chiếu hết. Bạn thắng!";
    if (game.in_stalemate()) return "Hòa: hết nước đi (pat).";
    if (game.insufficient_material()) return "Hòa: không đủ quân để chiếu hết.";
    if (game.in_threefold_repetition()) return "Hòa: thế cờ lặp lại 3 lần.";
    if (game.in_draw()) return "Hòa: luật 50 nước.";
    return "";
  }

  function draw() {
    const board = game.board(), last = game.history({ verbose: true }).slice(-1)[0];
    const targets = picked ? game.moves({ square: picked, verbose: true }) : [];
    Object.keys(sqs).forEach(name => {
      const p = board[8 - Number(name[1])][FILES.indexOf(name[0])], s = sqs[name], t = targets.find(m => m.to === name);
      put(s, p ? (p.color === "w" ? p.type.toUpperCase() : p.type) : null);
      s.classList.toggle("last", !!last && (name === last.from || name === last.to));
      s.classList.toggle("sel", name === picked);
      s.classList.toggle("tgt", !!t && !p);
      s.classList.toggle("cap", !!t && !!p);
      s.classList.toggle("hint", !!hint && (name === hint.slice(0, 2) || name === hint.slice(2, 4)));
      s.classList.toggle("no", !!p && p.type === "k" && p.color === game.turn() && game.in_check());
      s.setAttribute("aria-label", name + (p ? " " + NAMES[p.type] + (p.color === "w" ? " trắng" : " đen") : " trống"));
    });
    paintBars();
    pick.hidden = !!me;
    if (!me) status.textContent = "Chọn màu quân của bạn để bắt đầu.";
    else if (over) status.textContent = result();
    else if (failed) status.textContent = "⚠️ Không tải được máy cờ. Kiểm tra mạng rồi bấm vào đây để thử lại.";
    else if (thinking) status.textContent = "🤔 Máy đang nghĩ…";
    else status.textContent = (game.in_check() ? "Vua bạn đang bị chiếu! " : "") + "Đến lượt bạn (" + (me === "w" ? "Trắng" : "Đen") + ").";
    bUndo.disabled = !me || !myMoves() || over;
    bHint.disabled = !me || over || thinking || failed;
    bResign.disabled = !me || over;
    bAgain.hidden = startFen === START;
    const h = game.history(), parts = startFen.split(" "), first = parts[1] === "b", no = Number(parts[5]) || 1;
    list.textContent = h.map((san, i) => { const k = i + (first ? 1 : 0), n = no + Math.floor(k / 2); return (k % 2 === 0 ? n + "." : i === 0 ? n + "..." : "") + san; }).join(" ");
  }

  function finishIfOver() {
    if (!game.game_over()) return false;
    over = true; thinking = false;
    const won = game.in_checkmate() && game.turn() !== me;
    const how = game.in_checkmate() ? "mat" : game.in_stalemate() ? "pat" : game.insufficient_material() ? "quan" : game.in_threefold_repetition() ? "lap" : "50";
    finish(won ? "w" : how === "mat" ? "l" : "d", how);
    return true;
  }
  function finish(r, how) {
    keep(r, how);
    if (r === "w") { const at = card.getBoundingClientRect(); PA.confetti(at.left + at.width / 2, Math.max(120, at.top + at.height / 2), 34); PA.sound("goal"); PA.say("Bạn thắng rồi! Giỏi quá!", "happy"); }
    else if (r === "l") PA.say(how === "gio" ? "Hết giờ mất rồi! Ván sau chia thời gian đều hơn nhé." : "Xem lại nước sai rồi thử lại nhé.", "sad");
  }

  function reply() {
    if (over || !me || game.turn() === me) return;
    const my = ++token, lv = LEVELS[level];
    thinking = true; failed = false; draw();
    /* Sức máy bị giới hạn hay đi lạ ở mấy nước đầu (1.e4 h5), nên 6 nước đầu máy đi bài bản. */
    const opening = Number(game.fen().split(" ")[5]) <= 6 && game.fen().split(" ")[0].replace(/[^a-z]/gi, "").length >= 26;
    /* Gần hết giờ thì máy đi nhanh, để không tự thua vì đồng hồ. */
    const rest = tc ? left[game.turn()] : Infinity, rush = rest < 20000 ? "movetime 100" : rest < 60000 ? "movetime 400" : "";
    const think = opening ? engine.best(position(), 0, rush || "movetime 700", true) : engine.best(position(), lv.elo, rush || lv.go);
    const wait = new Promise(r => setTimeout(r, rush ? 100 : 450));   // cho mắt kịp theo dõi
    Promise.all([think, wait]).then(([u]) => {
      if (my !== token) return;
      const side = game.turn(); settle();
      if (tc && left[side] <= 0) { flagDown(side); return; }
      thinking = false; play(u); settle(); PA.sound("move"); persist(); finishIfOver(); draw();
    }).catch(() => {
      if (my !== token) return;
      thinking = false; failed = true; settle(); draw();
    });
  }

  function tap(name) {
    if (!me || over || thinking || game.turn() !== me) return;
    const p = game.get(name);
    if (picked) {
      const found = game.moves({ square: picked, verbose: true }).filter(m => m.to === name);
      if (found.length) {
        const from = picked; picked = null;
        if (found[0].promotion) { askPromotion(from, name); draw(); return; }
        mine(from + name); return;
      }
    }
    picked = p && p.color === me && picked !== name ? name : null;
    promo.hidden = true;
    draw();
  }

  function askPromotion(from, to) {
    promo.textContent = ""; promo.hidden = false;
    promo.appendChild(el("span", null, "Phong thành:"));
    ["q", "r", "b", "n"].forEach(t => button(promo, NAMES[t], () => { promo.hidden = true; mine(from + to + t); }));
  }

  function mine(u) {
    if (over) return;
    settle();
    if (tc && left[me] <= 0) { flagDown(me); return; }
    if (!play(u)) return;
    settle();
    hint = null; PA.sound("move"); persist();
    if (finishIfOver()) { draw(); return; }
    draw(); reply();
  }

  function undo() {
    if (over || !myMoves()) return;
    help++;
    token++; engine.stop(); thinking = false; failed = false; over = false; picked = null; hint = null; promo.hidden = true;
    game.undo();
    if (game.turn() !== me) game.undo();
    settle();
    persist(); draw(); reply();
  }

  function askHint() {
    if (!me || over || thinking) return;
    const my = ++token;
    bHint.disabled = true;
    engine.best(position(), 0, "movetime 1000").then(u => { if (my !== token) return; hint = u; help++; persist(); draw(); })
      .catch(() => { bHint.disabled = false; PA.say("Chưa tải được máy cờ.", "sad"); });
  }

  function begin(color) {
    me = color; flipped = color === "b"; over = false; resigned = false; gid = newId(); low = LEVELS[level].elo; help = 0; setClock();
    buildBoard(); persist(); draw(); reply();
    table.scrollIntoView({ block: "center", behavior: PA.calm() ? "auto" : "smooth" });
  }

  function reset(fen) {
    token++; engine.stop(); thinking = false; failed = false; over = false; resigned = false; picked = null; hint = null; promo.hidden = true;
    startFen = fen; game = new Chess(fen); me = null;
    flipped = false; gid = null; tc = 0; flag = null; run = null; card.hidden = true; card.textContent = "";
    store.write({ elo: LEVELS[level].elo });
    buildBoard(); draw();
  }

  /* ---------- Thành tích và xem lại ván thua ---------- */
  const board2 = el("div", "panel dau-log"); box.appendChild(board2);
  const jobs = {};            // ván đang phân tích: { pct } hoặc { err: true }
  let openId = null, limit = 10;
  const duels = () => (PA.db().students[sid] || {}).duels || {};
  const KIND = { b: ["Blunder", "sai nặng", "??"], m: ["Miss", "bỏ lỡ thế thắng", "?"], s: ["Mistake", "sai lầm", "?"] };
  const HOW = { mat: "chiếu hết", xin: "xin thua", pat: "hết nước đi (pat)", quan: "không đủ quân", lap: "lặp lại 3 lần", "50": "luật 50 nước", gio: "hết giờ" };
  const sideName = c => (c === "w" ? "Trắng" : "Đen");
  /* Chỉ nói "thua ở nước" khi nước đó thật sự đưa ván sang thế thua (hoặc làm mất thế thắng ở ván hòa). */
  const keyWord = (rec, m) => (rec.r === "l" ? (m.q < 35 ? "Thua ở nước " : "Sai nặng nhất ở nước ") : m.p >= 65 ? "Mất thế thắng ở nước " : "Sai nặng nhất ở nước ");
  const moveNo = (rec, i) => { const p = (rec.f || START).split(" "), k = i + (p[1] === "b" ? 1 : 0); return ((Number(p[5]) || 1) + Math.floor(k / 2)) + (k % 2 ? "..." : "."); };

  function keep(r, h) {
    const mv = uciList(), mine = myMoves();
    if (!gid || !mine) return;           // chưa đi nước nào thì không tính là một ván
    PA.saveDuel(sid, gid, { t: Date.now(), f: startFen === START ? "" : startFen, me, lo: low, r, h, n: mine, tc: tc / 60, hp: help, mv: mv.join(" ") });
    showCard(); paintLog();
    card.scrollIntoView({ block: "center", behavior: PA.calm() ? "auto" : "smooth" });
    if (r !== "w") analyse(gid);
  }
  function showCard() {
    const rec = gid && duels()[gid];
    card.textContent = ""; card.hidden = !rec;
    if (rec) card.appendChild(detail(gid, rec));
  }

  /* Chấm lại từng thế trong ván rồi tìm nước làm tụt cơ hội thắng nhiều nhất. */
  async function analyse(id) {
    const rec = duels()[id];
    if (!rec || !rec.mv || rec.a || (jobs[id] && !jobs[id].err)) return;
    const job = jobs[id] = { pct: 0 };
    repaint();
    try {
      const mv = rec.mv.split(" "), root = "position fen " + (rec.f || START), g = new Chess(rec.f || START), at = [];
      const san = u => { const m = g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || "q" }); return m ? m.san : ""; };
      for (let i = 0; i <= mv.length; i++) {
        at.push({ mine: g.turn() === rec.me, fen: g.fen(), pos: root + (i ? " moves " + mv.slice(0, i).join(" ") : ""), win: g.in_checkmate() ? (g.turn() === rec.me ? 0 : 100) : g.game_over() ? 50 : null });
        if (i < mv.length) at[i].san = san(mv[i]);
      }
      const score = async (x, ms) => { if (x.end) return; const r = await engine.look(x.pos, ms); x.best = r.move; x.win = x.mine ? r.win : 100 - r.win; };
      at.forEach(x => { x.end = x.win !== null; });
      for (let i = 0; i < at.length; i++) {
        if (i || at[i].mine) await score(at[i], 120);
        job.pct = Math.round(85 * (i + 1) / at.length); tick(id);
      }
      const drops = () => at.slice(0, -1).map((x, i) => ({ x, i, drop: x.mine && x.best !== mv[i] ? x.win - at[i + 1].win : 0 }));
      const check = drops().filter(o => o.drop >= 12).sort((p, q) => q.drop - p.drop).slice(0, 8);
      for (let k = 0; k < check.length; k++) {     // soi kỹ hơn các nước bị nghi là sai
        await score(at[check[k].i], 600); await score(at[check[k].i + 1], 600);
        job.pct = 85 + Math.round(15 * (k + 1) / check.length); tick(id);
      }
      const bad = drops().filter(o => o.drop >= 20 && check.some(c => c.i === o.i)).map(({ x, i, drop }) => {
        const p = Math.round(x.win), q = Math.round(at[i + 1].win), t = new Chess(x.fen), m = t.move({ from: x.best.slice(0, 2), to: x.best.slice(2, 4), promotion: x.best[4] || "q" });
        return { i, k: p >= 70 && q >= 35 ? "m" : drop >= 30 ? "b" : "s", s: x.san, u: mv[i], bs: m ? m.san : "", b: x.best, p, q };
      });
      /* Nước quyết định: lần cuối đi từ thế còn đánh được sang thế thua (ván hòa: từ thế thắng sang không thắng). */
      const line = rec.r === "d" ? 65 : 35, turning = bad.filter(m => m.p >= line && m.q < line).pop() || bad.slice().sort((x, y) => (y.p - y.q) - (x.p - x.q))[0];
      const list = bad.filter(m => m !== turning).sort((x, y) => (y.p - y.q) - (x.p - x.q)).slice(0, 4).concat(turning || []).sort((x, y) => x.i - y.i);
      delete jobs[id];
      PA.saveDuel(sid, id, Object.assign({}, duels()[id] || rec, { a: list, key: turning ? turning.i : -1, e: Math.round(at[at.length - 1].win) }));
    } catch (err) { jobs[id] = { err: true }; }
    repaint();
  }
  const jobText = id => "🔍 Đang tìm nước sai… " + ((jobs[id] || {}).pct || 0) + "%";
  const tick = id => box.querySelectorAll('[data-job="' + id + '"]').forEach(n => { n.textContent = jobText(id); });
  function repaint() { if (!card.hidden) showCard(); paintLog(); }

  function detail(id, rec) {
    const d = el("div", "dau-detail"), who = eloName(rec.lo);
    if (rec.r === "w") {
      const rank = Math.max(0, LEVELS.findIndex(l => l.elo === rec.lo));
      d.innerHTML = PA.winArt(rank, "Hạ máy " + who + " sau " + rec.n + " nước");
      return d;
    }
    d.appendChild(el("h3", null, rec.r === "l" ? "Thua " + who + " · " + (HOW[rec.h] || "") : "Hòa " + who + " · " + (HOW[rec.h] || "")));
    if (!rec.a) {
      const job = jobs[id];
      if (job && !job.err) { const p = el("p", "dau-wait", jobText(id)); p.dataset.job = id; d.appendChild(p); }
      else if (!rec.mv) d.appendChild(el("p", "src", "Ván này đã cũ, không còn đủ nước đi để tìm nước sai."));
      else { if (job) d.appendChild(el("p", null, "⚠️ Chưa xem lại được ván này vì không tải được máy cờ.")); button(d, "🔍 Tìm nước sai", () => { analyse(id); }, "small"); }
      return d;
    }
    if (rec.r === "l" && (rec.h === "xin" || rec.h === "gio") && rec.e >= 35) d.appendChild(el("p", "tip", (rec.h === "xin" ? "Lúc bạn xin thua" : "Lúc bạn hết giờ") + ", thế cờ vẫn còn đánh được: cơ hội thắng khoảng " + rec.e + "%."));
    if (!rec.a.length) { d.appendChild(el("p", null, rec.r === "l" ? "Không có nước nào sai lớn." + (rec.e < 35 ? " Bạn bị máy lấn dần từng chút một." : "") : "Không có nước nào sai lớn. Ván này bạn giữ thế rất chắc.")); return d; }

    let cur = Math.max(0, rec.a.findIndex(m => m.i === rec.key));
    const main = el("div", "dau-err"), tabs = el("div", "ctl");
    function show() {
      const m = rec.a[cur], k = KIND[m.k], no = moveNo(rec, m.i), isKey = m.i === rec.key;
      main.innerHTML = '<p class="dau-key">' + (isKey ? keyWord(rec, m) : "Nước ") + "<b>" + no + PA.esc(m.s) + k[2] + '</b> <span class="dau-tag ' + m.k + '">' + k[0] + " · " + k[1] + "</span></p><p>Cơ hội thắng tụt từ <b>" + m.p + "%</b> còn <b>" + m.q + "%</b>." + (m.bs ? " Nên đi <b>" + no + PA.esc(m.bs) + "</b>." : "") + "</p>";
      if (rec.mv) {
        const g = new Chess(rec.f || START); rec.mv.split(" ").slice(0, m.i).forEach(u => g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || "q" }));
        main.appendChild(mini(g, rec.me === "b", m));
        main.appendChild(el("p", "src", "Ô đỏ: nước bạn đã đi. Ô xanh dương: nước nên đi."));
        const fen = g.fen();
        button(main, "⟲ Đánh lại từ đây", () => {
          if (me && !over && uciList().length) { PA.toast("Bạn đang đánh dở một ván. Hãy đánh xong hoặc xin thua trước nhé."); return; }
          reset(fen); begin(rec.me);
        }, "small primary");
      }
      Array.from(tabs.querySelectorAll("button")).forEach((b, i) => { b.classList.toggle("primary", i === cur); b.setAttribute("aria-pressed", String(i === cur)); });
    }
    if (rec.a.length > 1) { tabs.appendChild(el("span", "src", "Các nước sai:")); rec.a.forEach((m, i) => button(tabs, moveNo(rec, m.i) + m.s + KIND[m.k][2], () => { cur = i; show(); }, "small")); d.appendChild(tabs); }
    d.appendChild(main); show();
    return d;
  }
  function mini(g, flip, m) {
    const b = el("div", "board static dau-mini"), pos = g.board(); b.setAttribute("role", "img"); b.setAttribute("aria-label", "Thế cờ trước nước sai"); dress(b);
    for (let row = 0; row < 8; row++) for (let col = 0; col < 8; col++) {
      const c = flip ? 7 - col : col, r = flip ? row : 7 - row, name = FILES[c] + (r + 1), p = pos[7 - r][c];
      const s = el("div", "sq " + ((c + r) % 2 === 0 ? "d" : "l") + (name === m.u.slice(2, 4) ? " no" : name === m.b.slice(2, 4) ? " ok" : name === m.u.slice(0, 2) ? " no" : name === m.b.slice(0, 2) ? " ok" : ""), (col === 0 ? '<span class="lab lr">' + (r + 1) + "</span>" : "") + (row === 7 ? '<span class="lab lf">' + FILES[c] + "</span>" : "") + '<span class="pc"></span>');
      put(s, p ? (p.color === "w" ? p.type.toUpperCase() : p.type) : null); b.appendChild(s);
    }
    return b;
  }

  function paintLog() {
    const all = duels(), ids = Object.keys(all).sort((x, y) => all[y].t - all[x].t);
    board2.textContent = "";
    board2.appendChild(el("h2", null, "🏅 Bảng thành tích"));
    if (!ids.length) { board2.appendChild(el("p", null, "Chưa có ván nào. Đánh xong một ván là kết quả hiện ở đây.")); return; }
    const full = ids.map(id => all[id]).filter(g => !g.f), count = (lv, r) => full.filter(g => g.lo === lv.elo && g.r === r).length;
    if (full.length) board2.appendChild(el("table", "dau-sum", "<thead><tr><th>Mức</th><th>Thắng</th><th>Hòa</th><th>Thua</th></tr></thead><tbody>" + LEVELS.filter(lv => full.some(g => g.lo === lv.elo)).map(lv => "<tr><td>" + lv.name + '</td><td class="w">' + count(lv, "w") + "</td><td>" + count(lv, "d") + '</td><td class="l">' + count(lv, "l") + "</td></tr>").join("") + "</tbody>"));
    const ul = el("ul", "dau-games"); board2.appendChild(ul);
    ids.slice(0, limit).forEach(id => {
      const g = all[id], li = el("li", g.r), key = (g.a || []).find(m => m.i === g.key), day = new Date(g.t);
      const b = el("button", "dau-row", '<span class="ico">' + (g.r === "w" ? PA.cupSVG() : g.r === "d" ? "🤝" : "💔") + "</span><span class='txt'><b>" + { w: "Thắng", l: "Thua", d: "Hòa" }[g.r] + " " + eloName(g.lo) + "</b><small>" + day.getDate() + "/" + (day.getMonth() + 1) + " · cầm " + sideName(g.me) + " · " + g.n + " nước" + (g.tc ? " · " + g.tc + " phút" : "") + (g.h === "gio" ? " · hết giờ" : "") + (g.f ? " · từ thế có sẵn" : "") + (g.hp ? " · trợ giúp " + g.hp + " lần" : "") + "</small>" + (key ? "<small class='why'>" + keyWord(g, key) + moveNo(g, key.i) + PA.esc(key.s) + KIND[key.k][2] + " · " + KIND[key.k][0] + "</small>" : "") + "</span><span class='chev'>" + (openId === id ? "▲" : "▼") + "</span>");
      b.type = "button"; b.setAttribute("aria-expanded", String(openId === id));
      b.addEventListener("click", () => { openId = openId === id ? null : id; paintLog(); if (openId && g.r !== "w" && !g.a) analyse(id); });
      li.appendChild(b);
      if (openId === id) li.appendChild(detail(id, g));
      ul.appendChild(li);
    });
    if (ids.length > limit) button(board2, "Xem thêm " + (ids.length - limit) + " ván", () => { limit += 20; paintLog(); }, "small");
    board2.appendChild(el("p", "src", "Bảng tổng chỉ tính ván đánh từ đầu, theo mức thấp nhất đã chọn trong ván. Bỏ dở rồi bấm “Ván mới” thì không tính. Blunder: sai nặng. Miss: đang có thế thắng mà bỏ lỡ. Mistake: sai lầm vừa."));
  }

  buildBoard(); paintLevels(); paintTimes(); paintSkin();
  over = !!me && (game.game_over() || !!flag);   // mở lại ván đã xong: chỉ hiện kết quả, không ăn mừng lại
  draw();
  paintLog();
  if (over) { showCard(); const g = gid && duels()[gid]; if (g && g.r !== "w" && !g.a) analyse(gid); }
  engine.boot().catch(() => {});
  reply();
  return { node: box, refresh: repaint, stop() { saveClock(); token++; clearInterval(beatTimer); window.removeEventListener("pagehide", saveClock); } };
  }
})();
