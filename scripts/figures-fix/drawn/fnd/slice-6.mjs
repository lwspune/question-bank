/**
 * Foundation redraws, slice 6 (atoms, electricity, force, gravitation, light).
 *   node scripts/figures-fix/drawn/fnd/slice-6.mjs
 */
import { BLUE, INK, PALE, SKY, circ, f, line, lines, path, poly, save, text } from "../svg-kit.mjs";

const P = "fnd/";
const chemS = (n, w, h, body, s) => save(P + "chemistry-structure-of-the-atom-" + n, w, h, body, s);
const elec = (n, w, h, body, s) => save(P + "physics-electricity-" + n, w, h, body, s);
const force = (n, w, h, body, s) => save(P + "physics-force-and-laws-of-motion-" + n, w, h, body, s);
const grav = (n, w, h, body, s) => save(P + "physics-gravitation-" + n, w, h, body, s);
const light = (n, w, h, body, s) => save(P + "physics-light-reflection-and-refraction-" + n, w, h, body, s);

const dot = (x, y, r = 5) => circ([x, y], r, { fill: INK, w: 0 });
const arrow = (x1, y1, x2, y2, o = {}) => line([x1, y1], [x2, y2], { arrow: true, w: 2.2, ...o });
const seg = (x1, y1, x2, y2, o = {}) => line([x1, y1], [x2, y2], { w: 2.2, ...o });
const rect = (x, y, w, h, o = {}) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${o.rx ?? 0}" fill="${o.fill ?? "none"}" stroke="${o.c ?? INK}" stroke-width="${o.w ?? 2.2}" ${o.dash ? `stroke-dasharray="${o.dash}"` : ""}/>`;
const ell = (cx, cy, rx, ry, o = {}) => `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${rx}" ry="${ry}" fill="${o.fill ?? "none"}" stroke="${o.c ?? INK}" stroke-width="${o.w ?? 2.2}" ${o.dash ? `stroke-dasharray="${o.dash}"` : ""}/>`;
const it = (s, x, y, o = {}) => text(s, x, y, { i: 1, s: 24, ...o });
const subI = (a, b) => `<tspan font-style="italic">${a}</tspan><tspan dy="5" font-size="70%">${b}</tspan>`;

// ---- atoms ------------------------------------------------------------------
const atom = (cx, cy, r1, r2, inner, outer, nuc = 14) => circ([cx, cy], r1, { w: 2.5 }) + circ([cx, cy], r2, { w: 2.5 }) + dot(cx, cy, nuc)
  + inner.map((a) => dot(cx + r1 * Math.cos(a * Math.PI / 180), cy - r1 * Math.sin(a * Math.PI / 180), 6)).join("")
  + outer.map((a) => dot(cx + r2 * Math.cos(a * Math.PI / 180), cy - r2 * Math.sin(a * Math.PI / 180), 6)).join("");
const ring8 = [90, 135, 180, 225, 270, 315, 0, 45];
const q6 = () => {
  const a = [
    atom(270, 100, 36, 72, [55, 232], [135, 40, 205, 338, 262]),
    atom(270, 280, 36, 72, [90, 170, 0, 265], ring8),
    atom(270, 500, 36, 72, [90, 270], [105, 45, 165, 0, 215, 318, 270]),
    atom(270, 680, 36, 72, [90, 270], [94, 51, 16, 339, 309, 264, 217, 180, 144]), // NINE in the outer shell, as printed: that is what is wrong with it
  ];
  return chemS("ws1-q6", 400, 770, a.join("") + [150, 330, 550, 730].map((y, i) => text(`${i + 1}.`, 80, y, { s: 34 })).join(""), 1.2);
};
const q7 = () => {
  const es = [[120, 100], [240, 92], [175, 160], [315, 190], [70, 230], [215, 260], [150, 330]];
  return chemS("ws1-q7", 640, 420, circ([200, 210], 170, { fill: PALE, w: 2.5 })
    + es.map(([x, y]) => circ([x, y], 12, { fill: "#4b5563", w: 2 })).join("")
    + seg(255, 140, 440, 45) + text("Positive sphere", 446, 40, { a: "start", s: 22 })
    + seg(322, 198, 450, 372) + text("Electron", 452, 398, { a: "start", s: 22 }));
};
const q8 = () => {
  const c = [220, 215], col = { fill: BLUE, c: BLUE };
  const e = (r, a) => circ([c[0] + r * Math.cos(a * Math.PI / 180), c[1] - r * Math.sin(a * Math.PI / 180)], 14, col);
  return chemS("ws1-q8", 440, 430, circ(c, 98) + circ(c, 172) + circ(c, 38, col)
    + [90, 270].map((a) => e(98, a)).join("") + [78, 127, 180, 228, 278, 333, 28].map((a) => e(172, a)).join(""));
};
const q39 = () => {
  const one = (cx, cy, R, angs, shell, lx, ly, from, name) => circ([cx, cy], R) + circ([cx, cy], 70)
    + text("p", cx, cy - 6, { i: 1, s: 28 }) + text("n", cx, cy + 28, { i: 1, s: 28 })
    + angs.map((a) => dot(cx + R * Math.cos(a * Math.PI / 180), cy - R * Math.sin(a * Math.PI / 180), 7)).join("")
    + text(shell, lx, ly, { s: 26 }) + seg(from[0], from[1], cx + R * Math.cos(from[2] * Math.PI / 180), cy - R * Math.sin(from[2] * Math.PI / 180))
    + text(name, cx, 420, { i: 1, s: 30 });
  return chemS("ws2-q39", 780, 440,
    one(230, 200, 175, [90, 150, 30, 210, 330, 270], `<tspan font-style="italic">N</tspan> shell`, 62, 28, [62, 38, 138], "P")
    + one(600, 200, 135, [90, 147, 37, 201, 346, 249, 302], `<tspan font-style="italic">M</tspan> shell`, 718, 38, [718, 48, 52], "Q"));
};
const q40 = () => {
  const cell = (cx, cy, p, n, num) => circ([cx, cy], 72) + circ([cx, cy], 122) + circ([cx, cy], 42)
    + text(`${p}<tspan font-style="italic">p</tspan>`, cx, cy - 4, { s: 24 }) + text(`${n}<tspan font-style="italic">n</tspan>`, cx, cy + 24, { s: 24 })
    + [90, 270].map((a) => dot(cx, cy - 72 * Math.sin(a * Math.PI / 180), 7)).join("")
    + [90, 136, 180, 229, 270, 310, 0, 42].map((a) => dot(cx + 122 * Math.cos(a * Math.PI / 180), cy - 122 * Math.sin(a * Math.PI / 180), 7)).join("")
    + text(num, cx, cy + 162, { s: 28 });
  return chemS("ws2-q40", 620, 640, cell(155, 140, 10, 10, "I") + cell(465, 140, 9, 9, "II") + cell(155, 450, 12, 12, "III") + cell(465, 450, 13, 14, "IV"), 1.3);
};

// ---- circuits ---------------------------------------------------------------
/** Zigzag resistor from (x1,y) to (x2,y), or vertical / slanted between two points. */
const zig = (a, b, body = 60, amp = 11) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), u = [dx / L, dy / L], n = [-u[1], u[0]];
  const s = (L - body) / 2, at = (t, o) => [a[0] + u[0] * t + n[0] * o, a[1] + u[1] * t + n[1] * o];
  const pts = [a, at(s, 0)];
  for (let i = 0; i < 6; i++) pts.push(at(s + body * (i + 0.5) / 6, i % 2 ? -amp : amp));
  pts.push(at(s + body, 0), b);
  return poly(pts, { open: true, w: 2.2 });
};
const meter = (x, y, label) => circ([x, y], 30, { fill: "white" }) + text(label, x, y + 8, { s: 26 });
const q10 = () => {
  const T = 55, M = 150, B = 250;
  const box = (x, n) => rect(x - 42, M - 17, 84, 34, { fill: "white" }) + text(subI("R", n), x, M + 55, { s: 28 });
  return elec("ws1-q10", 660, 290,
    seg(30, T, 630, T) + seg(30, T, 30, B) + seg(630, T, 630, B) + seg(30, M, 630, M)
    + seg(188, T, 188, M) + seg(348, T, 348, M) + dot(188, M, 4) + dot(348, M, 4)
    + meter(110, T, subI("V", 1)) + meter(260, T, subI("V", 2)) + meter(480, T, subI("V", 3))
    + box(108, 1) + box(268, 2) + box(420, 3) + box(550, 4)
    + seg(30, B, 200, B) + seg(240, B, 630, B)
    + seg(200, B - 24, 200, B + 24) + seg(214, B - 12, 214, B + 12, { w: 4 }) + seg(226, B - 24, 226, B + 24) + seg(240, B - 12, 240, B + 12, { w: 4 })
    + seg(214, B, 226, B, { dash: "3 3" }) + text("12V", 215, B - 36, { s: 24 }));
};
const q33 = () => {
  let s = "";
  const row = (y, names, vals, above) => names.map((n, i) => {
    const x0 = 90 + i * 150, x1 = x0 + 110, sy = y - 75;
    return zig([x0 - 20, y], [x1 + 20, y], 80) + seg(x0, y, x0, sy) + seg(x0, sy, x0 + 36, sy) + seg(x0 + 36, sy, x0 + 62, sy - 26)
      + dot(x0 + 64, sy - 28) + dot(x0 + 74, sy) + seg(x0 + 74, sy, x1, sy) + seg(x1, sy, x1, y) + dot(x0, y, 3.5) + dot(x1, y, 3.5)
      + text(subI("S", n), x0 + 88, sy - 22, { s: 28 })
      + text(`${vals[i]} Ω`, x0 + 55, above ? y - 24 : y + 44, { s: 26 });
  }).join("");
  s += row(150, [2, 4, 6], [4, 5, 6], true) + row(320, [1, 3, 5], [1, 2, 3], false);
  // joins between neighbouring cells and the two outer rails
  for (const y of [150, 320]) s += seg(40, y, 70, y) + seg(220, y, 220, y) + seg(520, y, 540, y);
  s += seg(40, 150, 40, 455) + seg(540, 150, 540, 455);
  s += seg(40, 455, 110, 455) + meter(140, 455, `<tspan font-weight="bold">A</tspan>`) + seg(170, 455, 255, 455)
    + seg(255, 428, 255, 482) + seg(271, 441, 271, 469, { w: 4 }) + seg(271, 455, 310, 455) + zig([310, 455], [470, 455], 80) + seg(470, 455, 540, 455)
    + lines(["Ideal", "ammeter"], 140, 510, { s: 24 }) + it("V", 263, 512) + it("R", 390, 500);
  return elec("ws1-q33", 580, 560, s, 1.2);
};
const res = (a, b) => zig(a, b, 56, 10);
const q41 = () => {
  const L = (s, x, y) => text(s, x, y, { s: 22 });
  let s = "";
  // (i)
  s += dot(40, 80) + it("A", 22, 88) + seg(40, 80, 72, 80) + res([72, 80], [200, 80]) + res([200, 80], [310, 80]) + seg(310, 80, 358, 80) + dot(358, 80) + it("B", 356, 58)
    + seg(72, 80, 72, 180) + seg(310, 80, 310, 180) + seg(72, 180, 130, 180) + res([130, 180], [250, 180]) + seg(250, 180, 310, 180)
    + L("1 kΩ", 136, 55) + L("200 Ω", 255, 55) + L("1 kΩ", 190, 155) + L("(i)", 190, 225);
  // (ii)
  s += dot(400, 80) + it("A", 400, 115) + seg(400, 80, 435, 80) + seg(435, 40, 435, 200) + seg(605, 40, 605, 200) + seg(605, 80, 640, 80) + dot(640, 80) + it("B", 640, 115)
    + [40, 120, 200].map((y) => res([435, y], [605, y])).join("")
    + L("1 kΩ", 520, 22) + L("200 Ω", 520, 100) + L("1 kΩ", 520, 180) + L("(ii)", 520, 240);
  // (iii)
  s += dot(165, 350) + it("A", 146, 358) + seg(165, 350, 195, 350) + seg(195, 310, 195, 390) + seg(365, 310, 365, 390)
    + res([195, 310], [365, 310]) + res([195, 390], [365, 390]) + seg(365, 350, 390, 350) + res([390, 350], [480, 350]) + seg(480, 350, 500, 350) + dot(500, 350) + it("B", 520, 358)
    + L("1 kΩ", 280, 288) + L("1 kΩ", 280, 428) + L("200 Ω", 435, 325) + L("(iii)", 280, 465);
  return elec("ws1-q41", 680, 485, s, 1.2);
};
const q43 = () => {
  const T = [230, 50], R = [165, 280], S = [295, 280], Pn = [100, 500], Q = [360, 500];
  return elec("ws1-q43", 460, 550,
    zig(R, T, 70) + zig(T, S, 70) + zig(R, S, 60) + zig(Pn, R, 70) + zig(S, Q, 70)
    + [T, R, S, Pn, Q].map((p) => dot(...p)).join("")
    + it("T", 230, 30, { s: 28 }) + it("R", 132, 288, { s: 28 }) + it("S", 326, 288, { s: 28 }) + it("P", 100, 535, { s: 28 }) + it("Q", 360, 535, { s: 28 })
    + text("6Ω", 150, 165, { s: 28 }) + text("6Ω", 312, 165, { s: 28 }) + text("6Ω", 230, 325, { s: 28 })
    + text("3Ω", 90, 385, { s: 28 }) + text("3Ω", 372, 385, { s: 28 }));
};
const q46 = () => {
  const L = (s, x, y) => text(s, x, y, { s: 20 });
  const ends = (x0, x1, y) => dot(x0, y, 4) + dot(x1, y, 4);
  const two = (x0, w, a, b, y = 110) => ends(x0, x0 + w, y) + seg(x0, y, x0 + 22, y) + seg(x0 + w - 22, y, x0 + w, y) + seg(x0 + 22, y - 35, x0 + 22, y + 35) + seg(x0 + w - 22, y - 35, x0 + w - 22, y + 35)
    + zig([x0 + 22, y - 35], [x0 + w - 22, y - 35], 52, 9) + zig([x0 + 22, y + 35], [x0 + w - 22, y + 35], 52, 9) + L(a, x0 + w / 2, y - 55) + L(b, x0 + w / 2, y + 68);
  let s = two(20, 140, "2 Ω", "2 Ω");
  s += ends(200, 340, 110) + seg(200, 110, 222, 110) + seg(318, 110, 340, 110) + seg(222, 45, 222, 175) + seg(318, 45, 318, 175)
    + [45, 110, 175].map((y) => zig([222, y], [318, y], 52, 9)).join("") + L("3 Ω", 270, 25) + L("3 Ω", 270, 90) + L("3 Ω", 270, 155);
  s += ends(380, 600, 110) + seg(380, 110, 402, 110) + seg(578, 110, 600, 110) + seg(402, 75, 402, 145) + seg(578, 75, 578, 145)
    + [75, 145].map((y) => zig([402, y], [490, y], 52, 9) + zig([490, y], [578, y], 52, 9)).join("")
    + L("2 Ω", 446, 55) + L("4 Ω", 534, 55) + L("3 Ω", 446, 178) + L("3 Ω", 534, 178);
  s += two(640, 140, "0.5 Ω", "0.5 Ω");
  s += [["I", 90], ["II", 270], ["III", 490], ["IV", 710]].map(([t, x]) => text(t, x, 232, { s: 22 })).join("");
  return elec("ws1-q46", 800, 250, s);
};
const q69 = () => {
  const Pn = [300, 55], Q = [60, 370], R = [540, 370];
  const on = (t) => [Pn[0] + (R[0] - Pn[0]) * t, Pn[1] + (R[1] - Pn[1]) * t];
  const u = [0.606, 0.795], n = [-u[1], u[0]];
  const a = on(0.27), b = on(0.73), off = (p, o, k = 0) => [p[0] + n[0] * o + u[0] * k, p[1] + n[1] * o + u[1] * k];
  let s = zig(Q, Pn, 70) + seg(...Pn, ...a) + seg(...b, ...R) + zig(a, b, 90, 9);
  for (const o of [34, -34]) s += seg(...a, ...off(a, o, 22)) + zig(off(a, o, 22), off(b, o, -22), 90, 9) + seg(...off(b, o, -22), ...b);
  const y = 370, x0 = 225, x1 = 390;
  s += seg(Q[0], y, x0, y) + seg(x1, y, R[0], y);
  for (const o of [-34, 34]) s += poly([[x0, y], [x0 + 28, y + o], [x1 - 28, y + o], [x1, y]].slice(0, 2), { open: true, w: 2.2 })
    + zig([x0 + 28, y + o], [x1 - 28, y + o], 80, 10) + seg(x1 - 28, y + o, x1, y);
  s += it("P", 300, 35, { s: 30 }) + it("Q", 32, 390, { s: 30 }) + it("R", 570, 390, { s: 30 });
  return elec("ws1-q69", 600, 430, s);
};
const q24 = () => {
  const X = (i) => 110 + i * 500, Y = (v) => 360 - v * 180;
  let s = arrow(110, 360, 110, 30) + arrow(110, 360, 540, 360) + seg(110, 360, X(0.7), Y(1.68), { w: 2.6 });
  for (const v of [0.5, 1, 1.5]) s += seg(102, Y(v), 118, Y(v)) + text(v.toFixed(1), 96, Y(v) + 7, { a: "end", s: 20 });
  for (let i = 1; i <= 7; i++) s += seg(X(i / 10), 353, X(i / 10), 367);
  for (const i of [0.2, 0.4, 0.6]) s += text(String(i), X(i), 392, { s: 20 });
  s += text(`<tspan font-style="italic">V</tspan> (volt)`, 30, 160, { r: -90, s: 24 }) + arrow(30, 300, 30, 240)
    + arrow(200, 430, 270, 430) + text(`<tspan font-style="italic">I</tspan> (ampere)`, 286, 438, { a: "start", s: 24 });
  return elec("ws1-q24", 580, 460, s);
};

// ---- blocks and balances ----------------------------------------------------
const hatch = (x0, x1, y, dir = 1, step = 16) => { let s = seg(x0, y, x1, y); for (let x = x0 + 12; x <= x1; x += step) s += seg(x, y, x - 12 * dir, y + 14, { w: 1.8 }); return s; };
const q24f = () => force("ws1-q24", 500, 190,
  [170, 260, 350].map((x, i) => circ([x, 110], 45) + it("m", x, 119, { s: 30 }) + it("XYZ"[i], x, 45, { s: 28 })).join("")
  + hatch(70, 450, 155) + arrow(35, 110, 120, 110, { w: 3 }) + it("F", 62, 92, { s: 30 }));

const skin = "#f3d3b5";
/** A limb: thick rounded stroke with an ink edge. */
const limb = (d, w, fill) => path(d, { w: w + 4.5, c: INK }) + path(d, { w, c: fill });
const q37 = () => {
  const balance = (x, y) => rect(x, y - 24, 190, 48, { fill: "white" })
    + path(`M${x + 16} ${y}h14` + " c6 -22 13 -22 9 0 c-5 22 2 22 7 0".repeat(8) + "h32", { w: 1.8 });
  // a hand holding a ring at (0,0), reaching away to the left
  const hand = () => limb("M-108 40 Q-82 20 -62 14", 30, skin) + limb("M-68 12 Q-46 2 -22 0", 14, skin) + limb("M-66 22 Q-40 30 -18 18", 13, skin)
    + limb("M-70 28 Q-52 46 -34 40", 12, skin) + limb("M-78 36 Q-66 56 -52 54", 11, skin) + circ([-10, 2], 11, { w: 3 });
  const y = 75;
  let s = balance(190, y) + balance(550, y) + seg(145, y, 208, y) + seg(332, y, 466, y) + seg(478, y, 568, y) + dot(472, y - 1, 3) + seg(692, y, 786, y)
    + `<g transform="translate(145 ${y})">${hand()}</g>` + `<g transform="translate(786 ${y}) scale(-1 1)">${hand()}</g>`;
  s += it("A", 285, 145, { s: 30 }) + it("B", 645, 145, { s: 30 });
  return force("ws1-q37", 920, 160, `<g transform="translate(0 0)">${s}</g>`);
};

// ---- velocity-time option graphs -------------------------------------------
const vt = (curve) => arrow(85, 240, 85, 25, { w: 4 }) + arrow(83, 240, 380, 240, { w: 4 }) + curve
  + text("Velocity", 50, 135, { r: -90, s: 34 }) + text("Time", 250, 285, { s: 34 });
const q44 = async () => {
  const c = { a: seg(165, 240, 165, 80, { w: 3 }), b: seg(105, 200, 300, 30, { w: 3 }), c: seg(85, 90, 325, 240, { w: 3 }), d: seg(105, 85, 355, 85, { w: 3 }) };
  for (const k of "abcd") await force(`ws1-q44-${k}`, 400, 300, vt(c[k]), 1);
};
const q4v = () => {
  const X = (t) => 90 + t * 80, Y = (v) => 340 - v * 24;
  let s = arrow(90, 340, 90, 40) + arrow(90, 340, 470, 340) + seg(90, 340, X(4.25), Y(10.625), { w: 2.8 })
    + seg(90, Y(10), X(4), Y(10), { dash: "9 7" }) + seg(X(4), Y(10), X(4), 340, { dash: "9 7" });
  for (const v of [5, 10]) s += seg(82, Y(v), 98, Y(v)) + text(String(v), 74, Y(v) + 8, { a: "end", s: 24 });
  for (const t of [2, 4]) s += seg(X(t), 332, X(t), 348) + text(String(t), X(t), 375, { s: 24 });
  s += text(`<tspan font-style="italic">v</tspan> (m/s)`, 90, 28, { s: 24 }) + text(`<tspan font-style="italic">t</tspan> (s)`, 480, 348, { a: "start", s: 24 });
  return force("ws2-q4", 540, 400, s);
};

// ---- gravitation graphs -----------------------------------------------------
const q35 = async () => {
  const axes = (x, y) => arrow(x, 500, x, 90, { w: 3.5 }) + arrow(20, y, 470, y, { w: 3.5 })
    + it("g", x, 60, { s: 60 }) + it("h", 500, y + 16, { s: 52 });
  const ge = (x, y, a = "end") => text(`<tspan font-style="italic">g</tspan><tspan dy="10" font-size="66%" font-style="italic">e</tspan>`, x, y, { s: 58, a });
  const g = {
    a: axes(130, 383) + path("M130 190 C160 290 240 362 375 366", { w: 3 }) + ge(115, 190),
    b: axes(130, 383) + path("M130 383 C240 345 325 262 330 165", { w: 3 }) + seg(130, 165, 330, 165, { dash: "12 9", w: 3 }) + seg(330, 165, 470, 165, { w: 3 }) + ge(115, 180),
    c: axes(280, 372) + seg(75, 372, 280, 170, { w: 3 }) + ge(296, 190, "start"),
    d: axes(130, 383) + seg(130, 383, 330, 165, { w: 3 }) + seg(130, 165, 330, 165, { dash: "12 9", w: 3 }) + seg(330, 165, 470, 165, { w: 3 }) + ge(115, 180),
  };
  for (const k of "abcd") await grav(`ws1-q35-${k}`, 540, 520, g[k], 1);
};
const q40w = () => {
  const s = arrow(130, 410, 130, 40) + arrow(60, 355, 530, 355) + seg(130, 90, 420, 235, { w: 2.6 })
    + path("M130 90 C165 190 235 283 300 283 C355 283 400 270 420 235", { w: 2.6 })
    + path("M130 90 C140 240 200 355 290 355 C365 355 405 310 420 235", { w: 2.6 })
    + path("M130 90 C140 300 200 455 285 455 C360 455 408 340 420 235", { w: 2.6 })
    + [90, 180, 267].map((y) => seg(122, y, 140, y)).join("") + text("600 N", 116, 98, { a: "end", s: 24 }) + text("200 N", 116, 275, { a: "end", s: 24 })
    + text("Weight", 130, 28, { s: 24 }) + text("Time", 540, 363, { a: "start", s: 24 }) + dot(450, 355, 7)
    + text(`<tspan font-style="italic">t</tspan><tspan dy="6" font-size="70%">0</tspan>`, 458, 395, { s: 28 })
    + it("P", 320, 155, { s: 28, halo: 1 }) + it("Q", 285, 262, { s: 28 }) + it("R", 290, 335, { s: 28 }) + it("S", 285, 430, { s: 28 });
  return grav("ws1-q40", 620, 480, s);
};

// ---- gravitation apparatus ----------------------------------------------------
const waterFill = (d, id, y, x0 = 0, x1 = 900, y1 = 900) => {
  let s = `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})"><rect x="${x0}" y="${y}" width="${x1 - x0}" height="${y1 - y}" fill="${PALE}"/>`;
  for (let yy = y + 10, r = 0; yy < y1; yy += 13, r++) s += `<line x1="${x0 + (r % 2) * 9}" y1="${yy}" x2="${x1}" y2="${yy}" stroke="${BLUE}" stroke-width="1.6" stroke-dasharray="11 8"/>`;
  return s + "</g>";
};
const q12g = () => {
  const L = (s, x, y, o = {}) => text(s, x, y, { s: 22, ...o });
  const pan = (x, y) => poly([[x, y], [x - 30, y + 55], [x + 30, y + 55]], { w: 2 }) + rect(x - 15, y + 36, 11, 19, { fill: INK, rx: 3, w: 1 }) + rect(x + 4, y + 36, 11, 19, { fill: INK, rx: 3, w: 1 });
  const one = (o, n) => {
    const lx = o + 55, rx = o + 320, mx = o + 188;
    let s = arrow(mx, 10, mx, 82) + poly([[lx, 82], [mx, 45], [rx, 82]], { w: 2 }) + seg(lx, 82, rx, 82) + seg(rx, 82, rx, 132) + pan(rx, 132)
      + (n === 1 ? seg(lx, 82, lx, 132) : seg(lx, 82, lx, 228))
      + waterFill(`M${o + 12} 212H${o + 98}V265H${o + 12}Z`, `w${n}`, 220, o + 12, o + 98, 265)
      + path(`M${o + 12} 212V265H${o + 98}V212`, { w: 2.2 })
      + path(`M${rx - 35} 212V265H${rx + 40}V212`, { w: 2.2 })
      + seg(lx, 265, lx, 322) + seg(rx, 265, rx, 322) + seg(lx, 322, rx, 322) + arrow(mx, 322, mx, 398) + poly([[mx, 377], [mx - 45, 410], [mx + 45, 410]], { w: 2 })
      + L(`Figure ${n}`, mx, 442);
    if (n === 1) s += rect(lx - 18, 132, 36, 42, { fill: "white", dash: "4 3" }) + it("A", lx, 161) + rect(lx - 16, 225, 32, 30, { fill: "white" }) + it("B", lx, 249)
      + rect(rx - 16, 245, 32, 20, { fill: INK }) + rect(rx - 10, 232, 20, 13, { fill: INK })
      + L("0.2 kg", rx - 22, 128, { a: "end" }) + L("0.5 kg", rx - 44, 252, { a: "end" });
    else s += rect(o + 24, 222, 52, 40, { fill: "white", dash: "4 3" }) + it("A", lx - 5, 250) + rect(o + 76, 234, 21, 28, { fill: "white" }) + it("B", o + 87, 256, { s: 20 })
      + path(`M${rx - 25} 265v-9a12 10 0 0 1 24 0v9z`, { fill: INK })
      + L("0.15 kg", rx - 22, 128, { a: "end" }) + L(`<tspan font-style="italic">X</tspan> kg`, rx + 2, 236);
    return s;
  };
  return grav("ws1-q12", 760, 460, one(0, 1) + one(385, 2));
};
const q10g = () => {
  const cube = (x, y) => poly([[x, y], [x + 38, y], [x + 38, y + 26], [x, y + 26]], { fill: "white" }) + poly([[x, y], [x + 18, y - 16], [x + 56, y - 16], [x + 38, y]], { fill: "white" }) + poly([[x + 38, y], [x + 56, y - 16], [x + 56, y + 10], [x + 38, y + 26]], { fill: "white" }) + seg(x + 20, y, x + 38, y - 16) + seg(x + 20, y, x + 20, y + 26);
  const can = (x, top, n) => {
    const w = 110, bot = top + 120;
    const d = `M${x} ${top}V${bot}C${x} ${bot + 16} ${x + w} ${bot + 16} ${x + w} ${bot}V${top}Z`;
    return `<path d="${d}" fill="white"/>` + waterFill(d, `c${n}`, top + 58, x, x + w, bot + 20) + ell(x + w / 2, top + 58, w / 2, 7)
      + path(`M${x} ${top}V${bot}C${x} ${bot + 16} ${x + w} ${bot + 16} ${x + w} ${bot}V${top + 55}M${x + w} ${top + 32}V${top}`)
      + ell(x + w / 2, top, w / 2, 9) + path(`M${x + w} ${top + 32}l34 28M${x + w} ${top + 55}l28 24`);
  };
  const board = (x) => poly([[x, 380], [x + 30, 335], [x + 230, 335], [x + 230, 380]], { fill: "#f3f4f6" }) + rect(x, 380, 230, 14, { fill: "#d1d5db" });
  const block = (x) => poly([[x, 290], [x + 105, 290], [x + 105, 372], [x, 372]], { fill: "#f3f4f6" }) + poly([[x, 290], [x + 45, 256], [x + 150, 256], [x + 105, 290]], { fill: "white" }) + poly([[x + 105, 290], [x + 150, 256], [x + 150, 338], [x + 105, 372]], { fill: "#e5e7eb" });
  const cyl = (x, top) => rect(x, top, 34, 372 - top, { fill: "white" }) + ell(x + 17, top, 17, 5, { fill: "white" }) + rect(x - 6, 372, 46, 7, { fill: INK })
    + Array.from({ length: Math.floor((360 - top) / 11) }, (_, i) => seg(x + 8, top + 14 + i * 11, x + 20, top + 14 + i * 11, { w: 1.4 })).join("");
  let s = "";
  [0, 245].forEach((o, i) => {
    s += board(15 + o) + block(35 + o) + can(75 + o, 150, i) + cyl(205 + o, i ? 235 : 215)
      + seg(122 + o, 10, 122 + o, 60) + cube(95 + o, 76) + text("AB"[i], 125 + o, 430, { s: 28, b: 1 });
  });
  s += board(505) + can(545, 225, 2) + rect(685, 325, 52, 50, { fill: "white" }) + ell(711, 325, 26, 7, { fill: "white" }) + ell(711, 375, 26, 5)
    + seg(612, 80, 612, 138) + cube(585, 154) + text("C", 615, 430, { s: 28, b: 1 });
  return grav("ws2-q10", 750, 445, s);
};
const q11g = () => {
  const cyl = (x, level, n, ball) => {
    const Y = (v) => 450 - v * 38, w = 130;
    let s = `<rect x="${x}" y="${Y(level)}" width="${w}" height="${475 - Y(level)}" fill="${PALE}"/>` + seg(x, 40, x, 475) + seg(x + w, 40, x + w, 475) + ell(x + w / 2, 40, w / 2, 8)
      + ell(x + w / 2, Y(level), w / 2, 10) + poly([[x - 28, 490], [x, 475], [x + w, 475], [x + w + 28, 490]], { fill: "#9ca3af" });
    for (let i = 4; i <= 40; i++) s += seg(x + 22, Y(i / 4), x + (i % 4 ? 36 : 46), Y(i / 4), { w: 1.6 });
    for (let v = 1; v <= 10; v++) s += text(v === 10 ? "10 ml" : String(v), x + 56, Y(v) + 7, { a: "start", s: 20 });
    if (ball) s += seg(x + 53, 8, x + 53, 178) + circ([x + 53, 185], 8, { fill: "white" }) + circ([x + 53, 228], 35, { fill: "#6b7280" });
    return s;
  };
  return grav("ws2-q11", 450, 510, cyl(45, 5) + cyl(275, 9, 1, true));
};
const q13g = () => {
  const Y = (v) => 180 + v * 4.4;
  let s = circ([150, 22], 11) + circ([150, 45], 11)
    + path("M150 56C125 56 125 72 100 72C70 72 62 85 62 110L70 640C70 665 85 672 108 672C130 672 130 690 150 690C170 690 170 672 192 672C215 672 232 665 232 640L238 110C238 85 228 72 200 72C175 72 175 56 150 56Z", { fill: "white" })
    + circ([150, 701], 11) + circ([150, 724], 11);
  for (const [x, y] of [[92, 103], [208, 103], [98, 652], [205, 652]]) s += circ([x, y], 11) + seg(x - 7, y + 7, x + 7, y - 7);
  s += text("gram", 150, 100, { s: 22 }) + rect(132, 112, 36, Y(100) - 112) + seg(146, Y(0), 146, Y(100)) + seg(154, Y(0), 154, Y(100))
    + poly([[133, 114], [167, 125], [133, 136], [167, 147], [133, 158], [167, 169], [135, 180]], { open: true, w: 2.2 }) + seg(132, Y(0), 168, Y(0));
  for (let v = 0; v <= 100; v += 2) s += seg(168, Y(v), v % 20 ? 180 : 194, Y(v), { w: v % 20 ? 1.4 : 2.2 });
  for (let v = 0; v <= 100; v += 20) s += text(String(v), 198, Y(v) + 7, { a: "start", s: 20 });
  return grav("ws2-q13", 400, 750, `<g transform="translate(50 0)">${s}</g>`);
};
const q14g = () => {
  const vessel = (d, id, level) => waterFill(d + "Z", id, level) + path(d);
  const s = vessel("M105 40V75L40 185Q30 205 55 205H200Q225 205 215 185L150 75V40", "a", 120) + ell(127.5, 40, 22.5, 7)
    + vessel("M290 45V185Q290 205 310 205H390Q410 205 410 185V45", "b", 120) + ell(350, 45, 60, 9)
    + vessel("M160 300L188 455H272L300 300", "c", 370) + ell(230, 300, 70, 10)
    + text("(A)", 128, 240) + text("(B)", 350, 240) + text("(C)", 230, 490);
  return grav("ws2-q14", 460, 510, s);
};
const q15g = () => {
  const one = (o, level, name, ball) => {
    const x = o + 75, w = 160, Y = (v) => 345 - v * 2.4, top = 45;
    let s = ell(x + w / 2, 345, 108, 25, { fill: "#e5e7eb" });
    const d = `M${x} ${Y(level)}V345C${x} 370 ${x + w} 370 ${x + w} 345V${Y(level)}Z`;
    s += waterFill(d, `m${name}`, Y(level), x, x + w, 372) + ell(x + w / 2, Y(level), w / 2, 17, { fill: PALE }) + ell(x + w / 2 + 18, Y(level), 36, 7, { dash: "8 6" }) + ell(x + w / 2 + 18, Y(level), 14, 3, { dash: "6 4" });
    s += path(`M${x - 22} 28C${x - 4} 34 ${x} 44 ${x} 60V345C${x} 370 ${x + w} 370 ${x + w} 345V45`) + path(`M${x - 22} 28C${x} 6 ${x + w} 10 ${x + w} 45C${x + w - 20} 66 ${x + 20} 66 ${x} 52`);
    for (let v = 2; v <= 100; v += 2) s += seg(x + 2, Y(v), x + (v % 10 ? 14 : 24), Y(v), { w: 1.4 });
    for (let v = 10; v <= 100; v += 10) s += text(v === 100 ? "100 mL" : String(v), x + 28, Y(v) + 6, { a: "start", s: 18, halo: 1 });
    s += arrow(x - 30, Y(level), x - 2, Y(level)) + text(`V<tspan dy="5" font-size="70%">${name}</tspan>`, x - 34, Y(level) + 7, { a: "end", s: 22 });
    if (ball) s += seg(x + 110, 5, x + 110, 256, { w: 1.6 }) + circ([x + 110, 263], 8) + circ([x + 110, 298], 30, { fill: "#374151" }) + arrow(x + 188, 298, x + 144, 298) + text("Metal bob", x + 193, 305, { a: "start", s: 20 });
    return s;
  };
  const s = one(0, 40, "I") + one(520, 60, "F", true) + text("Measuring cylinder", 390, 125, { s: 20 }) + arrow(292, 118, 238, 118) + arrow(488, 118, 592, 118)
    + text("Initial volume of water", 155, 410, { c: BLUE, b: 1, s: 20 }) + text("Final volume of water", 675, 410, { c: BLUE, b: 1, s: 20 });
  return grav("ws2-q15", 900, 430, s);
};
const q16g = () => {
  const Y = (v) => 110 + v * 2;
  let s = path("M165 60L155 18Q153 10 165 10H235Q247 10 245 18L235 60", { fill: "white" }) + rect(95, 60, 210, 590)
    + text("gwt", 128, 90, { s: 20, b: 1 }) + rect(165, 98, 70, Y(250) - 98);
  for (let y = 100; y < 345; y += 20) s += poly([[165, y], [235, y + 20]], { open: true, w: 2 }) + poly([[235, y], [165, y + 20]], { open: true, w: 2 }) + seg(165, y + 20, 235, y + 20, { w: 1.6 });
  for (let v = 0; v <= 250; v += 25) s += seg(153, Y(v), 165, Y(v), { w: 1.8 }) + seg(235, Y(v), 247, Y(v), { w: 1.8 }) + text(String(v), 148, Y(v) + 7, { a: "end", s: 20 }) + text(String(v), 252, Y(v) + 7, { a: "start", s: 20 });
  for (let v = 5; v < 250; v += 5) if (v % 25) s += seg(158, Y(v), 165, Y(v), { w: 1.1 }) + seg(235, Y(v), 242, Y(v), { w: 1.1 });
  s += path("M215 650v20a20 20 0 0 1-40 5", { w: 3 }) + arrow(25, Y(5), 154, Y(5), { w: 2.4 });
  return grav("ws2-q16", 400, 710, `<g transform="translate(30 0)">${s}</g>`);
};
const q9g = () => {
  const spout = (x, y) => path(`M${x} ${y}l30 30M${x - 2} ${y + 26}l24 22`) + ell(x + 28, y + 40, 6, 9);
  const v = (d, id, level, top) => waterFill(d + "Z", id, level) + path(d) + top;
  const s = v("M65 45V115L22 220Q20 235 40 235H150Q170 235 166 220L115 115V45", "a", 180, ell(90, 45, 25, 8)) + spout(135, 150)
    + v("M215 50V220Q215 235 232 235H298Q315 235 315 220V50", "b", 145, ell(265, 50, 50, 9)) + spout(315, 110)
    + v("M385 40L420 235H450L485 40", "c", 90, ell(435, 40, 50, 9)) + spout(479, 72)
    + v("M555 50V220Q555 235 572 235H693Q710 235 710 220V50", "d", 140, ell(632.5, 50, 77.5, 10)) + spout(710, 105)
    + [["(A)", 95], ["(B)", 265], ["(C)", 435], ["(D)", 632]].map(([t, x]) => text(t, x, 275, { b: 1 })).join("");
  return grav("ws2-q9", 770, 290, s);
};

// ---- light --------------------------------------------------------------------
const q2 = () => {
  let s = seg(60, 30, 60, 260, { w: 3 });
  for (let y = 42; y <= 260; y += 16) s += seg(60, y, 42, y - 14, { w: 1.8 });
  s += seg(60, 260, 560, 260) + dot(310, 260, 9) + seg(310, 190, 310, 220)
    + line([64, 205], [308, 205], { arrow: true, w: 2 }).replace("marker-end", 'marker-start="url(#ah)" marker-end')
    + line([312, 205], [540, 205], { arrow: true, w: 2 }).replace("marker-end", 'marker-start="url(#ah)" marker-end')
    + rect(164, 190, 36, 28, { fill: "white", w: 0, c: "white" }) + it("y", 182, 212, { s: 28 }) + text("(metre)", 182, 248, { s: 24 }) + it("X", 310, 248, { s: 28 }) + text("5 m", 425, 190, { s: 26 });
  return light("ws1-q2", 600, 300, s);
};
const lens = (x, cy, h, b) => path(`M${x} ${cy - h}C${x + b} ${cy - h / 2} ${x + b} ${cy + h / 2} ${x} ${cy + h}C${x - b} ${cy + h / 2} ${x - b} ${cy - h / 2} ${x} ${cy - h}Z`, { w: 2.6 });
const q21 = () => {
  const y = 120;
  let s = seg(30, y, 570, y) + lens(300, y, 100, 44) + dot(300, y, 6) + it("O", 300, 152, { s: 28 });
  for (const [x, t, b] of [[75, "2F", "X"], [188, "F", "Y"], [412, "F", ""], [525, "2F", ""]]) s += seg(x, y - 16, x, y + 16) + it(t, x, y - 32, { s: 28 }) + (b ? it(b, x, y + 52, { s: 28 }) : "");
  s += arrow(525, y, 525, 225, { w: 2.8 });
  return light("ws1-q21", 600, 250, s);
};
const q28 = () => {
  const ray = (pts) => poly(pts, { open: true, w: 2.4 });
  const head = (a, b, t) => { const p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], L = Math.hypot(b[0] - a[0], b[1] - a[1]); return line([p[0] - (b[0] - a[0]) / L * 8, p[1] - (b[1] - a[1]) / L * 8], [p[0] + (b[0] - a[0]) / L * 8, p[1] + (b[1] - a[1]) / L * 8], { arrow: true, w: 2.4 }); };
  const tick = (x, y) => seg(x, y - 6, x, y + 6);
  const r = (a, m, b, t = 0.35) => ray([a, m, b]) + head(a, m, 0.35) + head(m, b, t);
  let s = "";
  // coordinates follow the print (x, y of each ray's start, bend and end)
  // a
  s += lens(215, 65, 65, 27) + seg(75, 55, 398, 55) + r([75, 20], [215, 20], [398, 75]) + r([75, 103], [215, 103], [395, 25], 0.42) + head([215, 103], [395, 25], 0.82)
    + tick(385, 55) + text("F", 330, 42, { s: 22 });
  // b: upper ray through F, lower ray almost along the axis
  s += lens(210, 233, 74, 27) + seg(75, 230, 405, 230) + r([75, 178], [210, 178], [400, 267], 0.3) + head([210, 178], [400, 267], 0.9)
    + r([75, 247], [210, 247], [404, 227]) + tick(385, 230) + text("F", 322, 217, { s: 22 });
  // c
  s += lens(247, 407, 66, 31) + seg(72, 404, 392, 404) + r([72, 358], [247, 358], [393, 324], 0.65) + r([72, 420], [247, 420], [392, 455], 0.7);
  // d
  const k = (p) => p;
  s += lens(200, 568, 75, 27) + seg(68, 565, 388, 565) + head([68, 565], [200, 565], 0.4) + r([68, 529], [200, 529], [405, 597], 0.22) + r([68, 617], [200, 617], [405, 553], 0.3)
    + tick(310, 565) + tick(365, 565) + text("F", 310, 552, { s: 22 });
  s += [["a)", 130], ["b)", 292], ["c)", 462], ["d)", 632]].map(([t, y]) => text(t, 34, y, { s: 28 })).join("");
  return light("ws1-q28", 440, 660, k(s), 1.4);
};
const q4m = () => {
  const y1 = 170, y2 = 210;
  const arcT = (t) => [(1 - t) * (1 - t) * 295 + 2 * t * (1 - t) * 348 + t * t * 350, (1 - t) * (1 - t) * 15 + 2 * t * (1 - t) * 75 + t * t * y1];
  let s = path(`M295 15Q348 75 350 ${y1}`, { w: 3 }) + path(`M350 ${y2}Q348 305 295 365`, { w: 3 });
  for (let t = 0.03; t <= 1; t += 0.085) { const [x, y] = arcT(t); s += seg(x, y, x + 15, y - 9, { w: 1.8 }) + seg(x, 380 - y, x + 15, 389 - y, { w: 1.8 }); }
  s += seg(30, y1, 350, y1) + seg(30, y2, 350, y2) + dot(62, 190, 5) + it("O", 66, 148, { s: 28 })
    + seg(62, 222, 62, 242) + seg(62, 232, 347, 232) + text("15 cm", 200, 266, { s: 26 })
    + seg(372, y1, 372, y2) + seg(362, y1, 382, y1) + seg(362, y2, 382, y2) + text("1 cm", 392, 199, { a: "start", s: 26 });
  return light("ws1-q4", 460, 390, s);
};
const q49 = () => {
  const c = [220, 220], R = 165;
  let s = circ(c, R) + seg(220, 55, 220, 385, { dash: "9 7" }) + seg(220, 220, 385, 220, { dash: "9 7" }) + seg(220, 385, 385, 220, { dash: "9 7" })
    + path("M220 244h24v-24", { w: 2 })
    + it("Z", 220, 40, { s: 30 }) + it("X", 220, 420, { s: 30 }) + it("Y", 405, 230, { s: 30 }) + it("O", 197, 218, { s: 30 })
    + text("Glass", 160, 254, { s: 28 }) + text("Vacuum", 365, 100, { a: "start", s: 28 });
  return light("ws1-q49", 500, 440, s);
};

// ---- scenes -------------------------------------------------------------------
const q10s = () => force("ws2-q10", 620, 280,
  `<g transform="translate(95 40) rotate(52)">${poly([[0, -22], [60, -22], [60, -40], [105, 0], [60, 40], [60, 22], [0, 22]], { fill: "#f59e0b" })}</g>`
  + circ([160, 155], 46, { fill: SKY, c: BLUE }) + arrow(192, 192, 224, 232, { w: 3.5, c: BLUE })
  + arrow(255, 238, 345, 100, { w: 3.5, c: BLUE }) + seg(20, 240, 595, 240, { w: 3.5, c: BLUE }));

const shoe = (x, y, dir = 1, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${dir} 1)">${path("M-10 -8Q5 -10 12 -4Q30 -2 30 6Q28 12 10 10L-12 10Z", { fill: "#4b5563" })}</g>`;
const q11s = () => {
  let s = poly([[0, 255], [430, 190], [430, 400], [0, 400]], { fill: "#d6d3d1", w: 0, c: "#d6d3d1" }) + seg(0, 255, 430, 190)
    + rect(345, 165, 70, 42, { fill: "white" }) + rect(365, 145, 38, 20, { fill: "white" }) + [355, 377, 399].map((x) => rect(x, 175, 9, 11)).join("")
    + [[40, 300], [60, 296], [180, 236], [196, 232]].map(([x, y]) => path(`M${x} ${y}q2 -16 -6 -22M${x} ${y}q0 -18 8 -24M${x} ${y}q4 -10 16 -14`, { c: "#15803d" })).join("")
    + ell(395, 345, 24, 13, { fill: "#6b7280" })
    // hoop
    + ell(82, 255, 55, 122, { w: 13 }) + ell(82, 255, 55, 122, { c: "#9ca3af", w: 2 })
    // stick
    + seg(85, 220, 222, 178, { w: 6 })
    // legs
    + limb("M262 215L225 275L262 345", 22, skin) + shoe(258, 352, -1, -15)
    + limb("M292 215L320 275L362 300", 22, skin) + shoe(370, 306, 1, 40)
    + poly([[245, 190], [310, 185], [335, 250], [295, 262], [280, 222], [262, 262], [225, 250]], { fill: "#991b1b" })
    // arms behind and in front
    + limb("M292 100L338 140L305 172", 16, skin)
    + poly([[240, 88], [300, 82], [312, 190], [245, 196]], { fill: "#f9a8d4" }) + seg(270, 90, 276, 190, { w: 1.6 })
    + [110, 135, 160].map((y) => dot(273 + (y - 110) / 20, y, 3)).join("")
    + limb("M248 102L232 150", 22, "#f9a8d4") + limb("M232 150L208 178", 14, skin) + circ([206, 181], 10, { fill: skin })
    + circ([262, 55], 30, { fill: skin }) + path("M232 55Q230 18 268 22Q300 22 294 58Q288 38 270 40Q250 52 232 55Z", { fill: INK }) + dot(250, 55, 3) + path("M246 70q10 6 18 0")
    + path("M40 385q40 14 80 4M20 150q-8 30 -4 55M150 300l22 -6", { w: 1.6 });
  return force("ws2-q11", 430, 400, s);
};
const ball = (x, y, r = 55) => circ([x, y], r, { fill: "#f87171" }) + ell(x + r * 0.35, y - r * 0.4, r * 0.18, r * 0.13, { fill: "white", w: 0 });
const q12s = () => {
  const arm = (x, dir, band) => {
    // origin at the ball edge, arm reaching away to the left (dir = 1)
    const s = poly([[-150, 22], [-95, 16], [-95, 68], [-150, 82]], { fill: "#9ca3af" })
      + path("M-95 22L-38 14Q-30 0 -16 -30Q-8 -60 2 -62Q12 -62 10 -46L6 -14Q18 20 6 48Q-4 62 -40 60L-95 62Z", { fill: skin })
      + path("M-6 -50L-6 -8M-18 -30L-14 2M-38 16Q-14 4 -8 24", { w: 1.8 }) + limb("M-14 -2L-34 -34", 10, skin)
      + rect(-70, 16, 16, 49, { fill: band, rx: 3 });
    return `<g transform="translate(${x} 95) scale(${dir} 1)">${s}</g>`;
  };
  return force("ws2-q12", 640, 200, ball(65, 100) + ball(420, 92) + arm(368, 1, "#facc15") + arm(472, -1, "#b45309")
    + arrow(240, 50, 285, 50) + arrow(595, 50, 550, 50), 1.3);
};
const q13s = () => {
  const s = rect(10, 10, 460, 300, { fill: "#f3f4f6", w: 0, c: "#f3f4f6" })
    // wrist and the curled hand behind the ball
    + path("M10 205L85 165Q95 100 150 78Q165 45 210 55Q245 25 285 48Q325 32 352 62Q395 60 405 100Q430 125 418 165L395 225Q330 270 240 268Q200 310 120 310L10 310Z", { fill: skin })
    + path("M150 78Q170 85 180 105M210 55Q232 65 240 92M285 48Q305 62 308 90M352 62Q368 78 366 104", { w: 2 })
    // squashed ball
    + path("M122 182C117 125 172 96 252 94C338 94 396 128 394 177C392 218 336 238 252 238C172 238 126 222 122 182Z", { fill: "#facc15" })
    + ell(225, 134, 10, 19, { fill: INK }) + ell(292, 134, 10, 19, { fill: INK }) + path("M185 172Q255 240 332 168", { w: 7 }) + path("M176 180l18 -14M323 163l18 13", { w: 4 })
    // finger tips on the ball, thumb on the left, palm edge below
    + limb("M196 72Q188 90 200 104", 30, skin) + limb("M262 60Q258 82 266 98", 30, skin) + limb("M326 66Q332 88 330 108", 28, skin) + limb("M390 105Q394 125 380 144", 24, skin)
    + limb("M92 190Q110 150 138 160", 36, skin)
    + path("M60 262Q110 225 150 240Q230 262 345 222Q365 240 330 258Q250 296 150 290Q100 300 60 310Z", { fill: skin });
  return force("ws2-q13", 480, 320, s);
};
const cap = (x, y, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a})">${path("M-30 0Q-28 -34 4 -32Q30 -30 28 -4L48 0Q30 8 -30 0Z", { fill: BLUE })}</g>`;
const shirt = "#93c5fd";
const q6s = () => {
  const head = (x, y, flip, down) => circ([x, y], 25, { fill: skin }) + path(`M${x - 24 * flip} ${y - 4}Q${x - 30 * flip} ${y + 18} ${x - 12 * flip} ${y + 22}Q${x - 14 * flip} ${y + 4} ${x - 4 * flip} ${y - 10}Z`, { fill: INK })
    + dot(x + 12 * flip, y + (down ? 6 : -1), 3) + cap(x, y - 12, 0).replace("rotate(0)", `rotate(0) scale(${flip} 1)`);
  // left fielder, facing right, hands up to receive
  let s = limb("M108 250L95 320L70 385", 30, shirt) + shoe(68, 395, 1) + limb("M132 250L148 320L152 392", 30, shirt) + shoe(154, 402, 1)
    + limb("M95 150Q120 185 160 170L190 120", 16, skin) + poly([[92, 125], [135, 128], [148, 255], [95, 258]], { fill: shirt }) + limb("M105 145L150 178", 22, shirt) + limb("M150 178L205 135", 15, skin)
    + rect(186, 136, 12, 18, { fill: BLUE }) + head(118, 100, 1)
    + [[192, 110], [212, 130]].map(([x, y]) => circ([x, y], 10, { fill: skin }) + path(`M${x + 2} ${y - 6}l14 -14M${x + 7} ${y - 2}l18 -8M${x + 8} ${y + 4}l16 0`, { w: 3 })).join("");
  // ball and its trail
  s += circ([245, 55], 16, { fill: "#dc2626" }) + path("M274 52L325 30M280 66L318 50M268 40L300 24", { w: 2 });
  // right fielder, facing left, hands drawn down and back
  const hands = (x, y) => circ([x, y], 11, { fill: skin }) + rect(x + 10, y - 9, 11, 18, { fill: BLUE });
  s += limb("M380 255L362 320L345 390", 30, shirt) + shoe(338, 398, -1) + limb("M405 255L428 320L438 392", 30, shirt) + shoe(436, 402, -1)
    + poly([[355, 135], [405, 130], [418, 262], [368, 262]], { fill: shirt }) + head(362, 112, -1, 1)
    + limb("M392 150L440 165", 18, shirt) + limb("M440 165L458 115", 12, skin) + hands(458, 108)
    + limb("M440 165L470 158", 12, skin) + hands(476, 156)
    + limb("M385 155L405 205", 20, shirt) + limb("M405 205L425 232", 13, skin) + hands(430, 236)
    + path("M440 60l16 -26M452 66l18 -28M466 70l14 -24M442 196l-28 14M470 178l-22 12M300 292q45 14 75 8M292 306q45 16 78 10M300 322q40 14 66 8", { w: 2 })
    + path("M492 120q16 14 8 30", { w: 2, arrow: true }) + path("M490 185q4 28 -24 48", { w: 2, arrow: true });
  return force("ws2-q6", 540, 430, s);
};
const q7s = () => {
  let s = rect(10, 10, 450, 290, { fill: PALE, w: 0, c: PALE }) + rect(10, 300, 450, 70, { fill: "#d6b98c", w: 0, c: "#d6b98c" });
  for (let x = 66; x <= 460; x += 32) s += seg(x, 45, x, 310, { w: 1.1 });
  for (let y = 60; y <= 300; y += 30) s += seg(45, y, 460, y, { w: 1.1 });
  s += rect(30, 25, 16, 330, { fill: "#92400e" }) + seg(46, 40, 460, 40, { w: 9, c: "#92400e" });
  // diving keeper
  s += limb("M270 210L320 265L385 285", 34, skin) + limb("M340 272L385 285", 30, "white") + shoe(400, 292, 1, 20)
    + limb("M265 215L262 285L300 335", 34, skin) + limb("M275 305L300 335", 30, "white") + shoe(308, 346, 1, 40)
    + poly([[225, 180], [285, 165], [320, 250], [282, 272], [262, 235], [248, 250]], { fill: "#a8a29e" })
    + limb("M235 105Q190 95 140 135", 26, shirt) + poly([[195, 85], [262, 95], [292, 195], [232, 220], [190, 130]], { fill: shirt })
    + limb("M200 130Q165 175 120 185", 24, shirt)
    + circ([228, 66], 30, { fill: skin }) + path("M198 62Q196 30 232 32Q266 34 258 68Q250 46 232 46Q214 60 198 62Z", { fill: INK }) + dot(218, 66, 3) + dot(238, 70, 3)
    + circ([112, 150], 33, { fill: "white" }) + poly([[112, 140], [123, 148], [119, 161], [105, 161], [101, 148]], { fill: INK })
    + path("M112 140V118M123 148l20 -8M119 161l12 18M105 161l-12 18M101 148l-21 -8", { w: 1.8 })
    // gloves
    + [[138, 128], [110, 187]].map(([x, y]) => ell(x, y, 19, 13, { fill: "white" }) + path(`M${x - 14} ${y - 6}l-20 -6M${x - 17} ${y + 1}l-22 0M${x - 14} ${y + 8}l-18 7`, { w: 7, c: "white" }) + path(`M${x - 16} ${y - 7}l-18 -5M${x - 19} ${y + 1}l-18 0M${x - 16} ${y + 8}l-16 6`, { w: 1.6 })).join("");
  return force("ws2-q7", 470, 380, s);
};

const all = [q6, q7, q8, q39, q40, q10, q24, q33, q41, q43, q46, q69, q24f, q37, q44, q10s, q11s, q12s, q13s, q4v, q6s, q7s, q12g, q35, q40w, q10g, q11g, q13g, q14g, q15g, q16g, q9g, q2, q21, q28, q4m, q49];
for (const d of all) await d();
