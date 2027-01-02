/**
 * Redraw slice 3 (Foundation Biology cells and tissues, Chemistry acids).
 *
 *   node scripts/figures-fix/drawn/fnd/slice-3.mjs [name-filter ...]
 */
import { BLUE, INK, PALE, SKY, circ, f, line, lines, mix, path, polar, poly, save, text } from "../svg-kit.mjs";

// ---- shared helpers ------------------------------------------------------
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
/** A smooth closed (or open) curve through the points. */
const spline = (p, closed = true) => {
  const n = p.length, at = (i) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const a = at(i - 1), b = at(i), c = at(i + 1), e = at(i + 2);
    d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`;
  }
  return d + (closed ? "Z" : "");
};
const blob = (pts, o = {}) => path(spline(pts), o);
const ell = (x, y, rx, ry, o = {}) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${o.fill ?? "none"}" stroke="${o.c ?? INK}" stroke-width="${o.w ?? 2.5}" ${o.r ? `transform="rotate(${o.r} ${f(x)} ${f(y)})"` : ""} ${o.dash ? `stroke-dasharray="${o.dash}"` : ""}/>`;
const disc = (x, y, r, c = INK) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${c}"/>`;
let clipN = 0;
/** Evenly scattered dots over a box, clipped to the shape `d`. */
const stipple = (d, [x0, y0, x1, y1], step = 10, r = 1.4, c = "#64748b") => {
  const id = `c${++clipN}`;
  let dots = "";
  for (let y = y0; y < y1; y += step) for (let x = x0 + ((Math.round((y - y0) / step) % 2) * step) / 2; x < x1; x += step) dots += disc(x + (rnd() - 0.5) * step * 0.5, y + (rnd() - 0.5) * step * 0.5, r, c);
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${dots}</g>`;
};
const oval = (x, y, rx, ry, deg = 0) => {
  const a = (deg * Math.PI) / 180;
  return [...Array(16)].map((_, i) => { const t = (i * Math.PI) / 8, u = rx * Math.cos(t), v = ry * Math.sin(t); return [x + u * Math.cos(a) - v * Math.sin(a), y + u * Math.sin(a) + v * Math.cos(a)]; });
};
/** Draw in the coordinates of the zoomed print: the box [x0,y0,w,h] becomes the canvas. */
const view = (name, x0, y0, w, h, body, scale = 1.3) => save(`fnd/${name}`, w, h, `<g transform="translate(${-x0} ${-y0})">${body}</g>`, scale);
const arrow = (a, b, o = {}) => line(a, b, { arrow: true, ...o });

const figs = {};
const fig = (name, fn) => (figs[name] = fn);

// ---- cells and tissues ---------------------------------------------------
fig("biology-the-fundamental-unit-of-life-ws2-q56", async (n) => {
  const R = 44, hex = (c, r = R) => [...Array(6)].map((_, i) => polar(c, r, 60 * i));
  const grid = (list) => list.map(([col, row, x0, y0]) => [x0 + col * R * 1.5, y0 + row * R * 1.732 + (col % 2) * R * 0.866]);
  // A: turgid, cytoplasm fills each wall
  const A = grid([[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2], [3, 1], [3, 2], [3, 0]].map(([c, r]) => [c, r, 66, 62])).slice(0, 11);
  let s = A.map((c) => poly(hex(c), { w: 3 }) + poly(hex(c, R - 5), { w: 1.4 }) + stipple(`M${hex(c, R - 5).map((p) => p.map(f).join(" ")).join("L")}Z`, [c[0] - R, c[1] - R, c[0] + R, c[1] + R], 10, 1.2) + ell(c[0] - 4, c[1] + 2, 9, 11, { fill: "white", w: 2 }) + disc(c[0] - 4, c[1] + 2, 5)).join("");
  // B: plasmolysed, cytoplasm pulled away from each wall
  const B = [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2], [3, 0], [3, 1]].map(([c, r]) => [432 + c * R * 1.5, 62 + r * R * 1.732 + (c % 2) * R * 0.866]);
  const shape = [[-8, 6, 20, 27, 25], [2, -4, 25, 22, -20], [-4, -8, 22, 28, 40], [4, 4, 29, 21, 15], [-2, 2, 23, 29, -10], [6, -6, 28, 22, 5], [-6, -2, 27, 21, -35], [2, 6, 21, 27, 20], [0, -8, 28, 21, 10], [-4, 4, 22, 28, -30], [4, -2, 25, 22, 35]];
  s += B.map((c, i) => { const [dx, dy, rx, ry, deg] = shape[i], pts = oval(c[0] + dx, c[1] + dy, rx, ry, deg), d = spline(pts); return poly(hex(c), { w: 3 }) + blob(pts, { w: 2 }) + stipple(d, [c[0] - R, c[1] - R, c[0] + R, c[1] + R], 7, 1.2) + disc(c[0] + dx, c[1] + dy, 7); }).join("");
  s += text("A - CELLS", 165, 390, { s: 26 }) + text("B - CELLS", 531, 390, { s: 26 });
  await save(`fnd/${n}`, 700, 414, s, 1.2);
});

fig("biology-the-fundamental-unit-of-life-ws2-q57", async (n) => {
  const GREEN = "#a7c080", DARK = "#5f7a3d", TOP = "#d5e3b5";
  // folded sheets: each is a top edge curve, extruded downwards
  const sheet = (pts, h, shade = GREEN) => {
    const top = spline(pts, false), low = [...pts].reverse().map(([x, y]) => [x, y + h]);
    const wall = `${top}L${low[0].map(f).join(" ")}${spline(low, false).replace(/^M[^C]*/, "")}Z`;
    let dots = "";
    const id = `c${++clipN}`;
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    for (let y = Math.min(...ys); y < Math.max(...ys) + h; y += 20) for (let x = Math.min(...xs); x < Math.max(...xs); x += 20) dots += disc(x + rnd() * 16, y + rnd() * 16, 3.6);
    return path(wall, { fill: shade, c: DARK }) + `<clipPath id="${id}"><path d="${wall}"/></clipPath><g clip-path="url(#${id})">${dots}</g>` + path(top, { c: TOP, w: 11 }) + path(top, { c: DARK, w: 1.5 });
  };
  const beads = (pts) => pts.map(([x, y]) => disc(x, y, 4)).join("");
  let s = sheet([[75, 150], [160, 122], [250, 138], [300, 118], [420, 112], [520, 128], [590, 118]], 130, "#8fa96a")
    + sheet([[110, 185], [180, 160], [262, 172], [240, 205], [180, 212]], 125)
    + sheet([[300, 168], [390, 150], [470, 170], [555, 160]], 138, "#99b373")
    + sheet([[70, 162], [78, 215], [150, 245], [255, 250], [262, 215], [290, 190]], 130)
    + sheet([[282, 196], [300, 258], [400, 262], [500, 240], [575, 190], [592, 125]], 140)
    + sheet([[335, 200], [395, 195], [470, 208], [520, 196]], 60, "#b5cb90");
  s += beads([[92, 140], [132, 126], [170, 118], [214, 128], [262, 131], [312, 110], [350, 108], [392, 106], [436, 107], [480, 116], [522, 122], [566, 112], [596, 116], [68, 172], [70, 200], [600, 142], [595, 170], [228, 168], [330, 150], [455, 160]]);
  s += text("Rough Endoplasmic Reticulum", 330, 44, { s: 30, b: 1 }) + text("Membrane", 240, 92, { s: 25, b: 1, halo: 1 }) + line([232, 102], [188, 208], { w: 2.5 }) + line([240, 102], [272, 188], { w: 2.5 });
  s += arrow([370, 462], [330, 372], { w: 3 }) + arrow([372, 462], [384, 350], { w: 3 }) + text("?", 372, 506, { s: 44 });
  await save(`fnd/${n}`, 660, 525, s, 1.1);
});

fig("biology-tissues-ws1-q15", async (n) => {
  const DARKW = "#111827";
  const wall = (a, b) => line(a, b, { w: 24, c: DARKW }) + line(a, b, { w: 2, c: "#9ca3af" });
  const pit = (a, b) => { const m = mix(a, b, 0.5), d = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]; return line([m[0] - u[0] * 15, m[1] - u[1] * 15], [m[0] + u[0] * 15, m[1] + u[1] * 15], { c: "white", w: 7 }); };
  const V = { a: [160, 110], b: [235, 72], c: [325, 92], d: [390, 62], e: [465, 105], g: [448, 178], h: [405, 228], i: [318, 190], j: [260, 248], k: [165, 232], l: [135, 168], m: [268, 312], o: [345, 322], p: [378, 260] };
  const E = [["a", "b"], ["b", "c"], ["c", "d"], ["d", "e"], ["e", "g"], ["g", "h"], ["h", "i"], ["i", "c"], ["i", "j"], ["j", "k"], ["k", "l"], ["l", "a"], ["j", "m"], ["m", "o"], ["o", "p"], ["p", "h"]];
  const stubs = [["a", [112, 104]], ["b", [222, 34]], ["d", [382, 22]], ["e", [512, 88]], ["k", [132, 268]], ["l", [92, 168]], ["h", [440, 262]], ["m", [240, 340]], ["o", [380, 338]]];
  let s = E.map(([p, q]) => wall(V[p], V[q])).join("") + stubs.map(([p, q]) => wall(V[p], q)).join("") + Object.values(V).map((v) => disc(v[0], v[1], 13, DARKW)).join("") + E.map(([p, q]) => pit(V[p], V[q])).join("");
  s += text("Lumen", -30, 196, { a: "start", s: 26 }) + line([48, 188], [225, 168], { w: 2 });
  s += text("Simple pit pore", 495, 160, { a: "start", s: 26 }) + line([488, 150], [430, 150], { w: 2 });
  s += text("Lignified thick wall", 495, 218, { a: "start", s: 26 }) + line([488, 210], [432, 204], { w: 2 });
  await save(`fnd/${n}`, 765, 362, `<g transform="translate(45 0)">${s}</g>`, 1.2);
});

fig("biology-tissues-ws1-q3", async (n) => {
  // coordinates: the print at 2x
  const FILL = "#f1f5f9";
  const branch = (pts, w) => path(spline(pts, false), { w });
  let s = [
    [[170, 135], [130, 118], [95, 112], [75, 85]], [[112, 115], [90, 98]], [[95, 112], [72, 112]],
    [[165, 158], [125, 165], [80, 182], [40, 225]], [[100, 173], [72, 170], [55, 178]], [[80, 182], [82, 215]],
    [[175, 190], [140, 225], [132, 268]], [[140, 225], [108, 240]],
    [[175, 130], [150, 92], [118, 80]], [[150, 92], [152, 55], [145, 45]], [[152, 68], [170, 50]],
    [[205, 122], [225, 85], [270, 40]], [[235, 75], [232, 50]], [[250, 60], [280, 62]],
    [[218, 138], [260, 108], [330, 92]], [[265, 106], [290, 82], [320, 70]],
    [[222, 152], [265, 135], [320, 135]], [[265, 135], [300, 148], [322, 160]],
    [[215, 178], [250, 185], [300, 198]], [[250, 185], [262, 215], [285, 230]], [[232, 182], [245, 245]],
  ].map((p, i) => branch(p, 4)).join("");
  s += blob([[150, 140], [172, 128], [190, 102], [207, 128], [238, 130], [225, 158], [240, 180], [212, 182], [205, 212], [188, 190], [160, 200], [170, 170]], { fill: FILL, w: 3 });
  s += circ([188, 160], 21, { fill: "white", w: 3 }) + disc(188, 160, 10);
  s += path("M200 205Q208 250 203 315M214 203Q216 250 212 315", { w: 2.5 });
  // myelin sheath in four segments, axon down the middle
  const seg = (y0, y1, round) => path(round === "top" ? `M176 ${y1}V${y0 + 40}Q178 ${y0} 205 ${y0}Q230 ${y0} 231 ${y0 + 40}V${y1}Z` : round === "bottom" ? `M176 ${y0}H231V${y1 - 38}Q228 ${y1} 207 ${y1 + 8}Q180 ${y1} 176 ${y1 - 38}Z` : `M174 ${y0}H230V${y1}H174Z`, { fill: "#cbd5e1", w: 3 });
  const segs = seg(310, 462, "top") + seg(474, 578, "") + seg(590, 680, "") + seg(692, 775, "bottom");
  s += segs + [...Array(110)].map(() => { const y = 325 + rnd() * 445, x = rnd() < 0.5 ? 181 + rnd() * 14 : 214 + rnd() * 12; return (y > 461 && y < 476) || (y > 577 && y < 592) || (y > 679 && y < 694) ? "" : disc(x, y, 2, "#475569"); }).join("");
  s += path("M198 312V780M209 312V780", { w: 2.5 }) + path("M190 462Q198 468 190 476M217 462Q209 468 217 476M190 578Q198 584 190 590M217 578Q209 584 217 590M190 680Q198 686 190 692M217 680Q209 686 217 692", { w: 2.5 });
  // terminals
  s += [[[205, 782], [200, 820], [170, 855], [125, 872], [95, 898]], [[125, 872], [130, 900]], [[140, 868], [115, 868], [100, 875]], [[207, 782], [225, 815], [265, 825], [285, 845], [290, 878]], [[265, 825], [305, 828], [325, 815]], [[290, 872], [320, 882]], [[288, 868], [262, 876], [245, 888]]].map((p) => branch(p, 4)).join("");
  s += text("P", 408, 138, { s: 48, i: 1 }) + line([372, 118], [300, 98], { w: 2.5 }) + line([372, 118], [308, 158], { w: 2.5 });
  s += text("Q", 340, 338, { s: 48, i: 1 }) + line([230, 340], [300, 322], { w: 2.5 });
  s += text("R", 348, 688, { s: 48, i: 1 }) + line([207, 685], [316, 668], { w: 2.5 });
  s += text("S", 385, 780, { s: 48, i: 1 }) + line([358, 780], [305, 826], { w: 2.5 });
  await view(n, 20, 20, 420, 900, s, 0.9);
});

fig("biology-tissues-ws1-q37", async (n) => {
  // coordinates: the print at 2.2x
  const cellN = ([x, y, r]) => ell(x, y, 17, 12, { fill: "white", w: 2.5, r }) + disc(x, y, 4.5);
  let s = path("M72 45L70 200L75 300L100 352L148 412L185 455L203 458L212 438L216 300L224 45", { w: 3 });
  s += path("M83 45L82 200L85 298L110 346L155 402L188 445L200 440L203 300L211 45", { w: 2 });
  s += path("M84 303Q140 318 172 338Q198 370 202 440", { w: 2.5 });
  s += path("M62 372Q75 362 95 385Q120 420 160 440Q200 490 218 540L228 700L245 930", { w: 3 });
  s += path("M62 372L48 470L45 700L55 930", { w: 3 }) + path("M72 384L60 470L57 700L66 930", { w: 2 });
  s += path("M72 385Q82 380 92 395Q118 430 156 450Q192 500 208 540L216 700L232 930", { w: 2 });
  s += path("M58 458Q100 498 150 512L212 545", { w: 2.5 }) + path("M62 912Q130 860 170 830Q205 800 217 745", { w: 2.5 });
  s += path("M100 440Q135 445 140 490", { w: 2.5 });
  s += [[115, 55, 20], [150, 57, 45], [105, 83, 10], [143, 94, -5], [180, 83, -10], [105, 120, 15], [147, 145, 5], [176, 124, -40], [166, 176, 20], [138, 213, 40], [105, 242, 60], [130, 285, 20], [174, 275, -40], [112, 335, 70], [162, 326, 30], [159, 370, 80],
    [91, 445, 75], [70, 476, 60], [120, 489, 25], [90, 515, 85], [88, 550, 40], [81, 607, 65], [157, 592, 55], [109, 659, 10], [167, 757, -30], [80, 783, -5], [131, 802, -30], [177, 789, -35], [207, 808, 55], [136, 833, -25], [82, 848, -55], [190, 848, -40], [200, 875, -25], [187, 902, -30], [100, 928, 15], [171, 927, -35]].map(cellN).join("");
  s += [...Array(90)].map(() => disc(90 + rnd() * 110, 130 + rnd() * 160, 1.2, "#94a3b8") + disc(90 + rnd() * 110, 560 + rnd() * 260, 1.2, "#94a3b8")).join("");
  await view(n, 20, 30, 250, 910, s, 0.9);
});

fig("biology-tissues-ws1-q51", async (n) => {
  // coordinates: the print at 2.5x
  const cell = (outer, [x, y, rx, ry, r], full, nuc) => blob(outer, { w: 3.5 }) + ell(x, y, rx, ry, { w: 3, r, fill: "white" }) + (full ? stipple(spline(oval(x, y, rx - 3, ry - 3, r)), [x - 90, y - 90, x + 90, y + 90], 8, 2, "#334155") : "") + ell(nuc[0], nuc[1], nuc[2], nuc[3], { fill: "#9ca3af", w: 2.5 }) + disc(nuc[0], nuc[1], 6);
  let s = cell([[222, 100], [250, 55], [310, 48], [345, 60], [390, 68], [390, 100], [355, 150], [300, 192], [245, 175], [220, 140]], [292, 125, 48, 50, 0], false, [335, 73, 17, 11])
    + cell([[378, 150], [420, 95], [455, 78], [510, 100], [560, 130], [567, 175], [540, 215], [480, 248], [420, 232], [385, 195]], [467, 167, 70, 48, -8], true, [450, 97, 17, 9])
    + cell([[60, 245], [90, 180], [140, 145], [190, 140], [222, 180], [222, 235], [200, 300], [150, 328], [90, 315], [65, 285]], [141, 232, 50, 62, 22], false, [172, 150, 20, 13])
    + cell([[222, 290], [240, 240], [295, 208], [355, 215], [385, 260], [382, 340], [355, 405], [300, 415], [245, 385], [222, 340]], [298, 302, 48, 75, 8], true, [360, 284, 13, 19])
    + cell([[598, 280], [625, 232], [690, 218], [745, 232], [760, 272], [782, 300], [775, 370], [745, 415], [690, 428], [625, 418], [610, 390], [612, 320]], [691, 322, 52, 75, 3], true, [748, 390, 14, 19])
    + cell([[392, 355], [420, 310], [470, 290], [520, 258], [568, 275], [578, 335], [560, 420], [510, 462], [440, 450], [400, 405]], [485, 372, 58, 65, 20], false, [438, 313, 17, 15])
    + cell([[63, 445], [85, 385], [150, 358], [220, 372], [258, 430], [250, 495], [200, 545], [120, 545], [70, 500]], [151, 450, 60, 68, 0], true, [233, 450, 14, 20])
    + cell([[264, 525], [290, 462], [350, 433], [415, 445], [448, 500], [442, 580], [390, 612], [310, 610], [280, 575]], [362, 528, 66, 62, -15], true, [283, 542, 13, 20])
    + cell([[478, 550], [510, 490], [590, 458], [650, 472], [682, 525], [672, 585], [620, 632], [545, 630], [490, 595]], [576, 550, 70, 62, -10], true, [660, 528, 14, 19]);
  s += [[185, 108], [413, 265], [197, 329], [65, 362], [291, 434], [584, 420], [474, 489]].map(([x, y]) => circ([x, y], 18, { w: 3, fill: "white" }) + disc(x, y, 7)).join("");
  s += disc(383, 220, 13) + disc(376, 408, 10) + path("M228 198l10 12l4 -18M238 210v14M455 520l10 12l8 -16M465 532v22M585 358l7 12l8 -18M590 370v14M660 452l7 10l8 -12M60 325l8 -14M72 330l4 -12M556 230l10 -20M570 238l10 -20M584 242l6 -16", { w: 3 });
  await view(n, 40, 30, 760, 620, s, 0.8);
});

fig("biology-tissues-ws2-q33", async (n) => {
  // coordinates: the print at 2.5x
  const cell = (x, y, rx, ry, r, nx, ny, nr) => ell(x, y, rx, ry, { w: 3.5, r, fill: "white" }) + stipple(spline(oval(x, y, rx - 16, ry - 16, r)), [x - 170, y - 170, x + 170, y + 170], 10, 2.4, "#334155") + ell(x, y, rx - 10, ry - 10, { w: 2.5, r }) + ell(nx, ny, nr * 2.2, nr * 2.2, { fill: "white", c: "white" }) + disc(nx, ny, nr);
  let s = cell(215, 245, 163, 142, 8, 212, 254, 22) + cell(485, 153, 113, 108, 0, 480, 155, 16) + cell(478, 393, 138, 118, 8, 480, 388, 24) + cell(258, 500, 108, 102, 0, 258, 508, 17) + cell(413, 621, 106, 108, 0, 420, 606, 17);
  const lab = (t, y, x0, y0, x1 = 684) => line([x0, y0], [x1, y], { w: 3 }) + text(t, 700, y + 11, { a: "start", s: 33 });
  s += lab("Cell membrane", 150, 592, 149) + lab("Cytoplasm", 269, 456, 269) + lab("Intercellular space", 350, 545, 352) + lab("Cell wall", 452, 604, 455) + lab("Nucleus", 607, 420, 606);
  await view(n, 30, 25, 990, 720, s, 0.75);
});

fig("biology-tissues-ws2-q34", async (n) => {
  // coordinates: the print at 2.5x
  const id = `c${++clipN}`;
  const outline = "M240 85C255 160 225 230 240 300C255 380 215 440 238 520C250 580 232 630 245 690L590 690C575 620 610 560 600 480C590 400 628 330 612 250C600 180 615 140 600 85Z";
  let s = `<clipPath id="${id}"><path d="${outline}"/></clipPath><g clip-path="url(#${id})">`;
  const fibre = (x, y, len, wid, tilt) => {
    const at = (t, w) => [x + tilt * (t / len) * 14 + w, y + t];
    const d = `M${at(-len, 0).map(f)}C${at(-len / 2, wid * 1.2).map(f)} ${at(len / 2, wid * 1.5).map(f)} ${at(len, 0).map(f)}C${at(len / 2, -wid * 1.4).map(f)} ${at(-len / 2, -wid * 1.3).map(f)} ${at(-len, 0).map(f)}Z`;
    return path(d, { w: 2.5, c: "#7f2d45", fill: "#efc9d5" }) + stipple(d, [x - wid - 14, y - len, x + wid + 14, y + len], 12, 1.6, "#9d4b62");
  };
  const nucleus = (x, y) => ell(x, y, 10, 25, { fill: "white", w: 2.5 }) + disc(x - 1, y - 7, 4) + disc(x + 1, y + 8, 3.5);
  const cells = [];
  [255, 297, 339, 381, 423, 465, 507, 549, 591].forEach((x, i) => { for (let y = (i % 2) * 130 - 10 + (i % 3) * 22; y < 820; y += 262) cells.push([x, y, 140, 19, i % 3 - 1]); });
  s += cells.map((c) => fibre(...c)).join("");
  s += [[297, 172], [381, 165], [465, 190], [529, 196], [262, 350], [360, 300], [423, 385], [507, 330], [297, 500], [339, 590], [465, 560], [549, 505], [555, 585]].map(([x, y]) => nucleus(x, y)).join("") + "</g>";
  s += line([232, 82], [615, 82], { w: 3, c: "#94a3b8" });
  s += text("Nucleus", 695, 300, { s: 34 }) + line([655, 272], [538, 196], { w: 2.5 });
  s += lines(["Muscle", "cells"], 150, 505, { s: 34 }) + line([190, 475], [295, 385], { w: 2.5 }) + line([208, 540], [555, 585], { w: 2.5 });
  await view(n, 70, 65, 710, 640, s, 0.8);
});

fig("biology-tissues-ws2-q36", async (n) => {
  // coordinates: the print at 2.5x
  const CYT = "#cfe8f7", NUC = "#374151";
  const gran = (x, y, r, step, dot) => circ([x, y], r, { fill: CYT, w: 2.5 }) + stipple(spline(oval(x, y, r - 4, r - 4)), [x - r, y - r, x + r, y + r], step, dot, "#1e3a5f");
  const dark = (pts) => blob(pts, { fill: NUC, w: 2 });
  let s = gran(350, 215, 72, 13, 2.2) + dark([[318, 188], [345, 172], [375, 185], [372, 200], [345, 196], [338, 215], [355, 232], [385, 228], [398, 242], [380, 262], [355, 255], [335, 238], [318, 220]]);
  s += gran(522, 210, 72, 11, 2.6) + dark([[498, 190], [528, 165], [560, 178], [552, 196], [532, 194], [520, 210], [535, 225], [528, 248], [505, 250], [500, 232], [508, 215]]);
  s += gran(682, 215, 55, 20, 5) + blob([[668, 200], [695, 196], [708, 215], [696, 238], [668, 232], [662, 215]], { fill: "#e5b9c3", w: 2 }) + disc(676, 208, 4) + disc(694, 224, 4) + disc(680, 228, 3);
  s += ell(345, 538, 80, 96, { fill: CYT, w: 2.5, r: 15 }) + blob([[335, 550], [365, 500], [395, 492], [405, 520], [390, 570], [355, 600], [325, 608], [320, 590]], { fill: "#6b7280", w: 2.5 }) + stipple("M335 550C345 510 400 470 405 520C400 580 355 605 325 608C310 590 325 570 335 550Z", [310, 480, 410, 610], 8, 2, "#111827");
  s += blob([[455, 540], [470, 480], [512, 440], [555, 435], [585, 470], [575, 540], [540, 615], [495, 632], [462, 600]], { fill: CYT, w: 2.5 }) + blob([[505, 490], [535, 455], [566, 468], [562, 505], [540, 525], [532, 560], [505, 590], [488, 570], [495, 535]], { fill: "#6b7280", w: 2.5 }) + stipple("M505 490C520 450 575 450 562 505C535 530 535 580 505 590C475 575 495 520 505 490Z", [480, 450, 575, 595], 8, 2, "#111827");
  s += [[655, 535, 14, 11, 20], [683, 528, 12, 16, -30], [668, 562, 17, 10, -15], [697, 558, 10, 15, 40], [690, 590, 15, 11, 10], [718, 580, 11, 14, -20], [662, 592, 10, 9, 0]].map(([x, y, rx, ry, r]) => ell(x, y, rx, ry, { fill: "#cbd5e1", w: 2.5, r }) + disc(x - 3, y, 3.5) + disc(x + 4, y + 2, 2.5)).join("");
  const t = (s0, x, y, o = {}) => text(s0, x, y, { s: 31, ...o });
  s += t("Cytoplasm", 610, 60) + line([578, 68], [532, 145]) + t("Nucleus", 750, 142) + line([692, 134], [548, 190]);
  s += t("Neutrophil", 360, 322) + t("(polynuclear", 360, 356) + t("leucocyte)", 360, 390) + t("Eosinophil", 535, 322) + t("Basophil", 695, 322);
  s += t("Lymphocyte", 340, 672) + t("Monocyte", 522, 672) + t("Platelets", 690, 672);
  s += path("M268 140Q228 145 228 200V340Q228 385 190 390Q228 398 228 445V590Q228 640 272 645", { w: 3 }) + text("A", 135, 405, { s: 42 });
  await view(n, 100, 25, 730, 672, s, 0.8);
});

fig("biology-tissues-ws2-q37", async (n) => {
  // coordinates: the print at 2.5x
  const id = `c${++clipN}`;
  const L = (y) => (y < 340 ? 70 + 22 * Math.sin(((y - 40) / 600) * Math.PI) : 70 + 22 * Math.sin(((y - 40) / 600) * Math.PI));
  const ys = [...Array(13)].map((_, i) => 55 + i * 47);
  const left = ys.map((y) => [L(y), y]), right = ys.map((y) => [L(y) + 78, y]);
  const outline = spline([...left, ...right.reverse()]);
  let s = `<clipPath id="${id}"><path d="${outline}"/></clipPath><g clip-path="url(#${id})">`;
  for (const [y, h] of [[55, 42], [128, 34], [198, 30], [272, 34], [385, 38], [455, 42], [538, 40], [598, 30]]) {
    s += `<rect x="40" y="${y}" width="200" height="${h}" fill="#475569" transform="rotate(-7 130 ${y})"/>`;
    for (let x = 60; x < 220; x += 11) s += line([x + 4, y - 8], [x - 2, y + h + 4], { c: "#cbd5e1", w: 2.5 });
  }
  s += "</g>" + path(outline, { w: 3.5 });
  s += [[85, 118, 9, 26], [143, 178, 10, 28], [97, 355, 10, 30], [165, 372, 8, 22], [139, 500, 10, 28]].map(([x, y, rx, ry]) => ell(x, y, rx, ry, { fill: INK, r: -6 })).join("");
  const t = (s0, y) => text(s0, 292, y + 11, { a: "start", s: 33 });
  s += t("Dark bands", 125) + line([240, 125], [278, 125]) + line([240, 125], [140, 70]) + line([240, 125], [140, 140]);
  s += t("Nucleus", 355) + line([100, 355], [280, 355]);
  s += t("Light bands", 450) + line([232, 450], [278, 450]) + line([232, 450], [130, 340]) + line([232, 450], [135, 515]);
  await view(n, 40, 30, 450, 630, s, 0.8);
});

fig("biology-tissues-ws2-q38", async (n) => {
  // coordinates: the print at 2.5x
  const FILL = "#f1f5f9";
  const cellPath = "M30 303C120 310 190 290 255 285C310 270 340 240 370 210C385 195 398 180 400 172L385 95L370 52L352 34L362 26L380 42L386 18L396 20L392 46L402 85L415 150C430 170 440 180 462 176C480 150 505 110 545 78L552 50L545 40L560 48L568 55L590 30L598 38L572 66L610 72L610 84L568 82C540 100 510 150 492 190C485 215 500 240 510 270C515 290 505 320 510 335C530 350 580 345 615 340L650 305L660 312L635 345L668 372L660 384L625 355C590 360 540 362 505 362C480 390 450 420 440 450C430 480 440 520 448 560L478 590L468 598L442 578L432 622L420 618L428 575L400 585L397 572L425 552C418 510 420 470 400 440C370 420 330 405 300 385C250 350 190 340 110 345C80 345 50 347 30 345";
  let s = path(cellPath + "Z", { fill: FILL, c: FILL }) + path(cellPath, { w: 4.5 });
  s += disc(430, 330, 23);
  const lab = (num, a, b, tx, ty) => arrow(a, b, { w: 3.5 }) + text(num, tx, ty, { s: 36, b: 1, halo: 1 });
  s += lab("1", [612, 150], [516, 118], 634, 172) + lab("2", [590, 292], [508, 292], 610, 305) + lab("3", [540, 440], [448, 345], 556, 472) + lab("4", [152, 400], [140, 350], 152, 440);
  await view(n, 20, 15, 670, 625, s, 0.75);
});

const leaf = (x, y, rx, ry, deg) => {
  const a = (deg * Math.PI) / 180, at = (u, v) => [x + u * Math.cos(a) - v * Math.sin(a), y + u * Math.sin(a) + v * Math.cos(a)];
  return path(`M${at(-rx, 0).map(f)}C${at(-rx * 0.6, -ry * 1.35).map(f)} ${at(rx * 0.4, -ry * 1.25).map(f)} ${at(rx, 0).map(f)}C${at(rx * 0.4, ry * 1.25).map(f)} ${at(-rx * 0.6, ry * 1.35).map(f)} ${at(-rx, 0).map(f)}Z`, { fill: "#3fa34d", c: "#1f6b2c" })
    + line(at(-rx, 0), at(rx * 0.75, 0), { c: "#bbf7d0", w: 2.5 }) + [-0.5, -0.15, 0.2].map((t) => line(at(rx * t, 0), at(rx * (t + 0.25), -ry * 0.6), { c: "#bbf7d0", w: 1.8 }) + line(at(rx * t, 0), at(rx * (t + 0.25), ry * 0.6), { c: "#bbf7d0", w: 1.8 })).join("");
};

fig("biology-tissues-ws2-q39", async (n) => {
  // coordinates: the print at 2x
  const BROWN = "#a16207";
  const id = `c${++clipN}`, stem = "M240 85C240 45 262 40 274 40C290 40 306 55 306 85V705H240Z";
  let s = `<clipPath id="${id}"><path d="${stem}"/></clipPath><path d="${stem}" fill="white"/><g clip-path="url(#${id})">` + [[35, 55], [115, 55], [200, 52], [298, 47], [392, 48]].map(([y, h]) => `<rect x="236" y="${y}" width="74" height="${h}" fill="${BROWN}"/>`).join("") + "</g>" + path(stem, { c: BROWN, w: 3 });
  // leaf stalks
  const stalk = (d) => path(d, { c: BROWN, w: 3, fill: "white" });
  s += stalk("M80 105C140 150 205 225 240 300V345C210 260 140 180 72 112Z") + path("M95 125C130 150 160 180 180 215", { c: BROWN, w: 7 });
  s += stalk("M470 100C410 140 340 225 306 300V345C345 260 405 180 478 108Z") + path("M440 125C405 155 375 185 355 220", { c: BROWN, w: 7 });
  s += stalk("M488 335C455 430 380 490 306 515V545C400 515 470 440 500 340Z") + path("M470 385C455 425 430 450 405 470", { c: BROWN, w: 7 });
  s += stalk("M75 555C130 500 160 530 190 590C210 630 225 660 240 668V640C215 610 190 530 155 512C125 500 95 520 70 548Z");
  s += stalk("M82 572C110 545 140 550 165 600C185 650 215 680 240 690V668C215 650 195 610 180 575");
  s += leaf(74, 95, 68, 40, 48) + leaf(500, 82, 62, 40, -28) + leaf(548, 320, 72, 48, -18) + leaf(85, 615, 72, 40, -70);
  s += path("M268 470V695M256 545V705", { c: BROWN, w: 3 });
  const z = (a, b) => line(a, b, { c: "#7c3aed", w: 4 });
  s += z([288, 72], [410, 30]) + text("X", 432, 43, { s: 38 }) + z([280, 325], [482, 240]) + text("Y", 505, 253, { s: 38 }) + z([272, 617], [360, 636]) + text("Z", 384, 650, { s: 38 });
  s += line([30, 705], [645, 705], { c: "#cbd5e1", w: 3 });
  await view(n, 0, 10, 660, 710, s, 0.75);
});

fig("biology-tissues-ws2-q40", async (n) => {
  // coordinates: the print at 2x
  const PINK = "#dfa9b8", DARKP = "#7f2d45";
  const fibre = (d, box) => path(d, { fill: PINK, c: DARKP }) + (() => { const id = `c${++clipN}`; let g = ""; for (let x = box[0]; x < box[2]; x += 11) g += line([x, box[1]], [x + 5, box[3]], { c: "#b06a7f", w: 2 }); return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${g}</g>`; })() + stipple(d, box, 10, 1.4, DARKP) + path(d, { c: DARKP });
  const top = "M185 132Q300 112 420 112Q560 118 672 130L676 188Q560 180 470 190Q440 205 400 205Q330 200 300 205Q330 225 390 228Q560 215 750 232V290Q560 285 420 280Q330 285 290 272Q250 245 185 228Z";
  const mid = "M178 278Q250 268 300 285Q330 298 370 302Q440 330 480 355Q600 340 740 352V405Q620 395 520 408Q470 410 440 385Q400 350 360 348Q280 340 178 345Z";
  const low = "M182 388Q300 375 390 388Q430 400 470 428Q560 435 700 438V485Q560 490 440 478Q400 470 370 440Q340 425 182 438Z";
  let s = fibre(top, [180, 105, 755, 295]) + fibre(mid, [175, 265, 745, 415]) + fibre(low, [178, 372, 705, 495]);
  // intercalated discs
  s += ["M262 122Q252 160 262 213", "M358 114Q370 160 355 203", "M520 118Q510 150 520 182", "M622 126Q632 155 622 182", "M345 227Q335 250 345 279", "M468 220Q480 250 468 280", "M640 228Q630 260 642 287", "M252 276Q262 310 250 343", "M420 318Q405 340 418 362", "M590 349Q600 375 590 398", "M290 381Q280 405 292 428", "M520 432Q532 455 520 482", "M640 437Q630 460 640 485"].map((d) => path(d, { c: "#4c0519", w: 6 })).join("");
  const nuc = (x, y) => ell(x, y, 20, 14, { fill: "white", w: 2.5, c: DARKP }) + ell(x, y, 8, 6, { fill: DARKP, c: DARKP, w: 1 });
  const N = [[238, 148], [418, 157], [566, 156], [234, 310], [420, 312], [650, 375], [262, 408], [462, 456], [712, 262]];
  s += N.map(([x, y]) => nuc(x, y)).join("");
  s += text("Intercalated disc", 190, 58, { s: 30 }) + line([240, 70], [262, 140]) + line([240, 70], [356, 135]);
  s += text("Nucleus", 462, 88, { s: 30 }) + line([455, 97], [420, 147]) + line([455, 97], [420, 300]);
  await view(n, 40, 20, 730, 490, s, 0.9);
});

fig("biology-tissues-ws2-q5", async (n) => {
  // coordinates: the print
  const serif = (t, x, y, o = {}) => `<text x="${x}" y="${y}" font-family="Georgia, 'Times New Roman', serif" font-size="${o.s ?? 30}" fill="${INK}" text-anchor="${o.a ?? "start"}" ${o.b ? 'font-weight="bold"' : ""}>${t}</text>`;
  let s = `<rect x="35" y="35" width="596" height="567" fill="none" stroke="${INK}" stroke-width="2"/>` + line([266, 35], [266, 602], { w: 2 }) + [91, 255, 440].map((y) => line([35, y], [631, y], { w: 2 })).join("");
  s += serif("Column I", 150, 75, { a: "middle", b: 1 }) + serif("Column II", 448, 75, { a: "middle", b: 1 });
  s += serif("(a)", 44, 238) + serif("(b)", 44, 422) + serif("(c)", 44, 584);
  s += serif("(i) Phagocytosis", 275, 184) + serif("(ii) Release heparin", 275, 358) + serif("(iii) Allergic response", 275, 531);
  // (a) two lobes joined by a thin bridge, fine granules
  const l1 = [[128, 168], [146, 166], [170, 190], [182, 214], [170, 224], [146, 210], [128, 188]], l2 = [[178, 132], [198, 134], [218, 156], [222, 188], [206, 194], [188, 176], [178, 152]];
  s += circ([165, 169], 66, { fill: "white", w: 1.8, c: "#64748b" }) + stipple(spline(oval(165, 169, 62, 62)), [100, 105, 230, 235], 13, 2, "#94a3b8") + path("M134 172C126 128 160 122 184 136", { w: 9, c: "#94a3b8" });
  s += [l1, l2].map((p) => blob(p, { fill: "#94a3b8", w: 2, c: "#475569" }) + stipple(spline(p), [120, 125, 230, 230], 6, 1.2, "#334155")).join("");
  // (b) one big rounded nucleus filling the cell
  const nb = [[190, 288], [220, 292], [240, 318], [238, 362], [210, 394], [165, 397], [128, 378], [117, 342], [128, 310], [155, 297], [176, 298]];
  s += circ([178, 341], 77, { fill: "white", w: 1.8, c: "#94a3b8" }) + blob(nb, { fill: "#64748b", w: 2, c: "#334155" }) + stipple(spline(nb), [110, 280, 245, 400], 6, 1.4, "#1f2937");
  // (c) curved nucleus, coarse granules
  s += circ([165, 518], 66, { fill: "white", w: 3 }) + blob([[196, 470], [208, 486], [197, 500], [184, 506], [196, 520], [216, 530], [210, 560], [188, 562], [170, 545], [152, 540], [140, 558], [122, 552], [120, 534], [136, 540], [150, 522], [172, 522], [188, 532], [180, 515], [170, 500], [180, 480]], { w: 3, fill: "#e2e8f0", c: INK });
  s += [[140, 470, 6], [156, 468, 5], [125, 482, 5], [121, 502, 7], [140, 496, 6], [112, 522, 5], [132, 515, 4], [200, 462, 4], [215, 500, 3], [158, 574, 3], [196, 572, 3], [150, 490, 3], [106, 505, 3]].map(([x, y, r]) => disc(x, y, r)).join("") + stipple(spline(oval(165, 518, 60, 60)), [105, 458, 228, 580], 17, 1.5, INK);
  await view(n, 25, 25, 616, 587, s, 1.3);
});

fig("biology-tissues-ws2-q68", async (n) => {
  // coordinates: the print at 2.5x
  const V = { a: [140, 378], b: [200, 322], c: [262, 342], d: [270, 388], e: [210, 445], f: [142, 425], g: [344, 292], h: [438, 315], i: [442, 390], j: [385, 432], k: [298, 418], l: [548, 410], m: [608, 488], n: [588, 570], o: [528, 592], p: [400, 545], q: [205, 452], r: [210, 566], s: [135, 615], t: [82, 608], u: [58, 525], v: [72, 450], w: [128, 432], x: [308, 596], y: [532, 604], z: [545, 665], A: [430, 712], B: [318, 694], C: [188, 570], D: [138, 615], E: [148, 718], F: [240, 742], G: [425, 720], H: [438, 832], I: [370, 892], J: [268, 860], K: [240, 742] };
  const cells = ["abcdef", "cghijkd", "ihlmnopj", "edkjpxrq", "wfqrCstuv", "rxpozABs", "sBFED", "BAGHIJF"];
  const walls = [["a","b","c","d","e","f","a"], ["c","g","h","i","j","k","d"], ["i","l","m","n","o","p","j"], ["e","q","C","x","p"], ["f","w","v","u","t","s","C"], ["x","B","A","z","y","o"], ["s","E","F","B"], ["A","G","H","I","J","F"], ["k","d"], ["q","e"]];
  let s = walls.map((w) => poly(w.map((k) => V[k]), { open: true, w: 3 })).join("");
  const stubs = [["b", 180, 262], ["g", 342, 233], ["h", 470, 275], ["l", 568, 358], ["m", 662, 458], ["n", 636, 585], ["y", 605, 690], ["H", 500, 858], ["I", 380, 950], ["J", 210, 902], ["E", 95, 748], ["t", 40, 636], ["u", 38, 532], ["v", 48, 418], ["a", 88, 355]];
  s += stubs.map(([k, x, y]) => line(V[k], [x, y], { w: 3 }) + disc(V[k][0], V[k][1], 7)).join("");
  s += ["c", "d", "f", "i", "j", "o", "p", "q", "s", "F", "B", "A", "x", "C"].map((k) => disc(V[k][0], V[k][1], 6)).join("");
  // lumens
  s += ell(210, 383, 40, 33, { w: 2.8 }) + ell(355, 360, 64, 40, { w: 2.8, r: 4 }) + ell(492, 490, 86, 58, { w: 2.8, r: 30 }) + ell(296, 500, 68, 66, { w: 2.8 }) + ell(138, 520, 44, 62, { w: 2.8, r: 8 }) + ell(228, 652, 60, 54, { w: 2.8, r: 10 }) + ell(420, 636, 85, 52, { w: 2.8, r: -8 }) + ell(340, 795, 66, 68, { w: 2.8 });
  // simple pits: a short canal joining two lumens
  const pit = (a, b) => line(a, b, { w: 16 }) + line(mix(a, b, -0.06), mix(a, b, 1.06), { w: 11, c: "white" });
  s += pit([232, 413], [249, 446]) + pit([182, 506], [229, 504]) + pit([288, 646], [336, 642]);
  const t = (arr, x, y) => lines(arr, x, y, { s: 32 });
  s += t(["lignified", "secondary", "wall"], 430, 75) + line([430, 186], [402, 318], { w: 2.5 });
  s += t(["empty lumen", "(No living", "content)"], 672, 148) + line([585, 245], [470, 455], { w: 2.5 });
  s += t(["simple", "pit"], 634, 775) + line([550, 766], [340, 643], { w: 2.5 });
  await view(n, 20, 30, 770, 935, s, 0.65);
});

fig("biology-tissues-ws2-q69", async (n) => {
  // coordinates: the print at 2.5x
  const RED = "#7f2d45";
  const L = [[655, 130], [632, 200], [610, 290], [592, 390], [575, 480], [556, 545], [548, 610], [538, 690], [530, 730]];
  const R = [[770, 132], [735, 200], [718, 300], [695, 390], [697, 450], [682, 500], [668, 600], [656, 665], [638, 730]];
  const d = `M${L[0].join(" ")}` + L.slice(1).map((p) => `L${p.join(" ")}`).join("") + [...R].reverse().map((p) => `L${p.join(" ")}`).join("") + "Z";
  const id = `c${++clipN}`;
  let s = path(d, { fill: "#a4606f", c: RED }) + `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">`;
  for (let y = 145, i = 0; y < 700; y += 42, i++) {
    s += path(`M500 ${y - 14}Q640 ${y + 22} 790 ${y}`, { c: "white", w: 12 }) + path(`M500 ${y - 14}Q640 ${y + 22} 790 ${y}`, { c: RED, w: 3, fill: "none" });
    for (let x = 520 + (i % 2) * 8; x < 780; x += 14) s += line([x, y + 13], [x - 3, y + 30], { c: "#f3d6df", w: 5 });
  }
  s += "</g>" + path(d, { c: RED, w: 3 });
  s += [[712, 175, 14, 40, 20], [628, 320, 13, 42, 10], [682, 440, 13, 40, 12], [563, 552, 11, 38, 10]].map(([x, y, rx, ry, r]) => ell(x, y, rx, ry, { fill: "#3f0d1c", c: "#3f0d1c", r })).join("");
  s += ell(582, 735, 53, 50, { fill: "white", w: 4, c: RED }) + ell(582, 735, 40, 38, { fill: RED, c: RED }) + [[565, 712], [585, 708], [602, 718], [555, 730], [575, 727], [595, 735], [612, 736], [562, 748], [582, 745], [600, 755], [575, 762], [588, 725]].map(([x, y]) => disc(x, y, 5, "white")).join("");
  s += text("Striations", 430, 108, { s: 44 }) + line([565, 105], [655, 150], { w: 2.5 }) + line([565, 105], [638, 192], { w: 2.5 });
  s += text("Nuclei", 380, 382, { s: 44 }) + line([492, 370], [622, 325], { w: 2.5 }) + line([492, 370], [674, 425], { w: 2.5 }) + line([492, 370], [560, 548], { w: 2.5 });
  await view(n, 290, 45, 500, 750, s, 0.7);
});

fig("biology-tissues-ws2-q71", async (n) => {
  // coordinates: the print at 2.2x
  const fibre = (d, w, c = "#4a90d9") => path(d, { c: "#2b6aa8", w: w + 4 }) + path(d, { c, w });
  const thin = (d, c = "#8b8fc7", w = 4) => path(d, { c, w });
  let s = blob([[205, 145], [300, 118], [420, 95], [560, 75], [700, 100], [800, 160], [862, 235], [845, 340], [860, 410], [780, 440], [640, 465], [520, 490], [420, 470], [330, 420], [300, 350], [215, 280], [200, 200]], { fill: "#fbefd9", c: "#fbefd9" });
  s += thin("M210 155L300 172Q370 180 430 200Q470 230 520 240M395 190Q430 170 470 165M520 165Q540 135 575 135M540 300Q590 330 620 320Q700 300 760 290M590 330Q620 380 670 400L740 402M670 400L680 415M545 250Q600 250 640 235M480 130Q520 165 545 150");
  s += thin("M205 232Q330 245 430 285", "#7cb98b") + thin("M718 165Q700 230 660 260Q610 340 590 450", "#7cb98b") + thin("M560 280Q640 250 700 215", "#7cb98b");
  s += fibre("M428 145Q500 180 560 215", 30) + fibre("M590 225Q680 220 760 240L815 275", 20) + fibre("M580 208L740 208", 6) + fibre("M640 150L685 140", 30);
  s += fibre("M290 340Q370 310 445 268", 44) + fibre("M370 425Q440 390 490 300L520 250", 36);
  // fibroblast
  s += path("M672 140C640 120 590 150 545 195C500 225 450 235 430 300C445 315 465 300 482 270Q495 260 500 270Q495 300 485 320Q505 325 525 295C545 250 570 215 620 185C640 175 665 175 678 162Z", { fill: "#8bc34a", c: "#4d7c1f", w: 3 }) + ell(575, 178, 28, 14, { fill: "#6aa53a", c: "#4d7c1f", w: 2, r: -35 });
  // macrophage, mast cell, plasma cell, others
  const star = (x, y, rx, ry, k) => poly([...Array(k * 2)].map((_, i) => { const a = (i * Math.PI) / k, m = i % 2 ? 0.72 : 1 + rnd() * 0.25; return [x + rx * m * Math.cos(a), y + ry * m * Math.sin(a)]; }), { fill: "#ea7a2f", c: "#b45309", w: 2 });
  s += star(280, 245, 88, 55, 17) + stipple(spline(oval(280, 245, 60, 38)), [215, 205, 345, 285], 11, 2, "#9a3412");
  s += star(542, 362, 34, 34, 13) + blob([[425, 420], [450, 380], [505, 372], [560, 398], [570, 425], [545, 455], [505, 475], [455, 468], [428, 448]], { fill: "#3b82c4", c: "#1e4e80" }) + stipple(spline([[440, 420], [470, 390], [540, 405], [550, 430], [500, 460], [445, 450]]), [430, 380, 570, 470], 10, 2.5, "#1e4e80");
  s += ell(700, 282, 40, 40, { fill: "#f0a830", c: "#b7791f" }) + ell(790, 355, 55, 38, { fill: "#c97b42", c: "#8a4b22", r: 10 }) + disc(700, 285, 15, "#d98e1c") + disc(785, 352, 17, "#9a5528");
  const t = (l, x, y) => text(l, x, y, { s: 26 });
  s += t("Reticular fibre", 298, 101) + line([297, 112], [297, 167], { w: 2.5 }) + t("Fibroblast", 572, 103) + line([573, 113], [616, 146], { w: 2.5 });
  s += t("Macrophage", 222, 385) + line([226, 355], [250, 258], { w: 2.5 }) + t("Collagen fibre", 282, 484) + line([308, 456], [386, 400], { w: 2.5 }) + t("Mast cell", 508, 517) + line([517, 490], [517, 435], { w: 2.5 }) + t("Plasma cell", 778, 512) + line([783, 485], [783, 368], { w: 2.5 });
  await view(n, 130, 65, 750, 465, s, 0.9);
});

fig("biology-tissues-ws2-q72", async (n) => {
  // coordinates: the print at 2x
  const back = (x0, y0, w, h) => stipple(`M${x0} ${y0}h${w}v${h}h${-w}Z`, [x0, y0, x0 + w, y0 + h], 14, 1.2, "#cbd5e1");
  const clip = (x0, y0, w, h, body) => { const id = `c${++clipN}`; return `<clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${body}</g>`; };
  // A: regular hexagonal cells, uniformly thick walls, empty lumens
  let a = "";
  for (let r = -1; r < 5; r++) for (let c = -1; c < 5; c++) {
    const x = 85 + c * 86 + (((r % 2) + 2) % 2) * 43, y = 95 + r * 66;
    const hex = (R) => [...Array(6)].map((_, i) => polar([x, y], R, 30 + 60 * i));
    a += poly(hex(49.7), { w: 3.5, fill: "#cbd5e1" }) + poly(hex(31), { w: 3, fill: "white" });
    // pits: fine channels through each wall, seen full size on the worksheet
    for (let i = 0; i < 6; i++) { const m = (R) => { const q = hex(R); return mix(q[i], q[(i + 1) % 6], 0.5); }; a += line(m(31), m(49.7), { w: 3 }); }
  }
  // B: thickenings dense and heavy
  const holes = [[110, 570, 30, 24], [185, 565, 25, 20], [255, 580, 22, 22], [330, 575, 26, 30], [95, 640, 22, 30], [170, 650, 35, 28], [250, 645, 26, 30], [330, 650, 28, 32], [115, 715, 30, 25], [190, 730, 20, 24], [240, 715, 24, 26], [300, 730, 28, 26], [90, 780, 24, 22], [165, 795, 26, 24], [240, 790, 22, 30], [320, 795, 30, 24], [360, 715, 16, 30]];
  let b = stipple("M58 540H370V832H58Z", [58, 540, 370, 832], 8, 3, "#334155");
  b += holes.map(([x, y, rx, ry]) => blob(oval(x, y, rx, ry, 0).map(([p, q]) => [p + (rnd() - 0.5) * 8, q + (rnd() - 0.5) * 8]), { fill: "white", w: 1.5, c: "#64748b" })).join("");
  // C: loose rounded cells with one nucleus each
  const cc = [[[55, 1045], [90, 1042], [118, 1070], [112, 1105], [75, 1118], [55, 1112]], [[125, 1085], [165, 1062], [215, 1080], [205, 1120], [165, 1135], [128, 1118]], [[305, 1090], [340, 1058], [390, 1072], [420, 1110], [385, 1132], [325, 1128]], [[150, 1210], [190, 1175], [265, 1180], [310, 1215], [280, 1265], [215, 1272], [165, 1250]], [[55, 1230], [85, 1222], [115, 1255], [105, 1310], [55, 1325]], [[165, 1300], [190, 1268], [230, 1275], [252, 1320], [225, 1358], [185, 1350]], [[248, 1285], [295, 1255], [345, 1262], [362, 1300], [330, 1340], [268, 1338]]];
  const nu = [[78, 1082], [165, 1098], [362, 1098], [232, 1225], [78, 1272], [212, 1325], [308, 1298]];
  const c = cc.map((p) => blob(p, { w: 4, fill: "white" }) + stipple(spline(p), [50, 1035, 430, 1365], 12, 2, "#334155")).join("") + nu.map(([x, y]) => ell(x, y, 15, 12, { fill: INK })).join("");
  // D: long brick-like cells in a sheet
  let d = "";
  const rows = [1488, 1518, 1548, 1578, 1612, 1642, 1676, 1710, 1745, 1790];
  const wob = (x, i) => Math.sin(x / 70 + i * 1.7) * 8;
  rows.forEach((y, i) => { if (!i) d += ""; d += path(spline([...Array(11)].map((_, k) => [35 + k * 50, y + wob(35 + k * 50, i)]), false), { w: 4 }); });
  rows.slice(0, -1).forEach((y, i) => { const h = rows[i + 1] - y; for (let x = 60 + ((i * 97) % 150); x < 500; x += 170) d += line([x, y + wob(x, i)], [x + 6, y + h + wob(x + 6, i + 1)], { w: 3.5 }); for (let x = 95 + ((i * 61) % 130); x < 500; x += 190) d += ell(x, y + h / 2 + wob(x, i), 13, 10, { fill: INK }); });
  d += stipple("M40 1485H515V1790H40Z", [40, 1485, 515, 1790], 16, 1.8, "#475569");
  const at = (dx, dy, k, body) => `<g transform="translate(${dx} ${dy}) scale(${k})">${body}</g>`;
  let s = at(0, 0, 1, clip(55, 50, 310, 345, a)) + at(470, -490, 1, b) + at(0, -520, 1, clip(55, 1030, 420, 350, c)) + at(450, -960, 1, clip(42, 1470, 475, 330, d));
  s += [["A", 210, 445], ["B", 684, 445], ["C", 250, 920], ["D", 730, 920]].map(([l, x, y]) => text(l, x, y, { s: 52, b: 1 })).join("");
  await view(n, 30, 30, 950, 920, s, 0.95);
});

// ---- acids, bases and salts ----------------------------------------------
const sb = (a, b) => `${a}<tspan dy="6" font-size="70%">${b}</tspan><tspan dy="-6">&#8203;</tspan>`;
const phGraph = (n, curve) => {
  const X = 95, Y = (v) => 360 - v * 17;
  const s = arrow([X, Y(0)], [X, 55], { w: 3.5 }) + arrow([X, Y(0)], [440, Y(0)], { w: 3.5 })
    + [7, 14].map((v) => line([X - 10, Y(v)], [X + 10, Y(v)], { w: 3 }) + text(v, X - 18, Y(v) + 10, { a: "end", s: 28 })).join("")
    + text("0", X - 14, Y(0) + 6, { a: "end", s: 28 }) + text("pH", X, 38, { s: 30 }) + path(curve(Y), { w: 3 })
    + text(`Mass of ${sb("Na", 2)}O`, 265, 402, { s: 28 }) + text("added", 265, 438, { s: 28 });
  return save(`fnd/${n}`, 470, 455, s, 1.15);
};
const Q27 = "chemistry-acids-bases-and-salts-ws1-q27-";
fig(Q27 + "a", (n) => phGraph(n, (Y) => `M95 ${Y(2)}C125 ${Y(8)} 165 ${Y(13.3)} 265 ${Y(13.4)}H400`));
fig(Q27 + "b", (n) => phGraph(n, (Y) => `M95 ${Y(13.4)}C135 ${Y(7)} 190 ${Y(3.4)} 320 ${Y(3.4)}H440`));
fig(Q27 + "c", (n) => phGraph(n, (Y) => `M95 ${Y(1)}L180 ${Y(7)}H400`));
fig(Q27 + "d", (n) => phGraph(n, (Y) => `M112 ${Y(15)}C135 ${Y(10)} 180 ${Y(7)} 250 ${Y(7)}H420`));

const GLASS = "#475569";
/** An upright test tube: mouth at y, round bottom ending at y + h, filled from `level` down. */
const tube = (x, y, w, h, o = {}) => {
  const r = w / 2, bot = y + h;
  let s = "";
  if (o.level !== undefined) s += path(`M${x - r} ${o.level}V${bot - r}A${r} ${r} 0 0 0 ${x + r} ${bot - r}V${o.level}Z`, { fill: o.fill ?? PALE, c: "none", w: 0 }) + ell(x, o.level, r, o.lip ?? 8, { fill: o.fill ?? PALE, c: o.c ?? GLASS, w: 1.8 });
  s += path(`M${x - r} ${y}V${bot - r}A${r} ${r} 0 0 0 ${x + r} ${bot - r}V${y}`, { c: o.c ?? GLASS, w: 2.8 });
  if (o.mouth !== false) s += ell(x, y, r, o.lip ?? 8, { c: o.c ?? GLASS, w: 2.5 });
  return s;
};
const grains = (x, y, w, h, k, o = {}) => [...Array(k)].map((_, i) => {
  const px = x + (rnd() - 0.5) * w, py = y + (rnd() - 0.5) * h;
  return o.white ? circ([px, py], 4 + rnd() * 2, { fill: "white", w: 1.6 }) : poly([[px - 6, py + 2], [px - 1, py - 5], [px + 6, py - 1], [px + 2, py + 5]], { fill: o.fill ?? INK, c: o.c ?? INK, w: 1.2 });
}).join("");
/** A dropper whose tip is at (x, y), lying up and to the right at `deg` above level. */
const dropper = (x, y, deg = 30, k = 1) => `<g transform="translate(${x} ${y}) rotate(${-deg}) scale(${k})"><path d="M0 0L22 -5H92V5H22Z" fill="white" stroke="${INK}" stroke-width="2.2"/><rect x="92" y="-9" width="10" height="18" fill="#9ca3af" stroke="${INK}" stroke-width="2"/><path d="M102 -8Q112 -12 122 -15Q140 -14 140 0Q140 14 122 15Q112 12 102 8Z" fill="#4b5563" stroke="${INK}" stroke-width="2.2"/></g>`;
const drops = (x, y0, y1, k) => [...Array(k)].map((_, i) => circ([x, y0 + ((y1 - y0) * i) / (k - 1)], 3.5, { fill: "#cbd5e1", c: GLASS, w: 1.2 })).join("");
const flame = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 -46C8 -30 22 -24 20 -10C19 2 8 6 0 6C-8 6 -19 2 -20 -10C-22 -24 -8 -30 0 -46Z" fill="#93c5fd" stroke="${BLUE}" stroke-width="2"/><path d="M0 -24C4 -14 10 -11 9 -4C8 3 -8 3 -9 -4C-10 -11 -4 -14 0 -24Z" fill="#fde68a"/></g>`;

fig("chemistry-acids-bases-and-salts-ws2-q47", async (n) => {
  // coordinates: the print at 1.2x
  const skin = "#fcd9b8";
  let s = "";
  // tilted test tube, mouth up and right
  s += `<g transform="translate(182 212) rotate(40)">` + path("M-40 -150V5A40 40 0 0 0 40 5V-150", { fill: "#f0f9ff", c: GLASS, w: 2.8 }) + ell(0, -150, 40, 13, { fill: "white", c: GLASS, w: 2.8 }) + "</g>";
  s += grains(180, 213, 52, 22, 34, { fill: "#1d4ed8", c: "#1e3a8a" }) + grains(190, 200, 30, 12, 8, { fill: "#1d4ed8", c: "#1e3a8a" });
  s += ["M212 176q6 -10 12 0t12 0", "M228 152q6 -10 12 0t12 0", "M196 186q6 -10 12 0t12 0", "M246 130q6 -10 12 0t12 0", "M232 120q6 -10 12 0t12 0", "M204 160q6 -10 12 0t12 0"].map((d) => path(d, { w: 2 })).join("");
  s += path("M318 66q4 -10 12 -8M330 78q8 -6 16 -2M322 48l6 -10", { w: 2 });
  // holder wire gripping the tube, held by a hand
  s += line([178, 60], [262, 112], { w: 3 }) + line([262, 112], [292, 138], { w: 2.5 }) + `<rect x="229" y="85" width="16" height="12" fill="${INK}" transform="rotate(32 237 91)"/>`;
  s += path("M92 36Q120 14 150 30Q165 36 170 45Q188 52 196 66Q190 74 178 66L162 60Q172 74 162 78Q150 74 146 64Q120 62 104 56Z", { fill: skin, w: 2.5 }) + path("M68 24Q88 26 100 20L112 56Q96 52 82 58Z", { fill: "#475569" }) + path("M150 44Q164 52 178 58", { w: 1.8 });
  // burner
  s += flame(188, 262, 0.55) + `<rect x="176" y="264" width="24" height="106" fill="#f1f5f9" stroke="${INK}" stroke-width="2.5"/><rect x="174" y="368" width="28" height="22" fill="#cbd5e1" stroke="${INK}" stroke-width="2.5"/>` + circ([188, 379], 5, { fill: "white", w: 2 }) + `<rect x="168" y="390" width="40" height="18" fill="#94a3b8" stroke="${INK}" stroke-width="2.5"/>` + path("M208 396Q232 392 252 400M208 406Q232 402 252 410", { w: 2.5 }) + path("M118 456Q118 408 188 408Q258 408 258 456Z", { fill: "#374151" });
  const t = (l, x, y) => text(l, x, y, { a: "start", s: 22 });
  s += t("Test tube holder", 40, 124) + line([200, 112], [212, 84], { w: 1.8 });
  s += t("Dry test tube", 360, 170) + line([266, 163], [352, 163], { w: 1.8 });
  s += t("Blue copper", 282, 222) + t("sulphate crystals", 254, 252) + line([196, 218], [274, 218], { w: 1.8 });
  s += t("Burner", 242, 332) + line([200, 325], [234, 325], { w: 1.8 });
  await view(n, 30, 5, 490, 465, s, 1.2);
});

fig("chemistry-acids-bases-and-salts-ws3-q13", async (n) => {
  // coordinates: the print at 2x
  let s = path("M170 458Q445 440 500 462V625Q500 662 465 665H210Q180 662 180 630V458Z", { fill: "#fefce8", c: "none", w: 0 });
  s += path("M180 250Q170 228 135 218Q150 205 180 212Q330 195 500 215V645Q500 672 470 672H210Q180 672 180 645V250", { c: GLASS, w: 3 }) + ell(340, 218, 160, 20, { c: GLASS, w: 2.5 }) + ell(340, 464, 160, 17, { c: INK, w: 2.5 });
  s += `<path d="M285 535Q335 518 385 535L425 648Q335 672 245 648Z" fill="#c07830" stroke="${INK}" stroke-width="2.5"/>` + ell(335, 535, 50, 12, { fill: "#d99a52" });
  for (const x of [303, 372]) s += `<rect x="${x - 5}" y="420" width="10" height="114" fill="#cbd5e1" stroke="${INK}" stroke-width="2"/>` + ell(x, 420, 12, 5, { fill: "#94a3b8" }) + ell(x, 436, 12, 5, { fill: "#94a3b8" });
  s += path("M298 428H224V72H366M372 428H448V185H628V126M628 88V72H562M516 72H442", { w: 3.5 });
  // battery
  for (let i = 0; i < 4; i++) s += line([372 + i * 20, 54], [372 + i * 20, 90], { w: 3 }) + line([382 + i * 20, 62], [382 + i * 20, 82], { w: 6 });
  // bulb and switch
  s += path("M516 72V60Q512 22 538 22Q564 22 562 60V72", { w: 3, fill: "#fef3c7" }) + path("M524 72V52Q538 26 552 52V72", { w: 2 }) + circ([538, 46], 8, { fill: "#f59e0b", w: 2 });
  s += circ([628, 96], 7, { w: 3 }) + circ([628, 119], 7, { w: 3 }) + path("M614 88Q604 107 614 127", { w: 3 });
  const lab = (l, x, y, o = {}) => text(l, x, y, { s: 28, a: "start", ...o });
  s += lab("6 volt battery", 288, 46, { a: "end" }) + line([296, 38], [330, 38], { w: 2.5 }) + arrow([330, 38], [364, 60], { w: 2.5 });
  s += lab("Bulb", 722, 44) + arrow([712, 34], [568, 34], { w: 2.5 }) + lab("Switch", 722, 114) + arrow([712, 104], [642, 104], { w: 2.5 });
  s += lab("Beaker", 612, 304) + arrow([602, 295], [503, 295], { w: 2.5 });
  s += lab("Nail", 612, 462) + arrow([602, 453], [382, 453], { w: 2.5 });
  s += lab("Dilute NaOH", 612, 502) + lab("solution", 612, 534) + arrow([602, 494], [452, 494], { w: 2.5 });
  s += lab("Rubber", 612, 580) + lab("cork", 612, 612) + arrow([602, 572], [408, 572], { w: 2.5 });
  await view(n, 60, 0, 830, 690, s, 0.85);
});

const indicatorTube = (liquid, clamp) => async (n) => {
  // coordinates: the print at 2x
  let s = tube(134, 128, 88, 276, { level: 292, fill: "#e2e8f0" });
  if (clamp) s += path("M90 228Q134 248 178 228", { w: 4 }) + path("M90 236Q134 256 178 236", { w: 2 }) + path("M90 230L66 232M178 230L190 226", { w: 4 }) + poly([[66, 224], [52, 232], [66, 240]], { fill: "white", w: 3 });
  s += drops(134, 110, 280, 9) + dropper(137, 96, 36, 1.15);
  const lab = (l, x, y) => text(l, x, y, { s: 27, a: "start" });
  s += lab("drops of universal indicator", 250, 200) + arrow([242, 191], [150, 191], { w: 2.5 }) + lab(liquid, 250, 370) + arrow([242, 361], [150, 361], { w: 2.5 });
  await view(n, 30, -24, 570, 449, s, 1.1);
};
fig("chemistry-acids-bases-and-salts-ws3-q14", indicatorTube("dilute sodium bicarbonate", true));
fig("chemistry-acids-bases-and-salts-ws3-q15", indicatorTube("dilute hydrochloric acid", false));

fig("chemistry-acids-bases-and-salts-ws3-q16", async (n) => {
  // coordinates: the print at 2x
  let s = path("M127 365H283L315 452Q320 472 300 472H110Q92 472 96 452Z", { fill: PALE, c: "none", w: 0 });
  s += path("M187 150H229V228L315 452Q320 476 298 476H112Q90 476 96 452L187 228Z", { c: GLASS, w: 3 }) + line([127, 365], [283, 365], { c: GLASS, w: 1.8 });
  s += grains(206, 458, 190, 22, 70);
  // thistle funnel: its stem ends above the liquid
  s += `<rect x="202" y="70" width="12" height="266" fill="white" stroke="${INK}" stroke-width="2.5"/>` + path("M202 72Q180 56 196 40M214 72Q236 56 220 40", { w: 2.5 });
  s += `<rect x="187" y="132" width="42" height="26" fill="${INK}"/>`;
  s += path("M226 132V116H594V262M226 145H240V129H580V262", { w: 2.5 }) + line([226, 129], [226, 132], { w: 2.5 });
  // lime water tube
  s += tube(591, 250, 100, 215, { level: 358, fill: "#e2e8f0", mouth: false }) + `<rect x="539" y="244" width="104" height="18" fill="#9ca3af" stroke="${INK}" stroke-width="2.5"/>` + path("M580 262V336M594 262V336", { w: 2.5 });
  s += [...Array(30)].map(() => disc(553 + rnd() * 76, 375 + rnd() * 70, 1.5, GLASS)).join("");
  const lab = (l, x, y) => text(l, x, y, { s: 27, a: "start" });
  s += lab(`${sb("CH", 3)}COOH`, 272, 36) + arrow([262, 28], [224, 44], { w: 2.5 });
  s += lab(`${sb("Na", 2)}${sb("CO", 3)}`, 362, 468) + line([292, 458], [352, 458], { w: 2.5 });
  s += lab("Lime water", 682, 420) + arrow([672, 412], [607, 412], { w: 2.5 });
  await view(n, 75, 0, 760, 495, s, 0.95);
});

fig("chemistry-acids-bases-and-salts-ws3-q17", async (n) => {
  // coordinates: the print at 2x
  const LB = "#0284c7";
  const t = (x, y, h) => tube(x, y, 78, h, { c: LB, lip: 9 });
  const pour = (x, y) => `<g transform="translate(${x} ${y}) rotate(-34)"><path d="M0 -32H92Q126 -30 126 0Q126 30 92 32H0Z" fill="#bae6fd" stroke="${LB}" stroke-width="2.8"/><ellipse cx="0" cy="0" rx="9" ry="32" fill="white" stroke="${LB}" stroke-width="2.8"/></g>`;
  const burner = (x, y) => flame(x, y + 40, 0.9) + `<rect x="${x - 6}" y="${y + 46}" width="12" height="52" fill="#9ca3af" stroke="${INK}" stroke-width="2.5"/>`;
  const lab = (l, x, y, a = "middle") => text(l, x, y, { s: 25, a });
  const up = (x, y1, y2) => arrow([x, y1], [x, y2], { w: 3 });
  let s = "";
  // I
  s += pour(132, 98) + t(112, 128, 204) + drops(108, 165, 240, 5) + grains(112, 305, 52, 26, 24);
  s += lab("Dilute NaOH", 228, 152) + up(238, 130, 98) + lab("Zinc", 184, 292, "start") + line([135, 296], [178, 286], { w: 2 }) + lab("I", 112, 362);
  // II
  s += t(478, 128, 204) + grains(478, 296, 58, 16, 22, { white: true }) + grains(478, 314, 48, 12, 12);
  s += lab("NaOH", 562, 240, "start") + lab("pellets", 562, 268, "start") + arrow([556, 246], [496, 292], { w: 2 }) + lab("Zinc", 412, 312, "end") + line([418, 304], [462, 312], { w: 2 }) + lab("II", 478, 362);
  // III
  s += t(188, 422, 160) + grains(188, 546, 56, 16, 22, { white: true }) + grains(188, 564, 46, 10, 12) + burner(188, 586);
  s += lab("NaOH", 270, 522, "start") + lab("pellets", 270, 550, "start") + arrow([264, 526], [204, 544], { w: 2 }) + lab("Zinc", 104, 588, "end") + line([110, 580], [170, 564], { w: 2 }) + lab("III", 188, 718);
  // IV
  s += pour(450, 502) + t(430, 532, 214) + drops(426, 570, 650, 5) + grains(430, 724, 52, 22, 24) + burner(430, 750);
  s += lab("Dilute NaOH", 545, 538) + up(556, 516, 484) + lab("Zinc", 502, 712, "start") + line([455, 718], [496, 708], { w: 2 }) + lab("IV", 430, 884);
  await view(n, 25, 0, 640, 895, s, 0.75);
});

const universalTube = (x, y, letter, name, fill, c = GLASS) => tube(x, y, 118, 420, { level: y + 215, fill, c, lip: 14 }) + drops(x, y - 5, y + 200, 10) + dropper(x + 4, y - 45, 30, 1.25)
  + text(`(${letter})`, x, y + 462, { s: 36 }) + text(name, x, y + 500, { s: 36 });

fig("chemistry-acids-bases-and-salts-ws3-q18", async (n) => {
  const s = universalTube(140, 185, "P", "Green", "#16a34a") + universalTube(420, 185, "Q", "Red", "#dc2626") + universalTube(700, 185, "R", "Violet", "#8b5cf6");
  await save(`fnd/${n}`, 880, 705, s, 0.9);
});

fig("chemistry-acids-bases-and-salts-ws3-q19", async (n) => {
  // coordinates: the print at 3x
  let s = tube(140, 175, 132, 345, { level: 300, fill: "#e2e8f0", mouth: false });
  s += grains(140, 488, 96, 40, 55);
  s += `<rect x="70" y="155" width="140" height="26" fill="#cbd5e1" stroke="${INK}" stroke-width="3"/>`;
  s += `<rect x="96" y="100" width="18" height="315" fill="white" stroke="${INK}" stroke-width="3"/>` + path("M96 102Q76 84 90 62M114 102Q134 84 120 62", { w: 3 });
  s += path("M150 250V108H248M168 250V126H248", { w: 3 });
  const lab = (l, x, y) => text(l, x, y, { s: 34, a: "start" });
  s += lab(`${sb("CH", 3)}COOH`, 222, 60) + path("M214 48H148L126 60", { w: 3, arrow: true });
  s += lab(`${sb("CO", 2)}`, 262, 130) + lab("(Gas)", 262, 172) + lab("X", 262, 492) + line([175, 482], [252, 482], { w: 2.5 });
  await view(n, 40, 20, 370, 530, s, 1.1);
});

fig("chemistry-acids-bases-and-salts-ws3-q20", async (n) => {
  const s = universalTube(190, 180, "P", "Green", "#15803d", "#0369a1") + universalTube(190, 900, "Q", "Red", "#dc2626", "#0369a1") + universalTube(190, 1620, "R", "Violet", "#c026d3", "#0369a1");
  await save(`fnd/${n}`, 410, 2140, s, 0.75);
});

fig("chemistry-acids-bases-and-salts-ws3-q21", async (n) => {
  // coordinates: the print at 4x
  const frame = (x, y, body) => `<rect x="${x}" y="${y}" width="236" height="236" fill="white" stroke="${INK}" stroke-width="5"/><g transform="translate(${x} ${y})">${body}</g>`;
  const K = (d) => path(d, { fill: INK, w: 2 });
  const cross = K("M22 58L58 22L118 82L178 22L214 58L154 118L214 178L178 214L118 154L58 214L22 178L82 118Z");
  const skull = path("M62 90C60 20 176 20 174 90C174 112 166 122 152 128V154Q118 170 84 154V128C70 122 62 112 62 90Z", { w: 6 }) + disc(94, 98, 18) + disc(142, 98, 18) + K("M118 120L107 140H129Z") + line([92, 154], [144, 154], { w: 4 })
    + line([48, 152], [190, 196], { w: 15 }) + line([190, 152], [48, 196], { w: 15 }) + [[44, 146], [36, 160], [194, 146], [202, 160], [44, 202], [36, 188], [194, 202], [202, 188]].map(([x, y]) => disc(x, y, 9)).join("");
  const bomb = K("M30 110L72 100L100 112L118 140L124 170L150 200L100 204L40 196L28 160Z")
    + [[[40, 104], [36, 24], [60, 24], [66, 100]], [[74, 100], [90, 22], [118, 22], [94, 104]], [[94, 108], [142, 24], [170, 26], [110, 118]], [[108, 124], [192, 34], [214, 56], [118, 138]], [[120, 142], [210, 92], [216, 120], [122, 156]], [[126, 160], [214, 146], [214, 168], [128, 174]], [[130, 178], [214, 190], [214, 212], [140, 198]]].map((q) => poly(q, { fill: INK, w: 2 })).join("");
  const env = K("M62 196C70 150 72 110 58 82L22 50L36 44L64 70L52 22L66 20L80 62L90 30L100 34L92 80L140 56L144 64L96 100C90 130 92 160 104 196Z") + line([4, 140], [232, 140], { w: 5 })
    + path("M60 206C90 160 130 140 188 132L206 126L202 148C188 180 140 200 60 206Z", { fill: "white", w: 6 }) + disc(178, 146, 6) + K("M8 222Q90 196 130 208Q180 190 228 214V230H8Z");
  const corr = [[84, 38, -12], [48, 80, 8]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="0" y="0" width="62" height="22" rx="11" fill="white" stroke="${INK}" stroke-width="5"/></g>`).join("")
    + [[70, 116], [92, 106], [128, 118], [144, 110], [60, 136], [140, 82]].map(([x, y]) => disc(x, y, 4)).join("") + K("M6 166H84V184H6Z") + K("M100 172C110 150 140 142 170 146C196 130 220 140 232 146V198C200 214 160 204 130 200L100 190L126 184Z") + path("M30 162l10 -16M46 160v-20M62 162l-8 -14M122 142l10 -18M140 140l-2 -18", { w: 4 });
  const flam = K("M122 14C112 50 142 62 148 88C158 82 160 70 158 62C184 84 200 112 196 130L214 120C212 170 180 200 122 200C64 200 30 170 36 116L62 132C50 100 66 80 84 66C82 84 90 92 98 96C92 60 118 44 122 14Z") + path("M116 200L100 168L112 172L108 148L124 164L132 136L138 166L154 150L142 184L128 200Z", { fill: "white", c: "white" }) + K("M64 212H196V224H64Z");
  const oxid = K("M114 20C104 50 130 58 136 82C144 76 146 68 144 60C168 82 178 104 172 124L186 112C188 134 176 160 160 172L70 168C56 150 50 130 52 110L72 124C66 98 78 80 92 70C90 86 98 94 104 96C98 62 112 44 114 20Z") + circ([114, 168], 48, { fill: "white", w: 6 }) + K("M114 92C108 108 104 120 114 126C124 120 120 108 114 92Z").replace(`fill="${INK}"`, 'fill="white"');
  const alarm = `<rect x="24" y="24" width="58" height="56" fill="none" stroke="${INK}" stroke-width="5"/><rect x="36" y="36" width="34" height="32" fill="none" stroke="${INK}" stroke-width="4"/>` + disc(53, 52, 9)
    + path("M42 232C30 200 16 170 18 134Q30 124 40 138V166L40 70Q52 56 66 70V132Q80 122 88 136Q102 130 108 144Q120 140 122 156C124 190 112 206 108 232", { w: 5, fill: "white" })
    + path("M230 200C180 190 150 150 140 130C170 132 190 150 212 160C180 130 150 100 146 36C170 60 176 90 206 112C200 80 196 50 188 22C216 50 226 80 230 100M230 214C200 220 170 210 158 196C180 196 200 192 214 190", { w: 5 });
  const t = (l, x, y) => `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="44" font-weight="bold" fill="${INK}" text-anchor="middle">${l}</text>`;
  const s = frame(46, 14, cross) + frame(343, 14, skull) + frame(684, 14, bomb) + frame(982, 14, env) + frame(54, 315, corr) + frame(354, 315, flam) + frame(683, 315, oxid) + frame(980, 315, alarm)
    + t("I", 318, 294) + t("II", 960, 294) + t("III", 328, 600) + t("IV", 960, 600);
  await view(n, 25, 0, 1215, 615, s, 0.7);
});

fig("chemistry-acids-bases-and-salts-ws3-q22", async (n) => {
  const C = ["#ee2a24", "#f1501f", "#f47c20", "#f9a51a", "#ffcb08", "#f2d93f", "#d9e270", "#b0c65c", "#86a343", "#547f37", "#356150", "#0c3a78", "#06306e", "#032864", "#011f57"];
  const w = 55;
  const s = C.map((c, i) => `<rect x="${20 + i * w}" y="42" width="${w}" height="72" fill="${c}" stroke="${INK}" stroke-width="2"/>` + text(i, 20 + i * w + w / 2, 30, { s: 24 })).join("");
  await save(`fnd/${n}`, 40 + 15 * w, 128, s, 1);
});

/** A flame held on a splint over (x, y). */
const splint = (x, y) => flame(x, y, 1.15) + line([x + 12, y - 8], [x + 70, y - 70], { w: 5 });
const gran = (x, y, w = 50, h = 22) => grains(x, y, w, h, 34, { fill: "#64748b" });

fig("chemistry-acids-bases-and-salts-ws3-q23", async (n) => {
  // coordinates: the print at 2x
  const t = (l, x, y, a = "start") => text(l, x, y, { s: 25, a });
  const roman = (l, x, y) => text(l, x, y, { s: 28, b: 1 });
  const liquid = (x, y) => t("dilute", x + 70, y) + t("HCl", x + 70, y + 28) + arrow([x + 62, y - 6], [x + 14, y - 6], { w: 2.5 });
  const zinc = (x, y) => t("Zinc", x + 70, y + 8) + line([x + 24, y], [x + 62, y], { w: 2 });
  const cork = (x, y) => `<rect x="${x - 38}" y="${y}" width="76" height="34" fill="#475569" stroke="${INK}" stroke-width="2.5"/>`;
  const pipe = (x, y1, y2) => `<rect x="${x - 8}" y="${y1}" width="16" height="${y2 - y1}" fill="white" stroke="${INK}" stroke-width="2.5"/>`;
  let s = "";
  // I: a long tube through the cork, down into the acid
  s += tube(106, 118, 76, 238, { level: 240, mouth: false }) + gran(106, 336) + pipe(106, 78, 330) + cork(106, 128) + splint(106, 66) + liquid(106, 250) + zinc(106, 326) + roman("I", 106, 396);
  // II: open tube
  s += tube(320, 128, 76, 228, { level: 212 }) + gran(320, 336) + splint(320, 100) + liquid(320, 230) + zinc(320, 330) + roman("II", 320, 396);
  // III: open tube, nearly full
  s += tube(106, 535, 76, 232, { level: 550 }) + gran(106, 746) + splint(106, 500) + liquid(106, 612) + zinc(106, 742) + roman("III", 106, 808);
  // IV: a short tube in the cork, above the acid
  s += tube(320, 530, 76, 237, { level: 660, mouth: false }) + gran(320, 746) + cork(320, 552) + pipe(320, 500, 626) + splint(320, 486) + liquid(320, 672) + zinc(320, 742) + roman("IV", 320, 808);
  await view(n, 30, 0, 480, 820, s, 0.95);
});

fig("chemistry-acids-bases-and-salts-ws3-q24", async (n) => {
  // coordinates: the print at 2x
  const scoop = (x, y) => poly([[x - 36, y + 10], [x + 8, y - 14], [x + 66, y - 14], [x + 24, y + 12]], { fill: "#e2e8f0", w: 2.5 }) + line([x + 60, y - 14], [x + 170, y - 140], { w: 4 }) + line([x + 70, y - 12], [x + 176, y - 134], { w: 4 });
  const falling = (x, y, k, h) => [...Array(k)].map((_, i) => { const px = x - 16 + rnd() * 34, py = y + (i * h) / k; return poly([[px - 6, py], [px, py - 6], [px + 6, py + 1], [px, py + 6]], { fill: "#475569", w: 1.2 }); }).join("");
  const t = (l, x, y) => text(l, x, y, { s: 27, a: "start" });
  let s = tube(300, 352, 96, 220, { level: 420, fill: "#bae6fd" }) + scoop(300, 92) + falling(300, 108, 30, 230) + grains(292, 90, 44, 10, 10);
  s += tube(300, 820, 108, 300, { level: 945, fill: "#93c5fd" }) + scoop(300, 705) + falling(300, 724, 38, 190) + grains(294, 703, 48, 10, 14);
  s += t("Zinc granules", 40, 103) + arrow([222, 94], [270, 94], { w: 2.5 });
  s += t("Solid sodium", 40, 690) + t("carbonate", 40, 722) + arrow([210, 704], [268, 704], { w: 2.5 });
  s += text("(A)", 300, 622, { s: 30 }) + text("(B)", 300, 1172, { s: 30 });
  await view(n, 20, 0, 500, 1190, s, 0.85);
});

fig("chemistry-acids-bases-and-salts-ws3-q25", async (n) => {
  const set = (x, y, roman, liq, solid, zincky) => {
    const cx = x + 150;
    const flask = `M${cx - 20} 110V196A74 74 0 1 0 ${cx + 20} 196V110`;
    let g = path(`M${cx - 70} 266H${cx + 70}A74 74 0 0 1 ${cx - 70} 266Z`, { fill: PALE, c: "none", w: 0 }) + line([cx - 70, 266], [cx + 70, 266], { w: 1.8, c: GLASS });
    g += path(flask, { c: GLASS, w: 3 });
    g += zincky ? grains(cx, 322, 70, 12, 22, { fill: "#64748b" }) : [...Array(45)].map(() => circ([cx - 36 + rnd() * 72, 314 + rnd() * 16], 3.5, { fill: "white", w: 1.5 })).join("");
    g += `<rect x="${cx - 25}" y="92" width="50" height="34" fill="${SKY}" stroke="${INK}" stroke-width="2.5"/>` + path(`M${cx - 8} 146V62H${cx + 138}M${cx + 6} 146V76H${cx + 138}`, { w: 2.5 });
    // stand and clamp
    g += line([x + 40, 60], [x + 40, 352], { w: 8 }) + `<rect x="${x + 8}" y="352" width="76" height="12" fill="${INK}"/><rect x="${x + 30}" y="158" width="20" height="24" fill="${INK}"/>` + line([x + 14, 170], [cx - 22, 170], { w: 6 }) + `<rect x="${cx - 38}" y="158" width="76" height="22" fill="${INK}"/>`;
    const t = (l, tx, ty) => text(l, tx, ty, { s: 23, a: "start", halo: 1 });
    g += line([cx + 10, 278], [cx + 66, 222], { w: 2 }) + t("Dilute", cx + 68, 204) + t(liq, cx + 68, 232);
    g += line([cx + 24, 322], [cx + 80, 300], { w: 2 }) + t(solid, cx + 82, 308);
    return `<g transform="translate(0 ${y})">${g}${text(roman, cx, 392, { s: 28, b: 1 })}</g>`;
  };
  const c = `${sb("Na", 2)}${sb("CO", 3)}`;
  const s = set(0, 0, "I", "HCl", "Zinc", true) + set(370, 0, "II", "NaOH", "Zinc", true) + set(0, 390, "III", "HCl", c, false) + set(370, 390, "IV", "NaOH", c, false);
  await save(`fnd/${n}`, 730, 800, s, 1.1);
});

fig("chemistry-acids-bases-and-salts-ws3-q26", async (n) => {
  // coordinates: the print at 2x
  const t = (l, x, y) => text(l, x, y, { s: 25, a: "start" });
  const clampL = (x, y) => `<rect x="${x - 142}" y="${y - 14}" width="44" height="28" rx="4" fill="${INK}"/>` + line([x - 100, y], [x - 42, y], { w: 5 }) + ell(x - 80, y, 5, 13, { fill: INK }) + path(`M${x - 42} ${y - 4}Q${x} ${y + 12} ${x + 46} ${y - 4}M${x - 42} ${y + 6}Q${x} ${y + 22} ${x + 46} ${y + 6}`, { w: 3 });
  const row = (x, y, l, dy) => arrow([x + 100, y], [x + 22, y], { w: 2.5 }) + (dy ? "" : "") + t(l, x + 108, y + 8);
  let s = "";
  s += tube(190, 55, 76, 245, { level: 182 }) + gran(190, 280, 48, 20) + clampL(190, 110) + row(190, 208, "dilute HCl") + row(190, 272, "Zinc") + text("I", 190, 34, { s: 30, b: 1 });
  s += tube(590, 55, 76, 245, { level: 182 }) + path("M553 268A37 32 0 0 0 627 268Z", { fill: "#38bdf8", c: "#0284c7" }) + clampL(590, 110) + row(590, 208, "dilute HCl") + arrow([690, 270], [606, 278], { w: 2.5 }) + t("sodium", 698, 262) + t("carbonate", 698, 292) + text("II", 590, 34, { s: 30, b: 1 });
  s += tube(190, 390, 76, 245, { level: 520 }) + gran(190, 616, 48, 18) + clampL(190, 440) + row(190, 540, "NaOH") + row(190, 606, "Zinc") + text("III", 190, 372, { s: 30, b: 1 });
  s += flame(190, 688, 1) + `<rect x="184" y="694" width="12" height="46" fill="white" stroke="${INK}" stroke-width="2.5"/>` + path("M150 766Q150 738 190 738Q230 738 230 766Z", { fill: SKY });
  s += tube(505, 418, 76, 250, { level: 545 }) + path("M468 633A37 35 0 0 0 542 633Z", { fill: "#38bdf8", c: "#0284c7" }) + clampL(505, 470) + row(505, 574, "NaOH") + row(505, 640, "sodium carbonate") + text("IV", 505, 398, { s: 30, b: 1 });
  await view(n, 35, 0, 800, 780, s, 0.8);
});

const strip = async (n, paper, leftFill, rightFill, rightLabel, liquid, leftLabel, dots) => {
  // a white tile seen at a slant, with a strip of paper on it
  let s = poly([[185, 150], [685, 175], [620, 360], [120, 318]], { fill: "#f8fafc" }) + poly([[120, 318], [620, 360], [620, 378], [120, 336]], { fill: "#cbd5e1" }) + poly([[620, 360], [685, 175], [685, 193], [620, 378]], { fill: "#cbd5e1" });
  s += poly([[230, 218], [380, 224], [356, 286], [206, 278]], { fill: leftFill, c: "#0284c7", w: 3 }) + poly([[380, 224], [550, 232], [526, 296], [356, 286]], { fill: rightFill, c: paper, w: 2 });
  s += dots ? stipple("M380 224L550 232L526 296L356 286Z", [356, 224, 550, 296], 17, 3.5, "#93c5fd") : "";
  s += dropper(452, 120, 30, 1.25) + [140, 162, 184, 206, 228, 250].map((y) => circ([450, y], 5, { fill: "#93c5fd", c: "#0369a1", w: 1.5 })).join("");
  const t = (l, x, y, a = "start") => text(l, x, y, { s: 25, a });
  s += t(liquid, 560, 143) + arrow([550, 134], [465, 138], { w: 2.5 }) + t(leftLabel, -88, 248) + arrow([leftLabel === "pH strip" ? 12 : 112, 240], [262, 250], { w: 2.5 }) + t(rightLabel, 705, 288) + arrow([695, 280], [528, 264], { w: 2.5 });
  await save(`fnd/${n}`, 970, 400, `<g transform="translate(100 0)">${s}</g>`, 0.9);
};
fig("chemistry-acids-bases-and-salts-ws3-q27", (n) => strip(n, "#991b1b", "#bfdbfe", "#dc2626", "Red", "Liquid", "Blue litmus paper", true));
fig("chemistry-acids-bases-and-salts-ws3-q29", (n) => strip(n, "#6b21a8", "white", "#a855f7", "violet colour", "Unknown liquid", "pH strip", false));

fig("chemistry-acids-bases-and-salts-ws3-q28", async (n) => {
  // coordinates: the print at 2x
  let s = path("M106 600Q330 585 490 600V785Q488 810 460 810H136Q108 808 106 780Z", { fill: "#fff1f2", c: "none", w: 0 });
  s += path("M106 318Q92 298 58 288Q90 272 130 280Q330 262 490 282V790Q490 815 462 815H136Q106 815 106 785V318", { w: 3 }) + ell(300, 288, 188, 34, { w: 2.5 }) + ell(298, 602, 188, 20, { w: 2.5 });
  s += [...Array(34)].map(() => { const x = 120 + rnd() * 340, y = 620 + rnd() * 165; return line([x, y], [x + 10 + rnd() * 14, y - 2], { c: "#e11d48", w: 3 }); }).join("");
  s += path("M218 690Q285 672 352 690L378 798Q285 822 192 798Z", { fill: "#1f2937" });
  for (const x of [254, 344]) s += `<rect x="${x - 6}" y="558" width="12" height="132" fill="#cbd5e1" stroke="${INK}" stroke-width="2"/>` + ell(x, 548, 14, 6, { fill: "#94a3b8" }) + ell(x, 566, 14, 6, { fill: "#94a3b8" });
  s += path("M248 558H166V80H340M354 558H440V215H656V148M656 104V80H580M518 80H424", { w: 3.5 });
  for (let i = 0; i < 4; i++) s += line([340 + i * 28, 52], [340 + i * 28, 108], { w: 5 }) + line([354 + i * 28, 64], [354 + i * 28, 96], { w: 8 });
  s += path("M518 80V62Q520 22 548 22Q578 22 580 62V80", { w: 3.5, fill: "#fef3c7" }) + path("M530 80V52Q548 26 564 52V80", { w: 2.5 }) + path("M548 12V0M516 20L502 6M580 20L594 6M506 44L488 40M590 44L608 40", { c: "#e11d48", w: 5 });
  s += circ([656, 113], 9, { w: 3.5 }) + circ([656, 139], 9, { w: 3.5 }) + path("M642 104Q628 126 642 150", { w: 3.5 });
  s += text("−", 312, 66, { s: 40 }) + text("+", 450, 66, { s: 34 }) + text("Solution", 652, 728, { s: 36, a: "start" }) + arrow([642, 716], [450, 660], { w: 2.5 });
  await view(n, 40, -12, 780, 845, s, 0.75);
});

const want = process.argv.slice(2);
for (const [name, fn] of Object.entries(figs)) {
  if (want.length && !want.some((w) => (w.startsWith("=") ? name.endsWith(w.slice(1)) : name.includes(w)))) continue;
  seed = 7;
  clipN = 0;
  await fn(name);
}
