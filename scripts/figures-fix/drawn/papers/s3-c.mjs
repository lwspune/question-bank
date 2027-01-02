import * as K from "./s3-lib.mjs";
const { view, heads, line, poly, path, rect, circ, dot, text, curve, oval, F, INK, BLUE, RED, GREY } = K;
const ang = (x1, y1, x2, y2) => (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
const L = (t, x, y, s, o = {}) => text(t, x, y, { s, a: "start", ...o });

// 2062: species-area curve
let P = view("b2062", 826, 701, 1.575);
let s = poly([[262, 216], [262, 906], [986, 906]], { open: true, w: 6 });
s += curve([[281, 889], [330, 752], [380, 648], [440, 552], [510, 478], [590, 415], [680, 370], [780, 346], [907, 337]], { w: 7, c: "#0284c7" });
s += line(325, 872, 908, 433, { w: 7, c: "#be123c" });
s += path("M697 365C688 322 705 300 728 300", { w: 5 }) + heads([[746, 300, 0]], 28);
s += path("M786 525C742 518 728 490 730 460C732 435 745 420 760 413", { w: 5 }) + heads([[776, 408, -18]], 28);
s += L("S = CA^Z", 750, 305, 50) + L("Log S = log C + Z log A", 785, 418, 40);
s += text("log-log scale", 556, 655, { s: 50, r: -37 }) + text("Species richness", 213, 620, { s: 50, r: -90 }) + line(214, 398, 214, 298, { w: 4, arrow: "end", h: 28 });
s += text("Area", 570, 938, { s: 50 }) + line(634, 938, 736, 938, { w: 4, arrow: "end", h: 28 });
await P.save(s);

// 2063: pie chart of vertebrates
P = view("b2063", 527, 522, 2.47);
const C = [606, 780], R = 385, at = (a) => [C[0] + R * Math.cos((a * Math.PI) / 180), C[1] - R * Math.sin((a * Math.PI) / 180)];
const sector = (a, b, fill) => { const p = at(a), q = at(b); return path(`M${C[0]} ${C[1]}L${p[0]} ${p[1]}A${R} ${R} 0 ${b - a > 180 ? 1 : 0} 0 ${q[0]} ${q[1]}Z`, { fill, w: 5 }); };
s = sector(91, 267.5, F.purple) + sector(56, 91, F.orange) + sector(-5, 56, F.sky) + sector(-55.6, -5, F.yellow) + sector(-92.5, -55.6, F.green);
const fish = (x, y, w, flip) => { const h = w * 0.2, m = flip ? -1 : 1, X = (u) => x + m * u * w; return path(`M${X(-0.5)} ${y}Q${X(-0.25)} ${y - h} ${X(0.18)} ${y - h * 0.35}L${X(0.5)} ${y - h * 0.8}L${X(0.44)} ${y}L${X(0.5)} ${y + h * 0.8}L${X(0.18)} ${y + h * 0.35}Q${X(-0.25)} ${y + h} ${X(-0.5)} ${y}Z`, { fill: "#d6d3d1", w: 3 }) + dot(X(-0.38), y - h * 0.15, { r: 4 }) + path(`M${X(-0.12)} ${y + h * 0.7}L${X(0.02)} ${y + h * 1.4}L${X(0.04)} ${y + h * 0.58}`, { fill: "#d6d3d1", w: 3 }); };
s += fish(357, 650, 132) + fish(430, 760, 228) + fish(408, 884, 100, true);
s += rect(325, 91, 531, 137, { w: 7 }) + text("Vertebrates", 592, 161, { s: 64, b: true });
s += text("Fishes", 205, 451, { s: 62 }) + text("Mammals", 895, 377, { s: 62 }) + text("Birds", 1087, 590, { s: 62 }) + text("Reptiles", 1078, 1022, { s: 62 }) + text("Amphibians", 890, 1203, { s: 62 });
await P.save(s);

// 2064: pBR322
P = view("b2064", 786, 549, 1.655);
const cx = 624.5, cy = 493, pt = (rx, ry, a) => `${cx + rx * Math.cos((a * Math.PI) / 180)} ${cy - ry * Math.sin((a * Math.PI) / 180)}`;
const seg = (a, b, fill) => path(`M${pt(296, 284, a)}A296 284 0 0 0 ${pt(296, 284, b)}L${pt(234, 224, b)}A234 224 0 0 1 ${pt(234, 224, a)}Z`, { fill, w: 3.5 });
const PINK = "#f9a8d4", SKY = "#bae6fd";
s = seg(80, 111.7, SKY) + seg(-20.4, 80, PINK) + seg(-68.7, -20.4, SKY) + seg(-90, -68.7, "#d9f99d") + seg(-119.6, -90, SKY) + seg(-143.4, -119.6, "#2dd4bf") + seg(180, 216.6, SKY) + seg(111.7, 180, PINK);
const ld = (...p) => poly(p, { open: true, w: 3 });
s += ld([418, 123], [472, 123], [600, 210]) + ld([590, 133], [614, 143], [614, 208]) + ld([649, 133], [624, 143], [624, 208]) + ld([354, 244], [413, 292]) + ld([299, 324], [362, 358]) + ld([942, 297], [874, 327]) + ld([925, 506], [999, 506]) + ld([680, 772], [698, 848]);
s += L("EcoR I", 268, 122, 45) + L("Cla I", 484, 108, 45) + L("Hind III", 650, 108, 45) + L("Pvu I", 237, 222, 45) + L("Pst I", 198, 303, 45) + L("BamH I", 946, 296, 45) + L("Sal I", 1009, 507, 45) + L("Pvu II", 690, 878, 45);
s += L("amp^R", 444, 380, 45) + L("tet^R", 727, 394, 45) + text("pBR322", 625, 489, { s: 45 }) + text("ori", 500, 641, { s: 45 }) + text("rop", 662, 679, { s: 45 });
await P.save(s);

// 2066: action of a restriction enzyme
P = view("b2066", 1213, 969, 1.072);
const REDC = "#dc2626", BLK = "#1f2937", GOLD = "#eab308";
/** two strands from the ladder end x0 out to x1 */
function helix(x0, x1, cy, amp, c, per = 100) {
  const dir = Math.sign(x1 - x0), n = Math.round(Math.abs(x1 - x0) / 5);
  let out = "";
  for (const k of [1, -1]) {
    const p = [];
    for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n; p.push([x, cy - k * amp * Math.cos((2 * Math.PI * (x - x0) * dir) / per)]); }
    out += poly(p, { open: true, w: 13, c: BLK }) + poly(p, { open: true, w: 9, c });
  }
  return out;
}
const box = (x, y0, h) => rect(x - 11, y0, 22, h, { w: 2, fill: "white" });
const T2 = (t, x, y, z = 27) => text(t, x, y, { s: z });
const small = (x, y0, y1, h = 16) => line(x, y0, x, y1, { w: 6, c: INK }) + line(x, y0, x, y1 - Math.sign(y1 - y0) * 6, { w: 3, c: GOLD }) + heads([[x, y1, y1 > y0 ? 90 : -90]], h, { c: GOLD });
s = T2("Action of Restriction enzyme", 657, 54, 29) + T2("The enzyme cuts both DNA", 271, 143) + T2("strands at the same site", 271, 175) + T2("EcoRI cuts the DNA between bases", 868, 143) + T2("G and A only when the sequence", 868, 175) + T2("GAATTC is present in the DNA", 868, 207) + T2("Vector DNA", 228, 267) + T2("Foreign DNA", 740, 267);
const X = [389, 424, 460, 496, 533, 569], FX = [670, 707, 743, 781, 816, 853];
// row 1
s += helix(380, 100, 366, 37, REDC) + helix(868, 1125, 366, 36, BLK);
s += rect(378, 320, 201, 100, { w: 2 }) + line(378, 332, 579, 332, { w: 2 }) + line(378, 408, 579, 408, { w: 2 });
X.forEach((x, i) => (s += box(x, 332, 38) + box(x, 370, 38) + T2("GAATTC"[i], x, 348, 23) + T2("CTTAAG"[i], x, 389, 23)));
s += rect(643, 320, 200, 100, { fill: BLK, w: 2 });
s += poly(Array.from({ length: 12 }, (_, i) => [644 + i * 18, i % 2 ? 364 : 376]), { open: true, w: 5, c: "white" });
FX.forEach((x, i) => { if (i < 5) s += rect(x - 11, 332, 22, 34, { fill: "white", edge: false }) + rect(x - 11, 374, 22, 34, { fill: "white", edge: false }); s += T2("GAATTC"[i], x, 349, 23) + T2("CTTAAG"[i], x, 391, 23); });
s += small(406, 290, 317) + small(690, 290, 317) + small(551, 448, 422) + small(831, 448, 422);
s += small(459, 443, 548) + small(738, 443, 548) + T2("EcoR1", 596, 497);
s += path("M843 320L868 329M843 420L868 403", { w: 7 });
// row 2
s += helix(380, 100, 631, 36, REDC) + helix(872, 1125, 631, 36, BLK);
s += rect(378, 587, 22, 42, { w: 2, fill: "white" }) + T2("G", 389, 605, 23);
X.slice(0, 5).forEach((x, i) => (s += box(x, 630, 44) + T2("CTTAA"[i], x, 653, 23)));
s += rect(378, 674, 165, 11, { w: 2, fill: "white" }) + T2("Sticky end", 461, 704);
s += path("M843 590Q862 590 872 600M843 682Q862 682 872 668", { w: 7 });
 s += path("M683 586H843V685H825V600H808V628L799 636L790 628V600H772V628L763 636L754 628V600H736V628L727 636L718 628V600H700V628L691 636L683 628Z", { fill: BLK, w: 2 });
s += poly([[826, 634], [834, 626], [842, 634]], { open: true, w: 4, c: "white" });
[691, 727, 763, 799].forEach((x, i) => (s += T2("AATT"[i], x, 646, 23)));
s += T2("C", 854, 618, 23) + T2("G", 854, 668, 23) + small(869, 660, 620, 12) + T2("Sticky end", 759, 562);
s += path("M728 655C712 720 630 722 600 645C570 565 510 530 478 590", { w: 8, c: GOLD }) + heads([[462, 622, 115]], 34, { c: GOLD });
s += T2("DNA fragments join at sticky ends", 611, 752) + small(605, 780, 853);
// row 3
s += helix(508, 95, 922, 43, REDC, 118) + helix(706, 1118, 922, 43, BLK, 118);
s += rect(507, 873, 200, 99, { fill: "white", w: 2 }) + line(507, 960, 707, 960, { w: 2 }) + line(507, 915, 528, 915, { w: 2 });
for (const x of [528, 541, 562, 578, 599, 614, 635, 651, 672]) s += line(x, 873, x, 960, { w: 2 });
s += path("M541 873H707V972H672V960H688V886H672V918L661 924L651 918V886H635V918L624 914L614 922V886H599V918L590 924L578 918V886H562V918L553 924L541 918Z", { fill: BLK, w: 2 });
s += poly([[689, 919], [697, 911], [706, 919]], { open: true, w: 4, c: "white" });
s += T2("Recombinant DNA", 605, 1002);
await P.save(s);
