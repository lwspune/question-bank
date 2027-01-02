import * as K from "./kit.mjs";
const { start, save, line, poly, path, rect, circ, oval, dot, on, arc, curve, text, g, head, F, INK, BLUE, GREEN, GREY } = K;
const cap = (s, x, y, fs) => text(s, x, y, { s: fs });
const frac = (a, b, x, y, z, tail) => text(a, x, y - z * 0.62, { s: z }) + line(x - z * 0.4, y, x + z * 0.4, y, { w: z * 0.07 }) + text(b, x, y + z * 0.65, { s: z }) + text(tail, x + z * 0.7, y, { s: z, a: "start" });

{ // 0
  start("b0", 310, 408, { fs: 27, sw: 2.4 });
  const O = [155, 206], r = 137.5, A = on(...O, r, 150), B = on(...O, r, 30), Y = on(...O, r, 72);
  await save(path(`M${A}A${r} ${r} 0 0 1 ${B}Z`, { fill: F.sky, c: "none" }) + circ(...O, r) + line(...A, ...B) + line(...O, ...A) + line(...O, ...B)
    + arc(...O, 25, 30, 150) + dot(...Y, { r: 4.5 }) + text("A", 24, 135) + text("B", 290, 133) + text("Y", 198, 55) + text("O", 155, 228)
    + text("120°", 157, 171) + text("21 cm", 62, 188) + text("21 cm", 244, 188) + cap("Fig. 11.6", 155, 385, 18));
}
{ // 1
  start("b1", 425, 337, { fs: 18, sw: 2 });
  const C = [337, 96], r = 71;
  let disc = "", ribs = "";
  for (let k = 0; k < 8; k++) {
    const a = 94 - 45 * k, p = on(...C, r, a), q = on(...C, r, a - 45);
    disc += path(`M${C}L${p}Q${on(...C, r * 1.06, a - 22.5)} ${q}Z`, { fill: F.sky });
    ribs += line(...C, ...on(...C, r + 2, a), { w: 2.6 });
  }
  // umbrella seen from the side, drawn whole: everything sits 60 lower
  const xs = [53, 103, 160, 213, 265], top = [158, -42];
  let um = path(`M53 39C55 -10 100 -42 158 -42C216 -42 262 -10 265 39` + `Q239 27 213 39Q187 27 160 39Q131 27 103 39Q78 27 53 39Z`, { fill: F.sky });
  for (const x of [103, 160, 213]) um += path(`M${top}Q${x === 160 ? 160 : x + (x < 160 ? -8 : 8)} -10 ${x} 39`);
  um += line(158, -42, 158, -52, { w: 4 });
  um += rect(154, 34, 11, 108, { fill: F.blue }) + rect(152, 142, 15, 16, { fill: F.grey }) + dot(157, 150, { r: 2 })
    + path("M154 158V172C153 185 147 190 140 186C132 182 128 172 123 170C116 170 116 178 122 184C130 192 140 200 151 197C163 193 165 180 165 158Z", { fill: F.blue });
  await save(g(um + disc + ribs + dot(...C, { r: 5 }), { y: 60 }) + cap("Fig. 11.10", 230, 303, 24));
}
{ // 2
  start("b2", 449, 574, { fs: 30, sw: 3.4 });
  const C = [224, 241], R = 204, a = R * Math.cos(Math.PI / 6), h = R / 2;
  const hex = [90, 30, -30, -90, -150, 150].map((d) => on(...C, R, d));
  // one side's design, drawn for the top side in its own frame (t along the side, out = away from centre)
  const outer = (t) => Math.sqrt(R * R - t * t) - a;
  const zz = [[-89, 1], [-70, 0], [-56, 1], [-37, 0], [-20, 1], [0, 0], [17, 1], [38, 0], [54, 1], [74, 0], [89, 1]];
  const one = poly(zz.map(([t, o]) => [C[0] + t, C[1] - a - (o ? outer(t) : 0)]), { open: true, w: 3 })
    + [-37, 0, 37].map((t) => dot(C[0] + t, C[1] - a - outer(t) * 0.62, { r: 6 })).join("");
  let body = poly(hex, { fill: F.sky, w: 4.5 }) + circ(...C, R, { w: 4 });
  for (let k = 0; k < 6; k++) body += `<g transform="rotate(${60 * k + 30} ${C[0]} ${C[1]})">${one}</g>`;
  await save(body + cap("Fig. 11.11", 228, 524, 34));
}
{ // 3
  start("b3", 492, 568, { fs: 30, sw: 2.6 });
  const P = [33, 426];
  const tuft = (x, y) => path(`M${x - 8} ${y - 3}L${x - 3} ${y + 6}M${x} ${y - 8}V${y + 6}M${x + 8} ${y - 3}L${x + 3} ${y + 6}`, { c: GREEN, w: 3 });
  let body = rect(33, -17, 442, 443, { fill: "#ecfdf5", w: 4 });
  for (let row = 0; row < 11; row++) for (let i = 0; i < 9; i++) {
    const x = 62 + i * 47 + (row % 2) * 23, y = 6 + row * 40;
    if (x > 462 || (x > 185 && x < 425 && y > 205 && y < 410) || Math.abs(Math.hypot(x - P[0], y - P[1]) - 237) < 14) continue;
    if (Math.abs(x - 60) < 45 && y > 380) continue;
    body += tuft(x, y);
  }
  body += arc(...P, 237, 0, 90, { dash: "9 7", w: 3 }) + head(60, 189.5, 34, 189, { h: 16 }) + head(269.5, 399, 270, 425, { h: 16 });
  // horse
  const leg = (pts) => poly(pts, { fill: "white" });
  const hoof = (x, y) => poly([[x - 2, y - 9], [x + 7, y - 7], [x + 8, y + 3], [x - 8, y + 2]], { fill: INK });
  body += curve([[372, 275], [402, 283], [408, 305], [394, 345]], { w: 9, c: "#6b7280" })
    + leg([[262, 318], [238, 330], [236, 352], [247, 368], [257, 362], [249, 348], [251, 338], [280, 332]]) + hoof(252, 372)
    + leg([[262, 320], [268, 355], [262, 384], [277, 386], [282, 355], [286, 325]]) + hoof(268, 388)
    + leg([[345, 318], [336, 355], [320, 388], [335, 392], [352, 358], [366, 330]]) + hoof(326, 393)
    + leg([[362, 315], [370, 350], [366, 390], [379, 390], [386, 350], [388, 305]]) + hoof(372, 395)
    + path("M236 236C262 235 282 250 296 268C325 273 352 272 372 272C390 280 394 305 386 322C370 335 345 328 322 325C300 333 270 335 258 322C249 305 248 290 240 275C232 283 226 297 214 295C205 290 212 275 220 255C222 245 228 238 236 236Z", { fill: "white" })
    + path("M230 236L231 221L238 232L244 222L245 237", { fill: "white" })
    + curve([[244, 237], [262, 245], [276, 258], [290, 270]], { w: 8, c: "#6b7280" })
    + dot(229, 252, { r: 3 }) + line(214, 276, 236, 282) + line(236, 282, 244, 262)
    + path("M293 272C300 295 315 300 325 272", { w: 3 }) + rect(296, 286, 55, 18, { fill: F.blue }) + line(318, 304, 318, 330) + poly([[311, 340], [318, 328], [325, 340]]);
  body += curve([[218, 288], [196, 300], [182, 320], [158, 329], [138, 348], [117, 385], [90, 404], [55, 409], [37, 416]], { w: 3 })
    + line(38, 408, 38, 424, { w: 7 }) + dot(38, 408, { r: 6 });
  await save(g(body, { y: 20 }) + cap("Fig. 11.8", 276, 505, 40));
}
{ // 4
  start("b4", 311, 395, { fs: 18, sw: 2.4 });
  const C = [155, 167];
  const sp = (x, y) => { const p = []; for (let i = 0; i <= 90; i++) { const t = (i / 90) * 4.6 * Math.PI, r = 1 + (14 * i) / 90; p.push([x + r * Math.cos(t), y + r * Math.sin(t)]); } return poly(p, { open: true, c: BLUE, w: 3 }); };
  let body = circ(...C, 138, { w: 2.8 }) + circ(...C, 130.5, { c: BLUE, w: 6 }) + circ(...C, 125, { w: 2.8 });
  for (let k = 0; k < 10; k++) body += line(...C, ...on(...C, 125, 36 * k));
  for (let k = 0; k < 10; k++) { const d = 90 + 36 * k; body += sp(...on(...C, 106, d)) + sp(...on(...C, 64, d)); }
  await save(body + dot(...C, { r: 4 }) + cap("Fig. 11.9", 155, 352, 28));
}
{ // 5
  start("b5", 1124, 474, { fs: 30, sw: 3 });
  const y = 181, A = 512, B = 555, d = 43;
  await save(line(207, y, 905, y, { w: 2.2 }) + arc(A, y, d, 0, 180) + arc(B, y, 2 * d, 180, 360) + arc(A, y, 3 * d, 0, 180) + arc(B, y, 4 * d, 180, 360)
    + arc(A, y, 5 * d - 1, 0, 39, { dash: "1 12", w: 4.5 }) + dot(A, y, { r: 3.5 })
    + text("A", A, 201, { b: true }) + text("B", B, 201, { b: true })
    + text("*l*_1", A, 113, { s: 34 }) + text("*l*_2", B + 3, 282, { s: 34 }) + text("*l*_3", 528, 30, { s: 34 }) + text("*l*_4", 564, 375, { s: 34 })
    + cap("Fig. 5.4", 555, 434, 34));
}
{ // 6
  start("b6", 802, 268, { fs: 28, sw: 2.2 });
  const s = 37.15, R = 18.2;
  const rows = [[34, 161, 20], [53.5, 131, 19], [72.5, 101, 18]];
  let back = "", face = "";
  for (const [x0, y, n] of rows) for (let i = 0; i < n; i++) {
    const x = x0 + i * s, e = [x + 40, y - 64];
    back += path(`M${x - 16} ${y - 8}L${e[0] - 9} ${e[1] - 8}Q${e[0] - 4} ${e[1] - 17} ${e[0] + 5} ${e[1] - 15}Q${e[0] + 15} ${e[1] - 12} ${e[0] + 11} ${e[1] + 3}L${x + 16} ${y + 6}Z`, { fill: F.orange })
      + line(x + 3, y - 30, x + 13, y - 48, { w: 1.2 }) + line(x + 20, y - 26, x + 30, y - 47, { w: 1.2 }) + line(x + 25, y - 55, x + 30, y - 64, { w: 1.2 });
  }
  for (const [x0, y, n] of rows) for (let i = 0; i < n; i++) {
    const x = x0 + i * s;
    face += rect(x - R, y - R + 2, 2 * R, 2 * R - 4, { rx: 14, fill: "#ffedd5", w: 2.6 }) + circ(x, y, 10.5, { c: "#c2410c", w: 1.3 }) + circ(x, y, 5.5, { c: "#c2410c", w: 1.3 }) + dot(x, y, { r: 1.6, c: "#c2410c" });
  }
  await save(back + face + cap("Fig. 5.5", 405, 228, 32));
}
{ // 7
  start("b7", 1105, 266, { fs: 24, sw: 2.2 });
  const Y = 149;
  const pot = (x, y) => path(`M${x - 10} ${y - 2}C${x - 10} ${y - 12} ${x + 1} ${y - 11} ${x + 5} ${y - 6}C${x + 13} ${y - 2} ${x + 9} ${y + 5} ${x} ${y + 4}C${x - 6} ${y + 4} ${x - 10} ${y + 3} ${x - 10} ${y - 2}Z`, { fill: F.dark });
  let body = line(0, Y, 1074, Y, { c: BLUE, w: 2.6 });
  body += path("M17 83L27 149Q51 156 76 149L86 83", { fill: "white" }) + [35, 66, 50].map((x, i) => pot(x, 143 - (i === 2 ? 1 : 0))).join("")
    + oval(51.5, 83, 35, 5) + path("M17 83Q12 90 20 104M86 83Q91 90 83 104", { w: 1.6 });
  for (const x of [207, 290, 371, 453]) body += dot(x, Y, { r: 3.5 });
  for (const x of [534, 616, 699, 781, 863, 945]) body += pot(x, 143) + dot(x, 166, { r: 4 });
  // running girl
  body += circ(421, 47, 12, { fill: F.blue, c: BLUE }) + path("M424 38Q438 32 443 45L432 46", { fill: BLUE, c: BLUE })
    + path("M415 59Q432 60 445 78Q452 96 450 104L416 108Q408 90 415 59Z", { fill: F.blue, c: BLUE })
    + poly([[421, 68], [401, 82], [399, 103], [380, 107]], { open: true, c: BLUE, w: 7 }) + poly([[432, 68], [452, 78], [466, 70]], { open: true, c: BLUE, w: 7 })
    + poly([[442, 103], [455, 118], [472, 108]], { open: true, c: BLUE, w: 9 }) + poly([[423, 106], [414, 127], [428, 146]], { open: true, c: BLUE, w: 9 });
  body += curve([[975, 62], [968, 40], [1000, 30], [1020, 8], [1045, 14], [1060, 30], [1092, 45], [1060, 55], [1030, 60], [1000, 58]], { closed: true, c: GREEN })
    + curve([[985, 125], [970, 105], [990, 98], [1000, 85], [1025, 92], [1030, 112], [1060, 112], [1050, 125], [1015, 122]], { closed: true, c: GREEN })
    + path("M1005 148L1003 110M1042 148L1042 40M1052 148Q1045 100 1060 55M990 148Q1000 135 1015 148M1050 148Q1065 130 1078 148", { c: GREEN });
  body += text("5 m", 145, 163) + text("3 m", 251, 163) + text("3 m", 333, 163);
  await save(body + cap("Fig. 5.6", 533, 233, 32));
}
{ // 8
  start("b8", 366, 663, { fs: 25, sw: 2 });
  const L = (y) => 17 + ((589 - y) * 45) / 567, R = (y) => 180 - ((589 - y) * 46) / 567;
  const rail = (f, a, b, o) => line(f(a), a, f(b), b, { c: BLUE, w: 4.5, cap: "butt", ...o });
  let body = "";
  for (const f of [L, R]) body += rail(f, 22, 133) + rail(f, 145, 338, { dash: "18 14" }) + rail(f, 345, 589);
  for (const y of [109, 371, 459, 547]) body += line(L(y), y, R(y), y, { c: BLUE, w: 3 });
  for (const [x, y] of [[144, 109], [180, 459], [184, 547]]) body += line(x, y, 303, y, { dash: "1 9", w: 3 });
  body += line(231, 295, 231, 110, { arrow: "end", h: 14 }) + line(231, 366, 231, 546, { arrow: "end", h: 14 }) + text("2", 210, 332, { s: 28 }) + frac("1", "2", 234, 331, 25, "m")
    + line(298, 485, 298, 460, { arrow: "end", h: 14 }) + line(298, 521, 298, 546, { arrow: "end", h: 14 }) + text("25 cm", 298, 503)
    + text("25 cm", 100, 125) + text("45 cm", 102, 567);
  await save(body + cap("Fig. 5.7", 160, 628, 30));
}
{ // 9
  start("b9", 639, 319, { fs: 25, sw: 2.6 });
  const x0 = 141, y0 = 248, t = 22, h = (248 - 84) / 15, D = [66, -72], add = (p) => [p[0] + D[0], p[1] + D[1]];
  const pts = [[x0, y0]];
  for (let i = 0; i < 15; i++) pts.push([x0 + i * t, y0 - (i + 1) * h], [x0 + (i + 1) * t, y0 - (i + 1) * h]);
  const end = [471, y0];
  let id = "br", brick = `<clipPath id="${id}"><path d="M${[...pts, end].map((p) => p.join(" ")).join("L")}Z"/></clipPath><g clip-path="url(#${id})">`;
  for (let r = 0, y = 248; y > 70; r++, y -= 11) { brick += line(140, y, 471, y, { c: "#93c5fd", w: 2 }); for (let x = 150 + (r % 2) * 14; x < 471; x += 28) brick += line(x, y, x, y - 11, { c: "#93c5fd", w: 2 }); }
  let body = brick + "</g>";
  body += poly([end, [471, 84], add([471, 84]), add(end)], { fill: F.sky });
  for (let i = 1; i < pts.length; i++) body += poly([pts[i - 1], pts[i], add(pts[i]), add(pts[i - 1])], { fill: "white" });
  body += poly([...pts, end]);
  body += frac("1", "2", 68, 178, 26, "m") + path("M120 180Q150 190 153 222", { w: 1.6 }) + head(152, 214, 154, 234, { h: 11 }) + frac("1", "4", 20, 238, 26, "m") + path("M72 242Q104 258 128 247", { w: 1.6 }) + head(118, 250, 138, 242, { h: 11 });
  await save(body + "" + line(481, 259, 553, 178, { arrow: "both", w: 1.6 }) + text("50 m", 517, 218.5, { r: -48, bg: true }) + cap("Fig. 5.8", 306, 300, 26));
}
