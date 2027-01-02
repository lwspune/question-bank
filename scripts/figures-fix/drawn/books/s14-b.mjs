import * as K from "./kit.mjs";
const { start, save, text, line, circ, dot, poly, right, arc, on, tangents, GREY } = K;
const L = (arr) => arr.map(([s, x, y, o]) => text(s, x, y, o)).join("");
const seg = (a, b, o) => line(a[0], a[1], b[0], b[1], o);
const ang = (c, p) => (Math.atan2(c[1] - p[1], p[0] - c[0]) * 180) / Math.PI;
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const D = (arr, r = 6) => arr.map((p) => dot(...p, { r })).join("");
const along = (A, B, x) => [x, A[1] + ((B[1] - A[1]) * (x - A[0])) / (B[0] - A[0])];

// 718
{ start("b718", 1035, 479, { fs: 36, sw: 2.8 });
  const B = [38, 415], A = [496, 415], C = [122, 68.5], Q = [698, 415], P = [1005, 415], R = [754, 184];
  const t = (X, Y, Z, a1, a2, b1, b2) => poly([X, Y, Z]) + arc(...Y, dist(Y, Z), a1, a2, { w: 2.2 }) + arc(...X, dist(X, Z), b1, b2, { w: 2.2 });
  await save(t(A, B, C, 63, 89, 128, 147.5) + t(P, Q, R, 63, 89, 128, 147.5) +
    L([["A", 513, 423], ["B", 19, 420], ["C", 118, 44], ["P", 1019, 420], ["Q", 678, 420], ["R", 746, 163], ["5.4 cm", 266, 442], ["4.2", 44, 221], ["cm", 44, 265], ["6.0", 328, 170], ["cm", 328, 214],
      ["3.6 cm", 826, 442], ["2.8", 687, 288], ["cm", 687, 332], ["4.0", 908, 238], ["cm", 908, 282]])); }

// 719
{ start("b719", 564, 1242, { fs: 36, sw: 2.3 });
  const k = (B, X, t) => K.mid(B, X, t);
  let s = "";
  const A = [331, 57], B = [139, 297], C = [438, 297], A1 = k(B, A, 0.6), C1 = k(B, C, 0.6);
  s += poly([A, B, C]) + seg(A1, C1) + L([["A", 331, 34], ["B", 118, 296], ["C", 456, 308], ["A′", 241, 137], ["C′", 324, 322]]);
  s += line(55, 363, 508, 363, { c: GREY, w: 1.5 }) + line(55, 680, 508, 680, { c: GREY, w: 1.5 });
  const a = [389, 431], b = [71, 620], c = [496, 620];
  s += poly([a, b, c]) + seg(k(b, a, 0.6), k(b, c, 0.6)) + D([0, 1, 2, 3, 4, 5].map((i) => k(b, c, i / 5)), 4.5) +
    L([["A", 395, 410], ["B", 46, 624], ["C", 521, 624], ["A′", 254, 486], ["C′", 340, 646]]);
  const a2 = [363, 752], b2 = [45, 941], c2 = [470, 941], T = [0, 1, 2, 3, 4, 5].map((i) => [45 + 82 * i, 941 + 45 * i]), P = [0, 1, 2, 3, 4, 5].map((i) => k(b2, c2, i / 5));
  const end = along(b2, T[5], 530);
  s += poly([a2, b2, c2]) + seg(b2, end, { arrow: "end", h: 18 }) + D(P, 4.5);
  for (let i = 1; i <= 5; i++) { const g = ang(T[i - 1], T[i]); s += seg(P[i], T[i]) + arc(...T[i - 1], dist(T[i - 1], T[i]), g - 10, g + 10, { w: 1.6 }) + text(`T_${i}`, T[i][0] - 24, T[i][1] + 30); }
  s += L([["A", 369, 731], ["B", 24, 943], ["C", 497, 943]]);
  await save(s); }

// 720
{ start("b720", 858, 505, { fs: 40, sw: 2.6 });
  const B = [51.5, 430.5], X = (i) => [51.5 + 85 * i, 430.5], A = [295, 211], A1 = K.mid(B, A, 1.4);
  await save(line(...B, 839, 430.5, { arrow: "end", h: 22 }) + seg(B, along(B, A, 514), { arrow: "end", h: 22 }) + seg(A, X(5)) + seg(A1, X(7)) + D([0, 1, 2, 3, 4, 5, 6, 7].map(X), 6) +
    [1, 2, 3, 4, 5, 6, 7].map((i) => text(String(i), X(i)[0] - 6, 466)).join("") + L([["B", 27, 430], ["C", 492, 404], ["C′", 666, 404], ["A", 269, 194], ["A′", 374, 103]])); }

// 721
{ start("b721", 492, 374, { fs: 30, sw: 2.2 });
  const C = [179.6, 195.5], P = [328, 195.5], E = [232, 195.5], F = [424.6, 195.5], top = [328, 94], bot = [328, 297];
  const cross = [E, F].map((c) => [top, bot].map((p) => { const g = ang(c, p); return arc(...c, dist(c, p), g - 8, g + 8, { w: 1.7 }); }).join("")).join("");
  await save(circ(...C, 148.4) + line(...C, 480, 195.5, { arrow: "end", h: 14 }) + line(328, 37, 328, 347, { arrow: "both", h: 14 }) +
    arc(...P, 96, 163, 195, { w: 1.7 }) + arc(...P, 96.6, -16.5, 14, { w: 1.7 }) + cross + dot(...C, { r: 5 }) +
    L([["C", 180, 222], ["P", 346, 219], ["X", 475, 222], ["*l*", 348, 44, { s: 40 }]])); }

// 722
{ start("b722", 507, 933, { fs: 32, sw: 2.2 });
  let o = [199.5, 207.5], r = 167, A = on(...o, r, 129.5), B = on(...o, r, 35.9), C = on(...o, r, -67.4);
  const t = (c, deg, x) => along(c, [c[0] + Math.cos((deg * Math.PI) / 180), c[1] - Math.sin((deg * Math.PI) / 180)], x);
  let s = circ(...o, r) + poly([A, B, C]) + seg(t(C, 22.6, 108), t(C, 22.6, 496), { arrow: "both", h: 18 }) + dot(...o, { r: 5 }) + dot(...C, { r: 5 }) +
    L([["A", 74, 66], ["B", 354, 106], ["C", 265, 390], ["D", 447, 315], ["*l*", 93, 428, { s: 40 }]]) + line(50, 479.5, 457, 479.5, { c: GREY, w: 1.5 });
  o = [220, 675]; r = 149; A = on(...o, r, 151); B = on(...o, r, 57.4); C = on(...o, r, -45);
  const M = K.mid(A, B, 90 / dist(A, B)), N = K.mid(A, C, 90 / dist(A, C)), R = K.mid(C, B, 90 / dist(C, B)), Dp = on(...C, 90, 45), mn = dist(M, N);
  s += circ(...o, r) + poly([A, B, C]) + seg(t(C, 45, 192), t(C, 45, 450), { arrow: "both", h: 18 }) + dot(...C, { r: 5 }) +
    arc(...A, 90, -56, 24, { w: 1.7 }) + arc(...M, mn, 234, 302, { w: 1.7 }) + arc(...C, dist(C, Dp), 31, 113, { w: 1.7 }) + arc(...R, dist(R, Dp), -48, 17.5, { w: 1.7 }) +
    L([["A", 69, 589], ["B", 315, 533], ["C", 341, 800], ["D", 416, 721], ["M", 198, 557], ["N", 164, 690], ["R", 294, 672]]);
  await save(s); }

// 723
{ start("b723", 630, 920, { fs: 34, sw: 2.4 });
  let O = [201, 228], P = [507.5, 228], T = tangents(P, ...O, 165), A = T.find((p) => p[1] < 228), B = T.find((p) => p[1] > 228);
  let s = circ(...O, 165) + seg(along(P, A, 180), along(P, A, 618), { arrow: "both", h: 20 }) + seg(along(P, B, 180), along(P, B, 567), { arrow: "both", h: 20 }) +
    [A, B, P].map((p) => seg(O, p, { dash: "14 10" })).join("") + right(A, O, P, 19) + right(B, O, P, 19) + dot(...O, { r: 6 }) +
    L([["O", 174, 231], ["A", 313, 73], ["P", 509, 262], ["B", 309, 390]]) + line(63, 464, 568, 464, { c: GREY, w: 1.5 });
  O = [153, 693]; P = [489, 693]; const M = [321, 693]; T = tangents(P, ...O, 127); A = T.find((p) => p[1] < 693); B = T.find((p) => p[1] > 693);
  s += circ(...O, 127) + seg(O, P) + line(321, 487, 321, 908, { arrow: "both", h: 20 }) + arc(...M, 168, 120, 240.5, { w: 1.8 }) +
    seg(along(P, A, 88), along(P, A, 622), { arrow: "both", h: 20 }) + seg(along(P, B, 86), along(P, B, 553), { arrow: "both", h: 20 });
  for (const [c, p, q] of [[O, [250.5, 511], [342, 610]], [P, [303.5, 604], [352, 539]], [O, [268, 863], [347, 763.5]], [P, [296, 765], [344, 838.5]]]) {
    let a = ang(c, p), b = ang(c, q); if ((((b - a) % 360) + 360) % 360 > 180) [a, b] = [b, a]; s += arc(...c, dist(c, p), a, b, { w: 2 }); }
  s += D([O, P], 6) + L([["A", 196, 537], ["O", 127, 684], ["M", 345, 714], ["P", 490, 724], ["B", 184, 838]]);
  await save(s); }
