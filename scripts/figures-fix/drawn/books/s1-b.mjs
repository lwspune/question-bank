import * as K from "./kit.mjs";
const { start, save, line, poly, path, rect, circ, oval, dot, on, arc, curve, text, g, head, right, angle, tangents, F, INK, BLUE, GREEN, GREY } = K;
const cap = (s, x, y, fs) => text(s, x, y, { s: fs });
const B = { c: BLUE };
const open = (x1, y1, x2, y2, h = 18, o = B) => { const a = Math.atan2(y2 - y1, x2 - x1); return [-1, 1].map((k) => line(x2, y2, x2 - h * Math.cos(a + k * 0.55), y2 - h * Math.sin(a + k * 0.55), o)).join(""); };
const pd = (x, y, r = 7) => dot(x, y, { r, c: BLUE });

{ // 10
  start("b10", 667, 611, { fs: 34, sw: 4 });
  const O = [378, 278], r = 227, T = [22, 278], [p, q] = tangents(T, ...O, r).sort((a, b) => a[1] - b[1]);
  const ext = (a) => { const k = (329 - T[0]) / (a[0] - T[0]); return [329, T[1] + (a[1] - T[1]) * k]; };
  await save(circ(...O, r, B) + line(...T, ...ext(p), B) + line(...T, ...ext(q), B) + line(...p, ...O, B) + line(...T, ...O, { ...B, dash: "16 14", cap: "butt" })
    + line(p[0], p[1], p[0], 212, B) + line(q[0], q[1], q[0], 260, B) + open(p[0], 212, ...p) + open(q[0], 260, ...q)
    + pd(...O) + pd(p[0], 278) + text("8 cm", p[0] - 6, 236) + text("5 cm", 373, 192) + text("P", 229, 87) + text("Q", 225, 486) + text("T", 2 + 12, 278) + text("O", 403, 286) + text("R", 255, 304) + cap("Fig. 10.10", 333, 587, 34));
}
{ // 11
  start("b11", 636, 675, { fs: 34, sw: 4 });
  const A = [245, 77], Bp = [578, 521], C = [60, 521], O = [282, 373];
  const dm = (x1, x2, mx) => line(x1, 540, mx - 42, 540, B) + line(mx + 42, 540, x2, 540, B) + open(mx - 42, 540, x1, 540) + open(mx + 42, 540, x2, 540);
  await save(poly([A, Bp, C], B) + circ(...O, 148, B) + line(...O, 282, 521, B) + pd(...O, 7.5) + dm(62, 271, 165) + dm(296, 578, 436)
    + text("A", 244, 47) + text("B", 602, 517) + text("C", 35, 520) + text("D", 283, 541) + text("O", 283, 345) + text("6 cm", 166, 539) + text("8 cm", 436, 540) + cap("Fig. 10.14", 298, 620, 34));
}
{ // 12
  start("b12", 390, 530, { fs: 28, sw: 3.2 });
  const O = [176, 281], r = 154, P = on(...O, r, 110), Q = [330, 281], T = [330, 281 - 154 * Math.tan((55 * Math.PI) / 180)];
  await save(circ(...O, r, B) + poly([O, P, T, Q], B) + arc(...O, 44, 0, 110, B) + pd(...O)
    + text("P", 128, 118) + text("T", 345, 48) + text("Q", 352, 280) + text("O", 172, 307) + text("110°", 232, 224) + cap("Fig. 10.11", 186, 470, 32));
}
{ // 13
  start("b13", 404, 511, { fs: 27, sw: 3 });
  const O = [216, 247], r = 127, ang = { P: -100, Q: 8, R: 101.7, S: 202.6 };
  const v = (a, b) => on(...O, r / Math.cos(((b - a) * Math.PI) / 360), (a + b) / 2);
  const A = v(-157.4, -100), Bp = v(ang.P, ang.Q), C = v(ang.Q, ang.R), D = v(ang.R, ang.S);
  let dots = ""; for (const a of Object.values(ang)) dots += pd(...on(...O, r, a), 6);
  await save(circ(...O, r, B) + poly([A, Bp, C, D], B) + dots + text("A", 121, 378) + text("B", 381, 404) + text("C", 338, 88) + text("D", 25, 154)
    + text("R", 187, 103) + text("Q", 362, 228) + text("S", 79, 297) + text("P", 194, 395) + cap("Fig. 10.12", 243, 468, 30));
}
{ // 14
  start("b14", 387, 376, { fs: 25, sw: 2.8 });
  const O = [192, 154], r = 100, A = [319, 54], Bp = [270.7, 254], P = [192, 54], Q = [192, 254], C = on(...O, r, -13.6);
  let body = circ(...O, r, B);
  for (const y of [54, 254]) body += line(20, y, 368, y, B) + open(100, y, 17, y, 13) + open(300, y, 371, y, 13) + pd(43, y, 5.5) + pd(343, y, 5.5);
  body += line(...P, ...Q, B) + line(...O, ...A, B) + line(...O, ...Bp, B) + line(...A, ...Bp, B) + pd(...O, 5.5) + pd(...C, 5.5);
  await save(body + text("X", 44, 31) + text("P", 198, 33) + text("Y", 345, 31) + text("A", 332, 74) + text("O", 172, 154) + text("C", 307, 180)
    + text("X′", 47, 229) + text("Q", 193, 276) + text("B", 274, 276) + text("Y′", 348, 229) + cap("Fig. 10.13", 184, 332, 29));
}
const girl = (x, y, kind) => {
  const hair = "#374151";
  return path(`M${x - 20} ${y + 16}C${x - 26} ${y - 30} ${x + 26} ${y - 30} ${x + 20} ${y + 16}Z`, { fill: hair, w: 1.5 }) + oval(x, y + 5, 12.5, 16, { fill: "#fde7d3", w: 1.5 })
    + path(`M${x - 13} ${y - 2}Q${x} ${y - 20} ${x + 13} ${y - 2}Q${x} ${y - 10} ${x - 13} ${y - 2}Z`, { fill: hair, w: 1 })
    + dot(x - 5, y + 4, { r: 1.8 }) + dot(x + 5, y + 4, { r: 1.8 }) + path(`M${x - 4} ${y + 13}Q${x} ${y + 16} ${x + 4} ${y + 13}`, { w: 1.4 })
    + (kind === "bun" ? circ(x - 21, y + 2, 7, { fill: hair }) + circ(x + 21, y + 2, 7, { fill: hair }) : kind === "tail" ? oval(x + 23, y + 10, 7, 12, { fill: hair, r: -30 }) : "");
};
const grid = (x0, x1, y0, y1) => {
  let s = rect(x0, y0, x1 - x0, y1 - y0, { fill: F.sky, w: 3.4 });
  for (let i = 1; i < 10; i++) { const x = x0 + ((x1 - x0) * i) / 10, y = y0 + ((y1 - y0) * i) / 10; s += line(x, y0, x, y1, { w: 3 }) + line(x0, y, x1, y, { w: 3 }); }
  return { svg: s, at: (c, r) => [x0 + ((x1 - x0) * c) / 10, y1 - ((y1 - y0) * r) / 10] };
};
{ // 15
  start("b15", 613, 700, { fs: 30, sw: 3 });
  const G = grid(84, 595, 25, 537), A = G.at(3, 1), Bp = G.at(6, 4), C = G.at(8, 6);
  let t = ""; for (let i = 1; i <= 10; i++) t += text(String(i), G.at(i, 0)[0] - (i === 10 ? 4 : 0), 560, { b: true }) + text(String(i), 62, G.at(0, i)[1] + (i === 10 ? 6 : 0), { b: true });
  await save(G.svg + t + girl(209, 508, "bun") + girl(360, 360, "bob") + girl(514, 208, "tail") + dot(...A, { r: 8 }) + dot(...Bp, { r: 8 }) + dot(...C, { r: 8 })
    + text("A", 215, 466) + text("B", 370, 313) + text("C", 466, 214) + text("Rows", 24, 281, { r: -90, s: 28, b: true }) + text("Columns", 340, 600, { b: true }) + cap("Fig. 7.6", 328, 660, 32));
}
{ // 16
  start("b16", 618, 710, { fs: 30, sw: 3 });
  const G = grid(80, 596, 24, 545), A = G.at(3, 4), Bp = G.at(6, 7), C = G.at(9, 4), D = G.at(6, 1);
  let t = text("0", 63, 566, { b: true }); for (let i = 1; i <= 10; i++) t += text(String(i), G.at(i, 0)[0] - (i === 10 ? 4 : 0), 567, { b: true }) + text(String(i), i === 10 ? 50 : 60, G.at(0, i)[1] + (i === 10 ? 6 : 0), { b: true });
  await save(G.svg + t + girl(208, 365, "bob") + girl(410, 159, "short") + girl(570, 316, "bun") + girl(411, 466, "tail") + [A, Bp, C, D].map((p) => dot(...p, { r: 8 })).join("")
    + text("A", 212, 318) + text("B", 366, 166) + text("C", 526, 320) + text("D", 367, 473) + text("Rows", 24, 258, { r: -90, s: 28, b: true }) + text("Columns", 332, 610, { b: true }) + cap("Fig. 7.8", 341, 668, 32));
}
{ // 17
  start("b17", 597, 750, { fs: 28, sw: 2.6 });
  let body = rect(84, 25, 496, 596, { w: 3.2 });
  for (let i = 0; i < 10; i++) { const x = 129 + i * 45.15; body += line(x, 25, x, 633, { w: 3 }) + text(String(i + 1), x, 652, { b: true }); }
  const ys = Array.from({ length: 13 }, (_, i) => 578 - i * 45.2);
  for (const y of ys) body += line(46, y, 96, y, { w: 3 });
  for (const y of ys.slice(0, 10)) {
    body += path(`M62 ${y - 25}Q50 ${y - 34} 46 ${y - 30}M64 ${y - 25}Q58 ${y - 40} 52 ${y - 42}M64 ${y - 25}V${y - 43}M65 ${y - 25}Q70 ${y - 40} 76 ${y - 42}M67 ${y - 25}Q78 ${y - 34} 82 ${y - 30}`, { c: GREEN, w: 2.4 })
      + poly([[52, y - 23], [77, y - 23], [73, y - 2], [56, y - 2]], { fill: F.orange, w: 1.8 }) + rect(50, y - 26, 29, 5, { fill: F.orange, w: 1.6 });
  }
  const runner = (x, y) => {
    // x = the line, y = top of the flag
    const b = y + 105;
    return rect(x - 35, b - 45, 70, 140, { fill: "white", edge: false }) + line(x, y, x + 19, y + 112, { w: 3 })
      + path(`M${x + 1} ${y + 4}Q${x + 14} ${y - 4} ${x + 27} ${y + 5}L${x + 30} ${y + 28}Q${x + 18} ${y + 19} ${x + 5} ${y + 27}Z`, { fill: F.sky, w: 2 })
      + circ(x - 4, b - 25, 11, { fill: INK }) + path(`M${x - 16} ${b - 12}Q${x - 4} ${b - 20} ${x + 9} ${b - 12}L${x + 5} ${b + 26}H${x - 13}Z`, { fill: F.blue, w: 2 })
      + line(x + 7, b - 6, x + 16, b + 2, { w: 5 }) + line(x - 14, b - 8, x - 21, b + 15, { w: 5 })
      + poly([[x - 9, b + 27], [x - 13, b + 50], [x - 10, b + 66]], { open: true, w: 6 }) + poly([[x + 2, b + 27], [x + 8, b + 45], [x + 2, b + 58]], { open: true, w: 6 })
      + path(`M${x - 30} ${b + 84}L${x - 14} ${b + 36}M${x + 30} ${b + 84}L${x + 16} ${b + 36}`, { c: GREY, w: 2 });
  };
  body += runner(174.2, 258) + runner(445, 305);
  await save(body + text("1", 105, 578, { b: true, a: "start" }) + text("2", 105, 533, { b: true, a: "start" }) + text("A", 69, 619, { b: true }) + text("B", 589, 621, { b: true }) + text("C", 589, 16, { b: true }) + text("D", 67, 16, { b: true })
    + cap("Fig. 7.12", 328, 707, 32));
}
{ // 18
  start("b18", 451, 452, { fs: 31, sw: 3.4 });
  const A = [111, 51], Bp = [406, 338], C = [111, 338];
  await save(poly([A, Bp, C], B) + arc(...Bp, 72, 136, 180, B) + text("A", 108, 34) + text("B", 426, 337) + text("C", 91, 342) + text("29", 277, 181) + text("21", 241, 359) + text("θ", 313, 312) + cap("Fig. 8.10", 273, 408, 34));
}
{ // 19
  start("b19", 280, 797, { fs: 30, sw: 3.6 });
  const Q = [56, 73], P = [56, 631], O = [217, 631];
  await save(poly([Q, O, P], B) + right(P, Q, O, 29, B) + text("Q", 51, 49) + text("P", 33, 628) + text("O", 243, 632) + text("7 cm", 144, 660) + cap("Fig. 8.12", 141, 740, 32));
}
