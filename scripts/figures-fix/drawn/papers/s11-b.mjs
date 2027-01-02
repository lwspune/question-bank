import { start, save, text, lines, line, poly, path, curve, oval, circ, dot, rect, head, arc, on, F, INK, GREY } from "./kit.mjs";

// 2287 three pathways
{
  start("b2287", 413, 120, { fs: 12.5, sw: 1.1 });
  const A = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { arrow: "end", h: 7 });
  let s = rect(87, 28, 63, 46, { fill: F.blue }) + rect(189, 28, 63, 46, { fill: F.green }) + rect(292, 28, 63, 46, { fill: F.yellow });
  s += text("Pathway A", 118.5, 52, { s: 11.5 }) + text("Pathway B", 220.5, 52, { s: 11.5 }) + text("Pathway C", 323.5, 52, { s: 11.5 });
  s += text("Glucose", 26, 54) + A(52, 54, 87, 54);
  const bend = (d, tx, ty, fx, fy) => path(d) + head(fx, fy, tx, ty, { h: 7 });
  s += text("1", 63.5, 8) + bend("M64 15V30Q64 39 74 39H82", 87, 39, 80, 39);
  s += text("5", 167, 8) + bend("M167 15V30Q167 39 177 39H184", 189, 39, 182, 39);
  s += text("9", 257, 8) + bend("M258 15V33Q258 40 266 40H287", 292, 40, 285, 40);
  s += text("10", 274, 8) + bend("M271 15V25Q271 32 279 32H287", 292, 32, 285, 32);
  s += line(150, 54, 161, 54) + text("2", 168, 53) + A(175, 54, 189, 54);
  s += line(252, 47, 263, 47) + text("6", 269.5, 46) + A(276, 47, 292, 47);
  s += line(252, 56, 263, 56) + text("7", 269.5, 57) + A(276, 56, 292, 56);
  s += line(277, 63, 292, 63, { arrow: "end", h: 7 }) + path("M150 63H177V109H218") + text("3", 226, 109) + path("M234 109H278V63H285");
  s += bend("M150 69H160Q169 69 169 78V86", 169, 92, 169, 84) + text("4", 169, 102);
  s += bend("M252 69H262Q272 69 272 79V86", 272, 92, 272, 84) + text("8", 272, 102);
  s += A(356, 51, 395, 51) + text("11", 407, 51);
  s += bend("M356 65H365Q375 65 375 75V81", 375, 87, 375, 79) + text("12", 376, 98);
  await save(s);
}

// 2288 glycolysis steps
{
  start("b2288", 218, 271, { fs: 14, sw: 1.3 });
  const both = (y1, y2) => line(103.5, y1, 103.5, y2) + path(`M103.5 ${y1}L97.5 ${y1 + 11}`) + line(111, y1, 111, y2) + path(`M111 ${y2}L117 ${y2 - 11}`);
  const ring = (t, x, y, r) => circ(x, y, r, { fill: F.blue }) + text(t, x, y, { s: 14 });
  let s = text("Glucose-6-phosphate", 123.5, 15);
  s += both(28, 75) + ring("(i)", 87, 51, 15) + text("Mg^{2+}", 136, 52);
  s += text("Fructose-6-phosphate", 115, 93);
  s += line(108, 113, 108, 162, { arrow: "end", h: 10 }) + path("M119 115Q108 125 108 137Q109 154 120 160") + head(112, 156, 126, 163, { h: 10 }) + ring("(ii)", 89, 134, 18);
  s += text("ATP", 138, 117) + text("Mg^{2+}", 133, 137) + text("ADP", 147, 165);
  s += text("Fructose - 1, 6 - biphosphate", 113, 179, { s: 13.4 });
  s += both(193, 240) + ring("(iii)", 86, 215, 17);
  s += text("Glyceraldehyde-3-phosphate", 109, 255, { s: 13.6 });
  await save(s);
}

// 2289 citric acid cycle
{
  start("b2289", 491, 292, { fs: 17.5, sw: 1.4 });
  const cx = 207, cy = 166, r = 83;
  const solid = (a, b) => arc(cx, cy, r, a, b, { w: 2 });
  const dotted = (a, b) => arc(cx, cy, r, a, b, { w: 2.4, dash: "0.5 6" });
  let s = solid(83, 145) + solid(162, 207) + dotted(32, 67) + dotted(-76, 18) + dotted(-133, -90);
  // B, C, D, E, A sit in the gaps of the circle
  s += text("B", 229, 83) + text("C", 281, 131) + text("D", 217, 250) + text("E", 142, 213) + text("A", 137, 130);
  const h = 11;
  const A = (d, x1, y1, x2, y2) => path(d, { w: 1.7 }) + head(x1, y1, x2, y2, { h });
  s += text("Acetyl coenzyme A", 154, 15, { s: 18 }) + text("(2C)", 154, 40, { s: 18 });
  s += A("M160 50Q164 74 178 86", 170, 80, 181, 89);
  s += A("M236 91Q256 90 265 68", 262, 75, 267, 62) + text("CO_2", 284, 55);
  s += text("NAD^+", 307, 80) + A("M280 81Q262 88 260 99Q260 106 279 105", 270, 105, 288, 104.5) + text("NADH+H^+", 341, 104);
  s += A("M292 163Q316 166 326 154", 322, 158, 330, 150) + text("CO_2", 350, 147);
  s += text("NAD^+", 344, 176) + A("M313 171Q292 174 289 184Q288 197 306 198", 298, 198, 316, 198) + text("NADH+H^+", 369, 203);
  s += text("GDP", 325, 224) + A("M305 219Q286 211 278 219Q275 229 288 239", 282, 234, 294, 243) + text("GTP", 311, 252);
  s += text("FADH_2", 116, 273) + text("FAD", 182, 275) + A("M168 262Q174 236 162 238Q152 240 142 255", 148, 246, 139, 260);
  s += text("NADH+H^+", 53, 152) + text("NAD^+", 73, 187) + A("M101 181Q126 180 124 168Q122 156 103 155", 113, 155, 96, 156);
  s += text("CITRIC ACID CYCLE", 207, 164, { s: 13.5 });
  await save(s);
}

// 2290 ATP synthesis
{
  start("b2290", 192, 170, { fs: 16, sw: 1.5 });
  let s = rect(52, 0, 45, 170, { fill: F.orange, edge: false });
  s += path("M54 45C54 31 64 24 75 24C87 24 97 31 97 45V53H116C121 39 132 30 146 30C166 30 181 46 181 66C181 86 166 102 146 102C132 102 120 96 116 84H97V94C97 106 88 115 76 115C64 115 54 106 54 94Z", { fill: F.sky });
  s += line(34, 68.5, 189, 68.5, { arrow: "end", h: 9 }) + text("2H^+", 17, 69);
  s += line(146.5, 118, 146.5, 4) + path("M141 13L146.5 4L152 13") + line(146.5, 118, 139, 122) + line(146.5, 118, 154, 122);
  s += text("ADP", 125, 132) + text("Pi", 167, 127);
  s += text("B", 76, 100) + text("C", 134, 89) + text("A", 36, 155) + line(45, 155, 52, 155);
  await save(s);
}

// 2291 anaerobic respiration
{
  start("b2291", 214, 248, { fs: 11.8, sw: 1.1 });
  const h = 7;
  const dbl = (y1, y2, x = 27) => poly([[x - 3, y1], [x - 3, y2 - 8], [x - 7, y2 - 8], [x, y2], [x + 7, y2 - 8], [x + 3, y2 - 8], [x + 3, y1]], { open: true, fill: F.white });
  let s = text("Glucose", 27, 13) + dbl(22, 40) + dbl(46, 65) + text("A", 27, 73);
  s += line(27, 82, 27, 142, { arrow: "end", h }) + path("M43 100C31 103 27 111 27 120C27 132 40 137 49 138") + head(40, 137.5, 56, 138.5, { h });
  s += text("NAD^+", 78, 100) + text("NADH+H^+", 90, 138) + text("B", 27, 155) + dbl(175, 194) + dbl(200, 219) + text("C", 27, 229);
  // wide arrow to pyruvic acid
  const a = [63, 232], b = [119, 174], d = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d;
  const Q = (t, w) => [a[0] + ux * t - uy * w, a[1] + uy * t + ux * w];
  s += poly([Q(0, -4), Q(d - 14, -4), Q(d - 14, -10), Q(d, 0), Q(d - 14, 10), Q(d - 14, 4), Q(0, 4)], { open: true, fill: F.white });
  s += text("Pyruvic", 137, 165) + text("acid", 137, 179);
  s += line(137, 156, 137, 88, { arrow: "end", h }) + text("E", 137, 79);
  s += path("M148 97C141 101 137 105 137 112C137 122 143 127 149 128") + head(143, 126, 155, 130, { h });
  s += text("NADH+H^+", 178, 100) + text("NAD^+", 173, 133);
  s += line(132, 187, 138.5, 205, { arrow: "end", h }) + line(140.5, 209, 146.5, 228, { arrow: "end", h }) + text("D", 148.5, 237);
  s += path("M155 187C148 190 143.5 197 143.5 203C143.5 214 150 219 156 220") + head(150, 219, 162, 221, { h });
  s += text("NADH+H^+", 187, 185, { s: 11 }) + text("NAD^+", 179, 220);
  await save(s);
}

// 2292 interrelation of metabolic pathways
{
  start("b2292", 266, 320, { fs: 10.4, sw: 1 });
  const h = 6.5;
  const A = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { arrow: "end", h });
  const B = (x, y, w, hh, fill = F.blue) => rect(x, y, w, hh, { fill, w: 1.3 });
  let s = B(16, 10, 34, 23, F.yellow) + text("A", 33, 22, { s: 12 }) + B(94, 13, 82, 22) + text("Carbohydrates", 135, 24.5) + B(201, 14, 35, 21, F.yellow) + text("C", 218.5, 25, { s: 12 });
  s += A(33, 33, 33, 46) + A(138, 35, 138, 49) + A(218, 35, 218, 50);
  s += text("Fatty", 17, 56) + text("acids", 17, 68) + text("+", 35, 63) + text("Glycerol", 63, 64);
  s += B(91, 49, 93, 31) + text("Monosaccharides", 137.5, 58) + text("E.g. Glucose", 137.5, 71);
  s += B(191, 50, 68, 27) + text("Amino acids", 225, 64);
  s += A(138, 80, 138, 92) + text("Glucose-6-Phosphate", 140, 101) + A(138, 108, 138, 121);
  s += text("Fructose 1, 6 bis-Phosphate", 140, 130) + A(138, 138, 138, 151);
  s += text("Glyceraldehyde", 166, 160) + text("3-phosphate", 166, 173);
  s += B(50, 157, 34, 23, F.yellow) + text("B", 67, 169, { s: 12 });
  s += line(91, 165, 127, 165) + line(127, 165, 120, 161) + line(91, 171.5, 127, 171.5) + line(91, 171.5, 98, 175.5);
  s += A(69, 74, 69, 156) + A(162, 181, 162, 196) + text("Pyruvic acid", 156, 205);
  s += line(220, 77, 220, 205) + A(220, 205, 188, 205) + A(160, 212, 160, 228);
  s += B(142, 229, 35, 21, F.yellow) + text("D", 159.5, 240, { s: 12 });
  s += line(31, 75, 31, 241) + A(31, 241, 141, 241);
  s += A(158, 250, 158, 264) + oval(158, 280, 26, 16, { fill: F.green, w: 1.3 }) + text("Kreb's", 158, 274) + text("cycle", 158, 286);
  s += A(143, 293, 134, 304) + A(173, 293, 182, 304) + text("H_2O", 127, 309) + text("CO_2", 188, 309);
  await save(s);
}

// 2293 four chemiosmosis diagrams
{
  start("b2293", 227, 353, { fs: 13, sw: 1.4 });
  const h = 7;
  const unit = (x, y0, y1, y, cx, o) => {
    let s = rect(x, y0, 18, y1 - y0, { fill: F.orange });
    s += circ(cx, y, 15, { fill: F.sky });
    s += path(`M${x + 5} ${y - 13}H${x + 12}V${y - 5}H${cx - 14}M${x + 5} ${y - 13}V${y + 13}H${x + 12}V${y + 5}H${cx - 14}`);
    s += o.right ? line(o.x1, y, o.x2, y, { arrow: "end", h }) : line(o.x2, y, o.x1, y, { arrow: "end", h });
    s += path(`M${cx + 23} ${y - 14}C${cx + 13} ${y - 10} ${cx + 13} ${y + 6} ${cx + 21} ${y + 12}`) + head(cx + 16, y + 8, cx + 27, y + 16, { h });
    return s;
  };
  let s = unit(65, 9, 65, 38, 119, { x1: 57, x2: 152, right: true });
  s += text("(1)", 16, 47) + text("2e^−", 44, 33) + text("2e^−", 162, 39) + text("OC", 51, 55) + text("IM", 74, 76) + text("M", 119, 63) + text("ADP + iP", 180, 20) + text("ATP", 163, 55);
  s += unit(61, 96, 151, 125, 115, { x1: 52, x2: 141 });
  s += text("(2)", 16, 137) + text("2e^−", 40, 118) + text("2e^−", 154, 125) + text("OC", 47, 141) + text("IM", 70, 161) + text("M", 115, 150) + text("ADP + iP", 176, 108) + text("ATP", 157, 141);
  s += unit(74, 183, 237, 212, 128, { x1: 65, x2: 153, right: true });
  s += text("(3)", 16, 220) + text("2H^+", 50, 208) + text("2H^+", 166, 213) + text("OC", 59, 228) + text("IM", 83, 248) + text("M", 128, 236) + text("ADP + iP", 190, 194) + text("ATP", 170, 229);
  s += unit(70, 275, 329, 304, 123, { x1: 61, x2: 147 });
  s += text("(4)", 16, 304) + text("2H^+", 45, 299) + text("2H^+", 163, 304) + text("OC", 55, 320) + text("IM", 80, 339) + text("M", 124, 328) + text("ADP + iP", 185, 286) + text("ATP", 165, 322);
  await save(s);
}
