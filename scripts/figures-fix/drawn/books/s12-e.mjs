import { start, save, line, head, text, circ, dot, path, curve, poly, rect, right, INK, F, GREY, sheet } from "./s12-h.mjs";
const PINK = "#f9a8d4", MAIN = "#93c5fd";

{ // 640
  const { X, Y, T, D, L, H, PL, U } = sheet(1.609);
  start("b640", 748, 809, { fs: 48, sw: 3 });
  let s = L(44, 697, 1173, 697);
  const q = (d) => path(d, { w: 3.2 });
  const A = [X(630), Y(697)], B = [X(791), Y(697)];
  const r1 = B[0] - A[0];
  // P1 centre A, radius AB; P2 centre B, radius 2AB; P3 centre A, radius 3AB
  const P1l = A[0] - r1, P2r = B[0] + 2 * r1, P3l = A[0] - 3 * r1;
  s += q(`M${B[0]} ${B[1]}A${r1} ${r1} 0 0 0 ${P1l} ${A[1]}`);
  s += q(`M${P1l} ${A[1]}A${2 * r1} ${2 * r1} 0 0 0 ${P2r} ${A[1]}`);
  const R = 3 * r1, a = (192 * Math.PI) / 180;
  s += q(`M${P2r} ${A[1]}A${R} ${R} 0 0 0 ${P3l} ${A[1]}A${R} ${R} 0 0 0 ${A[0] + R * Math.cos(a)} ${A[1] - R * Math.sin(a)}`);
  s += D(630, 697, { r: 5.5 });
  s += T("A", 634, 742) + T("B", 801, 742) + T("P_1", 610, 440) + T("P_2", 749, 1085) + T("P_3", 610, 148);
  await save(s);
}
{ // 641
  const { X, Y, T, U } = sheet(0.917);
  start("b641", 1644, 190, { fs: 44, sw: 4 });
  let s = "";
  ["A","B","C","D","E","A"].forEach((l, i) => { const x = [67, 330, 593, 855, 1118, 1381][i]; s += rect(X(x), Y(47), U(152), U(152), { rx: U(45), fill: F.white, c: "#1d4ed8", w: 4 }) + T(l, x + 76, 121); });
  await save(s);
}
{ // 642
  const { X, Y, T, D, L, H, PL, U } = sheet(1.883);
  start("b642", 705, 496, { fs: 46, sw: 2.6 });
  const A = [381, 144], B = [959, 144], C = [1187, 794], Dd = [155, 794];
  let s = PL([A, B, C, Dd], { open: false });
  s += L(381, 144, 381, 794) + PL([[381,733],[446,733],[446,794]]);
  const tick = (x, y, ux, uy) => { const l = Math.hypot(ux, uy), ax = ux / l, ay = uy / l, nx = -ay, ny = ax; let o = ""; for (const k of [-11, 11]) { const cx = x + ax * k, cy = y + ay * k; o += L(cx - nx * 30, cy - ny * 30, cx + nx * 30, cy + ny * 30, { w: 2 }); } return o; };
  s += tick(278, 454, -226, 650) + tick(1063, 437, 228, 650);
  s += L(163, 868, 163, 935) + L(1188, 868, 1188, 935) + L(490, 906, 163, 906, { arrow: "end", h: 24 }) + L(864, 906, 1188, 906, { arrow: "end", h: 24 });
  s += T("A", 346, 98) + T("B", 1008, 98) + T("*x*", 698, 106) + T("(*x* − 4)", 540, 368) + T("(*x* − 2)", 1225, 378) + T("D", 127, 832) + T("M", 381, 830) + T("C", 1238, 828) + T("(2*x* + 1)", 677, 895);
  await save(s);
}
// graph paper
const paper = (S, x0, y0, x1, y1, big, ox, oy) => { const { L } = S; let s = ""; const st = big / 10; for (let i = Math.ceil((x0 - ox) / st); ox + i * st <= x1; i++) s += L(ox + i * st, y0, ox + i * st, y1, { c: i % 10 === 0 ? "#b9bfc9" : i % 5 === 0 ? "#d3d7de" : "#e9ebef", w: i % 10 === 0 ? 1 : 0.6, cap: "butt" }); for (let i = Math.ceil((y0 - oy) / st); oy + i * st <= y1; i++) s += L(x0, oy + i * st, x1, oy + i * st, { c: i % 10 === 0 ? "#b9bfc9" : i % 5 === 0 ? "#d3d7de" : "#e9ebef", w: i % 10 === 0 ? 1 : 0.6, cap: "butt" }); return s; };
const frame = (S, a, b, c, d) => S.PL([[a, b], [c, b], [c, d], [a, d]], { open: false, w: 1.5 });
const zig = (S, x, y, k = 1) => S.PL([[x, y], [x + 10 * k, y], [x + 17 * k, y - 15 * k], [x + 30 * k, y + 15 * k], [x + 38 * k, y]]);

{ // 643
  const S = sheet(1.197), { X, Y, T, D, L, H, PL, U } = S;
  start("b643", 1073, 1086, { fs: 38, sw: 2.2 });
  let s = paper(S, 170, 104, 1318, 1164, 105.9, 276, 1059) + frame(S, 153, 86, 1319, 1180);
  s += L(276, 1160, 276, 108, { arrow: "both", h: 18 }) + L(175, 1059, 297, 1059, { arrow: "start", h: 18 }) + zig(S, 297, 1059) + L(335, 1059, 1308, 1059, { arrow: "end", h: 18 });
  for (const y of [210, 316, 422, 528, 634, 740, 846, 952, 1059]) s += D(276, y, { r: 4.6 });
  for (const x of [435, 487, 594, 700, 806, 912, 1018, 1124, 1177, 1229]) s += D(x, 1059, { r: 4.6 });
  const pts = [[435,1059],[541,846],[648,634],[753,528],[859,422],[965,687],[1071,898],[1177,1059]];
  s += PL(pts);
  for (const p of pts.slice(1, -1)) s += D(...p, { r: 4.6 });
  const o = { bg: false };
  [["60",422],["50",528],["40",634],["30",740],["20",846],["10",952]].forEach(([t, y]) => { s += T(t, 262, y, { a: "end" }); });
  ["20","30","40","50","60","70","80","90"].forEach((t, i) => { s += T(t, [388,492,596,702,808,914,1020,1140][i], 1105); });
  s += T("100", 1236, 1105) + T("X", 1301, 1102) + T("X′", 214, 1114) + T("Y′", 320, 1140) + T("Y", 312, 137) + T("Students", 108, 628, { r: -90 }) + T("Marks", 783, 1207);
  s += T("Scale", 700, 135, { a: "start" }) + T("X-Axis : 1 cm = 2 marks", 700, 214, { a: "start", bg: true }) + T("Y-Axis : 1 cm = 10 students", 700, 299, { a: "start", bg: true });
  s += T("(65, 60)", 820, 386, { bg: true }) + T("(55, 50)", 730, 522, { a: "end", bg: true }) + T("(45, 40)", 630, 624, { a: "end", bg: true }) + T("(35, 20)", 528, 838, { a: "end", bg: true }) + T("(75, 35)", 975, 680, { a: "start", bg: true }) + T("(85, 15)", 1084, 894, { a: "start", bg: true });
  s += T("fig 6.6", 783, 1296, { s: 36 });
  await save(s);
}
const pie = (S, c, r, cuts, fills) => { const { X, Y, U } = S; let s = ""; const pt = (a) => [X(c[0]) + U(r) * Math.cos((a * Math.PI) / 180), Y(c[1]) - U(r) * Math.sin((a * Math.PI) / 180)]; let a = cuts[0]; for (let i = 1; i < cuts.length; i++) { const b = a - cuts[i], [x0, y0] = pt(a), [x1, y1] = pt(b); s += path(`M${X(c[0])} ${Y(c[1])}L${x0} ${y0}A${U(r)} ${U(r)} 0 ${cuts[i] > 180 ? 1 : 0} 1 ${x1} ${y1}Z`, { fill: fills[i - 1], w: 2.6 }); a = b; } return s; };
{ // 644
  const S = sheet(2.254), { X, Y, T } = S;
  start("b644", 518, 576, { fs: 30, sw: 2.6 });
  // clockwise from the top edge of Food
  let s = pie(S, [606, 603], 561, [101.5, 48, 72, 72, 90, 36, 18, 24], [F.orange, F.yellow, F.green, F.sky, F.purple, F.pink, F.grey]);
  s += T("Food", 693, 255, { s: 34 }) + T("48°", 652, 437, { s: 32 }) + T("Construction", 966, 510, { r: 59, s: 34 }) + T("72°", 722, 585, { s: 32 }) + T("72°", 683, 702, { s: 32 }) + T("Hotels", 812, 822, { s: 34 }) + T("90°", 513, 668, { s: 32 }) + T("Production", 364, 773, { s: 28 });
  s += T("Administration", 266, 443, { r: 16, s: 21 }) + T("or Admin", 243, 532, { r: 14, s: 21 }) + T("36°", 418, 570, { s: 30 });
  s += T("Electricity 18°", 340, 322, { r: 45, s: 19 }) + T("Agriculture 24°", 452, 268, { r: 61, s: 19 });
  s += T("fig 6.13", 640, 1250, { s: 32 });
  await save(s);
}
{ // 645
  const S = sheet(1.777), { X, Y, T } = S;
  start("b645", 578, 731, { fs: 32, sw: 2.6 });
  let s = pie(S, [558, 622], 515, [180, 120, 60, 30, 90, 60], [F.yellow, F.green, F.pink, F.sky, F.orange]);
  s += T("Immovable", 447, 392) + T("Property", 447, 477) + T("120°", 494, 576) + T("Shares", 890, 447) + T("60°", 673, 587) + T("60°", 441, 680) + T("30°", 744, 680) + T("Post", 947, 718) + T("Mutual", 258, 706) + T("fund", 258, 803) + T("90°", 585, 756) + T("Deposit in", 628, 847) + T("bank", 628, 933);
  s += T("fig 6.14", 575, 1272, { s: 34 });
  await save(s);
}
{ // 646
  const S = sheet(1.035), { X, Y, T, D, L, PL } = S;
  start("b646", 942, 1254, { fs: 38, sw: 2.2 });
  let s = paper(S, 146, 71, 990, 1166, 84.4, 229, 1082) + frame(S, 130, 69, 1002, 1180);
  s += L(229, 1164, 229, 77, { arrow: "both", h: 18 }) + L(147, 1082, 988, 1082, { arrow: "both", h: 18 });
  const ys = [997, 912, 828, 743, 659, 574, 490, 406, 321, 237, 153];
  ys.forEach((y, i) => { s += D(229, y, { r: 4.6 }) + T(String((i + 1) * 2), 217, y, { a: "end" }); });
  for (const x of [229, 313, 398, 482, 567, 651, 736, 820, 906]) s += D(x, 1082, { r: 4.6 });
  const pts = [[271,1082],[356,743],[440,490],[525,237],[609,406],[693,659],[778,1082]];
  s += PL(pts);
  for (const p of pts) s += D(...p, { r: 4.2 }) + circ(X(p[0]), Y(p[1]), 7.5, { w: 1.2 });
  s += T("(15, 8)", 348, 724, { a: "end", bg: true }) + T("(25, 14)", 430, 484, { a: "end", bg: true }) + T("(35, 20)", 486, 208, { bg: true }) + T("(45, 16)", 624, 406, { a: "start", bg: true }) + T("(55, 10)", 712, 654, { a: "start", bg: true });
  ["10","20","30","40","50","60","70","80"].forEach((t, i) => { s += T(t, [320,402,486,570,652,736,820,905][i], 1117); });
  s += T("0", 208, 1108) + T("X", 959, 1113) + T("X′", 172, 1113) + T("Y′", 262, 1144) + T("Y", 263, 103) + T("Frequency", 88, 620, { r: -90, s: 46 }) + T("Class", 616, 1222, { s: 46 });
  s += T("Scale", 588, 141, { a: "start", s: 42, bg: true }) + T("X-Axis :1 cm = 2 rupees", 588, 192, { a: "start", bg: true, s: 32 }) + T("Y-Axis : 1 cm : 5 funds", 588, 238, { a: "start", bg: true, s: 32 });
  s += T("fig 6.4", 608, 1292, { s: 40 });
  await save(s);
}
{ // 647
  const S = sheet(1.286), { X, Y, T, D, L, PL, U } = S;
  start("b647", 1014, 640, { fs: 30, sw: 2 });
  let s = paper(S, 119, 52, 1330, 780 - 0, 72.6, 192, 707) + "";
  s = paper(S, 119, 52, 1330, 780, 72.6, 192, 707) + frame(S, 114, 41, 1333, 786);
  s += L(192, 778, 192, 54, { arrow: "both", h: 14 }) + L(119, 707, 209, 707, { arrow: "start", h: 14 }) + zig(S, 209, 707, 0.8) + L(239, 707, 1325, 707, { arrow: "end", h: 14 });
  [634, 561, 488, 416, 343, 270, 197, 124].forEach((y, i) => { s += D(192, y, { r: 3.8 }) + T(String((i + 1) * 4), 175, y, { a: "end" }); });
  const xs = [265, 337, 410, 483, 555, 628, 701, 773, 846, 918, 991, 1063, 1136, 1209, 1282];
  for (const x of xs) s += D(x, 707, { r: 3.8 });
  for (let i = 0; i < 15; i += 2) s += L(xs[i], 707, xs[i], 727, { w: 1.4 });
  const pts = [[265,707],[410,634],[555,470],[701,435],[846,361],[991,398],[1136,598],[1282,707]];
  s += PL(pts);
  for (const p of pts) s += D(...p, { r: 3.4 }) + circ(X(p[0]), Y(p[1]), 5.5, { w: 1 });
  ["17.5","18.5","19.5","20.5","21.5","22.5","23.5","24.5"].forEach((t, i) => { s += T(t, [288,428,567,710,850,990,1130,1255][i], 743); });
  s += T("0", 175, 724) + T("X", 1316, 733) + T("X′", 118, 738) + T("Y′", 232, 772) + T("Y", 219, 82) + T("Frequency (No. of children)", 82, 412, { r: -90, s: 34 }) + T("Class mark (Weight-kg)", 703, 815, { s: 34 });
  s += T("Scale", 876, 79, { a: "start", s: 34, bg: true }) + T("X-Axis :2  cm = 1  kg", 876, 143, { a: "start", bg: true }) + T("Y-Axis : 1 cm = 4 children", 876, 212, { a: "start", bg: true });
  await save(s);
}
{ // 648
  const S = sheet(1.705), { X, Y, T, D, L, PL, U } = S;
  start("b648", 762, 572, { fs: 31, sw: 2 });
  let s = paper(S, 180, 63, 1327, 912, 85, 309, 827) + frame(S, 161, 47, 1329, 924);
  const bars = [[437,566,487,"#bfdbfe"],[566,695,148,"#3b82f6"],[695,823,318,"#dbeafe"],[823,952,403,"#93c5fd"],[952,1080,573,"#eff6ff"]];
  for (const [a, b, t, f] of bars) s += PL([[a,827],[a,t],[b,t],[b,827]], { open: false, fill: f });
  s += L(309, 910, 309, 63, { arrow: "both", h: 16 }) + L(185, 827, 336, 827, { arrow: "start", h: 16 }) + zig(S, 336, 827) + L(374, 827, 1324, 827, { arrow: "end", h: 16 });
  [742, 657, 572, 487, 402, 317, 232, 147].forEach((y, i) => { s += D(309, y, { r: 4.2 }) + T(String((i + 1) * 5), 293, y, { a: "end" }); });
  ["7.5","9.5","11.5","13.5","15.5","17.5"].forEach((t, i) => { s += T(t, [452,589,697,836,960,1093][i], 862); });
  s += T("X", 1291, 857) + T("X′", 213, 873) + T("Y′", 357, 903) + T("Y", 366, 90) + T("Frequency", 100, 443, { r: -90, s: 38 }) + T("Classes", 751, 959, { s: 38 });
  s += T("Scale", 735, 91, { a: "start", bg: true, s: 34 }) + T("X-Axis :1 cm = ₹ 2", 735, 174, { a: "start", bg: true }) + T("Y-Axis : 1 cm = 5 Funds", 735, 255, { a: "start", bg: true });
  await save(s);
}
