import { start, save, text, line, poly, path, circ, dot, rect, head, ring, bond, g, F, INK } from "./kit.mjs";
const A = (x1, y1, x2, y2, o = {}) => line(x1, y1, x2, y2, { arrow: "end", h: 11, ...o });

// 2294 four phenols
{
  start("b2294", 338, 361, { fs: 20, sw: 1.8 });
  const mol = (n, cx, cy, lx, top, bot, o = {}) => {
    const R = ring(cx, cy, 35.5, 6, 90, { dbl: [1, 3, 5] });
    let s = R.svg + line(cx, cy - 35.5, cx, cy - 59) + line(cx, cy + 35.5, cx, cy + 60);
    s += text(top, cx - 7.5, cy - 70, { a: "start" }) + text(bot, o.bx ?? cx - 7.5, cy + 72, { a: "start" });
    if (o.plus) s += text("+", cx - 11, cy + 64, { b: true, s: 17 });
    return s + text(n, lx, cy + 7);
  };
  let s = mol("(1)", 87, 47, 18, "OH", "CONH_2") + mol("(2)", 301, 47, 232, "OH", "NO_2") + mol("(3)", 89, 240, 18, "OH", "CN") + mol("(4)", 301, 235, 232, "OH", "NH_3", { plus: true });
  await save(g(s, { y: 34 }));
}

// 2295 toluene sequence
{
  start("b2295", 466, 175, { fs: 17.5, sw: 1.7 });
  let s = ring(33, 42, 31.5, 6, 90, { dbl: [0, 2, 4] }).svg + line(60.3, 26.2, 80, 15) + text("CH_3", 81, 13, { a: "start" });
  s += A(116, 47, 196, 47) + text("Cl_2/h*ν*", 156, 31) + text("excess", 151, 64) + text("P", 208, 46);
  s += A(219, 49, 316, 49) + text("H_2O", 266, 31) + text("373 K", 263, 66) + text("Q", 327, 48);
  s += A(328, 67, 328, 147) + text("HNO_3/H_2SO_4", 336, 91, { a: "start" }) + text("273−283 K", 336, 118, { a: "start" }) + text("R", 327, 161);
  await save(s);
}

// 2296 p-methylacetophenone
{
  start("b2296", 468, 84, { fs: 16, sw: 1.6 });
  let s = ring(82, 41, 28, 6, 90, { dbl: [0, 2, 4] }).svg;
  s += line(106.2, 27, 124, 17) + text("COCH_3", 125, 14, { a: "start" }) + line(57.8, 55, 42, 63.5) + text("H_3C", 40, 69, { a: "end" });
  s += A(177, 44, 321, 44) + text("KMnO_4/KOH", 247, 27) + text("A", 330, 43) + A(340, 44, 447, 44) + text("dil.H_2SO_4", 393, 29) + text("B", 457, 43);
  await save(s);
}

// 2297 NaBH4 reduction and four products
{
  start("b2297", 430, 868, { fs: 22, sw: 2 });
  const hex = (cx, cy) => { const R = ring(cx, cy, 41.5, 6, 90, {}); return R; };
  const me = (cx, cy) => line(cx + 36, cy + 20.8, cx + 62, cy + 35) + text("CH_3", cx + 63, cy + 37, { a: "start" });
  const oh = (cx, cy) => line(cx, cy - 41.5, cx, cy - 63) + text("OH", cx - 8, cy - 76, { a: "start" });
  const side = (cx, cy) => line(cx + 36, cy - 20.8, cx + 62, cy - 36);
  const C = (x, y) => text("C", x, y);
  const dblUp = (x, y) => line(x - 3.5, y - 12, x - 3.5, y - 36) + line(x + 3.5, y - 12, x + 3.5, y - 36) + text("O", x, y - 49);
  // reactant
  let s = hex(49, 103).svg + line(45.5, 61.5, 45.5, 39) + line(52.5, 61.5, 52.5, 39) + text("O", 49, 26) + side(49, 103) + me(49, 103);
  s += text("CH_2", 114, 66, { a: "start" }) + line(160, 66, 179, 66) + C(188, 66) + dblUp(188, 66) + line(197, 66, 213, 66) + text("OCH_3", 215, 66, { a: "start" });
  s += A(292, 67, 402, 67) + text("NaBH_4", 344, 52) + text("C_2H_5OH", 344, 84) + text("?", 419, 67);
  // (1)
  s += hex(73, 279).svg + oh(73, 279) + side(73, 279) + me(73, 279);
  s += text("CH_2", 137, 243, { a: "start" }) + line(184, 243, 205, 243) + C(215, 243) + dblUp(215, 243) + line(224, 243, 237, 243) + text("OCH_3", 239, 243, { a: "start" }) + text("(1)", 17, 259, { s: 17 });
  // (2)
  s += hex(83, 458).svg + oh(83, 458) + side(83, 458) + me(83, 458);
  s += text("CH_2", 146, 421, { a: "start" }) + line(192, 421, 213, 421) + C(223, 421) + line(223, 408, 223, 387) + text("H", 223, 372) + line(223, 434, 223, 456) + text("OH", 213, 471, { a: "start" }) + line(233, 421, 246, 421) + text("OCH_3", 248, 421, { a: "start" }) + text("(2)", 17, 439, { s: 17 });
  // (3)
  s += hex(73, 629).svg + line(69.5, 587.5, 69.5, 565) + line(76.5, 587.5, 76.5, 565) + text("O", 73, 551) + side(73, 629) + me(73, 629);
  s += text("CH_2", 137, 589, { a: "start" }) + line(184, 589, 199, 589) + text("CH_2", 201, 589, { a: "start" }) + line(247, 589, 262, 589) + text("OH", 265, 589, { a: "start" }) + text("(3)", 17, 614, { s: 17 });
  // (4)
  s += hex(78, 810).svg + oh(78, 810) + side(78, 810) + me(78, 810);
  s += text("CH_2", 141, 771, { a: "start" }) + line(187, 771, 206, 771) + C(216, 771) + line(216, 758, 216, 737) + text("H", 216, 722) + line(216, 784, 216, 806) + text("OH", 206, 821, { a: "start" }) + line(226, 771, 240, 771) + text("CH_3", 242, 771, { a: "start" }) + text("(4)", 17, 789, { s: 17 });
  await save(s);
}

// 2298 Etard reaction and four intermediates
{
  const W = 458;
  start("b2298", W, 886, { fs: 20, sw: 1.8 });
  const small = (cx, cy) => ring(cx, cy, 27.5, 6, 90, { dbl: [1, 3, 5], w: 1.7 }).svg;
  let s = small(35, 59) + line(58.8, 45.3, 75, 36) + text("CH_3", 76, 34, { a: "start", s: 17 });
  s += text("+ CrO_2Cl_2", 146, 59, { s: 17 }) + A(192, 59, 240, 59, { h: 9 }) + text("CS_2", 213, 45, { s: 14 }) + text("X", 253, 59, { s: 18 }) + text("H_3O^+", 292, 45, { s: 14 }) + A(269, 59, 320, 59, { h: 9 });
  s += small(363, 59) + line(386.8, 45.3, 402, 37) + text("C", 411, 31, { s: 17 }) + line(407.5, 21, 407.5, 5) + line(414.5, 21, 414.5, 5) + text("O", 411, -5, { s: 17 }) + line(418, 36, 435, 45) + text("H", 445, 48, { s: 17 });
  const big = (cx, cy, r, w) => ring(cx, cy, r, 6, 90, { dbl: [1, 3, 5], w }).svg;
  const side = (cx, cy, r, x, y, w) => line(cx + r * 0.866, cy - r / 2, x, y, { w });
  // (1)
  s += big(135, 257, 80, 4) + side(135, 257, 80, 249, 192, 4) + text("CH", 292, 180, { s: 43 }) + line(334, 160, 377, 136, { w: 4 }) + line(338, 188, 381, 211, { w: 4 }) + text("Cl", 416, 128, { s: 43 }) + text("H", 415, 214, { s: 43 }) + text("(1)", 17, 232, { s: 17 });
  // (2)
  s += big(98, 447, 58, 3) + side(98, 447, 58, 177, 403, 3) + text("CH(OCrOHCl_2)_2", 185, 395, { a: "start", s: 31 }) + text("(2)", 17, 445, { s: 17 });
  // (3)
  s += big(99, 606, 58, 3) + side(99, 606, 58, 182, 561, 3) + text("CH(OCOCH_3)_2", 191, 553, { a: "start", s: 31 }) + text("(3)", 17, 604, { s: 17 });
  // (4)
  s += big(103, 801, 59, 3) + side(103, 801, 59, 186, 753, 3) + text("CH", 220, 743, { s: 32 }) + line(251, 729, 283, 712, { w: 3 }) + line(251, 747, 285, 764, { w: 3 }) + text("Cl", 309, 703, { s: 32 }) + text("Cl", 312, 768, { s: 32 }) + text("(4)", 17, 779, { s: 17 });
  await save(g(s, { y: 16 }));
}

// 2299 match the list
{
  start("b2299", 462, 592, { fs: 17, sw: 1.8 });
  let s = "";
  for (const [y0, y1] of [[1, 126], [129, 217], [221, 406], [410, 586]]) for (const [x, w] of [[2, 28], [33, 282], [318, 29], [350, 108]]) s += rect(x, y0, w, y1 - y0, { c: "#9ca3af", w: 1.2 });
  s += text("(a)", 15.5, 62, { s: 15 }) + text("(b)", 15.5, 172, { s: 15 }) + text("(c)", 15.5, 312, { s: 15 }) + text("(d)", 15.5, 498, { s: 15 });
  s += text("(i)", 332.5, 62, { s: 15 }) + text("(ii)", 332.5, 173, { s: 15 }) + text("(iii)", 332.5, 312, { s: 14 }) + text("(iv)", 332.5, 498, { s: 15 });
  const R = (t, y) => text(t, 355, y, { a: "start", s: 15.5 });
  s += R("Hell-", 30) + R("Volhard-", 50) + R("Zelinsky", 71) + R("reaction", 91) + R("Gattermann-", 153) + R("Koch", 173) + R("reaction", 193) + R("Haloform", 303) + R("reaction", 323) + R("Esterification", 498);
  s += ring(88, 53, 44, 6, 90, { dbl: [1, 3, 5], w: 2.4 }).svg + A(150, 53, 308, 53, { w: 2.4, h: 14 }) + text("CO, HCl", 213, 37) + text("Anhyd. AlCl_3/", 222, 75) + text("CuCl", 272, 99);
  const L = (x1, x2, y) => line(x1, y, x2, y, { w: 2 });
  s += text("R", 55, 192, { s: 22 }) + L(66, 87, 191) + text("C", 98, 192, { s: 22 }) + L(109, 130, 191) + text("CH_3 + NaOX", 132, 192, { a: "start", s: 21 }) + A(279, 192, 308, 192, { h: 9 });
  s += line(95, 178, 95, 160, { w: 2 }) + line(101, 178, 101, 160, { w: 2 }) + text("O", 98, 146, { s: 22 });
  s += text("R", 60, 248, { s: 30 }) + L(73, 106, 248) + text("CH_2", 146, 248, { s: 30 }) + L(179, 211, 248) + text("OH", 243, 248, { s: 30 });
  s += text("+R′ COOH", 50, 298, { a: "start", s: 30 }) + text("Conc. H_2SO_4", 58, 355, { a: "start", s: 24 }) + A(57, 381, 238, 381, { w: 2.6, h: 15 });
  s += text("R", 60, 442, { s: 30 }) + L(73, 106, 442) + text("CH_2COOH", 118, 442, { a: "start", s: 30 }) + text("(i) X_2/Red P", 59, 501, { a: "start", s: 24 }) + A(59, 529, 248, 529, { w: 2.6, h: 15 }) + text("(ii) H_2O", 60, 558, { a: "start", s: 24 });
  await save(s);
}

// 2300 amines
{
  start("b2300", 222, 341, { fs: 17, sw: 1.7 });
  const ar = (cx, cy) => ring(cx, cy, 31.5, 6, 90, {}).svg + circ(cx, cy, 13);
  let s = text("(1)", 18, -16) + text("(C_2H_5)_3N", 50, -16, { a: "start" });
  s += ar(78, 92) + ar(187, 92) + line(105.3, 76, 125, 65) + line(159.7, 76, 140, 65) + text("N", 132.5, 61) + line(132.5, 50, 132.5, 26) + text("H", 132.5, 14) + text("(2)", 18, 95);
  s += ar(78, 176) + line(105.3, 160, 122, 151) + text("N(CH_3)_2", 125, 147, { a: "start" }) + text("(3)", 18, 178);
  s += ar(134, 260) + line(161.3, 244, 179, 234) + text("NH_2", 181, 230, { a: "start" }) + line(106.7, 276, 89, 286) + text("H_3C", 86, 292, { a: "end" }) + text("(4)", 18, 274);
  await save(g(s, { y: 36 }));
}

// 2301 three anilines
{
  start("b2301", 418, 197, { fs: 18, sw: 1.7 });
  const mol = (cx) => ring(cx, 69, 33, 6, 90, {}).svg + circ(cx, 69, 19.5) + line(cx, 36, cx, 16) + text("NH_2", cx - 7, 4, { a: "start" });
  const down = (cx, t) => line(cx, 102, cx, 123) + text(t, cx - 7, 137, { a: "start" });
  let s = mol(36) + line(64.6, 85.5, 81, 95) + text("OCH_3", 83, 104, { a: "start" }) + mol(213) + down(213, "CN") + mol(380) + down(380, "CH_3");
  s += text("(I)", 29, 166) + text("(II)", 216, 166) + text("(III)", 392, 166);
  await save(g(s, { y: 13 }));
}

// 2302 four compounds with lone pairs
{
  start("b2302", 430, 540, { fs: 29, sw: 2.6 });
  const T = (t, x, y, s) => text(t, x, y, { a: "start", s });
  const L = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { w: 3 });
  const lp = (x1, x2, y) => dot(x1, y, { r: 4.2 }) + dot(x2, y, { r: 4.2 });
  let s = T("CH_3", 38, 78, 29) + T("CH_2", 122, 31, 29) + text("N", 212, 75, { s: 29 }) + lp(206, 219, 55) + T("CH_2", 265, 31, 29) + T("CH_3", 345, 78, 29) + T("CH_3", 196, 147, 29);
  s += L(88, 70, 119, 53) + L(172, 58, 197, 73) + L(232, 70, 262, 54) + L(315, 55, 342, 72) + L(212, 93, 212, 121) + text("(1)", 15, 88, { s: 20 });
  s += T("CH_3", 39, 261, 29) + T("CH_2", 122, 214, 29) + T("NO_2", 201, 259, 29) + lp(206, 219, 238) + L(88, 252, 119, 235) + L(172, 240, 197, 255) + text("(2)", 15, 239, { s: 20 });
  s += T("CH_3", 38, 377, 29) + T("CH_2", 122, 329, 29) + T("NH", 201, 376, 29) + lp(206, 219, 354) + T("CH_3", 279, 355, 29) + L(88, 368, 119, 351) + L(172, 356, 197, 371) + L(251, 371, 277, 356) + text("(3)", 15, 350, { s: 20 });
  s += T("CH_3", 43, 512, 39) + T("CH_2", 149, 444, 39) + T("NH_2", 262, 510, 39) + lp(278, 295, 477) + L(114, 496, 160, 470) + L(231, 476, 267, 498) + text("(4)", 15, 480, { s: 20 });
  await save(s);
}

// 2303 diazonium sequence
{
  start("b2303", 446, 126, { fs: 13.5, sw: 1.4 });
  const mol = (cx, top, br = [[-1, 1]]) => {
    let s = ring(cx, 64, 25, 6, 90, { dbl: [1, 3, 5] }).svg;
    if (top) s += line(cx, 39, cx, 25);
    return s + line(cx - 21.7, 51.5, cx - 34, 44.4) + line(cx + 21.7, 51.5, cx + 34, 44.4) + line(cx, 89, cx, 104) + text("Br", cx, 113);
  };
  let s = mol(58, true) + text("NH_2", 69, 14) + text("Br", 13, 40) + text("Br", 104, 43);
  s += mol(246, true) + text("N_2^{+}Cl^{−}", 258, 13) + text("Br", 201, 40) + text("Br", 292, 43);
  s += mol(383, false) + text("Br", 338, 41) + text("Br", 429, 44);
  s += A(111, 64, 202, 64, { h: 9 }) + text("NaNO_2, HCl", 155, 54, { s: 12 }) + text("0-5°C", 149, 74, { s: 12 }) + A(292, 64, 338, 64, { h: 9 }) + text("R", 312, 53);
  await save(s);
}
