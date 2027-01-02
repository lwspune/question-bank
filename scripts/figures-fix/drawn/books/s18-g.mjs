import { text, line, circ, oval, rect, curve, path, poly, head, hatch, INK, F } from "./kit.mjs";
import { pic, vee } from "./s18-lib.mjs";

await pic(956, 624, 555, 44, 24, 2.08, 54, 5, () => {
  let s = "";
  const W = "#93d5f2";
  const tube = "M292 347V760C292 880 420 975 620 975C810 975 943 900 943 770V347H760V760C760 820 690 855 620 855C545 855 477 820 477 770V347";
  // thin funnel tube to the reservoir
  s += path("M527 232V1020C527 1048 550 1065 585 1065C625 1065 640 1048 640 1020V972H603V1018C603 1032 596 1038 582 1038C568 1038 560 1030 560 1015V232C560 225 590 220 590 205C590 190 550 185 550 172C550 165 560 165 566 160M527 232C527 225 500 222 500 205C500 188 538 188 538 172C538 163 530 163 522 160", { w: 5 });
  for (let y = 372; y < 1030; y += 14) if (y < 850 || y > 972) s += line(531, y, 556, y, { c: "#3b92c8", w: 5, cap: "butt" });
  s += path("M563 975H600V1015H563Z", { fill: "white", edge: false, c: "white" });
  s += path(tube + "Z", { fill: W, edge: false, w: 1, c: W });
  for (let r = 0, y = 372; y < 950; y += 24, r++) for (const x of [305, 365, 425]) { const xx = x + (r % 2) * 18; if (y < 780) s += line(xx, y, xx + 30, y, { c: "#2f86c0", w: 5 }); }
  for (let r = 0, y = 372; y < 780; y += 24, r++) for (const x of [772, 832, 885]) s += line(x + (r % 2) * 14, y, x + (r % 2) * 14 + 28, y, { c: "#2f86c0", w: 5 });
  for (let r = 0, y = 870; y < 955; y += 24, r++) for (let x = 400 + (r % 2) * 25; x < 830; x += 70) s += line(x, y, x + 28, y, { c: "#2f86c0", w: 5 });
  s += path(tube, { w: 9 });
  // stoppers, electrodes, leads
  const cap = (x) => rect(x, 280, 203, 67, { fill: "#a8cdd6" }) + `<clipPath id="c${x}"><rect x="${x}" y="280" width="203" height="67"/></clipPath><g clip-path="url(#c${x})">${hatch(`M${x} 280H${x + 203}V347H${x}Z`, 22, -45, { edge: false, hw: 5 })}</g>` + line(x - 33, 314, x, 314) + line(x + 203, 314, x + 233, 314);
  s += cap(284) + cap(751);
  const elec = (x) => rect(x - 13, 237, 27, 43, { fill: "white" }) + rect(x - 8, 347, 16, 37, { fill: "white", w: 3 }) + rect(x - 30, 384, 62, 80, { fill: "#a8cbd2" });
  s += elec(379) + elec(853);
  const lead = (a, b) => { let t = curve([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 8], b], { w: 5 }); for (let i = 1; i < 10; i++) { const k = i / 10.5; t += oval(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k - 16 * k * (1 - k), 13, 8, { w: 4, r: (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI + 55 }); } return t; };
  s += lead([247, 137], [379, 237]) + lead([1006, 153], [853, 237]);
  const minus = (x, y, r = 16) => oval(x, y, r, 12, { fill: "white", w: 5 }) + line(x - 8, y, x + 8, y, { w: 4 });
  for (const [x, y] of [[802, 388], [802, 412], [802, 436], [802, 462], [801, 485], [826, 482], [848, 496], [870, 477], [901, 393], [901, 418], [901, 443], [901, 464]]) s += minus(x, y, 15);
  for (const [x, y, dx, dy] of [[348, 576, 0, 52], [424, 611, -1, 52], [345, 692, 2, 52], [429, 728, 2, 55], [360, 814, 40, 48], [462, 843, 72, 36], [490, 919, 85, 24], [620, 886, 88, -16], [645, 941, 85, -14], [812, 671, -1, -48], [898, 622, -1, -50], [897, 735, -1, -50], [802, 801, 30, -52], [754, 886, 60, -36], [869, 843, 30, -52]]) {
    const L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
    s += minus(x, y, 17) + line(x + ux * 16, y + uy * 16, x + dx, y + dy, { arrow: "end", w: 5, h: 22 });
  }
  // stop cock
  s += rect(590, 998, 62, 21, { fill: "#a8cbd2" }) + rect(652, 988, 22, 42, { fill: INK }) + oval(694, 1009, 14, 18, { fill: INK }) + rect(672, 1002, 12, 14, { fill: INK }) + circ(695, 1009, 5, { fill: "white", edge: false });
  s += line(1056, 68, 588, 193) + line(920, 449, 1016, 449) + line(902, 677, 1002, 677) + line(710, 1009, 770, 1009);
  s += circ(312, 253, 20, { w: 4 }) + line(302, 253, 322, 253, { w: 4 }) + circ(914, 249, 20, { w: 4 }) + line(904, 249, 924, 249, { w: 4 }) + line(914, 239, 914, 259, { w: 4 });
  const T = (t, x, y, o = {}) => text(t, x, y, o);
  s += T("Reservoir", 1198, 62) + T("Cathode", 154, 253) + T("Anode", 1055, 251) + T("deposited", 1152, 422) + T("particles", 1140, 490) + T("Colloidal", 1150, 657) + T("solution", 1133, 723) + T("Stop cock", 917, 1008);
  return s;
});

await pic(957, 702, 476, 44, 24, 1.85, 52, 4, () => {
  let s = "";
  const A = (a, b) => line(...a, ...b, { arrow: "end", h: 30 });
  s += A([156, 358], [156, 61]) + A([258, 705], [260, 38]) + A([257, 703], [1303, 703]) + A([858, 759], [1262, 762]);
  s += line(263, 462, 1145, 196) + line(511, 387, 922, 387) + line(922, 387, 922, 263);
  s += path("M272 465C292 468 289 490 289 520V550C289 565 285 575 296 580C285 585 289 595 289 610V665C289 690 292 700 270 701", { w: 5 });
  const T = (t, x, y, o = {}) => text(t, x, y, o);
  s += T("Log", 115, 433, { s: 60 }) + T("x", 217, 398) + line(188, 434, 248, 434) + T("m", 217, 466) + T("Slope = 1/n", 1113, 313) + T("Intercept = log k", 550, 578) + T("Log P", 708, 766, { s: 58 });
  return s;
});

await pic(959, 528, 663, 44, 24, 1.96, 80, 8, () => {
  let s = "";
  const T = (t, x, y) => text(t, x, y);
  const h = (x, y) => line(x - 10, y, x + 10, y, { w: 8, cap: "butt" });
  const v = (x, y1, y2) => line(x, y1, x, y2, { w: 8, cap: "butt" });
  s += T("a.", 106, 197) + T("H", 213, 199);
  for (const x of [359, 500, 638, 778]) s += T("C", x - 1, 199) + T("H", x + 2, 78) + T("H", x - 1, 314) + v(x + 1, 115, 158) + v(x + 1, 236, 281);
  for (const x of [287, 428, 569, 851]) s += h(x, 208);
  s += h(708, 208) + T("H", 925, 199);
  s += T("b.", 106, 611) + T("N", 212, 614) + T("C", 376, 614) + T("C", 516, 614) + T("C", 659, 614) + T("C", 800, 614) + T("N", 962, 614);
  for (const x of [297, 882]) for (const dy of [-18, 0, 18]) s += line(x - 24, 623 + dy, x + 24, 623 + dy, { w: 6, cap: "butt" });
  for (const x of [447, 588, 730]) s += h(x, 623);
  for (const x of [522, 662]) s += T("H", x, 493) + T("H", x + 3, 744) + v(x, 530, 573) + v(x, 658, 703);
  s += T("c.", 106, 1160) + T("H", 207, 1156);
  for (const x of [354, 492, 632]) s += T("C", x, 1156) + T("H", x + 1, 1033) + T("H", x - 2, 1272) + v(x + 2, 1070, 1115) + v(x + 2, 1192, 1236);
  for (const x of [281, 422, 563, 704]) s += h(x, 1165);
  s += T("C", 776, 1156) + T("O", 934, 1076) + T("OH", 970, 1217);
  s += line(817, 1108, 873, 1085, { w: 9, cap: "butt" }) + line(825, 1127, 881, 1104, { w: 9, cap: "butt" }) + line(826, 1188, 864, 1212, { w: 9, cap: "butt" });
  return s;
});
