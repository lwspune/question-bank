/**
 * Our own drawings for the 31 questions whose cropped figure carried another
 * publisher's watermark (2027-01-02). Every one is redrawn from what the
 * printed figure SHOWS (labels, values, geometry), never traced from its art.
 *
 *   node scripts/figures-fix/drawn/watermark-redraws.mjs     # writes wm-*.png beside this file
 *
 * Icons: lucide (ISC licence, already a dependency). Map: Natural Earth
 * (public domain), from scripts/solution-figures/geo/brazil.json.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..", "..", "..");
const INK = "#1f2937", BLUE = "#1d4ed8", PALE = "#dbeafe", SKY = "#93c5fd";

// ---- small helpers -------------------------------------------------------
const f = (n) => Number(n.toFixed(2));
const line = (a, b, o = {}) => `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="${o.c ?? INK}" stroke-width="${o.w ?? 2.5}" ${o.dash ? `stroke-dasharray="${o.dash}"` : ""} ${o.arrow ? 'marker-end="url(#ah)"' : ""} stroke-linecap="round"/>`;
const poly = (pts, o = {}) => `<path d="M${pts.map((p) => `${f(p[0])} ${f(p[1])}`).join("L")}${o.open ? "" : "Z"}" fill="${o.fill ?? "none"}" stroke="${o.c ?? INK}" stroke-width="${o.w ?? 2.5}" stroke-linejoin="round" ${o.arrow ? 'marker-end="url(#ah)"' : ""}/>`;
const path = (d, o = {}) => `<path d="${d}" fill="${o.fill ?? "none"}" stroke="${o.c ?? INK}" stroke-width="${o.w ?? 2.5}" stroke-linecap="round" stroke-linejoin="round" ${o.arrow ? 'marker-end="url(#ah)"' : ""}/>`;
const circ = (c, r, o = {}) => `<circle cx="${f(c[0])}" cy="${f(c[1])}" r="${r}" fill="${o.fill ?? "none"}" stroke="${o.c ?? INK}" stroke-width="${o.w ?? 2.5}"/>`;
const text = (s, x, y, o = {}) => `<text x="${f(x)}" y="${f(y)}" font-family="Arial, Helvetica, sans-serif" font-size="${o.s ?? 24}" fill="${o.c ?? INK}" text-anchor="${o.a ?? "middle"}" ${o.b ? 'font-weight="bold"' : ""} ${o.i ? 'font-style="italic"' : ""} ${o.r ? `transform="rotate(${o.r} ${f(x)} ${f(y)})"` : ""} ${o.halo ? 'stroke="white" stroke-width="4" paint-order="stroke"' : ""}>${s}</text>`;
const lines = (arr, x, y, o = {}) => arr.map((s, i) => text(s, x, y + i * (o.s ?? 24) * 1.2, o)).join("");
const sub = (a, b) => `${a}<tspan dy="6" font-size="70%">${b}</tspan>`;

const icons = {};
async function loadIcons(names) {
  for (const n of names) {
    const src = readFileSync(join(ROOT, "node_modules/lucide-react/dist/esm/icons", `${n}.js`), "utf8");
    const nodes = [...src.matchAll(/\[\s*"(path|circle|rect|line|ellipse|polyline|polygon)",\s*\{([^}]*)\}\s*\]/g)];
    if (!nodes.length) throw new Error(`no shapes in icon ${n}`);
    icons[n] = nodes.map(([, tag, body]) => `<${tag} ${[...body.matchAll(/(\w+): "([^"]*)"/g)].filter((m) => m[1] !== "key").map((m) => `${m[1]}="${m[2]}"`).join(" ")}/>`).join("");
  }
}
/** A lucide icon centred on (x, y), `size` pixels across. */
const icon = (n, x, y, size, o = {}) => `<g transform="translate(${f(x - size / 2)} ${f(y - size / 2)}) scale(${f(size / 24 * (o.flip ? -1 : 1))} ${f(size / 24)})${o.flip ? " translate(-24 0)" : ""}" fill="${o.fill ?? "none"}" stroke="${o.c ?? INK}" stroke-width="${o.w ?? 1.6}" stroke-linecap="round" stroke-linejoin="round">${icons[n]}</g>`;

async function save(name, w, h, body, scale = 1.5) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w * scale}" height="${h * scale}" viewBox="0 0 ${w} ${h}"><defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/><path d="M0 0L10 5L0 10z" fill="${INK}"/></marker></defs><rect width="100%" height="100%" fill="white"/>${body}</svg>`;
  await sharp(Buffer.from(svg)).flatten({ background: "white" }).png({ palette: true, compressionLevel: 9 }).toFile(join(HERE, `wm-${name}.png`));
  console.log(`wm-${name}.png`);
}
const polar = (c, r, deg) => [c[0] + r * Math.cos((deg * Math.PI) / 180), c[1] - r * Math.sin((deg * Math.PI) / 180)];
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

// ---- geometry --------------------------------------------------------------
async function chords() {
  // To scale: arc PR = 2 x 24, arc SQ = 2 x 34, so angle STQ is 58.
  const c = [200, 200], r = 150;
  const S = polar(c, r, 70), Q = polar(c, r, 2), P = polar(c, r, 190), R = polar(c, r, 238);
  const d = (S[0] - R[0]) * (P[1] - Q[1]) - (S[1] - R[1]) * (P[0] - Q[0]);
  const t = ((S[0] - P[0]) * (P[1] - Q[1]) - (S[1] - P[1]) * (P[0] - Q[0])) / d;
  const T = mix(S, R, t);
  await save("geo22-chords", 410, 400, circ(c, r) + line(P, Q) + line(S, R) + line(P, S)
    + text("S", S[0] + 12, S[1] - 10) + text("Q", Q[0] + 20, Q[1] + 8) + text("P", P[0] - 20, P[1] + 10) + text("R", R[0] - 12, R[1] + 26) + text("T", T[0] + 16, T[1] + 27));
}
async function triangle() {
  const A = [330, 50], B = [50, 270], C = [420, 270];
  const X = mix(B, A, 0.4), Y = mix(B, C, 0.4); // 2AX = 3BX
  await save("geo22-triangle", 470, 320, poly([A, B, C]) + line(X, Y)
    + text("A", A[0], A[1] - 12) + text("B", B[0] - 16, B[1] + 22) + text("C", C[0] + 16, C[1] + 22) + text("X", X[0] - 14, X[1] - 10) + text("Y", Y[0], Y[1] + 28));
}
async function tangents() {
  const A = [50, 200], C = [330, 200], r = 105;
  const ang = (Math.acos(r / (C[0] - A[0])) * 180) / Math.PI;
  const B = polar(C, r, 180 - ang), D = polar(C, r, 180 + ang);
  const tick = (p) => line([p[0] - 7, p[1]], [p[0] + 7, p[1]]);
  await save("geo22-tangents", 500, 400, circ(C, r) + line(A, mix(A, B, 1.55), { arrow: true }) + line(A, mix(A, D, 1.55), { arrow: true })
    + line(C, B) + line(C, D) + circ(C, 3, { fill: INK }) + tick([C[0] - r, 200]) + tick([C[0] + r, 200])
    + text("A", A[0] - 18, 208) + text("B", B[0] - 6, B[1] - 14) + text("D", D[0] - 6, D[1] + 32) + text("C", C[0] + 20, 208) + text("X", C[0] - r - 20, 208) + text("Y", C[0] + r + 24, 208));
}

// ---- physics ---------------------------------------------------------------
async function kepler() {
  const a = 230, e = 0.55, b = a * Math.sqrt(1 - e * e), c = [290, 220], S = [c[0] + a * e, c[1]];
  const at = (M) => { let E = M; for (let i = 0; i < 60; i++) E = M + e * Math.sin(E); return [c[0] + a * Math.cos(E), c[1] - b * Math.sin(E)]; };
  const sector = (m0, m1) => { const p = [S]; for (let i = 0; i <= 40; i++) p.push(at(m0 + ((m1 - m0) * i) / 40)); return p; };
  const h = 0.25; // equal spans of mean anomaly = equal areas
  const secs = [[-h, h], [1.35, 1.35 + 2 * h], [Math.PI - h, Math.PI + h]];
  const mid = (k, t) => mix(S, at((secs[k][0] + secs[k][1]) / 2), t);
  const num = (k, t) => circ(mid(k, t), 13, { fill: "white", w: 1.2 }) + text(String(k + 1), mid(k, t)[0], mid(k, t)[1] + 6, { s: 17 });
  const [A, B, C, D, E, F] = secs.flatMap((s) => [at(s[0]), at(s[1])]);
  await save("sci22-kepler", 600, 420, `<ellipse cx="${c[0]}" cy="${c[1]}" rx="${a}" ry="${f(b)}" fill="none" stroke="${INK}" stroke-width="2.5"/>`
    + secs.map((s) => poly(sector(...s), { fill: PALE })).join("") + num(0, 0.62) + num(1, 0.72) + num(2, 0.78)
    + circ(S, 17, { fill: "#f59e0b" }) + circ(A, 10, { fill: "#4b5563" })
    + text("S", S[0] - 4, S[1] + 42) + text("(Sun)", S[0] - 4, S[1] + 66, { s: 19 })
    + text("A", A[0] + 20, A[1] + 20) + text("(Planet)", A[0] + 28, A[1] + 44, { s: 19 }) + text("B", B[0] + 18, B[1] - 6) + text("C", C[0] + 6, C[1] - 14) + text("D", D[0] - 6, D[1] - 14) + text("E", E[0] - 18, E[1] - 4) + text("F", F[0] - 18, F[1] + 20));
}
async function generator() {
  const box = (x, l) => poly([[x, 70], [x + 34, 100], [x + 34, 210], [x, 180]], { fill: SKY }) + poly([[x, 70], [x + 90, 70], [x + 124, 100], [x + 34, 100]], { fill: "#eff6ff" }) + `<rect x="${x + 34}" y="100" width="90" height="110" fill="${PALE}" stroke="${INK}" stroke-width="2.5"/>` + text(l, x + 79, 164, { s: 28, b: 1 });
  const red = { c: "#b91c1c", w: 3.5 };
  const ring = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="15" ry="36" transform="rotate(-28 ${x} ${y})" fill="none" stroke="#b45309" stroke-width="9"/>`;
  const ax0 = [318, 292], ax1 = [418, 452];
  await save("sci22-generator", 760, 690,
    box(60, "N") + box(560, "S") + line([235, 60], [520, 60], { arrow: true }) + text("Magnetic field", 378, 46, { s: 22 })
    // axle, then the two full rings on it
    + path(`M${ax0}L${ax1}`, { c: "#6b7280", w: 40 }) + `<ellipse cx="${ax1[0]}" cy="${ax1[1]}" rx="21" ry="18" fill="#d1d5db" stroke="${INK}" stroke-width="2"/>`
    + ring(346, 334) + ring(386, 398)
    // coil
    + poly([[322, 318], [283, 236], [244, 236], [212, 142], [430, 142], [472, 236], [428, 236], [408, 384]], { ...red, open: true })
    + line([222, 214], [204, 162], { arrow: true }) + line([455, 158], [474, 206], { arrow: true })
    + text("A", 234, 262) + text("B", 196, 134) + text("Coil", 320, 130, { s: 22 }) + text("C", 444, 132) + text("D", 492, 250)
    // brushes and the outside circuit
    + `<rect x="290" y="326" width="36" height="13" fill="#111827"/>` + `<rect x="405" y="394" width="36" height="13" fill="#111827"/>`
    + poly([[290, 332], [170, 332], [170, 610], [350, 610]], { open: true }) + poly([[441, 400], [590, 400], [590, 610], [434, 610]], { open: true })
    + line([150, 520], [150, 450], { arrow: true }) + line([610, 450], [610, 520], { arrow: true })
    + circ([392, 610], 42, { fill: "white" }) + path("M366 610A26 26 0 0 1 418 610", { w: 2 }) + line([392, 620], [392, 588], { arrow: true, w: 2 }) + text("G", 392, 642, { s: 20, b: 1 })
    + text(sub("B", 1), 276, 318, { s: 22 }) + text(sub("B", 2), 456, 430, { s: 22 }) + text(sub("R", 1), 384, 318, { s: 22 }) + text(sub("R", 2), 356, 452, { s: 22 })
    + lines(["Conducting", "rings"], 84, 388, { s: 22 }) + line([146, 388], [352, 362], { w: 1.8, arrow: true }) + line([146, 398], [366, 414], { w: 1.8, arrow: true })
    + lines(["Carbon", "brushes"], 680, 350, { s: 22 }) + line([632, 358], [446, 394], { w: 1.8, arrow: true })
    + text("Axle", 482, 490, { s: 22 }) + line([458, 482], [436, 466], { w: 1.8 }), 1.3);
}

// ---- biology ---------------------------------------------------------------
async function symbols() {
  // (1) a person putting litter in a bin, (2) bicycle, (3) hands under a drop
  const person = circ([118, 62], 11, { fill: BLUE, c: BLUE }) + path("M118 82L122 128", { c: BLUE, w: 17 }) + path("M116 88L88 102L74 96", { c: BLUE, w: 8 }) + path("M120 130L110 178M124 130L136 178", { c: BLUE, w: 9 })
    + `<rect x="62" y="74" width="12" height="12" fill="${BLUE}" transform="rotate(18 68 80)"/>` + path("M46 116H88L82 178H52Z", { c: BLUE, w: 5 }) + path("M60 126L62 168M74 126L72 168", { c: BLUE, w: 3 });
  const drop = path("M560 40C560 40 530 82 530 102A30 30 0 0 0 590 102C590 82 560 40 560 40Z", { c: BLUE, fill: SKY });
  const hand = "M552 186C540 166 520 160 500 138C490 128 480 134 488 146L504 166C490 152 482 140 474 118C470 106 458 110 462 124C470 156 490 180 514 196L518 212H552Z";
  await save("sci22-symbols", 680, 230, text("(1)", 22, 34, { s: 20 }) + person + text("(2)", 232, 34, { s: 20 }) + circ([276, 142], 33, { c: BLUE, w: 6 }) + circ([374, 142], 33, { c: BLUE, w: 6 }) + path("M276 142L304 92H354L322 142H276M304 92L322 142M354 92L374 142M354 92L350 74H368M304 92L300 80M288 80H312", { c: BLUE, w: 6 }) + text("(3)", 444, 34, { s: 20 })
    + drop + path(hand, { c: BLUE, fill: PALE }) + `<g transform="translate(1120 0) scale(-1 1)">${path(hand, { c: BLUE, fill: PALE })}</g>`);
}
async function stemCells() {
  const cell = (x, y, r = 38) => circ([x, y], r, { fill: PALE, c: BLUE }) + circ([x, y], r * 0.45, { fill: SKY, c: BLUE });
  const block = [0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => `<rect x="${380 + c * 32}" y="${318 + r * 32}" width="32" height="32" rx="4" fill="${PALE}" stroke="${BLUE}" stroke-width="2"/>` + circ([396 + c * 32, 334 + r * 32], 6, { fill: SKY, c: BLUE, w: 1.5 }))).join("");
  const rbc = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="30" ry="21" fill="#fecaca" stroke="#b91c1c" stroke-width="2.5"/><ellipse cx="${x}" cy="${y}" rx="13" ry="8" fill="#fca5a5"/>`;
  const fibre = (x, y) => path(`M${x} ${y}q55 -26 110 0q-55 26 -110 0Z`, { c: "#b45309", fill: "#fde68a" }) + `<ellipse cx="${x + 55}" cy="${y}" rx="11" ry="5" fill="#b45309"/>`;
  const arms = [20, 75, 130, 185, 240, 300].map((d) => { const p = polar([430, 510], 24, d), q = polar([430, 510], 58, d); return line(p, q, { c: "#6d28d9", w: 4 }) + line(q, polar(q, 16, d + 35), { c: "#6d28d9" }) + line(q, polar(q, 16, d - 35), { c: "#6d28d9" }); }).join("");
  await save("sci22-stem-cells", 760, 600, cell(80, 250, 46)
    + path("M140 236C240 226 230 80 352 78", { arrow: true }) + path("M140 240C240 232 260 172 352 172", { arrow: true }) + cell(410, 74) + cell(410, 172)
    + path("M140 262C230 272 220 400 300 420", { open: 1 }) + line([300, 420], [364, 366], { arrow: true }) + line([300, 420], [364, 470], { arrow: true }) + line([300, 420], [360, 420], { arrow: true })
    + block + rbc(540, 352) + rbc(570, 388) + fibre(622, 336) + fibre(638, 368) + fibre(620, 400)
    + arms + circ([430, 510], 27, { fill: "#ddd6fe", c: "#6d28d9" }) + circ([430, 510], 10, { fill: "#6d28d9", c: "#6d28d9" })
    + [[560, 480], [602, 476], [580, 514], [622, 512], [556, 524], [600, 548]].map((p) => circ(p, 23, { fill: "#fef3c7", c: "#b45309", w: 2 }) + circ([p[0] + 9, p[1] + 9], 4, { fill: "#b45309", c: "#b45309" })).join("") + cell(700, 510, 34));
}
async function biofuel() {
  const g = "#166534", lab = { s: 21 };
  const arr = (d) => path(d, { arrow: true, c: INK, w: 3 });
  await save("sci22-biofuel", 980, 800,
    `<rect x="12" y="12" width="956" height="776" rx="40" fill="#f0fdf4" stroke="#86efac" stroke-width="2.5"/>`
    + icon("sun", 120, 84, 76, { c: "#d97706" }) + text("Solar energy + CO<tspan dy=\"5\" font-size=\"70%\">2</tspan>", 300, 92, { s: 24 }) + arr("M190 118L190 160")
    + icon("trees", 150, 220, 110, { c: g }) + text("Biomass", 150, 306, lab)
    + arr("M222 222H318") + icon("tractor", 385, 220, 92) + text("Harvesting", 385, 306, lab)
    + arr("M450 222H546") + icon("wheat", 612, 220, 88, { c: "#b45309" }) + text("Threshing", 612, 306, lab)
    + arr("M676 222H740") + [0, 1, 2, 3].map((i) => path(`M756 ${196 + i * 16}q22 -16 44 0t44 0`, { c: g, w: 4 })).join("") + text("Cellulose", 800, 306, lab)
    + arr("M800 326V372") + icon("factory", 760, 430, 84) + icon("flask-conical", 842, 436, 66, { c: BLUE }) + lines(["Conversion of", "cellulose to glucose"], 800, 508, lab)
    + arr("M698 436H620") + icon("hexagon", 536, 420, 62, { c: BLUE }) + icon("hexagon", 590, 450, 62, { c: BLUE }) + text("Sugars", 562, 508, lab)
    + arr("M492 436H418") + [[330, 420], [376, 446], [330, 466]].map((p, i) => circ(p, 25, { fill: "#fef9c3", c: "#a16207" }) + path(`M${p[0] - 12} ${p[1]}q6 -10 12 0t12 0`, { c: "#a16207" })).join("") + lines(["Liquid fuel production", "through fermentation"], 346, 522, lab)
    + arr("M346 560V618") + icon("fuel", 346, 664, 76, { c: "#b91c1c" }) + text("Biofuel", 346, 730, lab)
    + `<rect x="462" y="576" width="400" height="146" rx="16" fill="none" stroke="#86efac" stroke-width="2.5"/>` + arr("M400 664H456") + [["car", 520], ["truck", 660], ["plane", 800]].map(([n, x]) => icon(n, x, 668, 84)).join("") + [520, 660, 800].map((x) => text("CO<tspan dy=\"5\" font-size=\"70%\">2</tspan>", x, 608, lab) + line([x, 632], [x, 618], { w: 2 })).join("")
    + arr("M866 648H930V140H212").replace('stroke-width="3"', `stroke-width="3" stroke-dasharray="9 7"`) + text("CO<tspan dy=\"5\" font-size=\"70%\">2</tspan> returns to the plants", 680, 126, lab), 1.3);
}
async function boxes() {
  await save("sci22-four-boxes", 820, 110, [0, 1, 2, 3].map((i) => `<rect x="${16 + i * 212}" y="24" width="150" height="62" fill="white" stroke="${INK}" stroke-width="2.5"/>` + (i < 3 ? line([176 + i * 212, 55], [220 + i * 212, 55], { arrow: true }) : "")).join(""));
}

// ---- chemistry -------------------------------------------------------------
async function cyanide() {
  const ring = (x, y, r, sLabel) => { const p = [90, 18, -54, -126, 162].map((d) => polar([x, y], r, d)); const q = polar([x, y], r * 1.75, 18); return poly(p) + line(p[1], q) + text(sLabel, q[0] + 5, q[1] + 2, { a: "start", s: 23 }); };
  await save("cuet23-cyanide", 720, 560, ring(70, 80, 42, "Br")
    + line([205, 84], [330, 84], { arrow: true }) + text("(i) NaCN", 266, 68, { s: 21 }) + text("X", 356, 92)
    + line([384, 84], [530, 84], { arrow: true }) + text(`(ii) H<tspan dy="5" font-size="70%">3</tspan><tspan dy="-5">O</tspan><tspan dy="-8" font-size="70%">+</tspan>`, 456, 68, { s: 21 }) + text("Δ", 456, 112, { s: 21 }) + text("A", 556, 92)
    + [["1.", "CN"], ["2.", "OH"], ["3.", `CH<tspan dy="5" font-size="70%">2</tspan><tspan dy="-5">OH</tspan>`], ["4.", "COOH"]].map(([n, l], i) => { const x = 110 + (i % 2) * 320, y = 260 + Math.floor(i / 2) * 170; return text(n, x - 68, y + 8) + ring(x, y, 42, l); }).join(""));
}

// ---- data and maps ---------------------------------------------------------
async function lifeExpectancy() {
  const years = [1960, 1970, 1980, 1990, 2000, 2010, 2016];
  const plot = (top, name, v, c) => {
    const X = (y) => 110 + ((y - 1960) / 56) * 620, Y = (n) => top + 290 - (n / 80) * 270;
    return [0, 10, 20, 30, 40, 50, 60, 70, 80].map((n) => line([95, Y(n)], [745, Y(n)], { c: n ? "#cbd5e1" : INK, w: n ? 1.2 : 2 }) + text(n, 82, Y(n) + 6, { a: "end", s: 17 })).join("")
      + line([95, Y(0)], [95, Y(82)], { w: 2 }) + years.map((y) => line([X(y), Y(0)], [X(y), Y(0) + 7], { w: 2 }) + text(y, X(y), Y(0) + 27, { s: 17 })).join("")
      + poly(years.map((y, i) => [X(y), Y(v[i])]), { open: true, c, w: 3 }) + years.map((y, i) => circ([X(y), Y(v[i])], 4.5, { fill: c, c }) + text(v[i], X(y), Y(v[i]) + 26, { s: 18, b: 1, halo: 1 })).join("")
      + text(`Life Expectancy: ${name}`, 420, top + 8, { s: 21, b: 1 }) + text("Year", 420, Y(0) + 54, { s: 18 }) + text("Life expectancy (years)", 32, top + 155, { s: 18, r: -90 });
  };
  await save("geog22-life-expectancy", 780, 770, plot(28, "Brazil", [54, 59, 62, 65, 70, 73, 75], "#15803d") + plot(412, "India", [41, 48, 54, 58, 63, 67, 68], "#c2410c"), 1.3);
}
async function horses() {
  const L = 20, px = 21, x0 = 90, y0 = 70, W = L * px, r = 7 * px;
  // a small plain horse, facing right
  const horse = (x, y, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -0.8 : 0.8} 0.8)"><path d="M-34 -8C-20 -14 4 -12 16 -12C22 -22 28 -32 36 -38L40 -46L45 -38C52 -34 58 -26 62 -20L56 -14L46 -20C40 -14 36 -4 30 4L30 34H23L21 10H-20L-22 34H-29L-32 8C-36 4 -38 0 -36 -4C-44 2 -46 12 -46 20C-52 8 -48 -8 -34 -8Z" fill="#7c4a21"/></g>`;
  const q = (cx, cy, sx, sy) => path(`M${cx + sx * r} ${cy}A${r} ${r} 0 0 ${sx * sy > 0 ? 1 : 0} ${cx} ${cy + sy * r}L${cx} ${cy}Z`, { fill: "#bbf7d0", c: "#15803d" });
  const R = x0 + W, B = y0 + W;
  const rope = (a, b) => line(a, b, { dash: "5 5", w: 2 });
  await save("cbse10-24-horses", 560, 550, `<rect x="${x0}" y="${y0}" width="${W}" height="${W}" fill="#f0fdf4" stroke="${INK}" stroke-width="2.5"/>`
    + q(x0, y0, 1, 1) + q(R, y0, -1, 1) + q(x0, B, 1, -1) + q(R, B, -1, -1)
    + [[x0, y0, 1, 1], [R, y0, -1, 1], [x0, B, 1, -1], [R, B, -1, -1]].map(([x, y, a, b]) => rope([x, y], [x + a * 88, y + b * 70 + (b < 0 ? 6 : 0) - 16]) + circ([x, y], 5, { fill: INK }) + horse(x + a * 62, y + b * 70 + (b < 0 ? 6 : 0), a < 0)).join("")
    + text("A", x0 - 16, y0 - 8) + text("D", R + 16, y0 - 8) + text("B", x0 - 16, B + 24) + text("C", R + 16, B + 24)
    + line([x0 + r / 2, 42], [x0, 42], { arrow: true, w: 2 }) + line([x0 + r / 2, 42], [x0 + r, 42], { arrow: true, w: 2 }) + text("7 m", x0 + r / 2, 32, { s: 21 }) + line([x0 + r, 34], [x0 + r, y0], { w: 1.2, dash: "4 4" })
    + line([46, y0 + W / 2 - 18], [46, y0], { arrow: true, w: 2 }) + line([46, y0 + W / 2 + 14], [46, B], { arrow: true, w: 2 }) + text("20 m", 46, y0 + W / 2 + 4, { s: 21 }));
}
async function brazil() {
  const geo = JSON.parse(readFileSync(join(ROOT, "scripts/solution-figures/geo/brazil.json"), "utf8"));
  const k = 21, X = (lo) => 30 + (lo + 76) * k, Y = (la) => 20 + (7 - la) * k;
  const W = 30 + 44 * k, H = 20 + 42 * k;
  const P = (p) => [X(p[0]), Y(p[1])];
  const d = (rings, close = true) => rings.map((r) => `M${r.map((p) => P(p).map(f).join(" ")).join("L")}${close ? "Z" : ""}`).join("");
  const col = { eq: "#5fa873", gr: "#dfe38a", sw: "#5b8fb9", de: "#b6d79a", th: "#e0b27a", te: "#9ccfc0" };
  const C = geo.countries, biome = (pts, c) => {
    const q = pts.map(P), n = q.length;
    const s = q.map((p, i) => { const a = q[(i + n - 1) % n], b = q[(i + 1) % n], e = q[(i + 2) % n]; return `C${f(p[0] + (b[0] - a[0]) / 6)} ${f(p[1] + (b[1] - a[1]) / 6)} ${f(b[0] - (e[0] - p[0]) / 6)} ${f(b[1] - (e[1] - p[1]) / 6)} ${f(b[0])} ${f(b[1])}`; }).join("");
    return `<path d="M${q[0].map(f).join(" ")}${s}Z" fill="${c}" stroke="#ffffff" stroke-width="1.5"/>`;
  };
  // Generalised vegetation belts, after the printed map.
  const grass = [[-63, -14.5], [-58, -11], [-52, -12], [-49.5, -8], [-47.5, -3.5], [-44, -1], [-41.5, -2], [-43, -8], [-43.5, -14], [-44, -19], [-48, -22], [-51, -24], [-54, -24], [-60, -24], [-62, -18]];
  const decid = [[-32, -2], [-37, -5], [-43, -12], [-46, -18], [-52, -21], [-58, -24], [-60, -33], [-50, -36], [-36, -28], [-31, -12]];
  const thorn = [[-41.5, -2.2], [-43.2, -8], [-43.6, -14], [-41.5, -15.5], [-39.2, -12.5], [-37, -9], [-36, -5], [-37, -1]];
  const temper = [[-59, -29], [-54, -29.2], [-50.2, -30], [-50, -35], [-59, -35]];
  const swamp = [[-58.2, -16.2], [-55.6, -16.4], [-55, -19], [-55.6, -21.6], [-58.3, -22]];
  const river = (pts, name, at, r = 0) => `<path d="${d(pts, false)}" fill="none" stroke="#2563a8" stroke-width="2"/>` + (name ? text(name, X(at[0]), Y(at[1]), { s: 14, i: 1, r, c: "#123a63", halo: 1 }) : "");
  const rv = (n) => geo.rivers[Object.keys(geo.rivers).find((x) => x.normalize("NFD").replace(/[^A-Za-z ]/g, "").startsWith(n))];
  const beast = (body, lo, la, name, dy = 34) => `<g transform="translate(${X(lo)} ${Y(la)})">${body}</g>` + text(name, X(lo), Y(la) + dy, { s: 14, b: 1, halo: 1 });
  const croc = path("M-46 6C-34 -2 -22 -8 -6 -8H10C18 -8 20 -12 26 -10L50 -2L50 3L24 6C10 10 -14 10 -24 6C-34 6 -40 8 -46 6Z", { fill: "#3f6212", w: 1.5 }) + path("M-26 -4l4 -6l4 5l4 -6l4 5l4 -6l4 5l4 -6l4 5", { w: 1.5 }) + path("M-14 9l-4 8M10 9l4 8", { w: 4, c: "#3f6212" }) + circ([26, -6], 1.6, { fill: "white", w: 1 });
  const tam = path("M8 14C26 18 30 2 20 -4", { c: "#b45309", w: 4 }) + `<ellipse cx="0" cy="10" rx="10" ry="14" fill="#d97706" stroke="${INK}" stroke-width="1.5"/>` + circ([0, -12], 13, { fill: "#d97706", w: 1.5 }) + circ([0, -11], 7, { fill: "#fde68a", w: 1 }) + circ([-3, -12], 1.2, { fill: INK, w: 1 }) + circ([3, -12], 1.2, { fill: INK, w: 1 });
  const snake = path("M-26 12C-10 0 -6 20 6 10S18 -6 6 -8S-10 -12 0 -18", { c: "#4d7c0f", w: 6 }) + circ([2, -18], 4.5, { fill: "#4d7c0f", w: 1 });
  const flam = path("M-3 30V6M5 30V6", { c: "#be185d", w: 2.5 }) + `<ellipse cx="0" cy="0" rx="16" ry="9" fill="#f9a8d4" stroke="#be185d" stroke-width="1.5"/>` + path("M14 -3C26 -14 8 -20 16 -30", { c: "#be185d", w: 4 }) + circ([17, -31], 4, { fill: "#f9a8d4", c: "#be185d", w: 1.5 }) + line([20, -30], [25, -25], { w: 3 });
  const key = [["Equatorial Forests", col.eq], ["Tropical Grasslands", col.gr], ["Swampy Lands", col.sw], ["Hot Deciduous Forests", col.de], ["Thorny Shrubs", col.th], ["Temperate Grasslands", col.te]];
  const lx = 36, ly = H - 250;
  await save("geog22-brazil-wildlife", W, H, `<rect width="${W}" height="${H}" fill="#e0f2fe"/><defs><clipPath id="br"><path d="${d(C.BRA)}"/></clipPath></defs>`
    + Object.entries(C).filter(([n]) => n !== "BRA").map(([, r]) => `<path d="${d(r)}" fill="#f3f4f6" stroke="#9ca3af" stroke-width="1"/>`).join("")
    + `<g clip-path="url(#br)"><rect width="${W}" height="${H}" fill="${col.eq}"/>${biome(decid, col.de)}${biome(grass, col.gr)}${biome(thorn, col.th)}${biome(temper, col.te)}${biome(swamp, col.sw)}</g><path d="${d(C.BRA)}" fill="none" stroke="${INK}" stroke-width="2"/>`
    + river(rv("Amazonas"), "Amazon R.", [-58.5, -1.9], 0) + river(rv("Negro"), "Negro R.", [-65.5, 1.3]) + river(rv("Xingu"), "Xingu R.", [-51.2, -6.3], -80) + river(rv("S"), "Sao Francisco R.", [-42, -11.3], -48) + river(rv("Paraguay"), "Paraguay R.", [-59.4, -19.5], -85) + river(rv("Parana"), "Parana R.", [-53.6, -22.8], -42)
    + text("AMAZON RIVER BASIN", X(-61), Y(-4.6), { s: 23, b: 1 }) + text("Savanna", X(-47.2), Y(-14.5), { s: 21 }) + text("Caatinga", X(-40), Y(-7.6), { s: 18, r: -50 }) + text("Pantanal", X(-54.6), Y(-20.9), { s: 19, b: 1, halo: 1 }) + text("Pampas", X(-54), Y(-31), { s: 18, b: 1 })
    + text("Marajo Island", X(-44.2), Y(1.4), { s: 16, b: 1 }) + line([X(-46.8), Y(1)], [X(-49.2), Y(-0.6)], { w: 1.6 })
    + text("North Atlantic Ocean", X(-41), Y(4.4), { s: 19, i: 1, c: "#1e5a8a" }) + text("South Atlantic Ocean", X(-38.5), Y(-27), { s: 19, i: 1, c: "#1e5a8a", r: -50 })
    + beast(tam, -54.3, 0, "Tamarin", 38) + beast(croc, -56.8, -17, "Crocodile", 27) + beast(snake, -65, -7.8, "Anaconda", 30) + beast(flam, -52.2, -27.2, "Flamingo", 46)
    + icon("bird", X(-57), Y(-8.2), 46, { fill: "#fca5a5", w: 1.3 }) + text("Macaw", X(-57), Y(-8.2) + 38, { s: 14, b: 1, halo: 1 })
    + `<g transform="translate(${f(X(-44.5))} ${f(Y(-27.5))})">${path("M-30 -8L-22 0L-30 9L-16 3C-4 10 14 8 24 0L48 -2L24 -4C16 -9 4 -9 0 -8L-4 -18L-10 -6L-16 -3Z", { fill: "#93c5fd", w: 1.5 })}${circ([18, -3], 1.6, { fill: INK, w: 1 })}</g>` + text("Swordfish", X(-44.5), Y(-27.5) + 38, { s: 14, b: 1 })
    + `<rect x="20" y="${ly - 110}" width="262" height="346" rx="10" fill="white" stroke="${INK}" stroke-width="1.5"/>` + text("Brazil", 151, ly - 76, { s: 24, b: 1 }) + text("Forest And Wildlife", 151, ly - 48, { s: 22, b: 1 })
    + key.map(([n, c], i) => `<rect x="${lx}" y="${ly + i * 32 - 20}" width="38" height="22" fill="${c}" stroke="${INK}" stroke-width="1"/>` + text(n, lx + 50, ly + i * 32 - 2, { a: "start", s: 18 })).join("")
    + line([X(-76) + 10, 96], [X(-76) + 10, 40], { arrow: true }) + text("N", X(-76) + 10, 32, { s: 20, b: 1 })
    + line([40, ly + 196], [40 + (800 / 111.3) * k, ly + 196], { w: 3 }) + text("0", 40, ly + 218, { s: 14 }) + text("400", 40 + (400 / 111.3) * k, ly + 218, { s: 14 }) + text("800 km", 46 + (800 / 111.3) * k, ly + 218, { s: 14 })
    + `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" fill="none" stroke="${INK}" stroke-width="2"/>`, 1.2);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  await loadIcons(["sun", "trees", "tractor", "wheat", "factory", "flask-conical", "hexagon", "fuel", "car", "truck", "plane", "bird"]);
  await Promise.all([chords(), triangle(), tangents(), kepler(), generator(), symbols(), stemCells(), biofuel(), boxes(), cyanide(), lifeExpectancy(), horses(), brazil()]);
}
