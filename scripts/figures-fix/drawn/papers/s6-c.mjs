import * as K from "./s6-lib.mjs";
const { begin, line, text, poly, rect, circ, dot, path, curve, arc, head, oval, BLUE, INK, F } = K;
const on = (cx, cy, a, b, t, th = 52) => { const c = Math.cos(th * Math.PI / 180), s = Math.sin(th * Math.PI / 180), x = a * Math.cos(t), y = b * Math.sin(t); return [cx + x * c + y * s, cy + x * s - y * c]; };
const seg = (c, a, b, t0, t1, o) => poly(Array.from({ length: 61 }, (_, i) => on(c[0], c[1], a, b, t0 + (t1 - t0) * i / 60)), { open: true, ...o });
// 2138
{
  const end = begin(2138, 381, 625, 50, 4);
  const d = "18 14";
  let s = oval(470, 340, 243, 128, { dash: d }) + oval(461, 1040, 242, 128, { dash: d });
  s += line(228, 335, 219, 1040, { dash: d }) + line(713, 345, 703, 1038, { dash: d });
  s += path("M440 58Q474 70 508 60L508 1280Q470 1285 429 1290Z", { fill: F.sky, w: 5 });
  s += path("M458 62C466 50 494 50 508 58M460 1289C474 1298 496 1298 508 1288");
  s += oval(472, 338, 33, 8, { fill: "#60a5fa" }) + oval(469, 1042, 37, 8, { fill: "#60a5fa" });
  for (const y of [87, 140, 188, 236, 284, 320, 382, 430, 478, 526, 574, 622, 671, 720, 768, 816, 864, 913, 962, 1005, 1066, 1106, 1155, 1203, 1251]) s += line(457, y, 485, y, { w: 5 }) + line(471, y - 14, 471, y + 14, { w: 5 });
  s += line(223, 695, 433, 696) + line(223, 695, 65, 695, { arrow: "end", w: 7, h: 30 }) + dot(223, 695, { r: 10 });
  s += text("P", 190, 662) + text("*r*", 335, 668) + text("E", 143, 742, { b: true });
  s += line(745, 332, 818, 332) + line(741, 1047, 814, 1047) + line(776, 335, 776, 1044, { arrow: "both", h: 20 }) + text("ℓ", 778, 668, { bg: true, s: 58 });
  s += line(508, 1042, 702, 1042, { arrow: "both", h: 20 }) + text("*r*", 612, 1040, { bg: true });
  await end(s);
}
// 2139
{
  const end = begin(2139, 457, 667, 53, 3);
  const ring = (x, y) => circ(x, y, 183, { fill: "#93c5fd" }) + circ(x, y, 155, { fill: "white" });
  let s = ring(562, 365) + circ(562, 360, 79, { dash: "14 11" });
  s += line(562, 360, 428, 296, { arrow: "both", h: 16 }) + line(562, 360, 608, 404, { dash: "4 7" }) + head(562, 360, 620, 415, { h: 18 }) + dot(562, 360, { r: 4 });
  s += text("O", 573, 328) + text("R", 485, 292) + text("*r*", 559, 404) + text("P", 640, 443);
  s += text("Surface charge", 358, 103) + text("density σ", 328, 156) + line(342, 187, 412, 244, { arrow: "end", h: 26 });
  s += text("Gaussian", 702, 72) + text("surface", 710, 118) + line(668, 148, 570, 276, { arrow: "end", h: 18 });
  s += ring(596, 1037) + circ(596, 1037, 278, { dash: "16 13" });
  s += line(596, 1035, 461, 971, { arrow: "both", h: 16 }) + line(596, 1035, 790, 884, { dash: "4 7" }) + head(596, 1035, 808, 870, { h: 26 });
  s += text("R", 543, 972) + text("O", 596, 1064) + text("*r*", 794, 927) + text("P", 836, 838);
  s += text("Gaussian surface", 694, 686) + line(712, 712, 688, 772, { arrow: "end", h: 18 });
  s += text("Surface charge", 250, 779) + text("density σ", 180, 831) + line(332, 845, 442, 922, { arrow: "end", h: 26 });
  await end(s);
}
// 2140
{
  const end = begin(2140, 708, 701, 45, 3);
  const q = (pts, fill) => poly(pts, { fill });
  let s = q([[180, 567], [452, 233], [680, 233], [422, 567]], "#dbeafe") + q([[422, 567], [680, 233], [675, 392], [422, 752]], "#bae6fd") + q([[180, 567], [422, 567], [422, 752], [180, 752]], F.sky);
  s += q([[878, 565], [1100, 230], [1322, 225], [1118, 565]], "#dbeafe") + q([[878, 565], [1118, 565], [1118, 750], [878, 750]], F.sky);
  s += text("N", 273, 654, { s: 52 }) + text("S", 984, 654, { s: 52 });
  const d = "18 13", w = { w: 6.5 };
  s += line(275, 1153, 352, 1038, { dash: d }) + line(418, 945, 482, 853, { dash: d }) + line(545, 757, 1042, 38, { dash: d });
  s += path("M745 271L712 272Q695 276 685 290L478 595Q462 625 500 632C540 638 572 628 573 650Q573 665 560 684L505 757", w);
  s += path("M745 271L955 277Q995 280 985 305L800 598Q775 636 720 638L675 641Q645 648 632 668L563 785M421 888L385 937", w);
  const ringAt = (x, y, bx, by) => circ(bx, by, 63, { fill: F.grey }) + circ(x, y, 65, { fill: F.grey }) + circ(x, y, 32, { fill: "white" }) + path(`M${x - 14} ${y - 27}Q${x - 8} ${y + 10} ${x + 30} ${y + 7}`) + line(x - 20, y + 30, x + 2, y - 2, { dash: "14 9" });
  const brush = (a, b, c, d2, dx, dy) => poly([[a, b], [a + dx, b - dy], [c + dx, b - dy], [c, b]], { fill: F.grey }) + poly([[c, b], [c + dx, b - dy], [c + dx, d2 - dy], [c, d2]], { fill: F.dark }) + rect(a, b, c - a, d2 - b, { fill: F.grey });
  const coil = (x, y, w2) => { let t = `M${x} ${y}`; const N = 180; for (let i = 0; i <= N; i++) { const u = i / N * (2 * Math.PI * 4.6); t += `L${(x + (w2 - 30) * i / N + 15 * (1 - Math.cos(u))).toFixed(1)} ${(y - 22 * Math.sin(u) ).toFixed(1)}`; } return path(t); };
  s += ringAt(479, 850, 496, 815) + brush(540, 818, 678, 895, 27, 33) + coil(692, 846, 158) + line(850, 848, 1270, 845);
  s += ringAt(352, 1028, 373, 998) + brush(415, 1002, 548, 1072, 21, 34) + coil(570, 1030, 162) + line(732, 1030, 1218, 1030);
  s += circ(1284, 845, 17, { fill: "#60a5fa" }) + circ(1233, 1030, 17, { fill: "#60a5fa" });
  s += arc(956, 183, 63, -38, 188, { arrow: "start", h: 36 });
  s += text("Coil", 746, 92) + line(746, 127, 746, 265) + text("Axle", 1225, 75) + line(1021, 75, 1158, 75);
  s += text("Slip", 68, 864, { a: "start" }) + text("rings", 68, 916, { a: "start" }) + line(170, 887, 405, 832) + line(170, 887, 306, 972);
  s += text("Carbon", 710, 1231) + text("brushes", 719, 1283) + line(658, 1185, 490, 1050) + line(658, 1185, 578, 870) + text("Alternating emf", 1037, 939);
  await end(s);
}
// 2141
{
  const end = begin(2141, 580, 566, 52, 3.4);
  const axis = (x) => [x, 920 - (x - 190) * 0.645];
  let s = "";
  for (let i = 0; i < 15; i++) {
    const c = axis(387 + i * 41.6);
    if (i) s += seg(c, 252, 152, Math.PI, 2 * Math.PI, { c: BLUE, dash: "7 11", w: 4 });
    s += seg(c, 252, 152, i ? 0 : -Math.PI, Math.PI);
  }
  for (let i = 0; i < 20; i++) { const c = axis(358 + i * 35.05); s += seg(c, 85, 47, 0, 2 * Math.PI); }
  s += line(190, 920, 1220, 256, { w: 5.5 });
  s += path("M415 821C380 817 350 820 338 838C322 862 330 930 312 955C295 975 270 978 245 979") + path("M1088 413C1115 440 1145 455 1152 425C1158 400 1138 300 1146 250C1155 210 1180 208 1200 213");
  const p0 = on(...axis(387), 252, 152, -0.44), p1 = on(...axis(387 + 14 * 41.6), 252, 152, -0.44);
  s += path(`M${p0[0]} ${p0[1]}C430 1012 390 995 370 1030C350 1065 358 1110 335 1145C318 1168 295 1176 270 1181`) + path(`M${p1[0]} ${p1[1]}C1115 645 1186 610 1189 555C1192 500 1180 440 1200 408C1220 388 1255 395 1294 406`);
  s += line(172, 507, 232, 600) + line(783, 110, 842, 205) + line(210, 543, 808, 160, { arrow: "both", h: 28 }) + text("ℓ", 492, 322, { r: -33, s: 62 });
  s += line(863, 191, 1081, 51) + line(1042, 90, 1178, 272, { arrow: "both", h: 28 }) + text("*r*_2", 1076, 198);
  s += line(132, 854, 241, 783) + line(170, 829, 217, 903, { arrow: "both", h: 22 }) + text("*r*_1", 150, 897);
  s += text("S_1", 441, 902, { c: BLUE }) + text("S_2", 620, 1015) + text("*N*_1 turns", 196, 1022) + text("*N*_2 turns", 312, 1229);
  await end(s);
}
// 2142
{
  const end = begin(2142, 380, 266, 66, 6);
  let s = oval(828, 343, 222, 272, { c: BLUE, w: 7 });
  s += head(905, 75, 845, 69, { c: BLUE, h: 46 }) + head(708, 570, 744, 596, { c: BLUE, h: 46 });
  s += poly([[78, 720], [325, 563], [385, 657], [137, 813], [110, 766]], { open: true, fill: F.blue, w: 0.01, c: F.blue }) + poly([[78, 720], [325, 563], [385, 657], [137, 813]], { open: true });
  s += text("N", 308, 655, { r: -32, s: 72 }) + line(373, 605, 500, 535, { arrow: "end", h: 45 });
  s += line(512, 527, 828, 344, { dash: "14 18" }) + line(1030, 229, 1160, 154, { dash: "14 18" });
  s += line(770, 255, 888, 430) + dot(828, 344, { r: 13 });
  s += path("M770 255C742 300 736 360 752 396C762 420 780 440 796 450") + head(780, 438, 820, 468, { h: 45 });
  s += path("M888 430C914 385 918 320 900 285C890 265 880 252 868 245") + head(882, 257, 838, 219, { h: 45 });
  await end(s);
}
