/* Hình vẽ SVG tự thiết kế cho PAMOS CHESS: quân cờ có mặt, avatar con vật, linh vật Bé Mã, vương quốc cờ. */
(function () {
  "use strict";
  const PA = (window.PA = window.PA || {});

  /* ---------- Quân cờ dễ thương ---------- */
  const SKIN = {
    w: { fill: "#FFF5DF", line: "#6B4528", eye: "#3F2815", shine: "#FFFFFF", mouth: "#3F2815", deco: "#FFC94D" },
    b: { fill: "#64529A", line: "#241A45", eye: "#FFFFFF", shine: "#241A45", mouth: "#FFFFFF", deco: "#C3B2FF" }
  };
  const base = s => `<path d="M20 92 Q20 78 34 77 L66 77 Q80 78 80 92 Z" fill="${s.fill}" stroke="${s.line}" stroke-width="4" stroke-linejoin="round"/>`;
  const shape = (s, d, fill) => `<path d="${d}" fill="${fill || s.fill}" stroke="${s.line}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`;
  const dot = (s, x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill || s.deco}" stroke="${s.line}" stroke-width="3.5"/>`;
  function eye(s, x, y, r) {
    return `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.2}" fill="${s.eye}"/><circle cx="${x + r * 0.32}" cy="${y - r * 0.4}" r="${r * 0.38}" fill="${s.shine}"/>`;
  }
  function face(s, x, y, gap) {
    return `<g class="eyes">${eye(s, x - gap, y, 3.6)}${eye(s, x + gap, y, 3.6)}</g>` +
      `<ellipse cx="${x - gap - 5}" cy="${y + 7}" rx="4" ry="2.6" fill="#FF8FA3" opacity=".75"/><ellipse cx="${x + gap + 5}" cy="${y + 7}" rx="4" ry="2.6" fill="#FF8FA3" opacity=".75"/>` +
      `<path d="M${x - 4} ${y + 6} Q${x} ${y + 11} ${x + 4} ${y + 6}" fill="none" stroke="${s.mouth}" stroke-width="2.6" stroke-linecap="round"/>`;
  }
  const PIECES = {
    p: s => base(s) + shape(s, "M33 77 Q40 66 40 54 L60 54 Q60 66 67 77 Z") + `<circle cx="50" cy="39" r="22" fill="${s.fill}" stroke="${s.line}" stroke-width="4"/>` + face(s, 50, 37, 8),
    r: s => base(s) + shape(s, "M29 40 L71 40 L68 77 L32 77 Z") + shape(s, "M23 18 L35 18 L35 27 L44 27 L44 18 L56 18 L56 27 L65 27 L65 18 L77 18 L77 42 L23 42 Z") + face(s, 50, 55, 9),
    b: s => base(s) + shape(s, "M50 14 C71 28 76 56 62 71 L38 71 C24 56 29 28 50 14 Z") + dot(s, 50, 12, 6) +
      `<path d="M59 27 L49 39" stroke="${s.line}" stroke-width="4" stroke-linecap="round"/>` + shape(s, "M34 70 L66 70 L66 78 L34 78 Z", s.deco) + face(s, 50, 52, 8),
    n: s => base(s) + shape(s, "M31 77 C33 66 43 60 46 52 C39 55 31 61 22 57 C13 52 17 42 26 36 C32 30 35 21 45 18 L49 5 L58 17 L68 9 L68 23 C82 32 84 56 72 77 Z") +
      `<path d="M66 24 C74 36 75 54 68 72" fill="none" stroke="${s.deco}" stroke-width="6" stroke-linecap="round"/>` +
      `<g class="eyes">${eye(s, 45, 34, 4.4)}</g><ellipse cx="49" cy="47" rx="4.5" ry="2.8" fill="#FF8FA3" opacity=".75"/><circle cx="24" cy="47" r="2.2" fill="${s.mouth}"/>` +
      `<path d="M24 53 Q30 56 35 52" fill="none" stroke="${s.mouth}" stroke-width="2.4" stroke-linecap="round"/>`,
    q: s => base(s) + shape(s, "M31 77 L23 36 L38 51 L41 24 L50 47 L59 24 L62 51 L77 36 L69 77 Z") +
      dot(s, 23, 32, 6) + dot(s, 41, 19, 6) + dot(s, 59, 19, 6) + dot(s, 77, 32, 6) + face(s, 50, 62, 7),
    k: s => base(s) + shape(s, "M45 8 L55 8 L55 18 L65 18 L65 28 L55 28 L55 44 L45 44 L45 28 L35 28 L35 18 L45 18 Z", s.deco) +
      shape(s, "M29 77 C14 58 24 36 50 44 C76 36 86 58 71 77 Z") + face(s, 50, 60, 9)
  };
  /* ---------- Avatar con vật ---------- */
  const INK = "#3B2A20";
  const c = (x, y, r, f, ex) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${ex || ""}/>`;
  const e = (x, y, rx, ry, f, ex) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${ex || ""}/>`;
  const pa = (d, f, ex) => `<path d="${d}" fill="${f}" ${ex || ""}/>`;
  const head = f => e(50, 58, 30, 28, f);
  const eyes = (y, gap) => `<g class="eyes">${c(50 - gap, y, 4, INK)}${c(50 + gap, y, 4, INK)}${c(51.4 - gap, y - 1.5, 1.4, "#fff")}${c(51.4 + gap, y - 1.5, 1.4, "#fff")}</g>`;
  const cheeks = y => e(30, y, 5.5, 3.5, "#FF8FA3", 'opacity=".7"') + e(70, y, 5.5, 3.5, "#FF8FA3", 'opacity=".7"');
  const smile = y => pa(`M43 ${y} Q46.5 ${y + 5} 50 ${y} Q53.5 ${y + 5} 57 ${y}`, "none", `stroke="${INK}" stroke-width="2.4" stroke-linecap="round"`);
  const nose = y => pa(`M46 ${y} Q50 ${y - 2.5} 54 ${y} Q52 ${y + 4.5} 50 ${y + 4.5} Q48 ${y + 4.5} 46 ${y} Z`, INK);
  const std = (y) => eyes(y || 54, 12) + cheeks((y || 54) + 11);
  const ANIMALS = {
    tho: ["Thỏ", () => e(37, 24, 9, 22, "#FDF3F0") + e(63, 24, 9, 22, "#FDF3F0") + e(37, 24, 4, 16, "#FFB3C1") + e(63, 24, 4, 16, "#FFB3C1") + head("#FDF3F0") + std() + nose(62) + smile(68)],
    gau: ["Gấu", () => c(25, 34, 12, "#A86B3C") + c(75, 34, 12, "#A86B3C") + c(25, 34, 6, "#E8B98C") + c(75, 34, 6, "#E8B98C") + head("#A86B3C") + e(50, 68, 15, 12, "#E8B98C") + std() + nose(61) + smile(69)],
    meo: ["Mèo", () => pa("M22 50 L24 18 L46 34 Z", "#F6A94A") + pa("M78 50 L76 18 L54 34 Z", "#F6A94A") + pa("M28 40 L29 26 L39 33 Z", "#FFC7B0") + pa("M72 40 L71 26 L61 33 Z", "#FFC7B0") + head("#F6A94A") + std() + nose(62) + smile(68) + pa("M12 60 L28 63 M12 70 L28 69 M88 60 L72 63 M88 70 L72 69", "none", `stroke="${INK}" stroke-width="1.6" stroke-linecap="round"`)],
    cao: ["Cáo", () => pa("M20 52 L20 14 L46 36 Z", "#EF7B2D") + pa("M80 52 L80 14 L54 36 Z", "#EF7B2D") + head("#EF7B2D") + pa("M21 62 Q35 62 50 76 Q65 62 79 62 Q74 86 50 86 Q26 86 21 62 Z", "#FFF4E6") + std() + nose(68) + smile(75)],
    gautruc: ["Gấu trúc", () => c(25, 33, 12, "#2F2B2B") + c(75, 33, 12, "#2F2B2B") + head("#FFFFFF") + e(37, 55, 10, 12, "#2F2B2B", 'transform="rotate(25 37 55)"') + e(63, 55, 10, 12, "#2F2B2B", 'transform="rotate(-25 63 55)"') + `<g class="eyes">${c(38, 54, 4, "#fff")}${c(62, 54, 4, "#fff")}${c(38.5, 54.5, 2.4, INK)}${c(61.5, 54.5, 2.4, INK)}</g>` + cheeks(68) + nose(65) + smile(72)],
    ech: ["Ếch", () => c(33, 34, 14, "#6BBF59") + c(67, 34, 14, "#6BBF59") + head("#6BBF59") + `<g class="eyes">${c(33, 34, 8, "#fff")}${c(67, 34, 8, "#fff")}${c(34, 35, 4, INK)}${c(66, 35, 4, INK)}</g>` + cheeks(64) + pa("M36 66 Q50 80 64 66", "none", `stroke="${INK}" stroke-width="3" stroke-linecap="round"`)],
    ho: ["Hổ", () => c(25, 35, 11, "#F59E2E") + c(75, 35, 11, "#F59E2E") + head("#F59E2E") + pa("M50 30 L50 42 M40 32 L43 41 M60 32 L57 41 M21 56 L31 57 M21 66 L30 65 M79 56 L69 57 M79 66 L70 65", "none", `stroke="${INK}" stroke-width="3.4" stroke-linecap="round"`) + e(50, 69, 15, 11, "#FFF4E6") + std() + nose(63) + smile(70)],
    canhcut: ["Cánh cụt", () => e(50, 56, 31, 32, "#34406B") + pa("M50 42 C62 26 82 40 74 62 C68 82 32 82 26 62 C18 40 38 26 50 42 Z", "#FFFFFF") + std(54) + pa("M42 63 L58 63 L50 74 Z", "#FFA62B")],
    cumeo: ["Cú", () => pa("M22 44 L24 20 L44 34 Z", "#9C6B4F") + pa("M78 44 L76 20 L56 34 Z", "#9C6B4F") + head("#9C6B4F") + c(37, 54, 14, "#FFF1DC") + c(63, 54, 14, "#FFF1DC") + `<g class="eyes">${c(38, 54, 6, INK)}${c(62, 54, 6, INK)}${c(40, 52, 2, "#fff")}${c(64, 52, 2, "#fff")}</g>` + pa("M44 65 L56 65 L50 75 Z", "#FFA62B")],
    cun: ["Cún", () => e(21, 52, 11, 24, "#8C5A33", 'transform="rotate(18 21 52)"') + e(79, 52, 11, 24, "#8C5A33", 'transform="rotate(-18 79 52)"') + head("#EBC391") + e(50, 69, 15, 12, "#FFF4E6") + std() + nose(61) + smile(69) + e(50, 79, 4.5, 5, "#FF7F8E")],
    heo: ["Heo", () => pa("M22 46 L22 22 L44 34 Z", "#FFA8B8") + pa("M78 46 L78 22 L56 34 Z", "#FFA8B8") + head("#FFC2CD") + std() + e(50, 66, 13, 9, "#FF93A8") + e(45, 66, 2.2, 3.4, INK) + e(55, 66, 2.2, 3.4, INK) + smile(77)],
    kylan: ["Kỳ lân", () => pa("M50 4 L57 34 L43 34 Z", "#FFD34D") + pa("M23 46 L22 20 L42 34 Z", "#FFFFFF") + pa("M77 46 L78 20 L58 34 Z", "#FFFFFF") + head("#FFFFFF") + c(27, 40, 9, "#B79CFF") + c(36, 33, 9, "#7FD4F5") + c(70, 38, 9, "#FF9ECF") + std(57) + e(50, 72, 13, 9, "#FFD9E6") + smile(72)]
  };
  PA.ANIMALS = Object.keys(ANIMALS).map(id => ({ id, name: ANIMALS[id][0] }));
  PA.COLORS = ["#FFD6E0", "#FFE8A3", "#C9F2C7", "#BDE7FF", "#DCCBFF", "#FFD3B0"];
  PA.avatarSVG = function (animal, color) {
    const a = Object.prototype.hasOwnProperty.call(ANIMALS, animal) ? ANIMALS[animal] : ANIMALS.tho;
    const bg = PA.COLORS.includes(color) ? color : PA.COLORS[0];
    return `<svg class="ava-svg" viewBox="0 0 100 100" role="img" aria-label="${a[0]}"><circle cx="50" cy="50" r="49" fill="${bg}"/><g transform="translate(5 4) scale(.9)">${a[1]()}</g></svg>`;
  };

  /* ---------- Linh vật Bé Mã (quân Mã quàng khăn) ---------- */
  PA.mascotSVG = function () {
    const knight = PIECES.n(SKIN.w);
    return `<svg viewBox="0 0 100 100" aria-hidden="true">${knight}<path d="M31 70 Q50 80 73 68 L74 77 Q51 89 30 79 Z" fill="#F2545B" stroke="#6B4528" stroke-width="3" stroke-linejoin="round"/><path d="M66 76 L76 94 L62 90 L58 80 Z" fill="#F2545B" stroke="#6B4528" stroke-width="3" stroke-linejoin="round"/></svg>`;
  };

  /* ---------- Giao diện "Hiệp sĩ" ở thẻ Đấu: quân thời trung cổ trên bàn đá cẩm thạch ---------- */
  const KNIGHT_SKIN = { w: { f: "#F4F2EE", s: "#CFCBC4", d: "#55514C", o: "#2E2B29" }, b: { f: "#A09C98", s: "#77736F", d: "#2B2928", o: "#141313" } };
  const knightCache = {};
  PA.knightSVG = code => {
    if (knightCache[code]) return knightCache[code];
    const k = KNIGHT_SKIN[code === code.toUpperCase() ? "w" : "b"], O = `stroke="${k.o}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`, T = `stroke="${k.o}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
    const f = (d, ex) => `<path d="${d}" fill="${k.f}" ${ex == null ? O : ex}/>`, s = d => `<path d="${d}" fill="${k.s}"/>`, dk = d => `<path d="${d}" fill="${k.d}"/>`, ln = d => `<path d="${d}" fill="none" ${T}/>`;
    const gem = (x, y, r) => `<path d="M${x} ${y - r} L${x + r * .8} ${y} L${x} ${y + r} L${x - r * .8} ${y} Z" fill="${k.d}"/>`;
    const base = (l, r) => f(`M${l} 92 V87 Q${l} 81 ${l + 7} 81 H${r - 7} Q${r} 81 ${r} 87 V92 Z`) + s(`M${r - 13} 82.5 H${r - 7} Q${r - 1.5} 82.5 ${r - 1.5} 87 V90.5 H${r - 13} Z`);
    const art = {
      p: () => f("M36 82 C41 76 41 71 39 65 H61 C59 71 59 76 64 82 Z") + s("M54 66 H59.5 C58 72 58 76 61.5 80.5 H54 Z") + f("M31 63 V48 C31 34 39 26 50 26 C61 26 69 34 69 48 V63 C63 68 57 70 50 70 C43 70 37 68 31 63 Z") + s("M58 28.5 C64.5 32 67.5 39 67.5 48 V62 C64 65 61 66.500 58 67.400 Z")
        + dk("M35 47 H46.500 V54 C42 54 38 53 35 51 Z M65 47 H53.500 V54 C58 54 62 53 65 51 Z") + ln("M31 43 H69") + f("M46.500 24 H53.500 V68 L50 71 L46.500 68 Z", T) + [60, 64].map(y => `<circle cx="40.5" cy="${y}" r="1.4" fill="${k.d}"/><circle cx="59.5" cy="${y}" r="1.4" fill="${k.d}"/>`).join("") + base(30, 70),
      r: () => f("M32 82 L35 42 H65 L68 82 Z") + s("M56 43 H63.600 L66.300 80.500 H56 Z") + f("M27 16 H37 V24 H45 V16 H55 V24 H63 V16 H73 V37 L66 44 H34 L27 37 Z") + s("M62 25.500 H64.500 V17.500 H71.500 V36.400 L65.400 42.500 H62 Z") + ln("M28 34 H72")
        + dk("M43 81 V65 C43 60 46 57.500 50 57.500 C54 57.500 57 60 57 65 V81 Z") + ln("M50 58 V81 M43 69 H57") + ln("M37 51 H43 M58 50 H63 M36 60 H40 M61 62 H65 M36.500 71 H40 M46 48 H52") + base(25, 75),
      n: () => f("M35 82 C34 69 45 64 48 53 C42 57 36 58 30 62 C24 66 16 61 18 53 C20 45 27 41 29 34 C30 27 34 22 40 19 L41 9 L50 17 C68 19 79 35 78 57 C78 67 74 74 74 82 Z") + s("M52 18.700 C67 22 77 37 76.400 57 C76 66 72.800 73 72.500 80.500 H61 C69 62 68 36 52 18.700 Z")
        + ln("M58 25 C63 27 66 30 68 34 M64 36 C68 39 70 42 71 47 M67 50 C70 53 71 57 71 61") + `<ellipse cx="41" cy="33" rx="3.4" ry="4" fill="${k.o}"/><circle cx="42" cy="31.600" r="1.200" fill="#fff"/>` + `<circle cx="23.500" cy="54" r="1.800" fill="${k.o}"/>`
        + ln("M22 60 C26 59 28 58 30 56") + `<path d="M31 41 L38 55 M31 41 C37 45 46 46 52 42 M52 42 L45 21" fill="none" stroke="${k.d}" stroke-width="4" stroke-linecap="round"/>` + `<circle cx="52" cy="42" r="3.600" fill="${k.f}" ${T}/><circle cx="31.500" cy="41.500" r="2.800" fill="${k.f}" ${T}/>` + gem(54, 72, 5) + gem(44, 75, 3.400) + gem(64, 75, 3.400) + base(29, 78),
      b: () => f("M37 82 L35 70 H65 L63 82 Z") + s("M56 71 H63.400 L61.800 80.500 H56 Z") + f("M50 15 C67 29 73 44 66 62 H34 C27 44 33 29 50 15 Z") + s("M54 20.500 C66 31 71 45 65 60.500 H57 C63 46 62 32 54 20.500 Z") + `<circle cx="50" cy="13" r="4.600" fill="${k.f}" ${O}/>`
        + dk("M47.600 34 H52.400 V40.600 H59 V45.400 H52.400 V54 H47.600 V45.400 H41 V40.600 H47.600 Z") + f("M31 61 H69 V71 H31 Z") + s("M60 62.500 H67.500 V69.500 H60 Z") + gem(39, 66, 3.600) + gem(50, 66, 3.600) + gem(61, 66, 3.600) + base(28, 72),
      q: () => f("M27 66 L15 36 L32 49 L33 24 L45 44 L50 18 L55 44 L67 24 L68 49 L85 36 L73 66 Z") + s("M66 28.500 L66.600 52 L81.500 40.500 L72 64.500 H61 Z") + [[15, 34], [33, 22], [50, 16], [67, 22], [85, 34]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.600" fill="${k.f}" ${O}/>`).join("")
        + gem(50, 56, 5.400) + gem(37, 58, 3.800) + gem(63, 58, 3.800) + f("M27 65 H73 L69 82 H31 Z") + s("M61 66.500 H71 L67.800 80.500 H61 Z") + ln("M30 73.500 H70") + base(25, 75),
      k: () => f("M46 5 H54 V12 H61 V20 H54 V30 H46 V20 H39 V12 H46 Z") + s("M51 6.500 H52.500 V13.500 H59.500 V18.500 H52.500 V28 H51 Z") + f("M50 39 C42 24 14 25 15 46 C16 57 26 60 29 69 H71 C74 60 84 57 85 46 C86 25 58 24 50 39 Z") + s("M63 28.500 C75 27.500 84 34 83.500 46 C83 55 73 59 70 67.500 H61 C64 56 77 52 74 40 C72.600 34 68 30 63 28.500 Z")
        + ln("M22 47 C22 38 30 34 38 38 M78 47 C78 38 70 34 62 38") + f("M39 41 H61 V52 C61 59 56 63 50 66 C44 63 39 59 39 52 Z", T) + dk("M40 42 H50 V52.500 H40 Z M50 52.500 H60 C60 58 55.500 61.800 50 64.600 Z") + f("M28 68 H72 L69 82 H31 Z") + s("M61 69.500 H70 L67.700 80.500 H61 Z") + gem(39, 75, 3.800) + gem(50, 75, 3.800) + gem(61, 75, 3.800) + base(25, 75)
    };
    return (knightCache[code] = `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">${art[code.toLowerCase()]()}</svg>`);
  };
  /* Một tấm đá cho cả bàn: ô a8 và h1 cùng màu sáng nên xoay bàn vẫn đúng. Vân đá cố định nhờ bộ số giả ngẫu nhiên. */
  let marble = "";
  PA.marbleBoard = () => {
    if (marble) return marble;
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, n = v => v.toFixed(1);
    let out = "", defs = "";
    for (let r = 0; r < 8; r++) for (let q = 0; q < 8; q++) {
      const x = q * 100, y = r * 100, light = (r + q) % 2 === 0;
      let veins = "";
      for (let i = 0; i < 3; i++) {
        let px = x + rnd() * 100, py = y + (i % 2 ? 0 : 100), d = `M${n(px)} ${n(py)}`; const dir = i % 2 ? 1 : -1;
        for (let j = 0; j < 4; j++) { px += (rnd() - .5) * 62; py += dir * (16 + rnd() * 20); d += ` L${n(px)} ${n(py)}`; if (rnd() < .45) d += ` l${n((rnd() - .5) * 60)} ${n(dir * rnd() * 26)} M${n(px)} ${n(py)}`; }
        veins += `<path d="${d}" stroke="${light ? "#AEB4BD" : i % 2 ? "#6E5F48" : "#4B4A50"}" stroke-width="${n(.7 + rnd() * 1.1)}" opacity="${n(.3 + rnd() * .4)}"/>`;
      }
      defs += `<clipPath id="c${r}${q}"><rect x="${x}" y="${y}" width="100" height="100"/></clipPath>`;
      out += `<g clip-path="url(#c${r}${q})"><rect x="${x}" y="${y}" width="100.500" height="100.500" fill="${light ? ["#E3E6EA", "#DADEE3", "#E9EBEE"][(r * 3 + q) % 3] : ["#2B2A2E", "#313034", "#27262A"][(r * 5 + q) % 3]}"/>${veins}</g>`;
    }
    return (marble = "url(\"data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800"><defs>${defs}</defs><g fill="none" stroke-linecap="round" stroke-linejoin="round">${out}</g></svg>`) + "\")");
  };

  /* ---------- Giao diện bàn cờ: dùng chung cho bài học và thẻ Đấu, nhớ theo máy ----------
     Mỗi mẫu: màu ô (l, d), hoạ tiết ô đậm (pat, op), khung (frame, f2), màu chữ toạ độ (lab), quân hai bên. */
  const THEMES = (() => {
    const sh = (s, d, fill, w) => `<path d="${d}" fill="${fill || s.fill}" stroke="${s.line}" stroke-width="${w || 4}" stroke-linejoin="round" stroke-linecap="round"/>`;
    const ln = (c, d, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w || 3}" stroke-linecap="round" stroke-linejoin="round"/>`;
    const fl = (c, d, o) => `<path d="${d}" fill="${c}"${o ? ` opacity="${o}"` : ""}/>`;
    const ci = (x, y, r, f, l, w) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${l ? ` stroke="${l}" stroke-width="${w || 3.5}"` : ""}/>`;
    const star = (x, y, r, f, l, w) => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .48 : r; d += (i ? "L" : "M") + (x + q * Math.cos(a)).toFixed(1) + " " + (y + q * Math.sin(a)).toFixed(1); } return `<path d="${d}Z" fill="${f}"${l ? ` stroke="${l}" stroke-width="${w || 3}" stroke-linejoin="round"` : ""}/>`; };
    const ROOK = "M23 18 L35 18 L35 27 L44 27 L44 18 L56 18 L56 27 L65 27 L65 18 L77 18 L77 42 L23 42 Z", HORSE = "M31 77 C33 66 43 60 46 52 C39 55 31 61 22 57 C13 52 17 42 26 36 C32 30 35 21 45 18 L49 5 L58 17 L68 9 L68 23 C82 32 84 56 72 77 Z";
    const DRIP = "M23 31 H77 V41 Q74 50 69 42 Q64 36 60 45 Q55 53 50 43 Q45 36 41 46 Q35 53 31 43 Q27 38 23 42 Z";
    const horseFace = s => eye(s, 45, 34, 4.4) + `<ellipse cx="49" cy="47" rx="4.5" ry="2.8" fill="#FF8FA3" opacity=".8"/>` + ci(24, 47, 2.2, s.eye) + ln(s.eye, "M24 53 Q30 56 35 52", 2.4);
    const P = Object.assign({}, PIECES, { r: s => base(s) + sh(s, "M29 40 L71 40 L68 77 L32 77 Z") + sh(s, ROOK) + face(s, 50, 57, 9) });
    const CROSS = "M45 8 L55 8 L55 18 L65 18 L65 28 L55 28 L55 44 L45 44 L45 28 L35 28 L35 18 L45 18 Z";

    /* 1. Tiệm bánh kẹo */
    const sprinkle = cs => [[28, 87], [38, 84], [49, 88], [60, 84], [71, 87]].map(([x, y], i) => ln(cs[i % cs.length], `M${x - 2} ${y - 1} L${x + 2} ${y + 1}`, 3)).join("");
    const candy = {
      p: s => sh(s, "M28 55 H72 L66 92 H34 Z", s.cup) + ln(s.line, "M38 60 L41 88 M62 60 L59 88", 2) + sh(s, "M24 57 C16 46 28 38 32 38 C30 26 42 22 46 23 C52 14 62 22 60 28 C70 28 72 36 69 40 C80 42 82 54 74 58 C68 63 62 58 58 58 C52 63 46 62 42 58 C36 62 28 62 24 57 Z") + ci(51, 17, 7, "#F0405E", s.line, 3) + ln(s.line, "M52 10 Q55 5 60 5", 2.6) + face(s, 50, 42, 9),
      r: s => P.r(s) + sh(s, DRIP, s.deco, 3) + sprinkle(s.sp),
      b: s => base(s) + sh(s, "M50 8 C56 16 66 20 64 30 C74 36 74 46 68 50 C76 58 72 70 62 72 H38 C28 70 24 58 32 50 C26 46 26 36 36 30 C34 20 46 18 50 8 Z") + ln(s.deco, "M39 31 Q52 37 62 28 M34 50 Q40 52 44 50", 4) + sh(s, "M32 70 L68 70 L68 78 L32 78 Z", s.deco) + face(s, 50, 54, 8) + sprinkle(s.sp),
      n: s => base(s) + sh(s, "M42 20 L32 4 L52 14 Z", "#FFD257", 3) + sh(s, HORSE) + ln("#FF8FC4", "M62 20 C72 30 74 40 74 48", 6) + ln("#8FD9FF", "M67 33 C72 46 71 56 68 66", 6) + ln("#FFE07A", "M60 26 C67 38 68 52 63 70", 5) + horseFace(s) + sprinkle(s.sp),
      q: s => P.q(s) + [[23, 32], [41, 19], [59, 19], [77, 32]].map(([x, y]) => sh(s, `M${x} ${y + 9} C${x - 11} ${y + 1} ${x - 7} ${y - 8} ${x} ${y - 5} C${x + 7} ${y - 8} ${x + 11} ${y + 1} ${x} ${y + 9} Z`, "#F0405E", 2.6) + ln("#4FA65A", `M${x - 4} ${y - 6} L${x} ${y - 4} L${x + 4} ${y - 6}`, 3)).join("") + sprinkle(s.sp),
      k: s => P.k(s) + ln("#F0405E", "M46 14 L54 10 M46 21 L54 17 M37 26 L43 20 M57 27 L63 20 M46 34 L54 30", 3) + sprinkle(s.sp)
    };

    /* 5. Vũ trụ: phi hành gia và người ngoài hành tinh */
    const glassFace = (s, x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#2B3468" stroke="${s.line}" stroke-width="3"/>` + ln("#7F8FD8", `M${x + rx * .45} ${y - ry * .62} Q${x + rx * .75} ${y - ry * .35} ${x + rx * .72} ${y}`, 2.4) + face({ eye: "#FFFFFF", shine: "#2B3468", mouth: "#FFFFFF" }, x, y - 2, rx * .42);
    const lights = s => [[29, "#FFD257"], [43, "#FF7F8E"], [57, "#7FE3FF"], [71, "#8BE28B"]].map(([x, f]) => ci(x, 86, 2.800, f)).join("");
    const space = {
      p: s => s.astro ? base(s) + sh(s, "M32 77 Q34 60 50 60 Q66 60 68 77 Z") + ci(50, 39, 24, s.fill, s.line, 4) + ln(s.line, "M70 24 L78 12", 3) + ci(79, 11, 4, "#FF7F8E", s.line, 2.4) + glassFace(s, 50, 41, 18, 15) + ln("#5B8DEF", "M43 70 H50", 4) + ci(58, 70, 2.600, "#FF7F8E")
        : base(s) + ln(s.line, "M38 24 Q34 14 27 10 M62 24 Q66 14 73 10", 4) + ci(26, 9, 5, s.deco, s.line, 3) + ci(74, 9, 5, s.deco, s.line, 3) + sh(s, "M33 77 Q42 70 41 60 H59 Q58 70 67 77 Z") + sh(s, "M50 18 C74 18 82 34 74 50 C68 62 58 66 50 66 C42 66 32 62 26 50 C18 34 26 18 50 18 Z") + [[37, 40], [63, 40]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="9.500" fill="#fff"/>` + ci(x + (x < 50 ? 1.500 : -1.500), y + 1, 4.600, s.line)).join("") + ln("#fff", "M44 54 Q50 59 56 54", 2.800),
      r: s => P.r(s) + ci(33, 34, 3, "#FFD257") + ci(50, 35, 3, "#7FE3FF") + ci(67, 34, 3, "#FF7F8E") + lights(s),
      b: s => sh(s, "M36 48 L16 74 V86 L38 78 Z", s.deco) + sh(s, "M64 48 L84 74 V86 L62 78 Z", s.deco) + sh(s, "M40 80 H60 L64 92 H36 Z", "#FFB13D") + sh(s, "M50 5 C70 22 73 52 66 82 H34 C27 52 30 22 50 5 Z") + sh(s, "M50 5 C58 12 63 20 66 30 H34 C37 20 42 12 50 5 Z", s.deco) + glassFace(s, 50, 51, 14, 13) + ln(s.deco, "M36 73 H64", 4),
      n: s => P.n(s) + star(63, 62, 7, "#FFD257") + `<ellipse cx="45" cy="36" rx="38" ry="35" fill="#CFE6FF" fill-opacity=".28" stroke="${s.glass}" stroke-width="3"/>` + ln("#FFFFFF", "M17 28 Q21 15 33 9", 4) + lights(s),
      q: s => P.q(s) + [[23, 32], [41, 18], [59, 18], [77, 32]].map(([x, y]) => star(x, y, 10, "#FFD257", s.line, 2.600)).join("") + lights(s),
      k: s => P.k(s) + ln(s.line, "M17 66 C6 78 26 84 50 82 C74 84 94 78 83 66", 9) + ln("#FFD257", "M17 66 C6 78 26 84 50 82 C74 84 94 78 83 66", 4)
    };

    /* 6. Trà sữa trân châu */
    const boba = (s, ys) => (ys || [[30, 87], [39, 85], [48, 88], [57, 85], [66, 88], [73, 87]]).map(([x, y]) => ci(x, y, 3.400, s.boba)).join("");
    const tea = {
      p: s => ln(s.line, "M56 30 L64 4", 9) + ln(s.straw, "M56 30 L64 4", 4.500) + sh(s, "M28 44 H72 L66 92 H34 Z") + sh(s, "M25 45 Q25 24 50 24 Q75 24 75 45 Z", s.lid) + boba(s, [[40, 86], [48, 83], [56, 87], [61, 81], [42, 78]]) + face(s, 50, 59, 9),
      r: s => P.r(s) + sh(s, DRIP, s.deco, 3) + boba(s),
      b: s => P.b(s) + boba(s),
      n: s => P.n(s) + sh(s, "M52 14 L49 5 L58 17 L68 9 L68 22 Z", s.deco, 3) + boba(s),
      q: s => P.q(s) + [[23, 32], [41, 19], [59, 19], [77, 32]].map(([x, y]) => ci(x, y, 7, s.boba, s.line, 3) + ci(x - 2, y - 2.500, 2, "#fff")).join("") + boba(s),
      k: s => P.k(s) + boba(s)
    };

    /* 0. Rồng lửa (mặc định): Trắng là phe rồng băng, Đen là phe rồng lửa. Nét gãy góc, mắt phát sáng. */
    const glow = (s, d, w) => ln(s.glow, d, w + 3.500).replace("/>", ` opacity="${s.rim}"/>`) + ln(s.hot, d, w);
    const gem = (s, x, y, r) => sh(s, `M${x} ${y - r * 1.3} L${x + r} ${y} L${x} ${y + r * 1.3} L${x - r} ${y} Z`, s.glow, 2.500) + fl(s.hot, `M${x} ${y - r * .75} L${x + r * .5} ${y} L${x} ${y + r * .2} L${x - r * .5} ${y} Z`);
    const slit = (s, x, y, k) => `<g class="eyes">` + [1, -1].map(m => fl(s.glow, `M${x - m * 3 * k} ${y + 2.500 * k} L${x - m * 15 * k} ${y - 5 * k} L${x - m * 13 * k} ${y + 4 * k} Z`) + fl(s.hot, `M${x - m * 5.500 * k} ${y + 2 * k} L${x - m * 12.500 * k} ${y - 2.200 * k} L${x - m * 11.500 * k} ${y + 2.400 * k} Z`)).join("") + "</g>";
    const plinth = s => sh(s, "M17 93 L21 81 L32 75 L68 75 L79 81 L83 93 Z") + fl(s.shade, "M56 77 L67 77 L77.500 82 L80 91 L60 91 Z") + glow(s, "M31 85 H69", 2.600);
    const DRAGON = "M31 42 L42 31 L58 31 L69 42 L68 55 L58 73 L42 73 L32 55 Z";
    const dragonFace = s => sh(s, DRAGON) + fl(s.shade, "M58 33 L67 43 L66 54.500 L57 71 L52 71 L60 52 Z") + fl(s.shade, "M50 33 L55 43 L50 58 L45 43 Z") + slit(s, 50, 51, 1.050) + ln(s.line, "M45 63 L46.500 65 M55 63 L53.500 65", 2.600) + ln(s.line, "M41 69 L50 71.500 L59 69", 2.200);
    const drake = {
      p: s => plinth(s) + sh(s, "M36 76 L41 60 L59 60 L64 76 Z", s.shade) + sh(s, "M34 38 L20 25 L30 50 Z M66 38 L80 25 L70 50 Z", s.deco, 3.500) + sh(s, "M50 15 L57 26 L67 31 L71 45 L63 61 L50 67 L37 61 L29 45 L33 31 L43 26 Z")
        + fl(s.shade, "M52 20 L56 28 L65.500 32.500 L69 45 L61.500 59.500 L52 64 L57 45 Z") + ln(s.shade, "M50 23 V36", 3.500) + sh(s, "M33 40 L50 46 L67 40 L64 54 L50 60 L36 54 Z", s.dark, 2.500) + slit(s, 50, 52, 1),
      r: s => plinth(s) + sh(s, "M31 45 H69 L71 76 H29 Z") + fl(s.shade, "M58 47 H67.500 L69 74 H60 Z") + sh(s, "M22 14 L34 20 V29 H42 V18 L50 10 L58 18 V29 H66 V20 L78 14 V42 L70 49 H30 L22 42 Z") + fl(s.shade, "M66 32 L76 19 V41 L69 47 H58 Z") + glow(s, "M35 37 V41 M50 35 V41 M65 37 V41", 3) + sh(s, "M40 76 V63 L50 54 L60 63 V76 Z", s.glow, 3) + fl(s.hot, "M45 74.500 V67 L50 61 L55 67 V74.500 Z"),
      b: s => plinth(s) + sh(s, "M50 9 L69 37 L63 56 L69 77 H31 L37 56 L31 37 Z") + fl(s.shade, "M52 14 L67 37 L61 56 L66 75 H55 L58 50 Z") + glow(s, "M59 24 L46 36", 3.200) + sh(s, "M36 45 L50 40 L64 45 L59 61 L50 65 L41 61 Z", s.dark, 3) + slit(s, 50, 52, .85) + gem(s, 50, 10, 5.500),
      n: s => plinth(s) + sh(s, "M66 27 L86 24 L76 40 L91 44 L78 55 L89 64 L72 69 Z", s.deco, 3.500) + sh(s, "M48 25 L62 3 L64 26 Z", s.horn) + sh(s, "M57 28 L82 9 L71 33 Z", s.horn)
        + sh(s, "M18 44 L38 47 L27 60 L15 57 Z", s.glow, 3) + fl(s.hot, "M20 47 L32 49 L25 56 L18 54.500 Z")
        + sh(s, "M31 77 L38 65 L48 56 L36 61 L25 65 L20 58 L38 48 L17 46 L10 37 L20 28 L36 23 L50 18 L66 25 L77 43 L77 62 L71 77 Z") + fl(s.shade, "M60 25 L65 27.500 L75 44 L75 62 L69.500 75 L55 75 L64 56 Z")
        + ln(s.shade, "M41 68 L52 71 M47 60 L57 63", 3) + fl("#fff", "M20 46.200 L25.500 46.900 L22.500 52 Z M30 47.200 L35 47.800 L31.500 51.500 Z") + ln(s.line, "M17 36 L20 34.500", 3) + ln(s.line, "M31 30 L47 27", 3.200)
        + `<g class="eyes">` + fl(s.glow, "M32 40 L48 30 L46 40 L39 42.500 Z") + fl(s.hot, "M37 38.800 L45.500 33.500 L44 38.800 L39.500 40.500 Z") + "</g>",
      q: s => plinth(s) + sh(s, "M30 77 L14 27 L32 47 L33 16 L45 42 L50 7 L55 42 L67 16 L68 47 L86 27 L70 77 Z") + fl(s.shade, "M55 46 L66 23 L66.500 52 L81 35 L68.500 75 H56 Z") + sh(s, "M28 64 L72 64 L69 77 L31 77 Z", s.deco, 3.500) + [[15, 27, 4.500], [33, 16, 4.500], [50, 9, 5.500], [67, 16, 4.500], [85, 27, 4.500]].map(g => gem(s, ...g)).join("") + gem(s, 50, 61, 9),
      k: s => plinth(s) + sh(s, "M45 3 H55 V10 H64 V19 H55 V34 H45 V19 H36 V10 H45 Z", s.glow, 3.500) + fl(s.hot, "M48 6 H52 V13 H61 V16 H52 V30 H48 V16 H39 V13 H48 Z")
        + sh(s, "M35 48 L20 44 L10 19 L25 31 L42 36 Z", s.horn) + sh(s, "M65 48 L80 44 L90 19 L75 31 L58 36 Z", s.horn) + sh(s, "M32 58 L18 56 L30 67 Z M68 58 L82 56 L70 67 Z", s.deco, 3.500) + `<g transform="translate(-5 .5) scale(1.1 1.04)">` + dragonFace(s) + "</g>"
    };

    const list = [
      { id: "rong", name: "Rồng lửa", mark: "#FFB020", f2: "#0B0D13", l: "#D3DBE6", d: "#5A6B84", lab: ["#4B5B73", "#E6ECF5"], frame: "#1E2330", art: drake,
        pat: ln("#fff", "M0 50 Q25 72 50 50 Q75 72 100 50 M-25 25 Q0 47 25 25 Q50 47 75 25 Q100 47 125 25 M-25 75 Q0 97 25 75 Q50 97 75 75 Q100 97 125 75 M0 0 Q25 22 50 0 Q75 22 100 0", 3), op: .13,
        w: { fill: "#F7FBFF", shade: "#BCD5EC", line: "#16304D", glow: "#1C9BF0", hot: "#BFF0FF", deco: "#7CC8F5", horn: "#DCEBF8", dark: "#16304D", rim: 1 }, b: { fill: "#3B3440", shade: "#262029", line: "#0E0A10", glow: "#FF5A1F", hot: "#FFD65A", deco: "#B5281C", horn: "#8A7A78", dark: "#120D14", rim: .5 } },
      { id: "keo", name: "Bánh kẹo", mark: "#FFC21A", f2: "#A8456F", l: "#FFF0F4", d: "#F3A9C3", lab: ["#B4577F", "#FFFFFF"], frame: "#D96C98", art: candy,
        pat: [18, 50, 82].map((x, i) => ci(x, [22, 52, 80][i], 4, "#fff")).join("") + ci(80, 20, 3, "#fff") + ci(20, 80, 3, "#fff"), op: .35,
        w: { fill: "#FFFFFF", line: "#A03D68", eye: "#5E1D3A", shine: "#fff", deco: "#FF9CC0", cup: "#FFD9A8", sp: ["#FF7FAA", "#6CC7F2", "#FFC53D"] }, b: { fill: "#7A3B5E", line: "#35102A", eye: "#fff", shine: "#35102A", deco: "#FFB7D2", cup: "#A8623E", sp: ["#FFD257", "#8FE3FF", "#FF9CC0"] } },
      /* Thành Ngọc Lục: quân chiến binh tự vẽ (ảnh co-ngoc-*.webp) trên bàn đá nứt (ban-ngoc.webp), phe đá ngà đấu phe ngọc lục. */
      { id: "ngoc", name: "Thành Ngọc Lục", mark: "#58B868", f2: "#050F0B", l: "#E5E8D1", d: "#899792", lab: ["#4C6A58", "#EEF2E0"], frame: "#12261D", pat: "", op: 0, anh: "co-ngoc-", ban: "ban-ngoc.webp" },
      { id: "tra", name: "Trà sữa", mark: "#2FA79B", f2: "#5E3B22", l: "#FBF1E3", d: "#CFA782", lab: ["#96693F", "#FFFFFF"], frame: "#8B5E3C", art: tea, pat: "", op: 0,
        w: { fill: "#FFFAF0", line: "#80573A", eye: "#4E311D", shine: "#fff", deco: "#F4C58B", boba: "#5A3A28", straw: "#FF9C8A", lid: "#FFFFFF" }, b: { fill: "#6B432E", line: "#28150B", eye: "#fff", shine: "#28150B", deco: "#D9A877", boba: "#28150B", straw: "#8FD6B4", lid: "#C99B73" } }
    ];
    list.filter(t => t.w).forEach(t => [t.w, t.b].forEach(s => { s.mouth = s.eye; }));
    return list;
  })();
  /* ---------- 5 bộ quân ngầu: Samurai, Robot, Ai Cập, Hải tặc, Neon ---------- */
  const NGAU = (() => {
    const sh=(s,d,f,w)=>`<path d="${d}" fill="${f||s.fill}" stroke="${s.line}" stroke-width="${w||4}" stroke-linejoin="round" stroke-linecap="round"/>`;
    const ln=(c,d,w,o)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w||3}" stroke-linecap="round" stroke-linejoin="round"${o?` opacity="${o}"`:""}/>`;
    const fl=(c,d,o)=>`<path d="${d}" fill="${c}"${o?` opacity="${o}"`:""}/>`;
    const ci=(x,y,r,f,l,w)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${l?` stroke="${l}" stroke-width="${w||3.5}"`:""}/>`;
    const eyes=(s,x,y,k)=>`<g class="eyes">`+[1,-1].map(m=>fl(s.glow,`M${x-m*3*k} ${y+2.5*k} L${x-m*15*k} ${y-5*k} L${x-m*13*k} ${y+4*k} Z`)+fl(s.hot,`M${x-m*5.5*k} ${y+2*k} L${x-m*12.5*k} ${y-2.2*k} L${x-m*11.5*k} ${y+2.4*k} Z`)).join("")+"</g>";
    const gem=(s,x,y,r)=>sh(s,`M${x} ${y-r*1.3} L${x+r} ${y} L${x} ${y+r*1.3} L${x-r} ${y} Z`,s.glow,2.5)+fl(s.hot,`M${x} ${y-r*.75} L${x+r*.5} ${y} L${x} ${y+r*.2} L${x-r*.5} ${y} Z`);
    const cross=(s,y,f)=>sh(s,`M46 ${y} H54 V${y+7} H62 V${y+15} H54 V${y+27} H46 V${y+15} H38 V${y+7} H46 Z`,f||s.gold,3.2);
    const HORSE="M31 78 L36 63 L47 53 L35 56 L25 62 L15 57 L13 48 L25 37 L32 25 L44 17 L47 4 L56 15 L67 21 L77 37 L80 57 L74 78 Z", HS="M60 18 L66 22 L75.5 38 L78 57 L72.5 76 H57 L66 56 Z";
    const horseEye=s=>`<g class="eyes">`+fl(s.glow,"M34 38 L48 30 L46 39 L39 42 Z")+fl(s.hot,"M38.5 37.5 L45.5 33 L44 38 L40 39.5 Z")+"</g>";
    /* 1. Samurai */
    const b1=s=>sh(s,"M16 93 L20 83 H80 L84 93 Z")+sh(s,"M25 83 L29 75 H71 L75 83 Z",s.deco,3.5)+fl(s.gold,"M22 87 H78 V90 H22 Z");
    const mai=(s,y,w,h,t)=>sh(s,`M${50-w} ${y} Q${50-w*.62} ${y-4} ${50-t} ${y-h} H${50+t} Q${50+w*.62} ${y-4} ${50+w} ${y} Q50 ${y+6} ${50-w} ${y} Z`,s.roof,3.5)+ln(s.deco,`M${50-w+5} ${y-.5} Q50 ${y+4} ${50+w-5} ${y-.5}`,2.4);
    const blade=(s,a,h)=>`<g transform="rotate(${a} 50 74)">${sh(s,`M46.5 60 L46.5 ${74-h+9} L50 ${74-h} L53.5 ${74-h+9} V60 Z`,s.steel,3)}${ln(s.shade,`M50 60 V${74-h+8}`,1.6)}${sh(s,"M43 58 H57 V62 H43 Z",s.gold,2.5)}</g>`;
    const samurai={
     p:s=>b1(s)+sh(s,"M29 76 Q32 60 50 60 Q68 60 71 76 Z")+sh(s,"M67 36 L86 28 L80 39 L90 46 L68 45 Z",s.deco,3)+ci(50,42,22,s.fill,s.line,4)+fl(s.shade,"M55 21.500 A20 20 0 0 1 57 61 Q64 42 55 21.500 Z")+sh(s,"M29 42 Q50 38 71 42 L69 53 Q50 57 31 53 Z",s.skin,3)+eyes({glow:"#1A1014",hot:s.glow},50,47,1)+sh(s,"M29 29 Q50 22 71 29 L71 38 Q50 32 29 38 Z",s.deco,3)+sh(s,"M40 26 H60 V35 H40 Z",s.steel,2.500)+ci(50,30.500,2.200,s.line),
     r:s=>b1(s)+sh(s,"M31 58 H69 V76 H31 Z")+fl(s.shade,"M58 60 H67 V74 H58 Z")+sh(s,"M43 76 V65 H57 V76 Z",s.glow,3)+mai(s,59,33,11,22)+sh(s,"M34 36 H66 V49 H34 Z")+fl(s.glow,"M41 40 H47 V46 H41 Z M53 40 H59 V46 H53 Z")+mai(s,38,28,10,17)+sh(s,"M39 19 H61 V29 H39 Z")+mai(s,20,23,13,5)+ln(s.gold,"M42 6 Q46 3 50 6 Q54 3 58 6",3.500),
     b:s=>b1(s)+ln(s.line,"M26 80 L80 24",8)+ln(s.steel,"M40 65 L78 26",4)+sh(s,"M30 76 L37 48 H63 L70 76 Z")+fl(s.shade,"M54 50 H61.500 L67 74 H54 Z")+sh(s,"M50 76 L38 50 H62 Z",s.deco,3)+sh(s,"M36 38 H64 L60 54 L50 59 L40 54 Z",s.dark,3)+eyes(s,50,48,.85)+sh(s,"M50 9 L83 42 Q50 51 17 42 Z",s.straw)+ln(s.line,"M50 15 L36 43 M50 15 L64 43 M50 15 V44",1.800,.6)+ci(50,9,4.500,s.glow,s.line,3),
     n:s=>b1(s)+sh(s,HORSE)+fl(s.shade,HS)+sh(s,"M47 14 L57 14 L69 21 L79 37 L82 57 L72 54 L69 38 L60 26 Z",s.deco,3)+ln(s.gold,"M66 29 L72 25 M72 41 L79 38 M73 51 L81 50",2.500)+sh(s,"M20 43 L31 28 L43 19 L46 28 L34 37 L28 50 Z",s.steel,3)+sh(s,"M33 24 L22 9 L41 17 Z",s.gold,3)+horseEye(s)+ln(s.line,"M18 54 L27 53",2.600)+ln(s.deco,"M41 67 L74 67",4)+ci(20,48,1.800,s.line),
     q:s=>b1(s)+[-46,-23,0,23,46].map(a=>blade(s,a,a?63:68)).join("")+sh(s,"M27 77 L22 52 Q50 66 78 52 L73 77 Z")+fl(s.shade,"M60 61 Q69 58 75 55 L71 75 H60 Z")+sh(s,"M28 68 Q50 76 72 68 L71 77 H29 Z",s.deco,3)+ci(50,66,8,s.glow,s.line,3)+ci(50,66,3.500,s.hot),
     k:s=>b1(s)+cross(s,2)+sh(s,"M40 34 Q12 32 9 6 Q22 22 44 24 Z M60 34 Q88 32 91 6 Q78 22 56 24 Z",s.gold,3.200)+sh(s,"M28 48 L12 66 L22 74 L36 62 Z M72 48 L88 66 L78 74 L64 62 Z",s.deco,3.500)+ln(s.gold,"M19 63 L27 69 M81 63 L73 69",2.500)+sh(s,"M34 50 H66 L63 70 L50 78 L37 70 Z",s.dark,3.500)+sh(s,"M26 50 Q26 25 50 25 Q74 25 74 50 Q50 42 26 50 Z")+fl(s.shade,"M54 27 Q71 29 72 47 Q64 44 57 43.500 Z")+ln(s.gold,"M50 26 V42 M38 29 Q35 36 35 44 M62 29 Q65 36 65 44",2.500)+eyes(s,50,55,1)+sh(s,"M38 64 Q50 58 62 64 L58 73 L50 77 L42 73 Z",s.deco,2.500)+ln(s.hot,"M44 67 L46 71 M50 66 V71 M56 67 L54 71",2)
    };
    /* 2. Robot */
    const b2=s=>sh(s,"M17 93 V85 L24 78 H76 L83 85 V93 Z")+fl(s.shade,"M58 80 H75 L81 86 V91 H58 Z")+[32,44,56,68].map(x=>ln(s.glow,`M${x-3} 86 H${x+3}`,3.500)).join("");
    const bolt=(s,x,y)=>ci(x,y,2.600,s.steel,s.line,1.800);
    const robot={
     p:s=>b2(s)+sh(s,"M40 78 L43 64 H57 L60 78 Z",s.shade)+ln(s.line,"M50 26 V15",4)+ci(50,13,5,s.glow,s.line,3)+sh(s,"M24 40 H32 V54 H24 Z M68 40 H76 V54 H68 Z",s.deco,3)+sh(s,"M38 26 H62 L71 35 V57 L62 67 H38 L29 57 V35 Z")+fl(s.shade,"M56 28 H61 L69 36 V56 L61 65 H56 Z")+sh(s,"M34 39 H66 V51 H34 Z",s.dark,2.500)+ln(s.glow,"M39 45 H61",6)+ln(s.hot,"M41 45 H48",3)+ln(s.line,"M43 59 H57",2.500),
     r:s=>b2(s)+sh(s,"M10 32 H30 V40 H10 Z M70 32 H90 V40 H70 Z",s.steel,3)+sh(s,"M31 47 H69 L72 78 H28 Z")+fl(s.shade,"M59 49 H67.500 L70 76 H59 Z")+sh(s,"M24 14 H37 V24 H43.500 V14 H56.500 V24 H63 V14 H76 V42 L69 49 H31 L24 42 Z")+fl(s.shade,"M64 16 H74 V41 L68 47 H59 V26 H64 Z")+ln(s.glow,"M34 35 H66",5)+ln(s.hot,"M36 35 H46",2.500)+ci(50,63,9.500,s.dark,s.line,3)+ci(50,63,6,s.glow)+ci(50,63,2.800,s.hot)+bolt(s,36,71)+bolt(s,64,71),
     b:s=>b2(s)+sh(s,"M33 70 L20 80 L33 80 Z M67 70 L80 80 L67 80 Z",s.deco,3)+sh(s,"M50 7 Q72 28 68 54 L62 78 H38 L32 54 Q28 28 50 7 Z")+fl(s.shade,"M54 13 Q69 31 66 54 L60.500 76 H54 Z")+ln(s.line,"M60 22 L48 34",5)+ln(s.glow,"M60 22 L48 34",2.500)+ci(50,49,12,s.dark,s.line,3)+ci(50,49,7.500,s.glow)+ci(47.500,46.500,3,s.hot)+ln(s.line,"M37 67 H63",2.500)+bolt(s,43,72)+bolt(s,57,72),
     n:s=>b2(s)+sh(s,"M62 14 L80 12 L78 22 L88 26 L84 36 L92 43 L85 52 L90 62 L74 64 Z",s.deco,3)+sh(s,HORSE.replace("L74 78 Z","L74 79 L31 79 Z"))+fl(s.shade,HS)+ln(s.line,"M47 53 L58 44 L56 24 M58 44 L77 47",2.500)+ci(57,46,6.500,s.steel,s.line,3)+ci(57,46,2.600,s.glow)+sh(s,"M14 49 L26 38 L31 47 L24 60 L16 56 Z",s.steel,3)+ln(s.line,"M18 53 H26",2.400)+sh(s,"M31 32 L50 25 L48 40 L36 44 Z",s.dark,2.500)+horseEye(s)+ln(s.glow,"M41 70 H70",3.500),
     q:s=>b2(s)+[[16,30],[33,17],[50,9],[67,17],[84,30]].map(([x,y])=>ln(s.line,`M${50+(x-50)*.55} 56 L${x} ${y}`,7)+ln(s.steel,`M${50+(x-50)*.55} 56 L${x} ${y}`,3)).join("")+sh(s,"M28 78 L22 46 L36 54 L42 38 L50 52 L58 38 L64 54 L78 46 L72 78 Z")+fl(s.shade,"M60 46 L63 57 L75 50 L70 76 H58 Z")+[[16,29,5],[33,16,5],[50,9,6],[67,16,5],[84,29,5]].map(([x,y,r])=>ci(x,y,r,s.glow,s.line,3)+ci(x-1.200,y-1.200,r*.38,s.hot)).join("")+sh(s,"M33 60 H67 L65 70 H35 Z",s.dark,2.500)+ln(s.glow,"M39 65 H61",4.500)+ln(s.hot,"M41 65 H48",2.200),
     k:s=>b2(s)+cross(s,2,s.glow)+sh(s,"M44 36 L12 16 L22 38 L38 46 Z M56 36 L88 16 L78 38 L62 46 Z",s.gold,3.200)+sh(s,"M20 48 H31 V68 H20 Z M69 48 H80 V68 H69 Z",s.deco,3.500)+sh(s,"M37 30 H63 L72 42 V66 L62 78 H38 L28 66 V42 Z")+fl(s.shade,"M57 32 H62 L70 43 V65 L61 76 H57 Z")+sh(s,"M44 30 H56 L54 44 H46 Z",s.deco,2.500)+sh(s,"M32 46 H68 L64 58 H36 Z",s.dark,2.500)+eyes(s,50,52,1.050)+sh(s,"M40 63 H60 L57 73 H43 Z",s.steel,2.500)+ln(s.line,"M45 66 V70 M50 66 V70 M55 66 V70",2)
    };
    /* 3. Ai Cập */
    const b3=s=>sh(s,"M15 93 V87 H22 V81 H28 V76 H72 V81 H78 V87 H85 V93 Z")+[30,40,50,60,70].map((x,i)=>fl(i%2?s.glow:s.deco,`M${x-3.500} 84 H${x+3.500} L${x} 90 Z`)).join("");
    const stripes=(s,m)=>[0,1,2,3].map(i=>ln(s.blue,`M${50+m*(20+i*1.800)} ${37+i*9} L${50+m*(29+i*1.600)} ${40+i*9.500}`,3.800)).join("");
    const egypt={
     p:s=>b3(s)+sh(s,"M31 77 Q32 62 42 62 H58 Q68 62 69 77 Z")+ln(s.shade,"M36 70 L64 66 M40 75 L66 72",2.600)+sh(s,"M50 19 Q71 20 70 42 Q69 62 50 66 Q31 62 30 42 Q29 20 50 19 Z")+ln(s.shade,"M35 28 L64 24 M32 37 L69 31 M33 57 L66 53 M40 63 L63 59",3)+sh(s,"M31 41 Q50 36 69 41 L68 50 Q50 54 32 50 Z",s.dark,2.500)+eyes(s,50,45,1)+sh(s,"M68 26 L84 20 L79 30 L88 35 L70 34 Z",s.fill,3),
     r:s=>b3(s)+sh(s,"M27 77 L33 34 H67 L73 77 Z")+fl(s.shade,"M57 36 H65.500 L71 75 H59 Z")+sh(s,"M25 14 H37 V22 H44 V14 H56 V22 H63 V14 H75 V28 L68 36 H32 L25 28 Z",s.gold)+fl(s.blue,"M31 28 H69 V31.500 H31 Z")+sh(s,"M42 77 V63 L45 58 H55 L58 63 V77 Z",s.dark,3)+fl(s.glow,"M46 76 V65 H54 V76 Z")+sh(s,"M37 47 Q50 37 63 47 Q50 55 37 47 Z",s.hot,2.500)+ci(50,46.500,4,s.blue,s.line,2)+ln(s.line,"M46 51 L44 57 M54 51 Q60 58 66 54",2.200),
     b:s=>b3(s)+sh(s,"M33 77 L38 58 H62 L67 77 Z",s.gold)+ln(s.blue,"M38 66 Q50 74 62 66 M36 73 Q50 80 64 73",3.200)+sh(s,"M50 5 Q58 6 57 16 Q70 24 67 42 H33 Q30 24 43 16 Q42 6 50 5 Z")+fl(s.shade,"M55 17 Q67 25 65 40 H56 Q60 28 53 16 Z")+ln(s.line,"M60 23 L50 33",3.600)+sh(s,"M34 41 H66 L63 56 L50 64 L37 56 Z",s.skin,3.500)+eyes({glow:s.line,hot:s.glow},50,48,.9)+sh(s,"M31 38 H69 V44 H31 Z",s.gold,3)+ci(50,39,4.500,s.glow,s.line,2.600)+sh(s,"M47 61 H53 L52 71 H48 Z",s.blue,2.500),
     n:s=>b3(s)+sh(s,"M44 28 L46 2 L57 22 Z")+sh(s,"M54 27 L63 3 L68 28 Z")+fl(s.glow,"M48.500 22 L49 11 L53.500 21 Z M59 23 L62.500 12 L64.500 24 Z")+sh(s,"M33 78 L38 62 L47 54 L34 55 L14 57 L9 49 L30 38 L42 24 L64 23 L74 38 L77 58 L72 78 Z")+fl(s.shade,"M58 25 L63 25 L72 39 L75 58 L70.500 76 H57 L64 54 Z")+sh(s,"M50 40 L70 30 L77 41 L81 66 L76 77 L52 77 L58 58 Z",s.gold,3.200)+ln(s.blue,"M61 40 L72 36 M62 49 L76 46 M61 58 L78 56 M58 67 L78 66",3.800)+`<g class="eyes">`+fl(s.glow,"M32 41 L46 32 L45 40 L38 44 Z")+fl(s.hot,"M37 40 L43.500 35.500 L42.500 40 L39 41.500 Z")+"</g>"+ln(s.line,"M46 40 L53 43",2.600)+ln(s.line,"M16 53 H31",2.400)+ci(12.500,49,2.600,s.line),
     q:s=>b3(s)+sh(s,"M42 30 Q20 26 27 4 Q30 20 46 22 Z M58 30 Q80 26 73 4 Q70 20 54 22 Z",s.gold,3.200)+ci(50,16,11,s.glow,s.line,3.500)+ci(47,13,4,s.hot)+sh(s,"M29 42 Q29 28 50 28 Q71 28 71 42 L76 76 H61 L58 60 H42 L39 76 H24 Z",s.hair)+[30,36.500].map(x=>ln(s.gold,`M${x-1.500} 66 H${x+3} M${x-1} 58 H${x+3.500} M${100-x+1.500} 66 H${97-x} M${101-x} 58 H${96.500-x}`,3)).join("")+sh(s,"M37 42 H63 L60 60 L50 67 L40 60 Z",s.skin,3)+eyes({glow:s.line,hot:s.glow},50,49,.95)+ln(s.deco,"M47 60 H53",3)+sh(s,"M29 34 Q50 27 71 34 V41 Q50 35 29 41 Z",s.gold,3)+gem(s,50,34,5)+sh(s,"M37 77 L42 66 Q50 72 58 66 L63 77 Z",s.gold,3),
     k:s=>b3(s)+`<g fill="none">${`<ellipse cx="50" cy="9" rx="5" ry="6" stroke="${s.line}" stroke-width="8"/><ellipse cx="50" cy="9" rx="5" ry="6" stroke="${s.gold}" stroke-width="3.500"/>`}</g>`+sh(s,"M47 15 H53 V18 H60 V23 H53 V31 H47 V23 H40 V18 H47 Z",s.gold,2.600)+sh(s,"M50 27 Q72 27 74 46 L86 76 H63 L60 60 H40 L37 76 H14 L26 46 Q28 27 50 27 Z",s.gold)+stripes(s,1)+stripes(s,-1)+ln(s.blue,"M20 70 L36 70 M80 70 L64 70",3.800)+sh(s,"M34 42 Q50 36 66 42 L63 60 L50 69 L37 60 Z",s.skin,3.200)+eyes({glow:s.line,hot:s.glow},50,50,1.050)+ln(s.line,"M45 61 H55",2.600)+sh(s,"M46 67 H54 L53 80 H47 Z",s.blue,2.600)+sh(s,"M46 40 Q42 30 50 28 Q58 30 54 40 Z",s.glow,2.600)
    };
    /* 4. Hải tặc ma */
    const b4=s=>sh(s,"M17 93 L20 80 H80 L83 93 Z",s.wood)+ln(s.line,"M20 86.500 H80 M36 81 V86 M62 87 V92",2)+[25,75].map(x=>ci(x,83.500,1.800,s.gold)).join("");
    const skull=(s,x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">`+sh(s,"M-21 -4 Q-22 -26 0 -26 Q22 -26 21 -4 Q21 6 13 9 L12 20 H-12 L-13 9 Q-21 6 -21 -4 Z")+fl(s.shade,"M5 -24 Q20 -22 19 -4 Q18 5 11.500 7.500 L10.500 18 H4 Q14 0 5 -24 Z")+`<g class="eyes">`+fl(s.dark,"M-17 -6 L-5 -3 L-6 5 L-14 5 Z M17 -6 L5 -3 L6 5 L14 5 Z")+ci(-10,1,2.800,s.glow)+ci(10,1,2.800,s.glow)+ci(-10.500,.5,1.200,s.hot)+ci(9.500,.5,1.200,s.hot)+"</g>"+fl(s.dark,"M0 5 L3 11 H-3 Z")+ln(s.line,"M-6 14 V19 M0 14 V19 M6 14 V19",2)+"</g>";
    const pirate={
     p:s=>b4(s)+ln(s.line,"M27 76 L73 62 M27 62 L73 76",10)+ln(s.fill,"M27 76 L73 62 M27 62 L73 76",5)+skull(s,50,47,1)+sh(s,"M28 36 Q30 19 50 19 Q70 19 72 36 Q50 29 28 36 Z",s.deco,3.500)+sh(s,"M70 33 L84 28 L80 36 L87 43 L70 40 Z",s.deco,3)+[38,50,62].map(x=>ci(x,x==50?25:28,2,s.hot)).join(""),
     r:s=>b4(s)+sh(s,"M31 44 H69 L72 80 H28 Z")+fl(s.shade,"M59 46 H67.500 L70 78 H60 Z")+ln(s.shade,"M33 54 H46 M52 72 H60 M34 72 H40",2.600)+sh(s,"M23 16 H36 V26 H43.500 V16 H56.500 V26 H64 V16 H77 V40 L70 46 H30 L23 40 Z")+fl(s.shade,"M65 18 H75 V39 L69 44 H58 V28 H65 Z")+ci(50,62,11,s.steel,s.line,4)+ci(50,62,6,s.dark)+ci(50,62,3.200,s.glow)+ln(s.gold,"M30 40 H70",3)+fl(s.glow,"M33 31 H38 V36 H33 Z M62 31 H67 V36 H62 Z"),
     b:s=>b4(s)+sh(s,"M50 6 Q74 30 70 58 L78 80 H22 L30 58 Q26 30 50 6 Z",s.cloak)+fl(s.line,"M55 14 Q71 34 67 58 L74 78 H62 Q66 40 55 14 Z",.35)+sh(s,"M50 20 Q66 34 62 54 L50 64 L38 54 Q34 34 50 20 Z",s.dark,3)+skull(s,50,45,.62)+ln(s.line,"M64 60 V70",3)+sh(s,"M58 68 H70 L68 80 H60 Z",s.glow,3)+fl(s.hot,"M62 71 H66 V77 H62 Z")+ln(s.gold,"M40 65 L50 70 L58 66",3.500),
     n:s=>b4(s)+ln(s.line,"M58 16 Q80 18 86 36 M66 24 Q86 34 88 54 M70 36 Q88 50 84 70",8)+ln(s.glow,"M58 16 Q80 18 86 36 M66 24 Q86 34 88 54 M70 36 Q88 50 84 70",4)+sh(s,"M34 80 L38 65 L48 54 L36 55 L25 62 L14 57 L13 47 L26 36 L33 24 L44 17 L47 5 L55 15 L65 21 L74 38 L77 58 L72 80 Z")+fl(s.shade,"M59 20 L64 23 L72 39 L75 58 L70.500 78 H57 L64 56 Z")+sh(s,"M33 37 Q36 28 47 28 Q51 36 45 43 Q37 45 33 37 Z",s.dark,2.500)+ci(41,36,4,s.glow)+ci(40,35,1.700,s.hot)+fl(s.dark,"M17 47 L23 43 L23 49 Z")+ln(s.line,"M15 54 L36 50 M20 51 V57 M25 50 V58 M30 49.500 V55",2.200)+ln(s.dark,"M47 65 L69 61 M45 72 L70 69 M52 57 L68 52",3.400),
     q:s=>b4(s)+sh(s,"M29 80 L14 28 L33 48 L34 17 L45 43 L50 8 L55 43 L66 17 L67 48 L86 28 L71 80 Z",s.gold)+fl(s.line,"M56 46 L65 24 L66 52 L81 35 L69.500 78 H58 Z",.18)+[[15,28,4.500],[34,17,4.500],[50,9,5.500],[66,17,4.500],[85,28,4.500]].map(([x,y,r])=>ci(x,y,r,s.glow,s.line,3)+ci(x-1,y-1,r*.35,s.hot)).join("")+skull(s,50,60,.72),
     k:s=>b4(s)+cross(s,1)+skull(s,50,60,.98)+sh(s,"M10 48 Q16 24 40 27 Q50 20 60 27 Q84 24 90 48 Q70 38 50 40 Q30 38 10 48 Z",s.cloak)+ln(s.gold,"M14 43 Q30 33 50 35.500 Q70 33 86 43",3.200)+ln(s.hot,"M44 28 L56 33.500 M56 28 L44 33.500",2.600)+sh(s,"M72 28 Q88 6 94 18 Q92 30 78 34 Z",s.glow,3)
    };
    /* 5. Neon */
    const nl=(s,d,f)=>`<path d="${d}" fill="${f||s.fill}" stroke="${s.glow}" stroke-width="10" opacity=".28" stroke-linejoin="round"/><path d="${d}" fill="${f||s.fill}" stroke="${s.glow}" stroke-width="5" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${s.hot}" stroke-width="1.800" stroke-linejoin="round"/>`;
    const nw=(s,d)=>ln(s.glow,d,7,.3)+ln(s.glow,d,4)+ln(s.hot,d,1.500);
    const b5=s=>nl(s,"M20 91 L26 78 H74 L80 91 Z")+nw(s,"M35 85 H65");
    const neon={
     p:s=>b5(s)+nl(s,"M40 78 L44 58 H56 L60 78 Z")+nl(s,"M50 22 L67 32 V50 L50 60 L33 50 V32 Z")+nw(s,"M43 41 H57"),
     r:s=>b5(s)+nl(s,"M34 44 H66 L69 78 H31 Z")+nl(s,"M25 16 H37 V26 H44 V16 H56 V26 H63 V16 H75 V38 L67 45 H33 L25 38 Z")+nw(s,"M50 56 V68 M41 60 V68 M59 60 V68"),
     b:s=>b5(s)+nl(s,"M50 12 L68 38 L61 62 L66 78 H34 L39 62 L32 38 Z")+nw(s,"M57 28 L45 42 M42 66 H58")+nl(s,"M50 4 L55 10 L50 16 L45 10 Z",s.glow),
     n:s=>b5(s)+nl(s,"M31 78 L37 63 L49 53 L35 55 L24 61 L15 55 L14 46 L27 35 L34 23 L45 17 L48 6 L57 16 L67 22 L76 38 L78 58 L72 78 Z")+nw(s,"M58 27 L67 40 L69 58 L64 71 M36 38 L46 33 M20 52 H27"),
     q:s=>b5(s)+nl(s,"M30 78 L15 30 L33 49 L34 19 L45 44 L50 10 L55 44 L66 19 L67 49 L85 30 L70 78 Z")+nw(s,"M35 67 H65")+nl(s,"M50 50 L56 57 L50 64 L44 57 Z",s.glow),
     k:s=>b5(s)+nl(s,"M46 5 H54 V13 H63 V21 H54 V36 H46 V21 H37 V13 H46 Z",s.glow)+nl(s,"M50 40 L66 33 L80 44 L70 78 H30 L20 44 L34 33 Z")+nw(s,"M50 42 V60 M35 46 L41 66 M65 46 L59 66")
    };
    return [
     {id:"samurai", name:"Samurai", mark:"#FFB020", f2:"#14070A", lab:["#8E5A58","#F8ECDC"], l:"#EFE2CF", d:"#8E5A58", frame:"#2A1015", art:samurai, op:.12, pat:ln("#fff","M0 100 A50 50 0 0 1 100 100 M17 100 A33 33 0 0 1 83 100 M34 100 A16 16 0 0 1 66 100 M-50 50 A50 50 0 0 1 50 50 M50 50 A50 50 0 0 1 150 50 M-33 50 A33 33 0 0 1 33 50 M67 50 A33 33 0 0 1 133 50",3),
      w:{fill:"#FFFCF6",shade:"#DCCDBE",line:"#3A1D1E",glow:"#E0303A",hot:"#FFD9C9",deco:"#D8404A",gold:"#F2BE4A",steel:"#DCE4EC",dark:"#3A1D1E",skin:"#F6D3B0",straw:"#EBD6A4",roof:"#FFF8EC"},
      b:{fill:"#33303F",shade:"#211F2A",line:"#0B0910",glow:"#FFC23A",hot:"#FFF1B8",deco:"#6B1E2A",gold:"#D99A2B",steel:"#8E98A8",dark:"#0E0C14",skin:"#C99B78",straw:"#5A4636",roof:"#4A1A26"}},
     {id:"robot", name:"Robot", mark:"#FFB020", f2:"#0C1216", lab:["#4F6472","#EEF4F8"], l:"#DCE4EA", d:"#5F7583", frame:"#1B252C", art:robot, op:.12, pat:ln("#fff","M0 30 H30 L45 45 V100 M100 70 H75 L62 57 V0",3)+ci(45,45,5,"#fff")+ci(62,57,5,"#fff"),
      w:{fill:"#F7FAFC",shade:"#C3D0DA",line:"#1D3242",glow:"#12B5F0",hot:"#DDF8FF",deco:"#4C8FE0",gold:"#FFC93A",steel:"#AFC0CC",dark:"#12222E"},
      b:{fill:"#3A414B",shade:"#262B33",line:"#0B0E12",glow:"#FF3B30",hot:"#FFD3B8",deco:"#8E1F24",gold:"#E08A1E",steel:"#79838F",dark:"#0D0F13"}},
     {id:"aicap", name:"Ai Cập", mark:"#12A594", f2:"#2B1B0A", lab:["#8A6430","#FFF6DF"], l:"#F6E8C8", d:"#B98A4A", frame:"#4A3114", art:egypt, op:.12, pat:ln("#fff","M50 18 L88 82 H12 Z M50 18 L62 82 M22 65 H78 M34 45 H66",3),
      w:{fill:"#FFFBEF",shade:"#E0D2B2",line:"#4A3016",glow:"#12A5B8",hot:"#D8FBFF",deco:"#D9583A",gold:"#F7C948",blue:"#2A7FC0",dark:"#4A3016",skin:"#F0C08C",hair:"#FFFBEF"},
      b:{fill:"#2E2A3C",shade:"#1D1A28",line:"#0A0810",glow:"#1FE0A0",hot:"#D8FFF0",deco:"#B0342A",gold:"#A8742A",blue:"#1E2F6B",dark:"#08070C",skin:"#7A5038",hair:"#1D1A28"}},
     {id:"haitac", name:"Hải tặc", mark:"#FFC03A", f2:"#101817", lab:["#4C6F6A","#F0F6EF"], l:"#DDE6DC", d:"#5C827C", frame:"#22302E", art:pirate, op:.12, pat:ln("#fff","M0 30 Q12 18 25 30 T50 30 T75 30 T100 30 M0 70 Q12 58 25 70 T50 70 T75 70 T100 70",4),
      w:{fill:"#FFFDF3",shade:"#D9D5BF",line:"#33302A",glow:"#17A6C8",hot:"#DDFBFF",deco:"#2F7FC4",gold:"#F5C445",steel:"#A7B2B8",dark:"#2A2822",wood:"#D9A66A",cloak:"#EDE9DA"},
      b:{fill:"#4A4F5C",shade:"#31353F",line:"#0C0D12",glow:"#4CFF7A",hot:"#E4FFE9",deco:"#8E1F2E",gold:"#B8862B",steel:"#5B6470",dark:"#08090C",wood:"#4A2F20",cloak:"#23252E"}},
     {id:"neon", name:"Neon", mark:"#FFD23A", f2:"#04040F", lab:["#C9CBFF","#A9ABEE"], l:"#4A4B86", d:"#23234D", frame:"#0B0B22", art:neon, op:.5, pat:ln("#8C8FFF","M0 50 H100 M50 0 V100",2),
      w:{fill:"#E9FCFF",glow:"#12D6FF",hot:"#FFFFFF",line:"#073B4A"}, b:{fill:"#14081F",glow:"#FF2FA8",hot:"#FFD6EE",line:"#14081F"}}
    ];
  })();
  const BOARDS = [
    THEMES[0],
    { id: "hiepsi", name: "Hiệp sĩ", l: "#E3E6EA", d: "#2B2A2E", draw: code => PA.knightSVG(code) }
  ].concat(NGAU, THEMES.slice(1));
  const BAN_KEY = "pamos-ban-co", boardCache = {};
  const readBoard = () => { let id = null; try { id = localStorage.getItem(BAN_KEY); } catch (err) { /* dùng mặc định */ } if (id === "noel") id = "ngoc"; /* mẫu Giáng sinh đã thay bằng Thành Ngọc Lục */ return BOARDS.find(b => b.id === id) || BOARDS[0]; };
  let ban = readBoard();
  PA.boardName = () => ban.name;
  PA.boardPiece = (code, t) => {
    t = t || ban;
    if (t.draw) return t.draw(code);
    if (t.anh) return `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><image href="${t.anh}${code === code.toUpperCase() ? "w" : "b"}${code.toLowerCase()}.webp" width="100" height="100"/></svg>`;
    const key = t.id + code;
    return boardCache[key] || (boardCache[key] = `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">${t.art[code.toLowerCase()](code === code.toUpperCase() ? t.w : t.b)}</svg>`);
  };
  /* Quân của mẫu mặc định, cho bàn cờ nhỏ trên thẻ buổi học. */
  PA.pieceSVG = code => PA.boardPiece(code, BOARDS[0]);
  /* Đặt quân vào ô: chỉ vẽ lại khi khác quân hoặc khác giao diện. */
  PA.setPiece = (p, code) => {
    if ((p.dataset.code || "") === (code || "") && (!code || p.dataset.ban === ban.id)) return;
    p.dataset.code = code || ""; p.dataset.ban = ban.id;
    p.innerHTML = code ? PA.boardPiece(code) : "";
    p.style.animationDelay = code ? (-Math.random() * 6).toFixed(2) + "s" : "";
    p.className = "pc" + (code ? " on " + (code === code.toUpperCase() ? "w" : "b") : "");
  };
  PA.repaintPieces = host => (host || document).querySelectorAll(".board .pc.on").forEach(p => PA.setPiece(p, p.dataset.code));
  const svgUrl = s => "url(\"data:image/svg+xml," + encodeURIComponent(s) + "\")";
  const giuAnh = [];
  function applyBoard() {
    /* tải sẵn ảnh quân để lúc đi quân không bị chớp */
    if (ban.anh && !giuAnh.length) for (const m of "wb") for (const q of "kqbnrp") { const im = new Image(); im.src = ban.anh + m + q + ".webp"; giuAnh.push(im); }
    const root = document.documentElement, t = ban, set = (k, v) => (v ? root.style.setProperty(k, v) : root.style.removeProperty(k)), own = !t.draw;
    root.dataset.ban = t.id;
    set("--b-l", own && t.l); set("--b-d", own && t.d); set("--b-f", own && t.frame); set("--b-f2", own && t.f2); set("--b-mark", own && t.mark);
    set("--b-tl", own && t.lab[0]); set("--b-td", own && t.lab[1]);
    set("--b-img", t.id === "hiepsi" ? PA.marbleBoard() : t.ban ? `url("${new URL(t.ban, document.baseURI).href}")` : own ? (t.pat ? svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><g opacity="${t.op}">${t.pat}</g></svg>`) : "none") : "");
    PA.repaintPieces();
    window.dispatchEvent(new Event("pamos:banco"));
  }
  PA.setBoard = id => { ban = BOARDS.find(b => b.id === id) || BOARDS[0]; try { localStorage.setItem(BAN_KEY, ban.id); } catch (err) { /* không lưu được thì thôi */ } applyBoard(); };
  /* Đổi ở trang khác (hoặc bấm nút quay lại) thì trang này cũng đổi theo. */
  const syncBoard = () => { const b = readBoard(); if (b !== ban) { ban = b; applyBoard(); } };
  window.addEventListener("pageshow", syncBoard);
  window.addEventListener("storage", e => { if (e.key === BAN_KEY) syncBoard(); });
  applyBoard();

  /* Bảng chọn giao diện, có hình xem trước. */
  PA.pickBoard = opener => {
    if (document.querySelector(".modal")) return;
    const el = PA.el, back = el("div", "modal-back"), box = el("div", "modal ban-modal"), grid = el("div", "ban-grid"), x = el("button", "modal-x", "✕");
    box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "Chọn giao diện cờ");
    x.type = "button"; x.setAttribute("aria-label", "Đóng");
    const close = () => { back.remove(); document.removeEventListener("keydown", key); if (opener && opener.isConnected) opener.focus({ preventScroll: true }); };
    const key = e => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab") return;
      const all = [...box.querySelectorAll("button")], i = all.indexOf(document.activeElement), to = e.shiftKey ? (i <= 0 ? all.length - 1 : -1) : (i === all.length - 1 ? 0 : -1);
      if (to >= 0) { e.preventDefault(); all[to].focus(); }
    };
    BOARDS.forEach(t => {
      const on = t === ban, b = el("button", "ban-opt" + (on ? " on" : "")); b.type = "button"; b.setAttribute("aria-pressed", String(on));
      let s = "";
      ["nbqp", "PKBN"].forEach((row, r) => [...row].forEach((code, q) => {
        s += `<rect x="${q * 100}" y="${r * 100}" width="100.5" height="100.5" fill="${(r + q) % 2 ? t.d : t.l}"/>` + ((r + q) % 2 && t.pat ? `<g transform="translate(${q * 100} ${r * 100})" opacity="${t.op}">${t.pat}</g>` : "")
          + PA.boardPiece(code, t).replace("<svg ", `<svg x="${q * 100 + 4}" y="${r * 100 + 4}" width="92" height="92" `);
      }));
      b.innerHTML = `<svg viewBox="0 0 400 200" aria-hidden="true">${s}</svg><span>${t.name}${on ? " ✓" : ""}</span>`;
      b.addEventListener("click", () => { PA.setBoard(t.id); close(); });
      grid.appendChild(b);
    });
    box.append(x, el("h2", null, "🎨 Chọn giao diện cờ"), grid, el("p", "src", "Dùng chung cho bài học và thẻ Đấu trên máy này."));
    back.appendChild(box); document.body.appendChild(back);
    x.addEventListener("click", close); back.addEventListener("click", e => { if (e.target === back) close(); });
    document.addEventListener("keydown", key);
    grid.querySelector(".on").focus({ preventScroll: true });
  };

  /* ---------- Hình chiến thắng ở thẻ Đấu: càng thắng mức cao càng nhiều sao, nền đổi màu ---------- */
  const WIN_SKY = [["#8FE0CC", "#FFF2C2", "#2B8573"], ["#F9BFA0", "#FFF3C4", "#B4532A"], ["#7ED0F7", "#D8F3C4", "#3F9A46"], ["#5B8DEF", "#BFE3FF", "#2F62C9"], ["#8A63E8", "#F0C9FF", "#6B3FC4"], ["#E8565B", "#FFD9A0", "#B9303A"], ["#1F2A5C", "#7A4FD0", "#C98A00"]];
  let winNo = 0;
  PA.cupSVG = () => { const g = "cup" + (++winNo); return `<svg viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" x2="1"><stop offset="0" stop-color="#FFE68A"/><stop offset=".5" stop-color="#FFC531"/><stop offset="1" stop-color="#E89A0C"/></linearGradient></defs>${cup(g)}</svg>`; };
  function cup(g) {
    const S = 'stroke="#8A5200" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
    return `<path d="M32 22 C6 18 6 58 40 60 M88 22 C114 18 114 58 80 60" fill="none" stroke="#8A5200" stroke-width="12" stroke-linecap="round"/><path d="M32 22 C6 18 6 58 40 60 M88 22 C114 18 114 58 80 60" fill="none" stroke="#FFC531" stroke-width="5.5" stroke-linecap="round"/>`
      + `<path d="M52 74 L50 94 L70 94 L68 74 Z" fill="url(#${g})" ${S}/><path d="M28 12 H92 C92 52 82 78 60 80 C38 78 28 52 28 12 Z" fill="url(#${g})" ${S}/><path d="M37 20 C38 44 43 58 51 66" fill="none" stroke="#FFF7D6" stroke-width="6" stroke-linecap="round" opacity=".85"/>`
      + `<rect x="36" y="94" width="48" height="9" rx="3" fill="url(#${g})" ${S}/><rect x="28" y="103" width="64" height="13" rx="4" fill="#7A4A2B" ${S}/>`
      + `<path d="M60 26 l5.6 11.6 12.7 1.7 -9.3 8.8 2.3 12.6 -11.3 -6.1 -11.3 6.1 2.3 -12.6 -9.3 -8.8 12.7 -1.7 Z" fill="#FFF3B8" stroke="#C47F00" stroke-width="2.5" stroke-linejoin="round"/>`;
  }
  PA.winArt = (rank, sub) => {
    const n = ++winNo, [top, low, rib] = WIN_SKY[rank] || WIN_SKY[0], star = (x, y, s, on) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -10 L2.9 -3.6 9.8 -3 4.6 1.7 6.2 8.5 0 4.9 -6.2 8.5 -4.6 1.7 -9.8 -3 -2.9 -3.6 Z" fill="${on ? "#FFD23F" : "rgba(255,255,255,.35)"}" stroke="${on ? "#8A5200" : "rgba(60,40,20,.35)"}" stroke-width="1.6" stroke-linejoin="round"/>`;
    const rays = Array.from({ length: 12 }, (_, i) => `<path d="M0 0 L-26 -330 L26 -330 Z" transform="rotate(${i * 30})"/>`).join("");
    const bits = [[40, 40, "#FF7EB6"], [84, 74, "#FFD23F"], [112, 26, "#7CE0A3"], [300, 28, "#FF8A65"], [336, 66, "#74C0FC"], [368, 34, "#FFD23F"], [28, 112, "#74C0FC"], [376, 112, "#FF7EB6"]].map(([x, y, f], i) => `<rect x="${x}" y="${y}" width="9" height="13" rx="2" fill="${f}" transform="rotate(${i * 37} ${x} ${y})"/>`).join("");
    return `<svg class="win-art" viewBox="0 0 400 260" role="img" aria-label="Chiến thắng! ${sub}"><defs><linearGradient id="ws${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${low}"/></linearGradient><linearGradient id="wc${n}" x1="0" x2="1"><stop offset="0" stop-color="#FFE68A"/><stop offset=".5" stop-color="#FFC531"/><stop offset="1" stop-color="#E89A0C"/></linearGradient><clipPath id="wk${n}"><rect width="400" height="260" rx="20"/></clipPath></defs>`
      + `<g clip-path="url(#wk${n})"><rect width="400" height="260" fill="url(#ws${n})"/><g transform="translate(200 105)"><g class="win-rays" fill="#FFFFFF" opacity=".2">${rays}</g></g><ellipse cx="200" cy="268" rx="250" ry="62" fill="#6DBB57"/><ellipse cx="200" cy="274" rx="250" ry="58" fill="#5AA848"/>${bits}`
      + `<g transform="translate(300 128) rotate(68 40 50)">${piece("k", 82)}</g><g class="win-hop"><g transform="translate(22 92) scale(1.12)">${PIECES.n(SKIN.w)}<path d="M31 70 Q50 80 73 68 L74 77 Q51 89 30 79 Z" fill="#F2545B" stroke="#6B4528" stroke-width="3" stroke-linejoin="round"/></g></g>`
      + `<g transform="translate(122 38) scale(1.3)">${cup("wc" + n)}</g>${WIN_SKY.map((_, i) => star(122 + i * 26, 22, 1.08, i <= rank)).join("")}`
      + `<path d="M46 204 L22 194 L34 214 L22 236 L52 236 Z M354 204 L378 194 L366 214 L378 236 L348 236 Z" fill="${rib}" stroke="#3B2A20" stroke-width="3" stroke-linejoin="round"/><path d="M44 194 Q200 180 356 194 L356 234 Q200 220 44 234 Z" fill="${rib}" stroke="#3B2A20" stroke-width="3" stroke-linejoin="round"/>`
      + `<text x="200" y="217" text-anchor="middle" font-size="29" font-weight="800" fill="#FFFFFF" font-family="'Baloo 2','Nunito',system-ui,sans-serif" letter-spacing="1.5">CHIẾN THẮNG!</text><text x="200" y="250" text-anchor="middle" font-size="17" font-weight="800" fill="#FFFFFF" stroke="#2E5B25" stroke-width="4" paint-order="stroke" font-family="'Baloo 2','Nunito',system-ui,sans-serif">${sub}</text></g></svg>`;
  };

  /* ---------- Vương quốc cờ: mở khóa dần theo số sao ---------- */
  const at = (x, y, inner, cls, label) => `<g transform="translate(${x} ${y})"><g class="thing ${cls || ""}" tabindex="0" role="img" aria-label="${label}"><title>${label}</title>${inner}</g></g>`;
  const piece = (code, size) => `<g transform="scale(${size / 100})">${PIECES[code.toLowerCase()](SKIN[code === code.toUpperCase() ? "w" : "b"])}</g>`;
  PA.KINGDOM = [
    { need: 0, name: "Lều của người học", draw: () => at(90, 300, pa("M0 70 L55 0 L110 70 Z", "#FF8A65", 'stroke="#7A3E2B" stroke-width="4" stroke-linejoin="round"') + pa("M40 70 L55 34 L70 70 Z", "#7A3E2B"), "", "Lều của người học") },
    { need: 2, name: "Cây táo", draw: () => at(10, 215, pa("M42 150 L46 90 L60 90 L64 150 Z", "#8D5A34") + c(53, 62, 44, "#5FB85A") + c(24, 82, 28, "#6CC866") + c(82, 82, 28, "#6CC866") + c(40, 55, 7, "#F2545B") + c(72, 74, 7, "#F2545B") + c(28, 88, 7, "#F2545B"), "sway", "Cây táo") },
    { need: 5, name: "Vườn hoa", draw: () => [[215, 380, "#FF7EB6"], [245, 395, "#FFD34D"], [275, 378, "#B79CFF"], [305, 397, "#FF8A65"]].map(([x, y, f], i) => at(x, y, `<path d="M0 0 L0 22" stroke="#2E7D32" stroke-width="4"/>` + [0, 72, 144, 216, 288].map(d => `<circle cx="${(9 * Math.cos(d * Math.PI / 180)).toFixed(1)}" cy="${(9 * Math.sin(d * Math.PI / 180)).toFixed(1)}" r="7" fill="${f}"/>`).join("") + c(0, 0, 5, "#FFF3B0"), "sway d" + i, "Vườn hoa")).join("") },
    { need: 8, name: "Ngôi nhà gỗ", draw: () => at(225, 250, pa("M8 44 L8 104 L112 104 L112 44 Z", "#FFE0B2", 'stroke="#7A4A2B" stroke-width="4"') + pa("M-4 48 L60 0 L124 48 Z", "#E5655B", 'stroke="#7A3E2B" stroke-width="4" stroke-linejoin="round"') + pa("M48 104 L48 66 Q60 56 72 66 L72 104 Z", "#8D5A34") + pa("M20 62 h18 v18 h-18 z M82 62 h18 v18 h-18 z", "#9BD8F5", 'stroke="#7A4A2B" stroke-width="3"'), "", "Ngôi nhà gỗ") },
    { need: 12, name: "Bạn Tốt nhỏ", draw: () => at(345, 340, piece("P", 62), "hop", "Bạn Tốt nhỏ") },
    { need: 16, name: "Ao vịt", draw: () => at(420, 372, e(75, 22, 82, 24, "#7FD4F5", 'stroke="#3A9BC1" stroke-width="3"') + `<g class="swim">` + e(66, 14, 20, 12, "#FFE066") + c(84, 2, 10, "#FFE066") + c(87, 0, 2.2, INK) + pa("M93 3 L104 6 L93 9 Z", "#FFA62B") + `</g>`, "", "Ao vịt") },
    { need: 22, name: "Cối xay gió", draw: () => at(600, 190, pa("M18 150 L30 40 L70 40 L82 150 Z", "#F5E6C8", 'stroke="#7A4A2B" stroke-width="4" stroke-linejoin="round"') + pa("M40 150 v-30 q10 -10 20 0 v30 z", "#8D5A34") + `<g transform="translate(50 44)"><g class="spin">` + [0, 90, 180, 270].map(d => `<path d="M0 0 L-10 -58 L10 -58 Z" fill="#FF8A65" stroke="#7A3E2B" stroke-width="3" transform="rotate(${d})"/>`).join("") + `</g>${c(0, 0, 7, "#7A3E2B")}</g>`, "", "Cối xay gió") },
    { need: 28, name: "Tháp canh Xe", draw: () => at(505, 268, piece("R", 112), "", "Tháp canh Xe") },
    { need: 35, name: "Lâu đài cờ", draw: () => at(330, 150, pa("M20 140 V60 H40 V75 H55 V60 H75 V75 H85 V35 H95 V50 H105 V35 H115 V75 H125 V60 H145 V75 H160 V60 H180 V140 Z", "#D9CCF2", 'stroke="#5A4A86" stroke-width="4" stroke-linejoin="round"') + pa("M82 140 v-34 q18 -22 36 0 v34 z", "#7A5C9E") + pa("M100 35 V4 L128 13 L100 22", "#F2545B", 'stroke="#5A4A86" stroke-width="3"'), "", "Lâu đài cờ") },
    { need: 42, name: "Cầu vồng", draw: () => `<g class="rainbow">` + ["#FF6B6B", "#FFA94D", "#FFE066", "#8CE99A", "#74C0FC", "#B197FC"].map((f, i) => `<path d="M ${170 + i * 11} 250 A ${230 - i * 11} ${190 - i * 11} 0 0 1 ${630 - i * 11} 250" fill="none" stroke="${f}" stroke-width="11" opacity=".75"/>`).join("") + `</g>`, back: true },
    { need: 51, name: "Vua và Hậu ghé thăm", draw: () => at(385, 292, piece("K", 70), "hop d1", "Đức Vua") + at(455, 296, piece("Q", 70), "hop d3", "Hoàng Hậu") }
  ];
  /* ---------- Căn cứ quân sự (PAMOS CHESS II): đồ chơi quân đội kiểu hoạt hình, mốc sao tính cho 32 buổi = 96 sao ---------- */
  const STK = 'stroke="#3B2A20" stroke-width="3" stroke-linejoin="round"';
  const OL = "#6B8E23", OL2 = "#556B2F", OL3 = "#4B5320", STEEL = "#3A3A3A";
  const star = (cx, cy, R, f, ex) => pa(Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 ? R * 0.45 : R, a = -Math.PI / 2 + i * Math.PI / 5;
    return (i ? "L" : "M") + (cx + r * Math.cos(a)).toFixed(1) + " " + (cy + r * Math.sin(a)).toFixed(1);
  }).join(" ") + " Z", f, ex);
  const soldier = () => pa("M14 62 h8 v18 h-8 z M28 62 h8 v18 h-8 z", "#3E4A2A") + pa("M8 34 h34 v30 h-34 z", OL, STK) + pa("M8 50 h34 v5 h-34 z", "#3E2A1A") +
    c(25, 22, 13, "#FFD7B0", STK) + pa("M9 21 Q25 -2 41 21 Z", OL2, STK) + c(20, 25, 2.2, INK) + c(30, 25, 2.2, INK) +
    pa("M21 29 Q25 33 29 29", "none", `stroke="${INK}" stroke-width="2" stroke-linecap="round"`) + e(16, 30, 3, 2, "#FF8FA3", 'opacity=".7"') + e(34, 30, 3, 2, "#FF8FA3", 'opacity=".7"') +
    star(25, 44, 5, "#FFD34D");
  /* ---------- Hình nổi khối (bộ "máy gắp"): viền đậm, tô chuyển màu, có vệt sáng ---------- */
  const IGR = {
    o: ["#B4D85B", "#5F8A2C"], d: ["#789C3A", "#41621F"], s: ["#E3EBF1", "#8794A0"], k: ["#7C8A99", "#3C4855"],
    g: ["#FFE98A", "#F0A81C"], r: ["#FF8A6B", "#CC3B22"], w: ["#D9A064", "#8D5A2B"], b: ["#9BE7FF", "#2E86C9"],
    c: ["#7DBBFF", "#2A5FC7"], n: ["#5C6874", "#1D2630"]
  };
  const IDK = "#1B2A1F";
  const ISTAR = "M32 19 L35.53 28.15 L45.31 28.67 L37.71 34.85 L40.23 44.33 L32 39 L23.77 44.33 L26.29 34.85 L18.69 28.67 L28.47 28.15 Z";
  const istar = (cx, cy, sc, fill, sw) => '<path class="ln" style="stroke-width:' + sw + '" transform="translate(' + cx + " " + cy + ") scale(" + sc + ') translate(-32 -33)" fill="{' + fill + '}" d="' + ISTAR + '"/>';
  const ICO = {
    mu: '<clipPath id="pi-mu-c"><path d="M9 40 C9 20 21 11 32 11 C43 11 55 20 55 40 Z"/></clipPath>' +
      '<path class="ln" d="M9 40 C9 20 21 11 32 11 C43 11 55 20 55 40 Z" fill="{o}"/>' +
      '<g clip-path="url(#pi-mu-c)" fill="#41621F" opacity=".75"><path d="M8 26 Q20 20 25 30 Q17 37 8 34 Z"/><path d="M38 14 Q54 15 57 29 Q45 29 37 22 Z"/><path d="M27 39 Q35 30 46 35 L44 41 Z"/><path d="M22 14 Q30 10 34 16 Q28 20 22 18 Z"/></g>' +
      '<path class="ln" fill="none" d="M9 40 C9 20 21 11 32 11 C43 11 55 20 55 40"/>' +
      '<path d="M32 12 V38" stroke="' + IDK + '" stroke-opacity=".22" stroke-width="2"/>' +
      '<rect class="ln" x="5" y="38" width="54" height="11" rx="5.5" fill="{d}"/>' +
      '<circle cx="12" cy="43.5" r="1.3" fill="' + IDK + '" opacity=".5"/><circle cx="52" cy="43.5" r="1.3" fill="' + IDK + '" opacity=".5"/>' +
      '<path class="hl" d="M16 31 C18 22 25 17 32 17"/>' + istar(32, 27, .4, "g", 6),
    ongnhom: '<rect class="ln" x="24" y="29" width="16" height="12" rx="3" fill="{k}"/>' +
      '<path class="ln" d="M7 20 V50 Q7 58 16 58 Q25 58 25 50 V20 Z" fill="{o}"/>' +
      '<path class="ln" d="M39 20 V50 Q39 58 48 58 Q57 58 57 50 V20 Z" fill="{o}"/>' +
      '<rect class="ln" x="5.5" y="27" width="21" height="7" rx="3" fill="{k}" style="stroke-width:2.4"/><rect class="ln" x="37.5" y="27" width="21" height="7" rx="3" fill="{k}" style="stroke-width:2.4"/>' +
      '<path d="M7 44 H25 M39 44 H57" stroke="' + IDK + '" stroke-opacity=".3" stroke-width="2"/>' +
      '<circle class="ln" cx="32" cy="35" r="5" fill="{g}" style="stroke-width:2.2"/><path d="M32 32 V38" stroke="' + IDK + '" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round"/>' +
      '<ellipse class="ln" cx="16" cy="20" rx="9" ry="5" fill="{k}"/><ellipse cx="16" cy="20" rx="6" ry="3.2" fill="{b}" stroke="' + IDK + '" stroke-width="1.8"/><path d="M12.5 19.2 Q15 17.6 18 18" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="1.6" stroke-linecap="round"/>' +
      '<ellipse class="ln" cx="48" cy="20" rx="9" ry="5" fill="{k}"/><ellipse cx="48" cy="20" rx="6" ry="3.2" fill="{b}" stroke="' + IDK + '" stroke-width="1.8"/><path d="M44.5 19.2 Q47 17.6 50 18" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path class="hl" d="M11 38 V52 M43 38 V52" style="stroke-width:2.5"/>',
    jeep: '<rect class="ln" x="31" y="17" width="4.5" height="6" fill="{k}"/><rect class="ln" x="29" y="12" width="19" height="5" rx="2.5" fill="{k}"/>' +
      '<path class="ln" d="M5 37 H17 L22 22 H42 L47 37 H59 V48 H5 Z" fill="{o}"/>' +
      '<path class="ln" d="M24 35 L27 25 H39 L42 35 Z" fill="{b}"/><path d="M29.5 32 L31.5 27.5" stroke="#fff" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M6 40 H58" stroke="' + IDK + '" stroke-opacity=".3" stroke-width="2"/>' +
      '<rect class="ln" x="3" y="43" width="58" height="7" rx="3.5" fill="{d}"/>' +
      '<rect class="ln" x="52" y="37" width="7" height="6" rx="1.5" fill="{k}" style="stroke-width:2"/><path d="M54.5 38 V42 M57 38 V42" stroke="' + IDK + '" stroke-width="1.2"/>' +
      '<circle class="ln" cx="50" cy="39.5" r="2.6" fill="{g}" style="stroke-width:1.8"/>' + istar(30, 41, .36, "g", 5.5) +
      '<path d="M6 50 A11 11 0 0 1 28 50 Z" fill="' + IDK + '"/><path d="M36 50 A11 11 0 0 1 58 50 Z" fill="' + IDK + '"/>' +
      '<circle class="ln" cx="17" cy="50" r="9" fill="{n}"/><circle cx="17" cy="50" r="4.4" fill="#D5DEE5" stroke="' + IDK + '" stroke-width="2"/><circle cx="17" cy="50" r="1.3" fill="' + IDK + '"/>' +
      '<circle class="ln" cx="47" cy="50" r="9" fill="{n}"/><circle cx="47" cy="50" r="4.4" fill="#D5DEE5" stroke="' + IDK + '" stroke-width="2"/><circle cx="47" cy="50" r="1.3" fill="' + IDK + '"/>',
    phao: '<g transform="rotate(-18 30 32)">' +
      '<rect class="ln" x="14" y="21" width="40" height="16" rx="8" fill="{k}"/>' +
      '<rect class="ln" x="50" y="18" width="9" height="22" rx="3" fill="{s}"/>' +
      '<circle class="ln" cx="14" cy="29" r="6.5" fill="{s}"/>' +
      '<path class="hl" d="M20 25.5 H45" style="stroke-width:3"/></g>' +
      '<path class="ln" d="M12 43 H42 L38 52 H16 Z" fill="{w}"/>' +
      '<circle class="ln" cx="28" cy="50" r="11" fill="{w}"/><circle cx="28" cy="50" r="3" fill="{k}" stroke="' + IDK + '" stroke-width="2"/>' +
      '<path d="M28 40 V60 M18 50 H38 M21 43 L35 57 M35 43 L21 57" stroke="' + IDK + '" stroke-width="2" stroke-linecap="round"/>' +
      '<circle class="ln" cx="53" cy="55" r="6" fill="{n}"/>',
    huychuong: '<path class="ln" d="M48 4 H34 L26 31 H40 Z" fill="{c}"/><path class="ln" d="M16 4 H30 L38 31 H24 Z" fill="{r}"/>' +
      '<circle class="ln" cx="32" cy="43" r="17" fill="{g}"/>' +
      '<circle cx="32" cy="43" r="12" fill="none" stroke="#B87812" stroke-width="2.5"/>' +
      istar(32, 43.5, .6, "r", 5) + '<path class="hl" d="M20 37 C22 31 27 28 32 27"/>',
    xetang: '<rect class="ln" x="4" y="40" width="56" height="18" rx="9" fill="{n}"/>' +
      '<path d="M12 41.5 V56.5 M20 41.5 V56.5 M28 41.5 V56.5 M36 41.5 V56.5 M44 41.5 V56.5 M52 41.5 V56.5" stroke="#000" stroke-opacity=".38" stroke-width="1.6"/>' +
      [13, 22.5, 32, 41.5, 51].map(x => '<circle cx="' + x + '" cy="49" r="4.3" fill="#D5DEE5" stroke="' + IDK + '" stroke-width="2"/>').join("") +
      '<path class="ln" d="M9 42 L14 29 H50 L56 42 Z" fill="{o}"/>' +
      '<path d="M15 36 H49" stroke="' + IDK + '" stroke-opacity=".3" stroke-width="2"/>' +
      '<path d="M40 16 L44 3" stroke="' + IDK + '" stroke-width="2" stroke-linecap="round"/><circle cx="44.3" cy="2.8" r="1.8" fill="#FF5A36" stroke="' + IDK + '" stroke-width="1.2"/>' +
      '<rect class="ln" x="42" y="19.5" width="17" height="7" rx="3.5" fill="{k}"/><rect class="ln" x="56" y="17.5" width="6" height="11" rx="2" fill="{k}"/>' +
      '<path class="ln" d="M19 30 L21 19 Q22 15 26 15 H40 Q44 15 45 19 L47 30 Z" fill="{d}"/>' +
      '<ellipse class="ln" cx="30" cy="14" rx="5.5" ry="3.2" fill="{o}" style="stroke-width:2.2"/><path d="M27 14 H33" stroke="' + IDK + '" stroke-width="1.6" stroke-linecap="round"/>' +
      istar(32, 36.5, .32, "g", 6.5) + '<path class="hl" d="M24 21 H36" style="stroke-width:3"/><path class="hl" d="M15 33 H24" style="stroke-width:2.5"/>',
    maybay: '<g transform="translate(32 32) scale(.9) rotate(35) translate(-32 -32)">' +
      '<path class="ln" d="M32 46 L44 58 V61 L32 57 L20 61 V58 Z" fill="{d}"/>' +
      '<path class="ln" d="M32 22 L60 44 V51 L32 43 L4 51 V44 Z" fill="{d}"/>' +
      '<rect class="ln" x="9" y="47" width="4" height="9" rx="2" fill="{s}" style="stroke-width:2"/><rect class="ln" x="51" y="47" width="4" height="9" rx="2" fill="{s}" style="stroke-width:2"/>' +
      '<path d="M14 47 L24 41 M50 47 L40 41" stroke="' + IDK + '" stroke-opacity=".35" stroke-width="2"/>' +
      '<path class="ln" d="M32 3 C38 12 39 38 36 57 H28 C25 38 26 12 32 3 Z" fill="{o}"/>' +
      '<path d="M32 4 C34 7 35 10 35.4 14 H28.6 C29 10 30 7 32 4 Z" fill="{k}" stroke="' + IDK + '" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<path d="M32 34 V54" stroke="' + IDK + '" stroke-opacity=".3" stroke-width="2"/>' +
      '<rect class="ln" x="28.5" y="54" width="7" height="5" rx="2" fill="{k}" style="stroke-width:2"/>' +
      '<ellipse class="ln" cx="32" cy="21" rx="3.6" ry="7" fill="{b}" style="stroke-width:2.2"/><path d="M31 17 V21" stroke="#fff" stroke-opacity=".7" stroke-width="1.6" stroke-linecap="round"/>' +
      '<circle cx="48" cy="45" r="3" fill="{r}" stroke="' + IDK + '" stroke-width="1.6"/><circle cx="16" cy="45" r="3" fill="{r}" stroke="' + IDK + '" stroke-width="1.6"/></g>'
  };
  /* Vẽ một hình nổi khối: sc = tỉ lệ phóng (hình gốc 64x64). Màu chuyển sắc được khai báo ngay trong hình. */
  const ico = (id, sc) => {
    const body = ICO[id].replace(/class="ln"/g, 'class="iln"').replace(/class="hl"/g, 'class="ihl"');
    const defs = [...new Set((body.match(/\{(\w)\}/g) || []).map(m => m[1]))].map(k =>
      `<linearGradient id="pi-${id}-${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${IGR[k][0]}"/><stop offset="1" stop-color="${IGR[k][1]}"/></linearGradient>`).join("");
    return `<g transform="scale(${sc})"><defs>${defs}</defs><g filter="url(#pa-bev)">${body.replace(/\{(\w)\}/g, (m, k) => `url(#pi-${id}-${k})`)}</g></g>`;
  };
  const BEV = '<defs><filter id="pa-bev" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">' +
    '<feGaussianBlur in="SourceAlpha" stdDeviation="1.6" result="blur"/>' +
    '<feDiffuseLighting in="blur" surfaceScale="3" diffuseConstant="1" lighting-color="#ffffff" result="diff"><feDistantLight azimuth="225" elevation="58"/></feDiffuseLighting>' +
    '<feComposite in="SourceGraphic" in2="diff" operator="arithmetic" k1="1.12" k2="0" k3="0" k4="0" result="lit"/>' +
    '<feSpecularLighting in="blur" surfaceScale="3" specularConstant=".28" specularExponent="22" lighting-color="#ffffff" result="spec"><feDistantLight azimuth="225" elevation="45"/></feSpecularLighting>' +
    '<feComposite in="spec" in2="lit" operator="in" result="specIn"/>' +
    '<feComposite in="lit" in2="specIn" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" result="out"/>' +
    '<feComposite in="out" in2="SourceAlpha" operator="in"/></filter></defs>';
  PA.ARMY = {
    scene: { title: "Căn cứ", icon: "🎖️", hills: ["#B9CF8A", "#9DB872"], done: "Bạn đã mở toàn bộ căn cứ! 🎖️", claw: true },
    items: [
      { need: 0, name: "Lều chỉ huy", draw: () => at(85, 300, pa("M0 70 L55 0 L110 70 Z", OL, STK) + pa("M40 70 L55 34 L70 70 Z", "#2F3518") + pa("M55 0 v-18", "none", 'stroke="#3B2A20" stroke-width="3"') + pa("M55 -18 h16 l-4 5 l4 5 h-16 z", "#F2545B"), "", "Lều chỉ huy") },
      { need: 4, name: "Ống nhòm", draw: () => at(20, 372, ico("ongnhom", 1.0), "bob", "Ống nhòm") },
      { need: 8, name: "Bao cát", draw: () => at(560, 372, [0, 1, 2, 3, 4].map(i => e(12 + i * 24, 24, 13, 8, "#D2B48C", STK)).join("") + [0, 1, 2, 3].map(i => e(24 + i * 24, 12, 13, 8, "#E0C49C", STK)).join(""), "", "Bao cát") },
      { need: 12, name: "Mũ sắt", draw: () => at(222, 372, ico("mu", 1.1), "", "Mũ sắt") },
      { need: 16, name: "Cờ đội PAMOS", draw: () => at(28, 215, pa("M4 0 v150", "none", 'stroke="#7A4A2B" stroke-width="5" stroke-linecap="round"') + pa("M6 4 h70 l-10 20 l10 20 h-70 z", "#F2545B", STK) + `<g transform="translate(18 5) scale(.36)">${PIECES.n(SKIN.w)}</g>`, "sway", "Cờ đội PAMOS") },
      { need: 24, name: "Chú lính nhỏ", draw: () => at(300, 335, soldier(), "hop", "Chú lính nhỏ") },
      { need: 32, name: "Xe jeep", draw: () => at(419, 324, ico("jeep", 1.7), "rumble", "Xe jeep") },
      { need: 40, name: "Tháp canh", draw: () => at(612, 170, pa("M12 150 L25 52 M78 150 L65 52 M17 112 L73 112 M21 82 L69 82", "none", 'stroke="#7A4A2B" stroke-width="6" stroke-linecap="round"') +
          pa("M15 30 h60 v25 h-60 z", "#C9A26B", STK) + pa("M28 36 h34 v12 h-34 z", "#3E2A1A") + pa("M5 30 L45 0 L85 30 Z", OL2, STK) + c(45, 42, 4, "#FFE066", 'class="blink"'), "", "Tháp canh") },
      { need: 48, name: "Súng máy", draw: () => at(592, 340, pa("M14 24 L4 40 M14 24 L26 40", "none", `stroke="${STEEL}" stroke-width="4" stroke-linecap="round"`) + pa("M24 9 h52 v8 h-52 z", STEEL, STK) +
          pa("M0 3 h30 v20 h-30 z", OL3, STK) + pa("M6 23 h14 v9 h-14 z", "#8D6E3F", STK) + `<g class="muzzle">${star(90, 13, 12, "#FFD34D")}${star(90, 13, 6, "#FFF6C8")}</g>`, "gunfire", "Súng máy") },
      { need: 56, name: "Khẩu pháo", draw: () => at(218, 264, ico("phao", 1.6) + `<g class="cpuff">${c(100, 30, 8, "#F4F4F4")}${c(112, 22, 5, "#E3E3E3")}</g>`, "recoil", "Khẩu pháo") },
      { need: 64, name: "Xe tăng", draw: () => at(327, 196, ico("xetang", 1.9), "drive", "Xe tăng") },
      { need: 72, name: "Trực thăng", draw: () => at(60, 34, pa("M96 30 h46 v8 h-46 z", OL, STK) + pa("M136 22 v24", "none", `stroke="${STEEL}" stroke-width="4" stroke-linecap="round"`) +
          e(60, 36, 42, 21, OL, STK) + pa("M30 34 q0 -16 22 -16 v16 z", "#BDE7FF", STK) + star(72, 40, 6, "#FFD34D") +
          pa("M32 66 h56 M44 57 v9 M76 57 v9", "none", `stroke="${STEEL}" stroke-width="4" stroke-linecap="round"`) + pa("M58 15 h4 v-8 h-4 z", STEEL) +
          `<g class="rotor">${pa("M2 3 h116 v5 h-116 z", STEEL)}</g>`, "bob", "Trực thăng") },
      { need: 80, name: "Đội lính", draw: () => [0, 1, 2].map(i => at(448 + i * 44, 282 + (i % 2) * 6, soldier(), "hop d" + (i * 72), "Đội lính")).join("") },
      { need: 88, name: "Máy bay chiến đấu", draw: () => at(417, 18, ico("maybay", 1.6) + pa("M-26 52 h18 M-32 62 h22 M-26 72 h18", "none", 'stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"'), "bob d1", "Máy bay chiến đấu") },
      { need: 96, name: "Huân chương chiến thắng", draw: () => at(283, 20, ico("huychuong", 1.5), "bob", "Huân chương chiến thắng") }
    ]
  };
  /* ---------- Căn cứ Skibidi (PAMOS CHESS III): hình tự vẽ kiểu hoạt hình, cùng cách tô nổi khối với bộ máy gắp ---------- */
  Object.assign(IGR, { p: ["#FFFFFF", "#C3CFDB"], y: ["#FFE2BF", "#E7AC78"], u: ["#5B6D92", "#222D4B"] });
  const ln = (d, f, ex) => '<path class="ln" d="' + d + '" fill="' + f + '" ' + (ex || "") + "/>";
  const box = (x, y, w, h, r, f) => '<rect class="ln" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + f + '"/>';
  const dotl = (x, y, r, f) => '<circle class="ln" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '" style="stroke-width:2"/>';
  const stroke = (d, w, col) => '<path d="' + d + '" fill="none" stroke="' + (col || IDK) + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>';
  /* Đầu người thò lên từ bồn cầu: mắt to, miệng cười hát */
  const SKHEAD = dotl(32, 23, 14, "{y}") +
    stroke("M19 18 Q22 7 32 8 Q43 7 45 18 Q38 12 32 14 Q26 11 19 18", 2.5, "#6B4528") +
    '<circle cx="26.5" cy="20" r="4.2" fill="#fff" stroke="' + IDK + '" stroke-width="1.5"/><circle cx="37.5" cy="20" r="4.2" fill="#fff" stroke="' + IDK + '" stroke-width="1.5"/>' +
    '<circle cx="27.3" cy="19.4" r="2" fill="' + IDK + '"/><circle cx="36.7" cy="19.4" r="2" fill="' + IDK + '"/>' +
    '<path d="M24 27 Q32 39 40 27 Z" fill="#8E2430" stroke="' + IDK + '" stroke-width="1.8" stroke-linejoin="round"/><path d="M26 28.2 H38" stroke="#fff" stroke-width="2" stroke-linecap="round"/>';
  const BOWL = box(8, 31, 48, 8, 4, "{p}") + ln("M12 39 H52 C52 50 44 55 40 56 V59 H24 V56 C20 55 12 50 12 39 Z", "{p}") + box(19, 58, 26, 5, 2.5, "{p}") +
    '<path class="hl" d="M17 43 C18 48 21 51 25 52"/>';
  const TOILET = box(15, 6, 34, 26, 5, "{p}") + box(42, 10, 5, 3, 1.5, "{s}") + SKHEAD + BOWL;
  /* Thân người mặc vest, dùng chung cho Người Camera, Người Loa, Người TV */
  const SUIT = box(11, 36, 8, 18, 4, "{u}") + box(45, 36, 8, 18, 4, "{u}") + dotl(15, 55, 3.5, "{y}") + dotl(49, 55, 3.5, "{y}") +
    box(22, 52, 8, 11, 3, "{u}") + box(34, 52, 8, 11, 3, "{u}") + ln("M19 54 V39 Q19 33 26 33 H38 Q45 33 45 39 V54 Z", "{u}") +
    ln("M27 33 L32 45 L37 33 Z", "{p}", 'style="stroke-width:1.8"') + ln("M30.5 36 H33.5 L35 45 L32 48 L29 45 Z", "{r}", 'style="stroke-width:1.6"');
  const CAMHEAD = box(36, 2, 11, 6, 2, "{s}") + box(13, 6, 38, 26, 5, "{k}") + dotl(30, 19, 10, "{n}") + dotl(30, 19, 5.5, "{b}") +
    '<circle cx="28" cy="17" r="1.8" fill="#fff"/>' + dotl(45, 11, 2.4, "{r}") + '<path class="hl" d="M17 11 H25"/>';
  const SPKHEAD = box(15, 1, 34, 32, 6, "{k}") + dotl(32, 22, 9, "{n}") + dotl(32, 22, 4.5, "{k}") + '<circle cx="32" cy="22" r="1.8" fill="#E3EBF1"/>' +
    dotl(32, 7.5, 3.5, "{s}") + stroke("M9 12 Q5 18 9 24", 2.5) + stroke("M55 12 Q59 18 55 24", 2.5);
  const TVHEAD = stroke("M26 8 L19 1 M38 8 L45 1", 2.5) + box(11, 7, 42, 27, 6, "{k}") + box(15, 11, 30, 19, 3, "{b}") +
    '<ellipse cx="23" cy="18" rx="2.2" ry="3" fill="' + IDK + '"/><ellipse cx="37" cy="18" rx="2.2" ry="3" fill="' + IDK + '"/>' + stroke("M24 24 Q30 29 36 24", 2) +
    dotl(49, 15, 1.8, "{g}") + dotl(49, 22, 1.8, "{r}") + '<path class="hl" d="M18 15 H24"/>';
  /* Thân máy to của ba "Đại" nhân vật */
  const MECH = box(2, 34, 11, 22, 5, "{k}") + box(51, 34, 11, 22, 5, "{k}") + box(0, 52, 15, 10, 4, "{s}") + box(49, 52, 15, 10, 4, "{s}") +
    box(18, 52, 11, 12, 3, "{n}") + box(35, 52, 11, 12, 3, "{n}") + ln("M10 33 H54 L48 55 H16 Z", "{u}") + dotl(32, 43, 6.5, "{g}") + istar(32, 43, .2, "r", 6) +
    box(8, 30, 14, 9, 4, "{s}") + box(42, 30, 14, 9, 4, "{s}");
  const PROP = (x, y) => '<ellipse class="ln" cx="' + x + '" cy="' + y + '" rx="10" ry="2.8" fill="{s}" style="stroke-width:1.8"/>' + dotl(x, y + 1, 2, "{k}");
  Object.assign(ICO, {
    toilet: TOILET,
    giay: ln("M18 46 C6 46 6 60 18 60 H46 V46 Z", "{p}") + stroke("M22 53 H42", 1.4, "#9AA9B8") + box(13, 14, 38, 34, 7, "{p}") +
      '<ellipse class="ln" cx="32" cy="14" rx="19" ry="7" fill="{p}"/><ellipse class="ln" cx="32" cy="14" rx="7" ry="2.8" fill="{w}" style="stroke-width:2"/>' +
      stroke("M17 28 H47 M17 36 H47", 1.4, "#9AA9B8"),
    thut: box(28, 2, 8, 38, 4, "{w}") + box(25, 34, 14, 8, 3, "{k}") + ln("M10 56 C10 42 20 38 32 38 C44 38 54 42 54 56 Z", "{r}") + box(5, 53, 54, 8, 4, "{r}") +
      '<path class="hl" d="M17 51 C18 46 22 43 27 43"/>',
    not: ln("M22 12 L52 5 V14 L22 21 Z", "{c}") + box(21, 14, 5, 34, 2, "{c}") + box(48, 8, 5, 32, 2, "{c}") +
      '<ellipse class="ln" cx="17" cy="49" rx="10" ry="7.5" fill="{c}" transform="rotate(-20 17 49)"/><ellipse class="ln" cx="44" cy="41" rx="10" ry="7.5" fill="{c}" transform="rotate(-20 44 41)"/>' +
      dotl(56, 56, 5, "{g}") + box(59, 40, 3.5, 17, 1.5, "{g}") + '<path class="hl" d="M11 47 Q13 44 17 44"/>',
    camera: SUIT + CAMHEAD,
    loa: SUIT + SPKHEAD,
    tivi: SUIT + TVHEAD,
    bay: ln("M13 32 C2 28 1 40 5 46 C9 44 12 42 14 42 Z", "{s}") + ln("M51 32 C62 28 63 40 59 46 C55 44 52 42 50 42 Z", "{s}") +
      '<g transform="translate(6 12) scale(.8)">' + TOILET + "</g>" + box(30, 6, 4, 12, 2, "{k}") + PROP(23, 6) + PROP(41, 6),
    dcamera: MECH + '<g transform="translate(32 18) scale(1.08) translate(-32 -19)">' + CAMHEAD + "</g>",
    dloa: MECH + '<g transform="translate(32 17) scale(1.05) translate(-32 -18)">' + SPKHEAD + "</g>",
    drone: stroke("M20 30 L8 21 M44 30 L56 21 M20 40 L9 50 M44 40 L55 50", 4, "#3C4855") + PROP(9, 19) + PROP(55, 19) + box(16, 23, 32, 23, 8, "{k}") +
      dotl(32, 35, 8, "{n}") + dotl(32, 35, 4.5, "{b}") + '<circle cx="30.5" cy="33.5" r="1.4" fill="#fff"/>' + dotl(43, 28, 2, "{r}"),
    tenlua: '<g transform="translate(32 30) rotate(38) scale(.82) translate(-32 -34)">' +
      ln("M21 60 Q32 92 43 60 Z", "{g}") + ln("M26 60 Q32 78 38 60 Z", "{r}") +
      ln("M14 42 L2 62 L22 56 Z", "{r}") + ln("M50 42 L62 62 L42 56 Z", "{r}") + TOILET + "</g>",
    cup: box(15, 56, 34, 7, 2.5, "{w}") + box(27, 46, 10, 11, 2, "{g}") + stroke("M12 18 C2 18 2 34 16 34 M52 18 C62 18 62 34 48 34", 4, "#C98A12") +
      ln("M10 12 H54 C54 33 46 48 32 48 C18 48 10 33 10 12 Z", "{g}") + box(7, 7, 50, 9, 4.5, "{g}") + istar(32, 29, .5, "r", 5) +
      '<path class="hl" d="M16 21 C17 30 20 36 25 40"/>'
  });
  const put = (x, y, id, sc, cls, name) => at(x, y, ico(id, sc), cls, name);
  PA.SKIBIDI = {
    scene: { title: "Căn cứ Skibidi", icon: "🚽", hills: ["#BFE6D8", "#9AD3BE"], done: "Bạn đã mở toàn bộ Căn cứ Skibidi! 🚽", claw: true },
    items: [
      { need: 0, name: "Bồn cầu Skibidi", draw: () => put(92, 232, "toilet", 2.05, "bob", "Bồn cầu Skibidi") },
      { need: 4, name: "Cuộn giấy vệ sinh", draw: () => put(18, 368, "giay", 1.0, "", "Cuộn giấy vệ sinh") },
      { need: 8, name: "Cái thụt bồn cầu", draw: () => put(562, 362, "thut", 1.1, "sway", "Cái thụt bồn cầu") },
      { need: 12, name: "Nhạc dop dop", draw: () => put(222, 372, "not", 1.0, "bob d1", "Nhạc dop dop") },
      { need: 16, name: "Cờ Skibidi", draw: () => at(28, 215, pa("M4 0 v150", "none", 'stroke="#7A4A2B" stroke-width="5" stroke-linecap="round"') + pa("M6 4 h70 l-10 22 l10 22 h-70 z", "#7C5CD6", STK) +
          '<g transform="translate(18 6)">' + ico("toilet", .6) + "</g>", "sway", "Cờ Skibidi") },
      { need: 24, name: "Người Camera", draw: () => put(292, 322, "camera", 1.45, "hop", "Người Camera") },
      { need: 32, name: "Người Loa", draw: () => put(428, 312, "loa", 1.6, "rumble", "Người Loa") },
      { need: 40, name: "Người TV", draw: () => put(596, 212, "tivi", 1.75, "bob", "Người TV") },
      { need: 48, name: "Bồn cầu bay", draw: () => put(536, 108, "bay", 1.3, "bob d1", "Bồn cầu bay") },
      { need: 56, name: "Đại Camera", draw: () => put(205, 214, "dcamera", 1.9, "recoil", "Đại Camera") },
      { need: 64, name: "Đại Loa", draw: () => put(338, 176, "dloa", 2.0, "rumble", "Đại Loa") },
      { need: 72, name: "Camera bay", draw: () => put(66, 38, "drone", 1.55, "bob", "Camera bay") },
      { need: 80, name: "Đội Skibidi", draw: () => [0, 1, 2].map(i => put(466 + i * 44, 268 + (i % 2) * 14, "toilet", .8, "hop d" + (i * 72), "Đội Skibidi")).join("") },
      { need: 88, name: "Bồn cầu tên lửa", draw: () => put(420, 18, "tenlua", 1.55, "bob d1", "Bồn cầu tên lửa") },
      { need: 96, name: "Cúp Skibidi vàng", draw: () => put(283, 18, "cup", 1.5, "bob", "Cúp Skibidi vàng") }
    ]
  };
  /* ---------- Căn cứ ô tô (buổi 65-96): mỗi xe vẽ trong khung 64x64, mặt đường ở y = 58, đầu xe quay sang phải ---------- */
  Object.assign(IGR, { a: ["#FFC07A", "#E8701A"], v: ["#C7A6FF", "#7347C9"], h: ["#FFB3CF", "#E25C8E"] });
  const wheel = (x, r, y) => { r = r || 8; y = y || 58 - r; return '<circle class="ln" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="{n}"/>' +
    '<circle cx="' + x + '" cy="' + y + '" r="' + (r * .46).toFixed(1) + '" fill="#D5DEE5" stroke="' + IDK + '" stroke-width="1.8"/><circle cx="' + x + '" cy="' + y + '" r="1.3" fill="' + IDK + '"/>'; };
  const win = d => ln(d, "{b}", 'style="stroke-width:2.2"');
  const lamp = (x, y, f) => dotl(x, y, 2.4, f || "{g}");
  const glint = d => '<path class="hl" d="' + d + '"/>';
  const SEDAN = body => ln("M3 49 V41 Q3 35 10 34 L17 33 L24 24 Q26 21 30 21 H40 Q44 21 46 24 L52 33 Q62 34 62 42 V49 Z", body) +
    win("M22 33 L27 25 H34 V33 Z") + win("M37 25 H42 L48 33 H37 Z") + stroke("M35.5 34 V47", 1.6);
  const SPORT = body => ln("M2 48 Q2 41 11 39 L22 37 L31 28 Q33 26 37 26 H43 Q46 26 48 29 L53 37 L59 39 Q63 41 62 48 Z", body) +
    win("M26 37 L33 29 H42 L47 37 Z") + ln("M3 39 L2 31 H13 L12 35 H8 L9 39 Z", body) + glint("M8 43 H20");
  const VAN = (back, cab) => box(3, 17, 40, 32, 4, back) + ln("M43 49 V25 H53 Q55 25 56 27 L61 36 Q62 37 62 39 V49 Z", cab) + win("M46 29 H53 L58 37 H46 Z") + lamp(59, 43);
  Object.assign(ICO, {
    xemini: ln("M6 49 V39 Q6 35 12 34 L18 23 Q20 20 25 20 H39 Q44 20 46 24 L51 33 Q60 35 60 42 V49 Z", "{h}") +
      win("M17 33 L22 24 H31 V33 Z") + win("M35 24 H41 L46 33 H35 Z") + lamp(57, 40) + glint("M10 39 H18") + wheel(18) + wheel(47),
    sedan: SEDAN("{c}") + lamp(59, 40) + glint("M8 39 H18") + wheel(15) + wheel(49),
    taxi: box(27, 13, 13, 9, 2.5, "{p}") + stroke("M30 17.5 H37", 2.4) + SEDAN("{g}") +
      [8, 16, 24, 32, 40, 48].map((x, i) => '<rect x="' + x + '" y="' + (38 + (i % 2) * 3) + '" width="6" height="3" fill="' + IDK + '" opacity=".8"/>').join("") + lamp(59, 40, "{p}") + wheel(15) + wheel(49),
    xekem: VAN("{p}", "{h}") + win("M10 25 H34 V37 H10 Z") + ln("M8 25 H36 L34 20 H10 Z", "{r}") + stroke("M16 21 V24 M22 21 V24 M28 21 V24", 2, "#fff") +
      ln("M19 6 L24 18 L29 6 Z", "{w}") + dotl(21, 5, 4.5, "{h}") + dotl(27.5, 5, 4.5, "{p}") + dotl(24, 1.8, 3.2, "{r}") + stroke("M8 43 H38", 2.4, "#E25C8E") + wheel(15) + wheel(48),
    bantai: box(7, 26, 9, 9, 1.5, "{w}") + box(17, 24, 9, 11, 1.5, "{a}") + ln("M2 49 V34 H29 V23 Q29 21 31 21 H43 Q45 21 46 23 L52 33 Q62 34 62 42 V49 Z", "{r}") +
      win("M33 25 H42 L48 33 H33 Z") + stroke("M29 35 V47", 1.6) + lamp(59, 40) + glint("M6 39 H22") + wheel(14) + wheel(49),
    canhsat: box(24, 15, 9, 6, 2, "{r}") + box(33, 15, 9, 6, 2, "{c}") + SEDAN("{p}") + ln("M17 34 H47 V49 H17 Z", "{u}", 'style="stroke-width:2"') + istar(32, 41.5, .3, "g", 6) +
      lamp(59, 40) + wheel(15) + wheel(49),
    cuuthuong: box(16, 10, 12, 7, 3, "{r}") + VAN("{p}", "{p}") + ln("M18 23 H26 V29 H32 V37 H26 V43 H18 V37 H12 V29 H18 Z", "{r}", 'style="stroke-width:2"') +
      stroke("M36 43 H60", 3, "#CC3B22") + wheel(15) + wheel(48),
    xebuyt: box(2, 14, 60, 35, 8, "{g}") + [7, 19, 31].map(x => win("M" + x + " 20 H" + (x + 9) + " V31 H" + x + " Z")).join("") + win("M45 20 H55 Q58 20 58 24 V36 H45 Z") +
      stroke("M4 36 H42 M4 40 H60", 2) + lamp(59, 44, "{p}") + lamp(5, 44, "{r}") + box(22, 9, 20, 6, 3, "{a}") + wheel(14) + wheel(49),
    cuuhoa: box(12, 12, 8, 6, 2, "{c}") + ln("M2 49 V30 H39 V49 Z", "{r}") + ln("M39 49 V20 H53 Q55 20 56 22 L61 31 Q62 33 62 35 V49 Z", "{r}") + win("M43 24 H52 L58 33 H43 Z") +
      stroke("M3 24 H38 M3 18 H38 M7 18 V24 M13 18 V24 M19 18 V24 M25 18 V24 M31 18 V24 M36 18 V24", 2.2, "#8794A0") + stroke("M8 24 V30 M32 24 V30", 2.6) +
      box(6, 34, 10, 9, 2, "{s}") + box(19, 34, 10, 9, 2, "{s}") + stroke("M4 46 H60", 2.4, "#FFE98A") + lamp(59, 41) + wheel(14) + wheel(49),
    xeben: ln("M3 20 L38 24 L34 43 L8 41 Z", "{a}") + dotl(11, 19, 4.5, "{k}") + dotl(19, 17, 6, "{s}") + dotl(28, 19, 5, "{k}") + ln("M3 20 L38 24 L37.3 28 L3.6 24.5 Z", "{a}") +
      stroke("M14 28 L15 38 M24 29 L24 39", 2.4) + box(4, 42, 37, 7, 2, "{k}") + ln("M42 49 V24 H53 Q55 24 56 26 L61 34 Q62 36 62 38 V49 Z", "{g}") + win("M45 28 H53 L58 36 H45 Z") + lamp(59, 43, "{p}") + wheel(14) + wheel(29) + wheel(51),
    container: box(1, 13, 43, 32, 3, "{c}") + stroke("M7 17 V41 M13 17 V41 M19 17 V41 M25 17 V41 M31 17 V41 M37 17 V41", 1.8, "#2A5FC7") + box(10, 23, 25, 12, 3, "{p}") +
      istar(22.5, 29, .24, "r", 6) + box(1, 44, 46, 5, 2, "{k}") + ln("M46 49 V21 H55 Q57 21 58 23 L62 32 V49 Z", "{r}") + win("M49 25 H55 L59 33 H49 Z") + box(46, 12, 3, 12, 1.5, "{s}") +
      lamp(60, 43) + wheel(10, 7) + wheel(25, 7) + wheel(54, 7),
    quaivat: ln("M8 34 V27 Q8 24 12 24 H22 L27 13 Q28 11 31 11 H42 Q45 11 46 13 L51 24 Q59 25 59 31 V34 Z", "{v}") + win("M26 24 L30 15 H36 V24 Z") + win("M39 15 H42 L47 24 H39 Z") +
      ln("M10 27 Q20 24 30 30 Q22 29 24 33 Q17 31 10 33 Z", "{g}", 'style="stroke-width:1.6"') + lamp(56, 29) + stroke("M16 34 L24 45 M48 34 L40 45 M20 39 H44", 3.4, "#3C4855") +
      wheel(14, 13) + wheel(50, 13),
    sieuxe: SPORT("{r}") + lamp(59, 42) + stroke("M36 39 L33 46 M41 39 L38 46", 2) + wheel(15) + wheel(49),
    f1: stroke("M8 34 V44 M13 34 V44", 3, "#3C4855") + box(1, 27, 19, 8, 2.5, "{r}") + stroke("M5 31 H16", 2, "#fff") +
      ln("M8 49 L10 42 L21 40 L24 33 Q25 31 28 31 L30 38 H39 L42 40 L59 45 Q62 46 62 49 Z", "{o}") + dotl(34, 32, 6, "{p}") + stroke("M33 31 H39", 3.2, "#2A5FC7") +
      stroke("M24 45 H42", 2.6, "#fff") + box(51, 49, 13, 5, 2, "{r}") + wheel(14, 10) + wheel(46, 9) + glint("M24 42 H36"),
    xevang: SPORT("{g}") + ln("M28 22 L30 10 L35 17 L39 8 L43 17 L48 10 L49 22 Z", "{g}") + dotl(39, 19, 2, "{r}") + lamp(59, 42, "{p}") + wheel(15) + wheel(49) +
      stroke("M8 16 V26 M3 21 H13 M57 20 V28 M53 24 H61", 2, "#F0A81C")
  });
  /* Đặt xe sao cho bánh chạm mặt đường ở độ cao "day" */
  const car = (x, day, id, sc, cls, name) => put(x, day - 58 * sc, id, sc, cls, name);
  PA.CARS = {
    scene: { title: "Căn cứ Ô tô", icon: "🚗", hills: ["#CFE8B6", "#B6DB9B"], roads: [196, 290, 392], done: "Bạn đã mở toàn bộ Căn cứ Ô tô! 🏁", claw: true },
    items: [
      { need: 0, name: "Xe mini", draw: () => car(10, 418, "xemini", 1.7, "bob", "Xe mini") },
      { need: 4, name: "Xe sedan", draw: () => car(226, 418, "sedan", 1.7, "rumble", "Xe sedan") },
      { need: 8, name: "Xe taxi", draw: () => car(348, 418, "taxi", 1.7, "bob d1", "Xe taxi") },
      { need: 12, name: "Xe bán kem", draw: () => car(472, 418, "xekem", 1.75, "sway", "Xe bán kem") },
      { need: 16, name: "Xe bán tải", draw: () => car(598, 418, "bantai", 1.75, "rumble", "Xe bán tải") },
      { need: 24, name: "Xe cảnh sát", draw: () => car(8, 316, "canhsat", 1.8, "bob", "Xe cảnh sát") },
      { need: 32, name: "Xe cứu thương", draw: () => car(148, 316, "cuuthuong", 1.85, "bob d1", "Xe cứu thương") },
      { need: 40, name: "Xe buýt", draw: () => car(285, 316, "xebuyt", 1.95, "rumble", "Xe buýt") },
      { need: 48, name: "Xe cứu hỏa", draw: () => car(432, 316, "cuuhoa", 2.0, "rumble", "Xe cứu hỏa") },
      { need: 56, name: "Xe ben", draw: () => car(584, 316, "xeben", 2.0, "bob", "Xe ben") },
      { need: 64, name: "Xe container", draw: () => car(10, 222, "container", 2.1, "rumble", "Xe container") },
      { need: 72, name: "Xe bánh khổng lồ", draw: () => car(166, 222, "quaivat", 1.95, "hop", "Xe bánh khổng lồ") },
      { need: 80, name: "Siêu xe", draw: () => car(314, 222, "sieuxe", 1.85, "drive", "Siêu xe") },
      { need: 88, name: "Xe đua F1", draw: () => car(458, 222, "f1", 1.9, "drive", "Xe đua F1") },
      { need: 96, name: "Siêu xe vàng", draw: () => pa("M290 112 h140 v12 h-140 z", "#C3CFDB", STK) + pa("M314 124 h92 v14 h-92 z", "#8794A0", STK) + car(302, 114, "xevang", 1.8, "bob", "Siêu xe vàng") }
    ]
  };
  /* ---------- Căn cứ Chiến đấu (buổi 113-144): xe, tàu và máy bay chiến đấu; khung 64x64, bánh/mớn nước ở y = 58, đầu quay sang phải ---------- */
  const track = (x, y, w) => box(x, y, w, 14, 7, "{n}") +
    Array.from({ length: Math.round(w / 12) }, (_, i) => dotl(x + 7 + i * (w - 14) / (Math.round(w / 12) - 1), y + 7, 4, "{s}")).join("");
  const barrel = (d, w) => stroke(d, w + 2.4, IDK) + stroke(d, w, "#789C3A");
  const flame = (x, y) => ln("M" + x + " " + (y - 4) + " L" + (x - 13) + " " + y + " L" + x + " " + (y + 4) + " Z", "{a}", 'style="stroke-width:1.4"') +
    '<path d="M' + x + " " + (y - 2) + " L" + (x - 6) + " " + y + " L" + x + " " + (y + 2) + ' Z" fill="#FFE98A"/>';
  const rocket = (x, y) => ln("M" + x + " " + y + " h11 l5 2.5 l-5 2.5 h-11 z", "{p}", 'style="stroke-width:1.5"') + dotl(x + 1, y + 2.5, 1.6, "{r}");
  Object.assign(ICO, {
    wjeep: ln("M4 49 V36 H18 L22 27 H26 V36 H40 L44 30 H47 L50 36 L61 39 V49 Z", "{o}") + stroke("M22 27 V14 H36 V36", 2.4) +
      barrel("M27 20 L46 15", 3) + box(22, 17, 9, 8, 2, "{d}") + istar(33, 42.5, .24, "p", 6) + lamp(59, 42) + wheel(16, 9) + wheel(48, 9),
    wboc: barrel("M36 22 H60", 3.2) + box(24, 16, 16, 11, 4, "{d}") + ln("M3 46 L6 30 L14 25 H47 L61 37 L58 46 Z", "{o}") +
      box(12, 30, 7, 5, 1, "{b}") + box(23, 30, 7, 5, 1, "{b}") + stroke("M36 27 V44", 1.6) + lamp(56, 37) + wheel(12, 7) + wheel(26, 7) + wheel(40, 7) + wheel(53, 7),
    wcano: stroke("M14 34 V16", 2) + ln("M14 16 H27 L23 20 L27 24 H14 Z", "{r}") + ln("M19 42 V30 H36 L42 42 Z", "{p}") + win("M23 33 H34 L37 38 H23 Z") +
      barrel("M49 37 H62", 2.4) + dotl(49, 38, 4.5, "{k}") + ln("M2 42 H62 L53 56 H10 Z", "{s}") + stroke("M7 47 H57", 2.6, "#CC3B22") +
      stroke("M1 58 Q8 54 15 58 M46 58 Q53 54 62 58", 2.4, "#fff"),
    wnhe: track(6, 44, 52) + barrel("M38 30 H61", 3.6) + ln("M8 44 L13 36 H51 L57 44 Z", "{o}") + ln("M18 37 Q19 23 32 23 Q44 23 45 37 Z", "{o}") +
      box(25, 18, 11, 6, 3, "{d}") + istar(31, 31, .26, "g", 6),
    wphan: [0, 1, 2].map(i => '<g transform="rotate(-18 24 32)">' + rocket(20, 9 + i * 7) + "</g>").join("") + ln("M6 38 L40 26 L44 36 L10 44 Z", "{d}") +
      box(3, 42, 40, 7, 2, "{k}") + ln("M42 49 V28 H53 Q55 28 56 30 L61 37 Q62 39 62 41 V49 Z", "{o}") + win("M45 31 H53 L58 38 H45 Z") + lamp(59, 44) +
      wheel(12) + wheel(29) + wheel(51),
    wtuhanh: barrel("M36 25 L62 7", 4) + box(54, 6, 8, 6, 2, "{k}") + track(3, 44, 58) + ln("M5 44 L9 37 H57 L60 44 Z", "{o}") +
      ln("M9 37 L12 19 H38 L45 27 V37 Z", "{d}") + box(16, 23, 10, 7, 2, "{o}") + stroke("M14 19 V6", 1.6) + istar(35, 31, .22, "g", 6),
    wheli: stroke("M30 17 V24", 3) + '<g class="rotor">' + box(1, 14, 60, 3.4, 1.7, "{k}") + "</g>" + ln("M20 32 L3 28 V22 H7 L10 26 L24 28 Z", "{d}") +
      dotl(5, 22, 5, "{s}") + ln("M18 33 Q19 23 32 23 H42 Q56 27 60 37 Q55 44 42 44 H28 Q19 42 18 33 Z", "{o}") + win("M38 26 H43 Q52 29 55 35 H38 Z") +
      box(24, 39, 18, 5, 2, "{d}") + rocket(27, 46) + stroke("M28 44 V54 M46 44 V54 M22 55 H54", 2.4),
    wsub: stroke("M31 22 V10 H38", 3.2) + stroke("M26 24 V14", 2) + ln("M24 36 V22 Q24 20 26 20 H38 Q40 20 41 22 L43 36 Z", "{u}") +
      ln("M6 45 Q6 33 22 33 H46 Q62 35 62 45 Q62 55 46 56 H22 Q10 55 6 45 Z", "{k}") + stroke("M6 45 H1 M2 38 V52", 2.6) +
      [20, 31, 42].map(x => dotl(x, 44, 3.4, "{b}")).join("") + lamp(56, 43) + stroke("M2 60 Q10 56 18 60 M44 60 Q52 56 62 60", 2.4, "#fff"),
    wtank: track(1, 43, 62) + box(3, 39, 58, 8, 3, "{d}") + barrel("M42 28 H63", 4.6) + box(58, 25, 6, 6, 1.5, "{k}") + ln("M7 40 L13 34 H52 L60 40 Z", "{o}") +
      ln("M14 35 L19 20 H40 L48 27 L46 35 Z", "{o}") + [17, 25, 33].map(x => box(x, 29, 7, 5, 1, "{d}")).join("") + box(23, 15, 11, 6, 3, "{d}") +
      stroke("M20 20 L14 5", 1.6) + istar(41, 29, .22, "g", 6),
    wjet: flame(9, 34) + ln("M26 33 L15 17 H23 L40 31 Z", "{k}") + ln("M10 31 L7 16 H13 L21 30 Z", "{s}") +
      ln("M8 30 H42 Q56 31 63 35 Q56 39 42 39 H8 Z", "{s}") + win("M38 30 Q46 25 53 32 H38 Z") + ln("M24 36 L13 52 H22 L42 37 Z", "{k}") +
      rocket(24, 43) + istar(17, 34.5, .18, "r", 6),
    wkhutruc: stroke("M29 24 V4 M22 10 H36", 2.2) + ln("M25 8 Q29 3 33 8 Z", "{p}") + ln("M16 44 V32 H24 V24 H36 V32 H44 V44 Z", "{s}") +
      win("M26 27 H34 V31 H26 Z") + box(17, 25, 5, 8, 1, "{k}") + barrel("M50 39 H63", 2.2) + dotl(49, 40, 4.5, "{s}") + barrel("M11 39 H1", 2.2) + dotl(12, 40, 4.5, "{s}") +
      ln("M1 44 H63 L55 56 H8 Z", "{k}") + stroke("M6 49 H59", 2.4, "#CC3B22") + [18, 28, 38, 48].map(x => dotl(x, 46.5, 1.4, "{y}")).join("") +
      stroke("M0 59 Q8 55 16 59 M44 59 Q53 55 63 59", 2.4, "#fff"),
    wbomber: ln("M27 31 L18 9 H27 L45 31 Z", "{d}") + ln("M10 30 L4 18 H11 L20 31 Z", "{o}") +
      ln("M5 30 H45 Q60 31 63 37 Q58 43 45 43 H14 Q6 39 5 30 Z", "{o}") + win("M46 33 H53 L58 37 H46 Z") + [14, 23, 32].map(x => dotl(x + 3, 36, 2.4, "{b}")).join("") +
      ln("M24 38 L12 58 H23 L44 40 Z", "{d}") + [[21, 47], [28, 42]].map(p => box(p[0], p[1], 12, 6, 3, "{k}")).join("") + istar(12, 35, .18, "r", 6) +
      dotl(46, 53, 3.6, "{n}") + dotl(53, 60, 3.6, "{n}"),
    wtanghinh: flame(12, 30) + flame(12, 40) + ln("M10 24 L26 26 L63 35 L26 44 L10 46 L18 35 Z", "{n}") + ln("M16 25 L8 8 L22 11 L34 29 Z", "{u}") +
      ln("M16 45 L8 62 L22 59 L34 41 Z", "{u}") + win("M32 32 L48 35 L32 38 Z") + stroke("M20 30 L44 34 M20 40 L44 36", 1.2, "#7C8A99"),
    wsanbay: stroke("M44 22 V8 M39 12 H49", 2) + ln("M36 34 V20 H42 V16 H50 V34 Z", "{s}") + win("M38 23 H48 V27 H38 Z") +
      [6, 19].map(x => ln("M" + x + " 33 L" + (x + 3) + " 26 L" + (x + 6) + " 30 L" + (x + 13) + " 31 L" + (x + 12) + " 34 Z", "{c}", 'style="stroke-width:1.4"')).join("") +
      ln("M0 34 H64 V41 H0 Z", "{k}") + stroke("M3 37.5 H61", 1.4, "#fff") + ln("M2 41 H62 L55 56 H10 Z", "{s}") + stroke("M8 50 H57", 2.2, "#CC3B22") +
      [14, 22, 30, 38, 46].map(x => dotl(x, 45.5, 1.4, "{y}")).join("") + stroke("M0 59 Q8 55 16 59 M46 59 Q55 55 64 59", 2.4, "#fff"),
    wvang: track(1, 43, 62) + box(3, 39, 58, 8, 3, "{g}") + barrel("M42 28 H63", 4.6) + stroke("M42 28 H62", 3.6, "#F0A81C") + box(58, 25, 6, 6, 1.5, "{g}") +
      ln("M7 40 L13 34 H52 L60 40 Z", "{g}") + ln("M14 35 L19 20 H40 L48 27 L46 35 Z", "{g}") + ln("M21 20 L22 7 L27 13 L30.5 4 L34 13 L39 7 L40 20 Z", "{g}") +
      dotl(30.5, 14, 2.2, "{r}") + istar(29, 28, .3, "r", 6) + stroke("M6 14 V24 M1 19 H11 M56 10 V18 M52 14 H60", 2, "#F0A81C")
  });
  PA.WAR = {
    scene: { title: "Căn cứ Chiến đấu", icon: "⚔️", hills: ["#C9D9A4", "#AFC784"], sea: 352, me: [14, 196], done: "Bạn đã mở toàn bộ Căn cứ Chiến đấu! ⚔️", claw: true },
    items: [
      { need: 0, name: "Xe jeep trinh sát", draw: () => car(8, 344, "wjeep", 1.7, "rumble", "Xe jeep trinh sát") },
      { need: 4, name: "Xe bọc thép", draw: () => car(142, 344, "wboc", 1.85, "bob d1", "Xe bọc thép") },
      { need: 8, name: "Ca nô tuần tra", draw: () => car(8, 420, "wcano", 1.5, "bob", "Ca nô tuần tra") },
      { need: 12, name: "Xe tăng hạng nhẹ", draw: () => car(292, 344, "wnhe", 1.8, "rumble", "Xe tăng hạng nhẹ") },
      { need: 16, name: "Xe phóng tên lửa", draw: () => car(438, 344, "wphan", 1.9, "bob", "Xe phóng tên lửa") },
      { need: 24, name: "Pháo tự hành", draw: () => car(586, 344, "wtuhanh", 2.0, "recoil", "Pháo tự hành") },
      { need: 32, name: "Trực thăng vũ trang", draw: () => put(14, 26, "wheli", 1.9, "bob", "Trực thăng vũ trang") },
      { need: 40, name: "Tàu ngầm", draw: () => car(122, 424, "wsub", 1.7, "bob d1", "Tàu ngầm") },
      { need: 48, name: "Xe tăng chủ lực", draw: () => car(150, 262, "wtank", 2.2, "rumble", "Xe tăng chủ lực") },
      { need: 56, name: "Máy bay tiêm kích", draw: () => put(178, 8, "wjet", 1.95, "drive", "Máy bay tiêm kích") },
      { need: 64, name: "Tàu khu trục", draw: () => car(258, 428, "wkhutruc", 2.4, "bob", "Tàu khu trục") },
      { need: 72, name: "Máy bay ném bom", draw: () => put(372, 16, "wbomber", 2.1, "bob d1", "Máy bay ném bom") },
      { need: 80, name: "Tiêm kích tàng hình", draw: () => put(560, 14, "wtanghinh", 1.9, "drive", "Tiêm kích tàng hình") },
      { need: 88, name: "Tàu sân bay", draw: () => car(492, 438, "wsanbay", 2.7, "bob d1", "Tàu sân bay") },
      { need: 96, name: "Siêu tăng vàng", draw: () => car(330, 266, "wvang", 2.4, "bob", "Siêu tăng vàng") }
    ]
  };
  /* ---------- Căn cứ Cún (buổi 145-176): 15 bé cún ngồi nhìn thẳng, từ đáng yêu tới dữ dằn; khung 64x64, chân ở y = 62 ---------- */
  Object.assign(IGR, { e: ["#FFF6E4", "#EBD3A6"], f: ["#FFFFFF", "#D5E0EA"], i: ["#FFB45E", "#D9782A"], j: ["#FFD884", "#D69A34"],
    l: ["#B9784A", "#72421F"], m: ["#5A616C", "#1F242C"], q: ["#C3CDD8", "#6C7A8C"], t: ["#E0A063", "#A4632B"], x: ["#FF9DB0", "#E2607A"], z: ["#F5D9AC", "#C69556"] });
  const dK = k => "{" + k + "}";
  const dFill = (d, f, ex) => '<path d="' + d + '" fill="' + f + '" ' + (ex || "") + "/>";
  const dEye = (x, y, r) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#15191F"/><circle cx="' + (x + r * .35) + '" cy="' + (y - r * .4) + '" r="' + (r * .38) + '" fill="#fff"/>';
  const dog = o => {
    const coat = dK(o.coat), light = dK(o.light || o.coat), ear = dK(o.ear || o.coat), fierce = o.face === "fierce", brave = o.face === "brave";
    let s = o.tail === "curl" ? ln("M45 54 C60 55 63 40 54 36 C47 34 46 42 51 43 C55 45 52 49 46 48 Z", coat)
      : o.tail === "puff" ? stroke("M45 52 L54 44", 4) + dotl(56, 41, 7, coat)
      : ln("M44 52 C55 52 59 45 60 36 C53 39 50 44 43 46 Z", coat);
    s += ln("M16 61 C13 45 21 35 32 35 C43 35 51 45 48 61 Z", coat);
    s += dFill("M24 60 C21 49 26 41 32 41 C38 41 43 49 40 60 Z", light);
    if (o.saddle) s += dFill("M17 55 Q16 43 24 38 L22 52 Z M47 55 Q48 43 40 38 L42 52 Z", dK(o.saddle));
    s += box(19, 53, 11, 9, 4.5, light) + box(34, 53, 11, 9, 4.5, light) + stroke("M23 58 V61 M26 58 V61 M38 58 V61 M41 58 V61", 1);
    if (o.ears === "point" || o.ears === "big") {
      const top = o.ears === "big" ? -1 : 2;
      s += ln("M17 20 L" + (o.ears === "big" ? 9 : 14) + " " + top + " L29 10 Z", ear) + ln("M47 20 L" + (o.ears === "big" ? 55 : 50) + " " + top + " L35 10 Z", ear);
      s += dFill("M19 15 L" + (o.ears === "big" ? 13 : 17) + " " + (top + 4) + " L25 11 Z M45 15 L" + (o.ears === "big" ? 51 : 47) + " " + (top + 4) + " L39 11 Z", dK("x"));
    }
    if (o.ears === "fluffy") s += dotl(16, 24, 8, ear) + dotl(48, 24, 8, ear) + dotl(14, 31, 6, ear) + dotl(50, 31, 6, ear);
    s += '<ellipse class="ln" cx="32" cy="23" rx="' + (o.wide ? 18 : 16.5) + '" ry="15.5" fill="' + coat + '"/>';
    if (o.fluffTop) s += dotl(32, 8, 6.5, coat) + dotl(25, 10, 5, coat) + dotl(39, 10, 5, coat);
    if (o.mask === "husky") s += dFill("M32 14 C28 20 19 17 18 25 C18 35 25 38 32 38 C39 38 46 35 46 25 C45 17 36 20 32 14 Z", "#fff");
    if (o.mask === "blaze") s += dFill("M30 8 Q32 7 34 8 L36 24 Q44 27 41 34 Q37 38 32 38 Q27 38 23 34 Q20 27 28 24 Z", "#fff");
    if (o.mask === "patch") s += dFill("M20 13 Q28 8 30 18 Q29 27 22 26 Q16 22 20 13 Z", dK(o.patch));
    if (o.mask === "black") s += dFill("M21 26 Q32 19 43 26 Q44 37 32 38 Q20 37 21 26 Z", "#2A2E36");
    if (o.spots) s += [[22, 11, 3], [43, 14, 2.4], [19, 29, 2], [37, 9, 1.8], [22, 47, 2.8], [43, 50, 2.4], [39, 42, 1.7]].map(p => dFill("M" + (p[0] - p[2]) + " " + p[1] + " a" + p[2] + " " + p[2] + " 0 1 0 " + 2 * p[2] + " 0 a" + p[2] + " " + p[2] + " 0 1 0 " + -2 * p[2] + " 0", "#23272E")).join("");
    if (o.tan) s += '<ellipse cx="25" cy="15.5" rx="3.2" ry="2.2" fill="#D98F45"/><ellipse cx="39" cy="15.5" rx="3.2" ry="2.2" fill="#D98F45"/>';
    if (o.ears === "floppy") s += ln("M19 11 C10 8 5 18 7 31 C8 36 14 36 16 31 C19 25 19 18 23 13 Z", ear) + ln("M45 11 C54 8 59 18 57 31 C56 36 50 36 48 31 C45 25 45 18 41 13 Z", ear);
    s += '<ellipse cx="32" cy="30" rx="10" ry="7.5" fill="' + (o.muzzle ? dK(o.muzzle) : o.tan ? "#D98F45" : light) + '" stroke="' + IDK + '" stroke-opacity=".3" stroke-width="1"/>';
    if (o.wrinkle) s += stroke("M26 12 Q32 9 38 12 M28 15.5 Q32 13.5 36 15.5", 1.3);
    s += dEye(24.5, 21, o.bigEyes ? 4.2 : fierce ? 2.7 : 3.3) + dEye(39.5, 21, o.bigEyes ? 4.2 : fierce ? 2.7 : 3.3);
    if (fierce) s += stroke("M19 14.5 L29 18.5 M45 14.5 L35 18.5", 2.8, "#15191F");
    else if (brave) s += stroke("M20 16 L28 16.5 M44 16 L36 16.5", 2, "#15191F");
    s += '<path d="M28 26 Q32 23.5 36 26 Q35.5 30 32 30.5 Q28.5 30 28 26 Z" fill="#1B1F26"/><circle cx="30.3" cy="26.3" r="1" fill="#fff" opacity=".8"/>';
    if (fierce) s += ln("M24.5 33 Q32 31 39.5 33 Q37 38.5 32 38.5 Q27 38.5 24.5 33 Z", "#7A2430", 'style="stroke-width:1.4"') +
      dFill("M26.5 33 L28 36.5 L29.5 32.6 Z M37.5 33 L36 36.5 L34.5 32.6 Z", "#fff");
    else s += (o.calm ? "" : ln("M29 32.5 Q29 40 32 40 Q35 40 35 32.5 Z", dK("x"), 'style="stroke-width:1.3"')) + stroke("M32 30.5 V33 M26 32 Q29 35.5 32 33 Q35 35.5 38 32", 1.4);
    if (!o.calm && !fierce && !brave) s += '<ellipse cx="19" cy="28" rx="3" ry="1.9" fill="#FF8FA8" opacity=".55"/><ellipse cx="45" cy="28" rx="3" ry="1.9" fill="#FF8FA8" opacity=".55"/>';
    return s + (o.wear || "");
  };
  const dCollar = (col, tag) => ln("M20 37 Q32 44 44 37 L44 41 Q32 49 20 41 Z", col, 'style="stroke-width:1.4"') + (tag ? dotl(32, 46, 3.6, tag) : "");
  const dSpikes = dCollar("#2B2F37") + [[22, 40], [27, 43], [32, 44], [37, 43], [42, 40]].map(p => ln("M" + (p[0] - 2) + " " + p[1] + " L" + p[0] + " " + (p[1] + 6) + " L" + (p[0] + 2) + " " + p[1] + " Z", "{s}", 'style="stroke-width:1"')).join("");
  const dBow = (x, y, col) => ln("M" + x + " " + y + " l-8 -5 v10 Z M" + x + " " + y + " l8 -5 v10 Z", col, 'style="stroke-width:1.4"') + dotl(x, y, 2.4, col);
  const dScarf = col => ln("M19 36 Q32 44 45 36 L40 42 L33 53 L27 43 Z", col, 'style="stroke-width:1.4"');
  const dKeg = ln("M25 40 H39 Q42 46 39 52 H25 Q22 46 25 40 Z", "{l}", 'style="stroke-width:1.6"') + stroke("M29 40 V52 M35 40 V52", 1.4) + stroke("M32 43 V49 M29 46 H35", 2.4, "#E23A2A");
  const dCap = ln("M16 11 Q20 -1 32 0 Q44 -1 48 11 Q32 6 16 11 Z", "{c}") + ln("M17 10 Q32 5 47 10 L45 14 Q32 10 19 14 Z", "{m}", 'style="stroke-width:1.2"') + istar(32, 5, .24, "g", 6);
  const dVest = ln("M18 44 Q32 52 46 44 L48 56 Q32 61 16 56 Z", "{c}") + box(25, 48, 14, 7, 1.5, "#fff") +
    '<text x="32" y="53.8" text-anchor="middle" font-size="6.4" font-weight="800" fill="#1F3F8F" font-family="Arial, sans-serif">K9</text>';
  const dHelmet = ln("M15 15 Q15 -2 32 -2 Q49 -2 49 15 Q32 8 15 15 Z", "{d}") + box(20, 5, 11, 7, 3, "{b}") + box(33, 5, 11, 7, 3, "{b}") + stroke("M31 8 H33 M15 14 L20 9 M49 14 L44 9", 1.6);
  const dVestArmy = ln("M17 43 Q32 52 47 43 L48 57 Q32 62 16 57 Z", "{d}") + box(21, 49, 8, 7, 1.5, "{o}") + box(35, 49, 8, 7, 1.5, "{o}") + istar(32, 49, .22, "g", 6);
  Object.assign(ICO, {
    cbong: dog({ coat: "f", ears: "fluffy", fluffTop: true, tail: "puff", bigEyes: true, wear: dBow(17, 11, "{h}") }),
    ccorgi: dog({ coat: "i", light: "f", ears: "big", mask: "blaze", wear: dCollar("#3FA34D", "{g}") }),
    cpug: dog({ coat: "z", ears: "floppy", ear: "m", muzzle: "m", bigEyes: true, wrinkle: true, wide: true, tail: "curl", wear: dBow(32, 40, "{r}") }),
    cshiba: dog({ coat: "i", light: "e", ears: "point", tail: "curl", wear: dScarf("{r}") }),
    cbeagle: dog({ coat: "f", ears: "floppy", ear: "l", mask: "patch", patch: "i", saddle: "l", wear: dCollar("#2E86C9", "{g}") }),
    cdom: dog({ coat: "f", ears: "floppy", ear: "m", spots: true, wear: dCollar("#E23A2A", "{g}") }),
    cpq: dog({ coat: "t", light: "j", ears: "point", tail: "curl", muzzle: "l", face: "brave", wear: dScarf("{v}") }),
    cgold: dog({ coat: "j", light: "e", ears: "floppy", ear: "j", wear: dScarf("{c}") }),
    chusky: dog({ coat: "q", light: "f", ears: "point", mask: "husky", tail: "curl", wear: dCollar("#E8701A", "{s}") }),
    ccollie: dog({ coat: "m", light: "f", ears: "point", mask: "blaze", face: "brave", wear: dScarf("{a}") }),
    cbern: dog({ coat: "l", light: "f", ears: "floppy", mask: "blaze", wide: true, wear: dKeg }),
    cdober: dog({ coat: "m", light: "t", ears: "point", tan: true, face: "fierce", calm: true, wear: dSpikes }),
    cbecgie: dog({ coat: "t", light: "j", ears: "big", ear: "m", mask: "black", muzzle: "m", saddle: "m", face: "brave", wear: dVest + dCap }),
    crott: dog({ coat: "m", light: "t", ears: "floppy", tan: true, wide: true, face: "fierce", wear: dSpikes }),
    ck9: dog({ coat: "t", light: "j", ears: "big", ear: "m", mask: "black", muzzle: "m", face: "fierce", wear: dVestArmy + dHelmet })
  });
  const dPup = (i, id, sc, cls, name) => put(14 + (i % 5) * 142, [318, 215, 112][Math.floor(i / 5)], id, sc, cls, name);
  const DOGS = [[0, "cbong", "Cún bông"], [4, "ccorgi", "Corgi chân ngắn"], [8, "cpug", "Pug mặt xệ"], [12, "cshiba", "Shiba cười"], [16, "cbeagle", "Beagle tai dài"],
    [24, "cdom", "Chó đốm"], [32, "cpq", "Chó Phú Quốc"], [40, "cgold", "Golden hiền lành"], [48, "chusky", "Husky"], [56, "ccollie", "Collie chăn cừu"],
    [64, "cbern", "Chó cứu hộ núi tuyết"], [72, "cdober", "Doberman canh gác"], [80, "cbecgie", "Chó nghiệp vụ công an"], [88, "crott", "Rottweiler dũng mãnh"], [96, "ck9", "Đội trưởng K9 đặc nhiệm"]];
  PA.DOGS = {
    scene: { title: "Căn cứ Cún", icon: "🐶", hills: ["#C6E5A8", "#AEDB8C"], lawn: 165, me: [14, 24], done: "Bạn đã mở toàn bộ đội cún! 🐶", claw: true },
    items: DOGS.map(([need, id, name], i) => ({ need, name, draw: () => dPup(i, id, 1.78, ["bob", "hop", "bob d1", "sway", "bob"][i % 5], name) }))
  };
  /* ---------- Dải Ngân Hà (buổi 177-208): 15 siêu thú ngân hà dựng 3D, ảnh nằm ở các file thu-*.webp cùng thư mục ---------- */
  const thu = (id, x, y, w) => '<image href="thu-' + id + '.webp" x="' + x + '" y="' + y + '" width="' + w + '" height="' + w + '"/>';
  const BEAST = [[0, "gtrung", "Bé Trứng Sao"], [4, "gmat", "Slime Một Mắt"], [8, "gbachtuoc", "Bạch Tuộc Tinh Tú"], [12, "gcua", "Cua Sao Hỏa"], [16, "grua", "Rùa Mai Hành Tinh"],
    [24, "gnhim", "Nhím Thiên Thạch"], [32, "gdoi", "Dơi Nhật Thực"], [40, "gbocap", "Bọ Cạp Sao Băng"], [48, "gsoi", "Sói Ba Mắt"], [56, "gkhung", "Khủng Long Sao Chổi"],
    [64, "ggolem", "Người Đá Núi Lửa"], [72, "gsau", "Sâu Hố Đen"], [80, "grong", "Rồng Tinh Vân"], [88, "ghydra", "Mãng Xà Ba Đầu"], [96, "gvua", "Chúa Tể Ngân Hà"]];
  const FEET = { gcua: .81, grua: .868, gdoi: .859, gbocap: .893, gkhung: .909, gvua: .914, gbachtuoc: .934 };   // chân chạm đất ở đâu trong ảnh (mặc định .96)
  PA.BEASTS = {
    scene: { title: "Dải Ngân Hà", icon: "👾", hills: ["#46507E", "#343C66"], space: 168, me: [10, 8], done: "Bạn đã thu phục toàn bộ siêu thú ngân hà! 👾", claw: true },
    items: BEAST.map(([need, id, name], i) => {
      const row = Math.floor(i / 5), w = 138, x = 5 + (i % 5) * 143, g = [299, 182, 64][row] + w * .95, y = g - w * (FEET[id] || .96);
      return { need, name, draw: () => `<ellipse cx="${x + w / 2}" cy="${g - 2}" rx="50" ry="7" fill="#0B0E22" opacity=".45"/>` + at(x, y, thu(id, 0, 0, w), ["bob", "sway", "bob d1", ""][i % 4], name) };
    })
  };
  /* ---------- Thung lũng Khủng Long (buổi 209-240): 15 loài khủng long dựng 3D, ảnh thu-d*.webp; nền là nen-khunglong.webp ---------- */
  /* mỗi dòng: sao cần có, mã ảnh, tên, tâm ngang, mặt đất, cỡ ảnh, vị trí bàn chân trong ảnh */
  const DINO = [[0, "dtrung", "Bé Khủng Long mới nở", 58, 432, 92, .966], [4, "dveloci", "Velociraptor: thợ săn tốc độ", 178, 434, 146, .775], [8, "dpachy", "Pachycephalosaurus: đầu búa", 322, 433, 140, .861],
    [12, "dptera", "Pteranodon: chúa bầu trời", 196, 118, 172, .743], [16, "dpara", "Parasaurolophus: kèn đồng", 66, 336, 132, .834], [24, "dstego", "Stegosaurus: lưng gai", 204, 340, 150, .830],
    [32, "dankylo", "Ankylosaurus: xe bọc thép", 478, 433, 164, .691], [40, "ddilo", "Dilophosaurus: hai mào", 345, 330, 132, .855], [48, "dtheri", "Therizinosaurus: móng lưỡi hái", 660, 435, 130, .936],
    [56, "dtri", "Triceratops: ba sừng", 480, 340, 152, .777], [64, "dcarno", "Carnotaurus: bò tót ăn thịt", 648, 318, 130, .861], [72, "dbrachio", "Brachiosaurus: cổ cao chọc trời", 104, 238, 150, .961],
    [80, "dspino", "Spinosaurus: vua đầm lầy", 266, 236, 138, .839], [88, "dstyra", "Styracosaurus: vương miện sừng", 414, 242, 136, .923], [96, "drex", "T-rex: Vua Khủng Long", 566, 230, 176, .852]];
  PA.DINOS = {
    scene: { title: "Thung lũng Khủng Long", icon: "🦖", hills: ["#B9C48A", "#8FA05A"], bg: "nen-khunglong.webp", me: [12, 10], done: "Bạn đã gọi về toàn bộ khủng long! 🦖", claw: true },
    items: DINO.map(([need, id, name, cx, g, w, f], i) => {
      const fly = id === "dptera", x = cx - w / 2, y = g - w * f;
      return { need, name, z: g, draw: () => (fly ? "" : [[.38, .055], [.3, .042], [.21, .03]].map(q => `<ellipse cx="${cx + w * .03}" cy="${g - 3}" rx="${(w * q[0]).toFixed(1)}" ry="${(w * q[1]).toFixed(1)}" fill="#23240F" opacity=".2"/>`).join("")) + at(x.toFixed(1), y.toFixed(1), thu(id, 0, 0, w), fly ? "hop" : ["bob", "sway", "bob d1", ""][i % 4], name) };
    })
  };
  /* Cún nhảy ra chúc mừng khi trả lời đúng ở các buổi 145-176; đúng 3 câu liền thì chó nghiệp vụ ra khen. */
  const CUTE = [["cbong", "Gâu! Giỏi quá đi!"], ["ccorgi", "Đúng rồi! Vẫy đuôi nè!"], ["cshiba", "Hay lắm bạn ơi!"], ["cpug", "Ụt ịt… chuẩn luôn!"], ["cbeagle", "Đánh hơi trúng phóc!"], ["cgold", "Tuyệt vời! Đập tay nào!"], ["cdom", "Một điểm mười đốm!"]];
  /* Buổi 177-208 thì siêu thú ngân hà ra khen. */
  const inSpace = () => { const so = (window.LESSON || {}).so; return so >= 177 && so <= 208; };
  const ALIEN = [["gtrung", "Bíp bíp! Bạn giỏi quá!"], ["gmat", "Mắt tinh ghê! Đúng rồi!"], ["gbachtuoc", "Tám tay vỗ tay cho bạn!"], ["gcua", "Kẹp trúng đáp án rồi!"], ["grua", "Chậm mà chắc, chuẩn luôn!"], ["gdoi", "Nhìn xuyên màn đêm!"], ["gkhung", "Gào! Nước đi quá hay!"]];
  const ALIEN_TOUGH = [["grong", "Đúng 3 câu liền! Rồng Tinh Vân cúi chào!"], ["ghydra", "Ba đầu cùng gật: chuỗi đúng cực đỉnh!"], ["gvua", "Chúa Tể Ngân Hà công nhận bạn!"]];
  /* Buổi 209-240 thì khủng long ra khen. */
  const inJura = () => { const so = (window.LESSON || {}).so; return so >= 209 && so <= 240; };
  const DINOC = [["dtrung", "Chíp chíp! Bạn giỏi quá!"], ["dveloci", "Nhanh như Velociraptor!"], ["dpachy", "Húc trúng đáp án rồi!"], ["dptera", "Bay cao cùng nước đi này!"], ["dpara", "Tu tu! Kèn mừng bạn!"], ["dankylo", "Chắc như áo giáp!"], ["dtri", "Ba sừng gật đầu: chuẩn!"]];
  const DINO_TOUGH = [["dspino", "Đúng 3 câu liền! Spinosaurus nể bạn!"], ["dstyra", "Chuỗi đúng cực đỉnh! Vương miện cho bạn!"], ["drex", "GRÀO! T-rex công nhận bạn!"]];
  const TOUGH = [["cbecgie", "Đúng 3 câu liền! Chó nghiệp vụ chào bạn!"], ["ck9", "Chuỗi đúng cực đỉnh! Đội K9 kính chào!"], ["crott", "Không đòn nào qua được mắt bạn!"]];
  let cheerStreak = 0, cheerTimer = null, cheerTurn = Math.floor(Math.random() * CUTE.length);
  PA.dogZone = so => (so >= 145 && so <= 176) || (so >= 177 && so <= 208) || (so >= 209 && so <= 240);
  PA.dogCheer = ok => {
    const old = document.getElementById("cheer");
    if (old) old.remove();
    clearTimeout(cheerTimer);
    if (!ok) { cheerStreak = 0; return; }
    cheerStreak++;
    const space = inSpace(), jura = inJura(), hard = jura ? DINO_TOUGH : space ? ALIEN_TOUGH : TOUGH, soft = jura ? DINOC : space ? ALIEN : CUTE;
    const tough = cheerStreak % 3 === 0, pick = tough ? hard[(cheerStreak / 3 - 1) % hard.length] : soft[cheerTurn++ % soft.length];
    const box = document.createElement("div"); box.id = "cheer"; box.className = tough ? "tough" : ""; box.setAttribute("aria-hidden", "true");
    box.innerHTML = '<div class="say"></div><svg viewBox="-8 -10 80 76">' + (space || jura ? thu(pick[0], -8, -12, 80) : BEV + ico(pick[0], 1)) + "</svg>" + '<span class="paw p1">' + (jura ? "🌿" : space ? "🌟" : "🐾") + '</span><span class="paw p2">' + (tough ? "⭐" : "💖") + '</span><span class="paw p3">' + (jura ? "🌋" : space ? "🪐" : "🦴") + "</span>";
    box.querySelector(".say").textContent = pick[1];
    document.body.appendChild(box);
    cheerTimer = setTimeout(() => box.remove(), tough ? 3200 : 2400);
  };
  /* ---------- Phá King's Indian (bài 1-16, buổi 97-112): quà là các khối Rubik, xong mỗi bài mở một khối ---------- */
  const RBC = { w: "#F6F6F0", y: "#FFD21F", r: "#E5322D", o: "#FF8A1F", b: "#1F63D6", g: "#1FA64A", k: "#2B2F36", p: "#FF9EC4", l: "#A9D8FF", m: "#B7F0C0", v: "#C9B6FF", c: "#FFE0A8", n: "#39FF14", f: "#FF2E93", u: "#00E5FF", s: "#DDE5EC", d: "#F2B21C", e: "#FFE98A" };
  /* Khối Rubik nhìn chéo: n x n ô trên mỗi mặt. mode: "solved" (mỗi mặt một màu), "mix" (xáo trộn theo seed), "rows" (sọc theo hàng) */
  const RB = (n, pal, mode, seed) => {
    const P = (O, U, V, u, v) => [O[0] + u * U[0] + v * V[0], O[1] + u * U[1] + v * V[1]];
    const faces = [{ O: [8, 20], U: [24, -14], V: [24, 14], sh: 0, i: 0 }, { O: [8, 20], U: [24, 14], V: [0, 28], sh: .14, i: 1 }, { O: [32, 34], U: [24, -14], V: [0, 28], sh: .26, i: 2 }];
    let st = seed || 1; const rnd = () => (st = (st * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
    let s = '<polygon class="ln" points="32,6 56,20 56,48 32,62 8,48 8,20" fill="{n}" style="stroke-width:3.4"/>';
    faces.forEach(f => {
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
        const g = 0.07, a = P(f.O, f.U, f.V, (c + g) / n, (r + g) / n), b = P(f.O, f.U, f.V, (c + 1 - g) / n, (r + g) / n),
          d = P(f.O, f.U, f.V, (c + 1 - g) / n, (r + 1 - g) / n), e = P(f.O, f.U, f.V, (c + g) / n, (r + 1 - g) / n);
        const col = mode === "mix" ? pal[Math.floor(rnd() * pal.length)] : mode === "rows" ? pal[(r + f.i * 2) % pal.length] : pal[f.i % pal.length];
        s += '<polygon points="' + [a, b, d, e].map(q => q[0].toFixed(1) + "," + q[1].toFixed(1)).join(" ") + '" fill="' + col + '" stroke="#1B2A1F" stroke-width="' + (n > 3 ? .5 : .8) + '" stroke-linejoin="round"/>';
        if (f.sh) s += '<polygon points="' + [a, b, d, e].map(q => q[0].toFixed(1) + "," + q[1].toFixed(1)).join(" ") + '" fill="#0B1E12" opacity="' + f.sh + '"/>';
      }
    });
    return s + '<path d="M8 20 L32 6 L56 20 L32 34 Z" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.2" stroke-linejoin="round"/>';
  };
  const mini = (inner, sc, x, y) => '<g transform="translate(' + x + " " + y + ") scale(" + sc + ')">' + inner + "</g>";
  const SOLV = [RBC.w, RBC.b, RBC.r], CLS = [RBC.y, RBC.g, RBC.o];
  const MIXC = [RBC.w, RBC.y, RBC.r, RBC.o, RBC.b, RBC.g];
  Object.assign(ICO, {
    rb2: RB(2, SOLV, "solved"),
    rb3: RB(3, SOLV, "solved"),
    rbmix: RB(3, MIXC, "mix", 11),
    rbpas: RB(3, [RBC.p, RBC.l, RBC.m, RBC.v, RBC.c], "mix", 5),
    rb4: RB(4, MIXC, "mix", 23),
    rbcau: RB(3, [RBC.r, RBC.o, RBC.y, RBC.g, RBC.b, RBC.v], "rows"),
    rbneon: RB(3, [RBC.n, RBC.f, RBC.u, RBC.y], "mix", 8),
    rb5: RB(5, MIXC, "mix", 31),
    rbden: RB(3, [RBC.k, RBC.d, RBC.k, RBC.d, RBC.s], "mix", 19),
    rbbac: RB(3, [RBC.s, RBC.w], "mix", 3),
    rbdoi: mini(RB(3, CLS, "solved"), .62, 0, 24) + mini(RB(3, SOLV, "solved"), .62, 24.5, 24) + mini(RB(2, MIXC, "mix", 4), .62, 12.2, 4),
    rbvuong: mini(RB(3, MIXC, "mix", 14), .8, 6.4, 13) + ln("M12 15 L11 3 L19 9 L26 1 L33 9 L41 3 L40 15 Z", "{g}") + box(12, 13, 28, 4.5, 2, "{g}") + dotl(26, 15.2, 1.7, "{r}"),
    rbsao: RB(3, [RBC.y, RBC.d, RBC.e], "rows") + istar(32, 34, .5, "r", 5),
    rbvang: RB(3, [RBC.e, RBC.d, RBC.y], "mix", 2) + '<path class="hl" d="M12 22 L24 15"/>',
    rbkhung: RB(3, [RBC.e, RBC.d, RBC.y, RBC.w], "mix", 9) + istar(52, 12, .45, "g", 6) + istar(10, 54, .35, "g", 6)
  });
  PA.KIA = {
    scene: { title: "Rubik của bạn", icon: "🧊", hills: ["#CFE8B6", "#B6DB9B"], done: "Bạn đã mở toàn bộ bộ sưu tập Rubik! 🧊", claw: true },
    items: [
      { need: 2, name: "Rubik 2×2", draw: () => put(14, 330, "rb2", 1.5, "bob", "Rubik 2×2") },
      { need: 4, name: "Rubik 3×3 cổ điển", draw: () => put(134, 330, "rb3", 1.5, "sway", "Rubik 3×3 cổ điển") },
      { need: 6, name: "Rubik xáo trộn", draw: () => put(254, 330, "rbmix", 1.5, "bob d1", "Rubik xáo trộn") },
      { need: 8, name: "Rubik pastel", draw: () => put(374, 330, "rbpas", 1.5, "rumble", "Rubik pastel") },
      { need: 10, name: "Rubik 4×4", draw: () => put(494, 330, "rb4", 1.5, "bob", "Rubik 4×4") },
      { need: 12, name: "Rubik cầu vồng", draw: () => put(610, 330, "rbcau", 1.5, "bob d1", "Rubik cầu vồng") },
      { need: 14, name: "Rubik neon", draw: () => put(14, 218, "rbneon", 1.7, "sway", "Rubik neon") },
      { need: 16, name: "Rubik 5×5", draw: () => put(152, 218, "rb5", 1.7, "rumble", "Rubik 5×5") },
      { need: 18, name: "Rubik đen vàng", draw: () => put(292, 218, "rbden", 1.7, "bob", "Rubik đen vàng") },
      { need: 20, name: "Rubik bạc", draw: () => put(430, 218, "rbbac", 1.7, "bob d1", "Rubik bạc") },
      { need: 22, name: "Rubik song sinh", draw: () => put(570, 216, "rbdoi", 1.75, "sway", "Rubik song sinh") },
      { need: 24, name: "Rubik vương miện", draw: () => put(40, 112, "rbvuong", 1.45, "bob", "Rubik vương miện") },
      { need: 26, name: "Rubik ngôi sao", draw: () => put(190, 118, "rbsao", 1.4, "bob d1", "Rubik ngôi sao") },
      { need: 28, name: "Rubik vàng", draw: () => put(470, 114, "rbvang", 1.45, "hop", "Rubik vàng") },
      { need: 30, name: "Rubik vàng lấp lánh", draw: () => put(560, 112, "rbkhung", 1.3, "bob", "Rubik vàng lấp lánh") },
      { need: 32, name: "Rubik vàng khổng lồ", draw: () => put(292, 6, "rbkhung", 1.95, "bob d1", "Rubik vàng khổng lồ") }
    ]
  };
  /* ---------- Phá King's Indian (bài 17-32, buổi 301-316): quà là các khối xoắn "biến hình" ---------- */
  const kPts = a => a.map(q => q[0].toFixed(1) + "," + q[1].toFixed(1)).join(" ");
  const kPoly = (a, fill, sw) => '<polygon points="' + kPts(a) + '" fill="' + fill + '" stroke="#1B2A1F" stroke-width="' + (sw || 1) + '" stroke-linejoin="round"/>';
  const kMix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const kFaces = [{ O: [8, 20], U: [24, -14], V: [24, 14] }, { O: [8, 20], U: [24, 14], V: [0, 28] }, { O: [32, 34], U: [24, -14], V: [0, 28] }];
  const kP = (f, u, v) => [f.O[0] + u * f.U[0] + v * f.V[0], f.O[1] + u * f.U[1] + v * f.V[1]];
  const kShade = (f, i) => i ? kPoly([kP(f, 0, 0), kP(f, 1, 0), kP(f, 1, 1), kP(f, 0, 1)], "#0B1E12", 0).replace('<polygon', '<polygon opacity="' + (i === 1 ? .14 : .26) + '"') : "";
  const kOutline = '<polygon class="ln" points="32,6 56,20 56,48 32,62 8,48 8,20" fill="none" style="stroke-width:3.4"/>';
  const kPyra = cols => {
    const A = [32, 5], B = [5, 52], C = [38, 61], D = [59, 46];
    const face = (p, q, r, col) => {
      let s = "";
      const at3 = (i, j) => { const x = kMix(p, q, i / 3), y = kMix(p, r, i / 3); return i ? kMix(x, y, j / i) : p; };
      for (let i = 0; i < 3; i++) for (let j = 0; j <= i; j++) {
        s += kPoly([at3(i, j), at3(i + 1, j), at3(i + 1, j + 1)], col[(i + j) % col.length], 1.1);
        if (j < i) s += kPoly([at3(i, j), at3(i + 1, j + 1), at3(i, j + 1)], col[(i + 2 * j + 1) % col.length], 1.1);
      }
      return s;
    };
    return face(A, B, C, cols[0]) + face(A, C, D, cols[1]) + '<path d="M32 5 L5 52 L38 61 L59 46 Z M32 5 L38 61" fill="none" stroke="#1B2A1F" stroke-width="3" stroke-linejoin="round"/>';
  };
  const kSkewb = cols => kFaces.map((f, i) => {
    const m = [kP(f, .5, 0), kP(f, 1, .5), kP(f, .5, 1), kP(f, 0, .5)], k = [kP(f, 0, 0), kP(f, 1, 0), kP(f, 1, 1), kP(f, 0, 1)];
    return kPoly(m, cols[i], 1.2) + k.map((c, j) => kPoly([c, m[j], m[(j + 3) % 4]], cols[(i + j + 1) % cols.length], 1.2)).join("") + kShade(f, i);
  }).join("") + kOutline;
  const kCuts = (us, vs, pal) => kFaces.map((f, i) => {
    let s = "";
    for (let a = 0; a < us.length - 1; a++) for (let b = 0; b < vs.length - 1; b++)
      s += kPoly([kP(f, us[a], vs[b]), kP(f, us[a + 1], vs[b]), kP(f, us[a + 1], vs[b + 1]), kP(f, us[a], vs[b + 1])], pal[(a * 2 + b + i) % pal.length], 1.1);
    return s + kShade(f, i);
  }).join("") + kOutline;
  const kSquare1 = () => kFaces.map((f, i) => {
    const col = [["#FFD21F", "#1F63D6", "#F6F6F0"], ["#E5322D", "#1FA64A", "#FF8A1F"], ["#1F63D6", "#FF8A1F", "#1FA64A"]][i];
    const q = i ? [[0, 0, .38, 0, .62, .34, 0, .34], [.38, 0, 1, 0, 1, .34, .62, .34], [0, .34, 1, .34, 1, .66, 0, .66], [0, .66, .62, .66, .38, 1, 0, 1], [.62, .66, 1, .66, 1, 1, .38, 1]]
      : [[0, 0, .65, 0, .5, .5, 0, .3], [.65, 0, 1, 0, 1, .7, .5, .5], [1, .7, 1, 1, .35, 1, .5, .5], [.35, 1, 0, 1, 0, .3, .5, .5]];
    return q.map((p, j) => kPoly([0, 2, 4, 6].map(k => kP(f, p[k], p[k + 1])), col[j % 3], 1.2)).join("") + kShade(f, i);
  }).join("") + kOutline;
  const kMega = () => {
    const ring = (r, n, rot, cx, cy) => Array.from({ length: n }, (_, i) => [cx + r * Math.sin((i / n) * Math.PI * 2 + rot), cy - r * Math.cos((i / n) * Math.PI * 2 + rot)]);
    const inP = ring(13, 5, 0, 32, 34), out = ring(29, 10, 0, 32, 34), cols = ["#E5322D", "#1F63D6", "#FFD21F", "#1FA64A", "#C9B6FF"];
    let s = kPoly(out, "#2B2F36", 3);
    for (let i = 0; i < 5; i++) {
      const j = (i + 1) % 5;
      s += kPoly([inP[i], out[i * 2], out[i * 2 + 1], out[(i * 2 + 2) % 10], inP[j]], cols[i], 1.4);
    }
    return s + kPoly(inP, "#F6F6F0", 1.6) + kPoly(ring(5.5, 5, Math.PI / 5, 32, 34), "#FF8A1F", 1);
  };
  const kSnake = () => {
    let s = "";
    const top = [[4, 26], [18, 14], [32, 26], [46, 14], [60, 26]], bot = [[4, 46], [18, 34], [32, 46], [46, 34], [60, 46]];
    for (let i = 0; i < 4; i++) s += kPoly([top[i], top[i + 1], bot[i]], i % 2 ? "#F6F6F0" : "#1FA64A", 1.8) + kPoly([top[i + 1], bot[i + 1], bot[i]], i % 2 ? "#1FA64A" : "#F6F6F0", 1.8);
    return s + kPoly([[46, 14], [56, 5], [63, 13], [60, 26]], "#1FA64A", 1.8) + '<circle cx="56" cy="13" r="2.2" fill="#1B2A1F"/><path d="M62 15 l2 4 m-2 -4 l3 1" stroke="#E5322D" stroke-width="1.6" fill="none"/>';
  };
  const kClock = () => '<circle class="ln" cx="32" cy="34" r="28" fill="#1F63D6" style="stroke-width:3.4"/>' + [0, 1, 2].map(r => [0, 1, 2].map(k => {
    const x = 18 + k * 14, y = 20 + r * 14, a = (r * 3 + k) * 1.4;
    return '<circle cx="' + x + '" cy="' + y + '" r="5.6" fill="#F6F6F0" stroke="#1B2A1F" stroke-width="1.2"/><path d="M' + x + " " + y + " l" + (4 * Math.sin(a)).toFixed(1) + " " + (-4 * Math.cos(a)).toFixed(1) + '" stroke="#E5322D" stroke-width="1.6" stroke-linecap="round"/>';
  }).join("")).join("") + [[11, 27], [25, 27], [39, 27], [53, 27]].map(p => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2" fill="#FFD21F"/>').join("");
  const kBarrel = () => {
    const cols = ["#E5322D", "#FFD21F", "#1FA64A", "#1F63D6", "#FF8A1F"];
    let s = "";
    for (let r = 0; r < 3; r++) for (let k = 0; k < 5; k++) {
      const x0 = 32 - 24 * Math.cos(Math.PI * k / 5), x1 = 32 - 24 * Math.cos(Math.PI * (k + 1) / 5), y = 16 + r * 13;
      s += '<path d="M' + x0 + " " + (y + 6 * Math.sin(Math.PI * k / 5)) + " L" + x1 + " " + (y + 6 * Math.sin(Math.PI * (k + 1) / 5)) + " v13 L" + x0 + " " + (y + 13 + 6 * Math.sin(Math.PI * k / 5)) + ' Z" fill="' + cols[(k + r * 2) % 5] + '" stroke="#1B2A1F" stroke-width="1.4"/>';
    }
    return s + '<ellipse class="ln" cx="32" cy="16" rx="24" ry="8" fill="#DDE5EC"/><ellipse cx="32" cy="16" rx="9" ry="3" fill="#8793A3"/>';
  };
  const kIvy = () => kFaces.map((f, i) => {
    const k = [kP(f, 0, 0), kP(f, 1, 0), kP(f, 1, 1), kP(f, 0, 1)], c = kP(f, .5, .5), s = p => p[0].toFixed(1) + " " + p[1].toFixed(1);
    return kPoly(k, ["#B7F0C0", "#1FA64A", "#14803A"][i], 1.6) + '<path d="M' + s(k[0]) + " Q" + s(kP(f, .95, .05)) + " " + s(k[2]) + " Q" + s(kP(f, .05, .95)) + " " + s(k[0]) + 'Z" fill="' + ["#1FA64A", "#FFD21F", "#B7F0C0"][i] + '" stroke="#1B2A1F" stroke-width="1.2"/><circle cx="' + c[0] + '" cy="' + c[1] + '" r="2.4" fill="#fff"/>';
  }).join("") + kOutline;
  const kSnow = (x, y, r) => '<path d="M' + (x - r) + " " + y + "h" + 2 * r + "M" + x + " " + (y - r) + "v" + 2 * r + "M" + (x - r * .7) + " " + (y - r * .7) + "l" + 1.4 * r + " " + 1.4 * r + "M" + (x + r * .7) + " " + (y - r * .7) + "l" + -1.4 * r + " " + 1.4 * r + '" stroke="#2E86C9" stroke-width="1.8" stroke-linecap="round" fill="none"/>';
  const kFlame = (x, y, sc) => '<g transform="translate(' + x + " " + y + ") scale(" + sc + ')">' + ln("M0 -14 C9 -4 9 2 6 8 C3 13 -6 13 -8 6 C-10 0 -5 -2 -4 -7 C-1 -4 1 -6 0 -14 Z", "#FF6A1A") + '<path d="M0 -2 C5 3 3 9 -1 9 C-5 9 -5 3 0 -2 Z" fill="#FFE98A"/></g>';
  const kCup = () => ln("M18 34 H46 Q46 50 32 52 Q18 50 18 34 Z", "{g}") + stroke("M18 37 Q9 37 12 44 Q14 48 21 47 M46 37 Q55 37 52 44 Q50 48 43 47", 3) + box(28, 51, 8, 6, 1, "{g}") + box(20, 56, 24, 6, 2, "{n}") + mini(RB(3, MIXC, "mix", 41), .5, 16, 2);
  Object.assign(ICO, {
    kpyra: kPyra([["#E5322D", "#E5322D"], ["#1FA64A", "#1FA64A"]]),
    kskewb: kSkewb(["#F6F6F0", "#1F63D6", "#E5322D", "#FFD21F", "#1FA64A"]),
    kbarrel: kBarrel(),
    kivy: kIvy(),
    ksq1: kSquare1(),
    ksnake: kSnake(),
    kmirror: kCuts([0, .22, .7, 1], [0, .42, .78, 1], ["#DDE5EC", "#B9C6CF", "#F6F6F0"]),
    kmega: kMega(),
    kclock: kClock(),
    kpyrmix: kPyra([["#FFD21F", "#1F63D6", "#E5322D"], ["#1FA64A", "#FF8A1F", "#F6F6F0"]]),
    krb6: RB(6, MIXC, "mix", 37),
    kice: RB(3, ["#FFFFFF", "#CFEBFF", "#A9D8FF", "#7CC4F5"], "mix", 6) + kSnow(53, 11, 8) + kSnow(9, 55, 6),
    kfire: RB(3, ["#E5322D", "#FF8A1F", "#FFD21F"], "mix", 12) + kFlame(52, 16, .9) + kFlame(11, 52, .7),
    kgalaxy: RB(3, ["#2B2F6B", "#5B3FA8", "#1F63D6", "#8E5BD6"], "mix", 27) + istar(52, 12, .45, "g", 6) + istar(11, 54, .3, "w", 6) + istar(14, 10, .22, "g", 6),
    krb7: RB(7, MIXC, "mix", 43),
    kcup: kCup()
  });
  const KIA2_ITEMS = [["kpyra", "Kim tự tháp xoay"], ["kskewb", "Khối Skewb"], ["kbarrel", "Khối trụ"], ["kivy", "Khối lá thường xuân"], ["ksq1", "Khối Square-1"], ["ksnake", "Rắn Rubik"],
    ["kmirror", "Khối gương bạc"], ["kmega", "Khối 12 mặt"], ["kclock", "Đồng hồ Rubik"], ["kpyrmix", "Kim tự tháp sắc màu"], ["krb6", "Rubik 6×6"], ["kice", "Rubik băng tuyết"],
    ["kfire", "Rubik lửa"], ["kgalaxy", "Rubik thiên hà"], ["krb7", "Rubik 7×7"], ["kcup", "Cúp phá King's Indian"]];
  PA.KIA2 = {
    scene: { title: "Khối xoay biến hình", icon: "🔺", hills: ["#D9D2F5", "#BFB4EA"], done: "Bạn đã mở toàn bộ khối xoay biến hình! 🏆", claw: true },
    /* Cùng chỗ đứng với bộ Rubik đầu tiên */
    items: KIA2_ITEMS.map(([id, name], i) => {
      const at2 = [[14, 330, 1.5], [134, 330, 1.5], [254, 330, 1.5], [374, 330, 1.5], [494, 330, 1.5], [610, 330, 1.5], [14, 218, 1.7], [152, 218, 1.7], [292, 218, 1.7], [430, 218, 1.7], [570, 216, 1.75], [40, 112, 1.45], [190, 118, 1.4], [470, 114, 1.45], [560, 112, 1.3], [292, 6, 1.95]][i];
      return { need: (i + 1) * 2, name, draw: () => put(at2[0], at2[1], id, at2[2], ["bob", "sway", "bob d1", "rumble", "bob", "hop"][i % 6], name) };
    })
  };
  PA.SCENE = { title: "Vương quốc", icon: "🏰", hills: ["#A5DB7F", "#8ACB66"], done: "Bạn đã mở toàn bộ vương quốc! 👑" };
  /* Nền Dải Ngân Hà: trời sao, tinh vân, hành tinh và mặt đất có miệng hố. */
  const spaceSky = () => {
    let st = 7; const rnd = () => (st = (st * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
    return '<defs><linearGradient id="gx-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#120B33"/><stop offset=".55" stop-color="#3A2370"/><stop offset="1" stop-color="#7A3F96"/></linearGradient>' +
      '<linearGradient id="gx-pl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFC98A"/><stop offset="1" stop-color="#C8527A"/></linearGradient></defs><rect width="720" height="440" fill="url(#gx-sky)"/>' +
      '<g transform="rotate(-9 360 90)"><ellipse cx="360" cy="86" rx="460" ry="40" fill="#C77DFF" opacity=".16"/><ellipse cx="390" cy="82" rx="380" ry="20" fill="#8FE3FF" opacity=".18"/></g>' +
      Array.from({ length: 80 }, () => { const x = rnd() * 720, y = rnd() * 175, r = .7 + rnd() * 1.5; return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r.toFixed(1) + '" fill="#fff" opacity="' + (.45 + rnd() * .55).toFixed(2) + '"/>'; }).join("") +
      '<circle cx="655" cy="48" r="27" fill="url(#gx-pl)"/><path d="M632 40 Q655 48 680 38 M630 54 Q655 62 681 53" stroke="#FFE3C2" stroke-width="3" fill="none" opacity=".5"/><path d="M612 62 Q655 74 698 32" fill="none" stroke="#FFE98A" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="250" cy="40" r="13" fill="#8FE3FF"/><circle cx="246" cy="36" r="4" fill="#5CB6DD"/><circle cx="256" cy="45" r="2.6" fill="#5CB6DD"/>';
  };
  const moonGround = S => pa("M0 190 Q90 150 190 182 T400 172 T600 184 T720 166 V440 H0 Z", S.hills[0]) + `<rect x="0" y="252" width="720" height="188" fill="${S.hills[1]}"/>` + pa("M0 262 Q180 236 360 258 T720 250 V290 H0 Z", S.hills[1]) +
    [[90, 212, 24], [330, 206, 17], [560, 216, 28], [210, 300, 26], [470, 306, 20], [660, 312, 24], [60, 414, 26], [352, 420, 32], [612, 418, 22]].map(q => `<ellipse cx="${q[0]}" cy="${q[1]}" rx="${q[2]}" ry="${q[2] * .3}" fill="#1C2242" opacity=".6"/><ellipse cx="${q[0]}" cy="${q[1] + 2.5}" rx="${q[2] * .86}" ry="${q[2] * .2}" fill="#6B78AE" opacity=".5"/>`).join("");
  PA.kingdomSVG = function (stars, avatar, set) {
    const all = (set || {}).items || PA.KINGDOM, open = all.filter(k => stars >= k.need), S = (set || {}).scene || PA.SCENE;
    /* Mỗi món nằm trong một nhóm riêng (data-i) để cần cẩu gắp và thả đúng chỗ. */
    const wrap = k => `<g class="kitem" data-i="${all.indexOf(k)}">${k.draw()}</g>`;
    const cloud = (y, d, s) => `<g transform="translate(0 ${y})"><g class="cloud" style="animation-duration:${d}s;animation-delay:-${d * s}s"><ellipse cx="0" cy="0" rx="42" ry="17" fill="#fff"/><circle cx="-12" cy="-10" r="17" fill="#fff"/><circle cx="16" cy="-6" r="13" fill="#fff"/></g></g>`;
    return `<svg class="kingdom" viewBox="0 0 720 440" role="group" aria-label="${S.title} của bạn">` + (S.claw ? BEV : "") +
      (S.bg ? `<image href="${S.bg}" x="0" y="0" width="720" height="440" preserveAspectRatio="xMidYMid slice"/>` : S.space ? spaceSky() : `<rect width="720" height="440" fill="#BDE7FF"/>` + `<g class="sun">${c(640, 70, 34, "#FFD93D")}</g>` + cloud(70, 55, 0.2) + cloud(130, 80, 0.7) + cloud(45, 95, 0.45)) +
      open.filter(k => k.back).map(wrap).join("") +
      (S.bg ? "" : S.space ? moonGround(S) : pa("M0 270 Q150 190 310 262 T720 238 V440 H0 Z", S.hills[0]) + pa("M0 345 Q200 285 390 345 T720 330 V440 H0 Z", S.hills[1])) +
      /* Căn cứ ô tô có đường nhựa cho xe đỗ */
      (S.roads || []).map(y => `<rect x="0" y="${y}" width="720" height="34" fill="#A9B4C2"/><path d="M0 ${y + 2} H720 M0 ${y + 32} H720" stroke="#8793A3" stroke-width="3" fill="none"/><path d="M8 ${y + 17} H720" stroke="#fff" stroke-width="3" stroke-dasharray="22 18" fill="none"/>`).join("") +
      /* Căn cứ Cún có bãi cỏ và hàng rào */
      (S.lawn ? `<rect x="0" y="${S.lawn}" width="720" height="${440 - S.lawn}" fill="${S.hills[1]}"/>` + Array.from({ length: 24 }, (_, i) => `<path d="M${6 + i * 30} ${S.lawn + 16} v-34 l7 -9 l7 9 v34 z" fill="#fff" stroke="#B9C6CF" stroke-width="2"/>`).join("") + `<path d="M0 ${S.lawn - 8} H720 M0 ${S.lawn + 8} H720" stroke="#fff" stroke-width="6"/>` : "") +
      /* Căn cứ Chiến đấu có biển cho tàu */
      (S.sea ? `<rect x="0" y="${S.sea}" width="720" height="${440 - S.sea}" fill="#4FA8DD"/>` : "") +
      (S.sea ? [14, 44, 74].map((dy, i) => `<path d="M${-i * 17} ${S.sea + dy} ${"q14 -8 28 0 t28 0 ".repeat(14)}" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="3"/>`).join("") : "") +
      (S.bg ? open.slice().sort((a, b) => a.z - b.z) : S.space ? open.slice().reverse() : open.filter(k => !k.back)).map(wrap).join("") +
      `</svg>`;
  };
})();
