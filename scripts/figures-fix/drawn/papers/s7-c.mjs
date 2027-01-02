import { big, line, poly, path, rect, circ, oval, dot, text, lines, head, curve, arc, F, INK, BLUE, GREY, on } from "./s7-lib.mjs";
const ld = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { w: 2.6 });

// 2178 hormone action through a membrane receptor
await big("b2178", 807, 591, 40, 25, 1.61, 52, 3, () => {
  let s = "";
  // membrane: circle through the measured outer and inner lines
  const circle = ([ax, ay], [bx, by], [cx, cy]) => { const D = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by)), A = ax * ax + ay * ay, B = bx * bx + by * by, C = cx * cx + cy * cy; const x = (A * (by - cy) + B * (cy - ay) + C * (ay - by)) / D, y = (A * (cx - bx) + B * (ax - cx) + C * (bx - ax)) / D; return [x, y, Math.hypot(ax - x, ay - y)]; };
  const O = circle([172, 367], [660, 196], [1208, 324]), I = circle([208, 420], [660, 262], [1192, 392]);
  const yAt = ([cx, cy, r], x) => cy - Math.sqrt(r * r - (x - cx) ** 2);
  const band = (x0, x1) => {
    let t = "";
    for (let x = x0 + 14; x <= x1 - 8; x += 31) {
      const y1 = yAt(O, x), y2 = yAt(I, x), g = y2 - y1, slope = (yAt(O, x + 4) - yAt(O, x - 4)) / 8, dx = -slope * g * 0.5;
      const p = [x - dx / 2, y1 + 13], q = [x + dx / 2, y2 - 13], c = { c: "#a21caf", w: 3.5 };
      t += circ(...p, 7.5, c) + circ(...q, 7.5, c) + line(p[0] + (q[0] - p[0]) * 0.33, p[1] + (q[1] - p[1]) * 0.33, p[0] + (q[0] - p[0]) * 0.67, p[1] + (q[1] - p[1]) * 0.67, { c: "#a21caf", w: 5 });
    }
    return t;
  };
  const edge = (c, x0, x1) => path(`M${x0} ${yAt(c, x0)}A${c[2]} ${c[2]} 0 0 1 ${x1} ${yAt(c, x1)}`, { c: "#ea580c", w: 5 });
  s += band(178, 650) + band(794, 1200);
  s += edge(O, 172, 660) + edge(I, 208, 660) + edge(O, 786, 1208) + edge(I, 786, 1192);
  s += path("M660 187H690V244H756V187H786V268H741V318M660 187V268H706V318M660 258H786", { c: "#ea580c", w: 5 });
  const hor = (x, y) => path(`M${x} ${y + 10}Q${x + 24} ${y - 4} ${x + 48} ${y + 10}V${y + 55}Q${x + 24} ${y + 66} ${x} ${y + 55}Z`, { fill: "#1e293b", c: "#1e293b" });
  s += hor(569, 88) + hor(699, 176);
  const dbl = (x1, y1, x2, y2) => { const d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d; return [6, -6].map((k) => line(x1 - uy * k, y1 + ux * k, x2 - ux * 12 - uy * k, y2 - uy * 12 + ux * k, { w: 3 })).join("") + path(`M${x2 - ux * 22 - uy * 14} ${y2 - uy * 22 + ux * 14}L${x2} ${y2}L${x2 - ux * 22 + uy * 14} ${y2 - uy * 22 - ux * 14}`, { w: 3 }); };
  s += dbl(628, 125, 692, 163);
  s += dbl(722, 370, 722, 443) + dbl(722, 561, 722, 633) + dbl(722, 684, 722, 750) + dbl(722, 765, 722, 832);
  s += text("Hormone (e.g., FSH)", 309, 93) + ld(445, 123, 569, 134) + text("Receptor", 858, 119) + ld(826, 149, 789, 190);
  s += lines(["Ovarian cell", "membrane"], 1182, 186, { gap: 62 }) + ld(1160, 253, 1160, 297);
  s += text("Response 1", 724, 333) + lines(["(Generation of secondary messenger)", "(Cyclic AMP or Ca^{++})"], 726, 501, { gap: 62 });
  s += text("Biochemical responses", 724, 652) + lines(["Physiological responses", "(e.g., ovarian growth)"], 726, 892, { gap: 63 });
  return s;
});

// 2179 planaria nervous system
const TEAL = "#0d9488", BODY = "#d1fae5";
await big("b2179", 660, 740, 40, 25, 1.765, 52, 3, () => {
  const outline = [[752, 50], [800, 55], [865, 85], [935, 118], [943, 170], [965, 235], [1010, 320], [1060, 420], [1085, 520], [1090, 620], [1070, 720], [1040, 810], [1000, 920], [970, 1040], [955, 1160], [945, 1250], [920, 1290], [888, 1270], [840, 1190], [810, 1090], [800, 960], [802, 800], [806, 640], [815, 520], [818, 440], [795, 355], [765, 300], [722, 295], [714, 220], [712, 140], [715, 90]];
  let s = curve(outline, { closed: true, fill: BODY, c: "#65a30d", w: 3 });
  // the two cords (left, right) as points down the body
  const L = [[788, 145], [815, 215], [850, 280], [875, 350], [872, 440], [862, 520], [850, 620], [848, 720], [846, 800], [843, 900], [842, 1000], [848, 1090], [862, 1160], [892, 1210], [912, 1250]];
  const R = [[815, 120], [870, 175], [915, 260], [960, 345], [1000, 430], [1022, 520], [1030, 620], [1020, 720], [998, 800], [975, 900], [950, 1000], [935, 1090], [925, 1170], [918, 1220], [912, 1250]];
  const at = (C, y) => { for (let i = 1; i < C.length; i++) if (C[i][1] >= y) { const [a, b] = [C[i - 1], C[i]]; return a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]); } return C[C.length - 1][0]; };
  const edgeAt = (side, y) => { const pts = []; const n = outline.length; for (let i = 0; i < n; i++) { const a = outline[i], b = outline[(i + 1) % n]; if ((a[1] - y) * (b[1] - y) <= 0 && a[1] !== b[1]) pts.push(a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1])); } return side < 0 ? Math.min(...pts) : Math.max(...pts); };
  s += `<clipPath id="pl">${curve(outline, { closed: true })}</clipPath><g clip-path="url(#pl)">`;
  // side branches
  for (let y = 185; y <= 1190; y += 47) {
    for (const [C, side] of [[L, -1], [R, 1]]) {
      const x = at(C, y), e = edgeAt(side, y + side * 0 - 6) - side * 10;
      if ((e - x) * side > 8) s += path(`M${x} ${y}Q${(x + e) / 2} ${y - 2} ${e} ${y - 8}M${(x + e * 2) / 3} ${y - 5}l${side * 10} 14`, { c: TEAL, w: 5 });
    }
  }
  // brain branches: nine from each ganglion
  const GL = [790, 165], GR = [838, 135];
  for (const [x, y] of [[735, 95], [722, 125], [718, 160], [720, 195], [722, 230], [727, 262], [742, 283], [765, 270], [755, 72]]) s += line(...GL, x, y, { c: TEAL, w: 5 });
  for (const [x, y] of [[790, 68], [840, 85], [868, 100], [900, 115], [925, 130], [930, 152], [922, 180], [935, 210], [915, 235]]) s += line(...GR, x, y, { c: TEAL, w: 5 });
  s += path(`M${GL[0]} ${GL[1]}C770 120 800 85 838 ${GR[1]}C860 150 885 185 900 225`, { c: TEAL, w: 22 }) + path(`M${GL[0]} ${GL[1]}L820 225`, { c: TEAL, w: 22 });
  // cords
  s += curve(L, { c: TEAL, w: 15 }) + curve(R, { c: TEAL, w: 15 });
  // transverse nerves
  for (const y of [215, 258, 302, 345, 392, 438, 488, 538, 590, 645, 700, 758, 815, 872, 928, 985, 1040, 1095, 1145, 1190, 1222]) {
    const a = at(L, y + 8), b = at(R, y - 12);
    s += path(`M${a} ${y + 8}Q${(a + b) / 2} ${y} ${b} ${y - 12}`, { c: TEAL, w: 8 });
  }
  s += `</g>`;
  s += oval(764, 166, 14, 24, { fill: "#ecfccb", c: "#1f2937", r: -15 }) + oval(813, 127, 20, 16, { fill: "#ecfccb", c: "#1f2937" });
  s += text("Eyespot", 283, 82) + ld(427, 91, 764, 167) + text("Brain", 345, 272) + ld(449, 276, 786, 201);
  s += text("Nerve cords", 406, 464) + ld(595, 459, 864, 458) + ld(595, 461, 1022, 541) + text("Transverse nerve", 290, 732) + ld(530, 742, 908, 872);
  return s;
});

// 2180 root nodule T.S.
await big("b2180", 689, 407, 40, 25, 1.9, 50, 2.6, () => {
  let s = "";
  const bumpy = (cx, cy, rx, ry, n) => { let d = ""; for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2, x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a); if (!i) d = `M${x} ${y}`; else { const m = a - Math.PI / n; d += `Q${cx + (rx + 12) * Math.cos(m)} ${cy + (ry + 12) * Math.sin(m)} ${x} ${y}`; } } return path(d + "Z", { w: 3.2, fill: "white" }); };
  s += bumpy(490, 541, 227, 230, 40);
  s += bumpy(491, 187, 134, 128, 26);
  s += rect(420, 280, 150, 70, { fill: "white", edge: false }) + path("M415 292Q432 320 405 345M570 290Q565 320 590 340", { w: 3.2 });
  const cell = (x, y, r) => circ(x, y, r, { w: 2.6, fill: "white" });
  // cortex of the root: rings of cells round the stele, and the neck
  const stele = (x, y) => ((x - 487) / 128) ** 2 + ((y - 518) / 118) ** 2 < 1;
  const ring = [];
  for (let k = 0; k < 5; k++) { const rr = 200 - k * 38, n = Math.floor((2 * Math.PI * rr) / 41); for (let m = 0; m < n; m++) { const a = ((m + (k % 2) / 2) / n) * 2 * Math.PI, x = 490 + rr * Math.cos(a), y = 541 + (rr + 3) * Math.sin(a); if (((x - 490) / 138) ** 2 + ((y - 523) / 141) ** 2 > 1 && y > 352 && ring.every(([p, q]) => Math.hypot(p - x, q - y) > 37)) ring.push([x, y]); } }
  ring.push([446, 330], [490, 332], [534, 330]);
  for (const [x, y] of ring) s += cell(x, y, 18);
  s += curve([[370, 500], [395, 450], [450, 420], [520, 400], [575, 428], [590, 470], [615, 510], [600, 560], [580, 620], [530, 640], [470, 630], [420, 610], [385, 590], [365, 545]], { closed: true, w: 3, fill: "#fefce8" });
  // xylem
  for (const [x, y, r] of [[486, 425, 12], [486, 457, 17], [498, 494, 16], [499, 546, 16], [509, 579, 13], [518, 607, 11], [459, 522, 16], [428, 520, 13], [398, 520, 12], [533, 517, 16], [566, 513, 12], [589, 508, 9]]) s += circ(x, y, r, { w: 3 }) + circ(x, y, r * 0.5, { w: 2 });
  const cl = (pts) => pts.map(([x, y]) => circ(x, y, 9, { w: 2.4, fill: "white" })).join("");
  s += cl([[517, 413], [536, 422], [556, 422], [518, 443], [540, 441], [563, 432], [526, 462], [545, 458], [565, 448]]);
  s += cl([[424, 437], [443, 440], [404, 462], [422, 457], [444, 460], [410, 480], [430, 476], [446, 478], [398, 446]]);
  s += cl([[406, 568], [423, 561], [442, 572], [409, 585], [428, 582], [448, 590], [431, 600], [450, 607], [413, 603]]);
  s += cl([[545, 549], [563, 548], [583, 548], [544, 567], [564, 567], [590, 565], [548, 587], [566, 586], [580, 577]]);
  // nodule cells with bacteria
  const ncells = [[462, 101], [501, 90], [541, 96], [424, 117], [575, 122], [399, 147], [447, 153], [491, 156], [535, 150], [594, 160], [387, 192], [427, 193], [467, 187], [514, 188], [561, 184], [594, 204], [401, 240], [452, 228], [495, 224], [538, 226], [431, 268], [479, 263], [517, 260], [558, 264], [458, 297], [499, 297], [539, 302], [579, 298]];
  for (const [x, y] of ncells) s += cell(x, y, 20) + [[-7, -6], [7, -6], [-6, 8], [8, 7]].map(([a, b]) => dot(x + a, y + b, { r: 3.2, c: "#c2410c" })).join("");
  s += text("Root nodule", 1044, 142) + ld(630, 134, 875, 134) + lines(["Bacterial colonies", "in cortical cells"], 1108, 353, { gap: 54 }) + ld(861, 327, 600, 208) + ld(861, 327, 545, 229);
  s += text("Root", 124, 432) + ld(202, 437, 281, 437) + text("Xylem", 1083, 525) + ld(964, 518, 498, 487) + text("Phloem", 1049, 726) + ld(926, 713, 570, 558);
  return s;
});

// 2181 antibody
await big("b2181", 699, 578, 40, 25, 1.855, 51, 2.6, () => {
  const VH = "#b08968", CH = "#fcd68a", VL = "#7cc7d8", CL = "#dbeef3";
  const dashes = (pts, clip) => hatchDash(pts);
  const seg = (pts, fill, tex) => { let out = poly(pts, { fill, w: 2.6 }); if (tex) { const id = `d${Math.round(pts[0][0])}_${Math.round(pts[0][1])}`; out += `<pattern id="${id}" width="22" height="18" patternUnits="userSpaceOnUse"><path d="M2 5h8M13 14h8" stroke="#3f3f46" stroke-width="2.4"/></pattern>` + poly(pts, { fill: `url(#${id})`, w: 2.6 }); } return out; };
  let s = "";
  const half = () => {
    let t = "";
    // heavy chain: variable, then hinge arm and stem (left side)
    t += seg([[234, 236], [265, 206], [413, 350], [387, 382], [317, 311], [316, 290], [297, 290], [279, 273], [283, 260], [276, 258], [259, 259], [260, 244], [244, 243]].map((p) => p), VH, false);
    t += seg([[413, 350], [567, 492], [567, 1000], [524, 1000], [524, 512], [387, 382]], CH, true);
    // light chain
    t += seg([[152, 289], [184, 258], [191, 268], [190, 281], [207, 281], [209, 297], [226, 315], [241, 316], [243, 338], [334, 403], [307, 434]], VL, true);
    t += seg([[334, 403], [476, 538], [449, 573], [307, 434]], CL, false);
    return t;
  };
  s += half() + `<g transform="translate(1217 0) scale(-1 1)">${half()}</g>`;
  const ss = (x, y, r) => text("s-s", x, y, { r, s: 40 });
  s += ss(420, 447, -50).replace("s-s", "s-s") + ss(463, 488, -50) + ss(793, 448, 42) + ss(750, 487, 42);
  s += text("-s-s-", 608, 548) + text("-s-s-", 608, 592);
  const N = [[153, 240, 154, 261, 172, 273], [235, 185, 229, 212, 245, 227], [983, 185, 985, 204, 969, 219], [1069, 248, 1074, 265, 1058, 280]];
  for (const [x, y, a, b, c, d] of N) s += text("N", x, y) + ld(a, b, c, d);
  s += ld(174, 127, 139, 209) + ld(174, 127, 234, 165) + ld(1133, 169, 1012, 188) + ld(1133, 169, 1098, 237);
  s += text("Antigen binding site", 289, 82) + lines(["Variable region of", "the heavy chain"], 762, 111, { gap: 73 }) + lines(["Antigen", "binding site"], 1182, 105, { gap: 73 });
  s += lines(["Variable", "region of the", "light chain"], 1162, 440, { gap: 72 }) + lines(["Constant", "region of the", "light chain"], 1157, 697, { gap: 72 });
  s += text("Light chain", 207, 530) + ld(204, 508, 316, 420);
  s += ld(758, 183, 842, 330) + ld(1065, 418, 926, 377) + ld(1042, 661, 815, 490);
  for (const x of [547, 671]) s += ld(x, 1002, x, 1028) + text("C", x, 1050);
  s += text("C", 461, 595) + ld(464, 543, 471, 569) + text("C", 741, 593) + ld(752, 543, 746, 569);
  s += text("Hinge", 416, 675) + ld(465, 648, 522, 511) + text("Heavy chain", 244, 778) + ld(391, 781, 548, 781);
  s += lines(["Disulfide", "bond"], 822, 727, { gap: 72 }) + ld(736, 741, 624, 614);
  s += lines(["Constant region of", "the heavy chain"], 1083, 897, { gap: 72 }) + ld(875, 882, 668, 794);
  return s;
});
