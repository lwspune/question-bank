import * as k from "./kit.mjs";
const { start, save, line, poly, rect, circ, dot, text, F, ground } = k;

start("b2388", 279, 366, { fs: 22, sw: 2.2 });
let b = circ(136, 98, 39) + line(97, 98, 97, 286) + line(175, 98, 175, 286);
b += line(136, 98, 136, 10) + k.head(136, 98, 136, 4, { h: 22 }) + dot(136, 98, { r: 5 });
for (const [x, t] of [[71, "3 kg"], [150, "2 kg"]]) b += rect(x, 286, 57, 57, { fill: F.blue }) + text(t, x + 28.5, 320);
b += ground([0, 343], [277, 343]) + text("F", 119, 28, { s: 26 });
await save(b);

start("b2389", 141, 198, { fs: 17, sw: 1.8 });
b = rect(7, 96, 95, 94, { fill: F.blue }) + line(54, 96, 54, 12, { arrow: "end", h: 12 }) + line(130, 174, 130, 90, { arrow: "end", h: 12 });
b += text("String", 60, 17, { a: "start" }) + text("*2m*", 55, 147, { s: 19 });
await save(b);

start("b2390", 452, 152, { fs: 20, sw: 1.7 });
b = "";
for (const [x1, x2, y1, y2, a, c, t, tx] of [[22.5, 134.5, 49, 115, [9, 11], [148, 11], "(a)", 80], [182, 294, 50, 116, [182, 10], [294, 10], "(b)", 238], [341, 450, 52, 118, [355, 14], [436, 14], "(c)", 392]]) {
  b += rect(x1, y1, x2 - x1, y2 - y1) + line(...a, x1, y1) + line(...c, x2, y1) + dot(...a, { r: 4 }) + dot(...c, { r: 4 }) + text(t, tx, 136);
}
await save(b);

start("b2391", 455, 71, { fs: 20, sw: 1.7 });
b = ground([8, 55], [398, 55]);
for (const [x, i] of [[14, 3], [147, 2], [285, 1]]) b += rect(x, 5, 51, 50, { rx: 11, fill: F.blue }) + text(`*m*_${i}`, x + 25.5, 29);
b += line(65, 30, 147, 30) + line(198, 30, 285, 30) + line(336, 30, 393, 30, { arrow: "end", h: 14 });
b += text("*T*_2", 249, 14) + text("40 N", 425, 32);
await save(b);
