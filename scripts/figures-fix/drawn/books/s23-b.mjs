import * as K from "./kit.mjs";
import { go } from "./s23-h.mjs";
const { line, poly, text, right, angle } = K;
const L = (a, b, o) => line(...a, ...b, o);
const T = text, cap = (s, x, y, z) => text(s, x, y, { s: z });

await go(1166, 1154, { fs: 100, sw: 9 }, () => {
  const P = [202, 162], R = [993, 162], Q = [993, 590];
  return poly([P, R, Q]) + right(R, P, Q, 68, { w: 8 }) + T("P", 133, 170) + T("R", 1060, 122) + T("Q", 1045, 622) + cap("Fig. 8.12", 608, 732, 82);
});
await go(1167, 779, { fs: 90, sw: 8 }, () => {
  const Y = [216, 188], X = [645, 188], Z = [216, 982];
  return poly([Y, X, Z]) + right(Y, X, Z, 68) + T("Y", 142, 242) + T("X", 688, 252) + T("Z", 148, 998)
    + T("b", 400, 122) + T("a", 134, 604) + T("c", 520, 604) + cap("Fig. 8.13", 413, 1148, 82);
});
await go(1168, 1157, { fs: 96, sw: 8 }, () => {
  const L_ = [204, 145], M = [204, 813], N = [996, 813];
  return poly([L_, M, N]) + right(M, L_, N, 68) + angle(L_, M, N, 120) + angle(N, M, L_, 132)
    + T("L", 148, 125) + T("M", 152, 805) + T("N", 1062, 817) + T("50°", 288, 334, { s: 78 }) + T("40°", 774, 754, { s: 78 }) + cap("Fig. 8.14", 642, 950, 82);
});
await go(1169, 1344, { fs: 78, sw: 6 }, () => {
  const R = [134, 603], Q = [822, 603], S = [1296, 603], P = [822, 158];
  return poly([R, P, S]) + L(P, Q) + right(Q, R, P, 52) + right(Q, S, P, 52) + angle(R, P, Q, 136) + angle(P, Q, S, 100)
    + T("P", 826, 107) + T("R", 122, 676) + T("Q", 822, 676) + T("S", 1278, 676) + T("α", 306, 553, { s: 80 }) + T("θ", 874, 298, { s: 80 }) + cap("Fig. 8.15", 742, 818, 72);
});
await go(1170, 1344, { fs: 100, sw: 10 }, () => {
  const Tp = [165, 192], S = [165, 838], U = [1243, 838];
  return poly([Tp, S, U]) + right(S, Tp, U, 88, { w: 8 }) + T("T", 135, 122) + T("S", 142, 926) + T("U", 1248, 920);
});
await go(1171, 1344, { fs: 92, sw: 9 }, () => {
  const X = [170, 176], Y = [1208, 176], Z = [170, 658];
  return poly([X, Y, Z]) + right(X, Y, Z, 82) + T("X", 128, 112) + T("Y", 1258, 112) + T("Z", 142, 720) + T("8", 110, 432) + T("17", 718, 500);
});
await go(1172, 1344, { fs: 88, sw: 8 }, () => {
  const Lp = [152, 180], M = [152, 732], N = [1256, 732];
  return poly([Lp, M, N]) + right(M, Lp, N, 74) + T("L", 134, 105) + T("M", 136, 797) + T("N", 1266, 800);
});
