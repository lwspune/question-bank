/**
 * Picture batch 1 (2027-01-02): the last eight figures cut from Target
 * Publications' edition of the March 2022 SSC papers, redrawn.
 *
 *   node scripts/figures-fix/drawn/batch1-ssc-2022.mjs
 *
 * The geometry is drawn to scale from each question's own numbers.
 */
import { BLUE, INK, PALE, circ, line, lines, mix, path, polar, poly, save, text } from "./svg-kit.mjs";

const tickAcross = (a, b, t) => {
  const p = mix(a, b, t), d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [-(b[1] - a[1]) / d, (b[0] - a[0]) / d];
  return line([p[0] - 8 * n[0], p[1] - 8 * n[1]], [p[0] + 8 * n[0], p[1] + 8 * n[1]]);
};
const meet = (p, q, r, s) => {
  const d = (p[0] - q[0]) * (r[1] - s[1]) - (p[1] - q[1]) * (r[0] - s[0]);
  return mix(p, q, ((p[0] - r[0]) * (r[1] - s[1]) - (p[1] - r[1]) * (r[0] - s[0])) / d);
};

async function rightIsosceles() {
  const A = [60, 50], B = [60, 300], C = [310, 300];
  await save("b1-geo22-right-isosceles", 370, 350, poly([A, B, C]) + poly([[60, 278], [82, 278], [82, 300]], { open: true, w: 2 })
    + text("A", 60, 36) + text("B", 42, 326) + text("C", 328, 326));
}
async function crossedTriangles() {
  // AP/CP = BP/DP = 2/3, so AB is parallel to CD
  const P = [160, 210], A = [60, 160], B = [60, 330];
  const past = (q) => [P[0] + 1.5 * (P[0] - q[0]), P[1] + 1.5 * (P[1] - q[1])];
  const C = past(A), D = past(B);
  await save("b1-geo22-crossed-triangles", 370, 380, poly([A, C, D, B]) + text("A", 42, 156) + text("B", 42, 350) + text("C", C[0] + 20, C[1] + 14) + text("D", D[0] + 20, D[1] + 4) + text("P", P[0], P[1] + 36));
}
async function rectangle() {
  const k = 36, D = [50, 50], A = [50 + 12 * k, 50], B = [A[0], 50 + 5 * k], C = [50, B[1]]; // AB = 5, BC = 12
  await save("b1-geo22-rectangle", 540, 290, poly([A, B, C, D]) + line(A, C) + text("D", 32, 46) + text("A", A[0] + 18, 46) + text("B", B[0] + 18, B[1] + 22) + text("C", 32, C[1] + 22));
}
async function secants() {
  const c = [370, 180], r = 130, D = polar(c, r, 52.5), E = polar(c, r, -52.5), A = polar(c, r, 180 - 23.5), C = polar(c, r, 180 + 23.5);
  const B = meet(D, A, E, C); // arcs of 105 and 47 degrees, so angle DBE is 29
  await save("b1-geo22-secants", 560, 360, circ(c, r) + line(B, mix(B, D, 1.16), { arrow: true }) + line(B, mix(B, E, 1.16), { arrow: true })
    + line([c[0] - r - 7, 180], [c[0] - r + 7, 180]) + line([c[0] + r - 7, 180], [c[0] + r + 7, 180])
    + text("B", B[0] - 16, 188) + text("A", A[0] - 10, A[1] - 14) + text("C", C[0] - 10, C[1] + 32) + text("D", D[0] - 10, D[1] - 16) + text("E", E[0] - 10, E[1] + 34) + text("Y", c[0] - r - 22, 188) + text("X", c[0] + r + 24, 188));
}
async function parallelogram() {
  const A = [110, 50], D = [500, 50], B = [60, 280], C = [450, 280], P = mix(C, D, 0.5), X = meet(A, C, B, P);
  await save("b1-geo22-parallelogram", 560, 330, poly([A, B, C, D]) + line(A, C) + line(B, P) + tickAcross(C, D, 0.25) + tickAcross(C, D, 0.75)
    + text("A", 94, 44) + text("D", 518, 44) + text("B", 42, 302) + text("C", 462, 308) + text("P", P[0] + 20, P[1] + 10) + text("X", X[0] + 2, X[1] + 34));
}
async function leftHand() {
  // Thumb up, forefinger away to the right, middle finger towards us: a LEFT hand.
  const limbs = [["M200 300L120 480", 84], ["M222 268L206 304", 104], ["M220 236L222 112", 42], ["M240 236L372 180", 36], ["M246 268L388 292", 36], ["M240 312L306 326", 32], ["M226 346L290 354", 32]];
  const skin = "#fcd9b8", ink = (d, w) => path(d, { w: w + 5 }), fill = (d, w) => path(d, { w, c: skin });
  const o = [222, 250], arrow = (to) => line(o, to, { arrow: true, c: BLUE, w: 3.5 });
  await save("b1-sci22-left-hand", 700, 440, limbs.map(([d, w]) => ink(d, w)).join("") + limbs.map(([d, w]) => fill(d, w)).join("") + path("M262 334L304 343", { w: 2 })
    + path("M212 104Q222 96 232 104", { w: 1.8 }) + path("M376 170Q386 172 384 184", { w: 1.8 })
    + arrow([222, 62]) + arrow([430, 156]) + arrow([440, 302]) + poly([[222, 226], [244, 217], [244, 241]], { open: true, w: 2 })
    + text("Force of the conductor", 222, 42, { s: 23 })
    + `<rect x="500" y="120" width="160" height="58" fill="white" stroke="${INK}" stroke-width="2.5"/>` + line([442, 150], [494, 149], { dash: "5 5", w: 1.8 }) + text("A", 580, 208)
    + `<rect x="500" y="274" width="160" height="58" fill="white" stroke="${INK}" stroke-width="2.5"/>` + line([452, 303], [494, 303], { dash: "5 5", w: 1.8 }) + text("B", 580, 362));
}
async function laughterClub() {
  const person = (x, y, k, { shirt, skin, hair, trousers, lean = 0, glasses, old }) => `<g transform="translate(${x} ${y}) scale(${k}) rotate(${lean})">`
    + path("M-26 66L-62 -2L-50 -66M26 66L62 -2L50 -66", { c: INK, w: 24 }) + path("M-26 66L-62 -2L-50 -66M26 66L62 -2L50 -66", { c: skin, w: 20 })
    + path("M-28 62L-50 24M28 62L50 24", { c: INK, w: 32 }) + path("M-28 62L-50 24M28 62L50 24", { c: shirt, w: 28 })
    + [-1, 1].map((s) => path(`M${s * 50} -66l${s * -10} -20M${s * 50} -66l${s * -2} -25M${s * 50} -66l${s * 7} -23M${s * 50} -66l${s * 16} -14`, { c: INK, w: 9 }) + path(`M${s * 50} -66l${s * -10} -20M${s * 50} -66l${s * -2} -25M${s * 50} -66l${s * 7} -23M${s * 50} -66l${s * 16} -14`, { c: skin, w: 6 })).join("")
    + path("M-36 190V74Q-36 46 0 46Q36 46 36 74V190Z", { fill: shirt }) + path("M-34 190H34V262H6V214H-6V262H-34Z", { fill: trousers })
    + path("M-10 30H10V52H-10Z", { fill: skin, w: 2 }) + circ([0, 4], 32, { fill: skin })
    + (old ? path("M-32 0Q-40 -18 -26 -24M32 0Q40 -18 26 -24", { c: hair, w: 10 }) : path("M-33 2Q-36 -36 0 -37Q36 -36 33 2Q24 -18 0 -19Q-24 -18 -33 2Z", { fill: hair, w: 2 }))
    + path("M-19 -1q6 -8 12 0M7 -1q6 -8 12 0", { w: 3 }) + path("M-16 9Q0 13 16 9Q14 29 0 29Q-14 29 -16 9Z", { fill: "#7f1d1d", w: 2 }) + path("M-13 10.5Q0 14 13 10.5L11 15Q0 18 -11 15Z", { fill: "white", c: "white", w: 1 })
    + (glasses ? circ([-13, -3], 9, { w: 2 }) + circ([13, -3], 9, { w: 2 }) + line([-4, -3], [4, -3], { w: 2 }) : "")
    + "</g>";
  const tree = (x, y) => `<rect x="${x - 9}" y="${y}" width="18" height="80" fill="#92633a"/>` + [[-34, 0], [34, 0], [0, -34], [-20, -18], [22, -20], [0, 4]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="36" fill="#86c98f"/>`).join("");
  const s = { a: "#fca5a5", b: "#fde68a", c: "#bfdbfe", d: "#ddd6fe", e: "#a7f3d0" };
  await save("b1-sci22-laughter-club", 820, 560, `<rect width="820" height="560" fill="#e0f2fe"/><path d="M0 330Q200 285 420 318T820 300V560H0Z" fill="#bbe5b3"/>`
    + tree(96, 226) + tree(420, 190) + tree(736, 222)
    + person(250, 236, 0.92, { shirt: s.d, skin: "#d9a577", hair: "#1f2937", trousers: "#475569" }) + person(560, 236, 0.92, { shirt: s.b, skin: "#e3b38a", hair: "#e5e7eb", trousers: "#57534e", old: true })
    + person(112, 290, 1, { shirt: s.a, skin: "#c98f62", hair: "#1f2937", trousers: "#374151", lean: -4 }) + person(405, 296, 1, { shirt: s.c, skin: "#dba97c", hair: "#d1d5db", trousers: "#334155", old: true, glasses: true }) + person(702, 290, 1, { shirt: s.e, skin: "#c68b5e", hair: "#292524", trousers: "#3f3f46", lean: 4, glasses: true })
    + `<rect x="1" y="1" width="818" height="558" fill="none" stroke="${INK}" stroke-width="2"/>`, 1.3);
}
async function evolutionChart() {
  const box = (x, y, t, o = {}) => `<rect x="${x}" y="${y}" width="210" height="84" rx="6" fill="${o.fill ?? "white"}" stroke="${INK}" stroke-width="2.5"/>` + (t ? lines(t, x + 105, y + (t.length > 1 ? 36 : 49), { s: 21, b: o.b }) : "");
  const go = (a, b) => line(a, b, { arrow: true });
  await save("b1-sci22-evolution-chart", 800, 470, box(295, 193, ["Evidences of", "Evolution"], { fill: PALE, b: true })
    + box(20, 30, ["Morphological"]) + box(295, 20) + box(570, 30) + box(20, 356, ["Similarities in", "bone structure"]) + box(295, 366) + box(570, 356)
    + go([310, 193], [214, 122]) + go([400, 193], [400, 110]) + go([490, 193], [586, 122]) + go([310, 277], [214, 350]) + go([400, 277], [400, 360]) + go([490, 277], [586, 350]));
}

await Promise.all([rightIsosceles(), crossedTriangles(), rectangle(), secants(), parallelogram(), leftHand(), laughterClub(), evolutionChart()]);
