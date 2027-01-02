import * as K from "./s3-lib.mjs";
const { view, line, poly, path, rect, circ, oval, dot, text, lines, curve, head, INK } = K;
let seed = 13; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const RED = "#e11d48", BLUE = "#0ea5e9", GRN = "#84cc16", YEL = "#fbbf24", ORA = "#fb923c";

// a strand = turning points [x, y]; y runs as a half cosine between them
const at = (p, x) => { for (let i = 1; i < p.length; i++) if (x <= p[i][0]) { const [a, b] = p[i - 1], [c, d] = p[i]; return b + (d - b) * (1 - Math.cos((Math.PI * (x - a)) / (c - a))) / 2; } return p[p.length - 1][1]; };
const run = (p, a, b, c, w = 10) => { const q = []; for (let x = a; x <= b + 0.01; x += 3) q.push([x, at(p, x)]); return poly(q, { open: true, c, w, cap: "butt" }); };
/** red and blue strands; bubble = [from, to] has short free bases instead of rungs; paint = [strand, from, to, colour] */
function helix(r, b, o = {}) {
  let s = ""; const x0 = r[0][0], x1 = r[r.length - 1][0];
  const col = (k, x) => (o.paint ?? []).find(([i, a, z]) => i === k && x >= a && x <= z)?.[3] ?? (k ? BLUE : RED);
  for (let x = x0 + 8; x < x1 - 4; x += 16) {
    const y1 = at(r, x), y2 = at(b, x);
    if (o.bubble && x > o.bubble[0] && x < o.bubble[1]) { for (const [k, y, other] of [[0, y1, y2], [1, y2, y1]]) s += line(x, y, x, y + Math.sign(other - y) * 19, { w: 3.5, c: col(k, x), cap: "butt" }); }
    else if (Math.abs(y1 - y2) > 12) { const m = (y1 + y2) / 2; s += line(x, y1, x, m, { w: 3.5, c: col(0, x), cap: "butt" }) + line(x, m, x, y2, { w: 3.5, c: col(1, x), cap: "butt" }); }
  }
  for (const [k, p] of [[1, b], [0, r]]) { s += run(p, x0, x1, k ? BLUE : RED); for (const [i, a, z, c] of o.paint ?? []) if (i === k) s += run(p, a, z, c); }
  return s;
}
const bead = (x, y, rx, ry, t, fill) => oval(x, y, rx, ry, { fill, w: 2.5 }) + (t ? text(t, x, y - 2) : "");

// 2088: transcription unit
{
  const P = view("b2088", 1327, 391, 1.0);
  P.fs = 30;
  let s = "";
  s += line(160, 216, 1280, 216, { w: 6, c: BLUE }) + head(200, 216, 133, 216, { h: 29, c: BLUE });
  s += line(133, 292, 1252, 292, { w: 6, c: GRN }) + head(1200, 292, 1281, 292, { h: 29, c: GRN });
  s += rect(212, 196, 179, 116, { rx: 12, w: 6, c: RED }) + rect(1023, 196, 179, 116, { rx: 12, w: 6, c: "#312e81" });
  s += poly([[391, 215], [391, 137], [415, 137]], { open: true, w: 6, cap: "butt" }) + head(390, 137, 440, 137, { h: 28 });
  s += text("Transcription start site", 544, 94) + text("Promoter", 300, 170) + text("Structural gene", 575, 191) + text("Template strand", 863, 191) + text("Terminator", 1112, 170) + text("Coding strand", 879, 319);
  s += text("3′", 115, 212) + text("5′", 115, 297) + text("5′", 1304, 212) + text("3′", 1304, 297);
  await P.save(s);
}
// 2089: transcription in bacteria
{
  const P = view("b2089", 982, 658, 1.325);
  P.fs = 34;
  let s = "";
  // initiation
  s += helix([[412, 75], [502, 143], [608, 73], [690, 145], [802, 74], [878, 143], [992, 73], [1066, 135]], [[412, 140], [502, 73], [608, 143], [690, 72], [802, 143], [878, 73], [992, 142], [1066, 75]], { paint: [[0, 465, 556, YEL]] });
  s += bead(529, 179, 80, 29, "", ORA) + bead(501, 179, 36, 21, "σ", "#fed7c3");
  s += text("Promoter", 358, 185) + line(524, 181, 612, 224) + text("Sigma factor", 713, 236) + line(537, 203, 486, 240) + text("RNA polymerase", 361, 248) + text("DNA helix", 998, 178);
  s += text("3′", 398, 66) + text("5′", 390, 141) + text("3′", 1089, 61) + text("5′", 1088, 141);
  // elongation
  const r2 = [[412, 352], [500, 422], [594, 348], [750, 462], [906, 343], [1000, 412], [1088, 345]], b2 = [[412, 423], [500, 355], [594, 429], [748, 319], [906, 436], [1000, 365], [1088, 434]];
  s += helix(r2, b2, { bubble: [652, 848], paint: [[0, 928, 1038, GRN]] });
  s += bead(769, 389, 80, 29, "", ORA) + path("M551 518C575 475 620 435 690 432C740 430 760 430 796 405", { w: 10, c: YEL }) + bead(760, 496, 36, 21, "σ", "#fed7c3");
  s += text("RNA", 643, 495) + text("Terminator", 973, 466) + text("Elongation", 168, 524, { b: true, s: 40 }) + text("Initiation", 152, 300, { b: true, s: 40 });
  s += text("3′", 398, 350) + text("5′", 395, 427) + text("5′", 1108, 340) + text("3′", 1108, 426);
  // termination
  const r3 = [[412, 642], [500, 708], [592, 640], [680, 705], [775, 635], [930, 746], [1068, 639]], b3 = [[412, 700], [500, 635], [592, 704], [680, 638], [775, 708], [932, 597], [1068, 703]];
  s += helix(r3, b3, { bubble: [838, 1028], paint: [[0, 862, 1002, GRN]] });
  s += path("M530 880C560 815 625 772 710 770C765 768 805 755 842 732", { w: 10, c: YEL }) + text("RNA", 678, 826);
  s += bead(1029, 787, 80, 29, "", ORA) + bead(1000, 787, 35, 21, "ρ", "#d9f99d");
  s += line(1077, 774, 1138, 756) + text("RNA", 1146, 756, { a: "start" }) + text("Polymerase", 1146, 796, { a: "start" }) + line(1010, 791, 1143, 861) + text("Rho factor", 1231, 863);
  s += text("Termination", 186, 781, { b: true, s: 40 }) + text("3′", 392, 633) + text("5′", 392, 707) + text("5′", 1090, 629) + text("3′", 1092, 709);
  await P.save(s);
}
// 2091: transcription and RNA processing
{
  const P = view("b2091", 1255, 805, 1.033);
  P.fs = 30;
  let s = "";
  const r = [[385, 160], [486, 104], [565, 161], [647, 102], [785, 198], [925, 96], [1012, 172], [1077, 109]], b = [[385, 104], [480, 163], [560, 107], [645, 167], [783, 71], [925, 173], [1012, 96], [1077, 160]];
  s += helix(r, b, { bubble: [692, 872], paint: [[0, 930, 1045, GRN]] });
  // hnRNA still being made
  const rna = (d, introns = [], c = YEL) => path(d, { w: 8, c, cap: "butt" });
  const d1 = "M380 400C440 325 510 240 580 205C640 175 660 185 710 185C750 184 770 175 805 156";
  const dashes = (d, pattern) => `<path d="${d}" fill="none" stroke="${ORA}" stroke-width="8" stroke-dasharray="${pattern}" pathLength="1000"/>`;
  s += rna(d1) + dashes(d1, "0 140 110 180 110 210 70 100 80");
  s += bead(810, 137, 55, 19, "", ORA) + [[783, 134], [796, 130], [808, 134], [800, 144], [786, 142]].map(([x, y]) => oval(x, y, 8, 4, { fill: "#fed7aa", w: 1.5 })).join("");
  // mRNA with introns
  const d2 = "M476 535C530 450 620 375 715 366C770 362 780 372 830 370C890 368 930 335 965 303";
  s += rna(d2) + dashes(d2, "0 95 85 80 75 110 70 130 80 80 75");
  // splicing
  const d3 = "M541 666C600 610 660 570 725 569C775 570 780 590 825 590C860 588 900 575 926 562";
  const d3g = "M926 562C965 543 1000 520 1028 528";
  s += rna(d3) + dashes(d3, "60 40 0 150 45 140 45 150 45 140 45 200");
  s += path(d3g, { w: 8, c: GRN, cap: "butt" });
  for (const [x, y] of [[561, 617], [636, 568], [727, 547], [810, 567], [885, 555]]) s += circ(x, y, 17, { w: 2 }) + circ(x, y, 13, { w: 6, c: ORA }) + circ(x, y, 9, { w: 2 });
  // messenger RNA
  s += path("M628 771C680 745 730 735 770 736C820 740 815 762 865 762C890 764 915 755 938 747", { w: 8, c: YEL, cap: "butt" }) + path("M938 747C965 735 990 732 1012 735", { w: 8, c: GRN, cap: "butt" });
  const cap = (x, y) => text("5′", x, y, { a: "start" }) + text("m", x + 34, y - 30, { a: "start", s: 22 }) + text("G_{ppp}", x + 51, y - 18, { a: "start" });
  s += cap(286, 413) + cap(379, 551) + cap(443, 681) + cap(529, 781);
  s += text("5′", 372, 101) + text("3′", 370, 164) + text("5′", 1091, 103) + text("3′", 1092, 166);
  s += text("3′  mRNA", 967, 290, { a: "start" }) + text("Capping", 169, 358) + text("Cap", 339, 351) + text("Intron", 541, 350) + line(571, 364, 607, 400, { w: 2 }) + text("Exon", 421, 460) + line(455, 473, 491, 510, { w: 2 });
  s += text("RNA splicing", 711, 476) + text("Polyadenylation", 1193, 463) + text("Poly A tail", 1029, 588) + text("3′", 1049, 523) + text("3′", 1032, 726) + text("Messenger RNA", 443, 832);
  await P.save(s);
}
// 2092: growth curves
{
  const P = view("b2092", 667, 460, 1.95);
  P.fs = 52;
  let s = line(197, 48, 197, 817, { w: 6, cap: "butt" }) + line(194, 815, 1230, 815, { w: 6, cap: "butt" });
  s += line(198, 370, 1137, 370, { w: 5, dash: "14 9", cap: "butt" });
  s += path("M200 808C260 806 310 790 355 764C420 722 460 660 495 565C525 480 550 380 592 138", { w: 6, c: RED });
  s += path("M200 810C300 808 370 790 440 760C515 725 565 680 590 615C610 565 640 490 680 462C730 420 780 395 900 382C980 374 1060 370 1135 370", { w: 6, c: BLUE });
  s += text("a", 530, 277, { b: true }) + text("b", 680, 522, { b: true });
  s += text("K", 283, 322, { b: true }) + path("M262 325C235 326 215 340 204 362", { w: 3 }) + head(214, 343, 201, 367, { h: 18 });
  const frac = (top, bot, x, w) => (y) => text(top, x, y - 26) + line(x - w / 2, y + 1, x + w / 2, y + 1, { w: 3 }) + text(bot, x, y + 30);
  s += frac("dN", "dt", 657, 76)(178) + text("=rN", 712, 178, { a: "start" });
  s += frac("dN", "dt", 858, 78)(455) + text("=rN", 915, 456, { a: "start" });
  s += path("M1042 404C1020 435 1020 475 1042 508", { w: 3.5 }) + frac("K-N", "K", 1098, 92)(455) + path("M1153 404C1175 435 1175 475 1153 508", { w: 3.5 });
  s += text("Population density (N)", 140, 520, { r: -90, s: 58 }) + line(142, 210, 142, 125, { w: 4 }) + head(142, 160, 142, 95, { h: 30 });
  s += text("Time (t)", 633, 855, { s: 56 }) + line(750, 855, 840, 855, { w: 4 }) + head(810, 855, 866, 855, { h: 30 });
  await P.save(s);
}
// 2093, 2094: the same embryo sac
async function sac(name, w, h, k, dx, dy, sx, sy, fs) {
  seed = 13;
  const P = view(name, w, h, k);
  P.fs = fs;
  // shape read off 2093's ruler image; dx, dy, sx, sy lay it on 2094's
  const m = (x, y) => [dx + x * sx, dy + y * sy];
  const out = "M357 115C300 115 215 145 175 215C145 260 128 300 112 390C90 500 80 590 82 670C84 790 105 920 135 1040C160 1120 260 1220 345 1221C440 1222 520 1140 548 1070C590 950 612 800 612 665C612 540 590 420 568 330C550 240 500 160 430 128C405 117 385 115 357 115Z";
  const inner = "M152 280C165 250 195 245 220 268C260 295 300 305 355 306C420 306 450 292 495 265C520 258 535 272 540 300C570 400 588 520 588 665C588 800 565 930 535 1050C525 1085 505 1110 480 1115C420 1125 260 1130 220 1135C190 1135 165 1090 150 1030C120 920 105 780 105 660C107 520 128 380 152 280Z";
  let b = path(out, { fill: "#bbd98b", w: 3.5 }) + path(inner, { fill: "#e8f0b8", w: 3 });
  const speck = (x, y, c) => rect(x, y, 5, 5, { fill: c, edge: false });
  const clip = (id, d) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">`;
  b += clip("in", inner);
  for (let i = 0; i < 700; i++) { const x = 125 + rnd() * 440, y = 320 + rnd() * 780; b += speck(x, y, "#a3b56a"); }
  b += "</g>" + clip("out", out);
  for (let y = 180; y < 1110; y += 9) { const t = (y - 665) / 553, hw = 265 * Math.sqrt(Math.max(0, 1 - Math.abs(t) ** 2.6)); for (const dxx of [-hw + 10, hw - 8]) b += speck(348 + dxx + rnd() * 8 - 4, y, "#3f4b22"); }
  for (let x = 160; x < 545; x += 8) { const y = x < 355 ? 268 + 38 * Math.sin((Math.PI / 2) * Math.max(0, (x - 220) / 135)) : 306 - 40 * Math.max(0, (x - 355) / 170) ** 2; b += speck(x, y - 16 + rnd() * 8, "#3f4b22"); }
  b += "</g>";
  // antipodals
  b += path("M181 205C230 142 300 117 357 115C415 113 480 140 520 197C460 260 400 280 350 280C290 280 225 260 181 205Z", { fill: "#d9e8a0", w: 3 });
  b += path("M327 118C315 180 295 230 272 272M370 116C378 180 410 230 450 262", { w: 3 });
  const nucleus = (x, y, r, dr, dc) => circ(x, y, r, { fill: "#fb7185", w: 3 }) + circ(x - 1, y + 2, dr, { fill: dc, w: 2.5 });
  b += nucleus(251, 198, 24, 7, "#ffffff") + nucleus(356, 222, 24, 7, "#ffffff") + nucleus(445, 188, 24, 7, "#ffffff");
  // polar nuclei
  for (const [d, x] of [["M345 660C300 650 265 690 263 745C262 785 290 800 315 797C340 793 347 770 347 740Z", 305], ["M347 665C390 652 420 690 420 745C420 785 395 800 370 797C345 793 336 770 336 740Z", 378]]) {
    b += path(d, { fill: "#fb7185", w: 3 }) + oval(x, 730, 25, 35, { fill: "#ffffff", w: 3 });
    for (let i = 0; i < 40; i++) { const a = rnd() * 6.283, q = rnd(); b += speck(x - 2 + 20 * q * Math.cos(a), 727 + 29 * q * Math.sin(a), "#3f4b22"); }
  }
  // egg and synergids
  b += path("M250 895C262 840 300 810 345 810C385 812 420 840 430 880C390 920 300 930 250 895Z", { fill: "#eef5c4", w: 3 });
  b += nucleus(316, 865, 38, 1, INK) + circ(316, 849, 10, { fill: INK, w: 1 });
  b += path("M345 1220C300 1216 250 1180 225 1110C205 1060 195 1030 195 995C195 920 240 868 300 863C325 865 340 885 345 900Z", { fill: "#c5de7c", w: 3 });
  b += path("M345 1220C400 1215 445 1170 465 1110C482 1060 492 1030 492 995C490 915 440 865 380 862C360 862 348 875 345 900Z", { fill: "#c5de7c", w: 3 });
  b += path("M230 935C240 900 275 888 300 898C322 910 325 945 318 975C305 1012 260 1018 238 1000C222 982 225 955 230 935Z", { fill: "#e7cdb0", w: 3 }) + path("M358 885C370 870 400 878 425 900C448 925 448 960 430 975C400 990 375 975 362 945C355 925 353 900 358 885Z", { fill: "#e7cdb0", w: 3 });
  b += nucleus(278, 1073, 34, 11, INK) + nucleus(415, 1057, 33, 11, INK);
  // filiform apparatus
  for (const d of ["M300 1214C296 1185 272 1172 268 1140C272 1128 283 1134 288 1150C286 1118 295 1105 301 1125L308 1150C306 1112 318 1100 323 1122L324 1148C328 1120 340 1118 338 1140C344 1165 340 1195 340 1219Z", "M352 1219C350 1190 355 1170 350 1140C350 1118 362 1120 364 1145C364 1112 375 1100 380 1122L382 1148C390 1118 402 1122 398 1148C410 1132 424 1136 418 1152C412 1170 395 1185 385 1212Z"]) b += path(d, { fill: "#d9f99d", w: 3 });
  for (const [x, y] of [[292, 1160], [310, 1176], [300, 1196], [322, 1190], [365, 1150], [380, 1165], [362, 1185], [390, 1180], [372, 1200], [318, 1205]]) b += rect(x, y, 10, 8, { fill: INK, edge: false });
  let s = `<g transform="translate(${dx} ${dy}) scale(${sx} ${sy})">${b}</g>`;
  const ln = (a, c) => line(...m(...a), ...m(...c), { w: 3 });
  const tx = (t, x, y, o) => text(t, ...m(x, y), o);
  s += tx("Chalazal end", 377, 70) + tx("Micropylar end", 341, 1279);
  s += ln([445, 148], [705, 148]) + tx("Antipodals", 708, 158, { a: "start" });
  s += ln([394, 684], [705, 684]) + tx("Polar nuclei", 708, 688, { a: "start" });
  s += ln([453, 756], [705, 756]) + tx("Central cell", 716, 762, { a: "start" });
  s += ln([370, 832], [705, 832]) + tx("Egg", 713, 836, { a: "start" });
  s += ln([327, 1017], [692, 1017]) + ln([444, 1102], [692, 1017]) + tx("Synergids", 716, 1022, { a: "start" });
  s += ln([428, 1153], [706, 1174]) + ln([408, 1174], [706, 1174]) + tx("Filiform", 718, 1177, { a: "start" }) + tx("apparatus", 692, 1242, { a: "start" });
  await P.save(s);
}
await sac("b2093", 513, 666, 1.956, 0, 0, 1, 1, 50);
await sac("b2094", 512, 689, 1.886, -19.4, 18.2, 0.9674, 0.9912, 50);
// 2095: three-celled pollen grain
{
  seed = 21;
  const P = view("b2095", 471, 424, 2.76);
  P.fs = 58;
  // exine with germ pores (gaps), intine unbroken inside
  let s = path("M152 368C165 290 215 215 270 165C290 150 300 148 320 148C380 148 455 215 488 295C500 320 505 345 506 378L492 388", { w: 7 });
  s += path("M512 400L516 412C512 520 470 610 380 662L362 664", { w: 7 }) + path("M330 680L315 686C300 688 280 687 268 682C210 640 165 580 148 510C136 470 132 420 134 402", { w: 7 });
  s += path("M152 368L134 402M492 388L512 400M330 680L345 660L362 664", { w: 7 });
  s += path("M320 165C410 170 485 270 487 400C488 530 420 645 322 648C230 645 155 540 154 400C155 270 230 167 320 165Z", { fill: "#fef9c3", w: 7 });
  s += path("M183 545C230 515 290 492 345 490C400 492 445 512 466 535M192 565C235 535 290 512 345 510C400 512 435 525 456 550M333 510L336 647", { w: 5 });
  s += circ(325, 290, 33, { fill: "#a8a29e", w: 5 }) + circ(325, 290, 14, { fill: INK, w: 1 });
  s += oval(277, 570, 26, 20, { fill: "#a8a29e", w: 5 }) + oval(380, 567, 26, 17, { fill: "#a8a29e", w: 5, r: -20 }) + dot(277, 570, { r: 7 }) + dot(380, 567, { r: 7 });
  for (let y = 205; y < 645; y += 34) for (let x = 180; x < 465; x += 38) { const px = x + rnd() * 18, py = y + rnd() * 16, dx = (px - 320) / 145, dy = (py - 406) / 215; if (dx * dx + dy * dy > 0.88 || Math.hypot(px - 325, py - 290) < 55 || Math.hypot(px - 277, py - 570) < 42 || Math.hypot(px - 380, py - 567) < 42 || (py > 470 && py < 530) || Math.abs(px - 334) < 12 && py > 500) continue; s += line(px, py, px + 3, py + 13, { w: 5 }); }
  s += line(448, 184, 700, 155) + text("Exine", 822, 160);
  s += line(405, 294, 610, 272) + text("Vegetative cell", 905, 256);
  s += line(485, 416, 748, 382) + text("Intine", 858, 380);
  s += line(392, 562, 737, 510) + poly([[737, 510], [330, 624], [282, 582]], { open: true }) + text("Male gametes", 1015, 517);
  s += poly([[338, 685], [352, 742], [790, 697]], { open: true }) + text("Germ pore", 990, 697);
  s += text("Male Gametophyte", 478, 948, { s: 74 }) + line(140, 1056, 830, 998, { w: 5 });
  await P.save(s);
}
