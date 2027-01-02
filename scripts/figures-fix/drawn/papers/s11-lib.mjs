import { line, path, curve, oval, circ, dot, F, INK } from "./kit.mjs";
export const LEAF = "#bbf7d0", DG = "#166534", ROOT = "#57534e";
/** A fan-shaped, two-lobed leaf: base (bx,by), outer middle (tx,ty), half spread in degrees */
export const fan = (bx, by, tx, ty, sp = 50, o = {}) => {
  const a = Math.atan2(ty - by, tx - bx), L = Math.hypot(tx - bx, ty - by), s = (sp * Math.PI) / 180;
  const p = (d, r) => `${(bx + r * Math.cos(a + d)).toFixed(1)} ${(by + r * Math.sin(a + d)).toFixed(1)}`;
  let v = path(`M${p(0, 0)}Q${p(-s, L * 0.55)} ${p(-s * 0.9, L * 0.95)}Q${p(-s * 0.45, L * 1.2)} ${p(-0.08, L * 1.05)}L${p(0, L * 0.68)}L${p(0.08, L * 1.05)}Q${p(s * 0.45, L * 1.2)} ${p(s * 0.9, L * 0.95)}Q${p(s, L * 0.55)} ${p(0, 0)}Z`, { fill: LEAF, c: DG, w: o.w ?? 1.2 });
  for (const d of [-0.65, -0.32, 0.32, 0.65]) v += path(`M${p(0, L * 0.12)}L${p(d * s, L * 0.88)}`, { c: DG, w: (o.w ?? 1.2) * 0.5 });
  return v;
};
/** Points along a polyline every `step` with direction */
const walk = (pts, step) => { const out = []; let left = step; for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], d = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d; while (left <= d) { out.push([a[0] + ux * left, a[1] + uy * left, ux, uy]); left += step; } left -= d; } return out; };
/** Selaginella, drawn in the pixels of picture 2283 (a); M maps a point */
export const selaginella = (M, k = 1) => {
  const P = (a) => a.map(([x, y]) => M(x, y));
  const leafy = (pts, w) => { const q = P(pts); let s = ""; const W = walk(q, 4.6 * k); W.forEach(([x, y, ux, uy], i) => { const t = w * k * (i > W.length - 4 ? 0.7 : 1); for (const sg of [-1, 1]) { const ex = x + (ux * 0.75 - sg * uy * 0.75) * t, ey = y + (uy * 0.75 + sg * ux * 0.75) * t; s += oval((x + ex) / 2, (y + ey) / 2, t * 0.56, t * 0.25, { fill: LEAF, c: DG, w: 0.9 * k, r: (Math.atan2(ey - y, ex - x) * 180) / Math.PI }); } }); return s + curve(q, { c: DG, w: 2 * k }); };
  const thin = (pts, w = 1.6) => curve(P(pts), { c: ROOT, w: w * k });
  let s = "";
  s += thin([[137, 184], [125, 196], [121, 215], [122, 240]], 3.4);
  for (const r of [[[122, 240], [104, 252], [92, 270], [74, 280]], [[122, 240], [118, 262], [106, 280], [90, 286]], [[122, 240], [132, 262], [133, 276], [122, 288]], [[122, 240], [140, 260], [142, 276], [140, 288]], [[122, 240], [147, 260], [166, 274], [172, 288]], [[140, 252], [165, 258], [188, 262], [208, 277]], [[105, 252], [100, 270], [82, 276]], [[166, 274], [188, 280]], [[181, 261], [176, 278], [166, 286]]]) s += thin(r);
  for (const r of [[[42, 180], [33, 196], [22, 208], [20, 224], [8, 235], [10, 242]], [[185, 178], [188, 192], [204, 196], [208, 203], [218, 200]], [[225, 174], [222, 194], [232, 204], [230, 216], [222, 222]], [[248, 155], [250, 170], [262, 172], [272, 182]]]) s += thin(r);
  s += leafy([[6, 185], [38, 176], [92, 170], [146, 176], [185, 171], [214, 163], [236, 153], [245, 137]], 8);
  s += leafy([[88, 170], [97, 152], [112, 138], [130, 126], [153, 116]], 8);
  s += leafy([[104, 143], [92, 127], [68, 108]], 7);
  s += leafy([[40, 178], [60, 198], [78, 208], [117, 231]], 8);
  s += leafy([[60, 198], [58, 222], [40, 257]], 7.5);
  s += leafy([[76, 208], [90, 230], [95, 248]], 7);
  s += leafy([[138, 178], [165, 196], [195, 210], [221, 220]], 7.5);
  s += leafy([[150, 185], [162, 208], [175, 232], [207, 242]], 7.5);
  s += leafy([[170, 222], [166, 246]], 5);
  s += leafy([[236, 154], [256, 150], [277, 149]], 7);
  s += leafy([[226, 166], [240, 182], [259, 186]], 6.5);
  return s;
};
/** Floating water fern, drawn in the pixels of picture 2283 (b) */
export const salvinia = (M, k = 1) => {
  const P = (a) => a.map(([x, y]) => M(x, y));
  let s = "";
  const roots = [[946, 320, 880, 450, 850, 670], [962, 330, 900, 520, 880, 715], [978, 360, 925, 520, 905, 705], [1000, 400, 950, 560, 945, 760], [1018, 450, 975, 640, 955, 845], [1010, 480, 990, 650, 1005, 840], [1048, 450, 1030, 620, 1048, 800], [1078, 430, 1075, 600, 1100, 765], [1130, 420, 1125, 560, 1140, 730], [1160, 420, 1165, 520, 1155, 635], [1185, 420, 1205, 560, 1185, 720], [1210, 420, 1225, 530, 1215, 635], [1228, 420, 1255, 530, 1248, 655], [1150, 545, 1135, 600, 1105, 625]];
  for (const r of roots) {
    const q = [0, 2, 4].map((i) => M((r[i] - 43) / 2.79, (r[i + 1] - 24) / 2.79));
    const B = Array.from({ length: 13 }, (_, i) => { const t = i / 12; return [0, 1].map((j) => (1 - t) ** 2 * q[0][j] + 2 * t * (1 - t) * q[1][j] + t * t * q[2][j]); });
    for (const [x, y, ux, uy] of walk(B, 3.4 * k)) for (const sg of [-1, 1]) s += line(x, y, x + (-sg * uy + ux * 0.6) * 3.6 * k, y + (sg * ux + uy * 0.6) * 3.6 * k, { c: ROOT, w: 0.8 * k });
    s += curve(B, { c: ROOT, w: 1.5 * k });
  }
  s += curve(P([[317, 95], [345, 97], [375, 95], [400, 90], [425, 100], [452, 97]]), { c: DG, w: 3 * k });
  const leaf = (x, y, rx, ry, deg) => { const a = (deg * Math.PI) / 180, R = (u, v) => M(x + u * Math.cos(a) - v * Math.sin(a), y + u * Math.sin(a) + v * Math.cos(a)); let q = curve([R(0, -ry), R(rx * 0.85, -ry * 0.6), R(rx, 0), R(rx * 0.75, ry * 0.7), R(0, ry), R(-rx * 0.75, ry * 0.7), R(-rx, 0), R(-rx * 0.85, -ry * 0.6)], { closed: true, fill: LEAF, c: DG, w: 1.3 * k }); const long = ry >= rx; q += line(...(long ? R(0, -ry * 0.85) : R(-rx * 0.85, 0)), ...(long ? R(0, ry) : R(rx, 0)), { c: DG, w: 0.9 * k }); for (const t of [-0.5, -0.15, 0.2, 0.55]) for (const sg of [-1, 1]) q += long ? line(...R(0, ry * t), ...R(sg * rx * 0.7, ry * (t - 0.22)), { c: DG, w: 0.6 * k }) : line(...R(rx * t, 0), ...R(rx * (t - 0.22), sg * ry * 0.7), { c: DG, w: 0.6 * k }); return q; };
  s += leaf(325, 70, 11, 26, -45) + leaf(329, 98, 13, 10, -20) + leaf(362, 55, 20, 38, -15) + leaf(397, 58, 19, 36, 18) + leaf(413, 44, 18, 14, -20) + leaf(434, 30, 14, 27, 18) + leaf(441, 70, 24, 13, -35) + leaf(438, 128, 17, 27, -25) + leaf(360, 125, 20, 34, 14) + leaf(398, 122, 19, 35, 2) + leaf(421, 112, 17, 36, -4);
  return s;
};
/** Ginkgo branch, drawn in the pixels of picture 2284; M maps a point */
export const ginkgo = (M, k = 1) => {
  const P = (a) => a.map(([x, y]) => M(x, y));
  const stalk = (pts, w = 1.8) => curve(P(pts), { c: "#78350f", w: w * k });
  const leaf = (p, b, t, sp = 55) => stalk([p, b]) + fan(...M(...b), ...M(...t), sp, { w: 1.2 * k });
  const seed = (p, x, y) => stalk([p, [x, y]], 1.2) + oval(...M(x, y), 10 * k, 12 * k, { fill: "#fde68a", c: "#92400e", w: 1.2 * k });
  let s = "";
  s += stalk([[228, 203], [226, 170], [220, 140], [208, 110], [204, 85], [206, 70]], 7);
  s += stalk([[208, 112], [196, 102], [184, 100]], 5.5);
  s += leaf([206, 75], [230, 45], [243, 8], 60);
  s += leaf([204, 98], [170, 65], [137, 38], 52);
  s += leaf([205, 82], [212, 72], [220, 48], 70);
  s += leaf([205, 98], [248, 82], [287, 86], 48);
  s += leaf([186, 100], [184, 110], [165, 137], 58);
  s += leaf([222, 165], [264, 142], [300, 122], 48);
  s += leaf([246, 153], [270, 155], [297, 165], 55);
  s += leaf([223, 155], [185, 155], [152, 150], 40);
  s += leaf([220, 140], [172, 165], [130, 170], 52);
  s += leaf([172, 165], [165, 180], [128, 198], 40);
  s += leaf([222, 160], [240, 170], [258, 192], 58);
  s += seed([221, 145], 198, 168) + seed([222, 150], 236, 146) + seed([224, 165], 244, 172) + seed([225, 168], 183, 190) + seed([226, 172], 208, 178);
  return s;
};
