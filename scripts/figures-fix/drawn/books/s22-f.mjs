import { S, T, fig, draw, angle, right, poly, line, circ, ticks, meet, text } from "./s22-lib.mjs";

/** big(x0, sx, sy): ruler-picture pixels to the old picture's pixels */
const big = (x0, sx, sy = sx) => (x, y) => [(x - x0) / sx, (y - 24) / sy];

await draw(1147, 1834, 1556, { fs: 48, sw: 4.2 }, () => {
  const p = big(39, 0.8267, 0.8175);
  const t = (s, x, y, o) => T(s, p(x, y), o);
  const tri = (a, b, c) => poly([p(...a), p(...b), p(...c)]);
  const tk = (a, b, k) => ticks(p(...a), p(...b), k);
  const ang = (v, a, b, r) => angle(p(...v), p(...a), p(...b), r);
  const o = (x, y) => circ(...p(x, y), 11, { w: 3.6 });
  const plus = (x, y) => { const [u, v] = p(x, y); return line(u - 12, v, u + 12, v, { w: 3.6 }) + line(u, v - 12, u, v + 12, { w: 3.6 }); };
  let s = "";
  for (const [dx, n] of [[0, ["A", "B", "C"]], [408, ["P", "Q", "R"]]]) {
    const A = [214 + dx, 137], B = [88 + dx, 261], C = [385 + dx, 261];
    s += tri(A, B, C) + tk(A, B, 1) + tk(B, C, 2) + tk(A, C, 3) + t(n[0], 214 + dx, 118) + t(n[1], 66 + dx - (dx ? 7 : 0), 265) + t(n[2], 404 + dx + (dx ? 4 : 0), 265);
  }
  for (const [X, Y, Z, n] of [[[1015, 95], [1053, 303], [1229, 302], ["X", "Y", "Z"]], [[1281, 91], [1319, 298], [1495, 297], ["L", "M", "N"]]]) {
    s += tri(X, Y, Z) + tk(X, Y, 1) + tk(Y, Z, 2) + ang(Y, X, Z, 40) + t(n[0], X[0] - (n[0] === "X" ? 8 : 1), X[1] - 24) + t(n[1], Y[0] - (n[0] === "X" ? 19 : 2), Y[1] + (n[0] === "X" ? 11 : 17)) + t(n[2], Z[0] + 21, Z[1] + 11);
  }
  { const P = [212, 804], Q = [85, 927], R = [383, 927];
    s += tri(P, Q, R) + tk(P, R, 2) + ang(P, Q, R, 38) + ang(R, Q, P, 63) + o(213, 824) + plus(347, 916);
    s += t("P", 214, 785) + t("Q", 67, 933) + t("R", 401, 933); }
  { const Sp = [657, 801], Tp = [487, 924], U = [785, 924];
    s += tri(Sp, Tp, U) + tk(Tp, Sp, 2) + ang(Sp, Tp, U, 38) + ang(Tp, U, Sp, 63) + o(657, 820) + plus(523, 912);
    s += t("S", 660, 783) + t("T", 475, 925) + t("U", 804, 931); }
  { const L = [1069, 699], M = [1204, 699], N = [1204, 978], Tp = [1357, 698], P = [1493, 698], R = [1357, 978];
    s += tri(L, M, N) + tri(Tp, P, R) + right(p(...M), p(...L), p(...N), 22) + right(p(...Tp), p(...P), p(...R), 22);
    s += tk(L, M, 1) + tk(Tp, P, 1) + tk(L, N, 2) + tk(P, R, 2);
    s += t("L", 1054, 690) + t("M", 1224, 692) + t("N", 1222, 991) + t("T", 1357, 676) + t("P", 1512, 691) + t("R", 1376, 995); }
  const L = { s: 48 };
  s += t("(i)", 135, 55, L) + t("(ii)", 921, 66, L) + t("(iii)", 135, 661, L) + t("(iv)", 918, 661, L);
  for (const [a, b, x1, y1, x2, y2] of [["ABC", "PQR", 451, 389, 451, 469], ["XYZ", "LMN", 1232, 382, 1232, 463], ["PRQ", "STU", 437, 1047, 437, 1128], ["LMN", "PTR", 1210, 1047, 1210, 1128]])
    s += t("By . . . . . . . . . . test", x1, y1, L) + t(`Δ ${a} ≅ Δ ${b}`, x2, y2, L);
  const [fx, fy] = p(816, 1263);
  return s + fig("3.19", fx, fy, 46);
});

await draw(1148, 777, 280, { fs: 32, sw: 3 }, () => {
  const p = big(43, 1.673), t = (s, x, y) => T(s, p(x, y));
  let s = "";
  for (const [d, n] of [[0, ["A", "B", "C"]], [540, ["P", "Q", "R"]]]) {
    const A = p(309 + d, 123), B = p(107 + d, 282), C = p(582 + d, 282);
    s += poly([A, B, C]) + ticks(B, C, 2) + angle(B, A, C, 47) + angle(C, A, B, 49);
    s += circ(...p(155 + d, 265), 5, { w: 3 });
    const [u, v] = p(529 + d, 268); s += line(u - 6, v, u + 6, v) + line(u, v - 6, u, v + 6);
    s += t(n[0], 303 + d, 97) + t(n[1], n[1] === "Q" ? 665 : 108, n[1] === "Q" ? 322 : 317) + t(n[2], n[2] === "R" ? 1112 : 567, n[2] === "R" ? 320 : 315);
  }
  const [fx, fy] = p(522, 424);
  return s + fig("3.20", fx, fy, 30);
});

await draw(1149, 744, 421, { fs: 34, sw: 3 }, () => {
  const p = big(43, 1.749), t = (s, x, y) => T(s, p(x, y));
  const P = p(528, 177), Q = p(170, 624), R = p(1097, 97), Sp = p(739, 543), Tp = meet(P, Sp, Q, R);
  let s = poly([P, Q, R, Sp]) + ticks(P, Tp, 2) + ticks(Tp, Sp, 2) + ticks(Q, Tp) + ticks(Tp, R);
  s += t("P", 531, 142) + t("Q", 138, 636) + t("R", 1124, 97) + t("S", 750, 578) + t("T", 640, 316);
  const [fx, fy] = p(756, 693);
  return s + fig("3.21", fx, fy, 34);
});

await draw(1150, 844, 230, { fs: 33, sw: 3 }, () => {
  const p = big(44, 1.54), t = (s, x, y) => T(s, p(x, y));
  const A = p(130, 86), B = p(597, 86), C = p(130, 270), P = p(749, 86), Q = p(1216, 86), R = p(1216, 270);
  let s = poly([A, B, C]) + poly([P, Q, R]) + right(A, B, C, 23) + right(Q, P, R, 23) + ticks(A, B) + ticks(P, Q) + ticks(C, B, 2) + ticks(P, R, 2);
  s += t("A", 104, 77) + t("B", 627, 91) + t("C", 128, 312) + t("P", 721, 80) + t("Q", 1242, 76) + t("R", 1240, 302);
  const [fx, fy] = p(648, 326);
  return s + fig("3.22", fx, fy, 32);
});

await draw(1151, 844, 348, { fs: 38, sw: 3.4 }, () => {
  const p = big(44, 1.54), t = (s, x, y) => T(s, p(x, y));
  const L = p(171, 39), M = p(371, 336), N = p(961, 336), P = p(1161, 39);
  let s = poly([L, M, N]) + poly([P, N, M]) + ticks(L, M) + ticks(P, N) + ticks(L, N, 2) + ticks(P, M, 2);
  s += t("L", 135, 66) + t("P", 1194, 68) + t("M", 394, 395) + t("N", 940, 397);
  const [fx, fy] = p(648, 520);
  return s + fig("3.23", fx, fy, 34);
});
