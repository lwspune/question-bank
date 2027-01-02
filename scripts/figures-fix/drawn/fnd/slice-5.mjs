/** Redraw slice 5: Foundation chemistry worksheet pictures. */
import { BLUE, INK, PALE, SKY, circ, f, line, lines, mix, path, poly, save, sub, text } from "../svg-kit.mjs";

const S = (n) => `fnd/${n}`;
const rect = (x, y, w, h, o = {}) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${o.rx ?? 0}" fill="${o.fill ?? "none"}" stroke="${o.c ?? INK}" stroke-width="${o.w ?? 2.5}"/>`;
const ell = (x, y, rx, ry, o = {}) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${o.fill ?? "none"}" stroke="${o.c ?? INK}" stroke-width="${o.w ?? 2.5}"/>`;
const arr = (a, b, o = {}) => line(a, b, { w: 2, ...o, arrow: true });
const dot = (p, r = 3, c = INK) => circ(p, r, { fill: c, c, w: 1 });
const s = (t) => t.replace(/_(\d+)/g, (_, n) => `<tspan dy="5" font-size="70%">${n}</tspan><tspan dy="-5">&#8203;</tspan>`);
/** Label with a leader arrow ending at `to`. */
const lab = (t, x, y, from, to, o = {}) => lines(Array.isArray(t) ? t : [t], x, y, { a: "start", s: 20, ...o }) + arr(from, to);

/** Open beaker with liquid drawn as broken lines. (x, y) is the top left of the walls. */
function beaker(x, y, w, h, level, o = {}) {
  let out = rect(x + 2, y + level, w - 4, h - level - 2, { fill: o.fill ?? PALE, c: "none", w: 0 });
  for (let yy = y + level + 10, i = 0; yy < y + h - 5; yy += 10, i++) out += line([x + 8 + (i % 2) * 6, yy], [x + w - 8, yy], { c: "#3b82f6", w: 1.6, dash: "8 6" });
  return out + line([x + 2, y + level], [x + w - 2, y + level], { w: 1.8 }) + path(`M${x - 9} ${y}L${x} ${y + 5}V${y + h - 8}Q${x} ${y + h} ${x + 8} ${y + h}H${x + w - 8}Q${x + w} ${y + h} ${x + w} ${y + h - 8}V${y + 5}L${x + w + 9} ${y}`);
}
const flame = (x, y, h) => path(`M${x - 11} ${y}Q${x - 16} ${y - h * 0.45} ${x} ${y - h}Q${x + 16} ${y - h * 0.45} ${x + 11} ${y}Z`, { fill: "#fdba74", c: "#c2410c", w: 2 }) + path(`M${x - 5} ${y}Q${x - 7} ${y - h * 0.25} ${x} ${y - h * 0.55}Q${x + 7} ${y - h * 0.25} ${x + 5} ${y}Z`, { fill: "#93c5fd", c: "#1d4ed8", w: 1.5 });

async function fumes() {
  const skin = "#fcd9b8";
  const tube = `<g transform="translate(340 276) rotate(-36)"><path d="M-17 -212V-16Q-17 2 0 2Q17 2 17 -16V-212" fill="white" stroke="${INK}" stroke-width="2.5"/><ellipse cx="0" cy="-212" rx="19" ry="6" fill="white" stroke="${INK}" stroke-width="2.5"/>`
    + `<path d="M-14 -18Q-6 -26 2 -20Q10 -28 14 -18Q14 -2 0 -1Q-14 -2 -14 -18Z" fill="#e5e7eb" stroke="${INK}" stroke-width="1.8"/><rect x="-22" y="-148" width="44" height="18" rx="4" fill="#9ca3af" stroke="${INK}" stroke-width="2"/></g>`;
  const hand = path("M272 160L406 140M272 172L412 154", { w: 5, c: "#4b5563" })
    + path("M398 132Q420 104 446 100L482 80L506 118L472 140Q466 170 438 176Q416 180 410 166Q398 156 398 132Z", { fill: skin, w: 2.5 })
    + path("M412 128Q430 122 450 130M414 144Q434 140 452 148M420 160Q436 158 450 164", { w: 2 });
  const smoke = [[-14, 0], [2, -6], [18, 0]].map(([dx, dy]) => path(`M${216 + dx} ${104 + dy}q-18 -14 -4 -28q14 -14 -4 -30q-14 -12 -6 -24`, { c: "#92400e", w: 4 })).join("");
  await save(S("chemistry-chemical-reactions-and-equations-ws1-q60"), 600, 540,
    rect(60, 470, 440, 30, { fill: "#9ca3af" }) + poly([[60, 470], [140, 425], [540, 425], [500, 470]], { fill: "#d1d5db" }) + poly([[500, 470], [540, 425], [540, 455], [500, 500]], { fill: "#9ca3af" })
    + ell(340, 447, 42, 12, { fill: "#6b7280" }) + rect(332, 316, 16, 130, { fill: "#e5e7eb" }) + rect(329, 402, 22, 26, { fill: "#6b7280" }) + line([350, 432], [392, 430], { w: 6 }) + flame(340, 316, 34)
    + smoke + tube + hand
    + lab(["Brown", "fumes"], 30, 82, [100, 78], [180, 74]) + lab("Lead nitrate", 438, 270, [430, 264], [352, 264]) + lab("Burner", 450, 372, [442, 366], [352, 366]));
}
async function fourMetals() {
  const one = (x, y, metal, num) => beaker(x, y, 130, 112, 52) + rect(x + 55, y - 14, 12, 98, { fill: INK, rx: 3 })
    + line([x + 66, y + 6], [x + 90, y - 12], { w: 1.8 }) + text(metal, x + 94, y - 10, { a: "start", s: 22 })
    + line([x + 104, y + 82], [x + 148, y + 78], { w: 1.8 }) + dot([x + 104, y + 82]) + lines([s("FeSO_4"), "solution"], x + 152, y + 76, { a: "start", s: 20 }) + text(num, x + 65, y + 140, { s: 22 });
  await save(S("chemistry-chemical-reactions-and-equations-ws1-q71"), 600, 380,
    one(40, 46, "Cu", "I") + one(330, 46, "Fe", "II") + one(40, 226, "Zn", "III") + one(330, 226, "Al", "IV"));
}
async function glassRods() {
  const one = (x, y, num) => beaker(x, y, 110, 96, 42) + rect(x + 49, y - 40, 12, 112, { fill: "#f8fafc", rx: 5, w: 2 }) + dot([x + 55, y + 72], 4)
    + path(`M${x + 70} ${y - 22}A16 10 0 1 1 ${x + 70} ${y - 34}`, { w: 2, arrow: true })
    + line([x + 62, y - 8], [x + 84, y - 22], { w: 1.8 }) + text("Glass rod", x + 88, y - 20, { a: "start", s: 19 }) + text(num, x + 55, y + 122, { s: 22 });
  const note = (rows, tx, ty, a, from, to) => lines(rows, tx, ty, { a, s: 19 }) + line(from, to, { w: 1.8 }) + dot(to);
  await save(S("chemistry-chemical-reactions-and-equations-ws2-q55"), 780, 390,
    one(180, 60, "I") + note(["20 mL water", s("+ K_2SO_4")], 150, 118, "end", [154, 130], [200, 130])
    + one(440, 60, "II") + note(["20 mL water", s("+ NH_4NO_3")], 578, 118, "start", [574, 130], [530, 130])
    + one(180, 228, "III") + note(["20 mL water", s("+ Anhy. CuSO_4")], 154, 288, "end", [158, 298], [200, 298])
    + one(440, 228, "IV") + note([s("20 mL CuSO_4"), "+ Zn granules"], 578, 288, "start", [574, 298], [530, 298]));
}
async function co2Graph() {
  await save(S("chemistry-chemical-reactions-and-equations-ws2-q58"), 560, 420,
    arr([90, 340], [90, 40], { w: 3 }) + arr([90, 340], [530, 340], { w: 3 })
    + path("M90 340C150 220 220 120 320 113C335 112 345 112 360 112H510", { w: 3 })
    + path("M90 340C170 240 270 130 360 112", { w: 3 })
    + text("Experiment II", 265, 88, { s: 24 }) + text("Experiment I", 360, 210, { s: 24 })
    + text("Time (min)", 310, 390, { s: 24 }) + text(`Volume of CO${sub("", "2")}<tspan dy="-6" dx="6">(in cm</tspan><tspan dy="-9" font-size="70%">3</tspan><tspan dy="9">)</tspan>`, 50, 190, { s: 24, r: -90 }));
}
async function electron() {
  const grad = (id, a, b) => `<radialGradient id="${id}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
  const ball = (x, g, t, q, qf) => circ([x, 110], 38, { fill: `url(#${g})` }) + text(t, x, 119, { s: 26, b: 1 }) + circ([x + 36, 72], 13, { fill: qf, w: 2 }) + text(q, x + 36, 79, { s: 19, b: 1 });
  await save(S("chemistry-chemical-reactions-and-equations-ws3-q13"), 760, 220,
    `<defs>${grad("g", "#ffffff", "#9ca3af")}${grad("y", "#fef9c3", "#f59e0b")}${grad("r", "#fee2e2", "#ef4444")}</defs>`
    + path("M60 70V24H546V66", { w: 2, arrow: true }) + path("M190 150V196H660V156", { w: 2, arrow: true })
    + ball(60, "g", "A", "0", "white") + text("+", 125, 119, { s: 28 }) + ball(190, "g", "B", "0", "white")
    + arr([238, 110], [490, 110]) + text("A", 326, 100, { s: 22 }) + text("B", 402, 100, { s: 22 }) + path("M338 82Q364 58 390 82", { w: 2, arrow: true }) + text("e⁻", 364, 56, { s: 22 })
    + ball(544, "y", "A⁺", "+", "#fde68a") + text("+", 603, 119, { s: 28 }) + ball(662, "r", "B⁻", "−", "#fecaca"));
}
async function flask() {
  const grains = [[212, 372], [228, 380], [246, 374], [262, 382], [282, 372], [298, 380], [318, 374], [334, 381], [350, 372], [362, 380], [236, 366], [338, 366]].map((p) => circ(p, 6, { fill: "#6b7280", w: 1.5 })).join("");
  const bubbles = [[214, 352], [216, 340], [234, 344], [235, 330], [272, 348], [270, 334], [316, 350], [312, 338], [332, 346], [330, 334]].map((p) => circ(p, 3.5, { w: 1.5 })).join("");
  await save(S("chemistry-chemical-reactions-and-equations-ws3-q3"), 640, 430,
    path("M196 322H370L390 366Q398 392 370 392H196Q168 392 176 366Z", { fill: PALE, c: "none", w: 0 }) + ell(283, 322, 88, 12, { w: 2 })
    + path("M250 84V196L178 366Q168 394 200 394H366Q398 394 388 366L316 196V84") + grains + bubbles
    + rect(247, 62, 72, 44, { fill: "#e5e7eb", rx: 8 }) + rect(252, 106, 62, 24, { fill: "#d1d5db", rx: 4 }) + rect(276, 20, 14, 130, { fill: "white" })
    + path("M278 210V180H273L283 163L293 180H288V210Z", { w: 2 }) + text("Gas A", 283, 240, { s: 21 })
    + lab("Cork", 440, 92, [432, 86], [322, 86]) + lab("Glass tube", 440, 142, [432, 136], [294, 136]) + lab("Conical flask", 440, 244, [432, 238], [338, 238])
    + lab("Dilute sulphuric acid", 425, 328, [418, 322], [374, 322]) + lab("Zinc granules", 440, 378, [432, 372], [370, 374]));
}
async function chromatogram() {
  const base = 300, spot = (x, y) => line([x, base], [x, y + 10], { dash: "7 6", w: 2 }) + circ([x, y], 11, { fill: INK });
  await save(S("chemistry-is-matter-around-us-pure-ws1-q15"), 560, 390,
    rect(20, 20, 520, 348, { w: 2 }) + line([20, base], [540, base])
    + spot(85, 64) + spot(85, 124) + spot(85, 184) + spot(190, 184) + spot(228, 154) + spot(340, 64) + spot(392, 214)
    + lines(["Food", "sample"], 85, 328, { s: 24 }) + [["P", 190], ["Q", 228], ["R", 340], ["S", 392]].map(([t, x]) => text(t, x, 332, { s: 26, i: 1 })).join(""));
}
async function tyndall() {
  const jar = (x, liquid) => path(`M${x} 44V214Q${x + 45} 236 ${x + 90} 214V44`, { fill: "white" }) + path(`M${x + 2} 72Q${x + 45} 88 ${x + 88} 72V213Q${x + 45} 232 ${x + 2} 213Z`, { fill: liquid, c: "none", w: 0 }) + path(`M${x + 2} 72Q${x + 45} 88 ${x + 88} 72`, { w: 1.8 }) + ell(x + 45, 44, 45, 13, { fill: "white" });
  const beam = (pts) => `<path d="M${pts}Z" fill="#fde047" opacity="0.65"/>`;
  await save(S("chemistry-is-matter-around-us-pure-ws1-q36"), 720, 290,
    ell(310, 226, 250, 34, { fill: "#fef9c3", c: "none", w: 0 })
    + jar(260, "#eff6ff") + jar(420, "#38bdf8")
    + beam("164 128L260 118V180L164 158") + beam("350 112L420 108V186L350 178") + beam("420 108L510 106V190L420 186")
    + path("M44 116L120 124V112L166 108V176L120 166V156L44 158Z", { fill: "#dc2626" }) + ell(166, 142, 15, 34, { fill: "#fde047" })
    + text("Torch", 96, 200, { s: 22 }) + lab(["Path of", "light", "becomes", "visible"], 582, 120, [574, 142], [514, 142]));
}
await fumes(); await fourMetals(); await glassRods(); await co2Graph(); await electron(); await flask(); await chromatogram(); await tyndall();

async function matchTable() {
  const cols = [20, 62, 262, 314, 520, 562, 800], heads = [["Column I", 162], ["Column II", 417], ["Column III", 681]];
  const rows = [
    ["1", ["Components", "can be", "separated by", "magnet"], "i", ["Suspension"], "A", ["Colloidal solution", "(Aerosol)"]],
    ["2", ["It can be", "separated by", "filtration"], "ii", ["Dust particles", "in air"], "B", ["Heterogeneous"]],
    ["3", ["It shows", "Tyndall effect"], "iii", ["Separating", "funnel"], "C", ["One of the", "components is", "soluble in carbon", "disulphide"]],
    ["4", ["Mixture of", "kerosene oil", "and water"], "iv", ["Mixture of iron", "filings and", "sulphur", "powder"], "D", ["Immiscible", "liquids"]]];
  const hs = [124, 100, 124, 124], ys = [20, 66];
  hs.forEach((h) => ys.push(ys[ys.length - 1] + h));
  let out = rect(20, 20, 780, 46, { fill: PALE, c: "none", w: 0 }) + heads.map(([t, x]) => text(t, x, 51, { s: 22, b: 1 })).join("");
  rows.forEach((r, i) => {
    const y = ys[i + 1], h = hs[i], cell = (rowsT, x, a) => lines(rowsT, x, y + h / 2 + 7 - ((rowsT.length - 1) * 25.2) / 2, { s: 21, a });
    out += cell([r[0]], 41, "middle") + cell(r[1], 72, "start") + cell([r[2]], 288, "middle") + cell(r[3], 324, "start") + cell([r[4]], 541, "middle") + cell(r[5], 572, "start");
  });
  out += ys.map((y) => line([20, y], [800, y], { w: 2 })).join("") + cols.map((x) => line([x, 20], [x, ys[ys.length - 1]], { w: 2 })).join("");
  await save(S("chemistry-is-matter-around-us-pure-ws1-q48"), 820, ys[ys.length - 1] + 20, out);
}
async function stateTriangle() {
  const a = (p, q) => arr(p, q, { w: 2.5 });
  await save(S("chemistry-matter-in-our-surroundings-ws1-q16"), 760, 240,
    rect(308, 20, 140, 46) + text("Water", 378, 51) + rect(30, 158, 96, 50) + text("Ice", 78, 191) + rect(520, 158, 210, 50) + text("Water vapour", 625, 191)
    + a([92, 140], [290, 38]) + a([302, 62], [122, 154]) + a([456, 62], [620, 150]) + a([654, 140], [462, 38])
    + a([136, 174], [510, 174]) + a([510, 198], [136, 198])
    + text("I", 168, 82) + text("IV", 240, 124) + text("III", 320, 162) + text("II", 512, 124) + text("V", 584, 82) + text("VI", 320, 228));
}
async function saltStir() {
  const cup = (x, y, salt) => {
    let out = path(`M${x} ${y}Q${x + 12} ${y + 8} ${x + 12} ${y + 22}V${y + 132}Q${x + 12} ${y + 148} ${x + 30} ${y + 148}H${x + 122}Q${x + 140} ${y + 148} ${x + 140} ${y + 132}V${y + 4}`) + ell(x + 70, y + 2, 70, 13, { w: 2 });
    for (let r = 0; r < 6; r++) for (let c = 0; c < 8 - (r % 2); c++) {
      const p = [x + 23 + c * 15.4 + (r % 2) * 7.7, y + 70 + r * 13.6], solid = salt && (c + Math.floor(r / 2)) % 2 === 0;
      out += circ(p, 4.5, { fill: solid ? INK : SKY, c: solid ? INK : "#1d4ed8", w: 1.4 });
    }
    return out;
  };
  const mark = (t, x, y, a, b) => text(t, x, y, { a: "start", s: 21 }) + line(a, b, { w: 1.8 });
  await save(S("chemistry-matter-in-our-surroundings-ws1-q21"), 720, 400,
    cup(110, 20) + mark("Water", 26, 124, [90, 117], [128, 117])
    + arr([262, 112], [408, 112], { w: 2.5 }) + text("Add salt", 325, 100, { s: 21 })
    + cup(430, 20) + mark("Water", 352, 168, [418, 152], [458, 128]) + `<path d="M480 167Q500 148 522 167Z" fill="${INK}"/>` + mark("Salt", 610, 170, [510, 163], [602, 163])
    + arr([150, 320], [248, 320], { w: 2.5 }) + text("Stir", 198, 308, { s: 21 })
    + cup(270, 220, true) + mark("Water", 446, 298, [396, 290], [438, 290]) + mark("Salt", 446, 358, [396, 358], [438, 352]));
}
async function particlesCurve() {
  const ring = (x, y, r = 7) => circ([x, y], r, { fill: "white", w: 2 });
  let w = rect(40, 20, 210, 140) + [[75, 45], [165, 65], [98, 128], [205, 128]].map(([x, y]) => ring(x, y, 9)).join("");
  let xx = rect(290, 20, 210, 140);
  for (let r = 0; r < 10; r++) for (let c = 0; c < 15 - (r % 2); c++) xx += ring(297.5 + c * 13.9 + (r % 2) * 7, 27 + r * 14, 6.8);
  let y = rect(540, 20, 210, 140);
  const jit = [[0, 0], [4, -3], [-3, 2], [2, 4], [-4, -2], [3, 1], [-1, -4], [4, 3]];
  for (let r = 0; r < 6; r++) for (let c = 0; c < 9 - (r % 2); c++) {
    const [dx, dy] = jit[(c * 3 + r * 5) % 8];
    y += ring(556 + c * 21.5 + (r % 2) * 10 + dx, 37 + r * 21.4 + dy, 7.5);
  }
  const graph = line([170, 500], [170, 230], { w: 2.5 }) + line([170, 500], [640, 500], { w: 2.5 })
    + path("M170 500C185 460 205 428 250 421C275 417 300 424 335 420C370 414 392 400 400 370C408 330 415 295 455 282C480 272 510 282 545 278C590 272 610 255 620 230", { w: 3 })
    + text("I", 192, 442, { s: 22 }) + text("II", 292, 406, { s: 22 }) + text("III", 378, 356, { s: 22 }) + text("IV", 515, 262, { s: 22 })
    + text("Temperature →", 150, 370, { s: 22, r: -90 }) + text("Time →", 450, 532, { s: 22 });
  await save(S("chemistry-matter-in-our-surroundings-ws1-q25"), 800, 550, w + xx + y + [["W", 145], ["X", 395], ["Y", 645]].map(([t, x]) => text(t, x, 192, { i: 1 })).join("") + graph);
}
async function heatCurve() {
  const pts = [[150, 340], [220, 260], [350, 260], [440, 170], [545, 170], [640, 80]];
  const d = (p) => dot(p, 4.5);
  await save(S("chemistry-matter-in-our-surroundings-ws1-q32"), 720, 420,
    line([150, 340], [150, 40], { w: 2.5 }) + line([150, 340], [690, 340], { w: 2.5 })
    + line([150, 260], [220, 260], { dash: "8 6", w: 2 }) + line([150, 170], [440, 170], { dash: "8 6", w: 2 })
    + poly(pts, { open: true, w: 3 }) + [mix(pts[0], pts[1], 0.4), [270, 260], mix(pts[2], pts[3], 0.55), [495, 170], mix(pts[4], pts[5], 0.5)].map(d).join("")
    + text("373", 140, 178, { a: "end" }) + text("273", 140, 268, { a: "end" }) + text("P", 134, 372, { i: 1 })
    + text("Q", 214, 244, { i: 1 }) + text("R", 362, 292, { i: 1 }) + text("S", 434, 154, { i: 1 }) + text("T", 558, 202, { i: 1 })
    + text("1", 168, 300) + text("2", 274, 244) + text("3", 384, 204) + text("4", 495, 154) + text("5", 616, 128)
    + text("Temperature (K)", 62, 210, { r: -90 }) + path("M30 320V90H22L34 60L46 90H38V320Z", { fill: INK, w: 1 })
    + text("Change of state", 370, 390) + path("M480 378H540V372L566 382L540 392V386H480Z", { fill: INK, w: 1 }));
}
async function thermometerSetups() {
  // (x, y) is the foot of the beaker; `tip` is how far the end of the bulb is above that foot.
  const one = (x, y, label, tip) => {
    let out = beaker0(x, y);
    const end = y - tip, top = end - 262;
    out += path(`M${x + 64} ${end - 24}V${top + 7}A7 7 0 0 1 ${x + 78} ${top + 7}V${end - 24}Q${x + 71} ${end - 16} ${x + 64} ${end - 24}`, { fill: "white", w: 2 })
      + line([x + 71, top + 14], [x + 71, end - 20], { w: 1.8 }) + line([x + 71, end - 19], [x + 71, end], { w: 5 });
    for (let i = 0; i <= 10; i++) out += line([x + 78, end - 28 - i * 21], [x + 88, end - 28 - i * 21], { w: 1.6 });
    return out + line([x + 122, y - 46], [x + 158, y - 46], { w: 1.8 }) + lines(["Crushed", "ice"], x + 162, y - 40, { a: "start", s: 19 }) + text(label, x - 10, y - 6, { a: "end" });
  };
  const beaker0 = (x, y) => {
    let out = rect(x + 20, y - 50, 102, 50, { fill: "#f1f5f9", c: "none", w: 0 });
    for (let r = 0; r < 5; r++) for (let c = 0; c < 10 - (r % 2); c++) out += circ([x + 25.5 + c * 10.1 + (r % 2) * 5, y - 44 + r * 9.6], 4.8, { w: 1.4, c: "#475569" });
    return out + path(`M${x + 10} ${y - 124}L${x + 20} ${y - 114}V${y}H${x + 122}V${y - 114}L${x + 132} ${y - 124}`);
  };
  await save(S("chemistry-matter-in-our-surroundings-ws1-q36"), 760, 860,
    one(70, 390, "a)", 86) + one(450, 390, "b)", 48) + one(70, 820, "c)", 14) + one(450, 820, "d)", 150));
}
async function stateCycle() {
  const tag = (t, x, y) => rect(x - 16, y - 16, 32, 32, { w: 2, fill: "white" }) + text(t, x, y + 7, { s: 20, b: 1 });
  const node = (t, x, rx) => ell(x, 130, rx, 34) + text(t, x, 138, { s: 22, b: 1 });
  await save(S("chemistry-matter-in-our-surroundings-ws1-q39"), 760, 340,
    node("Gas", 100, 52) + node("Liquid", 380, 66) + node("Solid", 660, 52)
    + path("M100 96V32H660V92", { w: 2, arrow: true }) + path("M660 164V228H100V168", { w: 2, arrow: true })
    + arr([300, 116], [165, 116]) + arr([165, 144], [300, 144]) + arr([595, 116], [460, 116]) + arr([460, 144], [595, 144])
    + tag("U", 380, 32) + tag("Q", 232, 92) + tag("R", 232, 170) + tag("P", 528, 92) + tag("S", 528, 170) + tag("T", 232, 228)
    + rect(240, 260, 290, 66, { w: 2 }) + lines(["Increase heat and", "decrease pressure"], 385, 288, { s: 21, b: 1 })
    + arr([240, 293], [130, 293]) + line([530, 293], [630, 293], { w: 2 }));
}
await matchTable(); await stateTriangle(); await saltStir(); await particlesCurve(); await heatCurve(); await thermometerSetups(); await stateCycle();

async function threeCircles(name) {
  const ball = (x, t) => circ([x, 110], 72, { fill: "url(#pk)", c: "#be185d", w: 1.5 }) + text(t, x, 118, { s: 24, b: 1 });
  const a = (p, q) => arr(p, q, { w: 5, c: "#6b7280" });
  await save(S(name), 760, 300, `<defs><radialGradient id="pk" cx="50%" cy="35%" r="70%"><stop offset="0" stop-color="#fbcfe8"/><stop offset="1" stop-color="#f472b6"/></radialGradient></defs>`
    + ball(100, "Solid") + ball(380, "Liquid") + ball(660, "Gas") + a([200, 110], [284, 110]) + a([478, 92], [564, 92]) + a([564, 134], [478, 134])
    + path("M130 190Q370 306 620 184", { w: 5, c: "#6b7280", arrow: true })
    + text("P", 240, 92) + text("Q", 520, 74) + text("R", 520, 168) + text("S", 376, 276));
}
await threeCircles("chemistry-matter-in-our-surroundings-ws2-q1");

await threeCircles("chemistry-matter-in-our-surroundings-ws2-q2");
async function waxCurve(name) {
  const o = [120, 400], P = (x, y) => [x, y], a1 = P(210, 350), b1 = P(325, 350), d1 = P(520, 90), d2 = P(630, 90);
  const pink = "#db2777", d = (p) => dot(p, 4.5), S1 = (t, n) => `${t}<tspan dy="6" font-size="70%">${n}</tspan>`;
  await save(S(name), 760, 480,
    arr(o, [120, 30], { w: 2.5 }) + arr(o, [710, 400], { w: 2.5 })
    + line([120, 350], a1, { dash: "7 6", w: 2 }) + line([120, 90], d1, { dash: "7 6", w: 2 })
    + poly([o, a1, b1, d1, d2], { open: true, w: 3.5, c: pink })
    + [mix(o, a1, 0.55), a1, [255, 350], b1, mix(b1, d1, 0.5), d1, [575, 90], d2].map(d).join("")
    + text("A", 176, 402 - 10, { s: 22 }) + text(S1("A", 1), 214, 336, { s: 22 }) + text("B", 255, 380, { s: 22 }) + text(S1("B", 1), 328, 380, { s: 22 })
    + text("C", mix(b1, d1, 0.5)[0] - 20, 222, { s: 22 }) + text(S1("D", 1), 522, 74, { s: 22 }) + text("D", 575, 74, { s: 22 }) + text(S1("D", 2), 632, 122, { s: 22 })
    + text("110°C", 110, 97, { a: "end", s: 22 }) + text("15°C", 110, 357, { a: "end", s: 22 })
    + text("Temperature (°C) →", 34, 230, { s: 22, r: -90 }) + text("Time (minutes) →", 420, 445, { s: 22 }));
}
await waxCurve("chemistry-matter-in-our-surroundings-ws2-q10"); await waxCurve("chemistry-matter-in-our-surroundings-ws2-q12");
async function abTriangle() {
  const node = (t, x, y) => ell(x, y, 86, 56, { fill: "#fbcfe8", w: 1.8 }) + text(t, x, y + 8, { s: 23, b: 1 });
  const a = (p, q) => arr(p, q, { w: 2.5 });
  await save(S("chemistry-matter-in-our-surroundings-ws2-q13"), 620, 400,
    node("Liquid", 310, 72) + node("Solid", 112, 318) + node("Gas", 508, 318)
    + a([154, 236], [240, 130]) + a([256, 140], [170, 246])
    + a([392, 110], [482, 224]) + a([464, 236], [374, 122])
    + a([408, 306], [212, 306]) + a([212, 330], [408, 330])
    + text("(A)", 486, 144, { b: 1, s: 24 }) + text("(B)", 372, 204, { b: 1, s: 24 }));
}
const iceBits = (x, y, w, rows, r = 5) => { let out = ""; for (let i = 0; i < rows; i++) for (let j = 0; j < Math.floor(w / (r * 2.1)) - (i % 2); j++) out += poly([[x + j * r * 2.1 + (i % 2) * r, y - i * r * 1.9], [x + j * r * 2.1 + (i % 2) * r + r, y - i * r * 1.9 - r], [x + j * r * 2.1 + (i % 2) * r + r * 2, y - i * r * 1.9], [x + j * r * 2.1 + (i % 2) * r + r, y - i * r * 1.9 + r * 0.8]], { fill: "#e0f2fe", w: 1.3 }); return out; };
const jar = (x, y, w, h) => path(`M${x} ${y - h}V${y}H${x + w}V${y - h}`) + ell(x + w / 2, y - h, w / 2, 7, { w: 2 });
const stand = (x, y, armTo) => line([x, y], [x, y - 210], { w: 7 }) + line([armTo - 24, y - 178], [x + 22, y - 178], { w: 5 }) + rect(x - 12, y - 186, 24, 16, { fill: "white", w: 2 }) + line([x + 24, y - 187], [x + 24, y - 169], { w: 4 });
const therm = (a, b) => line(a, b, { w: 9 }) + line(a, b, { w: 4, c: "white" }) + line(mix(a, b, 0.55), b, { w: 2, c: "#dc2626" }) + circ(b, 5.5, { fill: "#dc2626", w: 1.5 });
async function fourMelting() {
  // (x, y) is the top of the base plate under one set-up.
  const one = (x, y, num, rows, inner, top, tip) => stand(x + 250, y, x + top) + jar(x + 110, y, 104, 74) + inner + therm([x + top, y - 176], tip)
    + line([x + 86, y - 22], [x + 124, y - 22], { w: 1.8 }) + lines(rows, x + 82, y - 16 - (rows.length - 1) * 11, { a: "end", s: 19 })
    + rect(x + 40, y, 250, 12, { fill: INK }) + text(`(${num})`, x + 165, y + 40, { s: 22 });
  const salt = (x, y) => rect(x + 113, y - 36, 98, 34, { fill: PALE, c: "none", w: 0 }) + line([x + 112, y - 36], [x + 212, y - 36], { w: 1.8 }) + [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => dot([x + 122 + i * 10, y - 9 - (i % 3) * 9], 2.5)).join("") + arr([x + 124, y - 22], [x + 140, y - 22]);
  await save(S("chemistry-matter-in-our-surroundings-ws2-q3"), 720, 600,
    one(20, 240, "I", ["Ice", "salt"], salt(20, 240), 188, [208, 228])
    + one(370, 240, "II", ["Ice"], rect(370 + 124, 240 - 38, 38, 36, { fill: SKY, w: 2 }), 188, [558, 228])
    + one(20, 530, "III", ["Crushed", "ice"], iceBits(136, 522, 90, 4), 188, [208, 508])
    + one(370, 530, "IV", ["Crushed", "ice"], iceBits(486, 522, 90, 4), 206, [498, 524]));
}
async function coolingGraphs() {
  const pink = "#db2777";
  const one = (x, name, pts) => line([x + 66, 30], [x + 66, 262], { w: 2.5 }) + line([x + 66, 262], [x + 380, 262], { w: 2.5 })
    + line([x + 66, 170], [x + 372, 170], { dash: "7 6", w: 2 }) + text("0°C", x + 60, 177, { a: "end", s: 19 })
    + poly(pts.map(([a, b]) => [x + a, b]), { open: true, c: pink, w: 3.5 })
    + text("Temperature (°C) →", x + 22, 146, { s: 19, r: -90 }) + text("Time (min) →", x + 220, 290, { s: 19 }) + text(name, x + 220, 328, { s: 24, b: 1 });
  await save(S("chemistry-matter-in-our-surroundings-ws2-q4"), 820, 700,
    one(10, "I", [[70, 40], [170, 170], [260, 170], [320, 262]]) + one(420, "II", [[70, 40], [234, 262]])
    + `<g transform="translate(0 350)">` + one(10, "III", [[70, 40], [224, 170], [374, 170]]) + one(420, "IV", [[70, 40], [220, 170], [374, 40]]) + "</g>");
}
async function stateRow() {
  const node = (t, x) => ell(x, 80, 66, 34) + text(t, x, 88, { s: 23 });
  const tag = (t, x, y) => rect(x - 17, y - 17, 34, 34, { w: 2 }) + text(t, x, y + 8, { s: 22 });
  await save(S("chemistry-matter-in-our-surroundings-ws2-q5"), 780, 160,
    node("solid", 86) + node("liquid", 390) + node("gases", 694)
    + arr([176, 68], [300, 68]) + arr([300, 92], [176, 92]) + arr([480, 68], [604, 68]) + arr([604, 92], [480, 92])
    + tag("A", 238, 36) + tag("D", 238, 126) + tag("B", 542, 36) + tag("C", 542, 126));
}
async function twoMelting() {
  const one = (y, label, note, inner) => line([90, y], [90, y - 250], { w: 8 }) + line([58, y - 212], [214, y - 212], { w: 5 }) + rect(78, y - 224, 24, 24, { fill: INK })
    + jar(150, y, 130, 140) + inner + therm([186, y - 236], [186, y - 40])
    + line([250, y - 66], [304, y - 66], { w: 1.8 }) + text(note, 310, y - 60, { a: "start", s: 21 })
    + rect(50, y, 260, 22, { fill: "#6b7280" }) + text(label, 180, y + 60, { s: 25 });
  let cubes = "";
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5 - (r % 2); c++) cubes += `<g transform="rotate(${((c * 37 + r * 53) % 40) - 20} ${164 + c * 24 + (r % 2) * 12} ${286 - r * 22})">${rect(153 + c * 24 + (r % 2) * 12, 275 - r * 22, 22, 21, { fill: "#e0f2fe", w: 1.8, rx: 3 })}</g>`;
  let crushed = line([151, 598], [279, 598], { w: 1.8 });
  for (let r = 0; r < 5; r++) for (let c = 0; c < 9 - (r % 2); c++) crushed += dot([162 + c * 13 + (r % 2) * 6, 662 - r * 13], 2.6, "#475569");
  await save(S("chemistry-matter-in-our-surroundings-ws2-q6"), 470, 760, one(300, "P", "Ice cubes", cubes) + one(670, "Q", "Crushed ice", crushed));
}
await abTriangle(); await fourMelting(); await coolingGraphs(); await stateRow(); await twoMelting();
async function fanBeakers() {
  const pink = "#f472b6", cup = (x, t) => rect(x + 2, 226, 126, 66, { fill: pink, c: "none", w: 0 }) + line([x + 2, 226], [x + 128, 226], { w: 1.8, c: "#be185d" })
    + path(`M${x} 196V284Q${x} 294 ${x + 10} 294H${x + 120}Q${x + 130} 294 ${x + 130} 284V196`) + text(t, x + 65, 336, { s: 26, b: 1 });
  const blade = (deg) => `<g transform="translate(435 104) scale(1 0.5) rotate(${deg})"><path d="M14 -10L108 -20Q124 0 108 20L14 10Z" fill="#fbcfe8" stroke="${INK}" stroke-width="2.5"/></g>`;
  await save(S("chemistry-matter-in-our-surroundings-ws2-q7"), 710, 360,
    ell(435, 104, 148, 56, { c: "#9ca3af", w: 1.5 }).replace("stroke-width", 'stroke-dasharray="40 24" stroke-width')
    + line([435, 14], [435, 96], { w: 7 }) + blade(-10) + blade(110) + blade(230) + ell(435, 104, 27, 15, { fill: "#f9a8d4" })
    + text("Moving fan", 528, 36, { a: "start", s: 22, b: 1 })
    + cup(30, "I") + cup(200, "II") + cup(370, "III") + cup(540, "IV"));
}
async function fourHeating() {
  const pink = "#db2777";
  const one = (x, y, name, pts) => {
    const X = (a) => x + a, Y = (b) => y + b;
    return line([X(76), Y(24)], [X(76), Y(244)], { w: 2.5 }) + line([X(76), Y(244)], [X(386), Y(244)], { w: 2.5 })
      + line([X(76), Y(180)], [X(378), Y(180)], { dash: "7 6", w: 2 }) + line([X(70), Y(52)], [X(76), Y(52)], { w: 2 })
      + text("100°C", X(68), Y(59), { a: "end", s: 19 }) + text("0°C", X(68), Y(187), { a: "end", s: 19 })
      + poly(pts.map(([a, b]) => [X(a), Y(b)]), { open: true, c: pink, w: 3.5 })
      + text("Temperature →", X(16), Y(134), { s: 19, r: -90 }) + text("Time (min) →", X(228), Y(272), { s: 19 }) + text(name, X(228), Y(310), { s: 24, b: 1 });
  };
  await save(S("chemistry-matter-in-our-surroundings-ws2-q8"), 820, 660,
    one(10, 0, "I", [[76, 180], [140, 52], [340, 52]]) + one(420, 0, "II", [[80, 52], [146, 180], [340, 180]])
    + one(10, 330, "III", [[76, 52], [274, 52], [340, 180]]) + one(420, 330, "IV", [[76, 180], [274, 180], [340, 52]]));
}
async function waterCurve() {
  const pts = [[110, 344], [230, 310], [350, 310], [470, 110], [590, 110], [640, 30]], pink = "#db2777";
  await save(S("chemistry-matter-in-our-surroundings-ws2-q9"), 760, 520,
    arr([110, 450], [110, 14], { w: 2.5 }) + arr([110, 450], [720, 450], { w: 2.5 })
    + line([110, 310], [230, 310], { dash: "7 6", w: 2 }) + line([110, 110], [470, 110], { dash: "7 6", w: 2 })
    + poly(pts, { open: true, c: pink, w: 3.5 }) + pts.slice(0, 5).map((p) => dot(p, 5)).join("")
    + text("100", 98, 117, { a: "end", s: 22 }) + text("0", 98, 314, { a: "end", s: 22 }) + text("−10", 98, 356, { a: "end", s: 22 })
    + text("A", 172, 356) + text("B", 290, 342) + text("C", 432, 226) + text("D", 530, 142) + text("E", 644, 84)
    + text("Temperature (°C) →", 34, 210, { s: 22, r: -90 }) + text("Time (minutes) →", 420, 492, { s: 22 }));
}
async function crucible() {
  let grains = "";
  for (let r = 0; r < 5; r++) for (let c = 0; c < 11 - r; c++) grains += circ([232 + r * 7 + c * 15.5 + (c % 2) * 2, 140 + r * 13 + (c % 3) * 3], r % 2 ? 4.5 : 3.5, { w: 1.8, fill: (c + r) % 4 === 0 ? INK : "white" });
  await save(S("chemistry-metals-and-non-metals-ws1-q41"), 640, 330,
    path("M196 40L250 210H370L424 40", { w: 3 }) + grains
    + rect(222, 212, 16, 104, { fill: INK }) + rect(382, 212, 16, 104, { fill: INK }) + line([238, 213], [382, 213], { w: 2.5 })
    + arr([294, 258], [294, 220], { w: 2.5 }) + arr([326, 258], [326, 220], { w: 2.5 }) + text("heat", 310, 288)
    + text("Crucible", 166, 82, { a: "end" }) + line([174, 74], [210, 74], { w: 2 })
    + line([390, 170], [432, 170], { w: 2 }) + text(`PbO + <tspan font-style="italic">Y</tspan>`, 440, 178, { a: "start" }));
}
async function gasJar(name) {
  await save(S(name), 600, 400,
    path("M20 150H150V360H450V150H580")
    + path("M262 360V150H287V60M338 60V150H363V360") + poly([[250, 22], [374, 22], [340, 60], [285, 60]])
    + path("M122 62L213 194H296") + path("M156 40L249 170H296")
    + [94, 138, 190, 240, 280].map((y) => circ([313, y], 6, { w: 2.2 })).join(""));
}
async function nailTubes() {
  const tube = (x, fill) => fill + path(`M${x - 34} 70V350Q${x - 34} 392 ${x} 392Q${x + 34} 392 ${x + 34} 350V70`) + poly([[x - 44, 34], [x + 44, 34], [x + 28, 88], [x - 28, 88]], { fill: INK });
  const liquid = (x, y, c) => `<path d="M${x - 33} ${y}H${x + 33}V350Q${x + 33} 391 ${x} 391Q${x - 33} 391 ${x - 33} 350Z" fill="${c}"/>`;
  const nail = (x) => line([x - 17, 236], [x + 3, 374], { w: 9 }) + ell(x - 18, 231, 13, 6, { fill: INK }) + poly([[x - 2, 372], [x + 7, 370], [x + 5, 387]], { fill: INK, w: 1 });
  const m = (t, x, y, to) => lines(t, x, y, { a: "start", s: 19 }) + arr([x - 5, y - 6], to);
  let powder = "";
  for (let i = 0; i < 46; i++) powder += dot([604 - 27 + ((i * 23) % 55), 332 + ((i * 17) % 44)], 2, "#6b7280");
  await save(S("chemistry-metals-and-non-metals-ws2-q26"), 830, 450,
    tube(70, liquid(70, 296, PALE)) + nail(70) + m(["Air"], 140, 130, [78, 124]) + m(["Water"], 140, 326, [80, 320]) + text("TUBE A", 70, 428, { s: 20, b: 1 })
    + tube(330, liquid(330, 222, PALE) + rect(297, 206, 66, 16, { fill: "#a16207", w: 2 })) + nail(330) + m(["Oil"], 402, 220, [364, 214]) + m(["Boiled", "water"], 402, 320, [338, 314]) + text("TUBE B", 330, 428, { s: 20, b: 1 })
    + tube(604, powder) + nail(604) + m(["Dry air"], 680, 170, [616, 164]) + m(["Anhydrous", s("CaCl_2")], 680, 346, [616, 356]) + text("TUBE C", 604, 428, { s: 20, b: 1 }));
}
await fanBeakers(); await fourHeating(); await waterCurve(); await crucible();
for (const n of ["q23", "q29", "q30"]) await gasJar(`chemistry-metals-and-non-metals-ws2-${n}`);
await nailTubes();
async function steamMetal() {
  const t = (s0, x, y, a = "start") => text(s0, x, y, { s: 27, a });
  const burner = rect(229, 350, 22, 145, { fill: "#e5e7eb", w: 2 }) + rect(228, 455, 24, 38, { fill: "#6b7280", w: 2 }) + line([252, 505], [302, 505], { w: 9 }) + rect(224, 494, 32, 24, { fill: "#d1d5db", w: 2 }) + ell(240, 535, 56, 14, { fill: "#6b7280" }) + flame(240, 348, 48);
  let wool = "";
  [[240, 250], [255, 258], [228, 262], [246, 270], [262, 272], [232, 278], [250, 285], [240, 264], [258, 247], [224, 250]].forEach(([x, y]) => { wool += circ([x, y], 11, { w: 2 }); });
  const body = rect(207, 231, 330, 68, { rx: 22, fill: "white" })
    + wool + ell(360, 267, 15, 29, { w: 3 }) + ell(384, 268, 17, 25, { w: 3 })
    + rect(540, 40, 20, 485, { fill: "#d1d5db", rx: 9, w: 2 }) + ell(550, 522, 28, 9, { fill: "white", w: 2 })
    + rect(525, 218, 48, 12, { fill: "white", w: 2 }) + rect(525, 300, 48, 12, { fill: "white", w: 2 })
    + rect(510, 231, 82, 68, { fill: "#d97706", rx: 8 }) + rect(488, 256, 22, 12, { fill: "white", w: 2 });
  const plate = poly([[338, 491], [582, 491], [612, 565], [305, 565]], { fill: "#e5e7eb" }) + rect(305, 565, 307, 14, { fill: "#d1d5db" });
  const trough = rect(853, 535, 240, 70, { fill: PALE, c: "none", w: 0 }) + path("M850 488V586Q850 610 874 610H1072Q1096 610 1096 586V488") + ell(973, 535, 123, 9, { w: 2 });
  const jarW = rect(950, 244, 66, 322, { fill: PALE, c: "none", w: 0 }) + path("M948 566V204Q948 182 970 182H996Q1018 182 1018 204V566") + ell(983, 244, 35, 6, { w: 2 });
  const tube = path("M592 262H728Q756 262 770 286L912 540Q930 578 960 578Q992 578 998 540", { w: 12 }) + path("M592 262H728Q756 262 770 286L912 540Q930 578 960 578Q992 578 998 540", { w: 7, c: "white" });
  const bubbles = [[983, 355, 11], [988, 415, 7], [968, 443, 7], [980, 483, 5], [981, 505, 7], [998, 518, 4], [993, 533, 7]].map(([x, y, r]) => circ([x, y], r, { fill: "white", w: 2 })).join("");
  const labels = t("Metal sample", 128, 173) + line([290, 163], [372, 163], { w: 2.5 }) + line([372, 163], [372, 256], { w: 2.5 })
    + lines(["Glass-wool", "soaked in", "water"], 22, 270, { a: "start", s: 27 }) + arr([166, 262], [220, 262])
    + t("Burner", 40, 433) + arr([140, 423], [227, 423]) + t("Stand", 405, 433) + arr([500, 423], [537, 423])
    + t("Cork", 670, 296) + arr([664, 288], [588, 288])
    + lines(["Delivery", "tube"], 732, 418, { s: 27 }) + arr([792, 424], [840, 424])
    + t("Hydrogen", 1048, 212) + arr([1040, 202], [996, 202]) + t("Water", 1082, 333) + arr([1076, 325], [996, 325]);
  await save(S("chemistry-metals-and-non-metals-ws2-q31"), 864, 450, `<g transform="scale(0.72)">${plate}${body}${burner}${trough}${jarW}${tube}${bubbles}${labels}</g>`, 1.5);
}
async function refining() {
  const sup = (a, b) => `${a}<tspan dy="-9" font-size="70%">${b}</tspan><tspan dy="9">&#8203;</tspan>`;
  const wave = (d) => path(d, { w: 2.5, arrow: true });
  await save(S("chemistry-metals-and-non-metals-ws2-q33"), 820, 500,
    rect(144, 140, 288, 224, { fill: PALE, c: "none", w: 0 })
    + path("M136 128V356Q136 372 154 372H422Q440 372 440 356V128", { w: 15 })
    + `<path d="M279 364Q292 346 340 345Q390 338 426 346Q432 350 430 364Z" fill="#6b7280" stroke="${INK}" stroke-width="2"/>`
    + rect(192, 104, 22, 212, { fill: INK }) + rect(332, 104, 22, 212, { fill: INK })
    + path("M203 104V56H218") + circ([220, 56], 4, { fill: "white", w: 2 }) + circ([240, 56], 4, { fill: "white", w: 2 }) + line([221, 54], [236, 42], { w: 3 })
    + line([244, 56], [287, 56]) + line([288, 48], [288, 64], { w: 4 }) + line([296, 40], [296, 72], { w: 2 }) + path("M297 56H343V104")
    + text("−", 272, 44, { s: 26, b: 1 }) + text("+", 310, 44, { s: 24, b: 1 })
    + arr([340, 47], [314, 47], { w: 2.5 }) + text(sup("e", "−"), 346, 36) + text(sup("e", "−"), 178, 78) + arr([194, 60], [194, 88], { w: 2.5 })
    + text("−", 184, 101, { s: 24 }) + text("+", 328, 98, { s: 22 })
    + arr([192, 207], [96, 207], { w: 3 }) + text("Cathode", 90, 215, { a: "end" })
    + arr([354, 157], [470, 157], { w: 3 }) + text("Anode", 478, 165, { a: "start" })
    + arr([378, 229], [476, 229], { w: 3 }) + lines(["Acidified", "copper", "sulphate", "solution"], 486, 237, { a: "start" })
    + arr([478, 356], [394, 356], { w: 3 }) + text("Anode mud", 486, 364, { a: "start" })
    + text(sup("Cu", "2+"), 301, 246) + wave("M279 239q-6 -12 -13 0t-13 0t-13 0L218 240")
    + text(sup("Cu", "2+"), 246, 284) + wave("M332 279q-7 12 -14 0t-14 0t-14 0L270 274")
    );
}
const ball = (p, r, id) => `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${r}" fill="url(#${id})"/>`;
const radial = (id, a, b) => `<radialGradient id="${id}" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
/** An atom: rings as [radius, [angles in degrees, 0 = right, anticlockwise]]. */
function shells(c, rings, er = 10) {
  let out = rings.map(([r]) => circ(c, r, { w: 2 })).join("");
  for (const [r, angs] of rings) for (const a of angs) out += ball([c[0] + r * Math.cos((a * Math.PI) / 180), c[1] - r * Math.sin((a * Math.PI) / 180)], er, "e");
  return `<defs>${radial("e", "#f9a8d4", "#db2777")}${radial("n", "#f472b6", "#831843")}</defs>` + out;
}
async function atoms() {
  await save(S("chemistry-structure-of-the-atom-ws1-q10"), 420, 420,
    shells([210, 210], [[90, [90, 270]], [136, [78, 32, 345, 300, 255, 212, 165, 122]], [186, [90, 45, 0, 315, 270, 225, 180, 135]]]) + ball([210, 210], 30, "n"));
  await save(S("chemistry-structure-of-the-atom-ws1-q12"), 430, 400,
    shells([190, 200], [[130, [118, 298]], [178, [54]]]) + ball([190, 200], 34, "n")
    + text("n = 4", 190, 150) + text("p = 3", 190, 264) + text("K", 336, 208, { s: 20 }) + text("L", 390, 208, { s: 20 }));
  await save(S("chemistry-structure-of-the-atom-ws1-q13"), 420, 420,
    shells([210, 210], [[92, [180, 0]], [180, [90, 30, 330, 270, 210, 150]]], 13) + lines(["8 p", "10 n"], 210, 204, { s: 28, b: 1 }));
  const e = (x, y) => rect(x - 12, y - 14, 24, 28, { fill: "white", c: "none", w: 0 }) + text("e", x, y + 8, { s: 30, b: 1 });
  await save(S("chemistry-structure-of-the-atom-ws1-q14"), 640, 350,
    [50, 95, 140].map((r) => circ([165, 175], r, { w: 2.5 })).join("") + e(165, 35) + e(165, 315) + e(70, 175) + e(260, 175)
    + lines(["5 n", "4 p"], 165, 168, { s: 28, b: 1 }) + lines(["key", "e = electron", "n = neutron", "p = proton"], 358, 120, { a: "start", s: 30, b: 1 }));
}
async function isotopes() {
  const plus = (x, y) => ball([x, y], 40, "p") + text("+", x, y + 12, { s: 36, b: 1 });
  await save(S("chemistry-structure-of-the-atom-ws1-q11"), 640, 310,
    `<defs>${radial("p", "#fef9c3", "#eab308")}${radial("u", "#fdba74", "#c2410c")}</defs>`
    + [["Protium", 110, ["1 proton"]], ["Deuterium", 320, ["1 proton", "1 neutron"]], ["Tritium", 530, ["1 proton", "2 neutrons"]]]
      .map(([n, x, c]) => text(n, x, 40, { s: 26, b: 1 }) + lines(c, x, 262, { s: 23 })).join("")
    + plus(110, 156) + ball([298, 166], 40, "u") + plus(340, 140)
    + ball([500, 138], 40, "u") + ball([550, 184], 40, "u") + plus(536, 114));
}
async function goldFoil() {
  const hit = [348, 262], ray = (to) => arr(hit, to, { w: 3 });
  await save(S("chemistry-structure-of-the-atom-ws1-q5"), 640, 470,
    rect(14, 14, 612, 442, { w: 2.5 })
    + lines(["Beam of alpha", "particles"], 178, 58, { s: 25, b: 1 }) + arr([170, 108], [230, 244]) + text("Gold foil", 500, 80, { s: 25, b: 1 }) + arr([495, 92], [366, 190])
    + path("M160 212H80V312H160V288H108V236H160Z") + circ([122, 262], 16, { fill: INK })
    + arr([138, 262], [336, 262], { w: 3 }) + rect(340, 180, 18, 164, { fill: INK })
    + ray([498, 262]) + ray([484, 326]) + ray([412, 378]) + ray([232, 322])
    + text("P", 520, 271, { s: 26, b: 1 }) + text("Q", 506, 352, { s: 26, b: 1 }) + text("R", 422, 410, { s: 26, b: 1 }) + text("S", 208, 346, { s: 26, b: 1 }));
}
await steamMetal(); await refining(); await atoms(); await isotopes(); await goldFoil();
