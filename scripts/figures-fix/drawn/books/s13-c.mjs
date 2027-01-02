import { line, text, circ, poly, dot, angle, right, ticks, meet, foot, cut, tangents, mid, on } from "./kit.mjs";
import { pic } from "./s13-lib.mjs";
// everything in sheet pixels; fs = letter size there
const g = (i, w, h, s, fs, body, top = 0) => pic(i, w, h, s, fs / s, 7 / s, () => {
  const T = (t, x, y) => text(t, x, y);
  const C = (c, r) => circ(c[0], c[1], r);
  const L = (a, b, o) => line(a[0], a[1], b[0], b[1], o);
  const D = (p, r = 14) => dot(p[0], p[1], { r });
  const F = (t, x, y) => text("Fig. " + t, x, y, { s: fs * 0.7 });
  return body({ T, C, L, D, F });
}, top);
const pr = (c, r, p) => { const d = Math.hypot(p[0] - c[0], p[1] - c[1]); return [c[0] + ((p[0] - c[0]) * r) / d, c[1] + ((p[1] - c[1]) * r) / d]; };
const A = (v, a, b, r) => angle(v, a, b, r);
const R = (v, a, b) => right(v, a, b, 44);
const arrow = (a, b) => line(a[0], a[1], b[0], b[1], { arrow: "end", h: 42 });
const both = (a, b) => line(a[0], a[1], b[0], b[1], { arrow: "both", h: 42 });
const L0 = (a, b) => line(a[0], a[1], b[0], b[1]);

await g(671, 369, 574, 2.283, 100, ({ T, C, D, F }) => {
  const O = [462, 586], r = 418, l = [462, 168], m = [222, 928], n = [702, 928];
  const M = pr(O, r, m), N = [2 * O[0] - M[0], M[1]];
  return C(O, r) + poly([l, M, N]) + A(l, M, N, 120) + T("35°", 458, 430) + ticks(l, M, 2) + ticks(l, N, 2) + D(O, 14) +
    T("L", 462, 95) + T("M", 162, 978) + T("N", 760, 978) + F("3.51", 482, 1217);
});
await g(672, 465, 547, 2.378, 100, ({ T, C, F }) => {
  const O = [602, 569], r = 477, [P, S, Rr, Q] = [[163, 390], [1009, 322], [145, 699], [988, 850]].map((p) => pr(O, r, p));
  const t = meet(P, Q, Rr, S);
  return C(O, r) + L0(P, S) + L0(P, Q) + L0(Rr, S) + A(S, P, Rr, 155) + A(t, S, Q, 112) +
    T("P", 85, 385) + T("S", 1065, 298) + T("R", 82, 708) + T("Q", 1052, 872) + T("T", 475, 640) + T("24°", 695, 397) + T("58°", 662, 575) + F("3.52", 570, 1212);
});
await g(673, 537, 567, 2.31, 100, ({ T, C, D }) => {
  const O = [697, 566], r = 359, y = O[1] + r;
  return C(O, r) + both([98, y], [1285, y]) + D(O) + D([697, y]) + D([1083, y]) + T("C", 783, 562) + T("A", 697, 1017) + T("B", 1083, 1017);
});
await g(674, 739, 554, 1.76, 80, ({ T, C, L, D }) => {
  const O = [415, 431], r = 299, P = [1215, 431];
  const [a, b] = tangents(P, O[0], O[1], r), [m, n] = a[1] < b[1] ? [a, b] : [b, a];
  const ext = (p) => mid(P, p, 1.015);
  return C(O, r) + L(O, P) + L(P, ext(m)) + L(P, ext(n)) + D(O, 11) + T("O", 345, 428) + T("R", 1265, 437) + T("M", 515, 82) + T("N", 518, 788);
});
await g(675, 822, 430, 1.58, 66, ({ T, C, L, D, F }) => {
  const P = [236, 273], r1 = 192, u = Math.atan2(350 - 273, 694 - 236), r2 = 270, Q = [P[0] + (r1 + r2) * Math.cos(u), P[1] + (r1 + r2) * Math.sin(u)];
  const Rr = mid(P, Q, r1 / (r1 + r2)), a = pr(P, r1, [152, 101]);
  const B = [Rr[0] + (Rr[0] - a[0]) * r2 / r1, Rr[1] + (Rr[1] - a[1]) * r2 / r1];
  return C(P, r1) + C(Q, r2) + L(a, B) + L(a, P) + L(P, Q) + L(Q, B) + D(P, 10) + D(Q, 10) +
    T("A", 110, 72) + T("B", 838, 637) + T("P", 194, 308) + T("R", 478, 273) + T("Q", 726, 320) + F("3.27", 1180, 358);
});
const tang = (A0, ra, B0, rb, down) => { const dx = B0[0] - A0[0], dy = B0[1] - A0[1], d = Math.hypot(dx, dy), c = (ra - rb) / d, s = Math.sqrt(1 - c * c); const nn = [1, -1].map((k) => [(dx * c - k * dy * s) / d, (dy * c + k * dx * s) / d]); const v = nn.sort((p, q) => (down ? q[1] - p[1] : p[1] - q[1]))[0]; return [[A0[0] + ra * v[0], A0[1] + ra * v[1]], [B0[0] + rb * v[0], B0[1] + rb * v[1]]]; };
await g(676, 728, 448, 1.79, 78, ({ T, C, L, D, F }) => {
  const a = [364, 470], ra = 235, rb = 329, u = Math.atan2(5, 565), b = [a[0] + (ra + rb) * Math.cos(u), a[1] + (ra + rb) * Math.sin(u)];
  const [c, d] = tang(a, ra, b, rb, false), k = (x) => c[1] + ((d[1] - c[1]) * (x - c[0])) / (d[0] - c[0]);
  return C(a, ra) + C(b, rb) + both([117, k(117)], [1256, k(1256)]) + D(a, 10) + D(b, 10) + D(d, 10) +
    T("A", 360, 522) + T("B", 930, 545) + T("C", 334, 185) + T("D", 880, 88) + T("E", 648, 520) + T("*l*", 1278, 100) + F("3.28", 475, 777);
});
await g(677, 628, 399, 2.08, 86, ({ T, C, L, D, F }) => {
  const O = [446, 377], r = 353, [d, e, f, gg] = [[126, 229], [328, 708], [720, 597], [775, 249]].map((p) => pr(O, r, p));
  return C(O, r) + L(O, d) + L(O, e) + L(O, f) + D(O) + D(gg) + T("C", 482, 328) + T("D", 80, 208) + T("G", 836, 235) + T("F", 768, 636) + T("E", 288, 762) + F("3.37", 1130, 684);
});
await g(678, 432, 459, 2.84, 120, ({ T, C, D, F }) => {
  const O = [660, 487], r = 512, [q, rr, s] = [90, 210, 330].map((a) => on(O[0], O[1], r, a));
  return C(O, r) + poly([q, rr, s]) + D(O, 18) + T("Q", 660, -95) + T("R", 136, 790) + T("S", 1182, 790) + F("3.38", 660, 1158);
}, 180);
await g(679, 525, 627, 2.08, 86, ({ T, C, F }) => {
  const O = [614, 653], r = 400, a = pr(O, r, [217, 652]), d = [2 * O[0] - a[0], a[1]], b = pr(O, r, [898, 933]), c = [2 * O[0] - b[0], b[1]];
  return C(O, r) + L0(a, b) + L0(c, d) + T("A", 162, 640) + T("D", 1063, 650) + T("C", 276, 970) + T("B", 937, 970) + F("3.39", 616, 1198);
});
await g(680, 399, 515, 2.52, 105, ({ T, C, D, F }) => {
  const O = [548, 589], r = 440, a = on(O[0], O[1], r, -111), b = on(O[0], O[1], r, -51), c = pr(O, r, [410, 173]);
  return C(O, r) + poly([c, a, b]) + L0(O, a) + L0(O, b) + D(O, 16) + T("C", 385, 103) + T("O", 535, 505) + T("A", 340, 1040) + T("B", 900, 960) + F("3.56", 545, 1203);
});
await g(681, 515, 574, 2.266, 95, ({ T, C, F }) => {
  const O = [627, 607], r = 352, p = pr(O, r, [587, 259]), rr = [p[0], 2 * O[1] - p[1]], q = [O[0] + r, O[1]], s = pr(O, r, [289, 517]);
  return C(O, r) + poly([p, q, rr, s]) + L0(p, rr) + T("P", 581, 187) + T("S", 228, 512) + T("Q", 1048, 610) + T("R", 578, 1030) + F("3.57", 648, 1215);
});
await g(682, 418, 543, 2.4, 100, ({ T, C, D, F }) => {
  const O = [553, 654], r = 408;
  return C(O, r) + L0([O[0] - r, O[1]], [O[0] + r, O[1]]) + D(O, 13) + D([794, 83], 13) + T("T", 874, 100) + T("R", 86, 672) + T("S", 1013, 672) + T("O", 549, 752) + F("3.58", 545, 1210);
});
await g(683, 614, 521, 2.13, 90, ({ T, C, F }) => {
  const W = [409, 143], X = [137, 876], Y = [1240, 876], z = foot(Y, W, X), t = foot(X, W, Y), p = meet(Y, z, X, t);
  return poly([W, X, Y]) + L0(Y, z) + L0(X, t) + R(z, X, Y) + R(t, X, Y) +
    T("W", 409, 90) + T("X", 82, 898) + T("Y", 1310, 898) + T("Z", 204, 497) + T("T", 654, 300) + T("P", 428, 642) + F("3.59", 632, 1030);
});
await g(684, 475, 480, 2.709, 115, ({ T, C, D, F }) => {
  const O = [760, 636 - 409 + 408], c = [761, 636], r = 408;
  const Mm = [194, 713], n = pr(c, r, [822, 231]), s = pr(c, r, [1132, 802]);
  const e1 = cut(Mm, n, c[0], c[1], r)[0], f = cut(Mm, s, c[0], c[1], r)[0];
  return C(c, r) + arrow(Mm, mid(Mm, n, 1.43)) + arrow(Mm, mid(Mm, s, 1.213)) + D(Mm, 15) + T("M", 103, 708) + T("N", 806, 160) + T("E", 297, 542) + T("F", 318, 797) + T("S", 1160, 872) + F("3.60", 690, 1200);
});
await g(685, 410, 490, 2.65, 115, ({ T, C, F }) => {
  const O = [576, 596], r = 465, [a, e, c, d] = [[378, 175], [860, 227], [1016, 747], [182, 842]].map((p) => pr(O, r, p));
  return C(O, r) + L0(a, c) + L0(d, e) + T("A", 340, 108) + T("E", 922, 165) + T("B", 655, 497) + T("C", 1088, 792) + T("D", 121, 882) + F("3.61", 630, 1200);
});
await g(686, 894, 460, 1.454, 66, ({ T, C, L, D, F }) => {
  const O = [407, 387], r = 216, P = [813, 435];
  const q = tangents(P, O[0], O[1], r).sort((x, y) => y[1] - x[1])[0], s = pr(O, r, [288, 207]);
  return C(O, r) + L(P, s) + arrow(P, mid(P, q, (813 - 280) / (813 - q[0]))) + D(P, 11) + D(q, 11) +
    T("S", 260, 176) + T("R", 655, 322) + T("P", 858, 442) + T("Q", 536, 628) + F("3.77", 1195, 415);
});
await g(687, 768, 473, 1.69, 70, ({ T, C, D, F }) => {
  const O = [465, 424], r = 350, [m, n, rr, s] = [[273, 133], [808, 363], [123, 497], [737, 207]].map((p) => pr(O, r, p));
  const d = meet(m, n, rr, s);
  return C(O, r) + L0(m, n) + L0(rr, s) + D(d, 13) + T("M", 215, 90) + T("S", 770, 172) + T("N", 846, 367) + T("R", 72, 515) + T("D", 594, 336) + F("3.78", 1170, 408);
});
await g(688, 833, 423, 1.564, 70, ({ T, C, L, D, F }) => {
  const O = [348, 379], r = 266, a = [823, 380];
  const b = tangents(a, O[0], O[1], r).sort((x, y) => x[1] - y[1])[0], d = pr(O, r, [170, 577]), c = cut(a, d, O[0], O[1], r)[0], e = foot(O, d, a);
  return C(O, r) + arrow(a, mid(a, b, (380 - 30) / (380 - b[1]))) + L(a, d) + L(O, e) + right(e, O, a, 36) + D(O, 11) +
    T("O", 348, 325) + T("B", 545, 118) + T("A", 858, 372) + T("C", 636, 478) + T("D", 134, 597) + T("E", 397, 546) + F("3.79", 1185, 362);
});
await g(689, 842, 411, 1.545, 66, ({ T, C, L, D, F }) => {
  const O = [345, 357], r = 263, P = [853, 297], t = pr(O, r, [267, 106]), rr = pr(O, r, [170, 551]), s = cut(P, t, O[0], O[1], r)[0], q = cut(P, rr, O[0], O[1], r)[0];
  return C(O, r) + L(P, t) + L(P, rr) + D(O, 11) + D(P, 11) + T("T", 250, 70) + T("S", 572, 163) + T("P", 900, 290) + T("Q", 642, 434) + T("R", 142, 585) + F("3.80", 1185, 328);
});
await g(690, 706, 344, 1.851, 78, ({ T, C, L, D, F }) => {
  const O = [385.5, 396], r = 260.5, E = [125, 396], Fp = [646, 396], G = [385.5, 135.5], Dp = [646, -125];
  return C(O, r) + L(E, Fp) + L(E, Dp) + L(Fp, Dp) + D(O, 11) +
    T("E", 72, 405) + T("F", 694, 402) + T("G", 356, 82) + T("H", 384, 466) + T("D", 694, -122) + F("3.81", 1155, 272);
}, 200);
await g(691, 596, 588, 2.18, 90, ({ T, C, L, D, F }) => {
  const O = [695, 521], r = 434, y = O[1] + r, a = pr(O, r, [302, 702]), b = [2 * O[0] - a[0], 2 * O[1] - a[1]], P = [a[0], y], Q = [b[0], y];
  return C(O, r) + both([45, y], [1345, y]) + L(a, b) + L(a, P) + L(b, Q) + R(P, a, Q) + R(Q, b, P) + D(O) + D([O[0], y]) +
    T("A", 235, 690) + T("B", 1142, 325) + T("C", 684, 447) + T("P", 307, 1017) + T("T", 700, 1032) + T("Q", 1090, 1017) + F("3.90", 695, 1205);
});
await g(692, 615, 717, 1.813, 80, ({ T, C, D, F }) => {
  const O = [689, 512], r = 396, [a, t, s, q] = [[298, 443], [587, 131], [993, 764], [522, 872]].map((p) => pr(O, r, p));
  const ux = -(q[1] - O[1]) / r, uy = (q[0] - O[0]) / r, k = uy < 0 ? -1 : 1, along = (x) => [x, q[1] + (x - q[0]) * (uy / ux)];
  return C(O, r) + poly([t, a, q, s]) + L0(t, q) + L0(a, s) + both(along(47), along(1157)) + D(O, 12) +
    T("T", 587, 78) + T("A", 245, 427) + T("S", 1026, 800) + T("Q", 511, 937) + T("P", 172, 776) + T("R", 973, 1138) + F("3.91", 598, 1238);
});
await g(693, 546, 608, 2.135, 90, ({ T, C, D, F }) => {
  const O = [626, 608], r = 510, [p, rr, q] = [[273, 242], [857, 152], [199, 884]].map((x) => pr(O, r, x));
  const deg = (v) => (Math.atan2(O[1] - v[1], v[0] - O[0]) * 180) / Math.PI;
  const arcPQ = (deg(q) - deg(p) + 360) % 360, s = on(O[0], O[1], r, deg(rr) - arcPQ);
  return C(O, r) + poly([q, p, O, rr, s], { open: true }) + D(O, 18) + T("P", 258, 205) + T("R", 888, 92) + T("S", 1170, 758) + T("Q", 153, 945) + T("O", 681, 682) + F("3.92", 650, 1222);
});
await g(694, 525, 630, 2.07, 90, ({ T, C, D, F }) => {
  const O = [574, 586], r = 463, [w, x, y, z] = [[428, 148], [1037, 625], [202, 312], [918, 275]].map((p) => pr(O, r, p));
  return C(O, r) + L0(w, x) + L0(y, z) + D(O, 13) + T("W", 406, 88) + T("Y", 153, 296) + T("Z", 985, 255) + T("X", 1092, 636) + T("T", 587, 410) + F("3.93", 610, 1228);
});
await g(695, 592, 510, 2.19, 90, ({ T, C, D, F }) => {
  const O = [562, 484], r = 374, a = [1262, 563], c = pr(O, r, [354, 173]), [d, e] = cut(a, [400, 563], O[0], O[1], r), b = cut(a, c, O[0], O[1], r)[0];
  return C(O, r) + arrow(a, [45, 563]) + arrow(a, mid(a, c, (1262 - 207) / (1262 - c[0]))) + D(c) + D(b) + D(d) + D(e) +
    T("C", 340, 93) + T("B", 988, 367) + T("A", 1305, 567) + T("E", 157, 634) + T("D", 985, 647) + F("3.94", 690, 1045);
});
await g(696, 476, 562, 2.317, 100, ({ T, C, D, F }) => {
  const O = [599, 527], r = 459, e = pr(O, r, [326, 158]), f = [2 * O[0] - e[0], e[1]], gg = pr(O, r, [150, 621]), h = [2 * O[0] - gg[0], gg[1]];
  return C(O, r) + poly([e, f, h, gg]) + line(gg[0], gg[1], f[0], f[1], { dash: "40 28" }) + D(O, 17) + T("E", 293, 96) + T("F", 917, 103) + T("G", 88, 652) + T("H", 1104, 655) + F("3.95", 592, 1215);
});
await g(697, 634, 636, 2.05, 90, ({ T, C, D, F }) => {
  const O = [528, 465], r = 386, o = [1250, 546], p = tangents(o, O[0], O[1], r).sort((x, y) => y[1] - x[1])[0], rr = pr(O, r, [224, 228]), q = cut(o, rr, O[0], O[1], r)[0];
  return C(O, r) + arrow(o, mid(o, rr, (1250 - 48) / (1250 - rr[0]))) + arrow(o, mid(o, p, (1250 - 125) / (1250 - p[0]))) + D(rr) + D(q) + D(p) +
    T("R", 196, 154) + T("Q", 968, 398) + T("O", 1300, 546) + T("P", 740, 884) + F("3.96", 695, 1230);
});
await g(698, 471, 581, 2.237, 98, ({ T, C, D, F }) => {
  const Dd = [586, 596], r = 446, Cc = [363, 596], e = [140, 596], b = pr(Dd, r, [650, 155]), a = mid(e, b);
  return C(Dd, r) + C(Cc, 223) + L0(e, b) + D(e) + D(Cc) + D(Dd) + T("B", 678, 93) + T("A", 366, 310) + T("E", 80, 606) + T("D", 653, 595) + T("C", 366, 687) + F("3.97", 576, 1217);
});
await g(699, 482, 592, 2.2, 95, ({ T, C, D, F }) => {
  const O = [580, 523], r = 437, a = [O[0] - r, O[1]], b = [O[0] + r, O[1]], c = pr(O, r, [260, 229]), d = [O[0], O[1] + r];
  return C(O, r) + poly([a, c, b]) + L0(c, d) + line(O[0], O[1], d[0], d[1], { dash: "34 26", cap: "butt" }) + D(O) + T("C", 214, 168) + T("A", 84, 515) + T("B", 1066, 512) + T("O", 542, 465) + T("D", 592, 1031) + F("3.98", 570, 1218);
});
await g(700, 504, 628, 2.07, 90, ({ T, C, L, D, F }) => {
  const O = [565, 544], r = 520, m = pr(O, r, [162, 218]), n = pr(O, r, [673, 1051]), l = [m[0] + ((n[0] - m[0]) * (O[1] - m[1])) / (n[1] - m[1]), O[1]];
  return C(O, r) + L(m, n) + L(l, O) + D(O, 17) + D(l, 17) + T("M", 104, 165) + T("L", 289, 570) + T("O", 657, 540) + T("N", 730, 1103) + F("3.99", 563, 1222);
});
await g(701, 617, 557, 2.09, 90, ({ T, C, D, F }) => {
  const a = [390, 508], ra = 302, b = [888, 481], rb = 399, [p, q] = tang(a, ra, b, rb, true);
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy), x = (ra * ra - rb * rb + d * d) / (2 * d), h = Math.sqrt(ra * ra - x * x), m = [a[0] + (x * dx) / d, a[1] + (x * dy) / d];
  const both_ = [[m[0] - (h * dy) / d, m[1] + (h * dx) / d], [m[0] + (h * dy) / d, m[1] - (h * dx) / d]].sort((u, v) => u[1] - v[1]), [s, rr] = both_;
  const k = (X) => [X, p[1] + ((q[1] - p[1]) * (X - p[0])) / (q[0] - p[0])];
  return C(a, ra) + C(b, rb) + both(k(80), k(1318)) + poly([s, p, rr, q]) + D(rr, 13) + T("S", 550, 188) + T("R", 680, 718) + T("P", 328, 868) + T("Q", 820, 950) + F("3.100", 697, 1100);
});
await g(702, 705, 535, 1.851, 78, ({ T, C, F }) => {
  const a = [439, 469], ra = 277, b = [897, 444], rb = 366;
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy), x = (ra * ra - rb * rb + d * d) / (2 * d), h = Math.sqrt(ra * ra - x * x), c = [a[0] + (x * dx) / d, a[1] + (x * dy) / d];
  const [M, N] = [[c[0] - (h * dy) / d, c[1] + (h * dx) / d], [c[0] + (h * dy) / d, c[1] - (h * dx) / d]].sort((u, v) => u[1] - v[1]);
  const other = (X, dir, O) => { const l = Math.hypot(...dir), u = [dir[0] / l, dir[1] / l], t = -2 * (u[0] * (X[0] - O[0]) + u[1] * (X[1] - O[1])); return [X[0] + t * u[0], X[1] + t * u[1]]; };
  const rr = pr(a, ra, [228, 290]), s = other(M, [M[0] - rr[0], M[1] - rr[1]], b), p = pr(a, ra, [206, 620]), q = other(N, [N[0] - p[0], N[1] - p[1]], b);
  const at = (u, v, X) => [X, u[1] + ((v[1] - u[1]) * (X - u[0])) / (v[0] - u[0])];
  return C(a, ra) + C(b, rb) + both(at(rr, s, 62), at(rr, s, 1345)) + both(at(p, q, 45), at(p, q, 1262)) + L0(rr, p) + L0(s, q) +
    T("R", 182, 240) + T("M", 582, 165) + T("S", 1144, 108) + T("P", 182, 672) + T("N", 617, 757) + T("Q", 1108, 815) + F("3.101", 692, 925);
});
await g(703, 722, 789, 1.647, 72, ({ T, C, F }) => {
  const a = [435.5, 365], ra = 206.5, b = [848.5, 366], rb = 299.5;
  const dx = b[0] - a[0], d = dx, x = (ra * ra - rb * rb + d * d) / (2 * d), h = Math.sqrt(ra * ra - x * x);
  const Ap = [a[0] + x, a[1] - h], E = [a[0] + x, a[1] + h];
  const B = pr(a, ra, [236, 425]), u = [(E[0] - B[0]) / Math.hypot(E[0] - B[0], E[1] - B[1]), (E[1] - B[1]) / Math.hypot(E[0] - B[0], E[1] - B[1])];
  const t = -2 * (u[0] * (E[0] - b[0]) + u[1] * (E[1] - b[1])), Dp = [E[0] + t * u[0], E[1] + t * u[1]];
  const tanAt = (p, o) => [p[0] - (p[1] - o[1]), p[1] + (p[0] - o[0])];
  const Cp = meet(B, tanAt(B, a), Dp, tanAt(Dp, b));
  const onB = (q) => foot(q, B, tanAt(B, a)), onD = (q) => foot(q, Dp, tanAt(Dp, b)), onL = (q) => foot(q, B, Dp);
  return C(a, ra) + C(b, rb) + both(onL([45, 382]), onL([1220, 650])) + both(onB([148, 148]), onB([453, 1135])) + both(onD([352, 1110]), onD([1232, 455])) +
    T("A", 586, 153) + T("B", 196, 462) + T("E", 570, 590) + T("D", 1058, 655) + T("C", 486, 1062) + F("3.102", 634, 1245);
});
