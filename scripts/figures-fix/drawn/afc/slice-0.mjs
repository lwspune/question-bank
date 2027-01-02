/** AFCAT: Venn diagrams, areas and pie charts (PICTURES_SPEC.md). */
import { writeFileSync } from "node:fs";
import { line, head, poly, path, rect, circ, oval, dot, text, hatch, save, arc } from "./afc-kit.mjs";

// ---- option rows: what each of (a) to (d) shows ---------------------------
const T = {
  nest3: [[75, 75, 62], [75, 75, 42], [75, 75, 21]],
  nest4: [[75, 75, 64], [75, 75, 49], [75, 75, 34], [75, 75, 19]],
  two: [[75, 75, 62], [46, 75, 20], [104, 75, 20]],
  twoOver: [[75, 75, 62], [59, 75, 27], [93, 75, 27]],
  sep3: [[40, 48, 25], [110, 48, 25], [75, 108, 25]],
  pair1: [[52, 75, 42], [52, 75, 20], [122, 75, 20]],
  three: [[50, 53, 37], [100, 53, 37], [75, 97, 37]],
  chain3: [[35, 75, 29], [75, 75, 29], [115, 75, 29]],
  chain4: [[27, 75, 21], [59, 75, 21], [91, 75, 21], [123, 75, 21]],
  lens: [[50, 75, 42], [100, 75, 42], [75, 75, 9]],
  cutBoth: [[58, 75, 50], [58, 75, 27], [102, 75, 33]],
  cutOuter: [[54, 75, 45], [44, 75, 20], [110, 75, 30]],
  over2sep: [[33, 75, 25], [67, 75, 25], [123, 75, 20]],
  flank: [[75, 75, 43], [32, 75, 20], [118, 75, 20]],
  pairs2: [[38, 75, 33], [38, 75, 14], [112, 75, 33], [112, 75, 14]],
  pairChain: [[45, 62, 36], [45, 62, 15], [88, 88, 20], [118, 88, 20]],
  oneInOneCut: [[70, 75, 50], [62, 107, 18], [118, 62, 18]],
  touchSep: [[56, 75, 48], [86, 75, 18], [129, 75, 18]],
};
const KEY = { N: "nest3", W: "two", O: "twoOver", S: "sep3", P: "pair1", T: "three", C: "chain3", L: "lens", B: "cutBoth", U: "cutOuter", V: "over2sep" };
const R = {
  120: "CNWP", 121: "CNWP", 123: "PCOW", 124: "BCWV", 125: "VSNC", 126: "VWTC", 128: "WCBV", 130: "NWCT",
  131: "CWPS", 132: "PSCN", 133: "CWNP", 134: "TOCW", 135: "WOPV", 201: "OPUC", 202: "OPUC", 203: "UOSN", 204: "PUNS", 205: "TLNS",
  209: "WSNU", 210: "SWNC", 211: "UNPS", 212: "OSWP", 213: "BSPT", 214: "PCSW", 215: "CTNW", 216: "TCWN", 217: "TOCB", 218: "WPCS",
  219: "TCWN", 220: "WPTB", 221: "WSPT", 222: "BSNP", 223: "WPTB", 224: "PCWS", 225: "WPUO", 226: "WPTB", 227: "WSPV",
};
for (const k of [101, 102, 103, 104, 105, 106, 108, 109, 110, 111, 112, 113]) R[k] = "NWSP";
for (const k of [116, 117, 118, 119]) R[k] = "WLNT";
const rows = Object.fromEntries(Object.entries(R).map(([k, v]) => [k, [...v].map((c) => KEY[c])]));
rows[127] = ["flank", "two", "oneInOneCut", "touchSep"];
rows[129] = ["nest3", "over2sep", "sep3", "three"];
rows[206] = ["pairChain", "nest4", "pairs2", "chain4"];
rows[207] = ["over2sep", "nest3", "twoOver", "flank"];
rows[208] = ["flank", "two", "nest3", "pair1"];
const V = (k) => `reasoning-venn-diagrams__book-01-${k}`;
const row = (cells) => cells.map((b, i) => `<g transform="translate(${10 + i * 170} 6)">${b}</g>` + text(`(${"abcd"[i]})`, 85 + i * 170, 166, { s: 17 })).join("");
writeFileSync(new URL("./.text/venn-rows.json", import.meta.url), JSON.stringify(rows));
for (const [k, r] of Object.entries(rows)) await save(V(k), 690, 182, row(r.map((t) => T[t].map((c) => circ(...c)).join(""))));

const box = rect(4, 28, 142, 94);
await save(V(114), 690, 182, row([
  T.three.map((c) => circ(...c)).join(""),
  box + circ(56, 75, 31) + circ(94, 75, 31),
  box + circ(42, 75, 25) + circ(108, 75, 25),
  rect(6, 72, 56, 50) + poly([[75, 18], [33, 94], [117, 94]]) + circ(115, 92, 30),
]));
await save(V(122), 690, 182, row([
  circ(38, 75, 26) + oval(108, 75, 38, 32), oval(75, 75, 60, 40) + oval(75, 75, 37, 22),
  circ(54, 75, 36) + circ(96, 75, 36), text("None of these", 75, 75, { s: 18 }),
]));

// ---- labelled Venn diagrams ------------------------------------------------
const tx = (arr, s = 17) => arr.map(([t, x, y, a]) => text(t, x, y, { s, a })).join("");
await save(V(136), 520, 290,
  circ(190, 95, 80) + circ(290, 95, 80) + circ(240, 185, 80)
  + tx([["B", 160, 75], ["A", 322, 75], ["D", 240, 72], ["G", 240, 126], ["E", 196, 150], ["F", 284, 150], ["C", 240, 222]])
  + line(148, 72, 104, 66, { arrow: "end" }) + line(334, 68, 384, 48, { arrow: "end" }) + line(252, 224, 350, 238, { arrow: "end" })
  + tx([["Graduates", 99, 64, "end"], ["Post graduates", 389, 45, "start"], ["Officers", 355, 240, "start"]]));
await save(V(137), 600, 200,
  circ(185, 100, 82) + oval(315, 100, 122, 82) + poly([[193, 100], [372, 42], [372, 158]])
  + tx([["A", 150, 100], ["B", 230, 66], ["D", 230, 134], ["E", 249, 100], ["F", 325, 100], ["C", 406, 100], ["Educated", 96, 100, "end"], ["Employed", 448, 50, "start"], ["Confirmed in job", 448, 166, "start"]])
  + line(372, 140, 443, 164));
await save(V(138), 560, 350,
  poly([[245, 12], [150, 180], [340, 180]]) + rect(250, 78, 150, 155) + circ(325, 213, 106) + rect(312, 254, 150, 64)
  + tx([["G", 212, 140], ["F", 268, 96], ["H", 358, 92], ["E", 288, 150], ["D", 340, 206], ["C", 250, 256], ["B", 342, 287], ["A", 444, 287]])
  + line(236, 54, 148, 54, { arrow: "end" }) + line(382, 112, 466, 112, { arrow: "end" }) + line(425, 200, 480, 200, { arrow: "end" }) + line(328, 287, 168, 287, { arrow: "end" })
  + tx([["Cyclists", 143, 54, "end"], ["Lawyers", 471, 112, "start"], ["Men", 485, 200, "start"], ["Post-graduates", 163, 287, "end"]]));
await save(V(139), 460, 300,
  circ(180, 100, 85) + circ(272, 100, 85) + circ(226, 185, 85)
  + tx([["1", 142, 78], ["2", 226, 66], ["6", 312, 78], ["3", 226, 128], ["4", 172, 160], ["5", 280, 160], ["7", 226, 222], ["Indian", 88, 100, "end"], ["Leader", 364, 100, "start"], ["Singers", 312, 220, "start"]]));
await save(V(140), 420, 372,
  [[150, 126], [270, 126], [150, 246], [270, 246]].map(([x, y]) => circ(x, y, 120)).join("")
  + tx([["P", 20, 60], ["Q", 400, 60], ["R", 20, 312], ["S", 400, 312], ["10", 92, 82], ["11", 210, 90], ["1", 328, 82], ["9", 84, 186], ["7", 210, 178], ["2", 336, 186], ["8", 172, 222], ["6", 248, 222], ["4", 92, 290], ["5", 210, 286], ["3", 328, 290]]));

// ---- areas -------------------------------------------------------------------
const A = (k) => `area-and-perimeter__book-01-${k}`;
const pt = (x, y, r, d) => [x + r * Math.cos((d * Math.PI) / 180), y - r * Math.sin((d * Math.PI) / 180)];
const P = (...p) => p.map((v) => v.toFixed(1)).join(" ");
const both = { arrow: "both", w: 1.2 };
{
  const o = [40, 210], r = 340, b = pt(...o, r, 30), m = pt(...o, r / 2, 30);
  await save(A(126), 430, 260,
    hatch(`M${P(o[0] + r / 2, o[1])}L${P(o[0] + r, o[1])}A${r} ${r} 0 0 0 ${P(...b)}L${P(...m)}A${r / 2} ${r / 2} 0 0 1 ${P(o[0] + r / 2, o[1])}Z`, 7, 60)
    + line(...o, o[0] + r, o[1]) + line(...o, ...b) + arc(...o, 48, 0, 30)
    + line(...o.map((v, i) => v + [-9, -15.6][i]), ...m.map((v, i) => v + [-9, -15.6][i]), both) + line(o[0], 232, o[0] + r, 232, both)
    + text("3.5 cm", o[0] + 50, o[1] - 72, { r: -30, s: 17 }) + text("7 cm", 210, 248, { s: 17 }) + text("30°", 110, 193, { s: 17 })
    + text("A", 24, 210, { i: true, s: 18 }) + text("B", 394, 210, { i: true, s: 18 }) + text("C", b[0] + 12, b[1] - 8, { i: true, s: 18 }));
}
{
  const c = [200, 150], r = 120, a = pt(...c, r, 120), q = pt(...c, r, 240), b = [c[0] - r, c[1]];
  await save(A(131), 350, 300, circ(...c, r) + poly([a, b, q, c]) + line(...b, ...c) + line(...a, ...q)
    + poly([[140, 162], [152, 162], [152, 150]], { open: true })
    + [["A", a[0] - 6, a[1] - 14], ["B", b[0] - 14, 150], ["C", q[0] - 6, q[1] + 15], ["O", 216, 150], ["P", 129, 138]].map(([t, x, y]) => text(t, x, y, { i: true, s: 18 })).join(""));
}
await save(A(132), 220, 300, hatch("M40 34L110 34L40 264Z", 6, 0) + hatch("M180 34L110 34L180 264Z", 6, 0) + rect(40, 34, 140, 230) + line(110, 34, 40, 264) + line(110, 34, 180, 264)
  + [["A", 32, 18], ["P", 110, 18], ["D", 188, 18], ["B", 30, 278], ["C", 190, 278]].map(([t, x, y]) => text(t, x, y, { i: true, s: 18 })).join(""));
await save(A(133), 400, 210, rect(110, 40, 180, 126) + path("M110 40A63 63 0 0 0 110 166") + path("M290 40A63 63 0 0 1 290 166")
  + text("20 m", 200, 22, { s: 18 }) + text("14 m", 138, 103, { s: 18 }) + [["A", 110, 22], ["B", 290, 22], ["C", 110, 186], ["D", 290, 186]].map(([t, x, y]) => text(t, x, y, { i: true, s: 18 })).join(""));
{
  const y = 190, x = 30, u = 20; // AB = 4, BC = 14
  const B = x + 4 * u, C = x + 18 * u, h = Math.sqrt(4 * 14) * u;
  await save(A(134), 430, 222, hatch(`M${x} ${y}A${9 * u} ${9 * u} 0 0 1 ${C} ${y}A${7 * u} ${7 * u} 0 0 0 ${B} ${y}A${2 * u} ${2 * u} 0 0 0 ${x} ${y}Z`, 8, 60)
    + line(x, y, C, y) + line(B, y, B, y - h)
    + [["A", x, y + 18], ["B", B, y + 18], ["C", C, y + 18], ["D", B - 8, y - h - 12]].map(([t, a, b]) => text(t, a, b, { i: true, s: 18 })).join(""));
}
{
  const u = 30, x = 50, y = 44; // 5 m x 1 m bar on a 1 m wide stem, 8 m in all
  const d = `M${x} ${y}H${x + 5 * u}V${y + u}H${x + 3 * u}V${y + 8 * u}H${x + 2 * u}V${y + u}H${x}Z`;
  await save(A(135), 320, 330, hatch(d, 7, 45) + line(x + 2 * u, y + u, x + 3 * u, y + u) + line(x, 28, x + 5 * u, 28, both) + text("5 m", x + 2.5 * u, 13, { s: 17 })
    + line(x + 5 * u + 12, y, x + 5 * u + 12, y + u, { ...both, h: 6 }) + text("1 m", x + 5 * u + 34, y + 15, { s: 17 })
    + line(268, y, 268, y + 8 * u, both) + text("8 m", 292, y + 4 * u, { s: 17 }) + line(x + 2 * u, y + 8 * u + 14, x + 3 * u, y + 8 * u + 14, { ...both, h: 6 }) + text("1 m", x + 2.5 * u, y + 8 * u + 31, { s: 17 }));
}
{
  const x = 34, y = 190, r = 160;
  await save(A(136), 400, 300, hatch(`M${x} ${y}A${r} ${r} 0 0 1 ${x + 2 * r} ${y}A${r / 2} ${r / 2} 0 0 1 ${x + r} ${y}A${r / 2} ${r / 2} 0 0 0 ${x} ${y}Z`, 7, 0) + line(x, y, x + 2 * r, y)
    + dot(x + r, y - r, 3) + dot(x + r / 2, y - r / 2, 3) + dot(x + 1.5 * r, y + r / 2, 3)
    + [["A", x - 4, y + 16], ["B", x + r - 12, y + 16], ["C", x + 2 * r + 16, y], ["R", x + r, y - r - 15], ["P", x + r / 2, y - r / 2 + 17], ["Q", x + 1.5 * r, y + r / 2 + 16]].map(([t, a, b]) => text(t, a, b, { i: true, s: 18 })).join(""));
}
await save(A(137), 300, 300, hatch("M10 150A140 140 0 0 0 290 150A70 70 0 0 1 150 150A70 70 0 0 1 10 150Z", 7, -45) + circ(150, 150, 140) + circ(80, 150, 70) + circ(220, 150, 70));
{
  const u = 80, M = [200, 210], h = Math.sqrt(3) * u;
  await save(A(140), 400, 290, rect(M[0] - u, M[1] - 2 * u, 2 * u, 2 * u) + arc(...M, 2 * u, 0, 180) + poly([[M[0] - u, M[1] - h], M, [M[0] + u, M[1] - h]])
    + arc(...M, 34, 60, 120) + poly([[M[0] - u, M[1] - 14], [M[0] - u + 14, M[1] - 14], [M[0] - u + 14, M[1]]], { open: true }) + line(M[0] - u, 252, M[0] + u, 252, both) + text("2", M[0], 270, { s: 18 })
    + text("θ", M[0], M[1] - 48, { s: 18 })
    + [["D", 108, 38], ["N", 200, 34], ["C", 292, 38], ["E", 108, 102], ["F", 292, 102], ["A", 104, 222], ["B", 296, 222], ["M", 200, 228], ["r", 148, 142], ["r", 252, 142]].map(([t, x, y]) => text(t, x, y, { i: true, s: 18 })).join(""));
}

// ---- pie charts ---------------------------------------------------------------
const pie = (parts, start) => {
  let a = start;
  return circ(170, 170, 155) + parts.map(([t, d, rl, rd]) => {
    const m = a + d / 2, e = pt(170, 170, 155, a), l = pt(170, 170, rl, m), g = rd && pt(170, 170, rd, m);
    a += d;
    return line(170, 170, ...e) + (rd ? text(t, ...l, { s: 17 }) + text(`${d}°`, ...g, { s: 16 }) : [...t.split("|"), `${d}°`].map((s, i, z) => text(s, l[0], l[1] + (i - (z.length - 1) / 2) * 20, { s: 17 })).join(""));
  }).join("");
};
await save("statistics__book-01-111", 340, 340, pie([["English", 63, 100], ["Mathematics", 90, 92], ["Hindi", 60, 100], ["Science", 75, 100], ["Social|Science", 72, 102]], 0));
for (const k of [153, 154, 155]) await save(`statistics__book-01-${k}`, 340, 340, pie([["Sugar", 40, 108, 54], ["Wheat", 70, 112, 48], ["Rice", 110, 108, 42], ["Others", 140, 90, 40]], 0));
