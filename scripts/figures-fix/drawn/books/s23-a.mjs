import * as K from "./kit.mjs";
import { go } from "./s23-h.mjs";
const { line, poly, text, right, angle, ticks, meet, foot, mid, circ } = K;
const L = (a, b, o) => line(...a, ...b, o);
const T = (s, x, y, o) => text(s, x, y, o);
const cap = (s, x, y, z) => text(s, x, y, { s: z });
const plus = (x, y, r, d = 0) => { const p = (a) => K.on(x, y, r, a + d); return L(p(0), p(180)) + L(p(90), p(270)); };

await go(1152, 1344, { fs: 74, sw: 4.2 }, () => {
  const A = [209, 447], B = [451, 137], C = [693, 447], D = [451, 756];
  return poly([A, B, C, D]) + L(B, D) + ticks(A, B, 2) + ticks(C, B, 2) + ticks(A, D) + ticks(C, D)
    + T("A", 148, 440) + T("B", 450, 56) + T("C", 770, 372) + T("D", 460, 826) + cap("Fig. 3.24", 970, 805, 54);
});
await go(1153, 1344, { fs: 52, sw: 4.6 }, () => {
  const P = [159, 468], Q = [523, 105], R = [887, 468], S = [379, 249], Tt = [667, 249];
  return poly([P, Q, R], { open: true }) + L(P, Tt) + L(R, S) + T("P", 120, 470) + T("Q", 524, 68) + T("R", 913, 476)
    + T("S", 350, 228) + T("T", 690, 230) + cap("Fig. 3.25", 1142, 326, 44);
});
await go(1154, 1344, { fs: 70, sw: 4.6 }, () => {
  const A = [487, 108], B = [180, 371], C = [794, 371], D = [487, 862];
  return poly([A, B, D, C]) + L(B, C) + ticks(B, A, 2) + ticks(A, C, 2) + ticks(B, D) + ticks(C, D)
    + angle(B, A, C, 44) + angle(B, C, D, 52) + angle(C, A, B, 44) + angle(C, B, D, 52)
    + T("A", 486, 74) + T("B", 138, 378) + T("C", 838, 384) + T("D", 486, 903)
    + T("*x*", 268, 332, { s: 72 }) + T("60°", 278, 411, { s: 62 }) + T("50°", 666, 344, { s: 62 }) + T("*y*", 710, 405, { s: 72 }) + cap("Fig. 3.37", 1000, 640, 54);
});
await go(1155, 1344, { fs: 68, sw: 5 }, () => {
  const P = [556, 117], Q = [233, 602], R = [1258, 602], Tt = mid(Q, R), M = mid(P, Q), N = mid(P, R);
  return poly([P, Q, R]) + L(P, Tt) + L(Q, N) + L(R, M) + T("P", 550, 84) + T("Q", 192, 600) + T("R", 1300, 624)
    + T("G", 704, 385) + T("T", Tt[0] + 10, 660) + cap("Fig. 3.38", 620, 765, 52);
});
await go(1156, 1344, { fs: 88, sw: 7 }, () => {
  const Y = [157, 763], Z = [703, 763], u = [Math.cos(Math.PI * 40 / 180), -Math.sin(Math.PI * 40 / 180)];
  const A = [703, 763 - 546 * Math.tan(Math.PI * 20 / 180)], X = foot(A, Y, [Y[0] + u[0], Y[1] + u[1]]);
  const E1 = [Y[0] + 990 * u[0], Y[1] + 990 * u[1]], E2 = [Y[0] + 1125 * Math.cos(Math.PI / 9), Y[1] - 1125 * Math.sin(Math.PI / 9)];
  const h = { arrow: "end", h: 60 };
  return L(Y, E1, h) + L(Y, E2, h) + L(Y, [1152, 763], h) + L(X, A) + L(A, Z) + right(X, Y, A, 36) + right(Z, Y, A, 36)
    + circ(298, 684, 15) + circ(316, 736, 15)
    + T("X", X[0] - 45, X[1] - 58) + T("A", 752, 606) + T("Y", 172, 822) + T("Z", 712, 841) + cap("Fig. 3.48", 560, 1032, 76);
});
await go(1157, 1344, { fs: 82, sw: 6 }, () => {
  const S = [290, 408], P = [823, 408], t = Math.PI * 28 / 180;
  const Tp = foot(P, S, [S[0] + Math.cos(t), S[1] - Math.sin(t)]), R = [Tp[0], 2 * S[1] - Tp[1]], h = { arrow: "end", h: 56 };
  return L(S, [1010, 408 - 720 * Math.tan(t)], h) + L(S, [1050, 408 + 760 * Math.tan(t)], h) + L(S, [1195, 408], { ...h, dash: "36 24", cap: "butt" })
    + L(Tp, P, { w: 4.5 }) + L(R, P, { w: 4.5 }) + right(Tp, S, P, 38) + right(R, S, P, 38)
    + T("S", 228, 408) + T("T", 680, 142) + T("R", 675, 684) + T("P", 857, 458) + cap("Fig. 3.49", 690, 930, 70);
});
await go(1158, 1344, { fs: 72, sw: 5 }, () => {
  const P = [449, 124], Q = [213, 479], R = [685, 479], S = [1155, 479];
  return poly([P, Q, S]) + L(P, R) + ticks(P, Q, 2) + ticks(P, R, 2) + T("P", 456, 77) + T("Q", 215, 538) + T("R", 683, 522) + T("S", 1148, 530) + cap("Fig. 3.50", 555, 650, 62);
});
await go(1159, 1344, { fs: 68, sw: 5 }, () => {
  const A = [451, 98], B = [192, 726], C = [1143, 726], D = [451, 726], E = foot(B, A, C), d = { dash: "26 20", cap: "butt" };
  return poly([A, B, C]) + L(A, D, d) + L(B, E, d) + right(D, A, B, 50) + right(E, B, A, 32)
    + T("A", 451, 64) + T("B", 142, 744) + T("C", 1167, 750) + T("D", 460, 776) + T("E", 655, 216) + cap("Fig. 3.51", 500, 862, 60);
});
await go(1160, 1344, { fs: 82, sw: 6 }, () => {
  const P = [752, 193], Q = [142, 730], R = [1177, 730];
  const len = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), a = len(Q, R), b = len(P, R), c = len(P, Q);
  const S = [0, 1].map((j) => (a * P[j] + b * Q[j] + c * R[j]) / (a + b + c)), d = { dash: "36 24", cap: "butt" };
  return poly([P, Q, R]) + L(Q, S, d) + L(R, S, d) + circ(266, 656, 14) + circ(284, 707, 14)
    + plus(1079, 653, 17, -20) + plus(1049, 707, 17, -20)
    + T("P", 752, 108) + T("S", 716, 460) + T("Q", 165, 798) + T("R", 1127, 788);
});
await go(1161, 1344, { fs: 82, sw: 6 }, () => {
  const A = [686, 143], B = [187, 819], C = [1184, 819], D = [464, 819], E = [908, 819], d = { dash: "40 26", cap: "butt" };
  const tk = (p, q) => ticks(mid(p, q, 0.5), mid(p, q, 0.62), 2);
  return poly([A, B, C]) + L(A, D, d) + L(A, E, d) + tk(A, D) + tk(A, E) + ticks(B, D) + ticks(E, C)
    + T("A", 686, 77) + T("B", 165, 864) + T("C", 1194, 862) + T("D", 468, 880) + T("E", 905, 880) + cap("Fig. 3.59", 636, 992, 66);
});
await go(1162, 1344, { fs: 82, sw: 5.5 }, () => {
  const P = [414, 112], Q = [138, 523], S = [688, 523], R = [1236, 523];
  return poly([P, Q, R]) + L(P, S) + T("P", 420, 62) + T("Q", 134, 578) + T("S", 688, 576) + T("R", 1226, 576) + cap("Fig. 3.60", 654, 690, 66);
});
await go(1163, 1344, { fs: 82, sw: 6 }, () => {
  const A = [387, 127], B = [148, 549], C = [1258, 549], D = [634, 549];
  return poly([A, B, C]) + L(A, D) + circ(382, 178, 12) + circ(443, 175, 12)
    + T("A", 350, 86) + T("B", 104, 600) + T("C", 1284, 598) + T("D", 632, 608) + cap("Fig. 3.61", 750, 792, 68);
});
await go(1164, 1105, { fs: 64, sw: 5 }, () => {
  const P = [608, 526], Q = [138, 1015], R = [912, 1015];
  const u = (p) => { const d = Math.hypot(p[0] - P[0], p[1] - P[1]); return [(p[0] - P[0]) / d, (p[1] - P[1]) / d]; };
  const [a, b] = [u(Q), u(R)], v = [a[0] + b[0], a[1] + b[1]];
  const Tp = meet(P, [P[0] + v[0], P[1] + v[1]], Q, R), S = meet(Q, P, R, [R[0] + v[0], R[1] + v[1]]), d = { dash: "28 20", cap: "butt" };
  return poly([Q, P, R]) + L(P, S) + L(P, Tp, d) + L(R, S, d) + plus(576, 594, 13, -20) + plus(625, 604, 13, -20)
    + T("P", 570, 494) + T("Q", 103, 1064) + T("R", 912, 1070) + T("T", 555, 1076) + T("S", 1055, 84) + cap("Fig. 3.62", 495, 1232, 66);
});
await go(1165, 1344, { fs: 78, sw: 8 }, () => {
  const A = [137, 1052], B = [1270, 1052], C = [398, 122], D = foot(A, C, B), E = meet(A, [878, 630], C, B);
  return poly([A, C, B]) + L(A, E, { w: 7 }) + L(A, D, { w: 7, dash: "34 24", cap: "butt" }) + right(D, A, C, 56, { w: 7 })
    + T("C", 392, 78) + T("A", 101, 1112) + T("B", 1296, 1100) + T("D", D[0] + 52, D[1] - 34) + T("E", 915, 605) + cap("Fig. 3.63", 622, 1192, 68);
});
