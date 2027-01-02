import * as K from "./kit.mjs";
import { sheet } from "./rs3.mjs";
const { F, oval, rect, poly, INK, circ } = K;
const BLUE = "#0284c7", SOFT = "#dbeafe";

// 111 table of standard electrode potentials
await sheet(111, 1435, 1738, 0.863, 25, 2.4, ({ t, l, pa }) => {
  let b = rect(52, 127, 1223, 1322, { w: 2.4 }) + rect(53, 128, 1221, 40, { fill: "#f3f4f6", edge: false }) + l(52, 169, 1275, 169);
  b += t("Table 7.1  The Standard Electrode Potentials at 298 K", 663, 42, { b: true });
  b += t("Ions are present as aqueous species and H_2O as liquid; gases and", 663, 72) + t("solids are shown by g and s respectively.", 663, 102);
  b += t("Reaction (Oxidised form + *n*e^−", 238, 147, { a: "start", b: true }) + t("→ Reduced form)", 646, 147, { a: "start", b: true }) + t("E^{⊖} / V", 1225, 147, { a: "end", b: true });
  const rows = [
    ["F_2(g) + 2e^−", "2F^−", "2.87"], ["Co^{3+} + e^−", "Co^{2+}", "1.81"], ["H_2O_2 + 2H^+ + 2e^−", "2H_2O", "1.78"], ["MnO_4^− + 8H^+ + 5e^−", "Mn^{2+} + 4H_2O", "1.51"],
    ["Au^{3+} + 3e^−", "Au(s)", "1.40"], ["Cl_2(g) + 2e^−", "2Cl^−", "1.36"], ["Cr_2O_7^{2−} + 14H^+ + 6e^−", "2Cr^{3+} + 7H_2O", "1.33"], ["O_2(g) + 4H^+ + 4e^−", "2H_2O", "1.23"],
    ["MnO_2(s) + 4H^+ + 2e^−", "Mn^{2+} + 2H_2O", "1.23"], ["Br_2 + 2e^−", "2Br^−", "1.09"], ["NO_3^− + 4H^+ + 3e^−", "NO(g) + 2H_2O", "0.97"], ["2Hg^{2+} + 2e^−", "Hg_2^{2+}", "0.92"],
    ["Ag^+ + e^−", "Ag(s)", "0.80"], ["Fe^{3+} + e^−", "Fe^{2+}", "0.77"], ["O_2(g) + 2H^+ + 2e^−", "H_2O_2", "0.68"], ["I_2(s) + 2e^−", "2I^−", "0.54"],
    ["Cu^+ + e^−", "Cu(s)", "0.52"], ["Cu^{2+} + 2e^−", "Cu(s)", "0.34"], ["AgCl(s) + e^−", "Ag(s) + Cl^−", "0.22"], ["AgBr(s) + e^−", "Ag(s) + Br^−", "0.10"],
    ["2H^+ + 2e^−", "H_2(g)", "0.00"], ["Pb^{2+} + 2e^−", "Pb(s)", "−0.13"], ["Sn^{2+} + 2e^−", "Sn(s)", "−0.14"], ["Ni^{2+} + 2e^−", "Ni(s)", "−0.25"],
    ["Fe^{2+} + 2e^−", "Fe(s)", "−0.44"], ["Cr^{3+} + 3e^−", "Cr(s)", "−0.74"], ["Zn^{2+} + 2e^−", "Zn(s)", "−0.76"], ["2H_2O + 2e^−", "H_2(g) + 2OH^−", "−0.83"],
    ["Al^{3+} + 3e^−", "Al(s)", "−1.66"], ["Mg^{2+} + 2e^−", "Mg(s)", "−2.36"], ["Na^+ + e^−", "Na(s)", "−2.71"], ["Ca^{2+} + 2e^−", "Ca(s)", "−2.87"],
    ["K^+ + e^−", "K(s)", "−2.93"], ["Li^+ + e^−", "Li(s)", "−3.05"]];
  const ys = [196, 233, 270, 308, 345, 382, 420, 457, 495, 532, 569, 606, 643, 681, 718, 755, 793, 830, 867, 905, 942, 979, 1016, 1054, 1091, 1128, 1165, 1195, 1232, 1269, 1307, 1344, 1381, 1419];
  rows.forEach(([a, c, e], i) => { const o = { a: "start", b: a === "2H^+ + 2e^−" }; b += t(a, 247, ys[i], o) + t("→ " + c, 645, ys[i], o) + t(e, 1225, ys[i], { a: "end", b: o.b }); });
  b += l(118, 532, 118, 192, { arrow: "end" }) + l(118, 1017, 118, 1420) + t("Increasing strength of oxidising agent", 116, 785, { r: -90 });
  b += l(991, 193, 991, 532) + l(991, 1009, 991, 1437, { arrow: "end" }) + t("Increasing strength of reducing agent", 989, 780, { r: -90 });
  b += t("1.    A negative *E*^{⊖} means that the redox couple is a stronger reducing agent than the H^+/H_2 couple.", 66, 1475, { a: "start", s: 22 });
  b += t("2.    A positive *E*^{⊖} means that the redox couple is a weaker reducing agent than the H^+/H_2 couple.", 66, 1505, { a: "start", s: 22 });
  return b;
});

// number lines
const nl = (ticksX, labels, y, ly, t, l) => ticksX.map((x, i) => l(x, y, x, y + 30, { cap: "butt" }) + t(labels[i], x - (labels[i][0] === "−" ? 9 : 0), ly)).join("");
await sheet(117, 576, 140, 2.257, 56, 7, ({ t, l, open, dot }) => {
  let b = l(86, 153, 690, 153) + open(300, 153, 80, 153) + nl([209, 305, 401, 497, 593, 689, 785, 881, 977, 1073, 1169], ["−4", "−3", "−2", "−1", "0", "1", "2", "3", "4", "5", "6"], 158, 252, t, l);
  b += l(689, 153, 1290, 153, { c: BLUE, w: 19, cap: "butt" }) + K.path("M1207 101L1295 153L1207 206", { c: BLUE, w: 19, cap: "butt" });
  return b + dot(689, 153, 21);
});
await sheet(118, 576, 134, 2.257, 56, 7, ({ t, l, open }) => {
  let b = l(908, 164, 1296, 164) + open(1000, 164, 1304, 164) + nl([221, 317, 412, 508, 603, 699, 794, 890, 985, 1081, 1176], ["−4", "−3", "−2", "−1", "0", "1", "2", "3", "4", "5", "6"], 170, 252, t, l);
  b += l(100, 164, 872, 164, { c: BLUE, w: 19, cap: "butt" }) + K.path("M187 118L96 164L187 211", { c: BLUE, w: 19, cap: "butt" });
  return b + circ(890, 164, 17, { fill: "white", w: 8 });
});
await sheet(119, 618, 194, 2.104, 56, 7, ({ t, l, open, dot }) => {
  let b = l(517, 78, 1300, 78) + open(1000, 78, 1307, 78) + l(90, 197, 857, 197) + open(300, 197, 84, 197) + l(90, 300, 1300, 300) + open(300, 300, 84, 300) + open(1000, 300, 1307, 300);
  const xs = [249, 338, 428, 517, 607, 696, 785, 875, 964, 1053, 1143], ls = ["−1", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
  b += xs.map((x, i) => l(x, 284, x, 318, { cap: "butt" }) + t(ls[i], x - (i ? 0 : 20), 362)).join("");
  b += l(520, 300, 865, 300, { c: BLUE, w: 19, cap: "butt" });
  return b + dot(517, 78, 17) + circ(875, 197, 14, { fill: "white", w: 7 }) + dot(517, 300, 17) + circ(875, 300, 14, { fill: "white", w: 7 });
});

// arrow diagrams
const chev = (x, y, x2, y2, t2, pa) => { const a = Math.atan2(y2 - y, x2 - x), X = t2[0], Y = y + (X - x) * Math.tan(a), q = (d) => `${X - 50 * Math.cos(a + d)} ${Y - 50 * Math.sin(a + d)}`; return pa(`M${q(0.6)}L${X} ${Y}L${q(-0.6)}`, { cap: "butt" }); };
const arrows = (list, l, pa) => list.map(([a, b, c, d, hx]) => l(a, b, c, d, { cap: "butt" }) + chev(a, b, c, d, [hx], pa)).join("");

await sheet(120, 555, 249, 2.342, 62, 9, ({ t, l, pa, dot }) => {
  let b = oval(253, 317, 178, 281, { fill: SOFT, w: 10 }) + oval(1144, 317, 179, 281, { fill: SOFT, w: 10 });
  [128, 203, 283, 361, 441, 521].forEach((y, i) => { b += dot(215, y, 12) + t(String(i + 1), 249, y) + dot(1143, y - 5, 12) + t(String(i + 1), 1177, y - 5); });
  return b + arrows([0, 1, 2, 3, 4].map((i) => [290, [128, 205, 282, 359, 436][i], 1098, [204, 281, 358, 435, 512][i], 728]), l, pa);
});
await sheet(121, 532, 317, 2.444, 62, 9, ({ t, l, pa, dot }) => {
  let b = oval(233, 401, 185, 289, { fill: SOFT, w: 10 }) + oval(1156, 401, 186, 289, { fill: SOFT, w: 10 });
  b += t("P", 234, 49, { b: true }) + t("Q", 1170, 49, { b: true }) + t("Fig 2.6", 698, 740, { b: true });
  for (const [s, x, y] of [["9", 207, 225], ["4", 207, 394], ["25", 187, 563]]) b += dot(x, y, 12) + t(s, x + 16, y - 3, { a: "start", b: true });
  for (const [s, x, y] of [["5", 1158, 181], ["3", 1158, 258], ["2", 1158, 328], ["1", 1160, 399], ["−2", 1126, 474], ["−3", 1126, 548], ["−5", 1126, 621]]) b += dot(x, y, 12) + t(s, x + 16, y - 2, { a: "start", b: true });
  b += arrows([[281, 224, 1111, 264, 722], [281, 227, 1093, 545, 517], [277, 387, 1101, 326, 515], [277, 389, 1093, 471, 720], [295, 555, 1118, 197, 909], [295, 558, 1104, 610, 822]], l, pa);
  return b;
});
await sheet(123, 532, 325, 2.444, 62, 9, ({ t, l, pa, dot }) => {
  let b = oval(188, 411, 143, 289, { fill: SOFT, w: 10 }) + oval(1110, 411, 186, 289, { fill: SOFT, w: 10 });
  b += t("P", 187, 62, { b: true }) + t("Q", 1111, 62, { b: true }) + t("Fig 2.7", 653, 724, { b: true });
  for (const [s, c, y] of [["5", "3", 245], ["6", "4", 415], ["7", "5", 584]]) b += dot(143, y, 12) + t(s, 178, y - 2, { b: true }) + dot(1106, y, 12) + t(c, 1140, y - 2, { b: true });
  return b + arrows([242, 422, 581].map((y) => [242, y, 1051, y, 668]), l, pa);
});

// 122 y = 1/x
await sheet(122, 565, 635, 2.048, 52, 8, ({ t, l, open }) => {
  let b = l(135, 596, 1115, 596) + open(300, 596, 128, 596) + open(900, 596, 1122, 596) + l(624, 110, 624, 1085, { w: 6 }) + open(624, 500, 624, 100) + open(624, 700, 624, 1092);
  [[-8, 227], [-6, 325], [-4, 426], [-2, 525], [2, 723], [4, 823], [6, 922], [8, 1022]].forEach(([v, x]) => { b += l(x, 579, x, 613, { cap: "butt" }) + t(v < 0 ? `−${-v}` : String(v), x - (v < 0 ? 22 : 0), 662, { b: true }); });
  [[8, 198], [6, 298], [4, 398], [2, 497], [-2, 695], [-4, 795], [-6, 894], [-8, 993]].forEach(([v, y]) => { b += l(607, y, 641, y, { cap: "butt" }) + (v > 0 ? t(String(v), 558, y, { b: true }) : t(`−${-v}`, 681, y, { b: true })); });
  const X = (x) => 624 + x * 49.75, Y = (y) => 596 - y * 49.75, f = (x) => 1 / x;
  for (const s of [1, -1]) { const pts = []; for (let i = 0; i <= 160; i++) { const x = (s * 0.11) * Math.pow(8.7 / 0.11, i / 160); pts.push([X(x), Y(f(x))]); } b += poly(pts, { open: true, c: BLUE, w: 6 }); }
  return b + t("Y", 624, 56, { b: true }) + t("Y′", 624, 1135, { b: true }) + t("X", 1150, 600, { b: true }) + t("X′", 88, 603, { b: true }) + t("O", 658, 635, { b: true })
    + t("*f*(*x*) =", 572, 1225, { b: true }) + t("1", 694, 1196, { b: true }) + l(668, 1224, 716, 1224, { w: 5 }) + t("*x*", 693, 1256, { b: true });
});

// 124 two lines at 45 degrees
await sheet(124, 692, 450, 1.879, 48, 7, ({ t, l, pa, open }) => {
  const both = (x1, y1, x2, y2) => l(x1, y1, x2, y2, { c: BLUE }) + open(x1, y1, x2, y2, { c: BLUE }) + open(x2, y2, x1, y1, { c: BLUE });
  const frac = (n, d, x, y) => t(n, x, y - 27, { b: true }) + l(x - 16, y, x + 16, y, { w: 4 }) + t(d, x, y + 28, { b: true });
  let b = l(66, 712, 1270, 712) + open(900, 712, 1280, 712) + l(418, 100, 418, 838) + open(418, 500, 418, 96);
  b += both(281, 306, 1250, 782) + both(80, 748, 1150, 317) + both(690, 848, 983, 162);
  b += pa("M899 358C918 362 934 378 940 399", { w: 4 }) + pa("M731 487C737 498 740 512 737 526", { w: 4 });
  return b + t("Y", 418, 68, { b: true }) + t("X", 1311, 715, { b: true }) + t("O", 374, 749, { b: true }) + t("L_2:*m* = 3", 980, 110, { b: true })
    + t("L_1:*m* = −", 250, 256, { b: true }) + frac("1", "3", 373, 258) + t("L:*m* =", 1152, 266, { b: true }) + frac("1", "2", 1244, 268)
    + t("45^0", 953, 345, { b: true }) + t("45^0", 783, 504, { b: true });
});
