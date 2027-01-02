import * as k from "./kit.mjs";
const { start, save, line, poly, rect, oval, dot, text, curve, path, F, GREY } = k;
const fill = (d, c) => `<path d="${d}" fill="${c}"/>`;
let cid = 0;
const dashes = (d, x1, x2, y1, y2, gap, pat, w = 1) => { const id = `c${cid++}`; let s = `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">`; let j = 0; for (let y = y1; y <= y2; y += gap, j++) s += line(x1 + (j % 2) * 5, y, x2, y, { w, dash: pat }); return s + "</g>"; };

start("b2401", 376, 319, { fs: 16, sw: 1.4 });
const oil = "M40 58H68V233H40Z";
const water = "M195 100H222V230A91 81 0 0 1 40 230H68A63.5 53 0 0 0 195 230Z";
let b = fill(oil, F.yellow) + fill(water, F.blue) + dashes(oil, 40, 68, 63, 231, 6, "7 3", 0.9) + dashes(water, 40, 222, 109, 306, 10, "11 7", 1.1) + dashes("M40 233H68V240H40Z", 40, 68, 238, 238, 10, "11 7");
b += path("M40 28V230A91 81 0 0 0 222 230V28") + path("M68 28V230A63.5 53 0 0 0 195 230V28");
const dl = (x1, y, x2) => line(x1, y, x2, y, { dash: "5 4" });
b += line(40, 58, 68, 58) + dl(68, 58, 250) + line(195, 60, 222, 60) + line(195, 100, 222, 100) + dl(98, 100, 195) + dl(222, 100, 250) + dl(98, 164, 250) + dl(40, 233, 250);
b += line(240, 61, 240, 98, { arrow: "both", h: 8 }) + text("10 mm", 276, 80) + text("Final water level", 250, 106, { a: "start", s: 14 }) + text("Initial water level", 250, 165, { a: "start", s: 14 });
b += line(131, 133, 131, 102, { arrow: "end" }) + line(131, 148, 131, 163, { arrow: "end" }) + line(131, 196, 131, 166, { arrow: "end" }) + line(131, 218, 131, 231, { arrow: "end" });
b += text("65 mm", 132, 140) + text("65 mm", 132, 207);
b += text("P_a", 63, 22) + text("P_a", 215, 22) + text("*A*", 27, 60) + text("*B*", 25, 233) + text("*C*", 262, 236) + text("*F*", 181, 47) + text("*E*", 179, 87) + text("*D*", 179, 150) + text("Oil", 19, 145) + text("Water", 248, 283);
await save(b);

start("b2402", 447, 340, { fs: 17, sw: 1.5 });
const ax = (x, top, y, x2) => line(x, y, x, top, { arrow: "end" }) + line(x, y, x2, y, { arrow: "end" });
b = ax(57, 6, 137, 193) + curve([[57, 137], [67, 105], [80, 77], [97, 55], [120, 37], [147, 24]]) + text("ST", 36, 45) + text("(a)", 17, 82) + text("Temp", 117, 154) + text("*x*", 202, 137);
b += ax(313, 6, 136, 440) + line(319, 40, 404, 128) + text("ST", 292, 42) + text("(b)", 264, 82) + text("Temp", 378, 154);
b += ax(57, 180, 308, 196) + line(57, 216, 150, 216) + text("ST", 36, 220) + text("(c)", 17, 248) + text("Temp", 115, 322);
b += ax(313, 165, 292, 441) + curve([[321, 211], [329, 239], [342, 263], [358, 278], [377, 288], [396, 295], [415, 299]]) + text("ST", 291, 217) + text("(d)", 264, 247) + text("Temp", 378, 323);
await save(b);

start("b2403", 239, 214, { fs: 17, sw: 1.7 });
const jet = "M115 163C160 165 218 172 233 201L224 207C206 172 150 179 115 178Z";
b = fill("M7 28H115V188H7Z", "#eff6ff") + fill(jet, F.blue);
b += path("M7 10V188H115V8") + line(9, 28, 135, 28, { dash: "7 5" }) + dot(58, 27, { r: 4 });
for (const [x, y] of [[15, 40], [82, 65], [37, 101], [77, 141], [14, 172]]) b += line(x, y, x + 12, y) + line(x + 7, y + 6, x + 15, y + 6);
b += path("M115 163C160 165 218 172 233 201") + path("M115 178C150 179 206 172 224 207") + oval(115, 170.5, 4.5, 8, { fill: "white" });
b += line(129, 30, 129, 163, { arrow: "both" }) + text("5 m", 152, 98, { s: 19 });
await save(b);
