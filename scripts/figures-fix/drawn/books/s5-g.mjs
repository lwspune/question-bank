import { pic, line, poly, dot, text, rect, head, circ, bond, lines, F, INK, BLUE, GREY } from "./s5-lib.mjs";

await pic(202, 692, 276, 1344, () => {
  const l = (a, b, c, d) => line(a, b, c, d, { w: 7, cap: "butt" });
  let s = l(294, 118, 294, 195) + l(192, 183, 256, 220) + l(192, 294, 256, 257) + l(294, 263, 294, 340) + l(355, 216, 420, 180) + l(355, 253, 420, 291);
  s += l(1009, 114, 1009, 191) + l(902, 178, 966, 214) + l(902, 288, 966, 251) + l(1009, 260, 1009, 336) + l(1070, 209, 1135, 173) + l(1070, 246, 1136, 284);
  s += poly([[447, 32], [558, 32], [558, 143]], { open: true, w: 6 }) + l(575, 36, 603, 36) + poly([[1173, 30], [1285, 30], [1285, 142]], { open: true, w: 6 }) + l(1300, 37, 1329, 37);
  s += text("NH_3", 321, 74) + text("NH_3", 485, 171) + text("NC", 131, 176) + text("NC", 126, 309) + text("CN", 472, 309) + text("CN", 311, 388) + text("Fe", 301, 238) + text("*cis*", 311, 484);
  s += text("NH_3", 1032, 72) + text("NH_3", 1040, 388) + text("NC", 832, 173) + text("NC", 837, 302) + text("CN", 1189, 165) + text("CN", 1194, 302) + text("Fe", 1016, 235) + text("*trans*", 1041, 484);
  return s;
}, { bfs: 54, bsw: 6 });

await pic(203, 1018, 683, 1344, () => {
  const O = "#ea580c", a = { arrow: "end", h: 22 }, M = (x, y, r) => circ(x, y, r, { fill: "white", w: 4 }) + text("M", x, y, { s: 34 });
  const L = (x, y) => circ(x, y, 30, { fill: F.orange, c: O, w: 5 }) + text("L", x, y, { s: 34 });
  const five = (x0, x1, ys, o) => ys.map((y) => line(x0, y, x1, y, { w: 4, cap: "butt", ...o })).join("");
  const d = (s, x, y, o) => text(s, x, y, { s: 38, ...o });
  let s = M(296, 167, 31) + line(392, 167, 468, 167, a);
  s += circ(638, 168, 112, { fill: F.orange, c: O, w: 5 }) + M(638, 168, 31) + line(782, 167, 880, 167, a);
  s += line(1034, 136, 1038, 86) + line(1034, 190, 1039, 238);
  s += bond([1008, 155], [968, 139], 1, { hash: true, gap: 8 }) + bond([1060, 155], [1101, 139], 1, { hash: true, gap: 8 });
  s += bond([1012, 177], [968, 204], 1, { wedge: true, gap: 9 }) + bond([1057, 176], [1101, 200], 1, { wedge: true, gap: 9 });
  s += M(1034, 163, 27) + [[1040, 56], [940, 125], [1131, 130], [943, 218], [1127, 212], [1040, 268]].map(([x, y]) => L(x, y)).join("");
  s += text("Energy", 125, 255) + line(125, 710, 125, 296, a);
  s += line(297, 464, 297, 380, a) + bond([297, 464], [362, 438], 1, { hash: true, gap: 9 }) + head(340, 447, 379, 431, { h: 22 }) + bond([297, 464], [360, 502], 1, { wedge: true, gap: 8 }) + head(340, 490, 377, 512, { h: 22 });
  s += text("z", 297, 362) + text("y", 395, 421) + text("x", 392, 519);
  s += text("Metal", 315, 606) + text("d orbitals", 315, 644);
  s += five(240, 390, [691, 699, 708, 716, 725]) + five(582, 732, [482, 490, 499, 507, 516]) + five(958, 1108, [360, 367], { c: O }) + five(958, 1108, [584, 591, 599]);
  const dash = { dash: "18 13", w: 4 };
  s += line(394, 701, 580, 506, dash) + line(738, 498, 958, 369, dash) + line(738, 498, 956, 583, dash) + line(760, 498, 1108, 501, dash) + head(770, 498, 735, 498, { h: 24 });
  s += line(967, 430, 967, 374, a) + line(967, 430, 967, 496, a) + line(967, 540, 967, 505, a) + line(967, 540, 967, 580, a);
  s += line(1108, 496, 1108, 374, a) + line(1108, 506, 1108, 580, a);
  s += d("Barycentre", 874, 479, { s: 32 }) + text("3/5Δ_o", 1033, 438) + text("2/5Δ_o", 1033, 541) + text("Δ_o", 1143, 503);
  s += d("d_{x²−y²}", 808, 362, { c: O }) + d("d_{z²}", 893, 362, { c: O }) + d("e_g", 1138, 366, { c: O });
  s += d("d_{xy}", 786, 590) + d("d_{xz}", 847, 590) + d("d_{yz}", 904, 590) + d("t_{2g}", 1150, 590);
  s += d("d_{x²−y²}", 177, 766, { c: O }) + d("d_{z²}", 262, 766, { c: O }) + d("d_{xy}", 367, 766) + d("d_{xz}", 430, 770) + d("d_{yz}", 486, 766);
  s += text("Free metal ion", 304, 851) + text("Average energy", 708, 764) + text("of the", 592, 808) + text("*d*", 674, 808) + text("orbitals in", 784, 808) + text("spherical crystal field", 708, 852) + lines(["Splitting of d orbitals", "in octahedral", "crystal field"], 1113, 809, { gap: 44 });
  return s;
}, { bfs: 38, bsw: 4 });

const numberLine = (y, x0, x1, ticks, h) => line(x0, y, x1, y, { c: BLUE, w: 8 }) + poly([[x0 + 34, y - 20], [x0, y], [x0 + 34, y + 20]], { open: true, c: BLUE, w: 8 }) + poly([[x1 - 34, y - 20], [x1, y], [x1 - 34, y + 20]], { open: true, c: BLUE, w: 8 }) + ticks.map((x) => line(x, y - h, x, y + h, { w: 8, cap: "butt" })).join("");

await pic(204, 562, 104, 1344, () => numberLine(131, 115, 1270, [692], 23) + text("−∞", 135, 202) + text("2", 697, 194) + text("+∞", 1248, 206), { bfs: 64 });
await pic(205, 484, 79, 1344, () => numberLine(122, 100, 1298, [483, 862], 23) + text("−∞", 121, 196) + text("−2", 472, 191) + text("3", 863, 191) + text("+∞", 1274, 200), { bfs: 64 });
await pic(206, 422, 100, 1310, () => {
  const fr = (d, x, y) => text("π", x, y - 30) + line(x - 41, y, x + 41, y, { w: 6 }) + text(d, x, y + 46);
  return numberLine(103, 110, 1266, [254, 664, 1074], 26) + text("0", 255, 207) + fr("6", 669, 210) + fr("2", 1082, 206);
}, { bfs: 72 });
