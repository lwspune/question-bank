import { pic, line, poly, dot, text, path, rect, head, arc, lines, F, INK, BLUE, RED } from "./s5-lib.mjs";

await pic(191, 998, 930, 1344, () => {
  const Y = "#facc15", DNA = "#dc2626";
  /** two ribbons from x0 to x1, opening to the ladder half-height H at the end "join" */
  const helix = (x0, x1, m, c, left) => {
    let s = "";
    for (const k of [1, -1]) {
      const p = Array.from({ length: 121 }, (_, i) => { const x = x0 + ((x1 - x0) * i) / 120, u = left ? x1 - x : x - x0, amp = 42 + 18 * Math.max(0, 1 - u / 95); return [x, m - k * amp * Math.cos((Math.PI * u) / 100)]; });
      s += poly(p, { open: true, c, w: 17, cap: "butt" });
    }
    return s;
  };
  const down = (x, a, b) => line(x, a, x, b, { arrow: "end", h: 18, w: 8, c: Y });
  const cell = (x, y, h, t) => rect(x - 13, y, 26, h, { w: 2.5 }) + (t ? text(t, x, y + h / 2, { s: 30 }) : "");
  const xs = [429, 470, 515, 558, 602, 646];
  let s = helix(63, 416, 445, DNA, true) + helix(1010, 1333, 445, INK) + helix(63, 416, 767, DNA, true) + helix(1010, 1333, 767, INK) + helix(63, 572, 1116, DNA, true) + helix(814, 1322, 1116, INK);
  s += [[385, 397], [493, 505], [707, 719], [815, 827]].map(([a, b]) => rect(978, a, 36, b - a, { fill: INK, edge: false })).join("");
  // vector, uncut
  s += rect(416, 385, 243, 120, { w: 2.5 }) + [..."GAATTC"].map((t, i) => cell(xs[i], 397, 47, t)).join("") + [..."CTTAAG"].map((t, i) => cell(xs[i], 444, 48, t)).join("");
  // foreign, uncut
  s += rect(737, 385, 243, 120, { fill: INK });
  for (const [x, i] of [771, 816, 861, 905, 948].map((x, i) => [x, i])) s += rect(x - 13, 398, 26, 94, { fill: "white", edge: false }) + text("GAATT"[i], x, 421, { s: 30 }) + text("CTTAA"[i], x, 470, { s: 30 });
  s += poly([[737, 440], [748, 452], [758, 442], [784, 442], [795, 436], [806, 444], [833, 444], [841, 452], [848, 444], [874, 444], [884, 436], [893, 444], [918, 444], [927, 450], [935, 444], [957, 444], [969, 430], [980, 444]], { open: true, c: "white", w: 4 });
  s += text("C", 993, 421, { s: 30 }) + text("G", 993, 470, { s: 30 });
  // cut vector
  s += cell(429, 707, 53, "G") + [[429, "C"], [470, "T"], [515, "T"], [557, "A"], [602, "A"]].map(([x, t]) => cell(x, 760, 53, t)).join("") + rect(416, 813, 199, 15, { w: 2.5 });
  // cut foreign
  s += poly([[785, 707], [980, 707], [980, 828], [959, 828], [959, 722], [938, 722], [938, 758], [927, 768], [915, 758], [915, 722], [893, 722], [893, 758], [882, 768], [872, 758], [872, 722], [849, 722], [849, 758], [838, 768], [828, 758], [828, 722], [806, 722], [806, 758], [795, 768], [785, 758]], { fill: INK, w: 2 });
  s += poly([[957, 770], [969, 756], [981, 770]], { open: true, c: "white", w: 5 });
  s += [[795, "A"], [839, "A"], [883, "T"], [928, "T"]].map(([x, t]) => text(t, x, 780, { s: 30 })).join("") + text("C", 996, 744, { s: 28 }) + text("G", 996, 796, { s: 28 }) + line(1018, 790, 1018, 746, { arrow: "end", h: 14, w: 5, c: DNA });
  // recombinant
  s += rect(572, 1055, 243, 121, { w: 2.5 }) + line(572, 1068, 815, 1068, { w: 2.5 }) + line(572, 1161, 815, 1161, { w: 2.5 }) + line(572, 1113, 614, 1113, { w: 2.5 });
  s += [598, 614, 640, 658, 684, 701, 727, 747, 771].map((x) => line(x, x < 615 ? 1068 : 1105, x, 1161, { w: 2.5 })).join("");
  s += poly([[614, 1055], [815, 1055], [815, 1176], [771, 1176], [771, 1161], [793, 1161], [793, 1068], [771, 1068], [771, 1115], [759, 1111], [747, 1115], [747, 1068], [727, 1068], [727, 1108], [714, 1118], [701, 1108], [701, 1068], [684, 1068], [684, 1108], [671, 1118], [658, 1108], [658, 1068], [640, 1068], [640, 1112], [627, 1118], [614, 1112]], { fill: INK, w: 2 });
  s += poly([[793, 1118], [804, 1104], [815, 1118]], { open: true, c: "white", w: 5 });
  // arrows
  s += down(449, 348, 382) + down(794, 346, 381) + down(625, 540, 507) + down(966, 540, 507) + down(513, 533, 662) + down(852, 533, 662) + down(690, 942, 1032);
  s += path("M838 792C830 858 752 866 705 810C665 760 650 680 590 676C560 674 530 695 524 728", { c: Y, w: 8 }) + head(530, 700, 517, 756, { h: 46, c: Y });
  s += text("Action of Restriction enzyme", 754, 60) + lines(["The enzyme cuts both DNA", "strands at the same site"], 285, 188, { gap: 39 }) + lines(["EcoRI cuts the DNA between bases", "G and A only when the sequence", "GAATTC is present in the DNA"], 1011, 207, { gap: 39 });
  s += text("Vector DNA", 232, 320) + text("Foreign DNA", 855, 319) + text("EcoR1", 680, 598) + text("Sticky end", 877, 679) + text("Sticky end", 516, 851) + text("DNA fragments join at sticky ends", 698, 909) + text("Recombinant DNA", 690, 1212);
  return s;
}, { bfs: 34, bsw: 3 });
