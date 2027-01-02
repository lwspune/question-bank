import * as k from "./kit.mjs";
const { start, save, line, poly, rect, circ, oval, dot, text, curve, path, F, GREY, INK } = k;
let cid = 0;
// horizontal dashes kept inside an outline
const dashes = (d, x1, x2, y1, y2, gap, pat = "6 4", w = 1) => { const id = `c${cid++}`; let s = `<clipPath id="${id}"><path d="${d}" clip-rule="evenodd"/></clipPath><g clip-path="url(#${id})">`; let j = 0; for (let y = y1; y <= y2; y += gap, j++) s += line(x1 + (j % 2) * 4, y, x2, y, { w, dash: pat, c: GREY }); return s + "</g>"; };
const fill = (d, c) => `<path d="${d}" fill="${c}"/>`;

start("b2392", 387, 183, { fs: 17, sw: 1.5 });
let b = oval(195, 21, 56, 13) + oval(195, 156, 89, 20) + line(139, 21, 106, 156) + line(251, 21, 284, 156);
b += line(65, 21, 139, 21, { dash: "6 4" }) + line(63, 157, 139, 157, { dash: "6 4" }) + line(83, 21, 83, 156, { arrow: "both" }) + text("0.4", 66, 89);
b += line(264, 21, 197, 21, { arrow: "end" }) + text("Area = 10^{−3} m^2", 327, 20) + line(291, 157, 228, 157, { arrow: "end" }) + text("2 × 10^{−3} m^2", 342, 155);
await save(b);

start("b2393", 194, 145, { fs: 14, sw: 1.3 });
const left = "M41 39H54V101H41Z", rest = "M133 55H144V101A51.5 42 0 0 1 41 101H54A39.5 31 0 0 0 133 101Z";
b = fill(left, F.yellow) + fill(rest, F.blue);
for (let y = 42; y < 101; y += 7) b += line(41, y, 54, y, { w: 0.8 }) + line((y % 2 ? 45 : 50), y, (y % 2 ? 45 : 50), y + 7, { w: 0.8 });
const id = "s93"; b += `<clipPath id="${id}"><path d="${rest}"/></clipPath><g clip-path="url(#${id})">`;
for (let y = 57, j = 0; y < 144; y += 4, j++) for (let x = 42 + (j % 2) * 3; x < 145; x += 6) b += dot(x, y, { r: 0.8, c: GREY });
b += "</g>";
b += path("M41 6V101A51.5 42 0 0 0 144 101V6") + path("M54 6V101A39.5 31 0 0 0 133 101V6");
b += line(41, 39, 66, 39) + line(54, 101, 68, 101) + line(122, 55, 144, 55) + line(122, 101, 133, 101);
b += line(5, 101, 188, 101, { dash: "5 4" });
b += line(63, 39, 63, 101, { arrow: "both", h: 7 }) + line(125, 55, 125, 101, { arrow: "both", h: 7 }) + text("3*h*", 78, 73) + text("*h*", 116, 73);
b += line(46, 73, 28, 73, { arrow: "end" }) + text("ρ", 19, 72) + line(139, 60, 166, 60, { arrow: "end" }) + text("2ρ", 180, 60);
b += text("*p*", 62, 19) + text("*p*_0", 158, 27);
await save(b);

start("b2394", 404, 177, { fs: 17, sw: 1.6 });
b = line(0, 29, 325, 29) + line(0, 82, 204, 82) + line(204, 82, 268, 146) + line(256, 82, 314, 141) + line(256, 82, 325, 82);
b += line(3, 40, 49, 40, { arrow: "end" }) + line(262, 70, 308, 70, { arrow: "end" });
b += text("*v*_2 = 2 ms^{−1}", 270, 16) + text("*A*_1 = 0.2 m^2", 110, 44) + text("*A*_2 = 0.2 m^2", 252, 56);
b += text("*v*_1 = 4 ms^{−1}", 88, 100) + text("*v*_3", 282, 132) + text("*A*_3 = 0.4 m^2", 259, 161);
await save(b);

start("b2395", 418, 455, { fs: 17, sw: 1.4 });
const duct = "M77 9H198C222 11 232 27 238 40H318C326 44 326 60 318 64H238C232 80 222 95 198 96H77C92 92 92 13 77 9Z";
b = fill(duct, F.blue) + dashes(duct, 78, 320, 17, 92, 6.5, "7 4");
b += path(duct) + oval(77, 52.5, 13, 43.5, { fill: "white" }) + path("M318 40C310 44 310 60 318 64", {});
b += dot(78, 52, { r: 3.5 }) + text("*O*", 76, 70) + line(319, 51, 352, 51, { arrow: "end" }) + text("*X*", 362, 51);
const ax = (x, y0, top, yx, x1, x2) => line(x, y0, x, top, { arrow: "end" }) + line(x1, yx, x2, yx, { arrow: "end" }) + text("*p*", x + 12, top + 7) + text("*X*", x2 + 12, yx);
b += ax(47, 325, 225, 309, 33, 158) + curve([[60, 292], [82, 293]]) + path("M60 292H80C88 293 93 292 98 283C103 272 105 258 112 252C118 246 124 244 132 244H145") + text("(a)", 14, 280);
b += ax(281, 323, 222, 308, 268, 380) + path("M295 243H318C328 244 332 249 336 258C341 269 343 282 350 289C355 292 360 292 366 292H377") + text("(b)", 250, 278);
b = b.replace(curve([[60, 292], [82, 293]]), "");
b += ax(47, 452, 350, 436, 33, 158) + line(56, 391, 147, 391) + text("(c)", 14, 400);
b += ax(281, 450, 348, 435, 268, 380) + line(298, 375, 333, 413) + line(333, 413, 333, 375, { dash: "5 3" }) + line(333, 375, 366, 413) + text("(d)", 250, 399);
await save(b);

start("b2396", 219, 183, { fs: 16, sw: 1.4 });
const para = "M22 57Q31 63 40 57V105H22Z";
const water = "M22 105H40V130C40 150 70 159 110 159C150 159 180 150 180 130V57Q188.5 63 197 57V130C197 162 160 177 110 177C60 177 22 162 22 130Z";
b = fill(para, F.yellow) + fill(water, F.blue) + k.hatch(para, 9, 45, { edge: false }) + dashes(water, 22, 197, 61, 176, 5.5, "6 3", 1.1);
b += path("M22 13V130C22 162 60 177 110 177C160 177 197 162 197 130V13") + path("M40 13V130C40 150 70 159 110 159C150 159 180 150 180 130V13");
b += oval(31, 13, 10, 4, { fill: "white" }) + oval(188.5, 13, 10, 4, { fill: "white" }) + path("M22 57Q31 63 40 57") + path("M180 57Q188.5 63 197 57");
b += line(40, 105, 180, 105, { dash: "5 4" }) + line(22, 105, 40, 105, { w: 1 });
b += line(44, 56, 53, 56) + line(48, 57, 48, 104, { arrow: "both", h: 7 }) + line(164, 56, 173, 56) + line(169, 57, 169, 104, { arrow: "both", h: 7 });
b += text("*h*_1", 60, 84) + text("*h*_2", 156, 82) + text("*C*", 12, 58) + text("*A*", 208, 58) + text("*D*", 11, 119) + text("*B*", 208, 119);
await save(b);

start("b2397", 294, 167, { fs: 16, sw: 1.4 });
const blk = "M57 72H109V111H57Z", wat = "M7 28H159V91H7Z" + blk, hg = "M7 91H159V160H7Z" + blk;
b = fill("M7 28H159V91H7Z", F.blue) + fill("M7 91H159V160H7Z", F.grey) + dashes("M7 28H159V91H7Z", 8, 159, 31, 89, 5.5, "6 3", 1.1) + k.hatch("M7 91H159V160H7Z", 10, 55, { edge: false });
b += rect(57, 72, 52, 39, { fill: "white" }) + line(7, 91, 57, 91) + line(109, 91, 159, 91) + path("M7 8V160H159V8");
b += rect(62, 47, 42, 19, { fill: F.blue, edge: false }) + rect(57, 126, 52, 19, { fill: F.grey, edge: false }) + text("Water", 83, 57) + text("Mercury", 83, 136);
b += line(97, 100, 184, 100) + text("Cubical block", 236, 100);
await save(b);

start("b2398", 236, 160, { fs: 16, sw: 1.5 });
b = path("M91 52A46.4 46.4 0 1 0 91 108") + path("M91 52A72.6 72.6 0 1 1 91 108") + line(91, 52, 91, 108);
b += line(7.6, 80, 54, 80) + line(158, 80, 230.6, 80) + dot(54, 80, { r: 3.5 }) + dot(158, 80, { r: 3.5 });
b += text("4 cm", 30, 70) + text("5 cm", 193, 69) + text("*S*_1", 80, 24) + text("*S*_2", 86, 131);
await save(b);

start("b2399", 163, 143, { fs: 15, sw: 1.3 });
b = rect(8, 8, 18, 128, { fill: F.grey, edge: false }) + line(26, 8, 26, 135);
for (const y of [15, 33, 50, 68, 85, 103, 119]) b += line(9, y, 26, y) + line(9, y + 11, 26, y + 11) + line(17, y, 17, y + 11);
b += path("M26 37H66V33H102V40H122Q135 40 135 54V72H122V63Q122 51 110 51H102V57H66V54H26", { fill: F.blue });
b += line(78, 33, 78, 15) + line(87, 33, 87, 15) + rect(66, 7.5, 32, 7.5, { rx: 3.7, fill: "white" });
b += oval(128.5, 71, 6, 3, { fill: "white" });
for (const x of [122.5, 127, 131.5, 135.5]) b += line(x, 76, x, 112, { dash: "5 3" });
b += line(103, 74, 117, 74) + line(103, 114, 117, 114) + line(110, 75, 110, 113, { arrow: "both", h: 7 }) + rect(104, 86, 12, 16, { fill: "white", edge: false }) + text("*h*", 110, 94);
b += text("*A*_0", 150, 72) + text("*A*", 147, 111);
await save(b);

start("b2400", 311, 180, { fs: 16, sw: 1.4 });
const liq = "M32 77H162L261 31L285 68L197 101.5L281 140L260 170L162 125H32Z";
b = fill(liq, F.blue);
const id2 = "p00"; b += `<clipPath id="${id2}"><path d="${liq}"/></clipPath><g clip-path="url(#${id2})">`;
for (let y = 36, j = 0; y < 170; y += 6, j++) for (let x = 34 + (j % 2) * 4; x < 285; x += 8) b += dot(x, y, { r: 0.7, c: GREY });
b += "</g>";
b += poly([[32, 72], [162, 72], [261, 28]], { open: true }) + poly([[32, 77], [164, 77], [263, 34]], { open: true });
b += poly([[32, 130], [162, 130], [260, 173]], { open: true }) + poly([[32, 125], [164, 125], [262, 167]], { open: true });
b += poly([[279, 65], [190, 101.5], [279, 142]], { open: true }) + poly([[286, 70], [204, 101.5], [286, 137]], { open: true });
b += line(48, 38, 48, 141, { dash: "7 5" }) + line(241, 22, 275, 82) + line(286, 117, 264, 157, { dash: "7 5" });
const num = (t, x, y) => circ(x, y, 10, { fill: "white" }) + text(t, x, y);
b += num("1", 49, 27) + num("3", 232, 16) + num("2", 293, 107);
await save(b);
