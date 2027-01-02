import * as K from "./kit.mjs";
const { start, save, text, lines, line, poly, path, circ, oval, dot, head, arc, rect, curve, F, INK, GREY } = K;
const L = (a, b, w) => line(a[0], a[1], b[0], b[1], w);
const arrowOn = (a, b, x, o = {}) => { const k = (x - a[0]) / (b[0] - a[0]), d = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d, px = x, py = a[1] + (b[1] - a[1]) * k, h = o.h ?? 13; return head(a[0], a[1], px + ux * h / 2, py + uy * h / 2, { h, c: o.c }); };

// 2224 eye
{
  const P = start("b2224", 911, 581, { fs: 30, sw: 2.6 });
  let s = "";
  // muscles
  s += path("M540 14C640 30 740 90 832 155L790 170C750 140 710 120 668 118C640 70 590 35 540 14Z", { fill: F.orange });
  s += path("M540 537C640 525 730 470 790 424L842 425C750 500 650 545 540 549Z", { fill: F.orange });
  // optic nerve
  s += path("M702 250L740 254Q752 270 740 287L702 290Z", { fill: F.yellow });
  // cornea + aqueous humour
  s += path("M292 114C215 140 165 205 165 276C165 350 215 425 292 445Z", { fill: F.sky });
  // sclera, choroid, retina
  s += path("M292 114C330 45 400 5 491 5C615 5 711 125 711 276C711 425 615 547 491 547C400 547 330 515 292 445Z", { fill: "#fefce8" });
  s += path("M300 130C335 62 405 27 491 27C600 27 688 137 688 276C688 413 600 525 491 525C405 525 335 495 300 430Z", { fill: "#a78bfa" });
  s += path("M310 142C343 78 408 44 491 44C590 44 671 148 671 276C671 402 590 508 491 508C408 508 343 480 310 418Z", { fill: "#fde0c8" });
  // blood vessels and disc
  for (const d of ["M662 270C620 250 590 215 530 205C500 200 490 175 470 165", "M590 215C580 180 545 160 545 130", "M660 282C620 300 590 345 530 355C500 360 480 380 462 398", "M592 338C580 370 550 390 545 425", "M655 262C640 220 650 170 625 140", "M655 292C640 330 652 380 628 410"]) s += path(d, { c: "#b45309", w: 2 });
  s += circ(661, 276, 11, { fill: "#fef9c3" });
  // lens, ciliary body, ligaments, iris
  s += path("M292 118L335 135L322 180L292 190Z", { fill: F.red }) + path("M292 442L335 425L322 374L292 364Z", { fill: F.red });
  for (const [a, b] of [[[305, 178], [312, 205]], [[318, 178], [326, 204]], [[305, 376], [312, 349]], [[318, 376], [326, 350]]]) s += L(a, b, { w: 1.5 });
  s += oval(319, 277, 34, 76, { fill: "#fef9c3" });
  s += path("M278 165L292 165L292 238Q285 246 278 238Z", { fill: "#60a5fa" }) + path("M278 389L292 389L292 316Q285 308 278 316Z", { fill: "#60a5fa" });
  // leaders
  for (const [a, b] of [[[228, 51], [310, 145]], [[125, 172], [280, 205]], [[99, 239], [285, 272]], [[123, 314], [305, 305]], [[139, 400], [188, 370]], [[150, 358], [225, 345]], [[183, 479], [318, 476]], [[202, 505], [330, 494]], [[258, 538], [372, 502]], [[321, 547], [410, 510]], [[583, 468], [703, 528]], [[661, 282], [771, 330]], [[740, 257], [759, 247]], [[740, 283], [759, 289]], [[815, 62], [740, 100]]]) s += L(a, b, { w: 2 });
  const b = (t, x, y, o = {}) => text(t, x, y, { b: true, ...o });
  s += b("Ciliary", 155, 39) + b("muscles", 160, 83) + b("Iris", 105, 158) + b("Pupil", 53, 223) + b("Crystalline", 84, 277) + b("lens", 37, 316, { a: "middle" });
  s += b("Aqueous", 88, 346, { s: 26 }) + b("humour", 88, 373, { s: 26 }) + b("Cornea", 82, 410) + b("Sclerotic", 98, 472) + b("coat", 52, 515) + b("Choroid", 192, 552);
  s += b("Muscles", 842, 43) + b("Optic", 817, 244) + b("nerve", 824, 286) + b("Optic", 808, 341) + b("disc", 805, 379) + b("Retina", 774, 535);
  s += lines(["Vitreous", "humour"], 480, 276, { b: true });
  await save(s);
}
// 2225 myopia corrected
{
  start("b2225", 709, 198, { fs: 28, sw: 1.8 });
  const B = "#0e7490";
  let s = "";
  s += path("M542 82C548 55 578 28 625 28C672 28 706 65 706 109C706 154 672 190 625 190C578 190 548 162 542 138C528 136 516 124 516 109C516 95 528 83 542 82Z", { c: B });
  for (const y of [82, 109, 140]) s += line(0, y, 85, y, { c: B, dash: "6 5" });
  s += line(85, 82, 475, 82) + line(85, 109, 706, 109) + line(85, 140, 475, 140);
  const up = (x) => 82 - (x - 475) * 27 / 340, dn = (x) => 140 + (x - 475) * 27 / 340;
  s += line(135, 109, 475, up(475), { c: B, dash: "6 5" }) + line(135, 109, 475, dn(475), { c: B, dash: "6 5" });
  s += line(475, 82, 558, up(558)) + line(475, 140, 558, dn(558)) + line(558, up(558), 706, 109) + line(558, dn(558), 706, 109);
  s += path("M462 72L492 72Q474 112 494 153L460 153Q479 112 462 72Z");
  s += path("M558 70Q531 110 558 150Q586 110 558 70Z");
  for (const [a, b, x] of [[[85, 82], [475, 82], 300], [[85, 109], [475, 109], 395], [[85, 140], [475, 140], 300], [[475, 82], [558, up(558)], 512], [[475, 140], [558, dn(558)], 512], [[475, 109], [706, 109], 606]]) s += arrowOn(a, b, x, { h: 15 });
  s += text("Concave lens", 344, 35, { b: true }) + line(439, 45, 474, 78, { w: 2 });
  await save(s);
}
// 2226 concave lens image
{
  start("b2226", 708, 365, { fs: 27, sw: 2 });
  const B = "#0369a1", O = [494, 187], Pt = [107, 70], F1 = [262, 187], A = [490, 76];
  const img = K.meet(Pt, O, F1, A), k = (A[1] - F1[1]) / (A[0] - F1[0]);
  const D = [605, A[1] + k * (605 - A[0])];
  let s = path("M436 23L538 23Q486 187 538 352L436 352Q516 187 436 23Z", { fill: F.grey });
  s += line(35, 187, 690, 187) + arrowOn([35, 187], [690, 187], 155, { h: 20 }) + arrowOn([35, 187], [690, 187], 408, { h: 20 });
  s += line(107, 187, ...Pt, { c: B, w: 3, arrow: "end", h: 18 });
  s += L(Pt, A, { c: B, w: 3 }) + L(A, D, { c: B, w: 3 }) + arrowOn(Pt, A, 305, { c: B, h: 18 }) + arrowOn(A, D, 585, { c: B, h: 18 });
  const e = [630, Pt[1] + (630 - 107) * (O[1] - Pt[1]) / (O[0] - Pt[0])];
  s += line(...Pt, ...e, { c: B, w: 3, arrow: "end", h: 18 }) + arrowOn(Pt, O, 200, { c: B, h: 18 });
  s += L(F1, A, { c: B, w: 3, dash: "3 8" });
  s += line(img[0], 187, img[0], img[1], { c: "#92400e", w: 2.6, arrow: "end", h: 18 });
  for (const p of [[35, 187], F1, O]) s += dot(...p, { r: 6, c: B });
  s += text("P", 94, 57) + text("D", D[0] + 26, D[1] - 2) + text("A", 485, 53) + text("2F_1", 40, 211) + text("Q", 98, 211) + text("F_1", 262, 212) + text("Q^1", 353, 212) + text("O", 495, 212, { bg: false }) + text("P^1", 355, 117);
  await save(s);
}
// 2227 hypermetropia corrected
{
  start("b2227", 640, 252, { fs: 28, sw: 1.7 });
  const B = "#0e7490", N = [10, 119], S = [185, 119], R = [511, 119];
  const u = (x) => 119 - (x - 10) * 25 / 260, d = (x) => 119 + (x - 10) * 25 / 260;
  let s = path("M331 84C343 47 378 22 416 22C469 22 511 66 511 119C511 172 469 216 416 216C378 216 343 191 331 154C314 152 300 137 300 119C300 101 314 86 331 84Z", { c: B });
  s += line(...N, ...R);
  s += line(...N, 270, u(270), { c: B, dash: "6 5" }) + line(...N, 270, d(270), { c: B, dash: "6 5" });
  for (const f of [u, d]) s += line(...S, 270, f(270)) + line(270, f(270), 348, f(348)) + line(348, f(348), ...R) + arrowOn([348, f(348)], R, 398, { h: 13 });
  s += arrowOn(S, [270, u(270)], 232, { h: 13 }) + arrowOn(S, [270, d(270)], 232, { h: 13 });
  s += path("M270 60Q236 117 270 175Q304 117 270 60Z");
  s += path("M348 80Q315 119 348 159Q382 119 348 80Z");
  s += text("Convex lens", 150, 36, { b: true }) + line(199, 53, 254, 74, { w: 2.4 });
  s += dot(185, 119, { r: 4.5 }) + line(160, 160, 183, 124, { w: 1.4 }) + text("Nearby object", 140, 174, { s: 21 });
  s += line(322, 188, 343, 153, { w: 1.4 }) + text("Eye lens", 308, 201, { s: 21 });
  s += line(540, 184, 498, 172, { w: 1.4 }) + text("Retina", 578, 188, { s: 21 });
  s += line(545, 80, 513, 115, { w: 1.4 }) + lines(["Image on", "retina"], 580, 55, { s: 21 });
  s += text("Hypermetropic eye", 416, 236, { s: 21 });
  await save(s);
}
// 2228 glass slab
{
  start("b2228", 619, 595, { fs: 30, sw: 2.2 });
  const N = [250, 165], M = [351, 442], k = 147 / 143, B = "#0369a1", R = "#b91c1c";
  const a = [107, N[1] - (N[0] - 107) * k], D = [494, M[1] + (494 - M[0]) * k], E = [598, N[1] + (598 - N[0]) * k];
  let s = rect(50, 165, 518, 277);
  s += line(250, 60, 250, 235) + line(351, 372, 351, 532);
  s += L(a, N, { c: B }) + arrowOn(a, N, 213, { c: B, h: 22 }) + L(N, M, { c: R }) + arrowOn(N, M, 283, { c: R, h: 22 }) + L(M, D, { c: B }) + arrowOn(M, D, 455, { c: B, h: 22 });
  s += L(N, E, { c: B, dash: "10 7" });
  for (const x of [120, 178]) s += dot(x, N[1] - (N[0] - x) * k, { c: B, r: 4 });
  for (const x of [408, 486]) s += dot(x, M[1] + (x - M[0]) * k, { c: B, r: 4 });
  s += K.angle(N, [250, 60], a, 40) + K.angle(N, [250, 235], M, 50) + K.angle(M, [351, 372], N, 62) + K.angle(M, [351, 532], D, 38);
  s += text("A", 98, 42) + text("B", 150, 111) + text("i", 226, 101, { b: true }) + text("N", 287, 145) + text("Air", 524, 83, { b: true });
  s += text("P", 38, 147) + text("Q", 577, 132) + text("r", 264, 239, { b: true }) + text("Glass", 511, 286, { b: true }) + text("i_1", 336, 338, { b: true });
  s += text("S", 20, 436) + text("M", 315, 465) + text("C", 427, 475) + text("R", 592, 443) + text("e", 369, 492, { b: true }) + text("Air", 538, 500, { b: true }) + text("D", 517, 552);
  await save(s);
}
// 2229 critical angle
{
  start("b2229", 956, 458, { fs: 31, sw: 2 });
  const S = [150, 432], y = 225, H = [266, 426, 580, 732];
  let s = rect(9, y, 941, 225, { fill: F.sky, edge: false }) + line(9, y, 950, y, { w: 2.6 });
  s += line(148, 432, 148, 10) + head(148, 200, 148, 44, { h: 17 }) + head(148, 200, 148, 279, { h: 17 }) + head(148, 420, 148, 326, { h: 17 });
  for (const x of H) s += line(x, 180, x, 283, { dash: "1 7", w: 3.4 }) + L(S, [x, y]);
  const A = [[218], [365], [506], [674]];
  H.forEach((x, i) => { s += arrowOn(S, [x, y], A[i][0], { h: 17 }); });
  s += L([266, y], [441, 62]) + arrowOn([266, y], [441, 62], 362, { h: 17 }) + head(266, y, 441, 62, { h: 17 });
  s += L([426, y], [627, 106]) + head(426, y, 627, 106, { h: 17 });
  s += line(580, y, 730, y, { w: 2.6 }) + head(580, y, 706, y, { h: 17 });
  const m = (x, ex) => [ex, y + (ex - x) * (y - S[1]) * -1 / (x - S[0])];
  const r1 = m(266, 378), r2 = m(426, 615), r4 = m(732, 900);
  for (const [x, e] of [[266, r1], [426, r2], [732, r4]]) s += L([x, y], e) + head(x, y, ...e, { h: 17 });
  s += K.angle([266, y], [266, 180], [441, 62], 36) + K.angle([426, y], [426, 180], [627, 106], 28);
  s += K.angle([266, y], [266, 280], S, 44) + K.angle([266, y], [266, 280], r1, 58) + K.angle([426, y], [426, 280], S, 34) + K.angle([426, y], [426, 280], r2, 27) + K.angle([580, y], [580, 280], S, 24) + K.angle([732, y], [732, 280], S, 27) + K.angle([732, y], [732, 280], r4, 24);
  s += K.right([580, y], [580, 180], [730, y], 22);
  s += text("*r*", 288, 165) + text("*r*^1", 451, 184) + text("*r*=90°", 652, 192) + text("*i*", 251, 282) + text("*i*^1", 405, 279) + text("*i*_c", 552, 265) + text("*i* > *i*_c", 688, 283);
  const b = (t, x, yy) => text(t, x, yy, { b: true });
  s += b("Refracted Rays", 583, 43) + b("Air", 57, 111) + b("Medium 1", 871, 196) + b("Water", 78, 272) + b("Light", 80, 385) + b("source", 88, 423) + b("Partial reflection", 612, 384) + b("Total internal", 857, 314) + b("reflection", 823, 347) + b("Medium 2", 868, 421);
  s += circ(150, 433, 6, { fill: F.orange });
  await save(s);
}
// 2230 rainbow
{
  start("b2230", 617, 378, { fs: 30, sw: 2 });
  const R = "#dc2626", V = "#5b21b6";
  let s = circ(406, 182, 123, { fill: F.sky, edge: false });
  s += line(11, 33, 321, 91, { c: "#eab308", w: 4 });
  s += path("M324 90L522 141L339 288L129 327", { c: R, w: 3.4 });
  s += path("M321 92L526 188L305 263L98 278", { c: V, w: 3.4 });
  const chev = (a, b, x) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d, y = a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]), q = (k) => [x - ux * 15 - uy * k, y - uy * 15 + ux * k]; return poly([q(10), [x, y], q(-10)], { open: true, w: 2 }); };
  s += chev([11, 33], [321, 91], 190) + chev([305, 263], [98, 278], 203) + chev([339, 288], [129, 327], 235);
  s += line(531, 165, 559, 322, { w: 2.4 });
  const b = (t, x, y, o = {}) => text(t, x, y, { b: true, ...o });
  s += b("Sunlight", 161, 30) + b("Water droplet", 177, 170) + b("Internal reflection", 476, 343);
  s += b("Refraction and dispersion", 455, 28, { s: 23 }) + line(400, 44, 328, 87, { w: 1.5 });
  s += b("Refraction", 222, 356, { s: 23 }) + line(280, 346, 335, 294, { w: 1.5 });
  s += b("Violet", 62, 278, { c: V, s: 25 }) + b("Red", 103, 329, { c: R, s: 25 });
  await save(s);
}
// 2231 sex determination
{
  start("b2231", 572, 405, { fs: 28, sw: 2 });
  const face = (cx, woman) => {
    let s = "";
    if (woman) s += circ(cx + 40, 74, 17, { fill: "#374151" }) + path(`M${cx - 40} 65C${cx - 46} 2 ${cx + 46} 2 ${cx + 40} 65Z`, { fill: "#374151" });
    s += oval(cx, 58, 31, 40, { fill: "#fde7d3" });
    s += woman ? path(`M${cx - 31} 55C${cx - 32} 8 ${cx + 32} 8 ${cx + 31} 55C${cx + 22} 32 ${cx + 6} 26 ${cx} 22C${cx - 6} 26 ${cx - 22} 32 ${cx - 31} 55Z`, { fill: "#374151" }) + dot(cx, 36, { r: 3, c: "#b91c1c" }) : path(`M${cx - 33} 58C${cx - 40} 5 ${cx + 40} 5 ${cx + 33} 58C${cx + 28} 38 ${cx + 22} 30 ${cx + 14} 28C${cx} 36 ${cx - 20} 34 ${cx - 27} 38Z`, { fill: "#374151" });
    s += dot(cx - 11, 55, { r: 3 }) + dot(cx + 11, 55, { r: 3 }) + path(`M${cx} 58L${cx - 4} 72L${cx + 2} 73`) + path(`M${cx - 10} 82Q${cx} 88 ${cx + 10} 82`);
    return s;
  };
  let s = face(143, false) + face(455, true);
  s += text("Father (44 + XY)", 143, 118, { s: 22 }) + text("Mother (44 + XX)", 455, 118, { s: 22 });
  s += text("Sperms", 136, 158) + text("Oocytes", 464, 158) + text("(22 + X) or (22 + Y)", 160, 210) + text("(22 + X)", 456, 210);
  for (const [a, b, c, d] of [[114, 233, 213, 348], [328, 233, 422, 335], [471, 243, 231, 335], [484, 249, 450, 343]]) s += line(a, b, c, d, { w: 3.4, arrow: "end", h: 19 });
  s += text("Girl", 82, 370, { b: true }) + text("(44 + XX)", 185, 370) + text("Boy", 355, 370, { b: true }) + text("(44 + XY)", 454, 370);
  await save(s);
}
