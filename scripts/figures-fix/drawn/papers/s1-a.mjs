import { start, save, line, poly, path, rect, circ, dot, head, text, F, INK, BLUE, GREY } from "./kit.mjs";

// atoms: {key:[x,y,letter]}, bonds: [a,b,order]
const mol = (atoms, bonds, fs, trim = fs * 0.6) => {
  let s = "";
  for (const [a, b, k = 1] of bonds) {
    const A = atoms[a], B = atoms[b], d = Math.hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / d, uy = (B[1] - A[1]) / d, z = fs * 0.22;
    for (let i = 0; i < k; i++) { const e = (i - (k - 1) / 2) * z; s += line(A[0] + ux * trim - uy * e, A[1] + uy * trim + ux * e, B[0] - ux * trim - uy * e, B[1] - uy * trim + ux * e); }
  }
  for (const [x, y, t] of Object.values(atoms)) s += text(t, x, y, { s: fs });
  return s;
};

const butanes = () => {
  const a = {}, b = [];
  [66, 113, 161, 211].forEach((x, i) => { a["c" + i] = [x, 114, "C"]; a["t" + i] = [x, 66, "H"]; a["b" + i] = [x, 162, "H"]; b.push(["c" + i, "t" + i], ["c" + i, "b" + i]); if (i) b.push(["c" + (i - 1), "c" + i]); });
  a.l = [19, 114, "H"]; a.r = [262, 114, "H"]; b.push(["l", "c0"], ["c3", "r"]);
  const m = { h: [475, 104, "H"], c1: [520, 104, "C"], t1: [520, 57, "H"], b1: [520, 153, "H"], c2: [569, 104, "C"], b2: [569, 153, "H"],
    cu: [611, 71, "C"], ut: [611, 23, "H"], u1: [658, 51, "H"], u2: [658, 87, "H"], cl: [611, 137, "C"], lb: [611, 187, "H"], l1: [658, 121, "H"], l2: [658, 157, "H"] };
  const mb = [["h", "c1"], ["c1", "t1"], ["c1", "b1"], ["c1", "c2"], ["c2", "b2"], ["c2", "cu"], ["c2", "cl"], ["cu", "ut"], ["cu", "u1"], ["cu", "u2"], ["cl", "lb"], ["cl", "l1"], ["cl", "l2"]];
  return mol(a, b, 30) + mol(m, mb, 30);
};

start("b2000", 680, 202, { sw: 2 });
await save(butanes());

start("b2001", 488, 247, { sw: 2 });
{
  const a = { c0: [112, 73, "C"], c1: [157, 104, "C"], c2: [157, 148, "C"], c3: [114, 181, "C"], c4: [68, 148, "C"], c5: [68, 104, "C"],
    h0: [112, 22, "H"], h1: [204, 104, "H"], h2: [187, 188, "H"], h3: [112, 233, "H"], h4: [38, 188, "H"], h5: [25, 104, "H"] };
  const b = [["c0", "c1"], ["c1", "c2", 2], ["c2", "c3"], ["c3", "c4", 2], ["c4", "c5"], ["c5", "c0", 2], ...[0, 1, 2, 3, 4, 5].map((i) => ["c" + i, "h" + i])];
  await save(mol(a, b, 29, 17) + text("Benzene: C_6H_6", 352, 157, { s: 28 }));
}

// 2002 diamond (top) and graphite (bottom)
start("b2002", 320, 638, { sw: 2 });
{
  const A = { t: [165, 18], a: [165, 68], al: [120, 78], ar: [209, 78], m: [160, 110], bl: [119, 128], br: [209, 128], cl: [75, 136], cm: [163, 136], cr: [252, 136],
    n: [158, 160], dl: [115, 169], dr: [203, 169], e0: [30, 195], el: [75, 187], e1: [119, 196], e2: [208, 196], er: [252, 187], e3: [297, 195], p: [155, 202],
    fl: [115, 219], fr: [203, 218], g0: [70, 228], g1: [159, 228], g2: [247, 228], q: [155, 251], hl: [108, 261], hr: [196, 261], z: [148, 294] };
  const B = "t-a a-al a-ar a-m al-bl ar-br m-n bl-cl bl-cm bl-dl br-cm br-cr br-dr cl-el cr-er n-dl n-dr n-p el-e0 el-e1 el-g0 er-e2 er-e3 er-g2 dl-fl dr-fr fl-g0 fl-g1 fl-hl fr-g1 fr-g2 fr-hr p-q q-hl q-hr q-z".split(" ");
  let s = "";
  for (const k of B) { const [u, v] = k.split("-"); s += line(...A[u], ...A[v], { w: 3.2 }); }
  for (const p of Object.values(A)) s += circ(...p, 12, { fill: F.red, w: 1.5 });
  s += line(34, 325, 288, 325, { c: GREY, w: 1.5 });
  const top = { a: [175, 361, 8], b: [240, 361, 8], c: [75, 381, 9], d: [146, 381, 9], e: [274, 381, 9], f: [38, 409, 10], g: [173, 409, 10.5], h: [247, 409, 10.5], i: [68, 437, 11.5], j: [140, 437, 11.5], k: [280, 437, 11.5], l: [168, 473, 13], m: [252, 473, 13] };
  const E = "c-d d-g g-j j-i i-f f-c a-b b-e e-h h-g g-d d-a h-k k-m m-l l-j".split(" ");
  for (const p of Object.values(top)) s += line(p[0], p[1] + p[2], p[0], p[1] + 146 - p[2], { c: GREY, dash: "9 6", w: 2.2, cap: "butt" });
  for (const dy of [0, 146]) {
    for (const k of E) { const [u, v] = k.split("-"); s += line(top[u][0], top[u][1] + dy, top[v][0], top[v][1] + dy, { w: 2.4 }); }
    for (const [x, y, r] of Object.values(top)) s += circ(x, y + dy, r, { fill: "#93b4f5", w: 2.2 });
  }
  await save(s);
}

// 2003 micelle
start("b2003", 589, 481, { fs: 22, sw: 2 });
{
  const C = [257, 240], H = [[255, 55], [336, 73], [391, 115], [427, 175], [438, 244], [422, 313], [382, 370], [324, 408], [255, 421], [175, 402], [120, 361], [83, 300], [73, 231], [88, 163], [128, 106], [186, 68]];
  let s = "";
  for (const [x, y] of H) {
    const d = Math.hypot(x - C[0], y - C[1]), ux = (x - C[0]) / d, uy = (y - C[1]) / d, a = 18, b = d - 17, L = b - a - 12, k = Math.round(L / 9);
    const p = [[C[0] + ux * a, C[1] + uy * a]];
    for (let i = 0; i < k; i++) { const t = a + 6 + (L * (i + 0.5)) / k, e = i % 2 ? 4.5 : -4.5; p.push([C[0] + ux * t - uy * e, C[1] + uy * t + ux * e]); }
    p.push([C[0] + ux * (b - 4), C[1] + uy * (b - 4)], [C[0] + ux * b, C[1] + uy * b]);
    s += poly(p, { open: true, w: 2.4 }) + circ(x, y, 16.5, { fill: F.purple, w: 2.8 });
  }
  s += circ(...C, 15.5, { fill: "#facc15", w: 1.6 });
  s += line(499, 251, 272, 251, { arrow: "end", w: 2.8, h: 15 });
  s += text("Oil", 505, 250, { a: "start", s: 24 }) + text("droplet", 505, 278, { a: "start", s: 24 });
  for (const [x, y] of [[260, 21], [32, 233], [260, 465], [424, 392]]) s += text("Na^+", x, y, { s: 24 });
  await save(s);
}

// 2004 methane
start("b2004", 368, 357, { sw: 2.6 });
{
  const C = [178, 177, 108], H = [[178, 68], [70, 177], [287, 177], [178, 287]];
  let s = "";
  for (const [x, y] of H) s += circ(x, y, 59.5, { fill: F.sky, edge: false });
  s += circ(C[0], C[1], C[2], { fill: F.pink, edge: false });
  for (const [x, y] of H) s += circ(x, y, 59.5);
  s += circ(C[0], C[1], C[2]);
  for (const [x, y] of [[178, 84], [86, 177], [271, 177], [178, 271]]) s += dot(x, y, { r: 5 });
  for (const [x, y] of [[178, 110], [110, 177], [247, 177], [178, 246]]) s += text("×", x, y, { s: 34 });
  for (const [x, y] of [[178, 45], [40, 177], [315, 177], [178, 315]]) s += text("H", x, y, { s: 36 });
  await save(s + text("C", 178, 178, { s: 38 }));
}

// 2005 butane isomers, then N2
start("b2005", 680, 579, { sw: 2 });
{
  let s = butanes() + line(69, 222, 615, 222, { c: GREY, w: 1.5 });
  const x = (px, py) => text("×", px, py, { s: 30 });
  s += text("N", 186, 289, { s: 32 }) + [[156, 277], [156, 301], [212, 265], [212, 289], [212, 313]].map((p) => x(...p)).join("");
  s += text("N", 348, 289, { s: 32 }) + [[322, 265], [322, 289], [322, 313], [375, 277], [375, 301]].map((p) => x(...p)).join("");
  s += text("Nitrogen atoms", 402, 288, { a: "start", s: 24 });
  const r = 94, lx = 211, rx = 330, y = 427, mx = (lx + rx) / 2, dy = Math.sqrt(r * r - (mx - lx) ** 2);
  s += circ(lx, y, r, { fill: F.pink, edge: false }) + circ(rx, y, r, { fill: F.pink, edge: false });
  s += path(`M${mx} ${y - dy}A${r} ${r} 0 0 1 ${mx} ${y + dy}A${r} ${r} 0 0 1 ${mx} ${y - dy}Z`, { fill: "#f59ec9", edge: false, w: 2.6 });
  s += circ(lx, y, r, { w: 2.6 }) + circ(rx, y, r, { w: 2.6 });
  s += text("N", 190, 429, { s: 32 }) + text("N", 345, 429, { s: 32 });
  for (const p of [[161, 415], [161, 440], [379, 415], [379, 440]]) s += x(...p);
  for (const px of [258, 284]) for (const py of [405, 428, 452]) s += x(px, py);
  s += text("N_2 molecule", 439, 429, { a: "start", s: 24 });
  s += text("N", 240, 560, { s: 32 }) + text("N", 309, 560, { s: 32 });
  for (const e of [-7, 0, 7]) s += line(259, 560 + e, 290, 560 + e);
  await save(s);
}

// 2006 ethene
start("b2006", 460, 299, { sw: 2.6 });
{
  const C = [[164, 134], [304, 134]], H = [[78, 66], [386, 66], [78, 206], [386, 206]];
  let s = "";
  for (const [x, y] of H) s += circ(x, y, 60, { fill: F.sky, edge: false });
  for (const [x, y] of C) s += circ(x, y, 107, { fill: F.pink, edge: false });
  for (const [x, y] of H) s += circ(x, y, 60);
  for (const [x, y] of C) s += circ(x, y, 107);
  for (const [x, y] of [[89, 77], [375, 77], [89, 194], [375, 194]]) s += dot(x, y, { r: 4.8 });
  for (const [x, y] of [[104, 94], [355, 88], [104, 176], [361, 176]]) s += text("×", x, y, { s: 34 });
  for (const x of [220, 248]) for (const y of [124, 149]) s += text("×", x, y, { s: 34 });
  for (const [x, y] of [[55, 51], [410, 53], [55, 225], [406, 225]]) s += text("H", x, y, { s: 36 });
  await save(s + text("C", 163, 137, { s: 38 }) + text("C", 304, 137, { s: 38 }));
}

// 2007 cyclohexane
start("b2007", 353, 215, { sw: 2 });
{
  const a = { c0: [119, 77, "C"], c1: [241, 77, "C"], c2: [282, 109, "C"], c3: [241, 141, "C"], c4: [119, 141, "C"], c5: [77, 109, "C"] };
  const h = { c0: [[80, 31], [153, 31]], c1: [[203, 31], [275, 31]], c2: [[330, 76], [330, 141]], c3: [[203, 192], [275, 192]], c4: [[80, 192], [153, 192]], c5: [[28, 76], [28, 141]] };
  const b = [0, 1, 2, 3, 4, 5].map((i) => ["c" + i, "c" + ((i + 1) % 6)]);
  for (const [c, l] of Object.entries(h)) l.forEach((p, i) => { a[c + "h" + i] = [...p, "H"]; b.push([c, c + "h" + i]); });
  await save(mol(a, b, 29, 17));
}
