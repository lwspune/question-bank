import * as K from "./kit.mjs";
const { start, save, text, line, circ, dot, poly, right, foot, meet, tangents, on, g } = K;
const L = (arr) => arr.map(([s, x, y, o]) => text(s, x, y, o)).join("");
const seg = (a, b, o) => line(a[0], a[1], b[0], b[1], o);
const cap = (s, x, y) => text(s, x, y, { s: 24 });

// 704
{ start("b704", 755, 637, { fs: 42, sw: 3 });
  const A = [270, 53], B = [40, 494], C = [716, 494], D = foot(A, B, C), E = foot(B, A, C), F = foot(C, A, B), O = meet(A, D, B, E);
  await save(poly([A, B, C]) + seg(A, D) + seg(B, E) + seg(C, F) + right(D, A, C, 22) + right(E, B, A, 22) + right(F, C, B, 22) +
    L([["A", 270, 25], ["B", 16, 495], ["C", 740, 495], ["D", 272, 528], ["E", 397, 140], ["F", 154, 201], ["O", 309, 258]]) + cap("Fig. 3.103", 370, 598)); }

// 705
{ start("b705", 550, 522, { fs: 38, sw: 3 });
  const M = [152, 222], Kp = [473, 222], Lp = tangents(Kp, 152, 222, 142).find((p) => p[1] > 222);
  await save(circ(152, 222, 142) + seg(M, Kp) + seg(M, Lp) + seg(Lp, Kp) + dot(...M, { r: 7 }) +
    L([["M", 112, 224], ["K", 500, 222], ["L", 228, 375]]) + cap("Fig. 3.83", 255, 470)); }

// 706
{ start("b706", 415, 538, { fs: 36, sw: 3 });
  const A = [48, 199], O = [272, 199], T = tangents(A, 272, 199, 141), B = T.find((p) => p[1] < 199), C = T.find((p) => p[1] > 199);
  const end = (P, x) => [x, A[1] + ((P[1] - A[1]) * (x - A[0])) / (P[0] - A[0])];
  await save(circ(272, 199, 141) + seg(A, end(B, 289), { arrow: "end", h: 24 }) + seg(A, end(C, 289), { arrow: "end", h: 24 }) + seg(A, O) + dot(...O, { r: 7 }) +
    L([["A", 22, 201], ["B", 158, 66], ["C", 158, 328], ["O", 308, 201]]) + cap("Fig. 3.84", 245, 486)); }

// 707
{ start("b707", 499, 611, { fs: 38, sw: 3 });
  const A = [88, 61], B = [461, 61], C = [420, 435], D = [44, 435], T = [253, 248];
  await save(poly([A, B, C, D]) + circ(...T, 186.5) + dot(...T, { r: 7 }) +
    L([["A", 62, 40], ["B", 484, 40], ["C", 439, 465], ["D", 20, 462], ["E", 265, 32], ["F", 468, 270], ["G", 228, 468], ["H", 44, 236], ["T", 283, 266]]) + cap("Fig. 3.85", 252, 567)); }

// 708
{ start("b708", 495, 571, { fs: 38, sw: 3 });
  const M = [247, 248], N = [104, 186], R = 216.5, d = Math.hypot(N[0] - M[0], N[1] - M[1]), r = R - d;
  const a = (Math.atan2(M[1] - N[1], N[0] - M[0]) * 180) / Math.PI, b = a - (Math.asin(r / d) * 180) / Math.PI;
  const T = on(...M, R, a), S = on(...M, Math.sqrt(d * d - r * r), b), Rp = on(...M, R, b);
  await save(circ(...M, R) + circ(...N, r) + seg(M, Rp) + [M, S, T].map((p) => dot(...p, { r: 6 })).join("") + dot(...N, { r: 5 }) +
    L([["R", 73, 74], ["S", 166, 128], ["T", 23, 159], ["N", 105, 214], ["M", 282, 259]]) + cap("Fig. 3.86", 247, 508)); }

// 709
{ start("b709", 834, 600, { fs: 40, sw: 2.8 });
  const X = [186, 288], Z = [336.5, 288], Y = [563, 288], A = [186, 438.5], B = [563, 61.5];
  await save(circ(...X, 150.5) + circ(...Y, 226.5) + seg(X, Y, { dash: "13 9" }) + seg(X, A, { w: 3.6 }) + seg(Y, B, { w: 3.6 }) + seg(A, B) + [X, Y, Z].map((p) => dot(...p, { r: 8 })).join("") +
    L([["A", 175, 472], ["B", 567, 32], ["X", 152, 288], ["Y", 600, 288], ["Z", 362, 317]])); }

// 710
{ start("b710", 410, 524, { fs: 34, sw: 3 });
  const Y = [204.5, 204.5], R = 184.7, X = [185, 262.5], d = Math.hypot(X[0] - Y[0], X[1] - Y[1]), r = R - d;
  const Z = [Y[0] + ((X[0] - Y[0]) * R) / d, Y[1] + ((X[1] - Y[1]) * R) / d], B = on(...Y, R, (Math.atan2(Y[1] - 70, 78 - Y[0]) * 180) / Math.PI), A = K.mid(Z, B, r / R);
  await save(circ(...Y, R) + circ(...X, r) + seg(B, Z) + seg(B, Y) + seg(A, X) + dot(...X, { r: 7 }) + dot(...Y, { r: 7 }) +
    L([["B", 59, 58], ["A", 61, 170], ["Y", 238, 219], ["X", 220, 281], ["Z", 145, 414]]) + cap("Fig. 3.88", 205, 482)); }

// 711
{ start("b711", 595, 587, { fs: 38, sw: 3 });
  const O = [297.5, 226], r = 199.5, P = [297.5, 425.5], Q = [297.5, 325.75], h = Math.sqrt(r * r - 99.75 ** 2), R = [O[0] - h, Q[1]], S = [O[0] + h, Q[1]];
  await save(circ(...O, r) + seg(O, P) + seg(R, S) + line(3, 425.5, 590, 425.5, { arrow: "both", h: 20 }) + dot(...O, { r: 7 }) +
    L([["O", 298, 195], ["Q", 322, 295], ["R", 100, 331], ["S", 495, 331], ["P", 298, 457], ["*l*", 42, 456, { s: 46 }]]) + cap("Fig. 3.89", 297, 538)); }

// 712
{ start("b712", 515, 617, { fs: 38, sw: 3 });
  const T = [253.8, 231], r = 229.6, P = on(...T, r, 149.4), S = on(...T, r, 198.6), R = on(...T, r, 329.4), Q = on(...T, r, 18.6);
  await save(circ(...T, r) + poly([P, Q, R, S]) + dot(...T, { r: 6 }) +
    L([["P", 46, 92], ["Q", 496, 150], ["R", 470, 384], ["S", 14, 318], ["T", 289, 231]]) + cap("Fig. 3.36", 252, 572)); }

// 713
{ start("b713", 545, 700, { fs: 38, sw: 3 });
  const O = [232.5, 290], r = 225.3, Q = on(...O, r, 73.4), R = on(...O, r, 218.4), S = on(...O, r, 19.2);
  const u = [0.329, 0.944], P = meet(Q, R, S, [S[0] + u[0], S[1] + u[1]]);
  const Re = [R[0] + ((R[0] - Q[0]) * 101) / 430, R[1] + ((R[1] - Q[1]) * 101) / 430], Se = [S[0] + u[0] * 275, S[1] + u[1] * 275];
  await save(g(circ(...O, r) + seg(P, Re, { arrow: "end", h: 26 }) + seg(P, Se, { arrow: "end", h: 26 }) +
    L([["P", P[0] - 30, P[1] - 4], ["Q", 278, 44], ["R", 18, 440], ["S", 495, 220]]) + cap("Fig. 3.73", 298, 595), { y: 68 })); }

// 714
{ start("b714", 513, 720, { fs: 38, sw: 3 });
  const O = [241.5, 296], r = 240.5, M = on(...O, r, 101), N = on(...O, r, -18), S = on(...O, r, 36.7), R = on(...O, r, -70.3), P = meet(M, N, R, S);
  await save(circ(...O, r) + seg(M, N) + seg(R, S) +
    L([["M", 187, 31], ["S", 452, 141], ["N", 496, 388], ["R", 319, 553], ["P", P[0] - 28, P[1] + 10]]) + cap("Fig. 3.74", 250, 671)); }

// 715
{ start("b715", 480, 593, { fs: 36, sw: 3 });
  const X = [251, 140], Y = [251, 281], M = [251, 419], c1 = [146, 210.5], c2 = [336.5, 210.5], r1 = Math.hypot(105, 70.5), r2 = Math.hypot(85.5, 70.5);
  const P = tangents(M, ...c1, r1).sort((a, b) => a[0] - b[0])[0], Q = tangents(M, ...c2, r2).sort((a, b) => b[0] - a[0])[0];
  const along = (A, x) => [x, M[1] + ((A[1] - M[1]) * (x - M[0])) / (A[0] - M[0])];
  await save(g(circ(...c1, r1) + circ(...c2, r2) + line(251, 2, 251, 486, { arrow: "both", h: 20 }) +
    seg(along(P, -6), along(P, 352), { arrow: "both", h: 20 }) + seg(along(Q, 462), along(Q, 166), { arrow: "both", h: 20 }) + dot(...P, { r: 7 }) + dot(...Q, { r: 7 }) +
    L([["X", 278, 60], ["Y", 275, 348], ["M", 310, 420], ["P", 68, 362], ["Q", 427, 338]]) + cap("Fig. 3.75", 262, 552), { x: 16 })); }

// 716
{ start("b716", 625, 661, { fs: 38, sw: 3 });
  const O = [364, 340], r = 227, P = on(...O, r, 135), Q = on(...O, r, -45), R = on(...O, r, 84.6), S = foot(R, P, Q), E = [80, S[1] + (S[0] - 80) * ((S[1] - R[1]) / (R[0] - S[0]))];
  await save(circ(...O, r) + seg(P, Q) + seg(R, S) + seg(S, E, { dash: "22 14", arrow: "end", h: 24 }) + right(S, R, Q, 27) + dot(...O, { r: 7 }) +
    L([["P", 199, 153], ["Q", 543, 528], ["R", 398, 90], ["S", 263, 272], ["O", 345, 366], ["T", 115, 345]]) + cap("Fig. 3.76", 373, 627)); }

// 717
{ start("b717", 694, 617, { fs: 40, sw: 2.8 });
  const D = [508, 268.5], r = 170.5, C = [52.5, 268.5], T = tangents(C, ...D, r), A = T.find((p) => p[1] < 268), B = T.find((p) => p[1] > 268);
  const end = (P, x) => [x, C[1] + ((P[1] - C[1]) * (x - C[0])) / (P[0] - C[0])];
  await save(circ(...D, r) + seg(C, end(A, 578), { arrow: "end", h: 22 }) + seg(C, end(B, 590), { arrow: "end", h: 22 }) + seg(A, D) + seg(D, B) + dot(...D, { r: 6 }) +
    L([["A", 427, 85], ["B", 429, 460], ["C", 28, 268], ["D", 546, 269]])); }
