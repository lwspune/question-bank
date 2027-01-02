import { start, save, text, line, poly, path, curve, circ, dot, head, F, INK, BLUE } from "./kit.mjs";

// 2304 potential energy of H2
{
  start("b2304", 364, 192, { fs: 18, sw: 1.8 });
  const A = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { arrow: "end", h: 14 });
  let s = poly([[46, 6], [46, 158], [360, 158]], { open: true, w: 2.4 });
  s += line(46, 34, 360, 34, { dash: "6 3.5" }) + line(46, 124, 360, 124, { dash: "6 3.5" });
  s += path("M99 7C108 44 117 74 127 97C134 113 141 120 149 120C158 120 167 113 174 102C186 84 191 74 196 63C203 49 220 42 252 39.5C274 38 295 39 318 41", { c: BLUE, w: 2.4 });
  s += text("*a*", 36, 34, { s: 22 }) + text("*b*", 36, 123, { s: 22 }) + text("*c*", 37, 156, { s: 22 });
  s += A(14, 82, 14, 25) + text("*y*", 12, 97, { s: 22 }) + A(163, 179, 226, 179) + text("*x*", 240, 177, { s: 22 });
  await save(s);
}

// 2305 two first order plots
{
  start("b2305", 368, 156, { fs: 13.5, sw: 1.3 });
  const A = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { arrow: "end", h: 8 });
  let s = poly([[20, 6], [20, 113], [148, 115]], { open: true, w: 1.6 });
  s += line(20, 30, 103, 99, { c: BLUE, w: 1.8 }) + text("ln[*R*_0]", 23, 24, { a: "start" });
  s += text("*k* = − slope", 69, 51, { a: "start", s: 13 }) + A(89, 59, 76, 71);
  s += A(10, 50, 10, 22) + text("ln[*R*]", 11, 84, { r: -90 }) + text("0", 20, 124) + text("*t*", 71, 126) + A(80, 127, 109, 127) + text("(i)", 70, 144);
  s += poly([[183, 9], [183, 115], [316, 116]], { open: true, w: 1.6 });
  s += line(183, 115, 283, 27, { c: BLUE, w: 1.8 }) + text("log([*R*_0]/[*R*])", 173, 75, { r: -90 }) + A(173, 34, 173, 9);
  s += text("0", 183, 126) + text("*t*", 239, 127) + A(248, 127, 278, 127) + text("(ii)", 245, 144) + text("Slope = *k*/2.303", 314, 72, { s: 12.5 });
  await save(s);
}

// 2306 energy profile with and without catalyst
{
  start("b2306", 217, 165, { fs: 12, sw: 1.2 });
  const Y = (e) => 79 - (e - 60) * 3.1;
  let s = poly([[48, 5], [48, 140], [217, 140]], { open: true, w: 1.5 });
  for (const e of [80, 70, 60, 50]) s += line(45, Y(e), 51, Y(e)) + text(String(e), 35, Y(e));
  s += path(`M55 ${Y(60)}C72 ${Y(60)} 77 67 82 49C88 24 94 7 110 7C125 7 131 21 134 40C139 71 141 85 149 97C155 106 162 ${Y(50)} 173 ${Y(50)}`, { c: BLUE, w: 1.8 });
  s += path(`M55 ${Y(60)}C63 ${Y(60)} 69 77 74 72C86 61 90 ${Y(70)} 104 ${Y(70)}C116 ${Y(70)} 121 61 127 74C133 87 139 99 148 104C155 ${Y(50)} 163 ${Y(50)} 173 ${Y(50)}`, { c: "#b91c1c", w: 2.2, dash: "0.5 4.5" });
  s += line(10, 35, 10, 14, { arrow: "end", h: 8 }) + text("Energy (kJ/mol)", 10, 87, { r: -90 }) + text("Progress of reaction", 125, 153, { s: 11.5 }) + line(184, 153, 213, 153, { arrow: "end", h: 8 });
  await save(s);
}
