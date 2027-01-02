import { A, R, S, T, D, fig, draw, angle, arc, meet, mid, poly, oval, rect, ticks, text, BLUE } from "./s22-lib.mjs";

await draw(1119, 634, 408, { fs: 36, sw: 3 }, () => {
  const P = [188, 65], Q = [613, 65], Rr = [463, 245], Sp = [38, 245], Ap = [259, 245], C = meet(Q, Rr, [0, 135], [1, 135]), B = [Ap[0] + C[0] - Rr[0], 135];
  let s = poly([P, Q, Rr, Sp]) + S(Ap, B) + S(B, C) + angle(P, Q, Sp, 27);
  s += T("110°", [243, 92], { s: 25 }) + T("P", [196, 40]) + T("Q", [598, 37]) + T("B", [354, 111]) + T("C", [572, 158]) + T("S", [30, 274]) + T("A", [248, 274]) + T("R", [438, 274]);
  return s + fig("5.12", 238, 343, 34);
});

await draw(1120, 864, 393, { fs: 38, sw: 3 }, () => {
  const Aa = [114, 69], B = [464, 69], C = [384, 265], Dd = [34, 265], E = [814, 69];
  const F = meet(Dd, E, B, C);
  let s = poly([Aa, B, C, Dd]) + S(B, E) + S(Dd, E, { dash: true }) + ticks(Aa, B, 2) + ticks(B, E, 2);
  s += T("A", [113, 43]) + T("B", [470, 41]) + T("E", [839, 71]) + T("D", [35, 292]) + T("C", [386, 291]) + T("F", [F[0] + 14, F[1] + 22]);
  return s + fig("5.13", 405, 343, 34);
});

await draw(1121, 557, 410, { fs: 34, sw: 3 }, () => {
  const Aa = [126, 58], B = [36, 290], C = [431, 290], Dd = [521, 58], P = mid(Aa, B), Q = mid(Dd, C);
  let s = poly([Aa, Dd, C, B]) + S(Aa, Q) + S(P, C);
  s += T("A", [127, 33]) + T("D", [520, 34]) + T("P", [62, 176]) + T("Q", [503, 180]) + T("B", [32, 315]) + T("C", [437, 316]);
  return s + fig("5.22", 243, 371, 34);
});

await draw(1122, 658, 481, { fs: 34, sw: 3 }, () => {
  const Dd = [170, 44], E = [48, 300], F = [478, 300], M = mid(E, F), G = mid(Dd, M, 2 / 3), H = [2 * G[0] - Dd[0], 2 * G[1] - Dd[1]];
  const tip = [Dd[0] + (H[0] - Dd[0]) * 1.225, Dd[1] + (H[1] - Dd[1]) * 1.225];
  let s = poly([Dd, E, F]) + R(Dd, tip) + S(E, G) + S(G, F) + S(E, H) + S(H, F) + D(M);
  s += T("D", [169, 20]) + T("E", [27, 307]) + T("F", [500, 300]) + T("G", [252, 200]) + T("H", [320, 402]);
  return s + fig("5.23", 550, 432, 36);
});

await draw(1123, 913, 529, { fs: 36, sw: 3 }, () => {
  const Aa = [32, 134], B = [607, 127], C = [882, 325], Dd = [308, 331];
  const P = [362, 162], Sp = [339, 231], Q = [574, 228], Rr = [551, 297];
  let s = poly([Aa, B, C, Dd]) + poly([P, Q, Rr, Sp]);
  s += S(Aa, Sp, { dash: true }) + R(Rr, [626, 320], { dash: true }) + S(C, Q, { dash: true }) + R(P, [308, 146], { dash: true });
  s += S(Dd, Sp, { dash: true }) + R(P, [409, 6], { dash: true }) + S(B, Q, { dash: true }) + R(Rr, [509, 425], { dash: true });
  s += T("A", [33, 107]) + T("B", [601, 100]) + T("C", [878, 358]) + T("D", [314, 364]);
  s += T("P", [381, 148], { s: 28 }) + T("Q", [592, 214], { s: 28 }) + T("R", [564, 312], { s: 28 }) + T("S", [345, 254], { s: 28 });
  return s + fig("5.24", 559, 458, 36);
});

await draw(1124, 575, 420, { fs: 32, sw: 2.6 }, () => {
  const Aa = [174, 59], B = [535, 59], C = [406, 276], Dd = [45, 276];
  const along = (a, b, d) => mid(a, b, d / Math.hypot(b[0] - a[0], b[1] - a[1]));
  const k = 82, P = along(Aa, B, k), Q = along(B, C, k), Rr = along(C, Dd, k), Sp = along(Dd, Aa, k);
  let s = poly([Aa, B, C, Dd]) + poly([P, Q, Rr, Sp]) + D(P, Q, Rr, Sp) + ticks(Aa, P) + ticks(B, Q) + ticks(C, Rr) + ticks(Dd, Sp);
  s += T("A", [171, 34]) + T("P", [P[0] + 4, 30]) + T("B", [556, 61]) + T("Q", [Q[0] + 25, Q[1] + 6]) + T("S", [Sp[0] - 20, Sp[1] - 8]) + T("D", [23, 279]) + T("R", [Rr[0], 300]) + T("C", [427, 279]);
  return s + fig("5.25", 288, 359, 34);
});

await draw(1125, 467, 432, { fs: 40, sw: 3 }, () => {
  const Aa = [38, 292], B = [94, 65], C = [377, 65], Dd = [433, 292];
  let s = poly([Aa, B, C, Dd]) + ticks(Aa, B, 2) + ticks(Dd, C, 2);
  s += T("B", [91, 36]) + T("C", [378, 36]) + T("A", [31, 322]) + T("D", [431, 322]);
  return s + fig("5.32", 233, 380, 38);
});

await draw(1126, 561, 413, { fs: 34, sw: 3 }, () => {
  const Aa = [151, 64], B = [39, 272], C = [526, 272], X = mid(Aa, B), Y = mid(B, C), Z = mid(Aa, C);
  let s = poly([Aa, B, C]) + poly([X, Y, Z]);
  s += T("A", [147, 39]) + T("X", [69, 177]) + T("Z", [372, 166]) + T("B", [31, 306]) + T("Y", [279, 303]) + T("C", [529, 303]);
  return s + fig("5.38", 259, 361, 36);
});

await draw(1127, 430, 354, { fs: 36, sw: 3 }, () => {
  const Sp = [35, 59], Rr = [376, 59], P = [35, 229], Q = [376, 229], M = mid(P, Rr), L = [M[0], 59], N = [376, M[1]];
  let s = poly([Sp, Rr, Q, P]) + S(L, M) + S(M, N) + S(P, Rr, { dash: true });
  s += T("S", [30, 32]) + T("L", [208, 31]) + T("R", [367, 32]) + T("N", [402, 147]) + T("M", [226, 171]) + T("P", [30, 259]) + T("Q", [379, 260]);
  return s + fig("5.39", 184, 311, 36);
});

await draw(1128, 434, 482, { fs: 36, sw: 3 }, () => {
  const Aa = [216.5, 43], B = [46, 337], C = [387, 337], F = mid(Aa, B), Dd = mid(B, C), E = mid(Aa, C);
  let s = poly([Aa, B, C]) + poly([F, E, Dd]);
  s += T("A", [217, 20]) + T("F", [103, 190]) + T("E", [330, 192]) + T("B", [31, 349]) + T("D", [210, 361]) + T("C", [403, 349]);
  return s + fig("5.40", 210, 442, 40);
});
