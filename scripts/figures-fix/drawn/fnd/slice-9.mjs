/**
 * Redraw slice 9 (Foundation Physics: sound, the eye and prisms, work and energy).
 *   node scripts/figures-fix/drawn/fnd/slice-9.mjs
 */
import { BLUE, INK, PALE, SKY, circ, f, line, lines, mix, path, polar, poly, save, sub, text } from "../svg-kit.mjs";

const rad = (d) => (d * Math.PI) / 180;
const dot = (p, r = 6) => circ(p, r, { fill: INK, w: 0 });
const ang = (c, p) => Math.atan2(p[1] - c[1], p[0] - c[0]);
/** A solid arrowhead with its tip at p, pointing from a towards b. */
const head = (p, a, b, s = 13, c = INK) => {
  const t = ang(a, b);
  const q = (d, r) => [p[0] + r * Math.cos(t + d), p[1] + r * Math.sin(t + d)];
  return `<path d="M${p.map(f)}L${q(Math.PI - 0.42, s).map(f)}L${q(Math.PI + 0.42, s).map(f)}Z" fill="${c}"/>`;
};
/** A line with a chevron-like arrowhead part of the way along it. */
const ray = (a, b, t = 0.55, o = {}) => line(a, b, o) + head(mix(a, b, t), a, b, o.s ?? 13, o.c ?? INK);
/** The short arc at c between the directions to p and q (always the smaller way). */
const arc = (c, r, p, q, o = {}) => {
  const a = ang(c, p), b = ang(c, q);
  let d = b - a;
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d < -Math.PI) d += 2 * Math.PI;
  const at = (t) => [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)];
  return path(`M${at(a).map(f)}A${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${at(a + d).map(f)}`, { w: o.w ?? 2 });
};
const curve = (pts, o = {}) => poly(pts, { open: true, ...o });
const sample = (x0, x1, fn, n = 300) => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return [x, fn(x)]; });
/** A hatched strip (ceiling, ground). */
const hatch = (x, y, w, h, step = 12) => {
  let s = `<clipPath id="h${f(x)}_${f(y)}"><rect x="${f(x)}" y="${f(y)}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#h${f(x)}_${f(y)})">`;
  for (let i = -h; i < w + h; i += step) s += line([x + i, y + h], [x + i + h, y], { w: 1.8 });
  return s + "</g>";
};
const boardStrip = (x, y, w, h) => hatch(x, y, w, h, 9) + `<rect x="${f(x)}" y="${f(y)}" width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="2"/>`;

// ---------------- sound: displacement graphs -------------------------------
const O = [80, 190];
const waveAxes = () => line([45, O[1]], [405, O[1]], { arrow: true }) + line([O[0], 355], [O[0], 45], { arrow: true })
  + text("y(cm)", 70, 30, { s: 24, i: 1 }) + text("t(s)", 392, O[1] + 40, { s: 24, i: 1 });
const five = () => line([O[0] - 8, 90], [O[0] + 8, 90]) + text("5", O[0] - 22, 98);

async function q62b() {
  const q = (x0, y0, x1, y1, ease) => Array.from({ length: 61 }, (_, i) => { const u = i / 60; return [x0 + (x1 - x0) * u, ease === "out" ? y0 + (y1 - y0) * Math.sin((u * Math.PI) / 2) : y0 + (y1 - y0) * (1 - Math.cos((u * Math.PI) / 2))]; });
  const down = [...q(80, 190, 140, 262, "out"), ...q(140, 262, 210, 190, "in")];
  const up = sample(210, 300, (x) => 190 - 111 * Math.sin(((x - 210) / 90) * (Math.PI / 2)));
  await save("fnd/physics-sound-ws1-q62-b", 440, 370, waveAxes() + curve([...down, ...up]) + dot([210, 190]) + line([300, 176], [300, 204]));
}
async function q62c() {
  await save("fnd/physics-sound-ws1-q62-c", 440, 370, waveAxes() + five()
    + curve(sample(80, 340, (x) => 190 - 100 * Math.sin(((x - 80) / 260) * 2 * Math.PI)))
    + line([145, 185], [145, 95]) + head([145, 92], [145, 190], [145, 90]) + head([145, 188], [145, 90], [145, 190])
    + dot([210, 190]) + dot([340, 190]) + text("0.005", 172, 226) + text("0.01", 340, 166));
}
async function q62d() {
  await save("fnd/physics-sound-ws1-q62-d", 440, 370, waveAxes() + five()
    + curve([[80, 190], [145, 90], [210, 190], [282, 266], [340, 190]])
    + dot([210, 190]) + dot([340, 190]) + text("0.005", 165, 226) + text("0.01", 340, 166));
}

// ---------------- sound: v against P ---------------------------------------
async function q8(letter, body) {
  await save(`fnd/physics-sound-ws1-q8-${letter}`, 440, 330, line([70, 270], [390, 270], { arrow: true, w: 3 }) + line([70, 270], [70, 30], { arrow: true, w: 3 })
    + text("v", 48, 50, { i: 1, s: 30 }) + text("P", 418, 280, { i: 1, s: 30 }) + body);
}
const q8all = async () => {
  await q8("a", line([70, 105], [292, 105], { w: 3 }));
  await q8("b", path("M98 70C112 175 175 258 345 256", { w: 3 }));
  await q8("c", line([70, 270], [300, 70], { w: 3 }));
  await q8("d", path("M70 270C110 155 190 85 320 58", { w: 3 }));
};

// ---------------- sound: tubes against a wall (Q10) ------------------------
const ellipse = (c, rx, ry, rot, o = {}) => `<ellipse cx="${f(c[0])}" cy="${f(c[1])}" rx="${rx}" ry="${ry}" fill="${o.fill ?? "white"}" stroke="${INK}" stroke-width="${o.w ?? 2.5}" transform="rotate(${f(rot)} ${f(c[0])} ${f(c[1])})"/>`;
/** A cylinder from mouth m to far end e, radius r0 at m and r1 at e. */
const tube = (m, e, r0, r1 = r0) => {
  const t = ang(m, e), n = [-Math.sin(t), Math.cos(t)];
  const p = (c, r, s) => [c[0] + n[0] * r * s, c[1] + n[1] * r * s];
  const d = (t * 180) / Math.PI;
  return poly([p(m, r0, 1), p(e, r1, 1), p(e, r1, -1), p(m, r0, -1)], { fill: "white" }) + ellipse(m, r0 * 0.6, r0, d) + ellipse(e, r1 * 0.6, r1, d);
};

async function q10() {
  const panel = (cx, y0, kind, label) => {
    const J = [cx, y0], N = [cx, y0 + 100];
    const L = polar(J, 100, 225), R = polar(J, 100, 315);
    let s = hatch(cx - 150, y0 - 16, 300, 16) + line([cx - 150, y0], [cx + 150, y0]) + line([cx, y0 + 6], [cx, y0 + 235], { dash: "16 12", w: 2 });
    for (const side of [225, 315]) {
      const m = polar(J, 36, side), e = polar(J, 260, side);
      s += tube(m, e, 15) + line(polar(J, 48, side), polar(J, 248, side), { dash: "16 12", w: 2 });
    }
    const lab = (ch, deg, r) => { const p = polar(J, r, deg); return text(ch, p[0], p[1] + 7, { i: 1, s: 22, halo: 1 }); };
    if (kind[0] === "n") s += arc(J, 105, N, L) + lab("i", 248, 126); else s += arc(J, 82, [cx - 90, y0], L) + lab("i", 194, 104);
    if (kind[1] === "n") s += arc(J, 92, N, R) + lab("r", 291, 113); else s += arc(J, 82, [cx + 90, y0], R) + lab("r", 346, 104);
    return s + text(label, cx, y0 + 272, { s: 24 });
  };
  await save("fnd/physics-sound-ws2-q10", 820, 640, panel(210, 40, "nn", "A") + panel(610, 40, "cn", "B") + panel(210, 350, "nc", "C") + panel(610, 350, "cc", "D"));
}

// ---------------- sound: soft and loud -------------------------------------
async function q17() {
  const wave = (mid, A, top, label) => {
    const grey = "#6b7280";
    return lines(["Wave", "disturbance"], 100, top, { s: 20, i: 1 })
      + line([80, mid + A + 25], [80, mid - A - 22], { arrow: true }) + line([80, mid], [508, mid], { w: 3 })
      + curve(sample(80, 473, (x) => mid + A * Math.cos(((x - 80) / 131) * 2 * Math.PI)))
      + text("Time", 490, mid - 12, { s: 20, i: 1 }) + text(label, 285, mid + A + 55, { s: 22, c: INK });
  };
  await save("fnd/physics-sound-ws2-q17", 560, 590, wave(125, 42, 28, "Soft sound") + wave(420, 88, 282, "Louder sound"));
}

// ---------------- sound: board, tubes, watch and ear -----------------------
async function q19() {
  const J = [320, 62], N = [320, 230];
  let s = `<rect x="62" y="44" width="516" height="18" fill="${PALE}" stroke="${INK}" stroke-width="2.5"/>` + text("Board", 320, 32, { s: 22 });
  s += line([320, 62], [320, 245], { dash: "30 8 4 8", w: 1.8 });
  for (const side of [225, 315]) {
    const a = polar(J, 40, side), b = polar(J, 240, side);
    const t = rad(side), n = [Math.sin(t) * 22, Math.cos(t) * 22];
    s += poly([[a[0] + n[0], a[1] + n[1]], [b[0] + n[0], b[1] + n[1]], [b[0] - n[0], b[1] - n[1]], [a[0] - n[0], a[1] - n[1]]], { fill: "white" });
  }
  for (const side of [225, 315]) {
    s += line(J, polar(J, 262, side), { dash: "10 7", w: 2 });
    const a = polar(J, 180, side), b = polar(J, 215, side);
    s += side === 225 ? head(a, b, a, 15) : head(b, a, b, 15);
  }
  s += arc(J, 96, N, polar(J, 96, 225)) + arc(J, 96, N, polar(J, 96, 315)) + text("i", 298, 142, { i: 1, s: 22, halo: 1 }) + text("i", 342, 142, { i: 1, s: 22, halo: 1 });
  s += text("Tube", 150, 128, { s: 22 }) + text("Tube", 490, 128, { s: 22 });
  // watch
  const W = [106, 266];
  s += `<rect x="${W[0] - 7}" y="${W[1] - 48}" width="14" height="12" fill="white" stroke="${INK}" stroke-width="2.5"/>`
    + line([W[0] + 24, W[1] - 32], [W[0] + 31, W[1] - 40], { w: 5 }) + circ(W, 38, { fill: "white", w: 3 }) + circ(W, 31, { w: 1.5 })
    + Array.from({ length: 12 }, (_, i) => line(polar(W, 26, i * 30), polar(W, 30, i * 30), { w: 2 })).join("")
    + line(W, [W[0], W[1] - 23], { w: 3 }) + line(W, [W[0] + 11, W[1] + 15], { w: 3 }) + text("Watch", 190, 292, { s: 22 });
  // ear
  s += path("M520 250C522 222 576 218 580 250C584 280 556 286 552 304C548 326 520 322 522 306", { w: 3 })
    + path("M534 252C540 236 567 238 566 256C565 270 548 268 548 284C548 296 538 298 534 292", { w: 2.5 })
    + path("M522 306C530 300 526 290 516 286M520 250C516 262 522 270 532 270", { w: 2.5 })
    + text("Ear", 470, 292, { s: 22 });
  await save("fnd/physics-sound-ws2-q19", 640, 340, s);
}

// ---------------- sound: four reflection markings (Q20) --------------------
async function q20() {
  const panel = (cx, y0, half, kind, label) => {
    const J = [cx, y0], N = [cx, y0 + 100], len = 250;
    const end = (s) => [cx + s * len * Math.tan(rad(half)), y0 + len];
    const L = end(-1), R = end(1), wallL = [cx - 120, y0], wallR = [cx + 120, y0];
    const w = half > 40 ? 300 : 280;
    let s = boardStrip(cx - w / 2, y0 - 26, w, 26) + line([cx, y0], [cx, y0 + 290], { dash: "9 4 2 4", w: 2 })
      + ray(L, J, 0.52) + ray(J, R, 0.62);
    const lab = (ch, x, y) => text(ch, x, y, { i: 1, s: 22, halo: 1 });
    const at = (deg, r) => polar(J, r, deg);
    for (const [ch, from, side] of [[kind[0], kind[1], -1], [kind[2], kind[3], 1]]) {
      const rayEnd = side < 0 ? L : R;
      const ref = from === "n" ? N : side < 0 ? wallL : wallR;
      const r = from === "n" ? 58 : 48;
      s += arc(J, r, ref, rayEnd);
      const deg = from === "n" ? 270 + side * half * 0.55 : side < 0 ? 180 + (90 - half) * 0.45 : 360 - (90 - half) * 0.45;
      const p = at(deg, from === "n" ? 82 : 70);
      s += lab(ch, p[0], p[1] + 7);
    }
    return s + text(label, cx, y0 + 318, { s: 22, b: 1 });
  };
  await save("fnd/physics-sound-ws2-q20", 820, 740, panel(165, 40, 31, ["i", "n", "r", "n"], "(A)") + panel(580, 40, 43, ["i", "w", "r", "n"], "(B)")
    + panel(205, 410, 37, ["r", "w", "i", "n"], "(C)") + panel(580, 410, 29, ["i", "w", "r", "w"], "(D)"));
}

// ---------------- sound: slinky --------------------------------------------
async function q21() {
  let s = path("M22 178C50 150 62 142 74 104C84 70 92 46 112 30C132 22 160 26 172 38C184 50 190 66 192 78", { w: 3 })
    + path("M112 30L104 50M128 27L119 49M144 28L136 48", { w: 2.5 })
    + path("M88 194C96 160 106 146 132 140C158 134 184 118 188 96", { w: 3 })
    + path("M192 78C176 76 170 62 158 50C146 44 138 62 140 78C142 92 162 96 176 88L190 88", { w: 3 });
  let d = "M188 86";
  for (let i = 0; i < 15; i++) { const x = 196 + i * 31; d += `C${x + 8} 72 ${x + 34} 74 ${x + 26} 100C${x + 22} 116 ${x + 6} 114 ${x + 8} 98C${x + 10} 84 ${x + 22} 80 ${x + 33} 84`; }
  s += path(d, { w: 2.5 }) + text("A", 203, 62, { s: 24 }) + text("B", 660, 62, { s: 24 })
    + line([200, 140], [664, 140]) + head([200, 140], [260, 140], [200, 140]) + head([664, 140], [600, 140], [664, 140])
    + line([200, 126], [200, 154]) + line([664, 126], [664, 154]) + text("10 m", 430, 172, { s: 22 });
  await save("fnd/physics-sound-ws2-q21", 700, 200, s);
}

// ---------------- sound: four set-ups (Q22) --------------------------------
async function q22(letter) {
  const board = { a: [105, 30], b: [105, 24], c: [110, 22], d: [105, 30] }[letter];
  const nx = { a: 192, b: 196, c: 194, d: 193 }[letter];
  let s = `<rect x="${board[0]}" y="${board[1]}" width="180" height="27" fill="white" stroke="${INK}" stroke-width="2.5"/>`;
  s += line([nx, 12], [nx, 165], { dash: "10 3 2 3", w: 2 });
  if (letter === "a") s += tube([165, 72], [28, 169], 14, 16) + tube([218, 88], [369, 184], 20, 19);
  if (letter === "b") s += tube([165, 86], [25, 183], 15, 16) + tube([217, 68], [368, 172], 20, 20);
  if (letter === "c") {
    s += poly([[170, 51], [25, 153], [44, 179], [192, 83]], { fill: "white" }) + ellipse([35, 166], 10, 16, -35)
      + poly([[220, 52], [374, 150], [352, 186], [198, 83]], { fill: "white" }) + ellipse([363, 168], 14, 21, 33)
      + ellipse([195, 65], 34, 21, 0);
  }
  if (letter === "d") s += tube([176, 77], [32, 175], 15, 16) + tube([212, 77], [368, 181], 20, 19);
  const bx = nx - 32, by = letter === "d" ? 160 : letter === "c" ? 148 : 156;
  s += `<rect x="${bx}" y="${by}" width="32" height="114" fill="white" stroke="${INK}" stroke-width="2.5"/>` + hatch(bx + 4, by + 10, 24, 100, 9)
    + text(`(${letter.toUpperCase()})`, 195, 322, { s: 26 });
  await save(`fnd/physics-sound-ws2-q22-${letter}`, 400, 340, s);
}

// ---------------- sound: four tube pictures (Q23) --------------------------
async function q23() {
  const panel = (cx, y0, kind, label) => {
    const J = [cx, y0], N = [cx, y0 + 100];
    const L = polar(J, 205, 228), R = polar(J, 205, 312), wl = [cx - 100, y0], wr = [cx + 100, y0];
    let s = boardStrip(cx - 100, y0 - 14, 200, 14) + line([cx, y0], [cx, y0 + 170], { w: 2.5 });
    for (const [side, into] of [[228, true], [312, false]]) {
      const a = polar(J, 40, side), b = polar(J, 170, side);
      s += line(J, polar(J, 212, side)) + tube(a, b, 13) + line(a, b, { w: 2 });
      s += into ? head(polar(J, 92, side), b, a, 18) : head(polar(J, 118, side), a, b, 18);
    }
    const lab = (ch, deg, r) => { const p = polar(J, r, deg); return text(ch, p[0], p[1] + 6, { i: 1, s: 20, halo: 1 }); };
    if (kind === 1) s += arc(J, 30, N, L) + arc(J, 30, N, R) + lab("i", 255, 50) + lab("r", 285, 50);
    if (kind === 2) s += arc(J, 28, wl, L) + arc(J, 28, wr, R) + lab("i", 198, 52) + lab("r", 342, 52);
    if (kind === 3) s += arc(J, 28, wl, L) + arc(J, 36, L, N) + lab("i", 198, 52) + lab("r", 253, 55);
    if (kind === 4) s += arc(J, 28, wr, R) + arc(J, 36, R, N) + lab("i", 342, 52) + lab("r", 287, 55);
    return s + text(label, cx, y0 + 206, { s: 22, i: 1 });
  };
  await save("fnd/physics-sound-ws2-q23", 660, 540, panel(175, 36, 1, "(i)") + panel(485, 36, 2, "(ii)") + panel(175, 300, 3, "(iii)") + panel(485, 300, 4, "(iv)"));
}

// ---------------- sound: pulse on a brick wall (Q24) -----------------------
async function q24() {
  const wall = (x, y) => {
    const W = 84, H = 306, rows = 18, h = H / rows;
    let s = `<rect x="${x}" y="${y}" width="${W}" height="${H}" fill="white" stroke="${INK}" stroke-width="3"/>`;
    for (let i = 0; i < rows; i++) {
      if (i) s += line([x, y + i * h], [x + W, y + i * h], { w: 2.2 });
      const joints = i % 2 ? [21, 63] : [42];
      for (const j of joints) s += line([x + j, y + i * h], [x + j, y + (i + 1) * h], { w: 2.2 });
    }
    return s;
  };
  const chevron = (p, dir) => path(`M${p[0] - dir * 13} ${p[1] - 9}L${p[0]} ${p[1]}L${p[0] - dir * 13} ${p[1] + 9}`, { w: 3 });
  const R = 24;
  // (A) incident pulse, upright hump touching the wall
  let s = wall(285, 20) + path(`M60 150H${285 - 2 * R}A${R} ${R} 0 0 1 285 150`, { w: 3 }) + chevron([150, 150], 1) + text("(A)", 300, 356, { s: 24 });
  const opt = (wx, wy, body, label) => wall(wx, wy) + body + text(label, wx + 42, wy + 340, { s: 24, i: 1 });
  const y1 = wy1 => wy1 + 150;
  // (i) inverted, a little way off the wall
  s += opt(190, 380, path(`M20 ${y1(380)}H72A${R} ${R} 0 0 0 ${72 + 2 * R} ${y1(380)}H190`, { w: 3 }) + chevron([143, y1(380)], -1), "(i)");
  // (ii) inverted, touching the wall
  s += opt(440, 380, path(`M292 ${y1(380) + 8}H${440 - 2 * R}A${R} ${R} 0 0 0 440 ${y1(380) + 8}`, { w: 3 }) + chevron([326, y1(380) + 8], -1), "(ii)");
  // (iii) inverted, off the wall, arrow at the far end
  s += opt(190, 760, path(`M20 ${y1(760)}H72A${R} ${R} 0 0 0 ${72 + 2 * R} ${y1(760)}H190`, { w: 3 }) + chevron([34, y1(760)], -1), "(iii)");
  // (iv) upright, touching the wall
  s += opt(440, 760, path(`M292 ${y1(760) + 12}H${440 - 2 * R}A${R} ${R} 0 0 1 440 ${y1(760) + 12}`, { w: 3 }) + chevron([330, y1(760) + 12], -1), "(iv)");
  await save("fnd/physics-sound-ws2-q24", 560, 1130, s);
}

async function q25() {
  const w = (x0, x1, mid, A, P) => curve(sample(x0, x1, (x) => mid - A * Math.sin(((x - x0) / P) * 2 * Math.PI), 500), { w: 3 });
  await save("fnd/physics-sound-ws2-q25", 520, 290, text("A.", 52, 84, { s: 30, b: 1 }) + w(110, 470, 80, 55, 360 / 5.5)
    + text("B.", 52, 220, { s: 30, b: 1 }) + w(130, 430, 215, 52, 120));
}

async function q26() {
  const mid = 150;
  await save("fnd/physics-sound-ws2-q26", 560, 300, line([100, mid], [470, mid], { c: "#0ea5e9", w: 5 })
    + curve(sample(100, 470, (x) => mid - 115 * Math.sin(((x - 100) / 370) * 2 * Math.PI)), { c: "#ea580c", w: 5 })
    + [192.5, 377.5].map((x) => circ([x, mid], 7, { fill: "#ea580c", w: 0 })).join("")
    + text("A", 66, 162, { s: 38 }) + text("B", 192, 132, { s: 38 }) + text("C", 256, 196, { s: 38 }) + text("D", 377, 132, { s: 38 }) + text("E", 505, 166, { s: 38 }));
}

// ---------------- sonar ----------------------------------------------------
async function q8sonar() {
  const clip = (id, y) => `<clipPath id="${id}"><rect x="20" y="${y + 100}" width="690" height="190"/></clipPath>`;
  const sea = (y) => `<rect x="20" y="${y + 10}" width="720" height="320" fill="#fefce8"/><rect x="20" y="${y + 100}" width="720" height="195" fill="#bae6fd"/>`
    + path(`M20 ${y + 100}${Array.from({ length: 34 }, () => "q5 -9 10 0t10 0").join("")}`, { c: "#0f766e", w: 2 })
    + path(`M20 ${y + 280}C130 ${y + 262} 200 ${y + 300} 320 ${y + 270}C450 ${y + 262} 560 ${y + 268} 664 ${y + 240}L690 ${y + 300}H20Z`, { fill: "#a5b4fc", c: "#4338ca", w: 1.5 })
    + path(`M740 ${y + 60}C700 ${y + 60} 695 ${y + 95} 690 ${y + 120}C675 ${y + 210} 668 ${y + 250} 610 ${y + 276}C500 ${y + 300} 360 ${y + 292} 250 ${y + 318}H740Z`, { fill: "#e7d3b5", c: "#a8896a", w: 2 });
  const ship = (x, y) => path(`M${x} ${y - 14}H${x + 100}L${x + 86} ${y + 2}H${x + 12}Z`, { fill: "#cbd5e1", w: 2 })
    + poly([[x + 24, y - 14], [x + 24, y - 28], [x + 72, y - 28], [x + 72, y - 14]], { fill: "#e2e8f0", w: 2 })
    + poly([[x + 36, y - 28], [x + 36, y - 40], [x + 58, y - 40], [x + 58, y - 28]], { fill: "#e2e8f0", w: 2 })
    + line([x + 42, y - 40], [x + 42, y - 58], { w: 2 }) + line([x + 66, y - 28], [x + 66, y - 50], { w: 2 }) + line([x + 34, y - 52], [x + 50, y - 52], { w: 2 });
  const submarine = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0C0 -16 16 -18 40 -17L120 -10L150 -5V5L120 10L40 17C16 18 0 16 0 0Z" fill="${INK}"/><path d="M44 -16L48 -32H70L76 -14Z" fill="${INK}"/><path d="M56 -32V-42" stroke="${INK}" stroke-width="3"/><path d="M150 -14L162 -16V16L150 14Z" fill="${INK}"/></g>`;
  const arcs = (cx, cy, r0, n, step, from, to, c) => Array.from({ length: n }, (_, i) => { const r = r0 + i * step, a = polar([cx, cy], r, from), b = polar([cx, cy], r, to); const sweep = from > to ? 1 : 0; return path(`M${a.map(f)}A${r} ${r} 0 0 ${sweep} ${b.map(f)}`, { c, w: 2.2 }); }).join("");
  const RED = "#dc2626", GREEN = "#16a34a", YEL = "#eab308";
  const a = 0, b = 350;
  let s = clip("s9a", a) + clip("s9b", b) + sea(a) + sea(b);
  // passive
  s += `<g clip-path="url(#s9a)">` + arcs(175, a + 190, 40, 6, 15, 50, -50, BLUE) + arcs(620, a + 30, 150, 13, 12, 265, 215, RED)
    + arcs(590, a + 190, 28, 6, 15, 70, -70, RED) + arcs(545, a + 190, 55, 4, 24, 20, -75, GREEN) + "</g>";
  s += submarine(35, a + 190, 1) + submarine(420, a + 190, 0.9) + line([565, a + 190], [640, a + 190], { c: RED }) + line([270, a + 190], [345, a + 190], { c: BLUE, arrow: true, w: 3 })
    + ship(240, a + 98) + [[300, 108], [330, 110]].map(([x, y]) => head([x, a + y - 8], [x + 30, a + y + 14], [x, a + y - 8], 22, RED)).join("")
    + text("Passive", 42, a + 44, { s: 24, b: 1, a: "start" });
  // active
  s += `<g clip-path="url(#s9b)">` + arcs(40, b + 190, 70, 4, 24, 55, -55, RED) + arcs(220, b + 190, 25, 6, 13, 55, -55, BLUE)
    + arcs(230, b + 190, 55, 5, 24, 235, 125, GREEN) + arcs(40, b + 190, 80, 5, 26, 45, -45, YEL)
    + arcs(590, b + 105, 22, 8, 17, 180, 270, RED) + arcs(420, b + 190, 40, 5, 24, 45, -55, GREEN) + arcs(600, b + 190, 45, 5, 24, 225, 135, GREEN)
    + Array.from({ length: 5 }, (_, i) => path(`M${470 + i * 20} ${b + 290}C${460 + i * 20} ${b + 240} ${515 + i * 18} ${b + 235} ${510 + i * 18} ${b + 195}`, { c: i % 2 ? GREEN : INK, w: 2 })).join("")
    + "</g>";
  s += submarine(35, b + 190, 1) + line([240, b + 185], [330, b + 185], { c: BLUE, arrow: true, w: 3 }) + line([250, b + 210], [330, b + 210], { c: "#ca8a04", arrow: true, w: 3 })
    + line([460, b + 150], [360, b + 150], { c: RED, arrow: true, w: 3 }) + ship(540, b + 98) + circ([590, b + 108], 8, { fill: RED, w: 0 })
    + [[655, 104], [690, 104]].map(([x, y]) => head([x, b + y - 6], [x + 25, b + y + 16], [x, b + y - 6], 22, RED)).join("")
    + text("Active", 42, b + 44, { s: 24, b: 1, a: "start" });
  await save("fnd/physics-sound-ws2-q8", 760, 690, s);
}

async function q9() {
  const ax = 210, x0 = 80, P = 208;
  const fn = (x) => { const s = Math.sin(((x - x0) / P) * 2 * Math.PI); return ax - (s > 0 ? 100 : 76) * s; };
  const C = [x0 + P / 4, ax - 100], T = [x0 + (3 * P) / 4, ax + 76], C2 = [x0 + (5 * P) / 4, ax - 100];
  await save("fnd/physics-sound-ws2-q9", 480, 380, line([52, ax], [455, ax], { arrow: true }) + line([x0, 345], [x0, 45], { arrow: true })
    + curve(sample(x0, x0 + 1.72 * P, fn, 500)) + [C, T, C2].map((p) => dot(p, 7) + line([p[0], p[1] - 13], [p[0], p[1] + 10], { w: 2 })).join("")
    + text("C", C[0], C[1] - 24) + text("T", T[0], T[1] + 38) + text("Density", 45, 190, { r: -90, s: 24 }) + text("Distance", 245, 345, { s: 24 }));
}

// ---------------- the eye --------------------------------------------------
async function q11() {
  const K = 2 / 3; // coordinates below are the print's, three times up
  const P = (x, y) => [x * K, y * K];
  const p = (x, y) => P(x, y).map(f).join(" ");
  const eye = (top, bot, R, front, cy) => path(`M${p(...top)}A${f(R * K)} ${f(R * K)} 0 1 1 ${p(...bot)}C${p(bot[0] - 25, bot[1] - 4)} ${p(bot[0] - 30, bot[1] - 12)} ${p(bot[0] - 43, bot[1] - 22)}C${p(front - 12, cy + 38)} ${p(front - 12, cy - 38)} ${p(top[0] - 43, top[1] + 20)}C${p(top[0] - 30, top[1] + 12)} ${p(top[0] - 25, top[1] + 4)} ${p(...top)}`, { w: 2.5 });
  const lens = (x, y, w, h) => path(`M${p(x, y - h)}Q${p(x + 2 * w, y)} ${p(x, y + h)}Q${p(x - 2 * w, y)} ${p(x, y - h)}Z`);
  const seg = (...pts) => curve(pts.map((q) => P(...q)), { w: 2.8 });
  const tip = (x, y, fx, fy) => head(P(x, y), P(fx, fy), P(x, y), 17);
  let s = "";
  // 1: meet short of the retina
  s += eye([388, 137], [388, 316], 168, 308, 229) + lens(415, 220, 30, 105)
    + seg([97, 163], [345, 163], [545, 229]) + seg([97, 297], [340, 297], [545, 229]) + seg([97, 229], [545, 229])
    + [163, 229, 297].map((y) => tip(176, y, 97, y)).join("") + tip(482, 208, 345, 163) + tip(482, 229, 345, 229) + tip(482, 250, 340, 297);
  // 2: concave lens
  s += eye([652, 500], [655, 718], 185, 562, 601) + lens(690, 601, 35, 128)
    + path(`M${p(458, 475)}H${f(553 * K)}Q${p(518, 598)} ${p(553, 720)}H${f(458 * K)}Q${p(494, 598)} ${p(458, 475)}Z`)
    + seg([108, 546], [478, 546]) + seg([108, 660], [478, 660]) + seg([108, 601], [975, 601])
    + seg([505, 541], [690, 512], [975, 601]) + seg([505, 662], [690, 692], [975, 601])
    + path(`M${p(225, 601)}L${p(470, 550)}M${p(225, 601)}L${p(470, 655)}`, { w: 2 }).replace("<path ", '<path stroke-dasharray="4 7" ')
    + tip(232, 546, 108, 546) + tip(232, 601, 108, 601) + tip(232, 660, 108, 660) + tip(438, 601, 108, 601) + tip(645, 519, 505, 541) + tip(645, 685, 505, 662)
    + tip(835, 601, 690, 601) + tip(915, 582, 690, 512) + tip(905, 624, 690, 692);
  // 3: near object, meet behind the retina  (print y + 780)
  const Y = 780;
  s += eye([415, Y + 120], [432, Y + 300], 175, 343, Y + 207) + lens(410, Y + 207, 30, 62)
    + seg([98, Y + 207], [980, Y + 207]) + seg([98, Y + 207], [365, Y + 147], [410, Y + 147], [980, Y + 207])
    + seg([98, Y + 207], [365, Y + 275], [410, Y + 271], [980, Y + 207])
    + tip(208, Y + 182, 98, Y + 207) + tip(228, Y + 207, 98, Y + 207) + tip(208, Y + 235, 98, Y + 207)
    + tip(555, Y + 162, 410, Y + 147) + tip(560, Y + 207, 410, Y + 207) + tip(560, Y + 256, 410, Y + 271);
  // 4: convex lens
  s += eye([692, Y + 492], [697, Y + 658], 156, 622, Y + 567) + lens(728, Y + 567, 25, 50) + lens(576, Y + 567, 28, 97)
    + seg([98, Y + 567], [972, Y + 567]) + seg([398, Y + 565], [576, Y + 545], [728, Y + 527], [972, Y + 567])
    + seg([398, Y + 568], [576, Y + 590], [728, Y + 607], [972, Y + 567])
    + tip(480, Y + 561, 398, Y + 566) + tip(480, Y + 574, 398, Y + 568) + tip(680, Y + 533, 576, Y + 545) + tip(680, Y + 602, 576, Y + 590)
    + tip(665, Y + 567, 576, Y + 567) + tip(840, Y + 567, 728, Y + 567);
  await save("fnd/physics-the-human-eye-and-the-colourful-world-ws1-q11", 700, 1030, s);
}

// ---------------- prisms ---------------------------------------------------
const tri = (a, b, c) => poly([a, b, c], { fill: "#eff6ff" });

async function hq24() {
  const S = 190, h = (S * Math.sqrt(3)) / 2;
  let s = "";
  // (i) apex up
  let A = [135, 60], B = [40, 60 + h], C = [230, 60 + h];
  const onSeg = (a, b, t) => mix(a, b, t);
  let E = onSeg(A, B, 0.52);
  s += tri(A, B, C) + ray([E[0] - 72, E[1] + 25], E, 0.62, { s: 16 }) + text("A", A[0], A[1] - 12, { i: 1 }) + text("B", B[0], B[1] + 30, { i: 1 }) + text("C", C[0], C[1] + 30, { i: 1 }) + text("(i)", 135, 300);
  // (ii) apex down
  C = [262, 60]; B = [262 + S, 60]; A = [262 + S / 2, 60 + h];
  E = onSeg(C, A, 0.47);
  s += tri(C, B, A) + ray([E[0] - 72, E[1] - 23], E, 0.62, { s: 16 }) + text("C", C[0] - 10, C[1] - 12, { i: 1 }) + text("B", B[0] + 6, B[1] - 12, { i: 1 }) + text("A", A[0], A[1] + 30, { i: 1 }) + text("(ii)", 357, 300);
  // (iii) apex left
  A = [520, 140]; C = [520 + h, 140 - S / 2]; B = [520 + h, 140 + S / 2];
  E = onSeg(A, C, 0.47);
  s += tri(A, C, B) + ray([E[0] - 66, E[1] - 40], E, 0.55, { s: 16 }) + text("A", A[0] - 20, A[1] + 8, { i: 1 }) + text("C", C[0] + 18, C[1] + 4, { i: 1 }) + text("B", B[0] + 20, B[1] + 18, { i: 1 }) + text("(iii)", 610, 300);
  // (iv) apex right
  C = [770, 45]; B = [770, 45 + S]; A = [770 + h, 45 + S / 2];
  E = onSeg(C, B, 0.4);
  s += tri(C, A, B) + ray([E[0] - 45, E[1] + 66], E, 0.55, { s: 16 }) + text("C", C[0] - 6, C[1] - 12, { i: 1 }) + text("B", B[0] - 8, B[1] + 30, { i: 1 }) + text("A", A[0] + 22, A[1] + 8, { i: 1 }) + text("(iv)", 820, 300);
  await save("fnd/physics-the-human-eye-and-the-colourful-world-ws1-q24", 975, 320, s);
}

async function hq29() {
  const A = [100, 110], C = [400, 110], B = [250, 110 + 150 * Math.sqrt(3)];
  const E = mix(A, B, 0.25), M = [250, 110];
  const t = [E[0] - (M[0] - E[0]) * 0.85, E[1] - (M[1] - E[1]) * 0.85];
  let s = "";
  for (let y = 22; y <= 98; y += 12) for (let x = 100 + ((y / 12) % 2 ? 6 : 0); x <= 400; x += 12) if (!(x > 200 && x < 300 && y > 45 && y < 90)) s += circ([x, y], 2, { fill: INK, w: 0 });
  s += text("Liquid", 250, 76, { s: 26 }) + poly([A, C, B]) + line(t, M) + head(mix(t, E, 0.55), t, M, 18);
  // right-angle mark at E, between the ray (towards M) and face AB
  const u = [(B[0] - A[0]) / 300, (B[1] - A[1]) / 300], v = [(M[0] - E[0]) / 130, (M[1] - E[1]) / 130];
  const q = (a, b) => [E[0] + u[0] * a + v[0] * b, E[1] + u[1] * a + v[1] * b];
  s += curve([q(16, 0), q(16, -16), q(0, -16)], { w: 2 });
  s += arc(A, 44, C, B) + arc(C, 44, A, B) + text("60°", 166, 144) + text("60°", 332, 144)
    + text("A", A[0] - 22, A[1] + 10, { i: 1 }) + text("C", C[0] + 22, C[1] + 10, { i: 1 }) + text("B", B[0], B[1] + 32, { i: 1 });
  await save("fnd/physics-the-human-eye-and-the-colourful-world-ws1-q29", 500, 420, s);
}

async function hq45() {
  const X = [[230, 30], [140, 186], [320, 186]], Y = [[375, 30], [555, 30], [465, 186]];
  const E = mix(X[0], X[1], 0.28), s0 = [20, 186];
  const a = (Math.atan2(E[1] - s0[1], E[0] - s0[0]) * 180) / Math.PI;
  const m = mix(s0, E, 0.4);
  await save("fnd/physics-the-human-eye-and-the-colourful-world-ws1-q45", 580, 210, tri(...X) + tri(...Y) + ray(s0, E, 0.6, { s: 17 })
    + text("White light", m[0] - 10, m[1] - 14, { s: 20, r: a }) + text("X", 232, 130, { i: 1, s: 26 }) + text("Y", 465, 100, { i: 1, s: 26 }));
}

async function hq5() {
  const L = 280, h = (L * Math.sqrt(3)) / 2, CY = "#0284c7";
  const glass = (pts) => poly(pts, { fill: "#fefce8" });
  const beam = (a, b) => line(a, b, { c: CY, w: 4 }) + head(mix(a, b, 0.65), a, b, 18, CY);
  const lab = (s, x, y) => text(s, x, y, { s: 26 });
  const name = (l) => `fnd/physics-the-human-eye-and-the-colourful-world-ws1-q5-${l}`;
  // a: apex on the left
  let A = [60, 210], C = [60 + h, 210 - L / 2], B = [60 + h, 210 + L / 2], E = mix(A, C, 0.65);
  await save(name("a"), 400, 400, glass([A, C, B]) + beam([E[0] - 135, E[1] - 56], E) + lab("A", A[0] - 24, A[1] + 9) + lab("C", C[0], C[1] - 12) + lab("B", B[0] + 8, B[1] + 30));
  // b: apex on the right
  C = [120, 60]; B = [120, 60 + L]; A = [120 + h, 60 + L / 2]; E = mix(C, B, 0.47);
  await save(name("b"), 400, 400, glass([C, A, B]) + beam([E[0] - 100, E[1] + 58], E) + lab("C", C[0] - 8, C[1] - 14) + lab("B", B[0] - 8, B[1] + 32) + lab("A", A[0] + 24, A[1] + 9));
  // c: apex at the bottom
  C = [60, 70]; B = [60 + L, 70]; A = [60 + L / 2, 70 + h]; E = mix(C, A, 0.6);
  await save(name("c"), 400, 400, glass([C, B, A]) + beam([E[0] - 110, E[1] - 48], E) + lab("C", C[0] - 16, C[1] - 12) + lab("B", B[0] + 16, B[1] - 12) + lab("A", A[0], A[1] + 34));
}

async function hq54() {
  const K = 1.6, P = (x, y) => [x * K, y * K];
  const p = (x, y) => P(x, y).map(f).join(" ");
  const seg = (...pts) => curve(pts.map((q) => P(...q)), { w: 2 });
  const s = circ(P(280, 71), 69 * K) + path(`M${p(227, 38)}Q${p(255, 71)} ${p(227, 103)}Q${p(199, 71)} ${p(227, 38)}Z`)
    + seg([17, 71], [403, 71]) + seg([110, 71], [222, 46], [236, 46], [403, 71]) + seg([110, 71], [222, 96], [236, 96], [403, 71])
    + [46, 71, 96].map((y) => head(P(...mix([110, 71], [222, y], 0.6)), P(110, 71), P(222, y), 16)).join("")
    + [46, 71, 96].map((y) => head(P(...mix([236, y], [403, 71], 0.4)), P(236, y), P(403, 71), 16)).join("")
    + dot(P(110, 71), 8) + dot(P(403, 71), 8) + text("A", 110 * K - 4, 71 * K + 34, { i: 1 });
  await save("fnd/physics-the-human-eye-and-the-colourful-world-ws1-q54", 680, 232, s);
}

const dashed = (a, b, d = "9 7") => line(a, b, { dash: d, w: 2 });

async function hq56() {
  const K = 0.65, P = (x, y) => [x * K, y * K + 8];
  const T = P(625, 10), BL = P(363, 505), BR = P(890, 505), L = P(505, 237), R = P(745, 237), I = P(20, 480), OUT = P(1207, 493);
  const X = P(633, 175), LN = P(212, 40), RN = P(1030, 45), EXT = P(965, 5);
  const t = (s, x, y) => text(s, ...P(x, y), { s: 22, b: 1, halo: 1 });
  const s = poly([T, BR, BL]) + ray(I, L, 0.32) + ray(L, R, 0.66) + ray(R, OUT, 0.53)
    + dashed(LN, P(710, 377)) + dashed(RN, P(532, 382)) + dashed(L, EXT) + dashed(R, X)
    + arc(T, 40, BL, BR) + t("A", 625, 112) + arc(L, 46, I, LN) + t("i", 408, 246)
    + arc(L, 56, EXT, R) + t("r", 612, 224) + arc(X, 36, EXT, R) + t("e", 702, 200) + arc(R, 46, RN, OUT) + t("D", 842, 248);
  await save("fnd/physics-the-human-eye-and-the-colourful-world-ws1-q56", 800, 340, s);
}

async function hq58() {
  const K = 0.5, P = (x, y) => [x * K, y * K - 10];
  const T = P(643, 135), BL = P(275, 885), BR = P(1005, 885), L = P(415, 605), R = P(860, 586);
  const I = P(65, 760), OUT = P(1365, 750), LN = P(90, 420), LN2 = P(750, 765), EXT = P(1190, 290), RN = P(1160, 462), RN2 = P(620, 690), X = P(645, 518);
  const t = (s, x, y, o = {}) => text(s, ...P(x, y), { s: 24, i: 1, halo: 1, ...o });
  const d = "3 7";
  const s = poly([T, BR, BL]) + line(I, L) + ray(L, R, 0.58) + ray(R, OUT, 0.56)
    + dashed(LN, LN2, d) + dashed(L, EXT, d) + dashed(RN, RN2, d) + dashed(R, X, d)
    + head(mix(L, R, 0.91), L, R, 14) + t("A", 643, 115, { i: 0 }) + arc(T, 60, BL, BR) + arc(L, 52, I, BL) + t("i", 288, 768)
    + arc(L, 66, EXT, R) + t("r", 575, 586) + arc(RN2, 48, R, LN2) + t("D", 778, 720, { i: 0 }) + arc(R, 66, RN, OUT) + t("e", 1038, 605);
  await save("fnd/physics-the-human-eye-and-the-colourful-world-ws1-q58", 720, 450, s);
}

async function hq61() {
  const K = 0.8, P = (x, y) => [x * K - 10, y * K - 10];
  const L = P(403, 194), UX = P(583, 194), Q = P(968, 292), LX = P(615, 240), PP = P(890, 392), D = P(740, 97), W = P(110, 278);
  const heads = (a, r1, b) => { const u = (p, r) => { const t = ang(L, p); return [L[0] + r * Math.cos(t), L[1] + r * Math.sin(t)]; };
    const e1 = u(D, r1), e2 = u(b, r1);
    const tangent = (e, k) => { const t = ang(L, e) + k * 0.09; return [L[0] + r1 * Math.cos(t), L[1] + r1 * Math.sin(t)]; };
    return arc(L, r1, D, b) + head(e1, tangent(e1, 1), e1, 12) + head(e2, tangent(e2, -1), e2, 12); };
  const s = `<rect x="${P(40, 42)[0]}" y="${P(40, 42)[1]}" width="${988 * K}" height="${383 * K}" fill="none" stroke="${INK}" stroke-width="2"/>`
    + poly([P(492, 62), P(658, 307), P(325, 307)]) + ray(W, L, 0.53) + dashed(L, D) + ray(L, UX, 0.55) + ray(L, LX, 0.55)
    + ray(UX, Q, 0.44) + ray(LX, PP, 0.45) + heads(D, 246 * K, P(648, 210)) + heads(D, 298 * K, P(675, 273))
    + text("White light", ...P(174, 330), { s: 24 }) + text("Q", ...P(996, 315), { s: 26 }) + text("P", ...P(915, 408), { s: 26 });
  await save("fnd/physics-the-human-eye-and-the-colourful-world-ws1-q61", 820, 340, s);
}

// ---------------- work and energy ------------------------------------------
const ground = (x0, x1, y) => hatch(x0, y, x1 - x0, 12, 10) + line([x0, y], [x1, y]);
const vdim = (x, y0, y1) => line([x, y0], [x, y1]) + head([x, y0], [x, y1], [x, y0], 12) + head([x, y1], [x, y0], [x, y1], 12);

async function wq24() {
  const A = [470, 60], B = [90, 300], C = [610, 300];
  const stone = (from, to, t, label, lx) => {
    const p = mix(from, to, t), d = ang(from, to);
    let n = [Math.sin(d), -Math.cos(d)];
    if (n[1] > 0) n = [-n[0], -n[1]];
    const c = [p[0] + n[0] * 18, p[1] + n[1] * 18];
    const u = [Math.cos(d), Math.sin(d)];
    const q = (k, m) => [p[0] + u[0] * k - n[0] * m, p[1] + u[1] * k - n[1] * m];
    const q2 = (k, m) => [p[0] + u[0] * k + n[0] * m, p[1] + u[1] * k + n[1] * m];
    return `<clipPath id="s9${label}"><circle cx="${f(c[0])}" cy="${f(c[1])}" r="18"/></clipPath><g clip-path="url(#s9${label})">` + Array.from({ length: 10 }, (_, i) => line([c[0] - 40 + i * 8, c[1] + 20], [c[0] - 5 + i * 8, c[1] - 20], { w: 1.8 })).join("") + "</g>"
      + circ(c, 18) + text(label, c[0] + lx, c[1] - 10, { s: 26, b: 1 });
  };
  const arrow = (from, to, t0, t1, off) => {
    const d = ang(from, to);
    let n = [Math.sin(d), -Math.cos(d)];
    const a = mix(from, to, t0), b = mix(from, to, t1);
    return line([a[0] + n[0] * off, a[1] + n[1] * off], [b[0] + n[0] * off, b[1] + n[1] * off], { arrow: true });
  };
  const s = ground(20, 780, 300) + line(B, A) + line(A, C) + line(A, [470, 300], { dash: "3 9", w: 3 })
    + stone(A, B, 0.34, "I", 30) + stone(A, C, 0.3, "II", 40)
    + arrow(A, B, 0.38, 0.56, -22) + arrow(A, C, 0.36, 0.66, 24)
    + line([680, 58], [770, 58]) + line([725, 150], [725, 62], { arrow: true }) + line([725, 200], [725, 296], { arrow: true }) + text("h", 725, 184, { i: 1, s: 28 })
    + text("A", 470, 42, { i: 1, b: 1, s: 28 }) + text("B", 72, 286, { i: 1, b: 1, s: 28 }) + text("C", 640, 286, { i: 1, b: 1, s: 28 });
  await save("fnd/physics-work-and-energy-ws1-q24", 800, 325, s);
}

async function wq38() {
  const g = 230, P = [80, g - 180], Q = [390, g - 60];
  const s = line([40, g], [430, g]) + line(P, [P[0], g]) + line(Q, [Q[0], g])
    + path(`M${P}C120 100 190 210 280 210C320 210 362 190 ${Q}`)
    + head([160, 152], [130, 122], [160, 152], 18) + dot(P, 5) + dot(Q, 5)
    + text("P", P[0], P[1] - 14, { i: 1 }) + text("Q", Q[0], Q[1] - 14, { i: 1 })
    + text("60 m", P[0] - 14, 140, { r: -90 }) + text("20 m", Q[0] + 44, 208) + text("Ground", 235, g + 34);
  await save("fnd/physics-work-and-energy-ws1-q38", 480, 280, s);
}

async function track(name) {
  const g = 240, y = (h) => g - h * 7.4, X = 100, Y = 245, Z = 380, M = 590, N = 705;
  const s = line([78, g], [780, g])
    + path(`M${X} ${y(25)}C125 ${y(18)} 165 ${y(15)} ${Y} ${y(15)}L265 ${y(15)}C305 ${y(15)} 325 ${y(0)} ${Z} ${y(0)}C450 ${y(0)} 540 ${y(20)} ${M} ${y(20)}C625 ${y(20)} 650 ${y(10)} ${N} ${y(10)}`, { w: 3 })
    + vdim(X, y(25), g) + vdim(Y, y(15), g) + vdim(M, y(20), g) + vdim(N + 40, y(10), g) + line([N + 28, y(10)], [N + 52, y(10)])
    + [[X, y(25)], [M, y(20)], [N, y(10)], [Z, g]].map((p) => dot(p, 4.5)).join("")
    + text("X", X - 26, y(25) + 4, { i: 1 }) + text("Y", Y, y(15) - 16, { i: 1 }) + text("Z", Z, g + 32, { i: 1 }) + text("M", M, y(20) - 16, { i: 1 }) + text("N", N + 16, y(10) - 6, { i: 1 })
    + text("25 m", X - 40, 152, { s: 22 }) + text("15 m", Y - 40, 188, { s: 22 }) + text("20 m", M + 38, 188, { s: 22 }) + text("10 m", N + 76, 212, { s: 22 });
  await save(name, 830, 290, s);
}

async function wq44() {
  const k = 32, A = [120, 350], T = [A[0] + 6 * k, A[1] - 8 * k], B = [T[0] + 10 * k, T[1]], F = [T[0], A[1]];
  const u = [0.6, -0.8], n = [-0.8, -0.6], q = (a, b) => [A[0] + u[0] * a + n[0] * b, A[1] + u[1] * a + n[1] * b];
  const s = line(A, T) + line(T, B) + line(A, F, { dash: "8 7", w: 2 }) + line(T, F, { dash: "8 7", w: 2 })
    + poly([q(12, 0), q(40, 0), q(40, 28), q(12, 28)]) + dot(A, 9) + dot(B, 9)
    + text("A", A[0] - 4, A[1] + 38, { i: 1 }) + text("B", B[0], B[1] - 18, { i: 1 })
    + text("6 m", (A[0] + F[0]) / 2, A[1] + 34) + text("8 m", T[0] + 38, 230) + text("10 m", 150, 214) + text("10 m", (T[0] + B[0]) / 2, T[1] + 32);
  await save("fnd/physics-work-and-energy-ws1-q44", 680, 410, s);
}

async function wq49() {
  const o = [70, 220], A = [185, 90], B = [315, 90], C = [445, 220], D = [495, 270];
  const s = line([o[0], 300], [o[0], 20]) + line(o, [500, 220]) + curve([o, A, B, C, D])
    + line([40, 165], [40, 95], { arrow: true, w: 3 }) + text("v", 40, 78, { i: 1 })
    + line([200, 258], [250, 258], { arrow: true, w: 3 }) + text("t", 272, 266, { i: 1 })
    + text("O", 45, 229, { i: 1 }) + text("A", A[0], A[1] - 14, { i: 1 }) + text("B", B[0] + 8, B[1] - 14, { i: 1 }) + text("C", C[0] + 10, C[1] - 12, { i: 1 }) + text("D", D[0] + 16, D[1] + 16, { i: 1 });
  await save("fnd/physics-work-and-energy-ws1-q49", 540, 320, s);
}

async function wq7() {
  const top = 90, g = 220;
  const s = line([20, top], [300, top]) + path(`M300 ${top}C355 165 445 ${g} 590 ${g}`, { w: 3 }) + line([20, g], [700, g])
    + vdim(42, top, g) + text("3 m", 90, 164, { s: 26 })
    + text("P", 306, top - 16, { i: 1, s: 26 }) + text("Q", 590, g - 18, { i: 1, s: 26 })
    // cyclist, facing right
    + circ([92, 72], 17, { w: 3.5 }) + circ([150, 72], 17, { w: 3.5 })
    + curve([[92, 72], [112, 52], [136, 52], [150, 72]], { w: 3.5 }) + curve([[92, 72], [120, 72], [112, 52]], { w: 3 }) + line([120, 72], [136, 52], { w: 3 })
    + curve([[110, 46], [128, 58], [120, 72]], { w: 6 }) + line([110, 46], [128, 24], { w: 9 }) + curve([[126, 28], [138, 40], [142, 50]], { w: 4.5 })
    + circ([134, 14], 9, { fill: INK, w: 0 });
  await save("fnd/physics-work-and-energy-ws1-q7", 720, 245, s);
}

async function wq19() {
  const K = 0.75, P = (x, y) => [x * K, y * K - 30];
  const ln = (pts) => curve(pts.map((p) => P(...p)), { w: 2 });
  const h = (a, b) => dashed(P(...a), P(...b), "10 7");
  const sand = (x0, x1, y0, y1, seed) => {
    let s = "";
    for (let row = 0, y = y0; y <= y1; row++, y += 11) for (let x = x0 + (row % 2) * 7; x <= x1; x += 14) {
      const edge = Math.min(x - x0, x1 - x) < 30 ? (1 - Math.min(x - x0, x1 - x) / 30) * 14 : 0;
      if (y < y0 + edge) continue;
      s += circ(P(x + ((row * 7 + x) % 5) - 2, y), 4.6, { fill: "#d6b98c", w: 1.5 });
    }
    return s;
  };
  let s = sand(138, 572, 494, 560, 1) + sand(672, 866, 488, 556, 2);
  // (i): flat block on the sand, upright block standing on it
  s += poly([P(183, 437), P(510, 433), P(510, 525), P(188, 530)], { fill: "white" }) + poly([P(183, 437), P(240, 369), P(567, 364), P(510, 433)], { fill: "white" })
    + poly([P(510, 433), P(567, 364), P(567, 458), P(510, 525)], { fill: "white" })
    + h([240, 369], [243, 468]) + h([243, 468], [567, 459]) + h([243, 468], [188, 530]);
  s += poly([P(300, 90), P(337, 136), P(340, 421), P(303, 372)], { fill: "white" }) + poly([P(337, 136), P(443, 133), P(444, 419), P(340, 421)], { fill: "white" })
    + poly([P(300, 90), P(405, 86), P(443, 133), P(337, 136)], { fill: "white" })
    + h([405, 86], [408, 370]) + h([303, 372], [408, 370]) + h([408, 370], [444, 419]);
  // (ii): upright block on the sand, flat block across its top
  s += poly([P(701, 234), P(812, 232), P(816, 522), P(709, 524)], { fill: "white" }) + ln([[816, 522], [851, 470]])
    + h([741, 180], [745, 472]) + h([846, 175], [851, 470]) + h([745, 472], [851, 470]) + h([745, 472], [709, 524]);
  s += poly([P(598, 145), P(912, 141), P(912, 229), P(600, 235)], { fill: "white" }) + poly([P(598, 145), P(654, 79), P(966, 74), P(912, 141)], { fill: "white" })
    + poly([P(912, 141), P(966, 74), P(968, 163), P(912, 229)], { fill: "white" })
    + h([654, 79], [654, 174]) + h([654, 174], [968, 165]) + h([654, 174], [600, 235]) + ln([[701, 234], [741, 176]]) + ln([[812, 232], [846, 175]]);
  s += lines(["Loose", "sand"], ...P(102, 590), { s: 22 }) + line(P(108, 566), P(140, 543), { arrow: true, w: 2 })
    + lines(["Loose", "sand"], ...P(954, 482), { s: 22 }) + line(P(898, 494), P(866, 520), { arrow: true, w: 2 })
    + text(`Activity(<tspan font-style="italic">i</tspan>)`, ...P(362, 615), { s: 22 }) + text(`Activity(<tspan font-style="italic">ii</tspan>)`, ...P(780, 606), { s: 22 });
  await save("fnd/physics-work-and-energy-ws2-q19", 780, 470, s);
}

const only = process.argv[2];
const all = { q62b, q62c, q62d, q8all, q10, q17, q19, q20, q21, q22a: () => q22("a"), q22b: () => q22("b"), q22c: () => q22("c"), q22d: () => q22("d"), q23, q24, q25, q26, q8sonar, q9, q11, hq24, hq29, hq45, hq5, hq54, hq56, hq58, hq61, wq24, wq38, wq4: () => track("fnd/physics-work-and-energy-ws1-q4"), wq10: () => track("fnd/physics-work-and-energy-ws2-q10"), wq44, wq49, wq7, wq19 };
for (const [k, fn] of Object.entries(all)) if (!only || only === k) await fn();
