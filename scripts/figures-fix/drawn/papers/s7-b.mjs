import { big, sub, inSize, line, poly, path, rect, circ, dot, text, lines, arc, head, curve, right, foot, on, F, INK, BLUE, GREY } from "./s7-lib.mjs";

const AZ = "#0ea5e9";
// 2168 depletion layer
await big("b2168", 554, 376, 40, 25, 2.352, 62, 4, () => {
  let s = rect(66, 189, 383, 360, { fill: "#bae6fd", edge: false }) + rect(668, 189, 379, 360, { fill: "#bae6fd", edge: false }) + rect(449, 189, 219, 360, { fill: "#e5e7eb", edge: false });
  const xs = [486, 536, 584, 631], ys = [238, 301, 363, 425, 488];
  ys.forEach((y) => xs.forEach((x, i) => { s += circ(x, y, 19, { w: 4.5 }) + line(x - 11, y, x + 11, y, { w: 4.5 }) + (i > 1 ? line(x, y - 11, x, y + 11, { w: 4.5 }) : ""); }));
  s += line(448, 550, 448, 615, { dash: "5 10", w: 8, cap: "butt" }) + line(669, 550, 669, 615, { dash: "5 10", w: 8, cap: "butt" });
  const a = (x1, y, x2) => line(x1, y, x2, y, { w: 4, arrow: "end", h: 30 });
  s += a(621, 86, 492) + a(489, 138, 624) + a(827, 590, 696) + a(489, 652, 625) + a(631, 700, 497);
  s += text("Electron diffusion", 900, 80) + text("Electron drift", 275, 138) + text("p", 265, 362) + text("n", 849, 366) + text("Depletion region", 1083, 588) + text("Hole diffusion", 273, 646) + text("Hole drift", 786, 698);
  s += line(668, 775, 449, 775, { w: 4, arrow: "end", h: 30 }) + text("Electric field (potential barrier)", 558, 828, { s: 56 });
  return s;
});

// ----- wavefronts -----
const sq = (pts) => curve(pts, { w: 3.6 }) + head(...pts[pts.length - 2], ...pts[pts.length - 1], { h: 22 });
const ray = (a, b, k, o = {}) => { const m = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; return line(...a, ...b, { w: 3.6, ...o }) + head(...a, ...m, { h: 24 }); };
// reflection, in the 2170 big picture pixels (ruler 0 at 40,25; 2.07 per picture px)
const reflect = () => {
  const A = [316, 579], C = [1017, 579];
  const d = [0.352, 0.936], B = [A[0] + ((C[0] - A[0]) * d[1]) * d[1], A[1] - ((C[0] - A[0]) * d[1]) * d[0]];
  const BC = Math.hypot(C[0] - B[0], C[1] - B[1]);
  const E = [A[0] + BC * d[0], A[1] - BC * d[1]];
  const ext = (p, q, k) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
  let s = rect(133, 580, 1050, 40, { fill: "#dbeafe", edge: false });
  for (let x = 140; x < 1170; x += 25) s += line(x, 582, x + 16, 616, { w: 2.5 });
  s += line(133, 579, 1183, 579, { w: 5 });
  s += ray([217, 313], A, 0.33) + ray([820, 45], C, 0.22);
  const top = ext(A, E, 1.72);
  s += ray(A, top, 0.999);
  s += line(...A, ...B, { w: 3.6 }) + line(...C, ...ext(C, E, 1.17), { w: 3.6 });
  s += right(B, A, C, 44, { w: 3 });
  s += line(...A, A[0], 345, { dash: "3 11", w: 6 });
  const R = Math.hypot(E[0] - A[0], E[1] - A[1]);
  s += arc(A[0], A[1], R, 45, 95, { w: 2.4 });
  const ang = (v) => (Math.atan2(-v[1], v[0]) * 180) / Math.PI;
  s += arc(A[0], A[1], 118, 90, ang([-d[0], -d[1]]), { w: 3 }) + arc(A[0], A[1], 137, ang([d[0], -d[1]]), 90, { w: 3 });
  s += arc(A[0], A[1], 117, 0, ang([B[0] - A[0], B[1] - A[1]]), { w: 3 }) + arc(C[0], C[1], 134, ang([E[0] - C[0], E[1] - C[1]]), 180, { w: 3 });
  s += text("*i*", 299, 436) + text("*i*", 473, 551) + text("*r*", 854, 551);
  s += sq([[1042, 155], [1000, 220], [962, 255], [948, 225], [940, 198], [905, 225], [860, 295], [813, 379]]);
  s += sq([[1070, 343], [1035, 405], [1013, 428], [1008, 398], [1000, 384], [975, 402], [945, 455], [904, 528]]);
  s += text("A", 265, 553) + text("B", 967, 355) + text("C", 1045, 549) + text("E", 375, 307) + text("M", 85, 594) + text("N", 1224, 595);
  s += lines(["Incident", "wavefront"], 1188, 138, { gap: 74 }) + lines(["Reflected", "wavefront"], 1198, 346, { gap: 74 });
  return s;
};
// plane wave through a convex lens, in the 2175 big picture pixels (2.79 per picture px)
const lensPic = () => {
  const top = [756, 182], bot = [757, 766];
  let s = path(`M${top[0]} ${top[1]}C820 330 820 615 ${bot[0]} ${bot[1]}C692 615 692 330 ${top[0]} ${top[1]}Z`, { fill: "#7dd3fc", w: 6 });
  s += line(400, 188, 400, 730, { w: 5 });
  for (const y of [288, 638]) s += line(400, y, 570, y, { w: 5, arrow: "end", h: 28 });
  s += path("M955 229C865 280 810 380 808 476C810 590 860 690 962 743", { w: 4.5, dash: "26 20", cap: "butt" });
  s += line(858, 312, 953, 370, { w: 5, arrow: "end", h: 28 }) + line(844, 628, 953, 588, { w: 5, arrow: "end", h: 28 });
  s += curve([[762, 791], [846, 789], [798, 770], [806, 759], [915, 757]], { w: 4.5 }) + head(870, 757, 915, 757, { h: 26 });
  s += dot(1108, 477, { r: 6, c: AZ }) + text("F", 1148, 479);
  s += lines(["Incident", "planewave"], 228, 375, { gap: 80 }) + lines(["Spherical wavefront", "of radius *f*"], 756, 884, { gap: 80, a: "start" });
  return s;
};
await big("b2170", 631, 302, 40, 25, 2.07, 44, 3.4, reflect);
await big("b2175", 469, 343, 40, 25, 2.79, 48, 4.5, lensPic);

// 2171 refraction into a denser medium
const medArrow = (a, b) => line(...a, ...b, { w: 3.2, arrow: "both", h: 22 });
await big("b2171", 681, 488, 40, 25, 1.915, 44, 3.4, () => {
  const A = [445, 600], C = [1106, 601], B = [898, 298], E = [525, 812];
  let s = rect(84, 602, 1210, 342, { fill: "#e0f2fe", edge: false });
  s += line(445, 355, 445, 792, { dash: "2 11", w: 7, c: AZ });
  s += line(84, 601, 1285, 601, { w: 4.5 });
  s += ray([235, 295], A, 0.46) + ray([722, 38], C, 0.28) + ray(A, E, 0.68);
  s += line(...A, ...B, { w: 3.6 }) + line(...C, 452, 837, { w: 3.6 }) + right(B, A, C, 44, { w: 3 });
  const R = Math.hypot(E[0] - A[0], E[1] - A[1]);
  s += path("M335 797C390 815 455 828 525 812C570 797 610 770 652 735", { w: 3.4, dash: "22 16", cap: "butt" });
  const ang = (v) => (Math.atan2(-v[1], v[0]) * 180) / Math.PI;
  s += arc(A[0], A[1], 95, 90, ang([-210, -305]), { w: 3 }) + arc(A[0], A[1], 92, -90, ang([E[0] - A[0], E[1] - A[1]]), { w: 3 });
  s += arc(A[0], A[1], 78, 0, ang([B[0] - A[0], B[1] - A[1]]), { w: 3 }) + arc(C[0], C[1], 128, 180, 180 + ang([C[0] - E[0], C[1] - E[1]]), { w: 3 });
  s += medArrow([921, 286], [1124, 592]) + medArrow([471, 603], [550, 804]);
  s += sq([[1100, 410], [1068, 412], [1060, 398], [1045, 402], [1019, 418]]);
  s += sq([[603, 684], [572, 688], [560, 672], [548, 678], [520, 690]]);
  s += sq([[638, 178], [660, 240], [677, 288], [650, 275], [626, 268], [640, 305], [684, 413]]);
  s += sq([[1150, 770], [1105, 735], [1085, 712], [1090, 744], [1082, 752], [1040, 718], [969, 666]]);
  s += text("Incident wavefront", 533, 147) + text("A′", 270, 254) + text("B", 915, 262) + text("*i*", 411, 470) + text("*v*_1", 249, 477) + text("Medium 1", 210, 561) + text("*i*", 570, 575);
  s += text("*v*_1τ", 1149, 412) + text("P", 66, 640) + text("A", 405, 642) + text("C", 1122, 646) + text("P′", 1310, 643) + text("*r*", 945, 640) + text("*r*", 462, 730);
  s += text("*v*_2τ", 645, 686) + text("Medium 2", 211, 732) + text("E", 524, 862) + text("*v*_2 < *v*_1", 241, 887) + lines(["Refracted", "wavefront"], 1153, 831, { gap: 56 });
  return s;
});

// 2172 single slit geometry
await big("b2172", 750, 422, 40, 25, 1.74, 40, 3, () => {
  const L = [436, 311], M = [423, 401], N = [434, 491];
  let s = rect(406, 70, 33, 242, { fill: "#bae6fd", c: AZ, w: 3 }) + rect(402, 492, 33, 242, { fill: "#bae6fd", c: AZ, w: 3 });
  const t = (1128 - L[0]) / 0.94, k = -250 / 692;
  const ends = [[1133, 58], [1133, 147], [1133, 238]];
  [L, M, N].forEach((p, i) => { s += line(...p, ...ends[i], { c: AZ, w: 3.2, arrow: "end", h: 24 }); });
  s += line(L[0], 310, 992, 310, { w: 3, arrow: "end", h: 24 }) + line(M[0], 401, 998, 401, { w: 4, arrow: "end", h: 24 }) + line(N[0], 493, 992, 493, { w: 3, arrow: "end", h: 24 });
  s += line(151, 311, 325, 311, { c: AZ, w: 3.2, arrow: "end", h: 24 }) + line(148, 494, 322, 494, { c: AZ, w: 3.2, arrow: "end", h: 24 });
  const Q = foot(L, N, ends[2]);
  s += line(...L, ...Q, { w: 2.6 });
  for (const [x, y, v, o] of [[L[0], 310, ends[0], 0], [M[0], 401, ends[1], 0], [N[0], 493, ends[2], 0]]) {
    const from = v === ends[0] ? L : v === ends[1] ? M : N;
    const a = (Math.atan2(from[1] - v[1], v[0] - from[0]) * 180) / Math.PI;
    s += arc(x, y, 116, 0, a, { w: 2.2 }) + text("θ", x + 141, y - 20, { i: true, s: 32 });
  }
  for (const p of [[421, 353], M, [423, 449], [713, 449]].slice(0, 3)) s += dot(...p, { r: 7 });
  s += text("L", 382, 312) + text("M_1", 377, 353) + text("M", 376, 400) + text("M_2", 378, 445) + text("N", 373, 508) + text("Q", 517, 430);
  s += text("From S", 172, 401) + text("To C", 1066, 402) + text("To P", 1214, 147);
  return s;
});

// 2173 concave mirror (top) and convex lens (bottom)
await big("b2173", 493, 773, 40, 25, 1.7, 34, 2.4, (P) => {
  const C = [427, 303], R = 228, at = (a) => on(C[0], C[1], R, a);
  let s = "";
  const a0 = (Math.asin(208 / R) * 180) / Math.PI;
  const out = (a, k) => on(C[0], C[1], R + k, a);
  for (let a = -a0 + 11; a <= a0; a += 2.6) s += line(...out(a, 0), ...out(a - 6, 40), { w: 2 });
  s += arc(C[0], C[1], R, -a0, a0, { w: 3.6 });
  s += arc(541, 301, 114, -97, 100, { w: 3, dash: "13 10" });
  s += line(266, 88, 266, 532, { w: 4 }) + line(266, 227, 368, 227, { w: 4, arrow: "end", h: 20 }) + line(266, 440, 368, 440, { w: 4, arrow: "end", h: 20 });
  const toF = (p) => { const f = [541, 301], k = 0.78; const q = [p[0] + (f[0] - p[0]) * k, p[1] + (f[1] - p[1]) * k]; return line(...p, ...q, { w: 3.4, arrow: "end", h: 20 }); };
  s += toF([630, 240]) + toF([630, 374]);
  const sq2 = (pts) => curve(pts, { w: 3 }) + head(...pts[pts.length - 2], ...pts[pts.length - 1], { h: 18 });
  s += sq2([[166, 348], [215, 352], [190, 364], [196, 372], [262, 371]]);
  s += sq2([[754, 123], [715, 172], [700, 174], [712, 128], [696, 130], [634, 194]]);
  s += sq2([[616, 506], [608, 508], [600, 490], [563, 418]]);
  s += path("M652 522C645 490 632 465 621 455C612 447 608 480 606 505", { w: 3 });
  s += text("F", 516, 308) + lines(["Concave mirror", "of radius *R*"], 595, 66, { a: "start", gap: 43 });
  s += lines(["Incident", "planewave"], 62, 295, { a: "start", gap: 47 }) + lines(["Spherical wavefront", "of radius *R*/2"], 479, 568, { a: "start", gap: 43 });
  s += line(126, 718, 792, 718, { c: "#9ca3af", w: 2.4 });
  s += sub(756, 182, 2.79, 496, 842, 1.7, inSize(P, 55, 4.6, lensPic));
  return s;
});

// 2174 single slit diffraction pattern
await big("b2174", 538, 534, 40, 25, 2.41, 56, 4, () => {
  let s = rect(902, 63, 26, 1088, { fill: "#374151", edge: false }) + rect(953, 68, 229, 1056, { fill: "#6b7280", edge: false });
  for (const [y, h, x, w] of [[172, 51, 975, 161], [330, 133, 980, 161], [517, 206, 985, 163], [808, 132, 985, 161], [1013, 52, 985, 163]]) s += rect(x, y, w, h, { fill: "#38bdf8", edge: false });
  const lobe = (y0, ym, y1, xm) => { const pts = []; const A = 903 - xm; for (let i = 0; i <= 60; i++) { const y = y0 + ((y1 - y0) * i) / 60, u = (y - y0) / (y1 - y0); pts.push([903 - A * Math.sin(Math.PI * u) ** 2, y]); } return curve(pts, { c: AZ, w: 3.4 }); };
  s += lobe(100, 195, 275, 878) + lobe(322, 408, 494, 857) + lobe(515, 615, 716, 611) + lobe(737, 828, 915, 849) + lobe(955, 1042, 1130, 878);
  s += line(483, 615, 902, 517, { c: AZ, w: 5, dash: "9 5", cap: "butt" }) + line(483, 615, 902, 615, { c: AZ, w: 5, dash: "9 5", cap: "butt" });
  s += arc(483, 615, 100, 0, 13.2, { w: 3 });
  s += rect(445, 190, 38, 393, { fill: "#9ca3af", edge: false }) + rect(445, 653, 38, 392, { fill: "#9ca3af", edge: false });
  const ar = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { w: 5 }) + path(x1 === x2 ? `M${x2 - 20} ${y2 + 34}L${x2} ${y2}L${x2 + 20} ${y2 + 34}` : `M${x2 - 32} ${y2 - 20}L${x2} ${y2}L${x2 - 32} ${y2 + 20}`, { w: 7 });
  for (const y of [383, 492, 600, 706, 814]) s += ar(91, y, 313, y);
  s += ar(105, 1097, 105, 875);
  s += lines(["Central", "maximum"], 745, 790, { gap: 56, s: 46 }) + line(722, 733, 652, 648, { w: 2.5 });
  s += lines(["Secondary", "maximum"], 690, 365, { gap: 56, s: 46 }) + line(800, 395, 858, 408, { w: 2.5 }) + text("Minimum", 745, 482, { s: 46 }) + line(838, 492, 896, 506, { w: 2.5 });
  s += text("Slit", 563, 815) + text("(a)", 465, 1247) + text("(b)", 1290, 1088) + text("Viewing screen", 976, 1205) + lines(["Incoming", "wave"], 82, 1163, { a: "start", gap: 58 });
  return s;
});

// 2176 convex lens (top) and refraction into a rarer medium (bottom)
await big("b2176", 748, 852, 40, 25, 1.53, 35, 2.6, (P) => {
  let s = sub(756, 182, 2.79, 647, 110, 1.53, inSize(P, 52, 4.6, lensPic));
  s += line(157, 576, 1074, 576, { c: "#9ca3af", w: 2.4 });
  const A = [310, 1012], C = [829, 1012], B = [767, 845], E = [475, 1250];
  s += rect(52, 712, 814, 299, { fill: "#e0f2fe", edge: false });
  s += line(310, 820, 310, 1192, { c: AZ, dash: "2 10", w: 6 }) + line(52, 1012, 863, 1012, { w: 4 });
  s += ray([240, 818], A, 0.38) + ray([685, 620], C, 0.19) + ray(A, E, 0.55);
  s += line(...A, ...B, { w: 3 }) + line(...C, 386, 1310, { w: 3 }) + right(B, A, C, 34, { w: 2.6 });
  s += path("M366 1284C420 1275 450 1262 475 1250C500 1232 522 1205 536 1180", { w: 2.8, dash: "18 13", cap: "butt" });
  const ang = (v) => (Math.atan2(-v[1], v[0]) * 180) / Math.PI;
  s += arc(A[0], A[1], 92, 90, ang([-70, -192]), { w: 2.4 }) + arc(A[0], A[1], 56, -90, ang([E[0] - A[0], E[1] - A[1]]), { w: 2.4 });
  s += arc(A[0], A[1], 88, 0, ang([B[0] - A[0], B[1] - A[1]]), { w: 2.4 }) + arc(C[0], C[1], 60, 180, 180 + ang([C[0] - E[0], C[1] - E[1]]), { w: 2.4 });
  s += medArrow([793, 828], [856, 1001]) + medArrow([340, 1014], [490, 1236]);
  s += sq([[904, 924], [878, 926], [869, 936], [855, 926], [836, 932]]);
  s += sq([[478, 1104], [452, 1101], [443, 1116], [432, 1103], [411, 1113]]);
  s += sq([[619, 734], [616, 815], [608, 820], [583, 788], [576, 800], [587, 892]]);
  s += sq([[866, 1143], [822, 1114], [816, 1128], [806, 1130], [780, 1101], [744, 1083]]);
  s += text("Incident wavefront", 504, 684) + text("Medium 1", 149, 769) + text("*i*", 291, 892) + text("*v*_1", 155, 913) + text("B", 727, 832) + text("*i*", 427, 992);
  s += text("*v*_1τ", 934, 918) + text("A", 288, 1033) + text("Medium 2", 151, 1040) + text("C", 848, 1044) + text("*r*", 751, 1030);
  s += text("*v*_2τ", 509, 1094) + text("*r*", 331, 1101) + text("*v*_2", 158, 1110) + text("*v*_2 > *v*_1", 157, 1238) + text("E", 495, 1267) + text("Refracted wavefront", 988, 1182);
  return s;
});

// 2177 reflection (top) and convex lens (bottom)
await big("b2177", 631, 681, 40, 25, 1.92, 40, 3, (P) => {
  let s = sub(316, 579, 2.07, 297, 538, 1.92, inSize(P, 44, 3.4, reflect));
  s += line(164, 636, 1130, 636, { c: "#9ca3af", w: 2.4 });
  s += sub(756, 182, 2.79, 688, 776, 1.92, inSize(P, 50, 4.6, lensPic));
  return s;
});
