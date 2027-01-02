import * as K from "./s3-lib.mjs";
const { heads, line, poly, path, rect, circ, dot, text, oval } = K;
const L = (t, x, y, s, o = {}) => text(t, x, y, { s, a: "start", ...o });
/** the stirred-tank bioreactor, in 2065's big-image coordinates (k = 2.053) */
export function reactor() {
  let s;
  const w = { w: 4 }, METAL = "#e5e7eb";
s = path("M490 465Q675 375 858 465L858 972Q675 1072 490 972Z", { fill: "#f8fafc", w: 4 });
s += path("M500 555L500 471Q675 388 848 471L848 555Q675 482 500 555Z", { fill: "#d1d5db", w: 2 });
s += path("M500 555Q675 482 848 555L848 968Q675 1048 500 968Z", { fill: "#fde68a", w: 4 });
s += rect(766, 420, 72, 28, { fill: METAL, w: 4 });
s += circ(670, 219, 76, { fill: "#9ca3af", w: 4 }) + circ(670, 219, 56, { fill: "white", w: 4 });
for (let a = 0; a < 360; a += 45) { const c = Math.cos((a * Math.PI) / 180), d = Math.sin((a * Math.PI) / 180); s += line(670 + 56 * c, 219 + 56 * d, 670 + 42 * c, 219 + 42 * d, { w: 4 }); }
s += line(670, 219, 636, 244, { w: 7 }) + rect(656, 295, 29, 12, { fill: METAL, w: 3 }) + path("M625 318Q671 292 717 318Z", { fill: METAL, w: 3 });
s += rect(610, 318, 122, 62, { fill: "#d1d5db", rx: 5, w: 4 });
s += rect(656, 380, 30, 535, { fill: METAL, w: 4 });
s += rect(648, 1022, 46, 44, { fill: METAL, w: 4, rx: 6 });
s += rect(540, 378, 16, 87, { fill: METAL, w: 3 }) + rect(455, 503, 85, 16, { fill: METAL, w: 3 });
const mir = (pts) => pts.map(([x, y]) => [1342 - x, y]);
const blade = (pts) => poly(pts, { fill: METAL, w: 3 }) + poly(mir(pts), { fill: METAL, w: 3 });
s += blade([[600, 450], [662, 470], [662, 486], [600, 467]]) + blade([[600, 497], [662, 478], [662, 496], [600, 515]]);
s += oval(673, 954, 130, 40, { fill: METAL, w: 4 });
for (const y of [613, 752, 890]) {
  s += blade([[611, y - 49], [652, y - 22], [648, y - 8], [611, y - 27]]) + blade([[611, y + 49], [652, y + 22], [648, y + 8], [611, y + 27]]);
  s += oval(671, y, 53, 15, { fill: "#374151", w: 4 }) + rect(656, y - 30, 30, 30, { fill: METAL, w: 4 }) + blade([[557, y - 13], [618, y - 13], [618, y + 13], [557, y + 13]]);
}
s += path("M709 970L709 1049L808 1049", { w: 17 }) + path("M709 970L709 1049L808 1049", { w: 9, c: METAL, cap: "butt" });
s += path("M580 692C640 665 805 670 810 750", { w: 7, c: "#92400e" }) + heads([[811, 770, 88]], 30, { c: "#92400e" });
s += path("M760 810C690 838 535 830 526 755", { w: 7, c: "#92400e" }) + heads([[524, 736, -96]], 30, { c: "#92400e" });
const l = (...p) => poly(p, { open: true, w: 3.5 });
s += l([425, 391], [534, 391]) + l([310, 619], [456, 513]) + l([732, 349], [898, 349]) + l([740, 458], [898, 458]) + l([786, 613], [898, 613]) + l([815, 752], [898, 752]) + l([818, 1049], [898, 1049]);
const T = (t, x, y) => L(t, x, y, 50);
s += T("Acid/Base", 121, 388) + text("for pH", 267, 456, { s: 50 }) + text("control", 267, 522, { s: 50 }) + text("Steam for", 281, 643, { s: 50 }) + text("sterilisation", 281, 710, { s: 50 });
s += T("Motor", 904, 350) + T("Foam", 904, 455) + T("breaker", 904, 522) + T("Flat bladed", 904, 614) + T("impeller", 904, 682) + T("Culture", 904, 752) + T("broth", 904, 818) + T("Sterile Air", 904, 1048);
return s;
}
