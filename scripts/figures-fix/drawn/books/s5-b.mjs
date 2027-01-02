import { pic, line, poly, dot, text, path, rect, head, arc, F, INK, BLUE, GREY } from "./s5-lib.mjs";

await pic(175, 947, 705, 1344, () => {
  const A = [523, 834], C = [780, 834], B = [780, 108], D = [651.5, 471], E = [651.5, 834], ar = { arrow: "end", h: 20 };
  let s = line(780, 24, 780, 834) + line(...A, ...C) + line(...A, ...B);
  s += line(...B, 688, 108, ar) + line(...D, 651.5, 647, ar) + line(651.5, 647, ...E, { dash: "18 13" });
  s += line(522, 834, 522, 600, ar) + line(...A, 555, 600, ar) + line(523, 834, 558, 834, ar);
  s += [A, B, D, E].map((p) => dot(...p, { r: 8 })).join("");
  s += text("F_1", 668, 108, { b: true }) + text("B", 806, 110) + text("D", 677, 472) + text("3 m", 620, 427) + text("A", 502, 833) + text("C", 799, 833);
  s += text("2√2 m", 794, 472, { a: "start" }) + line(830, 457, 848, 457, { w: 2.5 });
  s += text("*N*", 522, 585) + text("F_2", 564, 586, { b: true }) + text("W", 679, 655, { b: true }) + text("*F*", 552, 862) + text("E", 652, 861) + text("1 m", 649, 896);
  s += text("Fig. 6.27", 695, 950);
  return s;
}, { bfs: 31, bsw: 3.4 });

await pic(176, 661, 539, 1344, () => {
  let s = line(82, 43, 82, 897, { w: 6 }) + line(1307, 43, 1307, 897, { w: 6 });
  for (let y = 50; y < 900; y += 40) s += line(80, y, 62, y + 28, { w: 5 }) + line(1309, y, 1327, y + 28, { w: 5 });
  s += line(82, 162, 383, 568) + line(1307, 161, 769, 568) + rect(381, 564, 389, 15, { fill: INK });
  s += arc(82, 162, 137, 270, 306.6) + arc(1307, 161, 92, 217.1, 270);
  s += line(492, 516, 382, 516, { arrow: "end", h: 24 }) + line(652, 516, 767, 516, { arrow: "end", h: 24 }) + text("2 m", 564, 518);
  s += line(499, 579, 499, 665, { arrow: "end", h: 24 }) + text("*W*", 546, 664);
  s += line(420, 712, 385, 712, { arrow: "end", c: GREY, h: 20 }) + line(466, 712, 502, 712, { arrow: "end", c: GREY, h: 20 }) + text("*d*", 443, 712);
  s += text("36.9°", 150, 376) + text("53.1°", 1230, 292) + text("Fig. 6.33", 678, 1033, { s: 38 });
  return s;
}, { bfs: 46, bsw: 5 });

await pic(177, 705, 461, 1344, () => {
  let s = rect(61, 280, 959, 120, { fill: F.blue, edge: false }) + rect(1020, 280, 222, 120, { fill: "#93c5fd", edge: false });
  s += rect(61, 280, 1181, 336) + line(1020, 280, 1020, 616) + line(61, 400, 1242, 400);
  const ar = { arrow: "end", h: 24 };
  s += line(61, 507, 1019, 507, { arrow: "both", h: 24 }) + line(846, 401, 846, 615, { arrow: "both", h: 24 });
  s += line(846, 160, 846, 279, ar) + line(1158, 148, 1158, 309, ar) + line(1328, 506, 1244, 506, ar) + line(1158, 735, 1158, 573, ar);
  s += path("M365 213C298 213 228 268 220 340") + head(226, 300, 219, 348, { h: 24 });
  s += text("Δ*A*_1", 424, 199) + text("=", 497, 199) + text("*a*", 550, 199) + text("(Δ*b*)", 636, 199);
  s += text("Δ*A*_3", 945, 82) + text("=", 1028, 82) + text("(Δ*a*)", 1098, 82) + text("(Δ*b*)", 1225, 82);
  s += text("Δ*A*_2", 1018, 815) + text("=", 1092, 815) + text("*b*", 1158, 815) + text("(Δ*a*)", 1243, 815);
  s += text("Δ*b*", 838, 320) + text("*b*", 888, 431) + text("*a*", 499, 537) + text("Δ*a*", 1141, 501) + text("Fig. 10.8", 300, 760, { s: 36 });
  return s;
}, { bfs: 48, bsw: 4 });

await pic(178, 720, 347, 1344, () => {
  let s = rect(111, 89, 245, 278, { fill: F.grey, edge: false }) + rect(1059, 91, 250, 280, { fill: F.grey, edge: false });
  s += rect(356, 122, 703, 215, { fill: F.sky });
  s += poly([[73, 87], [356, 87], [356, 369], [73, 369]], { open: true, w: 6 }) + poly([[1310, 90], [1059, 90], [1059, 372], [1310, 372]], { open: true, w: 6 });
  s += rect(357, 187, 429, 77, { fill: F.dark, c: INK }) + rect(786, 210, 273, 29, { fill: "#38bdf8" });
  s += line(676, 187, 676, 276, { dash: "7 9", w: 3 }) + line(699, 187, 699, 276, { dash: "7 9", w: 3 });
  const ar = { arrow: "end", h: 24 };
  s += line(616, 225, 674, 225, ar) + line(699, 225, 758, 225, ar) + line(516, 374, 516, 304, ar) + line(928, 370, 928, 230, ar);
  s += text("Furnace", 226, 215) + text("300 °C", 228, 289) + text("Steel", 510, 227) + text("Ice box", 1202, 217) + text("0 °C", 1157, 292);
  s += text("Insulating", 404, 404, { a: "start" }) + text("material", 404, 470, { a: "start" }) + text("Copper", 952, 403) + text("Fig. 10.15", 720, 590, { s: 40 });
  return s;
}, { bfs: 60, bsw: 4 });

await pic(179, 721, 234, 1344, () => {
  let s = rect(300, 211, 658, 105) + line(629, 211, 629, 316, { w: 5 });
  const ar = { arrow: "end", h: 24 };
  s += line(190, 157, 297, 266, ar) + line(787, 123, 634, 209, ar) + line(1109, 177, 961, 263, ar);
  s += text("Iron", 464, 264) + text("Brass", 794, 264) + text("T_1", 85, 112) + text("= 373 K", 188, 112) + text("T_0", 797, 100) + text("T_2", 1148, 172) + text("= 273 K", 1250, 172) + text("Fig. 10.16", 709, 400, { s: 36 });
  return s;
}, { bfs: 38, bsw: 3.6 });
