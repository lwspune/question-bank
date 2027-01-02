import * as k from "./kit.mjs";
const { start, save, line, poly, path, rect, circ, dot, text, curve, arc, head, plot, spring, ground, INK, F } = k;

// 2630 V(x)
{ start("b2630", 276, 119, { fs: 14, sw: 1.4 });
  const V = (x) => 96 - 51 * ((x - 118.5) / 66.5) ** 2;
  await save(line(0, 96, 243, 96, { arrow: "end" }) + line(118.5, 96, 118.5, 10, { arrow: "end" })
    + plot(V, 39, 195, (x) => x, (y) => y)
    + line(52, 45, 185, 45, { dash: "5 3" }) + line(52, 45, 52, 96, { dash: "5 3" }) + line(185, 45, 185, 96, { dash: "5 3" })
    + text("*V*(*x*)", 128, 14, { a: "start" }) + text("*x*", 231, 86) + text("−*x_m*", 52, 108) + text("*x_m*", 188, 108)); }

// 2631 bead on quarter ring
{ start("b2631", 212, 178, { fs: 13.5, sw: 1.3 });
  const O = [196, 160], q = (r) => arc(O[0], O[1], r, 90, 180);
  const t = [O[0] - 116 * Math.cos(Math.atan2(55, 99)), O[1] - 116 * Math.sin(Math.atan2(55, 99))];
  await save(q(120) + q(116) + rect(196, 28, 9, 24, { fill: "white" }) + rect(181, 28, 9, 24, { fill: INK })
    + line(181, 28.5, 153, 28.5, { arrow: "end" }) + line(O[0], 52, O[0], 160, { dash: "5 3" }) + line(88, 160, 196, 160, { dash: "5 3" })
    + line(O[0], O[1], t[0], t[1], { arrow: "end" }) + rect(63, 161, 25, 10, { fill: INK })
    + text("*A*", 202, 17) + text("*B*", 53, 167) + text("*R* = 5 m", 160, 113, { bg: true })); }

// 2632 F-x on grid
{ start("b2632", 279, 180, { fs: 14.5, sw: 1.3 });
  const X = (x) => 36 + 25.5 * x, Y = (f) => 97 - 5.1 * f;
  let s = "";
  for (let i = 1; i <= 6; i++) s += line(X(i), Y(15), X(i), 171, { dash: "3 2", w: 0.7, c: k.GREY });
  for (const f of [15, 10, 5, -5, -10]) s += line(36, Y(f), X(6), Y(f), { dash: "3 2", w: 0.7, c: k.GREY });
  s += line(36, 171, X(6), 171, { dash: "3 2", w: 0.7, c: k.GREY });
  s += line(36, 175, 36, 22, { arrow: "end" }) + line(36, 97, 235, 97, { arrow: "end" });
  s += poly([[X(0), Y(0)], [X(1), Y(10)], [X(2), Y(10)]], { open: true });
  s += line(X(2), Y(10), X(2), Y(5));
  s += poly([[X(2), Y(5)], [X(3), Y(5)], [X(3), Y(-5)], [X(4), Y(-5)], [X(4), Y(0)]], { open: true, w: 2.6 });
  s += poly([[X(4), Y(0)], [X(5), Y(10)], [X(5), Y(0)]], { open: true });
  s += poly([[X(6), Y(0)], [X(6), Y(5)], [X(6) + 23, Y(5)]], { open: true, w: 2.6 });
  s += text("*F*(N)", 37, 10) + text("*x*(m)", 240, 97, { a: "start" });
  for (const f of [10, 5, 0, -5, -10]) s += text(f < 0 ? `−${-f}` : String(f), 31, Y(f), { a: "end" });
  for (let i = 1; i <= 6; i++) s += text(String(i), X(i) - 6, 107, { bg: true });
  await save(s); }

// 2633 straight F-x
{ start("b2633", 381, 234, { fs: 15, sw: 1.4 });
  const X = (x) => 112 + 22.5 * x;
  let s = line(112, 236, 112, 8, { arrow: "end" }) + line(112, 127, 380, 127, { arrow: "end" });
  for (let i = 1; i <= 10; i++) s += line(X(i), 123, X(i), 131) + text(String(i), X(i), 141);
  for (const [t, y] of [["20", 39], ["15", 57], ["10", 77], ["5", 99], ["−5", 145], ["−15", 175], ["−10", 198], ["−20", 220]]) s += line(108, y, 117, y) + text(t, 105, y, { a: "end" });
  s += text("0", 105, 128, { a: "end" });
  s += line(112, 39, X(8), 215) + line(X(8), 127 + 5, X(8), 133) + line(X(8), 149, X(8), 215, { dash: "6 4" });
  s += line(73, 49, 73, 26, { arrow: "end" }) + text("*F*", 73, 62) + text("(in *N*)", 68, 80);
  s += text("*x*(in m)", 276, 163, { bg: true }) + line(309, 161, 332, 161, { arrow: "end" });
  await save(s); }

// 2634 F-x steps
{ start("b2634", 364, 212, { fs: 14.5, sw: 1.4 });
  const X = (x) => 47 + 13.9 * x, Y = (f) => 105 - 8 * f;
  let s = line(47, 206, 47, 8, { arrow: "end" }) + line(40, 105, 334, 105, { arrow: "end" });
  for (const x of [2, 4, 6, 8, 10, 12, 14, 16]) s += line(X(x), 100, X(x), 111);
  s += line(42, Y(10), 53, Y(10)) + line(42, Y(-10), 53, Y(-10));
  s += line(47, Y(5), X(10), Y(5), { dash: "6 4" }) + line(47, Y(-5), X(6), Y(-5), { dash: "6 4" });
  s += line(X(0), Y(10), X(6), Y(0));
  s += poly([[X(6), Y(0)], [X(6), Y(-5)], [X(10), Y(-5)], [X(10), Y(5)], [X(14), Y(5)], [X(14), Y(-5)], [X(16), Y(-5)], [X(16), Y(0)]], { open: true });
  for (const f of [10, 5, 0, -5, -10]) s += text(f < 0 ? `−${-f}` : String(f), 40, Y(f), { a: "end" });
  for (const [x, px] of [[2, 72], [4, 100], [6, 137], [8, 156], [10, 194], [12, 214], [14, 251], [16, 281]]) s += text(String(x), px, 123);
  s += line(8, 35, 8, 13, { arrow: "end" }) + text("*F*(*N*)", 18, 47) + text("*x*(*m*)", 321, 122) + line(338, 122, 360, 122, { arrow: "end" });
  await save(s); }

// 2635 three paths
{ start("b2635", 147, 162, { fs: 13.5, sw: 1.2 });
  const A = [22, 140], B = [135, 24];
  const pts = [A, [52, 137], [85, 121], [110, 94], [125, 64], B];
  await save(poly([A, [22, 24], B], { open: true }) + line(...A, ...B) + curve(pts)
    + head(22, 140, 22, 64, { h: 10 }) + head(22, 24, 80, 24, { h: 10 }) + head(...A, 85, 75.4, { h: 10 }) + head(104, 103, 113, 89, { h: 10 })
    + dot(...A, { r: 2 }) + dot(47, 61, { r: 2.6 }) + text("*m*", 45, 45) + text("1", 13, 68) + text("2", 75, 68) + text("2", 121, 100)
    + text("*A*", 11, 149) + text("*B*", 139, 10)); }

// 2636 slab and spring
{ start("b2636", 109, 156, { fs: 13.5, sw: 1.2 });
  await save(rect(30, 5, 60, 21) + text("S", 21, 17) + line(56, 27, 56, 60, { arrow: "both" }) + text("*h*_0", 70, 45)
    + line(47, 61.5, 66, 61.5) + spring([53, 61.5], [53, 139], { n: 5, h: 9 }) + ground([6, 139], [105, 139])); }

// 2637 vertical circle
{ start("b2637", 127, 152, { fs: 13.5, sw: 1.2 });
  await save(circ(58.5, 75, 53) + line(58.5, 75, 58.5, 128) + line(58.5, 75, 111.5, 75, { dash: "5 3" })
    + line(58.5, 128, 101, 128, { arrow: "end" }) + dot(58.5, 128, { r: 3.8 }) + line(50, 78, 50, 124, { arrow: "both" })
    + text("*L*", 50, 101, { bg: true }) + text("*O*", 51, 66) + text("*C*", 59, 12) + text("*B*", 119, 76) + text("*A*", 47, 141) + text("*m*", 63, 141) + text("*v*_0", 105, 128, { a: "start" })); }

// 2643 food chain
{ start("b2643", 118, 199, { fs: 15, sw: 1.4 });
  await save(text("Large fish", 59, 20) + text("Small fish", 59, 76) + text("Crustaceans", 59, 131) + text("Aquatic plants", 59, 185)
    + [[62, 35], [119, 91], [174, 145]].map(([a, b]) => line(59, a, 59, b, { arrow: "end", h: 10 })).join("")); }

// 2644-2647 pyramids: [left, top, right, bottom]
for (const [i, w, h, boxes] of [
  [2644, 142, 63, [[61, 4, 81, 17], [22, 17, 121, 33], [30, 33, 114, 45.5], [2.5, 45.5, 139.5, 60.5]]],
  [2645, 145, 72, [[7, 9, 143, 24.5], [33.5, 24.5, 116, 38], [55.5, 38, 94, 52], [66, 52, 85, 65]]],
  [2646, 142, 73, [[63, 8, 83, 21], [30, 21, 115, 36], [4, 36, 140.5, 51], [53, 51, 92, 65]]],
  [2647, 149, 66, [[65, 4, 84, 17], [55, 17, 93, 30.5], [33, 30.5, 115, 45], [6, 45, 142, 61]]],
]) { start(`b${i}`, w, h, { sw: 1.2 }); await save(boxes.map(([a, b, c, d]) => rect(a, b, c - a, d - b, { fill: F.grey })).join("")); }
