/**
 * Foundation redraws, slice 4 (acids, atoms and molecules, carbon compounds, reactions).
 *   node scripts/figures-fix/drawn/fnd/slice-4.mjs
 */
import { BLUE, INK, PALE, SKY, circ, f, line, lines, path, poly, save, text } from "../svg-kit.mjs";

const P = "fnd/";
const out = (n, w, h, body, s) => save(P + n, w, h, body, s);
const dot = (x, y, r = 5) => circ([x, y], r, { fill: INK, w: 0 });
/** Chemical formula: digits become subscripts. */
const chem = (s) => {
  let r = "", low = false;
  for (const part of s.split(/(\d+)/)) {
    if (!part) continue;
    if (/^\d+$/.test(part) && r) { r += `<tspan dy="6" font-size="70%">${part}</tspan>`; low = true; }
    else { r += low ? `<tspan dy="-6">${part}</tspan>` : part; low = false; }
  }
  return r;
};
const arrow = (a, b, o = {}) => line(a, b, { arrow: true, w: 2, ...o });
const roman = (s, x, y, o = {}) => text(s, x, y, { s: 22, b: 1, ...o });

// ---- pH graphs (WS3 Q3) ---------------------------------------------------
const Y = (p) => 390 - (p * 120) / 7;
const phGraph = (curve) => line([90, 390], [90, 70], { w: 3.5, arrow: true }) + line([90, 390], [490, 390], { w: 3.5, arrow: true })
  + [7, 14].map((p) => line([80, Y(p)], [102, Y(p)], { w: 3 }) + text(String(p), 72, Y(p) + 10, { a: "end", s: 30, b: 1 })).join("")
  + text("0", 72, 400, { a: "end", s: 30, b: 1 }) + text("pH", 90, 45, { s: 32, b: 1 })
  + lines(["Mass of " + chem("Na2O"), "added"], 290, 435, { s: 30, b: 1 })
  + path(curve, { w: 3.2 });
const ph = {
  a: `M92 ${Y(1.8)} C118 ${Y(7.5)} 150 ${Y(11)} 205 ${Y(12.6)} C238 ${Y(13.3)} 265 ${Y(13.3)} 310 ${Y(13.3)} L465 ${Y(13.3)}`,
  b: `M92 ${Y(13.2)} C130 ${Y(8.5)} 165 ${Y(5.2)} 240 ${Y(4)} C280 ${Y(3.4)} 320 ${Y(3.2)} 370 ${Y(3.2)} L500 ${Y(3.3)}`,
  c: `M92 ${Y(1)} L190 ${Y(7)} L465 ${Y(7)}`,
  d: `M108 ${Y(15.2)} C130 ${Y(10.6)} 175 ${Y(7.4)} 250 ${Y(7.1)} L480 ${Y(7.1)}`,
};
const q3 = async () => { for (const k of "abcd") await out(`chemistry-acids-bases-and-salts-ws3-q3-${k}`, 520, 490, phGraph(ph[k]), 1); };

// ---- four test tubes with acid poured in (WS3 Q30, Q31) --------------------
const pebbles = (x0, x1, y0, y1, fill = "#4b5563", r = 5) => {
  let s = "", row = 0;
  for (let y = y0; y <= y1; y += r * 1.8, row++) for (let x = x0 + (row % 2) * r; x <= x1; x += r * 2.1) s += circ([x, y], r * 0.85, { fill, w: 1 });
  return s;
};
const pourUnit = (x, y, label, solid) => {
  // upright tube: left x, rim y
  const w = 70, h = 128, r = w / 2;
  const body = `M${x} ${y}V${y + h - r}A${r} ${r} 0 0 0 ${x + w} ${y + h - r}V${y}`;
  const clip = `c${x}_${y}`;
  const upright = `<clipPath id="${clip}"><path d="${body}Z"/></clipPath><g clip-path="url(#${clip})"><rect x="${x}" y="${y + h - 38}" width="${w}" height="38" fill="${PALE}"/>${pebbles(x + 5, x + w - 3, y + h - 30, y + h, "#6b7280", 5.5)}</g>`
    + path(body) + `<ellipse cx="${x + r}" cy="${y}" rx="${r}" ry="6" fill="none" stroke="${INK}" stroke-width="2.2"/>`;
  // tilted tube: mouth rests on the right of the rim, closed end up and right
  const m = [x + w - 16, y - 28];
  const L = 140, R = 30;
  const tilt = `<g transform="translate(${m[0]} ${m[1]}) rotate(-23)"><path d="M0 ${-R}H${L}A${R} ${R} 0 0 1 ${L} ${R}H0" fill="white" stroke="${INK}" stroke-width="2.5"/><ellipse cx="0" cy="0" rx="7" ry="${R}" fill="white" stroke="${INK}" stroke-width="2.2"/></g>`;
  return upright + tilt
    + arrow([x + 162, y - 12], [x + 162, y - 84])
    + text(chem("CH3COOH"), x + 160, y + 12, { s: 20 })
    + line([x + w - 20, y + h - 18], [x + w + 30, y + h - 18], { w: 1.8 }) + text(chem(solid), x + w + 36, y + h - 11, { s: 21, a: "start" });
};
const four = (solids) => ["I", "II", "III", "IV"].map((n, i) => {
  const x = 40 + (i % 2) * 320, y = 132 + Math.floor(i / 2) * 280;
  return pourUnit(x, y, n, solids[i]) + roman(`(${n})`, x + 35, y + 158);
}).join("");
const q30 = () => out("chemistry-acids-bases-and-salts-ws3-q30", 650, 612, four(["K2CO3", "NaHCO3", "KOH", "KCl"]), 1.2);
const q31 = () => out("chemistry-acids-bases-and-salts-ws3-q31", 650, 612, four(["NaCl", "Na metal", "NaOH", "NaHCO3"]), 1.2);

// ---- tick / cross tables (WS3 Q32) ------------------------------------------
const tick = (x, y) => path(`M${x - 10} ${y}L${x - 3} ${y + 8}L${x + 12} ${y - 10}`, { w: 4 });
const cross = (x, y) => path(`M${x - 8} ${y - 8}L${x + 8} ${y + 8}M${x + 8} ${y - 8}L${x - 8} ${y + 8}`, { w: 4 });
const table = (y, name, v) => text("Zn", 180, y + 20, { s: 21 }) + text(chem("Na2CO3"), 290, y + 20, { s: 21 })
  + `<rect x="125" y="${y + 32}" width="220" height="96" fill="none" stroke="${BLUE}" stroke-width="2.5"/>` + line([235, y + 32], [235, y + 128], { c: BLUE }) + line([125, y + 80], [345, y + 80], { c: BLUE })
  + text("HCl", 112, y + 63, { a: "end", s: 21 }) + text("NaOH", 112, y + 111, { a: "end", s: 21 })
  + v.map((t, i) => (t ? tick : cross)(180 + (i % 2) * 110, y + 56 + Math.floor(i / 2) * 48)).join("")
  + text(name, 235, y + 154, { s: 22, b: 1 });
const q32 = () => out("chemistry-acids-bases-and-salts-ws3-q32", 400, 700,
  table(5, "A", [1, 1, 1, 0]) + table(178, "B", [1, 0, 1, 1]) + table(351, "C", [0, 0, 1, 1]) + table(524, "D", [1, 1, 0, 0]), 1.2);

// ---- hydrogen set-ups (WS3 Q33) ---------------------------------------------
const flame = (x, y) => path(`M${x} ${y}C${x - 20} ${y - 4} ${x - 20} ${y - 28} ${x - 8} ${y - 44}C${x - 6} ${y - 36} ${x - 4} ${y - 40} ${x - 4} ${y - 58}C${x + 8} ${y - 44} ${x + 20} ${y - 22} ${x + 12} ${y - 8}C${x + 10} ${y - 3} ${x + 6} ${y} ${x} ${y}Z`, { fill: SKY, c: BLUE, w: 2 });
const setup = (x, n, o) => {
  const w = 62, top = 130, bot = 450, r = w / 2, l = x - r, body = `M${l} ${top}V${bot - r}A${r} ${r} 0 0 0 ${l + w} ${bot - r}V${top}`;
  let s = `<clipPath id="s${x}"><path d="${body}Z"/></clipPath><g clip-path="url(#s${x})">`;
  if (o.liquid) s += `<rect x="${l}" y="340" width="${w}" height="120" fill="${SKY}"/>`;
  s += pebbles(l + 6, x + r - 4, 402, 448, "#9ca3af", 5.5);
  if (o.pellets) s += pebbles(l + 6, x + r - 4, 374, 394, "#374151", 6);
  s += `</g>` + path(body);
  s += `<rect x="${l}" y="${top}" width="${w}" height="56" fill="#4b5563" stroke="${INK}" stroke-width="2.5"/>`;
  if (o.tube) s += [x - 5, x + 5].map((tx) => line([tx, top - 46], [tx, top], { w: 1.8 }) + line([tx, top], [tx, top + 56], { c: "white", w: 2 }) + line([tx, top + 56], [tx, o.tube], { w: 1.8 })).join("");
  const fy = o.tube ? top - 50 : top - 4;
  s += flame(x, fy) + line([x + 8, fy - 8], [x + 62, fy - 56], { w: 4 });
  if (o.liquid) s += arrow([x + 50, 368], [x + 12, 368]) + lines(["dilute", "NaOH"], x + 55, 364, { a: "start", s: 19 });
  if (o.pellets) s += arrow([x + 50, 362], [x + 14, 382]) + lines(["NaOH", "pellets"], x + 55, 358, { a: "start", s: 19 });
  s += arrow([x + 50, 425], [x + 10, 425]) + text("Zinc", x + 55, 431, { a: "start", s: 19 });
  return s + roman(`(${n})`, x, 485);
};
const q33 = () => out("chemistry-acids-bases-and-salts-ws3-q33", 740, 505,
  setup(70, "I", { liquid: 1, tube: 432 }) + setup(250, "II", { liquid: 1, tube: 260 }) + setup(430, "III", { pellets: 1, tube: 260 }) + setup(610, "IV", { liquid: 1 }), 1.2);

// ---- zinc and dropper (WS3 Q35) ----------------------------------------------
const q35 = async () => {
  const x = 100, w = 84, top = 180, bot = 390;
  const body = `M${x} ${top}V${bot - 14}Q${x} ${bot} ${x + w / 2} ${bot}Q${x + w} ${bot} ${x + w} ${bot - 14}V${top}`;
  const ell = (cy, o = "none") => `<ellipse cx="${x + w / 2}" cy="${cy}" rx="${w / 2}" ry="9" fill="${o}" stroke="${INK}" stroke-width="2.2"/>`;
  let s = `<clipPath id="z"><path d="${body}Z"/></clipPath><g clip-path="url(#z)"><rect x="${x}" y="305" width="${w}" height="90" fill="${PALE}"/>${pebbles(x + 8, x + w - 5, 320, 386, "#6b7280", 7)}</g>` + path(body) + ell(top) + ell(305);
  // dropper: nozzle above the mouth, bulb up and right
  s += `<g transform="translate(140 166) rotate(-40)"><path d="M0 -3L26 -8H170V8H26L0 3Z" fill="white" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="192" cy="0" rx="30" ry="22" fill="#3b82f6" stroke="${INK}" stroke-width="2.5"/></g>`;
  s += [188, 214, 238, 262, 286].map((y) => path(`M140 ${y - 9}C146 ${y} 146 ${y + 6} 140 ${y + 6}C134 ${y + 6} 134 ${y} 140 ${y - 9}Z`, { fill: BLUE, w: 1 })).join("");
  s += arrow([290, 97], [218, 97]) + text("dilute HCl", 298, 104, { a: "start", s: 22 });
  s += line([150, 372], [290, 372], { w: 2 }) + text("Zinc granules", 298, 379, { a: "start", s: 22 });
  await out("chemistry-acids-bases-and-salts-ws3-q35", 460, 410, s, 1.2);
};

// ---- layered test tubes (WS3 Q36) ---------------------------------------------
const layered = (x, y, n, parts) => {
  // parts: [kind, top, bottom] in tube coords
  const w = 76, h = 210, r = w / 2, body = `M${x} ${y}V${y + h - r}A${r} ${r} 0 0 0 ${x + w} ${y + h - r}V${y}`;
  let s = `<clipPath id="l${x}_${y}"><path d="${body}Z"/></clipPath><g clip-path="url(#l${x}_${y})">`;
  for (const [k, a, b] of parts) {
    s += `<rect x="${x}" y="${y + a}" width="${w}" height="${b - a}" fill="${k === "acid" ? "#9ca3af" : k === "water" ? PALE : "#dbeafe"}"/>`;
    if (k !== "acid") for (let yy = y + a + 10, i = 0; yy < y + b - 3; yy += 11, i++) for (let xx = x + 5 + (i % 2) * 9; xx < x + w - 8; xx += 20) s += line([xx, yy], [xx + 10, yy], { w: 2 });
    s += line([x, y + a], [x + w, y + a], { w: 2 });
  }
  s += `</g>` + path(body) + `<ellipse cx="${x + r}" cy="${y}" rx="${r}" ry="7" fill="none" stroke="${INK}" stroke-width="2.2"/>`;
  for (const [, a, b, label] of parts) {
    const ly = y + (a + b) / 2 - (b >= h ? 8 : 0);
    s += arrow([x + w + 45, ly], [x + w - 12, ly]) + lines(label, x + w + 50, ly + 7, { a: "start", s: 21 });
  }
  return s + roman(`(${n})`, x + r, y + h + 32);
};
const q36 = () => out("chemistry-acids-bases-and-salts-ws3-q36", 600, 560,
  layered(40, 20, "I", [["acid", 65, 122, ["Acid"]], ["water", 122, 210, ["Water"]]])
  + layered(330, 20, "II", [["water", 45, 100, ["Water"]], ["acid", 100, 160, ["Acid"]], ["water", 160, 210, ["Water"]]])
  + layered(40, 295, "III", [["acid", 60, 102, ["Acid"]], ["water", 102, 155, ["Water"]], ["acid", 155, 210, ["Acid"]]])
  + layered(330, 295, "IV", [["clear", 45, 210, ["Clear", "solution"]]]), 1.2);

// ---- pH scale (WS3 Q37) ---------------------------------------------------------
const q37 = async () => {
  const L = 30, R = 830, T = 100, B = 210, M = (L + R) / 2;
  const grad = `<linearGradient id="g" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#3b82f6"/><stop offset="0.35" stop-color="#60a5fa"/><stop offset="1" stop-color="#dbeafe"/></linearGradient>`;
  const curve = `C${L + 220} ${T + 55} ${L + 450} ${T + 28} ${R} ${T + 15}`;
  let s = grad + `<path d="M${L} ${B}${curve}V${T}H${L}Z" fill="url(#g)"/>` + path(`M${L} ${B}${curve}`, { w: 2 })
    + path(`M${L + 65} ${B}C${L + 260} ${T + 68} ${L + 480} ${T + 42} ${R} ${T + 28}`, { w: 2 }).replace("fill=", 'stroke-dasharray="4 7" fill=')
    + `<rect x="${L}" y="${T}" width="${R - L}" height="${B - T}" fill="none" stroke="${INK}" stroke-width="2.5"/>` + line([M, T], [M, B], { w: 4 });
  s += text("Neutral", M, 32, { s: 20 }) + text("7", M, 62, { s: 20 }) + text("0", L + 8, 90, { s: 20 }) + text("14", R - 10, 90, { s: 20 });
  s += text("Acidic nature increasing", 225, 62, { s: 19 }) + arrow([350, 80], [90, 80], { w: 2.5 });
  s += text("Basic nature increasing", 640, 62, { s: 19 }) + arrow([515, 80], [775, 80], { w: 2.5 });
  const H = `H<tspan dy="-8" font-size="70%">+</tspan><tspan dy="8" dx="6">`;
  s += text(`${H}</tspan>`, 225, 140, { s: 21 }) + text(`OH<tspan dy="-8" font-size="70%">−</tspan>`, 650, 185, { s: 21 });
  s += text(`Increase in ${H}&#160;ion concentration</tspan>`, 205, 246, { s: 18 }) + arrow([415, 241], [365, 241], { w: 2.5 });
  s += arrow([445, 241], [495, 241], { w: 2.5 }) + text(`Decrease in ${H}&#160;ion concentration</tspan>`, 665, 246, { s: 18 });
  await out("chemistry-acids-bases-and-salts-ws3-q37", 860, 270, s, 1.4);
};

// ---- structural formula helpers -------------------------------------------
const FS = 24;
const at = (x, y, s = "C", o = {}) => text(s, x, y + (o.s ?? FS) * 0.36, { s: o.s ?? FS, ...o });
/** Bond between two atom centres, n lines, trimmed by g1/g2 at the ends. */
const bd = (a, b, n = 1, g1 = 15, g2 = g1) => {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d;
  return Array.from({ length: n }, (_, i) => {
    const k = (i - (n - 1) / 2) * 7;
    return line([a[0] + ux * g1 - uy * k, a[1] + uy * g1 + ux * k], [b[0] - ux * g2 - uy * k, b[1] - uy * g2 + ux * k], { w: 2.2 });
  }).join("");
};
/** atoms: {key: [x, y, label]}; bonds: "a-b", "a=b", "a#b". */
const mol = (atoms, bonds, g = 14) => Object.values(atoms).map(([x, y, l]) => at(x, y, l ?? (""))).join("")
  + bonds.split(" ").map((t) => { const [, a, k, b] = t.match(/^(\w+)([-=#])(\w+)$/); return bd(atoms[a], atoms[b], k === "-" ? 1 : k === "=" ? 2 : 3, g); }).join("");
/** A six-ring. Order: tl, tr, r, br, bl, l (flat top) with the H atoms as given offsets. */
const ring = (v, orders, hs) => v.map(([x, y]) => at(x, y)).join("")
  + v.map((p, i) => (orders[i] ? bd(p, v[(i + 1) % 6], orders[i], 14) : "")).join("")
  + hs.map(([i, dx, dy]) => at(v[i][0] + dx, v[i][1] + dy, "H") + bd(v[i], [v[i][0] + dx, v[i][1] + dy], 1, 13)).join("");
const flatHex = (cx, cy, r = 70) => [[-0.5, -0.87], [0.5, -0.87], [1, 0], [0.5, 0.87], [-0.5, 0.87], [-1, 0]].map(([a, b]) => [cx + a * r, cy + b * r]);
const pointHex = (cx, cy, r = 70) => [[0, -1], [0.87, -0.5], [0.87, 0.5], [0, 1], [-0.87, 0.5], [-0.87, -0.5]].map(([a, b]) => [cx + a * r, cy + b * r]);

// ---- Bohr atom (WS1 Q25) ----------------------------------------------------
const q25 = async () => {
  const c = [180, 180], P_ = (deg, r) => [c[0] + r * Math.cos((deg * Math.PI) / 180), c[1] - r * Math.sin((deg * Math.PI) / 180)];
  let s = circ(c, 150, { c: BLUE, w: 2 }) + circ(c, 96, { c: BLUE, w: 2 });
  const e = (p, empty) => circ(p, 10, empty ? { fill: "white", c: BLUE, w: 2 } : { fill: BLUE, w: 0 }).replace("/>", empty ? ' stroke-dasharray="4 4"/>' : "/>");
  s += [80, 100].map((d) => e(P_(d, 96))).join("") + [83, 97, 172, -8, 8, -82].map((d) => e(P_(d, 150))).join("") + e(P_(188, 150), 1) + e(P_(-98, 150), 1);
  // nucleus: 16 balls in two tones
  [[-18, -30, 0], [4, -34, 1], [24, -22, 0], [-32, -12, 1], [36, -2, 1], [-34, 10, 0], [30, 18, 0], [-20, 28, 1], [8, 34, 0], [20, 26, 1], [-14, -12, 0], [10, -14, 1], [-16, 10, 1], [10, 8, 0], [-2, -2, 1], [-4, 22, 0]]
    .forEach(([x, y, k]) => { s += circ([c[0] + x, c[1] + y], 14, { fill: k ? "#6b7280" : "#f9a8d4", w: 1.5 }); });
  await out("chemistry-atoms-and-molecules-ws1-q25", 360, 360, s, 1.2);
};
const YEL = "#fef9c3", GRN = "#dcfce7";
const oval = (x, y, rx, ry, fill) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" fill-opacity="0.7" stroke="#6b7280" stroke-width="2.5"/>`;
const xxBox = (x, y) => `<rect x="${x - 30}" y="${y - 18}" width="60" height="36" fill="${GRN}" stroke="${INK}" stroke-width="2"/>` + text("××", x, y + 9, { s: 30 });
const q26 = () => out("chemistry-atoms-and-molecules-ws1-q26", 420, 200, oval(160, 100, 95, 88, YEL) + oval(260, 100, 95, 88, YEL) + xxBox(210, 104), 1.4);
const q28 = () => out("chemistry-atoms-and-molecules-ws1-q28", 600, 200, oval(250, 100, 95, 78, YEL) + oval(348, 100, 97, 86, YEL) + xxBox(302, 108)
  + text("Partial +", 152, 52, { a: "end", s: 28, b: 1 }) + text("Partial -", 450, 52, { a: "start", s: 28, b: 1 }), 1.2);
const q29 = () => out("chemistry-atoms-and-molecules-ws1-q29", 420, 230, oval(95, 125, 75, 62, "#bae6fd") + oval(272, 118, 105, 103, YEL) + xxBox(272, 122)
  + text("+", 55, 52, { s: 40, b: 1 }) + text("-", 385, 60, { s: 44, b: 1 }), 1.4);

// ---- conservation of mass flasks (WS1 Q27) ------------------------------------
const flask = (x, name, cork, inner) => {
  // neck x±30, neck top 20, shoulder 80, base y 180
  const body = `M${x - 28} 30V85L${x - 95} 165Q${x} 192 ${x + 95} 165L${x + 28} 85V30`;
  let s = `<clipPath id="f${x}"><path d="${body}Z"/></clipPath><g clip-path="url(#f${x})"><rect x="${x - 100}" y="145" width="200" height="50" fill="${PALE}"/>`;
  for (let y = 150, i = 0; y < 182; y += 9, i++) for (let xx = x - 95 + (i % 2) * 11; xx < x + 95; xx += 24) s += line([xx, y], [xx + 12, y], { w: 1.6 });
  s += `</g>` + path(body) + line([x - 88, 145], [x + 88, 145], { w: 1.5, dash: "10 5" });
  if (cork) {
    s += `<rect x="${x - 28}" y="30" width="56" height="50" fill="white" stroke="${INK}" stroke-width="2.5"/>`;
    for (let k = -40; k < 56; k += 12) s += line([x - 28 + Math.max(0, k), 30 + Math.max(0, -k)], [x - 28 + Math.min(56, k + 50), 30 + Math.min(50, 56 - k)], { w: 1.2 });
  }
  return s + inner(x) + text(name, x, 215, { s: 22, b: 1 });
};
const thread = (d) => path(d, { w: 2 });
const fill = (pts) => poly(pts, { fill: "white", w: 2.2 });
const hatch = (x, y, n) => Array.from({ length: n }, (_, i) => line([x - 7, y + i * 7 + 5], [x + 7, y + i * 7 - 1], { w: 1.4 })).join("");
const q27 = () => out("chemistry-atoms-and-molecules-ws1-q27", 860, 230,
  flask(110, "a.", false, (x) => `<g transform="translate(${x - 55} 152) rotate(-25)"><path d="M90 -11H10Q-4 0 10 11H90" fill="white" stroke="${INK}" stroke-width="2.2"/>${[14, 22, 30, 38].map((k) => line([k, 7], [k + 7, -7], { w: 1.4 })).join("")}</g>`
    + thread(`M${x + 38} 14C${x + 34} 6 ${x + 24} 8 ${x + 24} 16V118Q${x + 24} 128 ${x + 14} 127`))
  + flask(320, "b.", false, (x) => path(`M${x - 14} 178V125C${x - 14} 98 ${x + 14} 98 ${x + 14} 125V178`, { fill: "white", w: 2.2 }) + hatch(x, 114, 5)
    + thread(`M${x + 40} 20C${x + 30} 6 ${x} 4 ${x} 18V105`))
  + flask(535, "c.", true, (x) => path(`M${x - 13} 88V134C${x - 13} 152 ${x + 13} 152 ${x + 13} 134V88`, { fill: "white", w: 2.2 }) + line([x - 13, 112], [x + 13, 112], { w: 1.6 }) + hatch(x, 118, 3)
    + thread(`M${x + 13} 88V14`))
  + flask(750, "d.", true, (x) => path(`M${x - 11} 178V112C${x - 11} 88 ${x + 11} 88 ${x + 11} 112V178`, { fill: "white", w: 2.2 }) + hatch(x, 108, 5)
    + thread(`M${x + 38} 16C${x + 34} 10 ${x + 22} 10 ${x + 22} 18V100L${x + 10} 106`)), 1.2);

// ---- mole flowchart (WS1 Q8) -----------------------------------------------------
const box = (x, y, w, h, rows) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="white" stroke="${INK}" stroke-width="2.5"/>` + lines(rows, x + w / 2, y + h / 2 + 8 - (rows.length - 1) * 13, { s: 22 });
const it = (v) => `<tspan font-style="italic">${v}</tspan>`;
const q8 = () => out("chemistry-atoms-and-molecules-ws1-q8", 800, 410,
  box(295, 6, 270, 48, ["Volume of gas at STP"]) + box(345, 148, 170, 86, ["Number of", `moles (${it("n")})`]) + box(20, 148, 210, 86, ["Number of", `molecules (${it("N")})`]) + box(335, 350, 190, 48, ["Mass in grams"])
  + arrow([400, 148], [400, 56]) + arrow([460, 54], [460, 146]) + text("a", 378, 108, { i: 1 }) + text("b", 482, 108, { i: 1 })
  + arrow([232, 172], [343, 172]) + arrow([343, 212], [232, 212]) + text("c", 288, 162, { i: 1 }) + text("d", 288, 236, { i: 1 })
  + arrow([400, 234], [400, 348]) + arrow([460, 350], [460, 236]) + lines(["Multiply by", `molar mass (${it("M")})`], 388, 280, { a: "end", s: 22 }) + lines(["Divide by", "molar", `mass (${it("M")})`], 532, 268, { s: 22 }), 1.2);

// ---- three ring compounds (Carbon WS1 Q1) ------------------------------------------
const q1 = () => {
  const a = flatHex(210, 130), b = flatHex(590, 130), c = flatHex(210, 420);
  const two = [[0, -2, -44], [0, -42, -24], [1, 2, -44], [1, 42, -24], [2, 42, -18], [2, 42, 20], [3, 42, 22], [3, 2, 44], [4, -2, 44], [4, -42, 22], [5, -42, -18], [5, -42, 20]];
  const one = (i) => [[0, -38, -30], [1, 38, -30], [2, 46, 0], [3, 38, 30], [4, -38, 30], [5, -46, 0]][i];
  const cH = [[0, -2, -44], [0, -42, -24], one(1), one(2), [3, 42, 22], [3, 2, 44], one(4), one(5)];
  return out("chemistry-carbon-and-its-compounds-ws1-q1", 760, 540,
    ring(a, [1, 1, 1, 1, 1, 1], two) + ring(b, [1, 2, 1, 2, 1, 2], [0, 1, 2, 3, 4, 5].map(one)) + ring(c, [1, 2, 1, 1, 2, 1], cH)
    + text("(A)", 50, 138) + text("(B)", 425, 138) + text("(C)", 50, 428), 1.1);
};

// ---- hydrocarbons A to D (Carbon WS1 Q15) -------------------------------------------
/** A carbon at (x,y) with H on the named sides. */
const CH = (x, y, sides, r = 38) => at(x, y) + [...sides].map((d) => { const q = { u: [x, y - r], d: [x, y + r], l: [x - r, y], r: [x + r, y] }[d]; return at(q[0], q[1], "H") + bd([x, y], q, 1, 12); }).join("");
const link = (a, b) => bd(a, b, 1, 13);
const chain = (pts) => pts.slice(1).map((p, i) => link(pts[i], p)).join("");
const q15 = () => {
  const A = [70, 120, 170, 220, 270, 320].map((x) => [x, 110]), B = [470, 520, 570, 620, 670].map((x) => [x, 110]);
  let s = text("A", 195, 34, { s: 28 }) + text("B", 570, 34, { s: 28 }) + text("C", 195, 235, { s: 28 }) + text("D", 570, 235, { s: 28 });
  s += A.map(([x, y], i) => CH(x, y, i === 0 ? "udl" : i === 5 ? "udr" : "ud")).join("") + chain(A);
  s += B.map(([x, y], i) => CH(x, y, i === 0 ? "udl" : i === 4 ? "udr" : i === 3 ? "u" : "ud")).join("") + chain(B) + CH(620, 180, "lrd") + link([620, 110], [620, 180]);
  s += CH(195, 360, "") + CH(195, 296, "ulr") + CH(195, 424, "dlr") + CH(131, 360, "udl") + CH(259, 360, "udr") + link([195, 360], [195, 296]) + link([195, 360], [195, 424]) + link([195, 360], [131, 360]) + link([195, 360], [259, 360]);
  s += CH(465, 340, "udl") + CH(525, 340, "u") + CH(610, 340, "u") + CH(680, 340, "udr") + chain([[465, 340], [525, 340], [610, 340], [680, 340]]) + CH(525, 430, "lrd") + link([525, 340], [525, 430]) + CH(610, 405, "lrd") + link([610, 340], [610, 405]);
  return out("chemistry-carbon-and-its-compounds-ws1-q15", 760, 500, s, 1.1);
};

// ---- dot structures ----------------------------------------------------------------
const dots = (x, y, dir, n = 2) => Array.from({ length: n }, (_, i) => { const k = (i - (n - 1) / 2) * 12; return dir === "h" ? dot(x + k, y, 3.2) : dot(x, y + k, 3.2); }).join("");
const q24 = () => {
  const row = (y, name, left, right, lone) => text(name, 40, y + 22, { s: 28 }) + [["H", 110], ["O", 190], ["H", 270]].map(([t, x]) => at(x, y, t, { s: 34, i: 1 })).join("")
    + dots(150, y, "v", left) + dots(230, y, "v", right) + (lone ? dots(190, y - 27, "h") + dots(190, y + 27, "h") : "");
  return out("chemistry-carbon-and-its-compounds-ws1-q24", 400, 420,
    row(60, "a)", 2, 1, 1) + row(160, "b)", 2, 2, 0) + row(260, "c)", 2, 2, 1) + row(360, "d)", 1, 1, 1), 1.2);
};
const nn = (top1, mid, top2) => at(55, 50, "N", { s: 34, i: 1 }) + at(175, 50, "N", { s: 34, i: 1 }) + dots(22, 50, "v") + dots(208, 50, "v")
  + dots(58, 20, "h", top1) + dots(178, 20, "h", top2) + mid;
const q58 = async () => {
  const W = 230, H = 80, n = "chemistry-carbon-and-its-compounds-ws1-q58-";
  await out(n + "a", W, H, nn(1, dots(102, 50, "v") + dots(128, 50, "v"), 1), 1.2);
  await out(n + "b", W, H, nn(2, dots(115, 22, "v", 1) + dots(115, 44, "v", 1) + dots(115, 64, "v", 1), 1), 1.2);
  await out(n + "d", W, H, nn(2, dots(115, 50, "v"), 2), 1.2);
};

// ---- butanoic acid choices (WS1 Q49) --------------------------------------------------
const q49 = () => {
  const row = (y, name, cs, dbl) => {
    // cs: list of carbons; each is "h2" (H up and down), "h3", "o" (=O), "hu"
    const xs = cs.map((_, i) => 130 + i * 62);
    let s = text(name, 30, y + 42, { s: 28 }) + at(68, y, "H") + link([68, y], [130, y]);
    cs.forEach((k, i) => {
      s += at(xs[i], y);
      if (k === "o") s += at(xs[i], y - 44, "O") + bd([xs[i], y], [xs[i], y - 44], 2, 13);
      else s += [...k].map((d) => { const yy = y + (d === "u" ? -42 : 42); return at(xs[i], yy, "H") + bd([xs[i], y], [xs[i], yy], 1, 12); }).join("");
      if (i) s += dbl === i ? bd([xs[i - 1], y], [xs[i], y], 2, 13) : link([xs[i - 1], y], [xs[i], y]);
    });
    const e = xs[xs.length - 1] + 62;
    return s + at(e, y, "OH") + bd([xs[xs.length - 1], y], [e, y], 1, 13, 20);
  };
  return out("chemistry-carbon-and-its-compounds-ws1-q49", 520, 590,
    row(75, "a)", ["ud", "ud", "ud", "o"]) + row(220, "b)", ["ud", "ud", "ud", "ud"]) + row(365, "c)", ["ud", "u", "u", "o"], 2) + row(510, "d)", ["ud", "ud", "ud", "ud", "o"], 0), 1.1);
};

// ---- benzene choices (WS1 Q62) -----------------------------------------------------------
const q62 = async () => {
  const v = pointHex(170, 170, 68), n = "chemistry-carbon-and-its-compounds-ws1-q62-";
  const out1 = [[0, -1], [1, 0], [1, 0], [0, 1], [-1, 0], [-1, 0]].map(([a, b]) => [a * 58, b * 58]);
  const single = (i) => [i, ...out1[i]];
  const two = (i) => ({ 0: [[0, -44, -34], [0, 44, -34]], 1: [[1, 44, -32], [1, 52, 6]], 2: [[2, 52, -6], [2, 44, 32]], 3: [[3, -44, 34], [3, 44, 34]], 4: [[4, -44, 32], [4, -52, -6]], 5: [[5, -52, 6], [5, -44, -32]] })[i];
  await out(n + "a", 340, 340, ring(v, [2, 1, 2, 1, 2, 1], [0, 1, 2, 3, 4, 5].map(single)), 1.1);
  await out(n + "b", 340, 340, ring(v, [1, 1, 1, 2, 1, 2], [single(0), ...two(1), ...two(2), single(3), single(4), single(5)]), 1.1);
  await out(n + "c", 340, 340, ring(v, [1, 1, 1, 1, 1, 1], [0, 1, 2, 3, 4, 5].flatMap(two)), 1.1);
  // d: top carbon carries no H, lower left carries two
  await out(n + "d", 340, 340, ring(v, [2, 1, 2, 1, 1, 2], [single(1), single(2), single(3), [4, -52, -14], [4, -52, 22], single(5)]), 1.1);
};

// ---- cyclohexane choices (WS1 Q70) -------------------------------------------------------------
const q70 = () => {
  const one = [[0, -40, -30], [1, 40, -30], [2, 52, 0], [3, 40, 30], [4, -40, 30], [5, -52, 0]];
  const all = [[0, -12, -46], [0, -50, -8], [1, 34, -36], [1, 50, 12], [2, 44, -24], [2, 44, 24], [3, 50, -10], [3, 34, 36], [4, -50, 12], [4, -12, 46], [5, -46, -22], [5, -46, 22]];
  const name = (s, y) => text(s, 40, y + 75, { s: 28 });
  return out("chemistry-carbon-and-its-compounds-ws1-q70", 420, 1110,
    ring(flatHex(220, 125), [1, 2, 1, 2, 1, 2], one) + name("a)", 125)
    + ring(flatHex(220, 400), [1, 1, 1, 1, 1, 1], all) + name("b)", 400)
    + ring(flatHex(220, 690), [1, 2, 2, 1, 2, 2], [one[0], one[1], one[2], [3, 0, 48], [4, 0, 48], one[5]]) + name("c)", 690)
    + ring(flatHex(220, 970), [3, 1, 1, 3, 1, 1], [[2, 44, -24], [2, 44, 24], [5, -44, -24], [5, -44, 24]]) + name("d)", 970), 1);
};

// ---- straight chain question (WS2 Q1) ----------------------------------------------------------
const q201 = () => {
  const t = (s, x, y, o = {}) => text(chem(s), x, y + 8, { s: 24, ...o });
  const h = (a, b, y) => line([a, y], [b, y], { w: 2.2 });
  let s = text("a)", 30, 78, { s: 26 });
  // a: last carbon carries a CH3 below
  s += t("H3C", 110, 40) + t("CH2", 210, 40) + t("CH2", 310, 40) + t("CH2", 410, 40) + t("CH2", 510, 40) + [[140, 180], [242, 278], [342, 378], [442, 478]].map(([a, b]) => h(a, b, 40)).join("") + line([503, 55], [503, 80], { w: 2.2 }) + t("CH3", 505, 98);
  // b: two methyls on one CH
  s += text("b)", 30, 195, { s: 26 }) + t("CH3", 110, 140) + t("H3C", 110, 200) + line([140, 145], [176, 165], { w: 2.2 }) + line([140, 195], [176, 175], { w: 2.2 }) + t("CH", 198, 170) + t("CH2", 288, 170) + t("CH2", 378, 170) + t("CH3", 468, 170) + [[218, 258], [318, 348], [408, 438]].map(([a, b]) => h(a, b, 170)).join("");
  // c
  s += text("c)", 30, 268, { s: 26 }) + ["H3C", "CH2", "CH2", "CH2", "CH2", "CH3"].map((v, i) => t(v, 110 + i * 100, 260) + (i ? h(110 + i * 100 - 68, 110 + i * 100 - 30, 260) : "")).join("");
  // d: a CH3 above the first carbon and one below the last
  s += text("d)", 30, 405, { s: 26 }) + t("CH3", 125, 325) + line([117, 340], [117, 362], { w: 2.2 }) + t("H2C", 110, 380) + t("H2C", 220, 380) + t("H2C", 330, 380) + t("CH2", 440, 380) + [[142, 188], [252, 298], [362, 408]].map(([a, b]) => h(a, b, 380)).join("") + line([433, 395], [433, 420], { w: 2.2 }) + t("CH3", 438, 440);
  return out("chemistry-carbon-and-its-compounds-ws2-q1", 680, 470, s, 1.2);
};

// ---- butane isomer question (WS2 Q13) -------------------------------------------------------------
const q213 = () => {
  let s = ["(i)", "(ii)", "(iii)", "(iv)"].map((t, i) => text(t, 40, [88, 228, 412, 642][i], { s: 24 })).join("");
  s += [160, 220, 280, 340].map((x, i) => CH(x, 80, i === 0 ? "udl" : i === 3 ? "udr" : "ud", 42)).join("") + chain([160, 220, 280, 340].map((x) => [x, 80]));
  // (ii): branched; the print leaves gaps in the bonds (a typesetting fault)
  s += CH(150, 220, "udl", 42) + CH(240, 220, "u", 42) + CH(330, 220, "udr", 42) + link([150, 220], [240, 220]) + link([240, 220], [330, 220]) + CH(240, 280, "lrd", 36) + link([240, 220], [240, 280]);
  // (iii): three carbons in a row and a fourth joined to the second and third
  s += CH(160, 405, "udl", 42) + CH(230, 405, "u", 42) + CH(300, 405, "ur", 42) + CH(300, 470, "rd", 42) + chain([[160, 405], [230, 405], [300, 405], [300, 470]]) + link([230, 405], [300, 470]);
  // (iv): square of four
  s += CH(170, 605, "ul", 42) + CH(230, 605, "ur", 42) + CH(170, 665, "ld", 42) + CH(230, 665, "rd", 42) + chain([[170, 605], [230, 605], [230, 665], [170, 665], [170, 605]]);
  return out("chemistry-carbon-and-its-compounds-ws2-q13", 420, 725, s, 1.2);
};

// ---- O2 dot and cross (WS2 Q23) ------------------------------------------------------------------------
const xs_ = (x, y) => path(`M${x - 8} ${y - 8}L${x + 8} ${y + 8}M${x + 8} ${y - 8}L${x - 8} ${y + 8}`, { w: 3 });
const q223 = async () => {
  const shell = `<ellipse cx="170" cy="125" rx="162" ry="118" fill="none" stroke="${INK}" stroke-width="3"/><ellipse cx="376" cy="125" rx="162" ry="118" fill="none" stroke="${INK}" stroke-width="3"/>` + circ([122, 125], 36, { w: 3 }) + circ([424, 125], 36, { w: 3 });
  const X = (p) => p.map(([x, y]) => xs_(x, y)).join(""), D = (p) => p.map(([x, y]) => dot(x, y, 6.5)).join("");
  const top = [[97, 62], [152, 62]], left = [[56, 106], [56, 150]], bot = [[97, 188], [152, 188]];
  const rt = [[394, 72], [440, 72]], rr = [[477, 100], [477, 146]], rb = [[394, 185], [440, 185]];
  const set = {
    a: X([...top, ...left, ...bot, [273, 105]]) + D([[271, 152], ...rt, ...rr, ...rb]),
    b: X([...top, ...left, [126, 188], [274, 108]]) + D([[272, 154], [411, 70], [458, 70], [495, 100], [495, 147], [434, 185]]),
    c: X([[95, 60], [151, 60], [256, 77], [256, 125], [256, 169]]) + D([[292, 77], [292, 125], [292, 172], [392, 68], [439, 68]]),
    d: X([...top, ...bot, [261, 104], [261, 148]]) + D([[299, 104], [299, 151], [412, 69], [459, 69], [412, 184], [459, 184]]),
  };
  for (const [k, v] of Object.entries(set)) await out("chemistry-carbon-and-its-compounds-ws2-q23-" + k, 546, 250, shell + v, 1);
};

// ---- Cl2 dot and cross (WS2 Q24) -----------------------------------------------------------------------
const q224 = async () => {
  const shell = `<ellipse cx="150" cy="90" rx="142" ry="82" fill="none" stroke="${INK}" stroke-width="2.5"/><ellipse cx="330" cy="90" rx="142" ry="82" fill="none" stroke="${INK}" stroke-width="2.5"/>` + text("Cl", 128, 108, { s: 52 }) + text("Cl", 364, 108, { s: 52 });
  const x = (a, b) => path(`M${a - 6} ${b - 6}L${a + 6} ${b + 6}M${a + 6} ${b - 6}L${a - 6} ${b + 6}`, { w: 2.5 });
  const X = (p) => p.map(([a, b]) => x(a, b)).join(""), D = (p) => p.map(([a, b]) => dot(a, b, 5.5)).join("");
  const T = [[116, 36], [140, 36]], L = [[62, 74], [62, 106]], B = [[116, 144], [140, 144]];
  const rT = [[352, 36], [376, 36]], rR = [[418, 74], [418, 106]], rB = [[352, 144], [376, 144]];
  const set = {
    a: X([...T, ...L, ...B, [224, 74], [224, 104], ...rT, ...rR, ...rB]) + D([[248, 74], [248, 104]]),
    b: X([...T, ...L, ...B, [224, 72]]) + D([[224, 106], ...rT, ...rR, ...rB]),
    c: X([...T, ...L, [128, 146], [224, 62], [224, 90], [224, 118]]) + D([[248, 62], [248, 90], [248, 118], ...rT, ...rR, [364, 142]]),
    d: X([...T, ...L, [224, 74], [224, 104]]) + D([[248, 74], [248, 104], ...rT, ...rR]),
  };
  for (const [k, v] of Object.entries(set)) await out("chemistry-carbon-and-its-compounds-ws2-q24-" + k, 480, 180, shell + v, 1);
};

// ---- rate graph (Reactions WS1 Q36) -----------------------------------------------------------------------
const q336 = () => out("chemistry-chemical-reactions-and-equations-ws1-q36", 530, 370,
  line([90, 310], [90, 20], { arrow: true, w: 3 }) + line([90, 310], [480, 310], { arrow: true, w: 3 })
  + path("M90 310C135 190 180 105 265 102L460 102", { w: 2.5 }) + path("M90 310C170 200 240 106 320 102", { w: 2.5 })
  + text("Experiment II", 268, 80, { s: 22 }) + text("Experiment I", 235, 185, { a: "start", s: 22 })
  + text("Time (min)", 290, 348, { s: 22 }) + text(`Volume of CO<tspan dy="6" font-size="70%">2</tspan><tspan dy="-6" dx="6">(in cm</tspan><tspan dy="-8" font-size="70%">3</tspan><tspan dy="8">)</tspan>`, 55, 170, { s: 22, r: -90 }), 1.3);

const groups = { a: [q3, q30, q31, q32, q33, q35, q36, q37], b: [q25, q26, q27, q28, q29, q8], c: [q1, q15, q24, q58, q49, q62], d: [q70, q201, q213, q223, q224, q336] };
const only = process.argv[2];
for (const [k, fns] of Object.entries(groups)) if (!only || only.includes(k)) for (const fn of fns) await fn();
