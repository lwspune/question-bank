import * as K from "./kit.mjs";
import { pic, line, poly, dot, text, path, rect, head, arc, circ, spring, on, curve, F, INK, BLUE, GREY } from "./s5-lib.mjs";

await pic(180, 686, 737, 1254, () => {
  const ar = { arrow: "end", h: 24 }, dash = "11 8";
  let s = line(301, 983, 301, 44, ar) + line(301, 981, 1240, 981, ar) + line(301, 113, 654, 113);
  s += line(654, 113, 654, 541) + line(654, 541, 654, 320, ar);
  s += line(654, 113, 1176, 541) + line(654, 113, 893, 309, ar) + line(1176, 541, 654, 541) + line(1176, 541, 876, 541, ar);
  s += line(301, 541, 654, 541, { dash }) + line(654, 541, 654, 981, { dash }) + line(1176, 541, 1176, 981, { dash });
  s += text("600", 214, 112) + text("300", 214, 543) + text("0", 283, 1036) + text("2.0", 643, 1036) + text("5.0", 1176, 1036);
  s += text("D", 706, 118) + text("F", 692, 586) + text("E", 1213, 586);
  s += text("Pressure,", 92, 632, { r: -90 }) + text("*P*", 92, 489, { r: -90 }) + text("(N/m^2)", 92, 371, { r: -90 }) + line(92, 247, 92, 55, ar);
  s += text("Volume,", 684, 1112) + text("*V*", 801, 1112) + text("(m^3)", 890, 1112) + line(971, 1111, 1165, 1111, ar) + text("Fig. 11.11", 650, 1265, { s: 36 });
  return s;
}, { bfs: 47, bsw: 5 });

await pic(181, 665, 368, 1344, () => {
  const pipe = (x0, x1, top, bot, n, marks) => {
    const m = (top + bot) / 2, a = (bot - top) / 2;
    let s = "";
    for (const k of [1, -1]) s += poly(Array.from({ length: 161 }, (_, i) => [x0 + ((x1 - x0) * i) / 160, m - k * a * Math.cos((n * Math.PI * i) / 160)]), { open: true, c: BLUE, w: 6 });
    const [l0, l1] = n === 3 ? [51, 643] : [x0, x1];
    s += line(l0, top, l1, top, { w: 6 }) + line(l0, bot, l1, bot, { w: 6 });
    return s + marks.map((x, i) => text(i % 2 ? "N" : "A", x, m, { s: n === 4 ? 56 : 60 })).join("");
  };
  let s = pipe(90, 586, 38, 201, 1, [98, 338, 581]) + pipe(736, 1273, 37, 199, 2, [747, 874, 1002, 1136, 1266]);
  s += pipe(58, 611, 477, 636, 3, [72, 150, 245, 335, 434, 519, 642]) + pipe(716, 1308, 477, 638, 4, [731, 789, 866, 938, 1016, 1082, 1165, 1228, 1307]);
  s += text("Fundamental", 338, 244) + text("or", 338, 294) + text("first harmonic", 338, 344) + text("Second harmonic", 1005, 243) + text("Third harmonic", 348, 697) + text("Fourth harmonic", 1013, 697);
  return s;
}, { bfs: 49 });

await pic(182, 941, 496, 1344, () => {
  const o = [688, 303], a = { arrow: "end", h: 28 }, dash = "36 20";
  let s = line(290, 299, 668, 299, { dash, c: "#9ca3af", w: 6 });
  s += line(688, 282, 688, 46, a) + line(706, 309, 1287, 309, a);
  s += line(...o, 1104, 103, { dash, c: BLUE, w: 6 }) + line(...o, 1043, 521, { dash, c: BLUE, w: 6 });
  s += line(142, 299, 292, 299, { ...a, c: BLUE, w: 6 }) + line(1104, 103, 1182, 68, { ...a, c: BLUE, w: 6 }) + line(1043, 521, 1124, 569, { ...a, c: "#9ca3af", w: 6 });
  s += arc(690, 306, 138, 0, 26, { w: 3.5 }) + arc(690, 306, 138, -31.5, 0, { w: 3.5 });
  s += dot(142, 299, { r: 22, c: BLUE }) + dot(1104, 103, { r: 22, c: BLUE }) + dot(...o, { r: 22, c: "#9ca3af" }) + dot(1043, 521, { r: 22, c: "#9ca3af" });
  s += text("*v*_{1i}", 170, 232) + text("*m*_1", 168, 352) + text("*m*_2", 684, 356) + text("*m*_1", 1108, 158) + text("*v*_{1f}", 1198, 124) + text("*m*_2", 1012, 558) + text("*v*_{2f}", 1168, 541);
  s += text("*y*", 724, 90) + text("*x*", 1254, 343) + text("*θ*_1", 870, 266) + text("*θ*_2", 870, 354) + text("Fig. 5.10", 190, 648, { s: 36 });
  return s;
}, { bfs: 54, bsw: 5 });

await pic(183, 608, 280, 1344, () => {
  const a = { arrow: "end", h: 28 };
  let s = rect(370, 182, 367, 236, { fill: F.grey, edge: false });
  s += line(370, 620, 370, 32, a) + line(370, 418, 1320, 418, a) + line(352, 300, 370, 300) + line(340, 545, 370, 545);
  s += poly([[370, 182], [737, 182], [1107, 300]], { open: true, c: BLUE, w: 8 });
  s += line(737, 188, 737, 416, { dash: "10 16", c: GREY }) + line(1107, 310, 1107, 542, { dash: "10 16", c: GREY }) + line(380, 547, 1107, 547, { dash: "10 14" });
  s += text("Force (N)", 192, 282, { r: -90, s: 58 }) + text("100", 305, 181) + text("50", 308, 296) + text("0", 340, 422) + text("*f*", 190, 545) + text("= -50", 272, 545);
  s += text("B", 398, 150) + text("F", 543, 145, { b: true }) + text("C", 748, 148) + text("E", 1122, 268) + text("A", 396, 389) + text("D", 778, 384) + text("I", 1130, 388) + text("G", 399, 581) + text("H", 1113, 579);
  s += text("10 m", 755, 458) + text("20 m", 1170, 460) + text("*x*", 1278, 442, { s: 64 }) + text("Fig. 5.4", 880, 602, { s: 34 });
  return s;
}, { bfs: 55, bsw: 4.5 });

{
  K.start("b184", 460, 520, { fs: 24, sw: 2.4 });
  const O = [230, 225], R = 195, A = [230, 420], ar = { arrow: "end" };
  let s = K.circ(...O, R) + K.head(...on(...O, R, -44), ...on(...O, R, -38));
  s += line(...O, ...A, { w: 4.5 }) + line(...O, 425, 225, { dash: true, w: 1.4 });
  s += line(205, 225, 205, 300, { w: 1.6 }) + line(205, 336, 205, 418, { arrow: "end", w: 1.6 }) + line(205, 300, 205, 227, { arrow: "end", w: 1.6 }) + text("*L*", 205, 318);
  s += line(230, 405, 230, 362, ar) + text("T_A", 260, 378);
  s += line(248, 424, 305, 424, ar) + text("*v*_0", 328, 425) + line(230, 434, 230, 478, ar) + text("*m*", 248, 478) + text("g", 268, 476, { b: true, i: true });
  s += dot(...O, { r: 5 }) + dot(425, 225, { r: 5 }) + dot(230, 30, { r: 5 }) + dot(...A, { r: 12, c: BLUE });
  s += text("O", 210, 212) + text("B", 445, 225) + text("C", 230, 12) + text("A", 207, 440) + text("Fig. 5.6", 100, 495, { s: 19 });
  await K.save(s);
}

await pic(185, 659, 313, 1344, () => {
  const a = { arrow: "end", h: 28 };
  let s = line(116, 155, 116, 389) + [157, 204, 250, 297, 344, 391].map((y) => line(116, y - 2, 62, y + 31, { w: 3.5 })).join("");
  s += line(116, 389, 1322, 389, a);
  for (let x = 137; x <= 1215; x += 46.8) s += line(x, 392, x - 29, 440, { w: 3.5 });
  let d = "M116 251L165 251C165 225 182 192 208 192C232 192 250 220 248 245C246 274 228 274 231 245C236 210 252 192 272 192";
  for (let i = 1; i <= 5; i++) { const o = 61 * (i - 1); d += `C${296 + o} 192 ${314 + o} 220 ${310 + o} 245C${308 + o} 274 ${290 + o} 274 ${293 + o} 245C${298 + o} 210 ${314 + o} 192 ${333 + o} 192`; }
  d += "C600 192 615 225 615 251L658 251";
  s += path(d);
  s += rect(660, 176, 150, 150, { fill: F.sky }) + circ(681, 359, 29, { fill: F.dark }) + circ(781, 359, 29, { fill: F.dark });
  s += line(738, 176, 738, 60, a) + line(860, 179, 948, 179, a) + line(837, 350, 924, 350, a) + line(736, 443, 733, 562, a) + line(1124, 328, 1123, 450);
  s += text("N", 790, 73, { b: true }) + text("+*kx*", 1004, 179) + text("+ *μm g*", 1024, 353) + text("*m*", 704, 587) + text("g", 762, 587, { b: true, i: true });
  s += text("*x*", 1284, 425, { s: 66 }) + text("equilibrium", 1050, 527) + text("position", 1050, 590) + text("Fig. 5.9", 300, 600, { s: 34 });
  return s;
}, { bfs: 54, bsw: 5 });
