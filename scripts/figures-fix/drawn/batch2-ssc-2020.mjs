/**
 * Picture batch 2 (2027-01-02): the figures cut from Target Publications'
 * edition of the March 2020 SSC papers, redrawn.
 *
 *   node scripts/figures-fix/drawn/batch2-ssc-2020.mjs
 *
 * Geometry is to scale from each question's numbers; the pyramid's bars were
 * measured off the printed one. Two are not here: the orbit is batch 0's
 * wm-sci22-kepler.png (the same figure), and the India map is the State Board
 * textbook's own Fig. 9.10, because we never draw India's outline.
 */
import { BLUE, INK, PALE, circ, f, line, lines, mix, path, polar, poly, save, text } from "./svg-kit.mjs";

const dot = (p) => circ(p, 4.5, { fill: INK });
/** A right-angle mark at v, its arms towards a and b. */
const square = (v, a, b, s = 20) => {
  const u = (q) => { const d = Math.hypot(q[0] - v[0], q[1] - v[1]); return [((q[0] - v[0]) / d) * s, ((q[1] - v[1]) / d) * s]; };
  const p = u(a), q = u(b);
  return poly([[v[0] + p[0], v[1] + p[1]], [v[0] + p[0] + q[0], v[1] + p[1] + q[1]], [v[0] + q[0], v[1] + q[1]]], { open: true, w: 2 });
};

async function pyramid() {
  const M = [4.83, 4.95, 5.01, 4.91, 4.71, 4.47, 4.18, 3.70, 3.25, 2.84, 2.47, 2.09, 1.71, 1.19, 0.75, 0.49, 0.26, 0.12, 0.04, 0.01, 0];
  const F = [4.30, 4.39, 4.43, 4.36, 4.19, 4.04, 3.83, 3.43, 3.02, 2.67, 2.34, 2.02, 1.67, 1.21, 0.82, 0.55, 0.32, 0.15, 0.05, 0.02, 0];
  const X = (v) => 480 + v * 62, Y = (i) => 606 - i * 26, top = Y(20) - 16, base = Y(0) + 24;
  await save("b2-geog20-pyramid", 900, 710, text("Age and Sex Pyramid (India 2016)", 480, 34, { s: 25, b: 1 })
    + [-6, -4, -2, 0, 2, 4, 6].map((v) => line([X(v), top], [X(v), base], { c: v ? "#94a3b8" : INK, w: v ? 1.3 : 2 }) + text(Math.abs(v).toFixed(1), X(v), base + 26, { s: 18 })).join("") + line([X(-6), base], [X(6), base], { w: 2 })
    + M.map((v, i) => `<rect x="${f(X(-v))}" y="${Y(i)}" width="${f(v * 62)}" height="18" fill="#60a5fa"/><rect x="480" y="${Y(i)}" width="${f(F[i] * 62)}" height="18" fill="#f472b6"/>` + text(i === 20 ? "100+" : `${i * 5}-${i * 5 + 4}`, X(-6) - 12, Y(i) + 15, { a: "end", s: 16 })).join("")
    + `<rect x="190" y="84" width="18" height="18" fill="#60a5fa"/><rect x="690" y="84" width="18" height="18" fill="#f472b6"/>` + text("Males", 218, 100, { a: "start", s: 20 }) + text("Females", 718, 100, { a: "start", s: 20 })
    + text("Percentage of population", 480, base + 56, { s: 18 }) + text("Age groups", 28, 350, { s: 20, r: -90 }), 1.2);
}
async function tangentSecant() {
  const k = 34, r = 4.3, half = 3.2, off = Math.sqrt(r * r - half * half), along = 6.8; // PQ = 3.6, QR = 6.4, PS = 6
  const a = (118 * Math.PI) / 180, u = [Math.cos(a), Math.sin(a)], n = [u[1], -u[0]], P = [318, 50];
  const at = (s, t) => [P[0] + k * (s * u[0] + t * n[0]), P[1] + k * (s * u[1] + t * n[1])];
  const O = at(along, off), Q = at(3.6, 0), R = at(10, 0), d = Math.hypot(along, off), th = Math.asin(r / d) + Math.atan2(off, along);
  const S = at(6 * Math.cos(th), 6 * Math.sin(th));
  await save("b2-geo20-tangent-secant", 560, 470, circ(O, r * k) + line(P, mix(P, R, 1.16), { arrow: true }) + line(P, mix(P, S, 1.75), { arrow: true }) + dot(O) + dot(S) + dot(P)
    + text("P", P[0], P[1] - 14) + text("Q", Q[0] - 20, Q[1] - 4) + text("R", R[0] - 22, R[1] + 4) + text("S", S[0] + 20, S[1] + 2) + text("O", O[0] + 4, O[1] + 32));
}
async function arcs() {
  const O = [190, 190], r = 140, A = polar(O, r, 220), B = polar(O, r, 320), X = polar(O, r, 270), Y = polar(O, r, 90);
  const p = polar(O, 28, 220), q = polar(O, 28, 320);
  await save("b2-geo20-arcs", 380, 390, circ(O, r) + line(O, A) + line(O, B) + [O, X, Y].map(dot).join("") + path(`M${p.map(f)}A28 28 0 0 0 ${q.map(f)}`, { w: 2 })
    + text("O", 190, 174) + text("100°", 190, 248) + text("A", A[0] - 18, A[1] + 16) + text("B", B[0] + 18, B[1] + 16) + text("X", 190, X[1] + 32) + text("Y", 190, Y[1] - 14));
}
async function parallelSide() {
  // PM : MQ = 15 : 10 and PN : NR = 12 : 8
  const k = 14, P = [0, 0], RQ = 22, PR = 20, PQ = 25, x = (PR * PR - PQ * PQ + RQ * RQ) / (2 * RQ), h = Math.sqrt(PR * PR - x * x);
  const R = [50, 50 + h * k], Q = [50 + RQ * k, R[1]], T = [50 + x * k, 50], M = mix(T, Q, 0.6), N = mix(T, R, 0.6);
  await save("b2-geo20-parallel-side", 410, R[1] + 46, poly([T, R, Q]) + line(N, M) + text("P", T[0], T[1] - 12) + text("R", R[0] - 18, R[1] + 20) + text("Q", Q[0] + 18, Q[1] + 20) + text("N", N[0] - 20, N[1] + 4) + text("M", M[0] + 20, M[1] + 4), P.length ? 1.5 : 1);
}
async function altitude() {
  const k = 32, N = [50, 50 + Math.sqrt(117) * k], M = [50, 50], P = [50 + Math.sqrt(52) * k, N[1]], Q = mix(M, P, 9 / 13);
  await save("b2-geo20-altitude", 340, N[1] + 50, poly([M, N, P]) + line(N, Q) + square(N, M, P) + square(Q, M, N) + text("M", 50, 36) + text("N", 32, N[1] + 22) + text("P", P[0] + 18, P[1] + 22) + text("Q", Q[0] + 20, Q[1]));
}
async function tangentRadius() {
  const k = 27, M = [200, 190], K = [200 + 12 * k, 190], L = polar(M, 6 * k, -60); // MK = 12, ML = 6, KL = 6 root 3
  await save("b2-geo20-tangent-radius", 580, 400, circ(M, 6 * k) + line(M, K) + line(M, L) + line(L, K) + dot(M) + text("M", M[0] - 8, M[1] - 14) + text("K", K[0] + 20, K[1] + 8) + text("L", L[0] + 6, L[1] + 30));
}
async function innerTriangle() {
  const D = [250, 50], E = [50, 390], F = [450, 390], X = [262, 280], P = mix(X, D, 0.5), Q = mix(X, E, 0.5), R = mix(X, F, 0.5);
  await save("b2-geo20-inner-triangle", 500, 440, poly([D, E, F]) + line(X, D) + line(X, E) + line(X, F) + poly([P, Q, R]) + dot(X)
    + text("D", 250, 36) + text("E", 32, 412) + text("F", 468, 412) + text("X", X[0] + 20, X[1] - 4) + text("P", P[0] + 18, P[1] - 2) + text("Q", Q[0] - 4, Q[1] + 30) + text("R", R[0] + 4, R[1] + 30));
}
async function shadedSquare() {
  const a = 50, b = 390, c = 220, r = 170;
  await save("b2-geo20-shaded-square", 440, 440, `<defs><pattern id="h" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="11" height="11" fill="${PALE}"/><line x1="0" y1="0" x2="0" y2="11" stroke="${BLUE}" stroke-width="3"/></pattern></defs>`
    + `<rect x="${a}" y="${a}" width="340" height="340" fill="none" stroke="${INK}" stroke-width="2.5"/>`
    + `<path d="M${c} ${a}A${r} ${r} 0 0 0 ${b} ${c}A${r} ${r} 0 0 0 ${c} ${b}A${r} ${r} 0 0 0 ${a} ${c}A${r} ${r} 0 0 0 ${c} ${a}Z" fill="url(#h)" stroke="${INK}" stroke-width="2.5"/>`
    + text("A", 34, 42) + text("S", c, 38) + text("D", 406, 42) + text("P", 30, c + 8) + text("R", 412, c + 8) + text("B", 34, 418) + text("Q", c, 422) + text("C", 406, 418));
}
async function rightHand() {
  // The mirror of batch 1's left hand: thumb up, forefinger away, middle finger towards us.
  const limbs = [["M200 300L120 480", 84], ["M222 268L206 304", 104], ["M220 236L222 112", 42], ["M240 236L372 180", 36], ["M246 268L388 292", 36], ["M240 312L306 326", 32], ["M226 346L290 354", 32]];
  const skin = "#fcd9b8", o = [222, 250], arrow = (to) => line(o, to, { arrow: true, c: BLUE, w: 3.5 });
  const hand = limbs.map(([d, w]) => path(d, { w: w + 5 })).join("") + limbs.map(([d, w]) => path(d, { w, c: skin })).join("") + path("M262 334L304 343", { w: 2 }) + path("M212 104Q222 96 232 104", { w: 1.8 }) + path("M376 170Q386 172 384 184", { w: 1.8 })
    + arrow([222, 62]) + arrow([430, 156]) + arrow([440, 302]) + poly([[222, 226], [244, 217], [244, 241]], { open: true, w: 2 });
  const box = (y, l, to) => `<rect x="40" y="${y}" width="160" height="58" fill="white" stroke="${INK}" stroke-width="2.5"/>` + line([206, y + 29], to, { dash: "5 5", w: 1.8 }) + text(l, 120, y + 88);
  await save("b2-sci20-right-hand", 700, 440, `<g transform="translate(700 0) scale(-1 1)">${hand}</g>` + text("Motion of a conductor", 478, 42, { s: 23 }) + box(120, "A", [258, 150]) + box(274, "B", [248, 303]));
}
async function waterGraph() {
  const X = (t) => 110 + t * 62, Y = (v) => 400 - v * 1180;
  const pts = [[0, 0.133], [1, 0.075], [2, 0.037], [3, 0.014], [4, 0.002], [5, 0.012], [6, 0.035], [6.55, 0.05], [7.65, 0.1], [8.6, 0.15], [9.3, 0.2], [10, 0.257]].map(([t, v]) => [X(t), Y(v)]);
  const curve = `M${pts[0].map(f).join(" ")}` + pts.slice(1).map((p, i) => { const a = pts[Math.max(i - 1, 0)], b = pts[i], c = p, e = pts[Math.min(i + 2, pts.length - 1)]; return `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }).join("");
  await save("b2-sci20-water-graph", 790, 490, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((t) => line([X(t), Y(0)], [X(t), Y(0.3)], { c: "#cbd5e1", w: 1.4 }) + text(t, X(t), Y(0) + 28, { s: 19 })).join("")
    + [0, 1, 2, 3, 4, 5, 6].map((i) => line([X(0), Y(i * 0.05)], [X(10), Y(i * 0.05)], { c: "#cbd5e1", w: 1.4 }) + text((i * 0.05).toFixed(2), X(0) - 12, Y(i * 0.05) + 6, { a: "end", s: 19 })).join("")
    + line([X(0), Y(0)], [X(0), Y(0.325)], { arrow: true }) + line([X(0), Y(0)], [X(10.5), Y(0)], { arrow: true }) + path(curve, { c: "#be185d", w: 3 }) + pts.map((p) => circ(p, 4.5, { fill: "#be185d", c: "#be185d" })).join("")
    + text("Temperature (°C)", X(5), 472, { s: 21 }) + text("Volume of 1 kg of water", 30, 220, { s: 21, r: -90 }));
}
async function refraction() {
  const O = [290, 210], A = [90, 65], B = [405, 385];
  const arc = (a0, a1, r) => { const p = polar(O, r, a0), q = polar(O, r, a1); return path(`M${p.map(f)}A${r} ${r} 0 0 0 ${q.map(f)}`, { w: 2 }); };
  const ai = (Math.atan2(O[1] - A[1], A[0] - O[0]) * 180) / Math.PI, ar = (Math.atan2(O[1] - B[1], B[0] - O[0]) * 180) / Math.PI;
  const mid = (a, b, t) => path(`M${a.map(f)}L${mix(a, b, t).map(f)}`, { arrow: true, w: 3, c: "#b91c1c" });
  await save("b2-sci20-refraction", 620, 430, `<rect x="60" y="210" width="500" height="190" fill="${PALE}" stroke="${INK}" stroke-width="2.5"/>` + line([290, 90], [290, 330], { dash: "8 6", w: 2 })
    + line(A, O, { c: "#b91c1c", w: 3 }) + line(O, B, { c: "#b91c1c", w: 3 }) + mid(A, O, 0.55) + mid(O, B, 0.6) + arc(90, ai, 42) + arc(270, 360 + ar, 46)
    + text("A", 76, 62) + text("C", 290, 78) + text("N", 318, 128) + text("D", 272, 332) + text("B", 424, 390) + text("i", 262, 152, { i: 1 }) + text("r", 310, 280, { i: 1 }) + text("Air", 480, 150, { b: 1, s: 28 }) + text("Glass", 480, 300, { b: 1, s: 28 }));
}
async function reactivity() {
  const bands = [[["Potassium", "Sodium", "Lithium", "Calcium"], 50, "#fecaca"], [["Magnesium", "Aluminium", "Zinc", "Iron", "Tin", "Lead"], 196, "#fde68a"], [["Copper", "Mercury", "Silver"], 394, "#bfdbfe"], [["Gold"], 510, "#fef08a"]];
  const h = [130, 182, 100, 62], arrow = (x, y1, y2, label, ly) => line([x, (y1 + y2) / 2], [x, y1], { arrow: true, w: 3 }) + line([x, (y1 + y2) / 2], [x, y2], { arrow: true, w: 3 }) + lines(label, x, ly, { s: 18, b: 1, halo: 1 });
  await save("b2-sci20-reactivity", 860, 640, bands.map(([m, y, c], i) => `<rect x="170" y="${y}" width="650" height="${h[i]}" fill="${c}" stroke="${INK}" stroke-width="2"/>` + m.map((n, j) => text(n, 156, y + h[i] / 2 + 7 + (j - (m.length - 1) / 2) * 29, { a: "end", s: 20 })).join("")).join("")
    + arrow(270, 56, 174, ["React", "with water"], 112) + arrow(420, 56, 372, ["React", "with acids"], 220) + arrow(570, 56, 488, ["React", "with oxygen"], 290) + arrow(730, 56, 566, ["Reactivity"], 330) + text("Higher", 772, 84, { s: 18, b: 1 }) + text("Lower", 772, 556, { s: 18, b: 1 })
    + text("Reactivity series of metals", 495, 614, { s: 23, b: 1 }));
}
async function rusting() {
  const s2 = (a, b) => `${a}<tspan dy="6" font-size="70%">${b}</tspan><tspan dy="-6"> </tspan>`, sup = (a, b) => `${a}<tspan dy="-9" font-size="70%">${b}</tspan><tspan dy="9"> </tspan>`;
  await save("b2-sci20-rusting", 860, 480, `<path d="M40 230H210Q235 222 262 232Q300 262 330 258Q362 262 380 236Q400 228 430 230H820V440H40Z" fill="#cbd5e1" stroke="${INK}" stroke-width="2.5"/>`
    + `<path d="M232 226Q250 130 420 104Q640 74 738 168Q762 200 766 229H430Q400 228 380 236Q362 262 330 258Q300 262 262 232Z" fill="#e0f2fe" stroke="${BLUE}" stroke-width="2.5"/>`
    + `<path d="M176 229Q186 204 206 200Q216 180 240 186Q262 182 272 200Q290 206 288 230Q262 224 236 226Q206 222 176 229Z" fill="#b45309" stroke="${INK}" stroke-width="2"/>`
    + lines(["Collected rust", `${s2("Fe", 2)}${s2("O", 3)}· ${s2("H", 2)}O`], 150, 48, { s: 22 }) + line([178, 88], [222, 184], { arrow: true, w: 2 }) + text(s2("O", 2), 76, 150, { s: 22 }) + line([96, 156], [168, 218], { arrow: true, w: 2 })
    + text("Water drop", 760, 70, { s: 22 }) + line([742, 80], [690, 142], { arrow: true, w: 2 }) + text(`${sup("Fe", "2+")}(aq)`, 430, 178, { s: 22 }) + path("M350 250Q380 226 388 190", { arrow: true, w: 2 }) + path("M376 168Q330 168 296 198", { arrow: true, w: 2 })
    + path("M336 268Q270 306 200 244", { arrow: true, w: 2 }) + text(sup("e", "−"), 268, 316, { s: 22 }) + text("Cathode", 118, 276, { s: 23, b: 1 }) + text("Anode", 560, 276, { s: 23, b: 1 })
    + text(`Fe → ${sup("Fe", "2+")}+ 2${sup("e", "−")}`, 600, 340, { s: 23 }) + text(`${s2("O", 2)}+ 4${sup("H", "+")}+ 4${sup("e", "−")}→ 2${s2("H", 2)}O`, 210, 392, { s: 23 }) + text("Iron", 740, 418, { s: 23, b: 1 }), 1.3);
}
const box = (x, y, t, o = {}) => `<rect x="${x}" y="${y}" width="${o.w ?? 210}" height="${o.h ?? 78}" rx="6" fill="${o.fill ?? "white"}" stroke="${INK}" stroke-width="2.5"/>` + (t ? lines(t, x + (o.w ?? 210) / 2, y + (o.h ?? 78) / 2 + (t.length > 1 ? -5 : 8), { s: 21, b: o.b }) : "");
async function pollutionChart() {
  await save("b2-sci20-pollution-chart", 800, 400, box(285, 148, ["Effect of Radioactive", "Pollution"], { fill: PALE, b: true, w: 240, h: 100 }) + box(300, 20) + box(300, 300) + box(20, 159) + box(580, 159) + line([405, 148], [405, 98]) + line([405, 248], [405, 300]) + line([285, 198], [230, 198]) + line([525, 198], [580, 198]));
}
async function microbesChart() {
  const go = (a, b) => line(a, b, { arrow: true });
  await save("b2-sci20-microbes-chart", 800, 440, box(295, 180, ["Microbes"], { fill: PALE, b: true }) + box(20, 36) + box(295, 20, ["Oil spill"]) + box(570, 36) + box(20, 326, ["Biogas and", "Composting"]) + box(295, 342) + box(570, 326)
    + go([312, 180], [214, 120]) + go([400, 180], [400, 102]) + go([488, 180], [586, 120]) + go([312, 258], [214, 320]) + go([400, 258], [400, 336]) + go([488, 258], [586, 320]));
}
async function trainAccident() {
  const wheel = (x, y) => circ([x, y], 15, { fill: "#374151" }) + circ([x, y], 5, { fill: "#9ca3af", w: 1.5 });
  const coach = (x, y, r, col) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="0" y="-104" width="250" height="100" rx="8" fill="${col}" stroke="${INK}" stroke-width="2.5"/><rect x="0" y="-112" width="250" height="14" rx="6" fill="#9ca3af" stroke="${INK}" stroke-width="2"/><rect x="0" y="-46" width="250" height="9" fill="#fef3c7"/>`
    + [44, 84, 124, 164].map((a) => `<rect x="${a}" y="-86" width="28" height="28" rx="3" fill="#e0f2fe" stroke="${INK}" stroke-width="2"/>`).join("") + `<path d="M88 -84l10 12l-6 4l12 9M170 -84l8 10l-5 6l9 8" fill="none" stroke="${INK}" stroke-width="1.6"/><rect x="10" y="-86" width="24" height="80" fill="#fde68a" stroke="${INK}" stroke-width="2"/><rect x="214" y="-86" width="24" height="80" fill="#fde68a" stroke="${INK}" stroke-width="2"/>` + [44, 84, 166, 206].map((a) => wheel(a, 6)).join("") + "</g>";
  const engine = `<g transform="translate(560 388) rotate(24)"><path d="M0 -6V-104H150Q196 -96 206 -46V-6Z" fill="#dc2626" stroke="${INK}" stroke-width="2.5"/><rect x="0" y="-112" width="146" height="14" rx="5" fill="#9ca3af" stroke="${INK}" stroke-width="2"/><path d="M120 -88H152Q174 -82 182 -54H120Z" fill="#e0f2fe" stroke="${INK}" stroke-width="2"/><path d="M134 -84l12 12l-7 5l14 9" fill="none" stroke="${INK}" stroke-width="1.8"/><rect x="0" y="-44" width="206" height="10" fill="#fef3c7"/>${circ([196, -24], 6, { fill: "#fef08a", w: 2 })}${[40, 82, 150].map((a) => wheel(a, 6)).join("")}</g>`;
  const person = (x, y, c, arm) => circ([x, y - 44], 9, { fill: "#c98f62", w: 2 }) + path(`M${x} ${y - 32}V${y - 10}`, { c, w: 15 }) + path(`M${x - 3} ${y - 6}L${x - 7} ${y + 16}M${x + 3} ${y - 6}L${x + 8} ${y + 16}`, { w: 5 }) + path(`M${x} ${y - 28}L${x + arm} ${y - 38}`, { c: "#c98f62", w: 5 });
  const sleepers = Array.from({ length: 13 }, (_, i) => `<rect x="${20 + i * 34}" y="${404 + i * 1.2}" width="14" height="26" fill="#92633a"/>`).join("");
  await save("b2-sci20-train-accident", 860, 540, `<rect width="860" height="540" fill="#e0f2fe"/><path d="M0 300Q220 262 470 292T860 276V540H0Z" fill="#d9c9a3"/><path d="M0 396H860V450H0Z" fill="#b8a98a"/>` + sleepers + path("M0 408H470M0 426H470", { c: "#4b5563", w: 5 }) + path("M470 408Q520 404 540 440M470 426Q510 430 524 470", { c: "#4b5563", w: 5 }) + path("M640 470l60 -16M690 486l70 6M770 440l60 18", { c: "#92633a", w: 9 })
    + coach(40, 392, 0, "#3b82f6") + coach(306, 396, -17, "#3b82f6") + engine
    + `<g fill="#9ca3af" opacity="0.75"><circle cx="640" cy="230" r="30"/><circle cx="676" cy="196" r="38"/><circle cx="724" cy="158" r="44"/></g>` + [[560, 498], [610, 508], [520, 486], [742, 512]].map(([x, y]) => poly([[x, y], [x + 16, y - 12], [x + 30, y - 2], [x + 20, y + 10]], { fill: "#9ca3af", w: 2 })).join("")
    + person(90, 492, "#16a34a", 24) + person(140, 500, "#ea580c", 26) + person(300, 496, "#7c3aed", 24) + person(810, 500, "#0f766e", -24)
    + `<rect x="1" y="1" width="858" height="538" fill="none" stroke="${INK}" stroke-width="2"/>`, 1.3);
}
async function cockroach() {
  const leg = (d) => path(d, { c: "#5b2c0e", w: 7 }) + path(d, { c: "#8a4b1f", w: 4 });
  const g = `<g transform="rotate(-32 430 270)">` + leg("M500 300L470 372L400 408L370 404") + leg("M540 300L548 380L510 430L486 438") + leg("M566 292L612 346L622 394L646 406") + leg("M500 240L462 172L404 150L380 156") + leg("M540 238L536 164L500 128L480 124") + leg("M570 246L608 200L626 160L650 152")
    + `<path d="M268 270Q280 214 400 208Q520 206 548 230V310Q520 334 400 332Q280 326 268 270Z" fill="#a65a24" stroke="${INK}" stroke-width="2.5"/>` + [310, 346, 382, 418, 454].map((x) => path(`M${x} ${x < 330 ? 308 : 322}Q${x - 8} 330 ${x - 2} 331`, { w: 2 })).join("")
    + `<path d="M262 262Q300 204 420 206Q530 206 552 232Q552 262 548 276Q420 300 262 262Z" fill="#c47a3a" stroke="${INK}" stroke-width="2.5"/>` + path("M552 250Q420 262 262 262M540 232Q420 226 300 244M540 264Q430 282 320 272", { w: 1.5, c: "#7a3f16" })
    + `<path d="M534 226Q604 210 622 246Q632 270 622 294Q604 326 534 314Q546 270 534 226Z" fill="#8a4b1f" stroke="${INK}" stroke-width="2.5"/>` + `<ellipse cx="640" cy="270" rx="21" ry="30" fill="#6b3410" stroke="${INK}" stroke-width="2.5"/>` + circ([650, 252], 5, { fill: INK }) + circ([650, 288], 5, { fill: INK })
    + path("M656 256Q720 226 800 250", { w: 2.5 }) + path("M656 284Q724 312 792 292", { w: 2.5 }) + `</g>`;
  const lab = (s, x, y, a) => text(s, x, y, { s: 25, a });
  await save("b2-sci20-cockroach", 860, 560, g + lab("Wings", 196, 176) + line([222, 190], [352, 300], { w: 2 }) + lab("Abdomen", 120, 510) + line([160, 484], [372, 344], { w: 2 }) + lab("Head", 768, 146, "start") + line([760, 140], [620, 156], { w: 2 }) + lab("Thorax", 768, 250, "start") + line([760, 240], [584, 196], { w: 2 })
    + lab("Legs", 560, 530) + line([552, 502], [494, 368], { w: 2 }) + line([560, 502], [583, 332], { w: 2 }) + line([572, 502], [650, 260], { w: 2 }), 1.2);
}
async function bodyOrgans() {
  const skin = "#fdebdc", b = (x, y) => `<rect x="${x}" y="${y}" width="140" height="52" fill="white" stroke="${INK}" stroke-width="2.5"/>`;
  const half = "M380 196C404 200 410 214 440 224C490 236 508 262 512 312L526 420L548 512C558 530 552 560 540 566C530 570 524 552 520 536L486 424L470 330C466 400 478 440 484 500C490 580 478 640 470 700L462 812C480 828 490 838 480 846C462 852 438 846 430 838L424 820L416 700L392 560L380 548";
  await save("b2-sci20-body-organs", 780, 880, [half, null].map((d, i) => (i ? `<g transform="translate(760 0) scale(-1 1)">${path(half, { fill: skin })}</g>` : path(d, { fill: skin }))).join("") + path("M380 200V546", { c: skin, w: 6 })
    + `<path d="M356 172V206H404V172Z" fill="${skin}"/>` + path("M356 172V200M404 172V200", {}) + `<ellipse cx="380" cy="110" rx="56" ry="72" fill="${skin}" stroke="${INK}" stroke-width="2.5"/>` + path("M324 110q-10 -4 -8 12q4 14 12 12M436 110q10 -4 8 12q-4 14 -12 12", { w: 2, fill: skin })
    + `<path d="M334 92Q330 50 380 46Q430 50 426 92Q404 104 380 98Q356 104 334 92Z" fill="#f9a8d4" stroke="${INK}" stroke-width="2"/>` + path("M380 48V96M348 62q10 8 4 18M364 54q8 12 2 24M412 62q-10 8 -4 18M396 54q-8 12 -2 24", { w: 1.6 }) + path("M356 120h14M390 120h14M368 152q12 8 24 0", { w: 2 })
    // lungs, heart, liver, stomach
    + `<path d="M358 250C330 244 312 290 310 350C312 364 350 356 364 346C370 310 370 262 358 250Z" fill="#fda4af" stroke="${INK}" stroke-width="2"/><path d="M402 250C430 244 448 290 450 350C448 364 420 358 410 348C400 320 392 262 402 250Z" fill="#fda4af" stroke="${INK}" stroke-width="2"/>` + path("M380 206V244L362 264M380 244L398 264", { w: 4, c: "#9f5f6b" })
    + `<path d="M378 300C392 284 420 290 420 312C420 334 400 346 388 352C374 340 366 318 378 300Z" fill="#dc2626" stroke="${INK}" stroke-width="2"/>` + path("M386 296V280M398 292V278", { w: 5, c: "#b91c1c" })
    + `<path d="M310 378C340 362 400 366 418 376C400 392 372 394 352 418C330 430 308 420 310 378Z" fill="#92400e" stroke="${INK}" stroke-width="2"/>` + `<path d="M414 380C436 372 452 392 444 416C436 440 406 440 392 428C396 420 416 424 420 408C420 396 410 392 414 380Z" fill="#fbbf24" stroke="${INK}" stroke-width="2"/>`
    // upper-arm bone, drawn in the print without a box
    + `<path d="M470 250C462 240 474 230 484 238C496 234 504 246 496 256L510 356C520 364 512 378 502 374C492 380 484 368 492 358L480 262C474 262 470 256 470 250Z" fill="#fef3c7" stroke="${INK}" stroke-width="2"/>`
    // thigh muscles
    + `<path d="M466 556C484 600 478 650 462 690C440 694 426 680 424 650C420 610 436 574 466 556Z" fill="#f87171" stroke="${INK}" stroke-width="2"/>` + path("M462 566C446 606 444 650 448 688M468 580C464 620 460 656 456 690M446 588C434 620 434 650 438 684", { w: 1.6 })
    + b(560, 48) + line([560, 74], [420, 76], { w: 2 }) + b(70, 236) + line([210, 262], [330, 306], { w: 2 }) + b(600, 262) + line([600, 288], [406, 318], { w: 2 }) + b(40, 350) + line([180, 376], [332, 396], { w: 2 }) + b(600, 384) + line([600, 410], [434, 408], { w: 2 }) + b(600, 590) + line([600, 616], [458, 626], { w: 2 }), 1.2);
}

await Promise.all([pyramid(), tangentSecant(), arcs(), parallelSide(), altitude(), tangentRadius(), innerTriangle(), shadedSquare(), rightHand(), waterGraph(), refraction(), reactivity(), rusting(), pollutionChart(), microbesChart(), trainAccident(), cockroach(), bodyOrgans()]);
