import * as K from "./kit.mjs";
const { start, save, line, poly, path, rect, circ, oval, dot, curve, text, right, arc, F, INK, BLUE, GREEN, GREY } = K;
const cap = (s, x, y, fs) => text(s, x, y, { s: fs });
const B = { c: BLUE };
const both = (x1, y1, x2, y2, o = {}) => line(x1, y1, x2, y2, { arrow: "both", h: 14, ...o });
const half = (cx, cy, rx, ry, up, o = {}) => path(`M${cx - rx} ${cy}A${rx} ${ry} 0 0 ${up ? 1 : 0} ${cx + rx} ${cy}`, o);

{ // 30
  start("b30", 385, 331, { fs: 27, sw: 3 });
  const A = [48, 50], Bp = [48, 223], C = [345, 223];
  await save(poly([A, C, Bp], B) + right(Bp, A, C, 14, B) + arc(345, 223, 60, 150, 180, B) + text("A", 49, 33) + text("B", 27, 224) + text("C", 362, 224) + text("20 m", 218, 115) + text("30°", 250, 201) + cap("Fig. 9.11", 192, 296, 27));
}
{ // 31
  start("b31", 559, 436, { fs: 28, sw: 2.6 });
  const A = [506, 52], D = [43, 319], C = [352, 319];
  const deck = (y, w, h) => rect(506 - w / 2, y, w, h, { rx: 5, fill: F.sky, w: 2 }) + [-2, -1, 0, 1, 2].map((k) => rect(506 + k * w * 0.18 - 3, y + h / 2 - 4, 6, 8, { fill: "white", w: 1.4 })).join("");
  let body = rect(497, 118, 19, 158, { fill: F.sky }) + rect(473, 280, 68, 40, { fill: F.sky }) + oval(507, 280, 34, 9, { fill: F.blue }) + rect(497, 258, 19, 24, { fill: F.sky })
    + rect(498, 304, 16, 24, { fill: "white" }) + rect(499, 62, 13, 22, { fill: F.sky }) + deck(80, 32, 18) + deck(97, 42, 18) + deck(113, 68, 20);
  body += line(506, 52, 506, 319, { w: 2 }) + line(...D, 473, 319) + line(...D, ...A) + line(...C, ...A) + arc(...D, 68, 0, 30) + arc(...C, 45, 0, 60);
  body += line(197 - 45, 340, 45, 340, { arrow: "end", h: 14 }) + line(218, 340, 319, 340, { arrow: "end", h: 14 }) + text("20m", 185, 340);
  await save(body + text("A", 508, 36) + text("B", 507, 356) + text("C", 352, 340) + text("D", 25, 320) + text("30°", 138, 300) + text("60°", 420, 292) + cap("Fig. 9.12", 276, 402, 30));
}
{ // 32
  start("b32", 791, 591, { fs: 33, sw: 2.6 });
  const E = [55, 445];
  const balloon = (x) => path(`M${x} 35C${x + 5} 35 ${x + 5} 42 ${x + 10} 43C${x + 24} 48 ${x + 33} 60 ${x + 33} 73C${x + 33} 90 ${x + 18} 102 ${x + 10} 118H${x - 10}C${x - 18} 102 ${x - 33} 90 ${x - 33} 73C${x - 33} 60 ${x - 24} 48 ${x - 10} 43C${x - 5} 42 ${x - 5} 35 ${x} 35Z`, { fill: F.sky })
    + [-24, -16, -8, 0, 8, 16, 24].map((k) => oval(x + k, 82, 4.5, 13, { w: 1.4 })).join("") + line(x - 24, 97, x + 24, 97, { w: 1.4 }) + poly([[x - 10, 118], [x + 10, 118], [x + 7, 129], [x - 7, 129]], { fill: BLUE });
  const dash = { dash: "3 12", w: 4 };
  let body = line(...E, 240, 131, dash) + line(...E, 621, 129, dash) + line(240, 131, 240, 444, dash) + line(621, 129, 621, 472, dash) + line(...E, 621, 440, dash);
  body += arc(...E, 38, 0, 29, { w: 2 }) + arc(...E, 72, 0, 59.5, { w: 2 }) + line(14, 473, 788, 473, { c: BLUE, w: 2.6 }) + both(78, 446, 78, 472, { h: 10, w: 2 });
  const person = (x, top, s) => circ(x, top + 5 * s, 5 * s, { fill: INK }) + poly([[x - 2 * s, top + 10 * s], [x + 4 * s, top + 10 * s], [x + 10 * s, top + 27 * s], [x - 10 * s, top + 27 * s]], { fill: BLUE, c: BLUE }) + line(x - 4 * s, top + 27 * s, x - 6 * s, 472, { w: 3 * s }) + line(x + 4 * s, top + 27 * s, x + 6 * s, 472, { w: 3 * s });
  body += person(35, 431, 1) + person(55, 447, 0.6);
  body += curve([[676, 471], [682, 458], [694, 462], [702, 448], [716, 452], [722, 466], [735, 452], [746, 462], [748, 471]], { c: GREEN }) + circ(749, 435, 20, { c: GREEN }) + line(749, 440, 749, 472, { c: GREEN, w: 4 }) + line(749, 460, 757, 448, { c: GREEN, w: 3 });
  body += balloon(240) + balloon(621);
  await save(body + text("60°", 151, 362) + text("30°", 169, 418) + text("88.2 m", 693, 300) + cap("Fig. 9.13", 402, 533, 40));
}
{ // 33
  start("b33", 381, 521, { fs: 33, sw: 3.6 });
  let body = path("M112 214A126 126 0 0 1 364 214L238 413Z", { fill: F.sky }) + line(112, 214, 364, 214) + both(116, 199, 361, 199, { h: 18 }) + both(101, 88, 101, 416, { h: 18 })
    + line(112, 87, 238, 87, { dash: "8 20", cap: "butt", w: 4 }) + line(118, 415, 238, 415, { dash: "8 20", cap: "butt", w: 4 });
  await save(body + text("3.5 cm", 238, 176) + text("5 cm", 57, 233) + cap("Fig. 12.6", 238, 492, 40));
}
{ // 34
  start("b34", 400, 408, { fs: 27, sw: 3 });
  let body = rect(90, 135, 177, 176, B) + poly([[267, 135], [377, 84], [377, 260], [267, 311]], B) + line(90, 135, 163, 102, B) + line(307, 84, 377, 84, B);
  body += path("M162 109C162 69 194 35 237 35C280 35 311 69 311 108", B) + path("M162 109Q228 150 311 108", B) + path("M162 109Q238 84 311 108", { ...B, dash: "7 9" });
  body += line(162, 31, 162, 109, { dash: "7 7", cap: "butt" }) + line(311, 29, 311, 109, { dash: "7 7", cap: "butt" }) + both(162, 31, 311, 29) + both(80, 135, 80, 311) + both(90, 322, 267, 322) + both(268, 149, 376, 96);
  await save(body + text("4.2 cm", 237, 14) + text("5 cm", 43, 220) + text("5 cm", 181, 340) + text("5 cm", 333, 147) + cap("Fig. 12.7", 204, 382, 33));
}
{ // 35
  start("b35", 558, 707, { fs: 30, sw: 3 });
  const dash = { dash: "9 9", cap: "butt" };
  let body = path("M126 188V615C126 636 202 636 202 615V188Z", { fill: F.sky }) + half(164, 615, 38, 16, true, dash);
  body += path("M155 48L101 185Q162 201 224 184Z", { fill: F.sky }) + path("M101 185C120 167 205 167 224 184", dash) + oval(164, 184, 38, 9, { dash: "9 9" });
  body += both(94, 48, 94, 633) + both(238, 48, 238, 185);
  body += circ(336, 388, 67, { fill: F.sky }) + circ(336, 388, 40, { fill: "white" }) + both(337, 349, 337, 427, { h: 11 }) + both(411, 321, 411, 453);
  body += line(398, 487, 364, 422, { arrow: "end", h: 14 }) + line(312, 536, 312, 454, { arrow: "end", h: 14 });
  await save(body + text("26 cm", 49, 200) + text("6 cm", 273, 125) + text("5 cm", 447, 388) + text("3 cm", 343, 382, { s: 23, bg: true }) + text("base of cylinder", 450, 500, { s: 27 }) + text("base of cone", 333, 548, { s: 27 }) + cap("Fig. 12.8", 278, 682, 32));
}
{ // 36
  start("b36", 308, 395, { fs: 26, sw: 2.8 });
  const leg = (x, y1, y2, d) => poly([[x, y1], [x + 9, y1], [x + 9, y2], [x, y2]], { fill: F.sky }) + poly([[x + (d < 0 ? 0 : 9), y2 - 8], [x + (d < 0 ? -11 : 20), y2 - 6], [x + (d < 0 ? -4 : 13), y2], [x + (d < 0 ? 9 : 0), y2]], { fill: F.sky });
  let body = leg(21, 258, 346, -1) + leg(172, 262, 346, 1) + leg(99, 268, 323, 1);
  body += path("M15 81V253C15 276 191 276 191 253V81Z", { fill: "#e0f2fe" }) + half(103, 253, 88, 18, true, { dash: "7 9", cap: "butt" }) + oval(103, 81, 88, 14, { fill: F.sky }) + path("M15 81C17 132 55 174 103 174C151 174 189 132 191 81");
  const arcdots = (x1, x2, y, sag) => path(`M${x1} ${y}Q103 ${y + sag * 2} ${x2} ${y}`, { c: BLUE, dash: "7 8", cap: "butt", w: 3.4 });
  body += arcdots(28, 178, 76, -2) + arcdots(28, 178, 91, -4) + arcdots(30, 177, 100, 4) + arcdots(34, 172, 110, 6) + arcdots(44, 162, 128, 6) + arcdots(62, 148, 142, 4) + arcdots(40, 170, 119, 6);
  body += both(16, 81, 104, 81, { h: 13 }) + line(64, 49, 64, 79, { arrow: "end", h: 13 }) + both(206, 81, 206, 254);
  await save(body + text("30 cm", 69, 36) + text("1.45 m", 256, 170) + cap("Fig. 12.9", 102, 372, 32));
}
{ // 37
  start("b37", 584, 526, { fs: 30, sw: 3 });
  let body = path("M190 144L457 107C520 106 567 140 570 212L297 251C297 190 250 144 190 144Z", { fill: "#e0f2fe" }) + poly([[297, 251], [570, 212], [570, 403], [297, 439]], { fill: "#e0f2fe" });
  body += rect(85, 251, 212, 188, { fill: F.sky }) + path("M84 251C84 192 131 144 190 144C250 144 297 192 297 251Z", { fill: F.sky });
  const dash = { dash: "7 10", cap: "butt", arrow: "both", h: 15 };
  body += line(87, 236, 296, 236, dash) + line(300, 240, 568, 201, dash) + line(71, 249, 71, 437, dash);
  await save(body + text("7 m", 190, 218) + text("15 m", 424, 204, { r: -8 }) + text("8 m", 35, 338) + cap("Fig. 12.12", 292, 491, 34));
}
{ // 38
  start("b38", 171, 334, { fs: 22, sw: 3 });
  let body = path("M17 34V249C17 272 145 272 145 249V34Z", { fill: "#f0f9ff" }) + oval(81, 249, 64, 17, { fill: F.sky, dash: "6 8" }) + oval(81, 34, 64, 17, { fill: F.sky })
    + path("M19 246C21 196 47 159 81 159C117 159 143 196 144 246");
  await save(body + cap("Fig. 12.13", 84, 305, 26));
}
{ // 39
  start("b39", 261, 283, { fs: 22, sw: 2.4 });
  let body = path("M38 140C38 196 83 241 139 241C195 241 239 196 239 140C215 172 62 172 38 140Z", { fill: F.sky, edge: false });
  body += path("M38 140C38 196 83 241 139 241C195 241 239 196 239 140") + oval(139, 140, 101, 24) + oval(139, 38, 101, 24);
  body += line(38, 38, 38, 242) + line(239, 38, 239, 242) + line(38, 38, 239, 38) + line(38, 140, 239, 140) + line(38, 242, 239, 242) + line(139, 39, 38, 140) + line(139, 39, 239, 140) + line(139, 39, 139, 140);
  body += line(139, 145, 139, 238, { dash: "5 8", cap: "butt" }) + half(138.5, 242, 100.5, 24, true, { dash: "5 7", cap: "butt" }) + half(138.5, 242, 100.5, 24, false, { dash: "5 7", cap: "butt" });
  for (const [s, x, y] of [["A", 139, 26], ["E", 23, 38], ["F", 252, 36], ["B", 23, 142], ["C", 251, 141], ["O", 151, 128], ["H", 21, 244], ["G", 252, 242], ["P", 140, 255]]) body += text(s, x, y, { b: true });
  await save(body);
}
