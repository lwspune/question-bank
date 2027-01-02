import * as s from "./s8-lib.mjs";
const { pic, T, L, A, P, path, circ, oval, dot, rect, F, curve, head, chev, RED, BLUE, INK } = s;
const e = (x, y, r) => dot(x, y, { r, c: RED });
const x = (cx, cy, k, w) => L(cx - k, cy - k, cx + k, cy + k, { w, c: BLUE }) + L(cx - k, cy + k, cx + k, cy - k, { w, c: BLUE });
const d2 = (x0, y0, r, g, vert) => dot(x0 - (vert ? 0 : g), y0 - (vert ? g : 0), { r }) + dot(x0 + (vert ? 0 : g), y0 + (vert ? g : 0), { r });

/** ethane as overlapping shells: carbons at (c1, y) and (c2, y), in the pixels of picture 2220 */
const shells = (r) => {
  const y = 256, R = r ?? 76, c = (cx, cy) => circ(cx, cy, R, { w: 3 });
  const pair = (dx, dy, cx, cy, k = 7) => e(dx, dy, 8) + x(cx, cy, k, 3.5);
  return c(307, y) + c(440, y) + c(289, 139) + c(457, 139) + c(289, 373) + c(457, 373) + c(184, y) + c(562, y)
    + ["H,289,139", "H,457,139", "H,289,373", "H,457,373", "H,182,256", "H,562,256", "C,310,256", "C,442,256"].map((t) => { const [l, a, b] = t.split(","); return T(l, +a, +b, { s: 30, b: true }); }).join("")
    + pair(299, 185, 280, 192) + pair(450, 185, 469, 192) + pair(297, 328, 278, 320) + pair(453, 325, 472, 318) + pair(230, 256, 236, 238) + pair(515, 256, 509, 238)
    + e(361, y, 8) + x(385, y, 7, 3.5);
};
/** the electron-dot formula of ethane; carbons at (813, 246) and (961, 246) */
const lewis = () => {
  const o = { s: 52, b: true };
  return [813, 961].map((cx) => T("H", cx, 121, o) + T("C", cx, 246, o) + T("H", cx, 383, o) + d2(cx, 161, 6, 10) + d2(cx, 341, 6, 10)).join("")
    + T("H", 703, 244, o) + T("H", 1072, 244, o) + d2(737, 246, 6, 11, true) + d2(887, 246, 6, 11, true) + d2(1038, 246, 6, 11, true);
};

await pic(2220, 52, 4, () => {
  const c = (cx, cy, rx, ry) => oval(cx, cy, rx, ry, { w: 4 });
  const H = (a, b) => T("H", a, b, { s: 52, b: true }), C = (a, b) => T("C", a, b, { s: 52, b: true });
  const pair = (dx, dy, cx, cy) => e(dx, dy, 17) + x(cx, cy, 14, 6);
  return shells() + lewis() + L(156, 503, 1044, 503, { c: "#9ca3af" })
    + c(320, 923, 161, 144) + c(588, 923, 161, 144) + c(249, 703, 161, 143) + c(678, 703, 161, 143) + c(249, 1143, 161, 143) + c(678, 1143, 161, 143)
    + H(243, 700) + H(684, 700) + H(243, 1141) + H(684, 1141) + C(338, 916) + C(597, 920)
    + pair(282, 787, 292, 828) + pair(645, 787, 635, 828) + pair(267, 1055, 292, 1015) + pair(652, 1055, 625, 1015)
    + e(440, 896, 11) + e(440, 944, 11) + x(466, 896, 9, 5) + x(466, 944, 9, 5)
    + [940, 1078].map((cx) => T("H", cx, 793, { s: 72, b: true }) + T("C", cx, 893, { s: 76, b: true }) + T("H", cx, 1003, { s: 72, b: true }) + d2(cx, 846, 9, 14) + d2(cx, 947, 9, 14)).join("")
    + d2(992, 893, 9, 13, true) + d2(1020, 893, 9, 13, true);
});

await pic(2221, 52 , 5, () => {
  const o = { s: 96 }, d = (a, b) => dot(a, b, { r: 19, c: BLUE });
  const H = (a, b) => T("H", a, b, o);
  const k = 1.237, at = (x0, y0, X, Y) => `translate(${X - k * x0} ${Y - k * y0}) scale(${k})`;
  return T("C", 730, 252, o) + H(726, 82) + H(727, 428) + H(569, 252) + H(879, 252)
    + [[713, 175], [753, 175], [660, 232], [660, 277], [798, 232], [798, 278], [713, 332], [753, 332]].map((p) => d(...p)).join("")
    + L(172, 578, 1216, 578, { c: "#9ca3af" })
    + `<g transform="${at(310, 256, 336, 908)}">${shells()}</g><g transform="${at(813, 246, 960, 898)}">${lewis()}</g>`;
});

await pic(2222, 52, 5, () => {
  const copper = "#c2410c", poly = (p, fill) => s.poly(p, { fill });
  const magnet = (dx, front, top, side, name) => poly([[82 + dx, 82], [345 + dx, 82], [445 + dx, 190], [183 + dx, 190]], top) + poly([[82 + dx, 82], [183 + dx, 190], [183 + dx, 455], [82 + dx, 360]], side) + rect(183 + dx, 190, 262, 265, { fill: front }) + T(name, 314 + dx, 322, { s: 80, b: true });
  const cells = [710, 745, 780, 815].map((cx) => L(cx, 1055, cx, 1103, { w: 5 }) + L(cx + 16, 1065, cx + 16, 1093, { w: 10, cap: "butt" })).join("");
  return magnet(0, "#fca5a5", F.red, "#f87171", "N") + magnet(785, "#93c5fd", F.blue, "#60a5fa", "S")
    + poly([[545, 228], [712, 228], [786, 386], [620, 386]], F.grey) + T("Soft iron", 664, 285, { s: 36 }) + T("core", 682, 328, { s: 36 })
    + L(800, 560, 930, 757, { w: 118 }) + L(800, 560, 930, 757, { w: 106, c: F.grey })
    + oval(932, 760, 56, 30, { r: -32, fill: "white" })
    + path("M786 668C772 625 806 590 844 586", { w: 24, c: copper, cap: "butt" }) + path("M884 590C920 598 942 625 937 662", { w: 24, c: copper, cap: "butt" })
    + P([[765, 645], [643, 432], [572, 432], [453, 180], [748, 180], [873, 433], [797, 433], [950, 640]], { w: 8, c: copper })
    + A(657, 512, 622, 462, { h: 34, w: 7 }) + A(848, 464, 884, 512, { h: 34, w: 7 })
    + rect(750, 630, 30, 30, { fill: INK }) + rect(937, 626, 30, 30, { fill: INK })
    + P([[750, 642], [541, 642], [541, 1078], [700, 1078]], { w: 7 }) + cells + P([[831, 1078], [945, 1078]]) + P([[1005, 1078], [1173, 1078], [1173, 640], [967, 640]])
    + T("(", 953, 1078, { s: 90 }) + T(")", 993, 1078, { s: 90 }) + dot(973, 1078, { r: 10 })
    + T("+", 676, 1056, { s: 44, b: true }) + T("−", 865, 1055, { s: 44, b: true }) + T("K", 973, 1008, { s: 44, b: true })
    + T("A", 567, 459) + T("B", 448, 155) + T("C", 771, 155) + T("D", 886, 459) + T("X", 778, 546) + T("Y", 842, 550) + T("E", 737, 697) + T("F", 999, 693)
    + T("Split rings", 500, 537, { b: true }) + T("(X and Y)", 494, 607, { b: true }) + A(625, 601, 796, 601, { h: 22 })
    + T("Carbon", 1185, 482, { b: true }) + T("brushes", 1185, 542, { b: true }) + T("(E and F)", 1185, 601, { b: true, s: 46 })
    + L(1218, 668, 998, 668) + A(998, 668, 966, 646, { h: 20 })
    + T("Axle", 405, 806, { b: true }) + L(482, 812, 848, 695);
});

await pic(2223, 48, 5, () => {
  const W = "#dbeafe", trough = "#60a5fa";
  const thermo = (y) => rect(752, y - 13, 383, 26, { fill: "white", rx: 10 }) + rect(765, y - 5, 120, 10, { fill: RED, edge: false }) + oval(762, y, 20, 12, { fill: RED })
    + Array.from({ length: 24 }, (_, i) => L(895 + i * 10, y - 13, 895 + i * 10, y - (i % 6 ? 5 : 1), { w: 2 })).join("") + oval(1158, y, 18, 16, { fill: "white" });
  const lump = (x0, y0, r) => path(`M${x0 - r} ${y0}q${r * 0.3} ${-r} ${r} ${-r * 0.8}q${r * 0.9} ${r * 0.1} ${r} ${r * 0.8}q${-r} ${r * 0.5} ${-2 * r} 0Z`, { fill: "white", w: 3 });
  return path("M550 162V1018Q666 1062 782 1018V162", { fill: W }) + oval(666, 162, 116, 22, { fill: W }) + oval(666, 236, 116, 22)
    + thermo(297) + thermo(897)
    // central trough with the freezing mixture
    + path("M388 465V688C500 722 600 728 672 727C800 722 900 690 955 640V465", { fill: trough }) + oval(671.5, 465, 283.5, 62, { fill: F.grey })
    + `<clipPath id="ice"><ellipse cx="671.5" cy="465" rx="283.5" ry="62"/></clipPath><g clip-path="url(#ice)">` + [[440, 470, 30], [500, 448, 36], [480, 500, 28], [565, 492, 32], [845, 442, 40], [890, 478, 30], [780, 490, 34], [620, 510, 26], [720, 512, 30], [815, 505, 24]].map((p) => lump(...p)).join("") + "</g>"
    + path("M550 236V462Q666 484 782 462V236", { fill: W }) + path("M550 236A116 22 0 0 0 782 236")
    + poly223()
    + path("M505 1070Q666 1150 845 1060V1112Q666 1212 505 1118Z", { fill: trough }) + path("M505 1070L550 1018Q666 1085 782 1018L845 1060Q666 1150 505 1070Z", { fill: "#93c5fd" })
    + path("M250 880V1118Q258 1140 290 1140H425Q458 1140 458 1118V880", { fill: "none" }) + path("M253 960V1115Q262 1136 292 1136H424Q453 1136 455 1115V960Z", { fill: W }) + oval(355, 878, 108, 13)
    + T("Thermometer", 1046, 82, { b: true, s: 54 }) + T("T_2", 872, 160, { b: true, s: 54 }) + T("0 °C", 848, 238)
    + T("Thermometer", 1112, 744, { b: true, s: 54 }) + T("T_1", 952, 826, { b: true, s: 54 }) + T("4 °C", 846, 837)
    + T("Freezing", 275, 184, { b: true, s: 54 }) + T("mixture", 264, 259, { b: true, s: 54 }) + T("(ice + salt)", 264, 325, { s: 44 }) + L(400, 272, 558, 432)
    + T("Central", 185, 520, { b: true, s: 54 }) + T("trough", 178, 596, { b: true, s: 54 }) + L(312, 574, 440, 574)
    + T("Cylindrical vessel", 1085, 985, { b: true, s: 40 }) + T("with water", 1085, 1035, { b: true, s: 40 }) + L(760, 985, 922, 985);
  function poly223() { return path("M392 668L338 732L370 752L418 692", { fill: trough }) + path("M357 748C366 800 350 850 358 900", { c: BLUE, w: 8 }); }
});
