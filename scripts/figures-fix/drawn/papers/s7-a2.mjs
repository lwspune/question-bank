import { big, sub, inSize, curve, line, poly, path, rect, circ, dot, text, lines, head, F, INK, BLUE } from "./s7-lib.mjs";
import { vi } from "./s7-v.mjs";

const AZ = "#0ea5e9";
const triD = (x, y, w, h, o = {}) => poly([[x, y - h / 2], [x, y + h / 2], [x + w, y]], { fill: o.fill ?? F.sky, w: 1.8 }) + line(x + w, y - h / 2, x + w, y + h / 2, { w: 2 });
const chev = (x, y, deg) => `<g transform="translate(${x} ${y}) rotate(${deg})">${line(-13, -8, 0, 0, { w: 2.2 })}${line(-13, 8, 0, 0, { w: 2.2 })}</g>`;

// full-wave rectifier with waveforms, 2163's big picture pixels
const rectifier = () => {
  const coil = (x, y0, n, ph, rx, dir) => { let d = `M${x} ${y0}`; for (let i = 0; i < n; i++) d += `C${x + dir * rx * 1.4} ${y0 + i * ph - 2} ${x + dir * rx * 1.4} ${y0 + (i + 1) * ph + 2} ${x} ${y0 + (i + 1) * ph}`; return path(d, { w: 2.2 }); };
  let s = rect(122, 106, 156, 194, { edge: false }) + path("M122 106H278V300H122Z", { c: AZ, w: 2.6, dash: "12 8" });
  s += line(55, 119, 106, 119) + coil(106, 119, 6, 28.5, 27, 1) + line(106, 290, 57, 290);
  s += coil(243, 153, 6, 20, 17, -1);
  s += line(173, 146, 173, 262) + line(190, 146, 190, 262);
  s += line(243, 153, 477, 153) + line(243, 273, 477, 271) + line(243, 211, 302, 211);
  s += path("M302 211V255C316 262 316 280 302 288V375", {}) + line(286, 377, 318, 377) + line(292, 383, 312, 383) + line(297, 389, 307, 389);
  s += triD(478, 153, 22, 26) + triD(476, 272, 22, 26) + line(500, 153, 637, 153) + line(498, 272, 637, 272) + line(637, 153, 637, 272) + line(637, 216, 786, 217);
  s += chev(580, 153, 0) + chev(558, 272, 0);
  s += line(710, 217, 710, 250) + poly([[710, 250], [721, 256], [699, 264], [721, 274], [699, 284], [721, 294], [699, 304], [721, 312], [710, 318]], { open: true }) + line(710, 318, 710, 361);
  s += chev(710, 238, 90) + chev(710, 348, 90) + line(302, 362, 786, 361);
  for (const p of [[427, 153], [426, 271], [301, 211], [786, 216], [785, 360]]) s += dot(...p, { r: 7.5, c: AZ });
  s += lines(["Centre-Tap", "Transformer"], 206, 65, { gap: 33 }) + text("Diode 1(D_1)", 500, 113) + text("Diode 2(D_2)", 509, 303) + text("A", 430, 175) + text("B", 429, 248) + text("Centre", 340, 187) + text("Tap", 343, 231);
  s += text("X", 704, 200) + text("Y", 710, 380) + text("*R*_L", 743, 297) + text("Output", 830, 307) + text("(a)", 378, 404);
  const wave = (y, amp, sign, x0, x1) => { const p = []; for (let x = x0; x <= x1; x += 3) p.push([x, y - sign * amp * Math.sin(((x - 145) / 145.5) * Math.PI)]); return curve(p, { c: AZ, w: 4 }); };
  s += line(145, 699, 145, 401, { arrow: "end", h: 16 }) + line(145, 548, 790, 548, { arrow: "end", h: 16 }) + text("*t*", 807, 550) + wave(548, 67, 1, 145, 749);
  s += line(143, 1004, 143, 723) + line(143, 891, 786, 890, { arrow: "end", h: 16 }) + text("*t*", 806, 890) + wave(890, 68, -1, 143, 749);
  s += line(142, 1311, 142, 1028, { arrow: "end", h: 16 }) + line(142, 1233, 788, 1233, { arrow: "end", h: 16 }) + text("*t*", 805, 1236);
  for (let x0 = 143; x0 < 749; x0 += 146.2) { const p = []; for (let i = 0; i <= 30; i++) { const x = x0 + (146.2 * i) / 30; if (x <= 749.5) p.push([x, 1233 - 69 * Math.sin((i / 30) * Math.PI)]); } s += curve(p, { c: AZ, w: 4 }); }
  for (const x of [290, 437, 582, 731]) s += line(x, 548, x, 1232, { dash: "9 7", w: 1.5 });
  s += text("Waveform at A", 78, 543, { r: -90 }) + text("Waveform at B", 87, 870, { r: -90 }) + text("(i)", 416, 637) + text("(ii)", 420, 921) + text("(b)", 457, 998);
  s += text("Output waveform", 78, 1140, { r: -90 }) + text("(across *R*_L)", 114, 1140, { r: -90 });
  for (const [x, d, tx, ax] of [[213, "D_1", 213, [241, 1128, 229, 1163]], [365, "D_2", 364, [397, 1126, 383, 1166]], [511, "D_1", 502, [548, 1116, 529, 1166]], [643, "D_2", 644, [694, 1118, 679, 1167]]]) {
    const y = d === "D_1" && x > 400 ? 1090 : 1090;
    s += text("Due to", x, y) + text(d, tx, x === 511 ? 1123 : 1128) + line(...ax, { arrow: "end", h: 14, w: 1.8 });
  }
  s += text("(c)", 457, 1303);
  return s;
};
await big("b2163", 768, 1174, 44, 24, 1.11, 30, 2.2, rectifier);

// 2165 V-I characteristic
await big("b2165", 716, 735, 40, 25, 1.772, 40, 3, () => vi(false));

// 2166 circuits + V-I
await big("b2166", 1408, 818, 40, 24, 1.005, 25, 1.7, (P) => {
  const meter = (x, y) => circ(x, y, 20, { fill: "white", w: 1.6 }) + line(x - 9, y + 11, x + 9, y - 10, { arrow: "end", h: 11, w: 1.6 });
  const W = (...p) => poly(p, { open: true, w: 1.5 });
  // (a)
  let s = W([153, 66], [56, 66], [56, 351], [171, 351]) + W([193, 66], [460, 66], [460, 200]) + W([56, 155], [205, 155]) + W([244, 155], [460, 155]);
  s += meter(173, 66) + meter(460, 220) + W([460, 240], [460, 287], [480, 306]) + W([460, 304], [460, 351], [187, 351]);
  s += triD(205, 155, 39, 40);
  s += line(171, 327, 171, 384) + line(187, 339, 187, 371, { w: 2.2 }) + line(146, 373, 196, 322, { arrow: "end", h: 14, w: 2.4 });
  s += text("+", 160, 381, { s: 30 }) + text("−", 204, 381, { s: 30 }) + text("p", 199, 184) + text("n", 246, 186);
  s += text("Voltmeter(V)", 193, 48, { a: "start" }) + lines(["Milliammeter", "(mA)"], 380, 266, { gap: 27 }) + text("Switch", 516, 331) + text("(a)", 264, 397);
  // (b)
  s += W([150, 481], [53, 481], [53, 766], [171, 766]) + W([190, 481], [457, 481], [457, 616]) + W([53, 570], [202, 570]) + W([241, 570], [457, 570]);
  s += meter(170, 481) + meter(457, 635) + W([457, 655], [457, 703], [477, 722]) + W([457, 720], [457, 766], [188, 766]);
  s += triD(202, 570, 39, 40, { fill: F.sky });
  s += line(171, 750, 171, 779, { w: 2.2 }) + line(188, 737, 188, 794) + line(212, 788, 153, 748, { arrow: "end", h: 14, w: 2.4 });
  s += text("−", 155, 788, { s: 30 }) + text("+", 201, 795, { s: 30 }) + text("p", 199, 600) + text("n", 242, 602);
  s += text("Voltmeter(V)", 196, 463, { a: "start" }) + lines(["Microammeter", "( μA )"], 363, 684, { gap: 28 }) + text("Switch", 513, 745) + text("(b)", 264, 819);
  // (c): the V-I graph; 2165 px -> these px
  s += sub(606, 790, 1, 1053, 540, 0.565, inSize(P, 42, 3, () => vi(false)));
  s += text("(c)", 1048, 819);
  return s;
});

// 2167 rectifier + V-I
await big("b2167", 768, 1945, 40, 24, 0.777, 20, 1.5, (P) => {
  // 2163 px -> 2167 big px: x (145->114, 786->567), y (153->113, 1233->865)
  let s = `<g transform="translate(${114 - 145 * 0.7} ${113 - 153 * 0.697}) scale(0.7 0.697)">${inSize(P, 29, 2.2, rectifier)}</g>`;
  s += sub(606, 790, 1, 309, 1291, 0.4365, inSize(P, 40, 3.2, () => vi(false)));
  return s;
});
