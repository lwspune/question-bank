import * as K from "./kit.mjs";
const { start, save, text, lines, line, poly, path, circ, oval, dot, head, arc, rect, curve, hatch, g, F, INK, GREY } = K;
const L = (a, b, o) => line(a[0], a[1], b[0], b[1], o);
const T = (s) => (x, y) => [(x - 44) / s, (y - 24) / s];
const pathP = (Q, d) => path(d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => Q(+x, +y).map((v) => v.toFixed(1)).join(" ")), {});

// 2240 heating lead nitrate
{
  start("b2240", 520, 392, { fs: 20, sw: 2 });
  const Q = T(2.5), P = (d, o = {}) => path(d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => Q(+x, +y).map((v) => v.toFixed(1)).join(" ")), o);
  const q = (a, b, o = { w: 2 }) => L(Q(...a), Q(...b), o);
  let s = "";
  s += P("M600 178L365 405Q340 440 355 478Q380 522 425 510Q445 502 455 490L690 258Z", { fill: "#f0f9ff" });
  s += P("M600 178C615 165 650 190 672 215C695 245 700 258 690 258C678 272 640 245 620 220C600 195 590 185 600 178Z", { fill: "#fff" });
  // the fumes the book marks inside the tube and over its mouth
  for (const [x, y] of [[462, 428], [492, 358], [520, 330], [560, 290], [592, 312], [668, 176], [694, 196], [706, 226]]) s += P(`M${x - 14} ${y + 12}Q${x - 8} ${y - 8} ${x} ${y}Q${x + 8} ${y + 8} ${x + 14} ${y - 12}`, { c: "#92400e", w: 2 });
  for (const [x, y] of [[362, 450], [378, 442], [395, 450], [412, 444], [432, 455], [452, 448], [368, 468], [385, 462], [402, 472], [420, 465], [440, 470], [375, 487], [395, 492], [415, 487], [432, 492], [388, 504], [408, 502], [465, 452]]) s += dot(...Q(x, y), { r: 3.6 });
  // hand and holder
  s += P("M180 140C195 110 225 98 250 102C270 112 290 118 300 116L365 112Q385 118 395 135Q420 150 440 180Q450 195 435 192L395 158Q400 180 385 178L372 165Q372 185 355 180L342 170Q335 182 315 172Q285 178 250 160L218 178Q190 180 175 170Z", { fill: "#fde7d3" });
  for (const [a, b] of [[[350, 130], [385, 176]], [[335, 142], [362, 176]], [[322, 155], [340, 172]]]) s += q(a, b);
  s += q([440, 186], [545, 238], { w: 3.6 }) + q([545, 238], [625, 320], { w: 3.6 }) + dot(...Q(490, 208), { r: 6 });
  // burner
  s += P("M262 914L262 900C280 855 320 835 362 826L428 826C480 840 515 870 522 900L522 914Z", { fill: "#6b7280" });
  s += P("M360 795L428 795L428 826L360 826Z", { fill: F.grey }) + P("M370 745L420 745L420 795L370 795Z", { fill: F.grey }) + P("M374 545L412 545L412 745L374 745Z", { fill: F.grey });
  s += circ(...Q(394, 770), 5, { fill: "#fff" }) + P("M428 800Q475 795 522 807M428 816Q475 812 522 826");
  s += P("M376 520Q376 538 390 543Q394 525 398 543Q412 538 408 525", { c: "#c2410c", w: 2 });
  for (const [a, b] of [[[415, 253], [470, 200]], [[553, 376], [715, 376]], [[440, 476], [562, 476]], [[408, 673], [482, 673]]]) s += q(a, b);
  s += text("Test tube", ...Q(182, 288), { a: "start" }) + text("holder", ...Q(182, 352), { a: "start" }) + text("Dry test tube", ...Q(745, 380), { a: "start" }) + text("Lead nitrate crystals", ...Q(588, 478), { a: "start" }) + text("Burner", ...Q(502, 674), { a: "start" });
  await save(s);
}
// 2241 Archimedes experiment. Scales: 100 units = 123.5 px; pointers at 84 and 44
{
  start("b2241", 548, 484, { fs: 16, sw: 1.6 });
  let s = "";
  const Y = (u) => 36 + u * 1.235;
  const balance = (x0, reading) => {
    let t = rect(x0, 19, 38, 175, { fill: "#fff" }) + rect(x0 + 13, 28, 13, 160, { w: 1 });
    const py = Y(reading), n = 13, h = (py - 30) / n;
    const pts = [[x0 + 19.5, 30]];
    for (let i = 0; i < n; i++) pts.push([x0 + (i % 2 ? 14 : 25), 30 + h * (i + 0.5)]);
    pts.push([x0 + 19.5, py]);
    t += poly(pts, { open: true, w: 1.1 });
    t += line(x0 + 19.5, py, x0 + 19.5, 210, { w: 2 }) + line(x0 + 13, py, x0 + 26, py, { w: 3 });
    for (let u = 0; u <= 100; u += 4) t += line(x0 + 26, Y(u), x0 + (u % 20 ? 31 : 36), Y(u), { w: u % 20 ? 0.9 : 1.6 });
    for (let u = 0; u <= 100; u += 20) t += text(String(u), x0 + 41, Y(u), { a: "start", s: 12 });
    t += path(`M${x0 + 19.5} 210C${x0 + 19.5} 225 ${x0 + 8} 228 ${x0 + 10} 240C${x0 + 12} 253 ${x0 + 32} 252 ${x0 + 31} 236`, { w: 2.2 });
    return t;
  };
  s += balance(91, 84) + balance(251, 44);
  s += lines(["Spring", "balance"], 188, 82, { gap: 17 }) + line(163, 75, 140, 75, { arrow: "end" }) + line(213, 75, 248, 75, { arrow: "end" });
  s += text("Pointer", 43, 139) + line(68, 139, 102, Y(84), { arrow: "end" });
  s += text("Pointer", 342, 101) + line(320, 101, 289, Y(44) + 1, { arrow: "end" });
  // (a) block
  s += line(110.5, 248, 110.5, 268) + hatch("M92 268L132 268L132 308L92 308Z", 7, 45, { hw: 1.4 });
  s += lines(["Solid", "metallic", "block"], 45, 288, { gap: 17 }) + line(72, 290, 91, 290, { arrow: "end" }) + text("(a)", 110, 325);
  // (b) jar, platform
  s += `<clipPath id="w1"><path d="M236 261Q273 274 310 261L310 323L236 323Z"/></clipPath><path d="M236 261Q273 274 310 261L310 323L236 323Z" fill="${F.sky}"/>`;
  let d = ""; for (let y = 272; y < 322; y += 7) d += line(236, y, 310, y, { w: 0.8, c: "#0369a1", dash: "6 5" });
  s += `<g clip-path="url(#w1)">${d}</g>`;
  s += path("M236 248L236 323L310 323L310 248") + path("M236 261Q273 274 310 261", { w: 1.2 });
  s += line(270.5, 248, 270.5, 282) + rect(260, 282, 24, 26, { fill: "#4b5563" });
  s += path("M310 261Q330 268 344 284M310 268Q326 276 334 288L334 436M344 284Q340 282 334 288", { w: 1.6 });
  s += hatch("M229 323L319 323L319 438L229 438Z", 7, 45, { hw: 1.2 }) + hatch("M229 323L319 323L319 438L229 438Z", 11, -45, { hw: 1.2, edge: false });
  for (const [x, y] of [[343, 296], [347, 313], [351, 333], [354, 354], [356, 369]]) s += oval(x, y, 2.6, 4.2, { fill: F.sky, w: 1 });
  // cylinder: 0 at y 424, 100 at y 299, water at 40
  s += rect(334, 374, 72, 56, { fill: F.sky, edge: false });
  for (let y = 384; y < 428; y += 8) s += line(338, y, 400, y, { w: 0.8, c: "#0369a1", dash: "7 6" });
  s += line(334, 374, 406, 374, { w: 1.4 }) + path("M334 288L334 430L406 430L406 297L416 284", { w: 1.8 });
  s += poly([[324, 441], [336, 430], [404, 430], [416, 441]], { fill: "#4b5563" });
  for (let u = 0; u <= 100; u += 4) s += line(406, 424 - u * 1.25, u % 20 ? 411 : 417, 424 - u * 1.25, { w: u % 20 ? 0.9 : 1.6 });
  for (let u = 0; u <= 100; u += 20) s += text(String(u), 421, 424 - u * 1.25, { a: "start", s: 12 });
  s += lines(["Measuring", "cylinder"], 496, 295, { gap: 17 }) + line(456, 284, 418, 284, { arrow: "end" });
  s += text("Overflow jar", 180, 278) + line(226, 278, 244, 278, { arrow: "end" }) + text("Water", 192, 310) + line(215, 310, 262, 312, { arrow: "end" });
  s += text("(b)", 274, 455);
  await save(s);
}
// 2242 cross with O
{
  start("b2242", 332, 344, { fs: 24, sw: 2.4 });
  let s = line(166, 58, 166, 292) + line(47, 175, 284, 175) + dot(166, 175, { r: 4.5 });
  s += text("U", 167, 39) + text("X", 33, 174) + text("Y", 304, 174) + text("O", 187, 193) + text("V", 169, 309);
  await save(s);
}
// 2243 wire between poles
{
  start("b2243", 232, 165, { fs: 18, sw: 1.8 });
  const Q = T(3.01), q = (...p) => poly(p.map(([x, y]) => Q(x, y)), { open: true });
  let s = poly([[165, 148], [378, 148], [282, 400], [93, 400]].map((p) => Q(...p)), { open: true, w: 2 }) + q([513, 150], [690, 150]) + q([513, 150], [418, 400], [628, 400]);
  s += L(Q(328, 470), Q(482, 73));
  s += head(...Q(328, 470), ...Q(443, 174), { h: 13 });
  s += text("N", ...Q(222, 275)) + text("S", ...Q(570, 275));
  await save(s);
}
// 2244 position-time graph
{
  start("b2244", 432, 249, { fs: 19, sw: 1.7 });
  const Q = T(3), X = (t) => Q(255 + t * 89.6, 0)[0], Yv = (v) => Q(0, 488 - v * (v < 0 ? 88 : 85.5))[1];
  const y0 = Yv(0), x0 = X(0);
  let s = line(x0, Q(0, 720)[1], x0, Q(0, 90)[1], { arrow: "end" }) + line(x0, y0, Q(1260, 0)[0], y0, { arrow: "end" });
  for (const v of [4, 3, 2, 1, -1, -2]) s += dot(x0, Yv(v), { r: 2.4 }) + text(v < 0 ? "−" + -v : String(v), x0 - 7, Yv(v), { a: "end" });
  s += text("0", x0 - 7, y0 + 3, { a: "end" });
  for (let t = 1; t <= 10; t++) s += dot(X(t), y0, { r: 2.4 }) + text(String(t), X(t) - (t === 6 ? 3 : 0), Q(0, 547)[1], { bg: false });
  const pts = [[0, 0], [2, 2], [3, 2], [4.5, 4], [6, 0], [6.7, -2], [7.7, -2], [9, 0]];
  s += poly(pts.map(([t, v]) => [X(t), Yv(v)]), { open: true });
  for (const [t, v] of [[2, 2], [3, 2], [4.5, 4], [6.7, -2], [7.7, -2]]) s += line(X(t), Yv(v), X(t), y0, { dash: "2 6", w: 2.2 });
  for (const [n, x, y] of [["A", 427, 272], ["B", 520, 272], ["C", 678, 108], ["D", 818, 453], ["E", 850, 698], ["F", 950, 698], ["G", 1090, 455]]) s += text(`*${n}*`, ...Q(x, y));
  s += text("x (m)", ...Q(127, 447), { r: -90 }) + line(...Q(127, 355), ...Q(127, 172), { arrow: "end" });
  s += text("*t* (s)", ...Q(1068, 640)) + line(...Q(1158, 642), ...Q(1275, 642), { arrow: "end" });
  await save(s);
}
// 2245 prism
{
  start("b2245", 672, 280, { fs: 23, sw: 1.9 });
  const Q = T(1.945);
  const A = Q(682, 75), B = Q(457, 488), C = Q(916, 488), M = K.meet(A, B, Q(0, 301), Q(900, 301)), N = K.meet(A, C, Q(0, 301), Q(900, 301));
  const In = Q(84, 512), Out = Q(1235, 497), dash = { dash: "9 7" };
  const along = (p, q, x) => [x, p[1] + ((q[1] - p[1]) * (x - p[0])) / (q[0] - p[0])];
  const ix = K.meet(In, M, N, Out);
  let s = poly([A, B, C]) + L(In, M) + L(M, N) + L(N, Out);
  const chev = (p, q, x) => { const y = along(p, q, x)[1], d = Math.hypot(q[0] - p[0], q[1] - p[1]), ux = (q[0] - p[0]) / d, uy = (q[1] - p[1]) / d, w = (k) => [x - ux * 11 - uy * k, y - uy * 11 + ux * k]; return poly([w(7), [x, y], w(-7)], { open: true }); };
  s += chev(In, M, Q(458, 0)[0]) + chev(M, N, Q(697, 0)[0]) + chev(N, Out, Q(954, 0)[0]);
  s += L(M, along(In, M, Q(880, 0)[0]), dash) + L(N, ix, dash);
  s += L(Q(425, 235), Q(740, 398), dash) + L(Q(703, 382), Q(918, 226), dash);
  s += K.angle(A, B, C, 19) + text("A", ...Q(683, 143));
  s += K.angle(M, In, B, 20);
  const nEnd = Q(740, 398);
  s += K.angle(M, N, nEnd, 33) + text("r", ...Q(630, 322));
  s += K.angle(N, Out, C, 27) + text("e", ...Q(869, 357));
  s += K.angle(ix, along(In, M, Q(880, 0)[0]), N, 17) + text("D", ...Q(753, 245));
  await save(s);
}
