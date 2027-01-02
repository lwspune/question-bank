import { pic, line, poly, dot, text, path, rect, head, arc, F, INK, BLUE } from "./s5-lib.mjs";

await pic(170, 669, 307, 1344, () => {
  const L = [772, 99], M = [125, 531], N = [1225, 531], P = [675, 531], Q = [998.5, 315], R = [448.5, 315], G = [707.3, 387];
  const xl = (y) => L[0] + ((M[0] - L[0]) * (y - L[1])) / (M[1] - L[1]), xr = (y) => L[0] + ((N[0] - L[0]) * (y - L[1])) / (N[1] - L[1]);
  let s = [157, 228, 315, 387, 453].map((y) => line(xl(y), y, xr(y), y)).join("") + poly([L, M, N]);
  s += line(...M, ...Q, { c: BLUE, dash: true }) + line(...N, ...R, { c: BLUE, dash: true }) + line(...L, ...P, { dash: true });
  s += [L, M, N, P, Q, R, G].map((p) => dot(...p, { r: 11 })).join("");
  s += text("L", 776, 68) + text("M", 92, 562) + text("N", 1300, 550) + text("P", 673, 574) + text("Q", 1018, 272) + text("R", 446, 274) + text("G", 676, 338, { bg: true });
  return s;
}, { bfs: 48, bsw: 5 });

await pic(171, 644, 424, 1344, () => {
  const x = [346, 647, 949], y = [796, 490, 181];
  let s = line(64, 796, 1312, 796, { arrow: "both", w: 6 }) + line(346, 882, 346, 66, { arrow: "end", w: 6 });
  s += poly([[x[0], y[2]], [x[1], y[2]], [x[1], y[1]], [x[2], y[1]], [x[2], y[0]]], { open: true });
  s += line(x[0], y[1], x[1], y[1], { dash: true, w: 3 }) + line(x[1], y[1], x[1], y[0], { dash: true, w: 3 });
  s += [[x[2], y[0]], [x[2], y[1]], [x[1], y[1]], [x[1], y[2]], [x[0], y[2]]].map((p) => dot(...p, { r: 12 })).join("");
  s += [[x[0], y[0]], [x[1], y[0]], [x[0], y[1]]].map((p) => dot(...p, { r: 6 })).join("");
  s += [[491, 336, 3], [491, 646, 1], [797, 646, 2]].map(([a, b, k]) => dot(a, b, { r: 11 }) + text(`C_${k}`, a + 12, b + 8, { a: "start" })).join("");
  s += line(558, 125, 350, 125, { arrow: "end" }) + line(726, 125, 954, 125, { arrow: "end" }) + text("2m", 646, 123);
  s += line(992, 588, 992, 494, { arrow: "end" }) + line(992, 694, 992, 792, { arrow: "end" }) + text("1m", 1006, 641);
  s += text("*y*", 316, 66) + text("*x*", 1306, 836) + text("O(0,0)", 342, 838, { a: "end" }) + text("A(2,0)", 910, 838, { a: "start" }) + text("F(0,2)", 338, 186, { a: "end" });
  s += text("E (1,2)", 668, 208, { a: "start" }) + text("D(1,1)", 656, 457, { a: "start" }) + text("B(2,1)", 952, 454, { a: "start" });
  return s;
}, { bfs: 48, bsw: 4 });

await pic(172, 531, 386, 1344, () => {
  const M = [266, 240], P = [1033, 240], O = [266, 830];
  let s = line(90, 240, 1343, 240) + line(1033, 240, 1298, 240, { arrow: "end", w: 9, h: 48 });
  s += line(...O, 1022, 248.5, { arrow: "end", w: 7, h: 40 }) + line(...M, ...O, { dash: "34 38", w: 7 });
  s += line(1033, 240, 1272, 56, { dash: "38 34", w: 7 }) + poly([[1240, 55], [1275, 53], [1262, 86]], { open: true, w: 7 });
  s += arc(P[0], P[1], 68, 180, 217.6) + arc(P[0], P[1], 54, 0, 37.6);
  s += [M, P, O].map((p) => dot(...p, { r: 16 })).join("");
  s += text("M", 270, 190) + text("O", 234, 900) + text("P", 1040, 312) + text("v", 1300, 285, { b: true }) + text("r", 680, 573, { b: true });
  s += text("*θ*", 938, 276) + text("*θ*", 1138, 208) + text("*r*", 98, 532) + text("sin*θ*", 180, 532);
  return s;
}, { bfs: 54, bsw: 5 });

await pic(173, 670, 200, 1344, () => {
  const A = [235, 190], B = [1130, 190], O = [686, 378], w = { arrow: "end", w: 5, h: 32 };
  let s = line(...A, ...B, w) + line(...O, ...A, w) + line(...O, ...B, w);
  s += line(...A, 100, 300, { ...w, dash: "30 22" }) + line(...B, 1268, 82, { ...w, dash: "30 22" });
  s += [A, B, O].map((p) => dot(...p, { r: 12 })).join("");
  s += text("A", 228, 149) + text("B", 1138, 149) + text("O", 686, 340) + text("F", 1306, 66, { b: true }) + text("-F", 88, 338, { b: true });
  s += text("r_1", 462, 260, { b: true }) + text("r_2", 903, 256, { b: true });
  return s;
}, { bfs: 46, bsw: 5 });

await pic(174, 709, 234, 1344, () => {
  let s = rect(116, 140, 1152, 47);
  const up = { arrow: "end", w: 5, h: 28 };
  s += line(285, 190, 285, 82, up) + line(1103, 190, 1103, 82, up);
  s += [285, 1103].map((x) => poly([[x, 187], [x - 28, 235], [x + 28, 235]], { fill: INK })).join("");
  s += line(617, 187, 617, 355, up) + line(699, 187, 699, 352, { ...up, dash: "28 24" }) + dot(699, 163, { r: 9 });
  s += path("M130 106Q148 52 192 43") + head(160, 50, 216, 41, { h: 28 });
  s += path("M1250 103Q1232 52 1190 41") + head(1220, 48, 1164, 38, { h: 28 });
  s += path("M566 389Q578 428 610 433") + head(590, 433, 636, 432, { h: 28 });
  s += text("A", 88, 163) + text("B", 1303, 163) + text("P", 617, 116) + text("G", 699, 118) + text("*R*_1", 292, 52) + text("*R*_2", 1116, 54);
  s += text("K_1", 342, 213) + text("K_2", 1170, 213) + text("*W*_1", 620, 399) + text("*W*", 699, 399);
  return s;
}, { bfs: 46, bsw: 4.5 });
