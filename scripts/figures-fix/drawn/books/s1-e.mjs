import * as K from "./kit.mjs";
const { start, save, line, poly, path, rect, circ, oval, dot, text, arc, angle, hatch, F, INK, BLUE, GREEN, GREY } = K;
const cap = (s, x, y, fs) => text(s, x, y, { s: fs });
const B = { c: BLUE };
const both = (x1, y1, x2, y2, o = {}) => line(x1, y1, x2, y2, { arrow: "both", h: 14, ...o });
const open = (x1, y1, x2, y2, h = 16) => { const a = Math.atan2(y2 - y1, x2 - x1); return [-1, 1].map((k) => line(x2, y2, x2 - h * Math.cos(a + k * 0.55), y2 - h * Math.sin(a + k * 0.55), B)).join(""); };
const names = (list, o = {}) => list.map(([s, x, y]) => text(s, x, y, o)).join("");

{ // 40
  start("b40", 694, 321, { fs: 34, sw: 4 });
  let body = path("M116 31H358C408 31 449 63 449 102C449 141 408 173 358 173H116C66 173 26 141 26 102C26 63 66 31 116 31Z", { fill: F.sky }) + line(238, 31, 238, 173) + both(26, 191, 449, 191, { h: 20 }) + both(464, 32, 464, 186, { h: 20 });
  await save(body + text("14 mm", 239, 215) + text("5 mm", 520, 106) + cap("Fig. 12.10", 249, 290, 36));
}
{ // 41
  start("b41", 240, 340, { fs: 24, sw: 2.8 });
  const h = (d, deg) => hatch(d, 9, deg, { hc: BLUE, hw: 3, edge: false });
  const topCap = "M44 33C46 79 81 115 124 115C167 115 202 79 204 33Z", low = "M44 251C46 205 81 169 124 169C167 169 202 205 204 251Z";
  let body = h(topCap, -68) + path(topCap.replace("Z", "")) + h(low, 68) + path(low.replace("Z", ""));
  body += oval(124, 33, 80, 22.5, { fill: "white" }) + h("M44 33a80 22.5 0 1 0 160 0a80 22.5 0 1 0 -160 0Z", 68) + oval(124, 33, 80, 22.5);
  body += oval(124, 251, 80, 22, { fill: "white" }) + h("M44 251a80 22 0 1 0 160 0a80 22 0 1 0 -160 0Z", -68) + oval(124, 251, 80, 22) + line(44, 33, 44, 251) + line(204, 33, 204, 251);
  await save(body + cap("Fig. 12.11", 122, 313, 28));
}
{ // 42
  start("b42", 290, 480, { fs: 30, sw: 2.6 });
  let body = path("M28 120V388C28 398 81 407 147 407C213 407 266 398 266 388V120Z", { fill: "#e0f2fe", c: "none" }) + oval(147, 120, 119, 15, { fill: F.sky }) + oval(147, 388, 111, 15, { fill: F.sky, w: 2 });
  const jam = (x1, y1, x2, y2, r) => {
    const L = Math.hypot(x2 - x1, y2 - y1), a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
    let s = rect(-r, -r, L + 2 * r, 2 * r, { rx: r, fill: "#d6a77a", w: 2.4 });
    for (let x = -r / 2; x < L + r / 2; x += 9) for (let y = -r + 6; y < r - 4; y += 8) s += dot(x + ((y + r) % 16 ? 4 : 0), y, { r: 1.2, c: "#7c2d12" });
    return K.g(s + line(-r / 2, -r / 3, r / 3, -r / 3, { c: "white", w: 5 }), { x: x1, y: y1, r: a });
  };
  for (const j of [[66, 243, 142, 246, 14], [168, 209, 228, 244, 16], [205, 294, 243, 288, 15], [58, 362, 128, 372, 16], [159, 378, 229, 364, 16], [51, 324, 108, 331, 17], [174, 337, 239, 334, 17], [51, 291, 128, 305, 16], [64, 270, 137, 287, 16], [98, 345, 166, 355, 16], [145, 317, 228, 299, 17], [153, 273, 225, 244, 16], [62, 222, 133, 204, 16]]) body += jam(...j);
  body += oval(147, 56, 119, 20) + oval(147, 56, 111, 15) + line(28, 56, 28, 388) + line(266, 56, 266, 388) + path("M28 388C22 393 60 408 147 408C234 408 272 393 266 388");
  await save(body + cap("Fig. 12.15", 152, 448, 38));
}
{ // 43
  start("b43", 405, 430, { fs: 30, sw: 2.4 });
  let body = poly([[13, 321], [95, 239], [168, 239], [86, 321]], { fill: F.sky }) + poly([[86, 321], [168, 239], [168, 277], [86, 360]], { fill: "#e0f2fe" }) + rect(13, 321, 73, 39, { fill: F.sky });
  for (const [x, y] of [[121, 254], [101, 272], [80, 290], [58, 307]]) body += oval(x, y, 16, 8, { fill: "#1e3a8a" });
  body += rect(187, 255, 206, 46);
  for (const x of [208, 252, 297, 342]) {
    body += rect(x, 26, 20.5, 227, { fill: F.sky }) + line(x + 7, 28, x + 7, 251, { c: "white", w: 3 }) + line(x + 14, 28, x + 14, 251, { c: "white", w: 3 });
    body += poly([[x, 253], [x + 20.5, 253], [x + 10, 280]], { fill: F.grey }) + poly([[x + 22, 26], [x + 25.5, 26], [x + 26.5, 127], [x + 23, 127]], { fill: F.sky }) + rect(x - 6, 22, 32, 5, { rx: 2.5, fill: F.sky });
  }
  await save(body + cap("Fig. 12.16", 176, 404, 36));
}
{ // 44
  start("b44", 614, 611, { fs: 34, sw: 4 });
  const A = [259, 42], Bp = [127, 463], C = [559, 494], t = 0.494, D = K.mid(A, Bp, t), E = K.mid(A, C, t), m = (E[1] - D[1]) / (E[0] - D[0]);
  const P = [18, D[1] - (D[0] - 18) * m], Q = [532, D[1] + (532 - D[0]) * m];
  await save(poly([A, Bp, C], B) + line(...P, ...Q, B) + open(...Q, ...P) + open(...P, ...Q) + names([["A", 255, 23], ["B", 106, 449], ["C", 581, 483], ["D", 176, 228], ["E", 420, 243]]) + cap("Fig. 6.13", 296, 556, 34));
}
{ // 45
  start("b45", 564, 436, { fs: 32, sw: 3.6 });
  await save(poly([[161, 38], [401, 38], [507, 301], [57, 301]], B) + line(120.3, 141, 442.5, 141, B) + names([["A", 138, 22], ["B", 425, 25], ["C", 529, 306], ["D", 33, 303], ["E", 96, 133], ["F", 466, 133]]) + cap("Fig. 6.14", 278, 379, 36));
}
{ // 46
  start("b46", 609, 630, { fs: 35, sw: 4 });
  const P = [301, 50], Q = [108, 501], R = [494, 501], S = K.mid(P, Q, 0.607), T = K.mid(P, R, 0.607);
  await save(poly([P, Q, R], B) + line(...S, ...T, B) + angle(S, P, T, 35, B) + angle(R, Q, P, 38, B) + names([["P", 304, 27], ["Q", 85, 493], ["R", 519, 498], ["S", 163, 319], ["T", 439, 319]]) + cap("Fig. 6.16", 300, 573, 36));
}
{ // 47
  start("b47", 422, 379, { fs: 30, sw: 3 });
  const P = [60, 106], Q = [43, 275], R = [378, 20], S = [378, 275];
  await save(poly([P, Q], { ...B, open: true }) + line(...R, ...S, B) + line(...P, ...S, B) + line(...Q, ...R, B) + names([["P", 53, 88], ["Q", 24, 275], ["R", 396, 17], ["S", 392, 276], ["O", 183, 191]]) + cap("Fig. 6.29", 214, 339, 31));
}
{ // 48
  start("b48", 1029, 471, { fs: 32, sw: 3 });
  const A = [127, 191], Bp = [36, 348], C = [322, 348], P = [412, 347], Q = [987, 347], R = [801, 31];
  const root = (a, x, y) => text(a + "√", x - 9, y, { s: 31 }) + text("3", x + 19, y, { s: 31 }) + line(x + 9, y - 15, x + 29, y - 15, { w: 2.2 });
  await save(poly([A, Bp, C], B) + poly([P, Q, R], B) + angle(A, Bp, C, 35, B) + angle(Bp, C, A, 32, B)
    + names([["A", 129, 175], ["B", 17, 348], ["C", 340, 349], ["P", 397, 348], ["Q", 1006, 349], ["R", 801, 15], ["80°", 134, 243], ["60°", 91, 329], ["3.8", 56, 266], ["6", 182, 368], ["12", 702, 369], ["7.6", 925, 189]])
    + root("3", 248, 251) + root("6", 572, 191) + cap("Fig. 6.30", 511, 430, 33));
}
