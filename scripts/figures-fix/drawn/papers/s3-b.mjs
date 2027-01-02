import * as K from "./s3-lib.mjs";
const { view, wrap, heads, line, poly, path, rect, circ, dot, text, curve, oval, F, INK, BLUE, RED, GREY, GREEN } = K;
const ray = { w: 5, c: BLUE }, dash = { w: 5, c: BLUE, dash: "22 15", cap: "butt" }, edge = { w: 5 };
const ang = (x1, y1, x2, y2) => (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
const on = (a, b, k = 0.5) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, ang(...a, ...b)];
/** eyeball: ellipse (cx,cy,rx,ry) with a cornea bulge on the left from (jx, cy±jy) out to tip */
const eye = (cx, cy, rx, ry, jx, jy, tip) => path(`M${jx} ${cy - jy}A${rx} ${ry} 0 1 1 ${jx} ${cy + jy}C${(jx + 2 * tip) / 3 - 6} ${cy + jy - 8} ${tip} ${cy + jy * 0.6} ${tip} ${cy}C${tip} ${cy - jy * 0.6} ${(jx + 2 * tip) / 3 - 6} ${cy - jy + 8} ${jx} ${cy - jy}Z`, edge);
const convex = (x, y0, y1, hw, o = edge) => path(`M${x} ${y0}Q${x + hw * 2} ${(y0 + y1) / 2} ${x} ${y1}Q${x - hw * 2} ${(y0 + y1) / 2} ${x} ${y0}Z`, o);
const H = (list) => heads(list, 24, { c: BLUE });
const red = (x, y) => dot(x, y, { r: 7.5, c: "#c2410c" });
const it = (t, x, y, s = 38) => text(t, x, y, { s });

// myopic eye: distant object (2054 and 2058)
function myopic() {
  let s = eye(1180, 181, 147, 135, 1046, 49, 1000) + convex(1076, 125, 238, 18);
  for (const y of [139, 181, 222]) s += line(95, y, 302, y, { ...dash, dash: "26 24" });
  s += line(300, 139, 1076, 139, ray) + line(300, 222, 1076, 222, ray) + line(300, 181, 1327, 181, ray);
  s += poly([[1076, 139], [1197, 181], [1076, 222]], { open: true, ...ray });
  s += H([[782, 139, 0], [782, 181, 0], [782, 222, 0], on([1076, 139], [1197, 181]), on([1076, 222], [1197, 181]), [1118, 181, 0]]);
  s += red(321, 181) + red(1327, 181) + it("*O’*", 78, 158) + it("*O*", 322, 158);
  return s;
}

// 2054
let P = view("b2054", 770, 391, 1.691);
let s = myopic();
s += eye(1068, 543, 146, 134, 932, 49, 887) + convex(962, 487, 599, 18);
s += poly([[208, 543], [962, 501], [1213, 543], [962, 584], [208, 543]], { open: true, ...ray }) + line(208, 543, 1213, 543, ray);
s += H([on([208, 543], [962, 501], 0.67), on([208, 543], [962, 584], 0.66), [808, 543, 0], on([962, 501], [1213, 543], 0.45), on([962, 584], [1213, 543], 0.42), [1050, 543, 0]]);
s += red(208, 543) + red(1213, 543) + it("*O*", 210, 514);
await P.save(s);

// 2058
P = view("b2058", 770, 387, 1.691);
s = myopic();
s += eye(1068, 540, 146, 134, 932, 49, 887) + convex(962, 483, 595, 18, ray);
s += path("M750 462L808 462Q787 500 787 540Q787 580 808 616L750 616Q769 580 769 540Q769 500 750 462Z", ray);
s += poly([[208, 511], [775, 511], [962, 496], [1213, 538]], { open: true, ...ray }) + poly([[208, 562], [775, 562], [962, 580], [1213, 538]], { open: true, ...ray });
s += line(219, 536, 775, 511, dash) + line(219, 536, 775, 562, dash);
s += H([[536, 511, 0], [536, 562, 0], on([775, 511], [962, 496]), on([775, 562], [962, 580]), on([962, 496], [1213, 538], 0.38), on([962, 580], [1213, 538], 0.38)]);
s += red(219, 536) + red(1213, 538) + it("*O*", 190, 539);
await P.save(s);

// long sight corrected (2059, and lower half of 2061)
function corrected(N, n, lx, ly0, ly1, e, cx, cy, rx, ry, jx, jy, tip, top, bot, R) {
  let s = eye(cx, cy, rx, ry, jx, jy, tip) + convex(lx, ly0, ly1, 33) + convex(e, cy - 98, cy + 98, 48);
  const a = [lx - 13, top], b = [lx - 13, bot], c = [e, top + 12], d = [e, bot - 9], end = [R, cy], o = [n, cy];
  s += line(N, cy, ...a, dash) + line(N, cy, ...b, dash);
  s += poly([o, a, c, end], { open: true, ...ray }) + poly([o, b, d, end], { open: true, ...ray });
  s += H([on(o, a, 0.55), on(o, b, 0.58), on(a, c, 0.4), on(b, d, 0.4), on(c, end, 0.48), on(d, end, 0.48)]);
  return s + red(N, cy) + red(n, cy) + red(R, cy);
}

// 2059
P = view("b2059", 499, 197, 2.62);
s = corrected(96, 507, 752, 147, 425, 933, 1096, 285, 224, 232, 884, 84, 816, 193, 378, 1320);
s += it("*N*", 89, 327, 48) + it("*N’*", 464, 285, 48);
await P.save(s);

// 2060: path of a ray through a prism
P = view("b2060", 796, 552, 1.632);
const A = [681, 83], B = [358, 621], C = [1006, 621], E = [524, 345], Fp = [839, 345], G = [682, 262];
const N = [326, 226], N1 = [632, 410], M = [1036, 228], M1 = [732, 410];
const g = { w: 5, c: GREEN, dash: "11 14", cap: "butt" };
s = poly([A, B, C], { fill: F.grey, w: 5 });
s += line(...E, 1012, 87, g) + line(...G, ...Fp, g) + line(...N, ...N1, g) + line(...M, ...M1, g);
s += poly([[85, 578], E, Fp, [1280, 578]], { open: true, w: 5, c: BLUE });
s += H([on([85, 578], E, 0.43), [680, 345, 0], on(Fp, [1280, 578], 0.55)]);
s += K.right(E, A, N, 28, { w: 4 }) + K.right(Fp, A, M, 28, { w: 4 });
const a4 = { w: 4.5 };
s += K.angle(A, B, C, 33, a4) + K.angle(E, N, [85, 578], 30, a4) + K.angle(E, Fp, N1, 40, a4) + K.angle(Fp, E, M1, 70, a4) + K.angle(Fp, M, [1280, 578], 31, a4) + K.angle(G, [1012, 87], Fp, 45, a4);
for (const [x, y] of [E, Fp, G, [189, 524], [358, 434], [1006, 434], [1177, 524]]) s += red(x, y);
const T = (t, x, y) => text(t, x, y, { s: 36 });
for (const [t, x, y] of [["A", 682, 62], ["B", 343, 643], ["C", 1031, 643], ["E", 533, 387], ["F", 832, 386], ["G", 658, 245], ["H", 1031, 74], ["M", 1044, 206], ["N", 349, 206], ["N′", 632, 441], ["M′", 744, 437], ["P", 206, 553], ["Q", 374, 460], ["R", 985, 460], ["S", 1151, 553], ["i", 475, 346], ["r", 579, 360], ["e", 886, 347], ["D", 749, 266]]) s += T(t, x, y);
["PE – Incident ray", "EF – Refracted ray", "FS – Emergent ray", "∠A – Angle of the prism"].forEach((t, i) => (s += text(t, 78, 722 + i * 55, { s: 41, a: "start" })));
["∠i – Angle of incidence", "∠r – Angle of refraction", "∠e – Angle of emergence", "∠D – Angle of deviation"].forEach((t, i) => (s += text(t, 806, 722 + i * 55, { s: 41, a: "start" })));
await P.save(s);

// dispersion by a prism (2056 and top of 2057)
function prism() {
  const E = [537, 361];
  let s = poly([[730, 45], [396, 599], [1048, 601]], { fill: F.grey, w: 6 });
  const p = (i) => [878 + (113 * i) / 7, 303 + (198 * i) / 7], q = (i) => [1238 - (106 * i) / 7, 357 + (258 * i) / 7];
  ["#dc2626", "#f97316", "#facc15", "#16a34a", "#2563eb", "#3730a3", "#8b5cf6"].forEach((c, i) => (s += poly([E, p(i), q(i), q(i + 1), p(i + 1)], { fill: c, w: 0.8, c: "#ffffff" })));
  s += line(224, 465, ...E, { w: 5 }) + heads([[520, 367, -18.5]], 30);
  s += line(...E, 930, 229, { w: 5, dash: "13 9", cap: "butt" }) + heads([[838, 260, -18.5], [936, 227, -18.5]], 30);
  s += K.lines(["White light", "beam"], 173, 532, { s: 44, gap: 48 }) + text("Glass prism", 736, 642, { s: 44 });
  s += text("R", 1263, 372, { s: 40, r: -68 }) + text("V", 1150, 626, { s: 40, r: -68 });
  s += text("White light", 1224, 505, { s: 40, r: -68 }) + text("spectrum", 1277, 515, { s: 40, r: -68 });
  return s;
}

// raindrop (2055 and bottom of 2057)
function drop() {
  const R = "#dc2626", V = "#7c3aed";
  const C = [1082, 391], Q = 236, D = Math.PI / 180, dir = [Math.cos(6.3 * D), Math.sin(6.3 * D)];
  const dot2 = (p, q) => p[0] * q[0] + p[1] * q[1], rim = (p) => [(p[0] - C[0]) / Q, (p[1] - C[1]) / Q];
  const bend = (d, m, k) => { const c = -dot2(d, m), z = Math.sqrt(1 - k * k * (1 - c * c)); return [0, 1].map((i) => k * d[i] + (k * c - z) * m[i]); };
  const across = (p, d) => { const t = -2 * dot2([p[0] - C[0], p[1] - C[1]], d); return [p[0] + t * d[0], p[1] + t * d[1]]; };
  const w = (180 + 6.3 + 55) * D, E = [C[0] + Q * Math.cos(w), C[1] + Q * Math.sin(w)];
  const ray = (k) => { const d1 = bend(dir, rim(E), 1 / k), B = across(E, d1), m = rim(B), c = dot2(d1, m), d2 = [d1[0] - 2 * c * m[0], d1[1] - 2 * c * m[1]], X = across(B, d2), m2 = rim(X), d3 = bend(d2, [-m2[0], -m2[1]], k), t = (960 - X[1]) / d3[1]; return [E, B, X, [X[0] + t * d3[0], 960]]; };
  let s = circ(...C, Q, { fill: "#e0f2fe", w: 9 });
  const from = [E[0] - 880 * dir[0], E[1] - 880 * dir[1]];
  s += line(...from, ...E, { w: 8 }) + heads([[E[0] - 400 * dir[0], E[1] - 400 * dir[1], 6.3]], 36);
  const r = ray(1.3), v = ray(1.37);
  for (const [pts, c] of [[r, R], [v, V]]) s += poly(pts, { open: true, w: 7, c });
  for (const [pts, c] of [[r, R], [v, V]]) s += heads([on(pts[0], pts[1], 0.62), on(pts[1], pts[2], 0.72), on(pts[2], pts[3], 0.6)], 32, { c });
  s += text("*Sunlight*", 200, 213, { s: 56 }) + text("*Raindrop*", 1160, 84, { s: 56 });
  s += text("Red", r[3][0], 1000, { s: 46, c: R }) + text("Violet", v[3][0], 1000, { s: 46, c: V });
  return s;
}

P = view("b2055", 524, 422, 2.48);
await P.save(drop());
P = view("b2056", 713, 362, 1.824);
await P.save(prism());
P = view("b2057", 713, 820, 1.594);
await K.save(wrap(prism(), 1.824, -2, 0) + wrap(drop(), 2.48, 90.9, 394.7));

// 2061: defect, then correction
P = view("b2061", 565, 425, 2.29);
s = eye(973, 257, 200, 206, 787, 75, 726) + convex(829, 173, 343, 44);
s += line(90, 257, 1317, 257, ray) + poly([[455, 257], [830, 192], [1317, 257], [830, 321], [455, 257]], { open: true, ...ray });
s += H([on([455, 257], [830, 192], 0.56), on([455, 257], [830, 321], 0.56), on([830, 192], [1317, 257], 0.23), on([830, 321], [1317, 257], 0.23)]);
s += red(90, 257) + red(455, 257) + red(1317, 257) + it("*N*", 96, 300, 44) + it("*N’*", 450, 300, 44);
s += corrected(166, 529, 745, 658, 903, 904, 1048, 780, 199, 205, 864, 75, 802, 699, 862, 1247);
s += it("*N*", 160, 818, 44) + it("*N’*", 490, 780, 44);
await P.save(s);
