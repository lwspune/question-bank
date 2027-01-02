/**
 * Redraw slice 8: Foundation Physics (magnetic effects, motion, sound).
 *   node scripts/figures-fix/drawn/fnd/slice-8.mjs
 */
import { BLUE, INK, PALE, circ, f, line, lines, mix, path, polar, poly, save, sub, text } from "../svg-kit.mjs";

const N = (s) => `fnd/physics-${s}`;
const MAG = (s) => N(`magnetic-effects-of-electric-current-${s}`);
const dot = (p, r = 5) => circ(p, r, { fill: INK, w: 1 });
const rect = (x, y, w, h, o = {}) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${o.fill ?? "none"}" stroke="${o.c ?? INK}" stroke-width="${o.w ?? 2.5}"/>`;
/** open chevron arrowhead at p pointing towards direction (dx,dy) */
const chev = (p, deg, s = 13, o = {}) => { const a = polar(p, s, deg + 148), b = polar(p, s, deg - 148); return poly([a, p, b], { open: true, w: o.w ?? 2.5, c: o.c ?? INK }); };
const head = (p, deg, s = 17, c = INK) => poly([p, polar(p, s, deg + 155), polar(p, s, deg - 155)], { fill: c, c, w: 1 });
const T = (s, x, y, o = {}) => text(s, x, y, { s: 24, ...o });

// ---- magnetic effects ------------------------------------------------------
async function ws1q29() {
  let b = rect(60, 70, 34, 320) + T("X", 77, 52) + T("Y", 77, 424) + line([77, 270], [77, 210]) + chev([77, 210], 90) + T("I", 42, 250);
  b += rect(230, 150, 340, 170) + rect(264, 184, 272, 102);
  b += T("B", 208, 152) + T("C", 592, 152) + T("A", 208, 346) + T("D", 592, 346) + T("I", 400, 130);
  const ar = (a, c, d) => line(a, c) + chev(c, d);
  b += ar([372, 167], [428, 167], 0) + ar([428, 303], [372, 303], 180) + ar([247, 262], [247, 208], 90) + ar([553, 208], [553, 262], 270);
  await save(MAG("ws1-q29"), 640, 450, b);
}
async function ws1q3() {
  const X = (v) => 62 + v * 41.5;
  let b = rect(30, 120, 600, 110);
  for (let v = 0; v <= 13; v++) b += T(v, X(v), 176, { s: 23 }) + (v ? line([X(v), 195], [X(v), 229], { w: 2 }) : "");
  b += T("cm", 600, 148, { s: 23 });
  for (const [v, l] of [[2, "I"], [6, "II"]]) b += line([X(v), 48], [X(v), 150], { dash: "2 9", w: 3 }) + line([X(v), 242], [X(v), 310], { dash: "2 9", w: 3 }) + T(l, X(v), 34);
  await save(MAG("ws1-q3"), 660, 330, b);
}
async function ws1q40() {
  const b = line([20, 85], [540, 85], { w: 3.5 }) + head([405, 85], 0, 26) + T("I", 395, 48, { i: 1, s: 28 }) +
    T("X", 112, 49, { i: 1, s: 28 }) + dot([148, 40], 9) + T("Y", 112, 140, { i: 1, s: 28 }) + dot([150, 130], 9);
  await save(MAG("ws1-q40"), 560, 180, b);
}
async function ws1q42() {
  let b = path("M30 130H220V202H30") + path("M490 130H300V202H490") + T("N", 180, 176, { b: 1, s: 30 }) + T("S", 332, 176, { b: 1, s: 30 });
  b += line([260, 45], [260, 280], { w: 3.5 }) + line([260, 88], [338, 58], { w: 1.8 }) + T("Conducting", 342, 54, { a: "start" }) + T("wire", 342, 90, { a: "start" });
  await save(MAG("ws1-q42"), 520, 300, b);
}
async function ws1q45() {
  let b = "";
  for (const y of [80, 135, 190, 245]) b += line([40, y], [420, y]) + chev([420, y], 0);
  b += line([150, 35], [150, 292]) + chev([150, 292], 270) + line([290, 292], [290, 35]) + chev([290, 35], 90);
  b += dot([150, 162], 6) + dot([290, 162], 6) + T(`e<tspan dy="-10" font-size="75%">−</tspan>`, 180, 170, { s: 26 }) + T(`p<tspan dy="-10" font-size="75%">+</tspan>`, 320, 170, { s: 26 });
  await save(MAG("ws1-q45"), 460, 320, b);
}
async function ws2q19() {
  let b = rect(30, 55, 170, 90) + rect(420, 55, 170, 90) + T("A", 115, 109) + T("B", 505, 109);
  b += path("M200 100C265 20 355 20 420 100") + path("M200 100C265 180 355 180 420 100") + line([200, 100], [420, 100]);
  b += chev([330, 40], 0) + chev([328, 100], 0) + chev([330, 160], 0);
  await save(MAG("ws2-q19"), 620, 200, b);
}
async function ws2q20() {
  let b = rect(186, 30, 40, 40, { fill: INK }) + line([206, 70], [206, 310], { w: 4 }) + head([206, 196], 270, 22);
  b += path("M164 296V312A42 42 0 0 0 248 312V296", { w: 3.5 }) + path("M164 312A42 42 0 0 0 248 312Z", { fill: INK });
  for (const [x, l] of [[60, "N"], [284, "S"]]) b += rect(x, 282, 70, 62) + T(l, x + 35, 325, { s: 32 });
  await save(MAG("ws2-q20"), 420, 390, b);
}
async function ws2q21() {
  // three nested loops, each made of two halves that meet the wire with a small kink
  const cx = 280, cy = 220;
  const loop = (rl, rr, ry) => path(`M${cx} ${cy - ry + 6}C${cx - 20} ${cy - ry - 2} ${cx - rl * 0.45} ${cy - ry - 2} ${cx - rl * 0.55} ${cy - ry + 3}C${cx - rl * 0.88} ${cy - ry * 0.75} ${cx - rl} ${cy - ry * 0.4} ${cx - rl} ${cy}C${cx - rl} ${cy + ry * 0.55} ${cx - rl * 0.55} ${cy + ry} ${cx - rl * 0.3} ${cy + ry}C${cx - 20} ${cy + ry} ${cx - 8} ${cy + ry - 2} ${cx} ${cy + ry - 5}C${cx + 8} ${cy + ry - 2} ${cx + 20} ${cy + ry} ${cx + rr * 0.3} ${cy + ry}C${cx + rr * 0.55} ${cy + ry} ${cx + rr} ${cy + ry * 0.55} ${cx + rr} ${cy}C${cx + rr} ${cy - ry * 0.55} ${cx + rr * 0.55} ${cy - ry} ${cx + rr * 0.3} ${cy - ry}C${cx + 20} ${cy - ry} ${cx + 8} ${cy - ry - 2} ${cx} ${cy - ry + 6}Z`, { w: 2.2 });
  let b = line([cx, 45], [cx, 400], { w: 2.5 }) + loop(228, 228, 124) + loop(170, 192, 98) + loop(106, 112, 62);
  const up = (x, y) => poly([[x - 11, y + 13], [x, y - 7], [x + 11, y + 13]], { open: true, w: 4 });
  b += up(53, 196) + up(112, 196) + up(176, 228);
  b += T("A", 318, 68, { s: 28 }) + T("B", 318, 398, { s: 28 });
  await save(MAG("ws2-q21"), 560, 420, b);
}
async function ws2q23() {
  let b = "";
  for (const y of [90, 150, 210]) b += line([40, y], [318, y], { c: BLUE, w: 4 }) + head([345, y], 0, 34, BLUE);
  b += line([140, 30], [140, 270], { c: BLUE, w: 4 }) + head([140, 298], 270, 34, BLUE);
  b += T("Electron", 140, 336) + T("Magnetic field", 360, 158, { a: "start" });
  await save(MAG("ws2-q23"), 540, 360, b);
}
async function alpha(name, ys, dir) {
  const W = 560;
  let b = "";
  const leftLabel = dir === "left";
  const x0 = leftLabel ? 210 : 30, x1 = leftLabel ? 530 : 350;
  for (const y of ys) b += leftLabel ? line([x1, y], [x0 + 18, y], { w: 3 }) + head([x0, y], 180, 22) : line([x0, y], [x1 - 18, y], { w: 3 }) + head([x1, y], 0, 22);
  if (leftLabel) {
    b += line([372, 272], [372, 100], { w: 3 }) + head([372, 82], 90, 22) + T("α-particle", 420, 60, { s: 26 }) + lines(["Magnetic", "Field"], 105, 158, { s: 26 });
    await save(name, 560, 300, b);
  } else {
    b += line([160, 25], [160, 200], { w: 3 }) + head([160, 220], 270, 22) + T("α-particle", 165, 256, { s: 26 }) + lines(["Magnetic", "Field"], 452, 88, { s: 26 });
    await save(name, 540, 280, b);
  }
}
async function ws2q25() {
  let b = "";
  for (const y of [120, 185, 250, 315]) b += line([40, y], [390, y]) + chev([390, y], 0);
  b += line([140, 55], [140, 410]) + chev([140, 410], 270) + line([265, 410], [265, 55]) + chev([265, 55], 90);
  b += T("Proton", 265, 36) + T("Electron", 120, 446) + lines(["Uniform", "Magnetic", "field"], 420, 160, { a: "start" });
  await save(MAG("ws2-q25"), 550, 470, b);
}
const resistor = (x, y) => path(`M${x - 24} ${y}l4 -7 8 14 8 -14 8 14 8 -14 8 14 4 -7`, { w: 2 }) + line([x - 16, y + 24], [x + 22, y - 28], { w: 2 }) + chev([x + 22, y - 28], 54, 11, { w: 2 });
const key = (c) => path(`M${c[0] - 7} ${c[1] - 17}Q${c[0] - 24} ${c[1]} ${c[0] - 7} ${c[1] + 17}`) + path(`M${c[0] + 7} ${c[1] - 17}Q${c[0] + 24} ${c[1]} ${c[0] + 7} ${c[1] + 17}`) + dot(c, 4);
const meter = (c) => circ(c, 22, { fill: "white" }) + T("A", c[0], c[1] + 7, { s: 20 });
async function ws2q27() {
  let b = poly([[140, 125], [332, 215], [258, 385], [60, 298]]);
  b += T("A", 140, 112) + T("B", 352, 222) + T("D", 36, 304) + T("C", 252, 415) + T("O", 176, 278, { s: 22 });
  // battery
  b += line([200, 88], [316, 88]) + resistor(340, 88) + line([364, 88], [420, 88]) + meter([442, 88]) + path("M464 88H570V175");
  b += line([546, 175], [594, 175]) + line([558, 188], [582, 188]) + line([546, 201], [594, 201]) + line([558, 214], [582, 214]);
  b += path("M570 214V450H268") + key([250, 450]) + path("M232 450H200V355") + line([200, 88], [200, 262], { w: 4 });
  b += path("M200 355V450", { w: 4 }) + chev([200, 392], 270, 20, { w: 4 });
  b += circ([262, 260], 30) + circ([262, 260], 23, { w: 1.6 }) + line([232, 260], [292, 260], { w: 1.4 }) + line([262, 231], [262, 290], { w: 1.4 }) + line([250, 271], [272, 249]) + head([277, 244], 45, 14);
  b += T("Variable resistance", 340, 44, { s: 22 }) + lines(["Long straight", "conductor"], 226, 130, { s: 22, a: "start" });
  b += T("−", 408, 66, { s: 22 }) + T("+", 478, 66, { s: 22 }) + T("+", 530, 172, { s: 20 }) + T("−", 530, 222, { s: 22 }) + T("K", 250, 495);
  await save(MAG("ws2-q27"), 620, 515, b);
}
async function ws2q28() {
  let b = `<ellipse cx="160" cy="145" rx="72" ry="130" fill="none" stroke="${INK}" stroke-width="19"/><ellipse cx="160" cy="145" rx="72" ry="130" fill="none" stroke="#b45309" stroke-width="13"/><ellipse cx="160" cy="145" rx="64" ry="122" fill="none" stroke="${INK}" stroke-width="3"/>`;
  b += path("M140 273V352H70V520H130") + path("M180 273V352H366") ;
  b += T("A", 44, 152) + dot([66, 145], 3.5) + dot([256, 145], 3.5) + T("B", 282, 152);
  // cells: long, short, long, short
  for (const [x, h] of [[370, 30], [386, 15], [402, 30], [418, 15]]) b += line([x, 352 - h], [x, 352 + h]);
  b += line([386, 352], [402, 352]) + line([366, 352], [370, 352]) + T("+", 348, 343, { s: 26 }) + T("−", 438, 343, { s: 26 });
  b += path("M418 352H516") + resistor(540, 352) + path("M564 352H620V520H323") + chev([620, 415], 90, 16);
  b += key([305, 520]) + path("M287 520H174") + meter([152, 520]) + T("+", 118, 494, { s: 24 }) + T("−", 188, 494, { s: 24 }) + T("K", 305, 566);
  b += lines(["Variable", "resistance"], 545, 265, { s: 22 });
  await save(MAG("ws2-q28"), 650, 585, b);
}
async function ws2q29() {
  const cx = 300;
  let b = line([cx, 300], [cx, 62]) + chev([cx, 62], 90) + T("N", cx, 42, { s: 30 }) + T("S", cx + 24, 322, { s: 30 });
  b += line([80, 170], [530, 170]) + chev([260, 170], 180, 16) + T("W", 48, 180, { s: 30 }) + T("E", 560, 180, { s: 30 });
  b += line([80, 385], [530, 385]) + chev([80, 385], 180, 16) + T("W", 48, 395, { s: 30 }) + T("E", 560, 395, { s: 30 });
  await save(MAG("ws2-q29"), 600, 420, b);
}
async function ws2q3() {
  let b = "";
  for (const y of [100, 160, 220, 280]) b += line([30, y], [350, y]) + chev([350, y], 0);
  b += line([140, 330], [140, 52]) + chev([140, 52], 90) + T("Positron", 130, 36) + T("Magnetic field", 400, 288, { a: "start" });
  await save(MAG("ws2-q3"), 580, 350, b);
}
async function ws2q30() {
  let b = "";
  for (const [y, l, r] of [[40, "A", "B"], [260, "C", "D"]]) b += line([70, y], [500, y], { w: 3 }) + head([300, y], 0, 24) + T(l, 46, y + 10, { s: 32 }) + T(r, 526, y + 10, { s: 32 });
  b += dot([285, 150], 9) + T("P", 316, 142, { s: 32 });
  await save(MAG("ws2-q30"), 570, 300, b);
}

for (const fn of [ws1q29, ws1q3, ws1q40, ws1q42, ws1q45, ws2q19, ws2q20, ws2q21, ws2q23]) await fn();
await alpha(MAG("ws2-q24"), [110, 145, 180, 215], "left");
await alpha(MAG("ws2-q26"), [55, 90, 125, 160], "right");
for (const fn of [ws2q25, ws2q27, ws2q28, ws2q29, ws2q3, ws2q30]) await fn();

// ---- motion ----------------------------------------------------------------
const MO = (s) => N(`motion-${s}`);
const dash = (a, b) => line(a, b, { dash: "6 5", w: 2 });
const it = (s) => `<tspan font-style="italic">${s}</tspan>`;

async function m18() {
  // positions as printed: the time axis is not to scale (t is a letter)
  const O = [110, 380], x = { 10: 190, 20: 268, t: 480, 40: 558, 45: 633, 70: 780 }, y50 = 290, yQ = 170;
  let b = line(O, [110, 45]) + head([110, 30], 90) + line(O, [875, 380]) + head([890, 380], 0);
  x[45] = 632;
  b += dash([110, y50], [x[10], y50]) + dash([x[10], y50], [x[10], 380]) + dash([x[20], y50], [x[20], 380]) + dash([x.t, yQ], [x.t, 380]) + dash([x[40], 250], [x[40], 380]) + dash([x[45], 203], [x[45], 380]) + dash([x[70], yQ], [x[70], 380]);
  b += poly([O, [x.t, yQ], [x[70], yQ]], { open: true });
  b += path(`M110 380L${x[10]} ${y50}L${x.t} ${y50}C525 ${y50} 550 275 558 250C570 215 600 203 ${x[45]} 203L${x[70]} 380`);
  b += T("Q", 350, 222, { i: 1 }) + T("P", 135, 322, { i: 1 }) + T("50", 72, 298);
  b += [["0", 108], ["10", x[10]], ["20", x[20]], ["40", x[40]], ["45", x[45]], ["70", x[70]]].map(([l, px]) => T(l, px, 410)).join("") + T("t", x.t, 410, { i: 1 });
  b += T("Time (s)", 450, 450) + T(`Velocity (m s<tspan dy="-9" font-size="70%">−1</tspan><tspan dy="9">)</tspan>`, 34, 215, { r: -90 });
  await save(MO("ws1-q18"), 860, 440, `<g transform="scale(0.935)">${b}</g>`);
}
async function m20() {
  const O = [80, 330];
  let b = line([80, 500], [80, 70]) + head([80, 55], 90, 22) + line(O, [530, 330]) + head([546, 330], 0, 22) + T("x", 42, 72, { i: 1, s: 30 }) + T("t", 574, 340, { i: 1, s: 30 });
  b += path("M80 268C90 276 110 276 130 268C165 252 190 215 215 180C245 135 265 105 300 105C345 105 355 200 375 290C395 380 425 450 460 450C485 450 505 430 515 405", { w: 3 });
  b += dash([153, 252], [153, 330]) + dash([190, 215], [190, 330]) + T("1", 171, 385, { s: 30 });
  b += dash([434, 330], [434, 435]) + dash([466, 330], [466, 449]) + T("2", 450, 296, { s: 30 });
  await save(MO("ws1-q20"), 600, 520, b);
}
const vAxes = () => line([60, 340], [60, 100]) + head([60, 84], 90, 22) + line([60, 340], [390, 340]) + head([408, 340], 0, 22) +
  T(`${it("v")}(m s<tspan dy="-10" font-size="70%">−1</tspan><tspan dy="10">)</tspan>`, 24, 55, { a: "start", s: 30 }) + T(`${it("t")}(s)`, 418, 350, { a: "start", s: 30 }) +
  T(sub(it("t"), "1"), 185, 382, { s: 30 }) + T(sub(it("t"), "2"), 355, 382, { s: 30 });
const m28 = (k, body) => save(MO(`ws1-q28-${k}`), 500, 410, vAxes() + body);
async function m28all() {
  await m28("a", path("M60 340L185 130C240 130 280 190 280 290L355 290", { w: 3 }) + dash([185, 132], [185, 340]) + dash([355, 290], [355, 340]));
  await m28("b", poly([[60, 110], [185, 265], [355, 340]], { open: true, w: 3 }) + dash([185, 265], [185, 340]));
  await m28("c", path("M60 110L185 170V295H355V340", { w: 3 }) + dash([185, 295], [185, 340]));
  await m28("d", path("M60 340L188 130C180 190 185 210 190 228C196 265 205 290 235 290H355", { w: 3 }) + dash([185, 210], [185, 340]) + dash([355, 290], [355, 340]));
}
async function m29() {
  const X = (t) => 130 + t * 200, Y = (v) => 420 - v * 6;
  let b = line([X(0), Y(0)], [X(0), 60]) + head([X(0), 45], 90) + line([X(0), Y(0)], [590, Y(0)]) + head([606, Y(0)], 0);
  b += [20, 50].map((v) => line([122, Y(v)], [142, Y(v)]) + T(v, 100, Y(v) + 8)).join("") + T("0", 108, 420) + T("0", 130, 450);
  b += [[0.5, 2], [0.75, 2], [1, 5]].map(([t]) => dash([X(t), Y(t === 1 ? 50 : 20)], [X(t), Y(0)]) + line([X(t), Y(0)], [X(t), Y(0) + 7])).join("") + line([X(2), Y(0)], [X(2), Y(0) + 7]);
  b += poly([[X(0), Y(0)], [X(0.5), Y(20)], [X(0.75), Y(20)], [X(1), Y(50)], [X(2), Y(0)]], { open: true, w: 3 });
  b += T("0.50", X(0.5) - 4, 450, { s: 20 }) + T("0.75", X(0.75), 450, { s: 20 }) + T("1.00", X(1) + 8, 450, { s: 20 }) + T("2.00", X(2), 450, { s: 20 });
  const L = (l, x, y) => T(l, x, y, { i: 1 });
  b += L("A", X(0.5), Y(20) - 12) + L("B", X(0.75) - 12, Y(20) - 12) + L("C", X(1), Y(50) - 14) + L("D", X(2) + 16, Y(0) - 12) + L("E", X(1) - 22, Y(0) - 10) + L("F", X(1) + 22, Y(0) - 10);
  b += T("Time (h) ⟶", 340, 490) + T("Speed (km h<tspan dy=\"-9\" font-size=\"70%\">−1</tspan><tspan dy=\"9\">) ⟶</tspan>", 50, 230, { r: -90 });
  await save(MO("ws1-q29"), 630, 510, b);
}
async function m35() {
  let b = line([90, 350], [90, 80]) + chev([90, 70], 90, 18) + line([90, 350], [400, 350]) + chev([410, 350], 0, 18);
  b += line([90, 350], [210, 172], { w: 3 }) + line([210, 172], [210, 350]);
  b += T("a", 90, 48, { i: 1, s: 32 }) + T("t", 390, 392, { i: 1, s: 32 }) + T("O", 64, 382, { i: 1, s: 32 }) + T("R", 210, 392, { i: 1, s: 32 }) + T("P", 240, 160, { i: 1, s: 32 });
  await save(MO("ws1-q35"), 440, 420, b);
}
async function m38all() {
  const ax = line([80, 360], [80, 35]) + chev([80, 25], 90, 16) + line([80, 360], [520, 360]) + chev([532, 360], 0, 16) + T("Position", 40, 195, { r: -90, s: 28 }) + T("Time", 300, 405, { s: 28 });
  const g = (k, body) => save(MO(`ws1-q38-${k}`), 560, 425, ax + body);
  await g("a", line([80, 180], [380, 360], { w: 3 }));
  await g("b", line([80, 172], [430, 40], { w: 3 }));
  await g("c", path("M80 360C190 330 300 260 375 140", { w: 3 }));
  await g("d", line([80, 160], [520, 160], { w: 3 }));
}
async function m41() {
  const X = (t) => 100 + t * 56, Y = (v) => 270 - v * 50;
  let b = line([100, 480 - 70], [100, 30]) + head([100, 18], 90) + line([100, 270], [710, 270]) + head([728, 270], 0);
  for (let t = 1; t <= 10; t++) b += line([X(t), 264], [X(t), 276], { w: 2 }) + T(t, X(t) + (t === 6 ? -14 : t === 7 || t === 8 ? 14 : t === 9 ? 10 : 0), 303, { s: 22 });
  for (const v of [4, 3, 2, 1, 0, -1, -2]) b += line([94, Y(v)], [106, Y(v)], { w: 2 }) + T(v < 0 ? `−${-v}` : v, 76, Y(v) + 8, { s: 22 });
  for (const [t, v] of [[2, 2], [3, 2], [4.5, 4], [7, -2], [8, -2]]) b += line([X(t), Y(v)], [X(t), 270], { dash: "3 8", w: 3 });
  b += poly([[0, 0], [2, 2], [3, 2], [4.5, 4], [6, 0], [7, -2], [8, -2], [9, 0]].map(([t, v]) => [X(t), Y(v)]), { open: true, w: 3 });
  const L = (l, t, v, dx, dy) => T(l, X(t) + dx, Y(v) + dy, { i: 1, s: 24 });
  b += L("A", 2, 2, -2, -12) + L("B", 3, 2, -4, -12) + L("C", 4.5, 4, 6, -12) + L("D", 6, 0, 14, -10) + L("E", 7, -2, -2, 28) + L("F", 8, -2, 2, 28) + L("G", 9, 0, 14, -10);
  b += T(`${it("t")} (s) ⟶`, 700, 355) + T(`${it("x")} (m) ⟶`, 40, 160, { r: -90 });
  await save(MO("ws1-q41"), 760, 430, b);
}
async function m51all() {
  const ax = line([110, 25], [110, 340]) + line([110, 340], [480, 340]) + T("Distance (m) ⟶", 52, 185, { r: -90, s: 28 }) + T("Time (s) ⟶", 290, 392, { s: 28 });
  const g = (k, body) => save(MO(`ws1-q51-${k}`), 500, 410, ax + body);
  await g("a", line([110, 340], [380, 75], { w: 3.5 }));
  await g("b", path("M110 340C230 300 330 200 385 65", { w: 3.5 }));
  await g("c", path("M110 340C125 170 210 58 360 57H430", { w: 3.5 }));
  await g("d", line([110, 155], [355, 155], { w: 3.5 }));
}

// ---- sound -----------------------------------------------------------------
const SO = (s) => N(`sound-${s}`);
/** 6 by 6 grid, time in columns, displacement -3..3 */
async function trace(name, amp, period) {
  const X = (t) => 80 + t * 65, Y = (v) => 250 - v * 60;
  let b = "";
  for (let i = 0; i <= 6; i++) b += line([X(i), Y(3)], [X(i), Y(-3)], { w: 1.6 });
  for (let v = -3; v <= 3; v++) b += line([X(0), Y(v)], [X(6), Y(v)], { w: 1.6 });
  b += line([X(0), Y(3)], [X(0), 35]) + chev([X(0), 30], 90) + line([X(6), 250], [500, 250]) + chev([506, 250], 0);
  for (const v of [2, 1, 0, -1, -2]) b += line([X(0) - 8, Y(v)], [X(0), Y(v)], { w: 2 }) + T(v < 0 ? `−${-v}` : v, 52, Y(v) + 8, { s: 22 });
  const pts = Array.from({ length: 241 }, (_, i) => [X(i / 40), Y(amp * Math.sin((2 * Math.PI * (i / 40)) / period))]);
  b += poly(pts, { open: true, w: 3, c: BLUE });
  b += T("Displacement (m)", 20, 22, { a: "start", s: 22 }) + T("Time(s)", 515, 258, { a: "start", s: 22 });
  await save(name, 610, 450, b);
}
/** humps drawn as printed: rounded half-waves between the marked times */
async function wave(name, { halves, ticks, dx, amp, rough, negArrows }) {
  const x0 = 110, y0 = 160, k = 18, X = (t) => x0 + t * dx;
  let b = line([x0, 58], [x0, 270]) + head([x0, 45], 90) + line([30, y0], [500, y0]) + head([515, y0], 0);
  if (negArrows) b += head([x0, 285], 270) + head([22, y0], 180);
  b += [[5, "5"], [-5, "−5"]].map(([v, l]) => line([x0 - 6, y0 - v * k], [x0 + 6, y0 - v * k], { w: 2 }) + T(l, x0 - 14, y0 - v * k + 8, { a: "end", s: 22 })).join("");
  for (const [from, to, sign] of halves) {
    const h = -sign * amp * k, a = X(from), c = X(to), w = c - a;
    b += rough
      ? path(`M${a} ${y0}C${a + w * 0.03} ${y0 + h * 0.5} ${a + w * 0.12} ${y0 + h * 0.8} ${a + w * 0.23} ${y0 + h * 0.98}L${a + w * 0.32} ${y0 + h * 0.86}L${a + w * 0.42} ${y0 + h * 1.02}L${a + w * 0.52} ${y0 + h * 0.96}L${a + w * 0.66} ${y0 + h * 1.03}C${a + w * 0.9} ${y0 + h * 0.9} ${c} ${y0 + h * 0.5} ${c} ${y0}`, { w: 2.5, c: BLUE })
      : path(`M${a} ${y0}C${a + w * 0.04} ${y0 + h * 1.33} ${c - w * 0.04} ${y0 + h * 1.33} ${c} ${y0}`, { w: 2.5, c: BLUE });
  }
  b += ticks.map(([t, off, above]) => T(t, X(t) + off, above ? y0 - 10 : y0 + 25, { s: 22, halo: 1 })).join("");
  b += T("Displacement (cm)", 20, 24, { a: "start", s: 22 }) + T("Time(s)", 522, y0 + 8, { a: "start", s: 22 });
  await save(name, 620, 300, b);
}
async function sounds() {
  await trace(SO("ws1-q4"), 2, 4);
  await trace(SO("ws1-q4-a"), 2, 2);
  await trace(SO("ws1-q4-b"), 1, 4);
  await trace(SO("ws1-q4-c"), 1, 2);
  await trace(SO("ws1-q4-d"), 2.4, 4);
  const three = [[0, 3, 1], [3, 6, -1], [6, 9, 1]], t3 = [[3, -14], [6, -14], [9, -4]];
  await wave(SO("ws1-q42"), { halves: three, ticks: t3, dx: 38, amp: 5, negArrows: true });
  await wave(SO("ws1-q42-a"), { halves: [0, 1, 2, 3, 4, 5].map((i) => [i * 2, i * 2 + 2, i % 2 ? -1 : 1]), ticks: [[2, -14], [4, -14], [6, -14], [8, -14], [10, -18], [12, 6, true]], dx: 29, amp: 3.8 });
  await wave(SO("ws1-q42-b"), { halves: three, ticks: t3, dx: 38, amp: 4.8, rough: true });
  await wave(SO("ws1-q42-c"), { halves: three, ticks: t3, dx: 38, amp: 5.6 });
  await wave(SO("ws1-q42-d"), { halves: [[0, 3, 1], [6, 9, 1]], ticks: [[3, 0], [6, 0], [9, 0]], dx: 38, amp: 1.4 });
}
for (const fn of [m18, m20, m28all, m29, m35, m38all, m41, m51all, sounds]) await fn();
