import * as k from "./kit.mjs";
const { start, save, line, poly, rect, circ, oval, dot, text, curve, path, F, GREY } = k;
const fill = (d, c) => `<path d="${d}" fill="${c}"/>`;

start("b2404", 407, 273, { fs: 15, sw: 1.5 });
let b = path("M22 68H80C95 68 100 53 120 53H255C275 53 285 66 285 83V165C285 180 296 186 315 186H390");
b += path("M22 88H80C100 88 100 104 122 104H218C232 104 237 112 237 124V190C237 215 258 231 287 231H390");
for (const [x, a, c] of [[30, 45, 113], [50, 45, 113], [168, 37, 118], [196, 37, 118], [342, 168, 249], [371, 168, 249]]) b += line(x, a, x, c, { dash: "7 5" });
b += text("(*R* = radius of cross-section)", 188, 24, { s: 16 }) + text("*R*_1", 70, 58) + text("*R*_2", 214, 42) + text("*R*_3", 325, 174);
b += text("*R*_2 > *R*_1 and", 355, 79) + text("*R*_2 = *R*_3", 345, 105) + text("Section 1", 47, 132) + text("Section 2", 182, 136) + text("Section 3", 358, 261);
await save(b);

start("b2405", 283, 178, { fs: 15, sw: 1.4 });
const merc = "M81 95H94V117A39.5 39 0 0 0 173 117V95H187V117A53 52 0 0 1 81 117Z";
b = fill(merc, F.grey) + fill("M81 45H94V95H81Z", F.blue) + fill("M173 22H187V95H173Z", F.yellow);
b += `<clipPath id="m"><path d="${merc}"/></clipPath><g clip-path="url(#m)">`;
for (let y = 97, j = 0; y < 170; y += 4, j++) for (let x = 82 + (j % 2) * 3; x < 188; x += 6) b += dot(x, y, { r: 0.8, c: GREY });
b += "</g>" + path("M81 7V117A53 52 0 0 0 187 117V7") + path("M94 7V117A39.5 39 0 0 0 173 117V7");
b += line(81, 45, 106, 45) + line(81, 95, 106, 95) + line(156, 22, 187, 22) + line(156, 95, 187, 95);
b += line(101, 46, 101, 94, { arrow: "both" }) + line(161, 23, 161, 94, { arrow: "both" });
b += text("10 cm", 117, 69, { r: -90 }) + text("12.5 cm", 148, 60, { r: -90 });
b += text("Water", 27, 73) + line(52, 73, 79, 73, { arrow: "end" }) + text("Spirit", 240, 49) + line(218, 49, 190, 49, { arrow: "end" }) + text("Mercury", 250, 128) + line(216, 128, 189, 128, { arrow: "end" });
await save(b);

start("b2406", 187, 196, { fs: 14, sw: 1.4 });
b = fill("M71.5 40A41.5 9.5 0 0 0 154.5 40L182 151A68.5 17.5 0 0 0 45 151Z", F.blue);
b += oval(113, 40, 41.5, 9.5, { fill: "white" }) + oval(113.5, 151, 68.5, 17.5) + line(71.5, 40, 45, 151) + line(154.5, 40, 182, 151);
b += text("Area = 10^{−3} m^2", 109, 14) + text("Area = 2 × 10^{−3} m^2", 112, 184);
b += line(23, 84, 23, 40, { arrow: "end" }) + line(23, 112, 23, 157, { arrow: "end" }) + text("0.4 m", 25, 98);
await save(b);

start("b2407", 363, 143, { fs: 14.5, sw: 1.4 });
b = line(45, 9, 320, 9) + line(45, 50, 141, 50) + line(183, 50, 320, 50) + line(141, 50, 184, 130) + line(183, 50, 220, 117);
b += oval(82, 29.5, 9, 20.5, { dash: "2 2" }) + oval(261, 29.5, 9, 20.5, { dash: "2 2" }) + oval(190, 103, 19, 9, { r: -28, dash: "3 2" });
b += text("0.12 m^2", 45, 30) + line(84, 30, 115, 30, { arrow: "end" }) + text("3 ms^{−2}", 144, 30);
b += text("0.12 m^2", 222, 30) + line(262, 30, 299, 30, { arrow: "end" }) + text("1.5 ms^{−2}", 332, 30);
b += text("0.18 m^2", 176, 68, { r: 61 }) + line(194, 104, 205, 125, { arrow: "end" }) + text("*v*", 212, 134);
await save(b);

start("b2408", 187, 194, { fs: 16, sw: 1.4 });
b = line(18, 166, 18, 3, { arrow: "end" }) + line(18, 166, 185, 166, { arrow: "end" });
for (const [t, x, y, lx, ly] of [["D", 69, 34, 72, 26], ["C", 96, 55, 105, 49], ["B", 130, 87, 139, 82], ["A", 158, 117, 168, 115]]) b += line(18, 166, x, y) + text(`*${t}*`, lx, ly);
b += text("*O*", 11, 179) + text("Elongation", 110, 181);
await save(b);

start("b2409", 197, 195, { fs: 16, sw: 1.4 });
const O = [28, 170], A = [28 + 139 / Math.tan(Math.PI / 3), 31], B = [172, 170 - 144 * Math.tan(Math.PI / 6)];
b = line(...O, 28, 7, { arrow: "end" }) + line(...O, 193, 170, { arrow: "end" }) + line(...O, ...A) + line(...O, ...B);
b += k.arc(28, 170, 67, 0, 60) + k.arc(28, 170, 32, 0, 30) + text("60°", 94, 118) + text("30°", 78, 161);
b += text("*A*", A[0] + 11, 32) + text("*B*", B[0] + 11, B[1]) + text("Stress", 14, 107, { r: -90 }) + text("Strain", 112, 184);
await save(b);

start("b2410", 276, 98, { fs: 15, sw: 1.4 });
b = line(15, 7, 15, 89) + line(263, 7, 263, 90) + line(6, 89, 23, 89) + line(255, 90, 272, 90);
b += line(15, 7, 263, 7, { dash: "6 4" }) + line(139, 7, 139, 39, { dash: "5 3" }) + poly([[15, 7], [139, 39], [263, 7]], { open: true }) + line(139, 39, 139, 64);
b += k.hatch("M122 64H155V81H122Z", 6, 45) + text("*x*", 149, 22) + text("*m*", 170, 73, { s: 17 });
await save(b);

start("b2411", 189, 154, { fs: 15, sw: 1.4 });
b = line(23, 133, 23, 7, { arrow: "end" }) + line(23, 133, 146, 133, { arrow: "end" });
b += curve([[23, 133], [34, 126], [42, 108], [51, 81], [63, 58], [74, 42], [87, 33], [103, 31]]) + curve([[23, 133], [38, 130], [53, 122], [66, 107], [77, 85], [88, 58], [95, 41], [103, 31]]);
b += text("Extension", 13, 77, { r: -90 }) + text("Force", 97, 146);
await save(b);

start("b2412", 139, 86, { fs: 13, sw: 1.3 });
b = line(12, 23, 135, 23) + line(12, 61, 135, 61) + line(73, 24, 73, 60, { arrow: "both", h: 7 }) + rect(68, 35, 10, 14, { fill: "white", edge: false });
b += text("*V*", 22, 43, { over: "arrow" }) + text("= 5m/s", 49, 43) + text("60m", 97, 43) + text("*A*", 74, 76, { s: 15 }) + text("*B*", 75, 12, { s: 15 });
await save(b);

start("b2413", 282, 81, { fs: 14.5, sw: 1.4 });
b = line(133, 8, 241, 8, { arrow: "end" }) + line(133, 8, 39.5, 62, { arrow: "end" }) + dot(133, 8, { r: 3 }) + k.arc(133, 8, 21, 210, 360);
b += text("*θ* = 150°", 149, 40) + text("*v*_0 = 8m/s", 245, 27) + text("*a* = 2m/s^2", 52, 72);
await save(b);
