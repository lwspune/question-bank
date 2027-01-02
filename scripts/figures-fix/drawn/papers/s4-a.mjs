import * as K from "./s3-lib.mjs";
const { view, line, poly, path, rect, circ, text, lines, head, curve, INK, BLUE, F, GREY } = K;

// 2072, 2073: pyramids of number
{
  const P = view("b2072", 991, 390, 1.313);
  let s = "";
  const box = (a, b, c, d, t, ty) => rect(a, c, b - a, d - c, { fill: F.green }) + text(t, (a + b) / 2, ty);
  s += box(495, 910, 70, 177, "Big Bird", 115) + box(368, 1080, 177, 278, "Small Birds", 236) + box(187, 1302, 278, 384, "Insects", 345) + box(621, 849, 384, 485, "Trees", 441);
  for (const [t, x, y] of [["TC", 107, 117], ["SC", 99, 236], ["PC", 96, 345], ["PP", 92, 445]]) s += text(t, x, y);
  await P.save(s);
}
{
  const P = view("b2073", 966, 382, 1.35);
  P.fs *= 1.12;
  let s = rect(573, 136, 351, 115, { fill: F.green }) + rect(618, 251, 257, 128, { fill: F.green }) + rect(716, 379, 46, 103, { fill: F.green });
  s += text("32", 748, 191) + text("20", 746, 300) + text("1", 739, 431);
  s += text("Trophic levels", 374, 100) + text("Secondary Consumer/SC", 307, 203) + text("Primary Consumer/PC", 304, 320) + text("Primary Producer/PP", 298, 441);
  s += text("Birds", 996, 203, { a: "start" }) + text("insects", 992, 320, { a: "start" }) + text("Banyan tree", 980, 438, { a: "start" });
  await P.save(s);
}
// 2074: three kinds of selection
{
  const P = view("b2074", 1297, 1273, 1.0025);
  P.fs = 28;
  let s = "";
  const red = "#fb7185";
  const ax = (x0, x1, ytop, y0) => line(x0, y0, x1, y0, { arrow: "end", w: 3.4, h: 20 }) + line(x0, y0, x0, ytop, { arrow: "end", w: 3.4, h: 20 });
  const bell = (d) => path(d, { fill: red, w: 1.6 });
  const dots = (x, a, b) => line(x, a, x, b, { w: 3.6, dash: "2 7" });
  // start
  s += bell("M234 794C300 770 330 720 350 658C375 600 395 534 415 534C435 534 460 590 488 650C515 715 550 770 605 794Z");
  s += ax(194, 642, 520, 794) + dots(415, 545, 792);
  s += line(415, 534, 438, 534) + line(368, 582, 413, 616);
  s += lines(["Phenotypes", "favoured", "by natural", "selection"], 289, 616, { gap: 27, s: 26 });
  s += lines(["Medium-sized", "individuals", "are favoured"], 532, 559, { gap: 27, s: 26 });
  s += text("Number of individuals", 136, 666, { r: -90 }) + text("with phenotype", 172, 666, { r: -90 });
  // (a)
  s += bell("M777 406C825 385 850 330 866 272C885 210 895 147 910 147C925 147 945 205 966 270C990 335 1015 380 1055 406Z");
  s += ax(651, 1098, 133, 406) + dots(910, 158, 404) + line(884, 147, 910, 147);
  s += lines(["Peak gets higher", "and narrower"], 776, 172, { gap: 32 }) + text("(a)", 1153, 383);
  // (b)
  s += bell("M922 796C975 775 1015 730 1035 678C1058 625 1070 575 1090 575C1112 575 1130 630 1150 680C1175 745 1195 775 1238 796Z");
  s += ax(825, 1272, 522, 796) + dots(1090, 584, 794) + line(1063, 575, 1090, 575) + line(1056, 657, 1084, 657, { arrow: "end", h: 14, w: 2.5 });
  s += lines(["Peak shifts in", "one direction"], 963, 564, { gap: 32 }) + text("(b)", 1307, 763);
  // (c)
  s += bell("M690 1183C720 1170 725 1128 745 1105C755 1088 770 1080 788 1080C808 1080 820 1088 834 1100C850 1115 865 1122 881 1122C900 1122 915 1115 932 1101C950 1086 965 1079 981 1079C998 1079 1015 1090 1025 1112C1035 1135 1045 1165 1060 1183Z");
  s += ax(651, 1098, 910, 1183) + dots(787, 1084, 1181) + dots(981, 1083, 1181);
  s += line(884, 1003, 787, 1080) + line(884, 1003, 981, 1079);
  s += line(855, 1144, 800, 1144, { arrow: "end", h: 18, w: 3 }) + line(912, 1144, 967, 1144, { arrow: "end", h: 18, w: 3 });
  s += text("Two peaks form", 888, 989) + text("(c)", 1138, 1156);
  // block arrows between the graphs
  const big = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), q = Math.sin(a), L = Math.hypot(x2 - x1, y2 - y1), p = (u, v) => [x1 + u * c - v * q, y1 + u * q + v * c];
    return poly([p(0, -6), p(L - 30, -6), p(L - 30, -14), p(L, 0), p(L - 30, 14), p(L - 30, 6), p(0, 6)], { fill: "#fbbf24", w: 1.5 }); };
  s += big(645, 513, 749, 427) + big(659, 668, 794, 668) + big(645, 801, 749, 887);
  await P.save(s);
}
// 2075: antibody
{
  const P = view("b2075", 897, 700, 1.45);
  P.fs = 38;
  const Z = (d, fill) => path(d, { fill, w: 2.4 });
  let s = "";
  const blue = "#7dd3fc", orange = "#fdba74", yellow = "#fde68a", red = "#fda4af";
  // heavy chains
  s += Z("M468 355L504 321L672 496V953H624V517Z", orange);
  s += Z("M956 358L921 324L753 497V953H801V518Z", orange);
  s += Z("M317 202L355 169L504 321L468 355L381 268C395 258 392 240 375 238C365 236 358 240 352 240L346 232C362 233 364 210 348 208C340 207 330 209 325 211Z", blue);
  s += Z("M1108 206L1069 173L921 324L956 358L1043 272C1030 268 1028 245 1048 242C1060 240 1068 244 1074 244L1079 236C1062 237 1060 214 1078 212C1086 211 1096 213 1101 214Z", blue);
  // light chains
  s += Z("M239 278L273 242L281 280L301 271L307 313L338 307L423 396L387 430Z", yellow);
  s += Z("M387 430L423 396L552 528L517 563Z", red);
  s += Z("M1181 286L1146 249L1140 287L1118 278L1113 321L1082 314L997 403L1033 437Z", yellow);
  s += Z("M1033 437L997 403L867 535L903 570Z", red);
  // disulphide bonds
  const S = (x, y) => text("S", x, y, { b: true, s: 27 });
  const br2 = (a, b, p, q) => { // bracket from chain points a,b with the two S at p,q
    const n = [p[0] - q[0], p[1] - q[1]], L = Math.hypot(...n), u = [n[0] / L, n[1] / L];
    const P1 = [p[0] + u[0] * 20, p[1] + u[1] * 20], Q1 = [q[0] - u[0] * 20, q[1] - u[1] * 20];
    return line(...a, ...P1) + line(...P1, p[0] + u[0] * 11, p[1] + u[1] * 11) + line(p[0] - u[0] * 11, p[1] - u[1] * 11, q[0] + u[0] * 11, q[1] + u[1] * 11) + line(q[0] - u[0] * 11, q[1] - u[1] * 11, ...Q1) + line(...Q1, ...b) + S(...p) + S(...q); };
  s += br2([402, 217], [465, 281], [437, 215], [468, 246]);
  s += br2([542, 358], [607, 424], [575, 359], [606, 391]);
  s += br2([288, 329], [352, 393], [286, 363], [317, 394]);
  s += br2([426, 470], [491, 536], [425, 505], [456, 535]);
  s += br2([1025, 216], [962, 281], [991, 215], [960, 246]);
  s += br2([886, 359], [822, 425], [853, 359], [822, 391]);
  s += br2([1146, 323], [1082, 391], [1144, 356], [1113, 389]);
  s += br2([1005, 467], [941, 532], [1003, 498], [972, 531]);
  s += line(579, 472, 573, 477) + S(568, 481) + line(562, 487, 554, 492) + S(547, 499) + line(541, 504, 535, 509);
  s += line(845, 473, 851, 478) + S(856, 484) + line(862, 490, 870, 497) + S(877, 504) + line(883, 510, 889, 515);
  for (const y of [540, 578]) s += line(673, y, 686, y) + S(696, y) + line(706, y, 717, y) + S(727, y) + line(737, y, 752, y);
  for (const [a, b] of [[638, 731], [823, 914]]) {
    s += poly([[672, a], [697, a], [697, a + 14]], { open: true }) + poly([[753, a], [727, a], [727, a + 14]], { open: true });
    for (const x of [697, 727]) s += S(x, a + 25) + line(x, a + 37, x, a + 57) + S(x, a + 68) + line(x, a + 80, x, b);
    s += line(697, b, 672, b) + line(727, b, 753, b);
  }
  // labels
  s += text("Antigen binding site", 319, 108) + text("Antigen binding site", 1083, 99);
  s += line(222, 139, 338, 237) + line(222, 139, 306, 262) + line(1186, 150, 1080, 246) + line(1186, 150, 1114, 272);
  s += text("N", 329, 166) + text("C", 647, 975) + text("C", 772, 975);
  s += lines(["Light", "chain"], 251, 528, { gap: 46 }) + line(309, 497, 405, 450);
  s += text("Heavy chain", 375, 775) + line(505, 776, 624, 776);
  await P.save(s);
}
