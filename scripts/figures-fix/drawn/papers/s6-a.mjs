import * as K from "./s6-lib.mjs";
const { begin, line, text, poly, rect, circ, dot, path, curve, arc, head, resistor, INK, BLUE, GREY, F } = K;
const apparatus = () => {
  const R = (x1, y1, x2, y2, fill) => rect(x1, y1, x2 - x1, y2 - y1, { fill });
  let s = "";
  for (const x of [213, 272]) s += R(x, 139, x + 32, 259, F.dark) + R(x, 272, x + 32, 392, F.dark);
  s += dot(112, 264, { r: 6 }) + line(344, 271, 448, 271, { w: 4.5, arrow: "end", h: 18 });
  s += R(484, 107, 558, 181, F.yellow) + R(485, 362, 558, 436, F.yellow) + line(520, 181, 520, 365);
  const d = "2 6";
  s += line(520, 269, 747, 270, { dash: d }) + line(520, 269, 742, 449, { dash: d }) + head(520, 269, 752, 457, { h: 13 });
  s += line(520, 269, 330, 457, { dash: d }) + line(330, 457, 283, 503, { arrow: "end" });
  s += line(691, 365, 772, 429, { arrow: "end" }) + line(648, 417, 729, 481, { arrow: "end" });
  s += arc(520, 269, 66, -39, 0) + text("*θ*", 600, 320);
  s += curve([[715, 43], [768, 108], [803, 185], [821, 272], [810, 360], [775, 437], [718, 503]], { c: BLUE, dash: "5 6" });
  s += line(727, 507, 791, 429, { w: 6, cap: "butt" }) + poly([[776, 463], [838, 517], [822, 536], [760, 481]], { fill: F.dark });
  for (const y of [232, 255, 279, 302, 326]) s += line(834, y, 936, y, { arrow: "end" });
  s += line(637, 110, 523, 232, { arrow: "end" });
  s += text("Lead bricks", 275, 117) + text("Thin gold foil", 605, 77);
  s += text("Beam of", 341, 212, { a: "start" }) + text("α-particles", 341, 242, { a: "start" });
  s += text("Source of", 66, 293, { a: "start" }) + text("α-particles", 66, 323, { a: "start" });
  s += text("Small angle", 935, 153) + text("scattering of some", 935, 182);
  s += text("ZnS screen", 870, 406) + text("Detector", 895, 541) + text("(Microscope)", 895, 568);
  s += text("Large angle", 522, 478) + text("scattering of some", 522, 506);
  s += text("Backward scattering", 265, 524) + text("of a very small", 265, 552) + text("fraction (1 in 8000 or so)", 265, 580);
  return s;
};
// 2127, 2128: both in old pixels (2127 ruler picture has k = 1)
for (const [i, h] of [[2127, 1325], [2128, 608]]) {
  K.start(`b${i}`, 1013, h, { fs: 23, sw: 2 });
  let s = apparatus();
  if (i === 2127) {
    const xs = [229, 305, 381, 457, 533, 610, 686, 763, 839, 916], ys = [762, 844, 926, 1008, 1089, 1171];
    for (const x of xs) s += line(x, 681, x, 1252, { w: 1.6 });
    for (const y of [681, ...ys, 1252]) s += line(229, y, 916, y, { w: 1.6 });
    const pts = [[249, 789], [271, 877], [288, 919], [313, 963], [365, 1038], [421, 1089], [457, 1112], [570, 1162], [645, 1179], [686, 1185], [745, 1192], [799, 1195], [871, 1199]];
    s += curve([[244, 762], [249, 789], [259, 838], ...pts.slice(1, 12), pts[12], [916, 1199]], { c: BLUE, w: 3 });
    for (const p of pts) s += dot(p[0], p[1], { r: 7, c: BLUE });
    ys.concat(1252).forEach((y, j) => { s += text(j === 6 ? "10" : `10^{${7 - j}}`, 218, y, { a: "end" }); });
    xs.forEach((x, j) => { s += text(String(j * 20), x + (j === 9 ? -4 : 0), 1279); });
    s += text("Number of scattered particles detected", 150, 1003, { r: -90 }) + text("Scattering angle  *θ* (in degree)", 561, 1325);
  }
  await K.save(`<g transform="translate(-44 -24)">${s}</g>`);
}
// 2129
{
  const end = begin(2129, 451, 291, 58, 4.5);
  const cells = (x, y) => line(x, y - 34, x, y + 34, { cap: "butt" }) + line(x + 28, y - 23, x + 28, y + 23, { cap: "butt", w: 9 });
  const node = (x, y) => circ(x, y, 14, { fill: BLUE });
  const ar = (a, b, p) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); return head(p[0] - (b[0] - a[0]) / d * 30, p[1] - (b[1] - a[1]) / d * 30, p[0] + (b[0] - a[0]) / d * 14, p[1] + (b[1] - a[1]) / d * 14, { h: 30 }); };
  let s = line(104, 287, 421, 287) + line(964, 287, 1274, 287) + line(421, 287, 679, 166) + line(707, 166, 964, 287) + line(421, 287, 679, 431) + line(707, 431, 964, 287);
  s += cells(679, 166) + cells(679, 431) + node(104, 287) + node(1274, 287);
  s += ar([679, 166], [421, 287], [545, 228]) + ar([964, 287], [707, 166], [820, 219]) + ar([679, 431], [421, 287], [545, 356]) + ar([964, 287], [707, 431], [840, 356]) + ar([421, 287], [104, 287], [195, 287]) + ar([1274, 287], [964, 287], [1175, 287]);
  s += text("*ε*_1", 693, 98) + text("*r*_1", 708, 248) + text("*ε*_2", 697, 350) + text("*r*_2", 708, 505);
  s += text("*I*_1", 520, 165) + text("*I*_1", 884, 178) + text("*I*_2", 535, 432) + text("*I*_2", 882, 420);
  s += text("A", 98, 348) + text("*I*", 200, 348) + text("B_1", 420, 338) + text("B_2", 1010, 338) + text("*I*", 1172, 348) + text("C", 1285, 348);
  for (const y of [668, 688, 708]) s += line(294, y, 334, y, { cap: "butt" });
  s += line(458, 690, 697, 690) + line(720, 690, 966, 690) + line(697, 657, 697, 727, { cap: "butt" }) + line(720, 668, 720, 713, { cap: "butt", w: 9 }) + node(458, 690) + node(966, 690);
  s += ar([697, 690], [458, 690], [545, 690]) + ar([966, 690], [720, 690], [845, 690]);
  s += text("*ε_{eq}*", 708, 610) + text("*r_{eq}*", 708, 776) + text("A", 458, 752) + text("*I*", 598, 745) + text("*I*", 878, 745) + text("C", 978, 766);
  await end(s);
}
// 2130
{
  const end = begin(2130, 613, 241, 52, 4.5);
  let s = path("M116 148H1130A46 147 0 0 1 1130 442H116Z", { fill: F.sky });
  s += K.oval(116, 295, 44, 147, { fill: BLUE.replace(BLUE, "#60a5fa") });
  s += path("M1130 148A46 147 0 0 1 1130 442", { fill: "#60a5fa" }) + path("M1130 148A46 147 0 0 0 1130 442", { fill: "#60a5fa", dash: "10 10" });
  s += line(500, 93, 130, 93, { arrow: "end", h: 30 }) + line(783, 93, 1120, 93, { arrow: "end", h: 30 }) + text("Δ*x* = *v_d* Δ*t*", 640, 90, { s: 56 });
  for (const [x, y] of [[232, 231], [235, 306]]) s += circ(x, y, 17, { fill: "white" }) + line(x - 9, y, x + 9, y) + line(x + 24, y, 322, y, { arrow: "end", h: 26 });
  s += line(775, 287, 563, 287, { arrow: "end", h: 26 }) + text("E", 665, 250, { b: true });
  s += curve([[1177, 305], [1207, 325], [1203, 375], [1222, 418], [1268, 461]], { arrow: "end" }) + text("*A*", 1243, 488);
  await end(s);
}
// 2131
{
  const end = begin(2131, 580, 385, 54, 4.5);
  let s = line(57, 731, 1287, 731, { arrow: "end", h: 26 }) + line(214, 885, 214, 70, { arrow: "end", h: 26 });
  for (const x of [421, 748, 1070]) s += line(x, 162, x, 731, { dash: "20 16", c: GREY });
  s += curve([[214, 730], [300, 655], [360, 598], [421, 532], [480, 455], [540, 372], [600, 310], [665, 273], [746, 254], [805, 262], [860, 286], [915, 340], [965, 420], [1010, 500], [1050, 543], [1085, 552], [1130, 540], [1165, 515], [1197, 480]], { c: BLUE, w: 7 });
  s += text("Non-linear", 586, 177, { s: 52 }) + text("region", 579, 232, { s: 52 });
  s += text("Negative", 768, 115, { a: "start", s: 52 }) + text("resistance", 768, 177, { a: "start", s: 52 }) + text("region", 768, 222, { a: "start", s: 52 });
  s += text("Current *I* (mA)", 148, 400, { r: -90 }) + line(150, 180, 150, 118, { arrow: "end", h: 24 }) + line(150, 620, 150, 692, { arrow: "end", h: 24 });
  s += text("Voltage *V* (V)", 825, 797) + line(1030, 797, 1125, 797, { arrow: "end", h: 24 });
  await end(s);
}
// 2132
{
  const end = begin(2132, 433, 570, 48, 4);
  const A = [114, 510], B = [499, 122], C = [892, 509], Dn = [504, 896];
  const zig = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]), ux = (q[0] - p[0]) / d, uy = (q[1] - p[1]) / d, pts = [p]; for (let j = 0; j < 8; j++) { const t = d * (j + 0.5) / 8, h = j % 2 ? 27 : -27; pts.push([p[0] + ux * t - uy * h, p[1] + uy * t + ux * h]); } pts.push(q); return poly(pts, { open: true, c: BLUE }); };
  const arm = (a, p, q, b) => line(...a, ...p) + zig(p, q) + line(...q, ...b);
  let s = arm(A, [222, 397], [399, 220], B) + arm(B, [604, 227], [778, 400], C) + arm(A, [211, 607], [388, 783], Dn) + arm(Dn, [615, 787], [791, 611], C);
  s += line(499, 122, 500, 464) + line(500, 554, 504, 896) + circ(500, 509, 46) + text("G", 500, 509, { s: 50 });
  s += head(114, 510, 172, 452, { h: 24 }) + head(114, 510, 158, 554, { h: 24 }) + head(499, 122, 560, 183, { h: 24 }) + head(504, 896, 556, 844, { h: 24 });
  for (const p of [A, B, C, Dn]) s += dot(...p, { r: 14, c: BLUE });
  s += line(112, 510, 112, 1165) + line(112, 1165, 484, 1165) + line(620, 1165, 989, 1165) + line(989, 1165, 989, 508) + line(989, 508, 892, 509);
  for (const [x, h] of [[484, 100], [529, 50], [574, 100], [620, 50]]) s += line(x, 1165 - h, x, 1165 + h, { cap: "butt" });
  s += text("B", 503, 70) + text("A", 90, 462) + text("C", 975, 455) + text("D", 508, 948) + text("*ε*", 550, 1292);
  s += text("*I*_2", 140, 420) + text("*I*_1", 148, 590) + text("*I*_4", 590, 155) + text("*I*_3", 577, 880);
  s += text("*R*_2", 372, 354) + text("*R*_4", 648, 370) + text("*R*_1", 370, 640) + text("*R*_3", 658, 632);
  s += text("Unknown", 752, 266, { r: 45 }) + text("Standard", 766, 738, { r: -47 }) + text("arm", 776, 840, { r: -47 });
  await end(s);
}
// 2133
{
  const end = begin(2133, 361, 397, 66, 4.5);
  let s = line(240, 40, 240, 909) + line(240, 909, 1097, 909);
  for (const y of [145, 526]) s += line(240, y, 265, y);
  for (const x of [495, 750, 1005]) s += line(x, 880, x, 909);
  s += curve([[243, 881], [285, 884], [345, 879], [405, 865], [465, 840], [525, 801], [585, 750], [645, 687], [705, 608], [765, 514], [825, 406], [873, 305], [920, 172]], { c: BLUE, w: 8 });
  s += text("0.4", 288, 150, { a: "start" }) + text("0.2", 288, 528, { a: "start" });
  s += text("0", 258, 978) + text("50", 505, 978) + text("100", 766, 978) + text("150", 1032, 978);
  s += text("Resistivity *ρ* (10^{−8}Ω m)", 135, 470, { r: -90 });
  s += text("Temperature  *T* (K)", 597, 1112) + line(975, 1112, 1075, 1112, { arrow: "end", h: 30 });
  await end(s);
}
// 2134
{
  const end = begin(2134, 397, 357, 80, 5);
  let s = line(200, 70, 200, 937) + line(200, 937, 1230, 937);
  s += curve([[240,86],[242,98],[248,122],[256,157],[266,201],[278,247],[292,294],[308,344],[328,396],[352,449],[380,503],[415,557],[460,615],[520,676],[600,736],[700,790],[800,829],[900,858],[1000,879],[1100,895],[1188,904]], { c: BLUE, w: 8 });
  s += text("*ρ*", 115, 205, { s: 95 }) + text("*T*", 1083, 1014);
  await end(s);
}
