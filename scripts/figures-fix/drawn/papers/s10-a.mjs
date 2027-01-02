import * as K from "./kit.mjs";
import { pic } from "./s10-h.mjs";
const { line, poly, path, curve, text, dot, circ, arc, F, INK } = K;

await pic(2252, 276, 87, () => curve([[45, 233], [100, 170], [160, 115], [220, 72], [280, 42], [325, 34], [375, 40], [435, 70], [500, 115], [570, 160], [640, 195], [710, 218], [809, 230]]) + line(45, 234, 832, 242), { sw: 1.5 });

await pic(2253, 480, 324, () => {
  let s = "";
  s += poly([[575, 228], [141, 226], [140, 840], [560, 845]], { open: true });
  s += poly([[766, 229], [1192, 233], [1188, 851], [766, 847]], { open: true });
  for (const [x, y0, y1] of [[575, 198, 258], [613, 163, 296], [651, 198, 258], [689, 163, 296], [727, 198, 258], [765, 163, 296]]) s += line(x, y0, x, y1, { w: (x - 575) % 76 ? 5 : 9 });
  const res = (x0, x1, y) => { const p = [[x0, y]]; const n = 11, d = (x1 - x0) / n; for (let i = 1; i < n; i++) p.push([x0 + d * i, y + (i % 2 ? -21 : 21)]); p.push([x1, y]); return poly(p, { open: true }); };
  s += line(139, 537, 560, 541) + res(560, 766, 541) + line(766, 542, 1190, 546);
  s += res(560, 766, 846);
  s += line(1234, 306, 1234, 462, { arrow: "end" }) + text("I", 1272, 380);
  s += text("V = 10 V", 676, 108) + text("R_1 = 1 Ω", 660, 452) + text("R_2 = 2 Ω", 666, 766);
  return s;
}, { fs: 24, sw: 2 });

await pic(2254, 660, 354, () => {
  let s = "";
  const res = (x0, y) => { const p = [[x0, y]]; for (let i = 0; i < 6; i++) p.push([x0 + 12 + i * 23.5, y + (i % 2 ? 22 : -22)]); p.push([x0 + 147, y]); return poly(p, { open: true }); };
  s += poly([[168, 467], [168, 299], [495, 299]], { open: true }) + line(168, 491, 168, 683) + poly([[168, 683], [1263, 683], [1263, 299], [1143, 299]], { open: true });
  s += line(113, 467, 222, 467) + line(139, 491, 197, 491, { w: 9 });
  s += poly([[613, 138], [495, 138], [495, 461], [613, 461]], { open: true }) + poly([[760, 138], [879, 138], [879, 461], [760, 461]], { open: true });
  s += res(613, 138) + res(613, 299) + res(613, 461) + line(495, 299, 613, 299) + line(760, 299, 996, 299) + res(996, 299);
  s += dot(495, 299, { r: 13 }) + dot(879, 299, { r: 13 });
  s += text("5 Ω", 687, 70) + text("5 Ω", 687, 230) + text("5 Ω", 687, 392) + text("10 Ω", 1068, 230) + text("+", 133, 435) + text("10 V", 297, 482);
  return s;
}, { fs: 27, sw: 2.2 });

await pic(2255, 930, 217, () => {
  let s = "";
  const zig = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy), nx = -dy / d, ny = dx / d, p = [a]; for (let i = 0; i < 8; i++) { const t = (i + 0.5) / 8, z = (i % 2 ? -1 : 1) * 10; p.push([a[0] + dx * t + nx * z, a[1] + dy * t + ny * z]); } p.push(b); return poly(p, { open: true }); };
  const top = [[383, 124], [598, 127], [810, 132], [1018, 134], [1210, 135]];
  let prev = [129, 122];
  const starts = [[195, 340], [415, 560], [637, 777], [848, 987], [1055, 1198]];
  for (let i = 0; i < 5; i++) {
    const t = top[i], y = (x) => prev[1] + ((t[1] - prev[1]) * (x - prev[0])) / (t[0] - prev[0]);
    const [a, b] = starts[i];
    s += line(...prev, a, y(a)) + zig([a, y(a)], [b, y(b)]) + line(b, y(b), ...t);
    prev = t;
  }
  s += line(1210, 135, 1224, 135) + line(1210, 125, 1210, 145);
  const bot = (x) => 300 + ((x - 116) * 10) / 1114;
  for (const [x0, x1] of [[383, 378], [598, 595], [810, 810], [1018, 1021], [1211, 1219]]) {
    const y0 = x0 === 1211 ? 135 : top.find((t) => t[0] === x0)[1], at = (y) => [x0 + ((x1 - x0) * (y - y0)) / (bot(x1) - y0), y];
    s += line(x0, y0, ...at(185)) + zig(at(185), at(255)) + line(...at(255), x1, bot(x1));
  }
  s += line(116, 300, 1230, 310) + dot(129, 122, { r: 13 }) + dot(116, 300, { r: 13 });
  s += line(1230, 135, 1330, 136, { dash: "3 9" }) + line(1240, 310, 1332, 311, { dash: "3 9" });
  s += text("*A*", 76, 124) + text("*B*", 69, 304);
  for (const [x, y] of [[259, 70], [524, 76], [708, 78], [930, 80], [1129, 82]]) s += text("*R*_1", x, y);
  for (const x of [330, 548, 765, 970, 1174]) s += text("*R*_2", x, 207);
  return `<g transform="translate(0 -24)">${s}</g>`;
}, { fs: 34, sw: 2 });

await pic(2256, 633, 477, () => {
  const O = [173, 858];
  let s = line(173, 862, 176, 26) + poly([[152, 70], [176, 28], [201, 68]], { open: true });
  s += line(170, 860, 1335, 884) + poly([[1298, 860], [1337, 884], [1298, 908]], { open: true });
  const u = [865, 282], l = [1022, 467];
  s += line(...O, ...u) + line(...O, ...l);
  const onRay = (p, r) => { const d = Math.hypot(p[0] - O[0], p[1] - O[1]); return [O[0] + ((p[0] - O[0]) * r) / d, O[1] + ((p[1] - O[1]) * r) / d]; };
  const arcTo = (p, r) => { const q = onRay(p, r); return path(`M${q[0].toFixed(1)} ${q[1].toFixed(1)}A${r} ${r} 0 0 1 ${O[0] + r} ${858 + (r * 24) / 1165}`); };
  s += arcTo(u, 202) + arcTo(u, 234) + arcTo(l, 416);
  s += text("45°", 490, 806) + text("30°", 683, 776);
  s += text("Displacement", 103, 490, { r: -90 }) + text("0", 124, 880) + text("Time", 1133, 962);
  return s;
}, { fs: 40, sw: 2.6 });

await pic(2257, 622, 490, () => {
  const X = [300, 458, 618, 775, 932, 1082], Y = [901, 781, 637, 494, 352, 208];
  let s = "";
  for (let i = 1; i <= 5; i++) s += line(300, Y[i], 1195, Y[i] + 3) + line(X[i], i < 3 ? 114 : 124, X[i], 901);
  s += line(300, 901, 1300, 908) + head(1285, 908) + line(310, 901, 310, 90) + K.head(310, 100, 310, 68, { h: 36 });
  function head(x, y) { return K.head(x - 30, y, x + 34, y, { h: 36 }); }
  const pts = [[305, 781], [458, 637], [620, 494], [777, 494], [932, 637], [1080, 496]];
  s += poly(pts, { open: true, w: 8 });
  for (const p of pts) s += dot(...p, { r: 13 });
  for (let i = 1; i <= 5; i++) { s += text(String(i), 228, Y[i] - (i === 5 ? 10 : 10)); s += text(String(i), X[i], 972); }
  s += text("0", 280, 972) + text("x (m)", 150, 65) + text("t (s)", 1266, 995);
  return s;
}, { fs: 31, sw: 2.6 });

await pic(2258, 448, 430, () => {
  let s = line(298, 24, 292, 1146) + line(290, 1146, 1332, 1157);
  const p = [[294, 1140], [570, 932], [668, 668], [574, 340], [308, 148]];
  for (let i = 0; i < 4; i++) s += line(...p[i], ...p[i + 1]) + poly((() => { const [a, b] = [p[i], p[i + 1]], an = Math.atan2(b[1] - a[1], b[0] - a[0]), q = (d) => [b[0] - 52 * Math.cos(an + d), b[1] - 52 * Math.sin(an + d)]; return [q(0.5), b, q(-0.5)]; })(), { open: true });
  s += line(206, 505, 206, 244) + poly([[174, 288], [206, 242], [240, 288]], { open: true });
  s += line(998, 1210, 1310, 1210) + poly([[1262, 1184], [1312, 1210], [1262, 1236]], { open: true });
  s += text("*D*", 374, 75) + text("*C*", 660, 342) + text("*B*", 748, 664) + text("*A*", 616, 972) + text("*O*", 313, 1208) + text("*s*", 940, 1212) + text("Δ*t*", 195, 566);
  return s;
}, { fs: 30, sw: 2.6 });

await pic(2259, 539, 486, () => {
  const O = [280, 1010];
  let s = line(280, 1018, 280, 70) + K.head(280, 90, 280, 38, { h: 44 }) + line(276, 1014, 1290, 1014) + K.head(1270, 1014, 1320, 1014, { h: 44 });
  const B = [878, 296], A = [1150, 558];
  s += line(...O, ...B, { w: 5 }) + line(...O, ...A, { w: 5 });
  const angB = (Math.atan2(O[1] - B[1], B[0] - O[0]) * 180) / Math.PI, angA = (Math.atan2(O[1] - A[1], A[0] - O[0]) * 180) / Math.PI;
  s += arc(...O, 172, angB, 90) + arc(...O, 172, 0, angA);
  s += text("40°", 378, 772) + text("25°", 560, 958);
  s += text("*B*", 912, 225) + text("*A*", 1206, 535) + text("Velocity", 165, 615, { r: -90 }) + text("Time", 763, 1110);
  return s;
}, { fs: 37, sw: 2.4 });
