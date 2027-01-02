import * as k from "./kit.mjs";
const { start, save, line, poly, rect, circ, dot, text, curve, path, F, GREY, INK } = k;
// floor with strokes slanting "\" (dir=-1) or "/" (dir=1)
const floor = (x1, x2, y, h, gap, dir) => { let s = line(x1, y, x2, y); for (let x = x1 + (dir < 0 ? 0 : h * 0.6); x <= x2 - (dir < 0 ? h * 0.6 : 0); x += gap) s += line(x, y, x - dir * h * 0.6, y + h, { w: 1 }); return s; };

start("b2378", 342, 65, { fs: 17, sw: 1.5 });
let b = floor(0, 338, 51, 10, 9, -1);
for (const [x, w, m] of [[27, 53, 1], [134, 51, 2], [240, 50, 3]]) b += rect(x, 7, w, 44, { fill: F.blue }) + text(`*m*_${m}`, x + w / 2, 30);
b += line(80, 29, 134, 29) + line(185, 29, 240, 29) + line(290, 29, 338, 29, { arrow: "end" });
b += text("*T*_1", 105, 16) + text("*T*_2", 211, 16) + text("*T*_3", 309, 16);
await save(b);

start("b2379", 300, 77, { fs: 17, sw: 1.5 });
b = floor(0, 300, 55, 11, 9, -1);
for (const [x, a, m] of [[56.5, "A", "m"], [125.5, "B", "2 m"], [195, "C", "4 m"]]) b += rect(x, 3, 69.5, 52, { fill: F.blue }) + text(a, x + 35, 17, { b: true }) + text(m, x + 35, 40);
b += line(0, 29, 56.5, 29, { arrow: "end" }) + text("*F*", 24, 43);
await save(b);

start("b2380", 228, 112, { fs: 17, sw: 1.5 });
const A = [8, 7], C = [210, 103], B = [8, 103], u = [(C[0] - A[0]) / 223.66, (C[1] - A[1]) / 223.66];
const ang = Math.atan2(96, 202), n = [Math.sin(ang), -Math.cos(ang)];
const p = (d) => [8 + d * Math.cos(ang), 7 + d * Math.sin(ang)], q = (d, h) => [p(d)[0] + n[0] * h, p(d)[1] + n[1] * h];
b = poly([A, B, C], { fill: F.grey }) + poly([p(61), q(61, 24), q(84, 24), p(84)], { fill: F.blue });
b += line(...k.meet([0, 74], [10, 74], A, C), 208, 74, { arrow: "end" }) + text("*a*", 218, 74);
b += k.arc(210, 103, 35, 180 - (ang * 180) / Math.PI, 180) + text("α", 165, 93);
await save(b);

start("b2381", 210, 156, { fs: 15, sw: 1.2 });
const wheel = (x) => { let s = circ(x, 24, 11.5, { fill: "white" }) + circ(x, 24, 9, { w: 0.7 }); for (let a = 0; a < 360; a += 45) s += line(x, 24, ...k.on(x, 24, 9, a), { w: 0.7 }); return s + dot(x, 24, { r: 2.5 }); };
b = rect(50, 25, 112, 10, { fill: F.grey }) + rect(50, 35, 9, 54, { fill: F.grey }) + rect(153, 35, 9, 54, { fill: F.grey });
b += line(33, 24, 50, 29, { w: 2 }) + line(179, 24, 162, 29, { w: 2 });
b += line(33, 12.5, 74.5, 12.5) + line(144, 12.5, 179, 12.5) + line(21.5, 24, 21.5, 63) + line(190.5, 24, 190.5, 64);
b += wheel(33) + wheel(179);
b += circ(76.5, 12.5, 2.3, { fill: "white" }) + line(79, 12.5, 82, 12.5) + poly([[82, 12.5], [96, 2], [119, 2], [133, 12.5], [119, 23.5], [96, 23.5]], { fill: F.blue });
let d = "M82 12.5L92 12.5"; for (let i = 0; i < 6; i++) d += `C${92 + i * 4} 4 ${97 + i * 4} 4 ${96 + i * 4} 12.5C${95 + i * 4} 21 ${93 + i * 4} 21 ${96 + i * 4} 12.5`;
b += path(d + "L133 12.5", { w: 1 }) + path("M133 12.5C137 7 141 18 144 12.5C147 10 147 6 143 6.5", {});
b += rect(12.5, 63, 17, 16, { fill: F.blue }) + rect(182, 64, 17, 16, { fill: F.blue });
b += text("2 kg", 20, 92) + text("2 kg", 190, 93);
await save(b);

start("b2382", 281, 113, { fs: 14.5, sw: 1.3 });
b = rect(0, 92, 190, 19, { fill: "#f3f4f6", edge: false });
b += poly([[40, 55], [55, 48.5], [160, 48.5], [145, 55]], { fill: F.grey }) + poly([[145, 55], [160, 48.5], [160, 99.5], [145, 106]], { fill: F.dark }) + rect(40, 55, 105, 51, { fill: F.grey });
b += poly([[60, 22], [72, 14], [136, 14], [124, 22]], { fill: F.blue }) + poly([[124, 22], [136, 14], [136, 48.5], [124, 54.5]], { fill: "#93c5fd" }) + rect(60, 22, 64, 32.5, { fill: F.blue });
b += text("10 kg", 93, 38) + text("40 kg", 92, 81);
b += line(60, 37, 13, 37, { arrow: "end" }) + text("100 N", 26, 24);
b += text("*μ*_s = 0.6", 196, 16) + text("*μ*_k = 0.4", 196, 35);
b += curve([[168, 27], [150, 36], [141, 52]], { arrow: "end" }) + curve([[202, 76], [174, 84], [153, 102]], { arrow: "end" }) + text("No friction", 240, 76);
await save(b);

start("b2383", 256, 170, { fs: 15, sw: 1.3 });
const dl = (a, c, e, f) => line(a, c, e, f, { w: 0.8, c: GREY });
b = dl(65, 30, 222, 30) + dl(65, 63.5, 145, 63.5) + dl(65, 132, 105, 132) + dl(145, 132, 222, 132) + dl(145, 30, 145, 63.5) + dl(185, 30, 185, 132) + dl(222, 30, 222, 63.5) + dl(222, 98, 222, 132);
b += line(65, 170, 65, 10) + line(65, 98, 243, 98, { arrow: "end" });
b += poly([[65, 98], [105, 30], [105, 132], [145, 132], [145, 63.5], [222, 63.5], [222, 98]], { open: true, w: 2.2 });
for (const y of [30, 63.5, 132]) b += line(61, y, 69, y);
b += text("6", 54, 31) + text("3", 54, 64) + text("0", 54, 98) + text("−3", 47, 133);
b += text("F(N)", 24, 64) + line(31, 52, 31, 20, { arrow: "end" });
b += text("2", 94, 112) + text("4", 133, 112) + text("6", 175, 112) + text("8", 213, 112);
b += text("*t*(s)", 145, 154) + line(163, 154, 198, 154, { arrow: "end" });
await save(b);

start("b2384", 234, 582, { fs: 16, sw: 1.4 });
const ax = (x, top, yb, xe) => line(x, yb, x, top, { arrow: "end" }) + line(x, yb, xe, yb, { arrow: "end" });
const tk = (x, y) => line(x, y, x + 5, y);
const tl = (x, y) => text("*t*(10^{−3} s)", x, y);
b = text("(I)", 12, 38) + text("*F*(*N*)", 49, 11) + ax(47, 20, 118, 158) + poly([[47, 68], [121, 68], [121, 118]], { open: true }) + text("0.25", 27, 69) + text("0", 37, 127) + text("1.0", 120, 129) + tl(160, 100);
b += text("(II)", 39, 164) + text("*F*(*N*)", 86, 164) + ax(83, 174, 269, 192) + poly([[83, 269], [127.5, 210], [172, 269]], { open: true }) + tk(83, 210) + line(127.5, 269, 127.5, 264) + text("0.3", 68, 210) + text("0", 74, 281) + text("1.0", 127, 283) + text("2.0", 173, 283) + tl(199, 249);
b += text("(III)", 35, 318) + text("*F*(*N*)", 89, 320) + ax(86, 330, 416, 195) + poly([[86, 416], [130.5, 357], [175, 416]], { open: true }) + tk(86, 357) + text("1.0", 70, 358) + text("0", 77, 428) + text("1.0", 175, 432) + tl(203, 404);
b += text("(IV)", 38, 456) + text("*F*(*N*)", 86, 454) + ax(85, 466, 561, 193) + poly([[85, 561], [175, 501], [175, 561]], { open: true }) + tk(85, 501) + text("1.0", 69, 501) + text("0", 76, 571) + text("1.0", 176, 573) + tl(205, 544);
await save(b);

start("b2385", 221, 155, { fs: 15, sw: 1.4 });
b = line(49, 133, 49, 3) + line(49, 133, 221, 133) + line(49, 30, 59, 30) + poly([[49, 133], [75, 30], [160, 30], [185, 133]], { open: true });
b += line(75, 30, 75, 133, { dash: "5 4" }) + line(160, 30, 160, 133, { dash: "5 4" });
b += text("3.6", 32, 29) + line(40, 65, 40, 44, { arrow: "end" }) + text("speed in m/sec", 13, 73, { r: -90 });
b += text("2", 75, 145) + text("10", 160, 145) + text("12", 187, 145);
await save(b);

start("b2386", 268, 150, { fs: 16, sw: 1.4 });
b = line(73, 124, 73, 15, { arrow: "end" }) + line(73, 124, 231, 124, { arrow: "end" });
b += poly([[6, 124], [73, 124], [152, 74], [232, 74]], { open: true, w: 2.4 });
b += line(69, 74, 79, 74) + line(152, 119, 152, 128) + text("3", 60, 75) + text("4", 152, 139) + text("*x* (*m*)", 42, 22) + text("*t* (*s*)", 249, 124);
await save(b);

start("b2387", 284, 244, { fs: 18, sw: 1.6 });
const P = [141, 121];
b = line(...P, 141, 7, { dash: "8 6" });
b += line(...P, 27, 7) + k.head(...P, 27, 7, { h: 17 });
b += line(...P, 255, 7) + k.head(...P, 234, 28, { h: 17 });
b += line(...P, 273, 121) + k.head(...P, 246, 121, { h: 17 });
b += line(...P, 141, 238) + k.head(...P, 141, 217, { h: 17 });
b += k.arc(141, 121, 19, 90, 135) + k.arc(141, 121, 21, 45, 90) + k.arc(141, 121, 25, 0, 45) + k.right(P, [200, 121], [141, 200], 12);
b += text("45°", 122, 81) + text("45°", 160, 81) + text("45°", 184, 106) + text("90°", 170, 143) + text("P", 127, 134) + text("2 N", 66, 18) + text("1 N", 265, 35) + text("F_1", 246, 144) + text("F_2", 165, 210);
await save(b);
