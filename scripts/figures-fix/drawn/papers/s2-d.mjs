import { start, save, line, path, poly, dot, circ, rect, head, cell, F, INK, GREY } from "./kit.mjs";
import { L } from "./s2-lib.mjs";
const CU = "#a0522d";
/** open chevron-like arrow: a filled head with its tip a little past (x, y), pointing at angle d */
const tip = (x, y, d, h = 12, c = INK) => { const a = (d * Math.PI) / 180, ux = Math.cos(a), uy = -Math.sin(a); return head(x - ux * h, y - uy * h, x + ux * h * 0.5, y + uy * h * 0.5, { h, c }); };
const key = (x, y, w, h) => path(`M${x - w / 2} ${y - h}Q${x - w * 0.95} ${y} ${x - w / 2} ${y + h}M${x + w / 2} ${y - h}Q${x + w * 0.95} ${y} ${x + w / 2} ${y + h}`) + dot(x, y, { r: h * 0.34 });
const battery = (xs, y, long, short, first) => xs.map((x, i) => { const s = (i % 2 === 0) === (first === "short"); return line(x, y - (s ? short : long), x, y + (s ? short : long), { w: s ? 3 : 1.8, cap: "butt" }); }).join("");
{ // 2044
  start("b2044", 396, 203, { fs: 19, sw: 1.8 });
  let s = path("M22 40H55V67H15Q5 54 22 40Z", { fill: F.dark }) + path("M320 40H365Q374 54 364 67H320Z", { fill: F.dark });
  s += path("M67 15H352Q339 35 341 54Q339 73 352 92H67Q52 75 52 54Q52 33 67 15Z", { fill: "#fefce8" });
  s += rect(53, 40, 287, 27, { fill: F.grey, edge: false }) + line(53, 40, 340, 40, { w: 1.2, c: GREY }) + line(53, 67, 340, 67, { w: 1.2, c: GREY });
  for (let i = 0; i < 9; i++) {
    const x = 88 + i * 24.9;
    s += path(`M${x + 16} 16C${x + 13} 11 ${x + 9} 11 ${x + 8} 14C${x + 2} 20 ${x} 36 ${x} 54C${x} 74 ${x + 4} 90 ${x + 11} 92`, { c: CU, w: 3 });
    s += tip(x, 54, 270, 11, "#b91c1c");
  }
  s += path("M98 93V129H32V177H120M150 177H228M256 177H382V129H316V92");
  s += tip(98, 118, 270) + tip(92, 177, 0) + tip(206, 177, 0) + tip(382, 157, 90);
  s += battery([120, 126, 132, 138, 144, 150], 177, 13, 7, "short") + key(242, 177, 18, 11);
  s += line(228, 177, 233, 177) + line(251, 177, 256, 177);
  s += L("−", 111, 155) + L("+", 161, 158) + L("K", 242, 154);
  await save(s);
}
{ // 2045
  start("b2045", 547, 351, { fs: 20, sw: 1.8 });
  const ring = (id) => `<g${id ? ' clip-path="url(#above)"' : ""}><ellipse cx="204" cy="148" rx="58" ry="120" fill="none" stroke="${INK}" stroke-width="21"/><ellipse cx="204" cy="148" rx="58" ry="120" fill="none" stroke="#c47f4e" stroke-width="18.5"/>${[-5, 0, 5].map((k) => `<ellipse cx="204" cy="148" rx="${58 + k}" ry="${120 + k}" fill="none" stroke="#8b5530" stroke-width="1.6"/>`).join("")}</g>`;
  let s = `<clipPath id="above"><path d="M0 0H204V146H0ZM204 0H547V113H204Z"/></clipPath>` + ring(false);
  s += poly([[32, 150], [130, 103], [322, 103], [224, 150]], { fill: F.grey }) + poly([[32, 150], [224, 150], [224, 157], [32, 157]], { fill: F.grey }) + poly([[224, 150], [322, 103], [322, 110], [224, 157]], { fill: F.grey });
  s += ring(true);
  s += line(103, 115, 254, 135, { dash: "8 6" });
  const o = { w: 1.5 };
  // rings round A (clockwise) and round B (anticlockwise)
  s += path("M137 138C124 139 117 143 117 147C117 152 127 155 137 156M157 138C170 139 177 143 177 147C177 152 167 155 157 156", o);
  s += path("M137 141.5C127 142 128 152 140 152.5M157 141.5C167 142 166 152 154 152.5", o);
  s += path("M250 104C230 106 211 109 211 113C211 122 234 124 252 124C272 124 288 120 288 113C288 107 278 105 270 104", o);
  s += path("M250 107C236 108 228 110 228 113C228 118 242 120 256 120C272 120 282 117 282 113C282 110 278 108 268 107", o);
  s += path("M250 110C234 111 240 117 258 117C274 117 276 110 268 110", o);
  s += path("M89 138C103 133 121 132 142 132C176 132 205 137 226 146M97 128C128 126 170 128 236 139M176 104C192 118 212 128 265 129M211 111C208 122 246 128 283 122", o);
  s += tip(117, 134, 12, 8) + tip(180, 134.5, -7, 8) + tip(121, 127, 2, 8) + tip(190, 133, -8, 8);
  s += tip(193, 115.5, -38, 8) + tip(232, 127.5, -5, 8);
  // arrows on the rings
  s += tip(129, 139.5, 20, 7) + tip(173.5, 149.5, -125, 7) + tip(130.5, 145, 80, 7) + tip(164, 148, -80, 7);
  s += tip(213, 110, 245, 7) + tip(286, 116, 62, 7) + tip(231, 117.5, -45, 7) + tip(280, 112, 100, 7) + tip(240, 115, 160, 7) + tip(273, 112, 100, 7) + tip(270, 123, 8, 7);
  // leads and circuit
  s += path("M157 47L156 60M240 150L312 187H284V296H309M383 296H440M471 296H527V187H421L272 133", { w: 2.6 });
  s += path("M246 33C238 20 222 13 204 13C186 13 168 24 156 44", { c: CU, w: 3 }) + path("M156 33L156 45L168 41", { c: CU, w: 3 });
  s += tip(318, 149.5, 160, 14) + tip(284, 240, 270, 14) + tip(527, 237, 90, 14);
  s += battery([309, 318, 326, 334, 343, 351, 359, 367].map((x, i) => [309, 317, 326, 334, 342, 350, 359, 367][i]), 296, 19, 10, "short") + line(367, 296, 383, 296, { w: 2.6 });
  s += key(456, 296, 21, 15);
  s += L("−", 297, 304) + L("+", 380, 307) + L("K", 456, 332) + L("B", 275, 84, { s: 22 }) + L("A", 124, 171, { s: 22 });
  await save(s);
}
{ // 2046
  start("b2046", 463, 419, { fs: 24, sw: 2 });
  const o = { w: 2.6 };
  let s = "";
  // the loop with its two leads
  const loop = "M174 281L117 284M170 241";
  const wire = "M133 325L176 272C180 266 188 268 191 276C200 310 214 350 231 350C268 350 295 288 295 211C295 134 266 72 231 72C196 72 167 134 167 211L170 241C171 246 168 250 164 253L117 284";
  s += path(wire, { w: 11 }) + `<path d="${wire}" fill="none" stroke="#e8c3a4" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>` + `<path d="M231 72C266 72 295 134 295 211C295 288 268 350 231 350" fill="none" stroke="${CU}" stroke-width="6"/>`;
  s += path("M117 284L61 333M133 325L103 367", { c: CU, w: 3.2 }) + tip(72, 323.4, 221, 15, CU) + tip(121, 340, 55, 15, CU);
  // field lines through the loop
  const up = [[135, 74, 116, 321, 84], [114, 90, 132.5, 341, 98], [94, 105, 149, 359, 112], [75, 119, 166, 377, 126], [56, 134, 182, 395, 141], [39, 147, 198, 413, 154]];
  const down = [[135, 345, 305, 321, 336], [114, 330, 289, 341, 322], [94, 316, 272, 359, 309], [75, 301, 256, 377, 295], [56, 288, 239, 395, 281], [39, 274, 224, 413, 266]];
  for (const [x, y, b, xr, yr] of up) {
    const cy = y + (b - y) * 0.98, c1 = [x + (231 - x) * 0.42, cy + 2];
    s += path(`M${x} ${y}C${c1} ${231 - (231 - x) * 0.4} ${b} 231 ${b}C${231 + (xr - 231) * 0.4} ${b} ${xr - (xr - 231) * 0.42} ${b - (b - yr) * 0.25} ${xr} ${yr}`, o);
    const d = (Math.atan2(-(c1[1] - y), c1[0] - x) * 180) / Math.PI + 180;
    s += path(`M${x + 13} ${y - 1}L${x} ${y}L${x + 1} ${y + 13}`, { w: 2.6 });
  }
  for (const [x, y, b, xr, yr] of down) {
    s += path(`M${x} ${y}C${x + (231 - x) * 0.42} ${b - 2} ${231 - (231 - x) * 0.4} ${b} 231 ${b}C${231 + (xr - 231) * 0.4} ${b} ${xr - (xr - 231) * 0.42} ${b + (yr - b) * 0.25} ${xr} ${yr}`, o);
    s += path(`M${x + 13} ${y + 1}L${x} ${y}L${x + 1} ${y - 13}`, { w: 2.6 });
  }
  s += path("M435 211H39M51 203L38 211L51 219", o);
  // circles round the wire, top and bottom
  for (const [cx, cy, rx, ry] of [[231, 59, 50, 46], [231, 67, 32, 30], [231, 68, 17, 17], [231, 363, 50, 45], [231, 355, 32, 30], [231, 353, 17, 17]]) s += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${INK}" stroke-width="2.6"/>`;
  const v = (x, y, upw) => path(`M${x - 6} ${y + (upw ? 7 : -7)}L${x} ${y - (upw ? 5 : -5)}L${x + 6} ${y + (upw ? 7 : -7)}`, { w: 2.4 });
  for (const x of [181, 199, 214]) s += v(x, 69, true) + v(x, 352, false);
  for (const x of [248.5, 263, 281]) s += v(x, 66, false) + v(x, 359, true);
  s += L("N", 17, 212) + L("S", 450, 212) + L("−", 54, 338) + L("+", 96, 376);
  await save(s);
}
{ // 2047
  start("b2047", 506, 337, { fs: 21, sw: 1.9 });
  const o = { w: 2.8 };
  let s = circ(434, 208, 28, { fill: "#e0f2fe", c: "#eab308", w: 7 }) + line(409, 208, 459, 208, { w: 1.2 }) + line(434, 184, 434, 232, { w: 1.2 });
  s += line(442, 224, 426, 187, { c: "#94a3b8", w: 2.4, arrow: "end", h: 10 }) + line(450, 216, 415, 196, { w: 2.8, arrow: "end", h: 12 }) + path("M441 214L449 210M445 220L453 217", { w: 1.6 });
  s += line(390, 94, 486, 320, { c: CU, w: 3.4 });
  s += path("M390 94H156M134 94H106L10 320H221M283 320H486", o);
  s += path("M239 85L228 94L239 103M52 202.4L55 214L65.5 208M39 312L51 320L39 328M468 299L471 287L481.5 293", o);
  s += key(145, 94, 22, 17);
  s += battery([221, 233, 245, 258, 270, 283], 320, 15, 8, "short");
  s += line(233, 320, 245, 320, o) + line(258, 320, 270, 320, o);
  s += line(387, 85, 371, 49, { w: 2.8, arrow: "end", h: 14 }) + path("M383 103C362 103 345 115 335 136", o) + tip(334, 137, 240, 14);
  s += L("−", 210, 311) + L("+", 295, 311) + L("K", 145, 142) + L("North", 348, 28) + L("West", 294, 125) + L("N", 392, 188) + L("S", 474, 236);
  await save(s);
}
