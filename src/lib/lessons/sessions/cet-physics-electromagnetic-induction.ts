import { circle, columns, figure, line, poly, words } from "../figures";
import { graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import type { Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type P = [number, number];
type Opt = { step?: number; ink?: number; dashed?: boolean; away?: P };

/** A thick line with a head at its far end. */
const arrow = (from: P, to: P, o: Opt = {}): Shape[] => {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const head = (turn: number): P => [to[0] - 13 * Math.cos(a + turn), to[1] - 13 * Math.sin(a + turn)];
  const look = { ink: 0, ...o };
  return [line(from, to, look), line(head(0.5), to, look), line(head(-0.5), to, look)];
};
/** Points of a part of an oval; turns are in degrees, anticlockwise from the right. */
const arc = (x: number, y: number, rx: number, ry: number, from: number, to: number): P[] =>
  Array.from({ length: 49 }, (_, i) => {
    const t = ((from + ((to - from) * i) / 48) * Math.PI) / 180;
    return [x + rx * Math.cos(t), y - ry * Math.sin(t)] as P;
  });
const oval = (x: number, y: number, rx: number, ry: number, o: Opt = {}): Shape => poly(arc(x, y, rx, ry, 0, 360), o);
const path = (at: P[], o: Opt = {}): Shape => ({ type: "line", at, ...o });
/** Field seen head on: dots come out of the page, crosses go in. */
const field = (x: number, y: number, across: number, down: number, gap: number, into: boolean): Shape[] =>
  Array.from({ length: across * down }, (_, i): P => [x + (i % across) * gap, y + Math.floor(i / across) * gap]).flatMap(([a, b]) =>
    into ? [line([a - 6, b - 6], [a + 6, b + 6]), line([a - 6, b + 6], [a + 6, b - 6])] : [circle(a, b, 3, { fill: 2 })],
  );
/** A coil lying along a line: one hump for each turn drawn. */
const coil = (x: number, y: number, turns: number, wide: number, o: Opt = {}): Shape =>
  path(Array.from({ length: turns }, (_, i) => arc(x + wide * i + wide / 2, y, wide / 2, wide * 0.7, 180, 0)).flat(), { ink: 0, ...o });
const coilDown = (x: number, y: number, turns: number, tall: number, side: 1 | -1, o: Opt = {}): Shape =>
  path(Array.from({ length: turns }, (_, i) => arc(x, y + tall * i + tall / 2, tall * 0.9, tall / 2, 90, 90 - side * 180)).flat(), { ink: 0, ...o });
const resistor = (x: number, y: number, wide: number, o: Opt = {}): Shape =>
  path([[x, y], ...Array.from({ length: 6 }, (_, i): P => [x + (wide / 6) * (i + 0.5), y + (i % 2 ? 13 : -13)]), [x + wide, y]], { ink: 1, ...o });
const magnet = (x: number, y: number, o: Opt = {}): Shape[] => [
  poly([[x - 22, y], [x + 22, y], [x + 22, y + 40], [x - 22, y + 40]], { fill: 2, ...o }),
  poly([[x - 22, y + 40], [x + 22, y + 40], [x + 22, y + 80], [x - 22, y + 80]], { fill: 1, ...o }),
  words(x, y + 20, "S", { bold: true, step: o.step }),
  words(x, y + 60, "N", { bold: true, step: o.step }),
];

/* ---------- session 1 ---------- */
const faceOn = figure("A loop facing the field: every field line goes through it. Turned edge on, none goes through.", 200,
  oval(130, 100, 22, 70, { ink: 1, step: 1 }), [60, 100, 140].flatMap((y) => arrow([40, y], [230, y], { step: 2 })), words(130, 188, "flux = BA", { step: 2 }),
  path([[350, 100], [500, 100]], { ink: 1, step: 3 }), [50, 150].flatMap((y) => arrow([330, y], [520, y], { step: 3 })), words(425, 188, "flux = 0", { step: 3 }));
const thetaLoop = figure("A loop seen from its edge, with its normal at an angle θ to the field.", 210,
  [60, 110, 160].flatMap((y) => arrow([30, y], [530, y], { step: 1 })), path([[235, 35], [325, 185]], { ink: 1, step: 2 }),
  arrow([280, 110], [400, 38], { step: 3, ink: 1 }), words(420, 32, "normal", { step: 3, side: "start" }), path(arc(280, 110, 55, 55, 0, 31), { step: 3 }), words(355, 92, "θ", { step: 3 }), words(545, 134, "B", { bold: true, side: "end" }));
const floor = figure("A square lying flat. Of the three parts of the field, only the upward one goes through it.", 230,
  poly([[120, 170], [330, 170], [420, 110], [210, 110]], { fill: 0 }),
  arrow([270, 140], [270, 30], { step: 1 }), words(282, 36, "4B₀ (z)", { side: "start", step: 1 }),
  arrow([270, 140], [470, 140], { step: 2, ink: 1, dashed: true }), words(480, 140, "2B₀", { side: "start", step: 2 }),
  arrow([270, 140], [180, 200], { step: 2, ink: 1, dashed: true }), words(170, 204, "3B₀", { side: "end", step: 2 }),
  words(280, 210, "in the plane: no flux", { side: "start", step: 3 }));
const disc = figure("A disc seen from its edge. Its axis makes 60 degrees with the field.", 230,
  [45, 205].flatMap((y) => arrow([60, y], [480, y])), path([[205, 129], [309, 69]], { ink: 1, step: 1 }),
  arrow([257, 99], [302, 177], { step: 2, ink: 1 }), path([[257, 99], [377, 99]], { dashed: true, step: 2 }), path(arc(257, 99, 48, 48, -60, 0), { step: 3 }),
  words(322, 125, "60°", { side: "start", step: 3 }), words(318, 172, "axis", { side: "start", step: 2 }), words(495, 205, "B", { side: "start", bold: true }));
const rise = graph("The flux rises in a straight line from 2 to 8 weber in 3 seconds: its slope is the e.m.f.",
  { from: 0, to: 4, low: 0, high: 10, curves: [{ f: (t) => (t <= 3 ? 2 + 2 * t : NaN) }], dots: [[0, 2, ""], [3, 8, "8"]], across: [[3, "3 s"], [4, "t"]], up: [[2, "2"], [10, "Φ"]] });
const fluxE = graph("Flux rising, then steady, then falling, and the e.m.f.: it is zero while the flux is steady.",
  { from: 0, to: 3.6, low: -3, high: 3, curves: [{ f: (t) => (t <= 1 ? 2 * t : t <= 2 ? 2 : t <= 2.7 ? 6 - 2 * t : NaN), says: "Φ" }, { f: (t) => (t <= 1 ? -2 : t <= 2 ? 0 : t <= 2.7 ? 2 : NaN), says: "e", breaks: [1, 2] }], across: [[3.5, "t"]] });
const flip = figure("A coil turned through 180 degrees: the field enters one face, then the other face.", 200,
  [60, 140].flatMap((y) => arrow([20, y], [200, y])), oval(110, 100, 18, 62, { ink: 1 }), words(110, 188, "+NBA", { step: 1 }),
  words(280, 100, "180° →", { bold: true, step: 2 }),
  [60, 140].flatMap((y) => arrow([360, y], [540, y], { step: 3 })), oval(450, 100, 18, 62, { ink: 0, step: 3 }), words(450, 188, "−NBA", { step: 3 }));
const quarter = columns(["flux before", [[4, "BA"]]], ["flux after 1 s", [[1, "BA/4"]]], ["change", [[3, "3BA/4"]]]);
const slope903 = graph("The flux 50 t squared plus 4 against time, with the touching line at 2 seconds.",
  { from: 0, to: 3, low: 0, high: 460, curves: [{ f: (t) => 50 * t * t + 4, says: "Φ" }], tangents: [{ f: (t) => 50 * t * t + 4, at: 2 }], dots: [[2, 204, ""]], across: [[2, "2 s"], [3, "t"]] });
const fifth = figure("Seconds along a time line. The fifth second runs from 4 s to 5 s.", 130,
  Array.from({ length: 5 }, (_, i) => poly([[40 + 96 * i, 40], [136 + 96 * i, 40], [136 + 96 * i, 80], [40 + 96 * i, 80]], i === 4 ? { fill: 1, step: 1 } : {})),
  Array.from({ length: 6 }, (_, i) => words(40 + 96 * i, 102, `${i}`)), words(472, 20, "5th second", { step: 1, bold: true }));
const opposes = figure("A north pole comes towards a ring: the near face of the ring becomes a north pole and pushes back.", 230,
  magnet(140, 10, { away: [0, -10], step: 1 }), arrow([190, 30], [190, 90], { step: 1 }), oval(140, 170, 100, 24, { ink: 0 }),
  words(260, 172, "face becomes N", { side: "start", step: 2 }), arrow([80, 150], [80, 100], { step: 3, ink: 1 }), words(60, 124, "push", { side: "end", step: 3 }));
const ringFall = figure("A bar magnet falls through a closed ring. The ring pushes up on it.", 240,
  oval(200, 175, 90, 22, { ink: 0 }), magnet(200, 20, { away: [0, -18], step: 1 }), arrow([270, 40], [270, 110], { step: 2, ink: 1 }), words(284, 76, "mg", { side: "start", step: 2 }),
  arrow([130, 110], [130, 50], { step: 3 }), words(116, 80, "push", { side: "end", step: 3 }));
const cutRing = figure("A bar magnet falls towards a ring that has a gap in it.", 240,
  path(arc(280, 175, 90, 24, -70, 250), { ink: 0 }), words(280, 226, "gap: no closed path"), magnet(280, 20, { away: [0, -18], step: 1 }), arrow([350, 40], [350, 110], { step: 2, ink: 1 }), words(364, 76, "?", { side: "start", step: 2 }));
const overWire = figure("A long wire carries current to the right. A ring above it falls towards it, in a field out of the page.", 240,
  arrow([40, 210], [500, 210], { ink: 1 }), words(522, 210, "I"), field(90, 40, 8, 4, 52, false),
  circle(280, 80, 46, { ink: 0, step: 1 }), arrow([280, 130], [280, 175], { step: 2 }), words(360, 178, "falls", { side: "start", step: 2 }));

/* ---------- session 2 ---------- */
const chargeSame = graph("Two current pulses with the same area: a fast change gives a tall short pulse, a slow change a low long one.",
  { from: 0, to: 7, low: 0, high: 7, curves: [{ f: (t) => (t <= 1 ? 6 : NaN), says: "fast" }, { f: (t) => (t >= 3 && t <= 6 ? 2 : NaN), says: "slow" }], areas: [{ f: () => 6, from: 0, to: 1 }, { f: () => 2, from: 3, to: 6 }], across: [[7, "t"]], up: [[7, "I"]] });
const circuitQ = figure("A coil with changing flux drives a current round a closed circuit of resistance R.", 200,
  coilDown(100, 40, 5, 24, -1), path([[100, 40], [400, 40], [400, 60]]), path([[100, 160], [400, 160], [400, 140]]),
  path([[400, 60], [387, 67], [413, 79], [387, 91], [413, 103], [387, 115], [413, 127], [400, 140]], { ink: 1 }), words(440, 100, "R", { side: "start" }),
  arrow([200, 40], [280, 40], { step: 2 }), words(250, 20, "I = e / R", { step: 2 }), words(20, 100, "Φ", { side: "start", bold: true, step: 1 }));
const turned = figure("A ring facing the field, and the same ring turned so that the field slides past it.", 200,
  [50, 100, 150].flatMap((y) => arrow([20, y], [220, y])), oval(120, 100, 24, 70, { ink: 1 }), words(120, 188, "Φ = BA"),
  words(280, 100, "turn →", { bold: true, step: 1 }),
  [50, 150].flatMap((y) => arrow([340, y], [540, y], { step: 2 })), path([[370, 100], [510, 100]], { ink: 1, step: 2 }), words(440, 188, "Φ = 0", { step: 2 }));
const inSeries = figure("The coil of resistance R and a resistor of R over 2 are in one loop.", 190,
  coil(120, 50, 5, 30), words(195, 80, "n turns, R"), path([[270, 50], [440, 50], [440, 150], [330, 150]]), resistor(230, 150, 100), words(280, 182, "R/2", { step: 1 }),
  path([[230, 150], [120, 150], [120, 50]]), words(470, 100, "3R/2", { side: "start", step: 2, bold: true }));
const rails = (v: string, b: string, len: string, extra: Shape[] = []) => figure(`A rod slides on two rails joined by a resistor, in a field into the page. ${len}, ${b}, ${v}.`, 230,
  field(110, 60, 6, 3, 56, true), path([[70, 30], [500, 30]]), path([[70, 190], [500, 190]]), path([[70, 30], [70, 80]]), path([[70, 140], [70, 190]]),
  path([[70, 80], [57, 87], [83, 99], [57, 111], [83, 123], [70, 140]], { ink: 1 }), path([[362, 22], [362, 198]], { ink: 0, away: [-80, 0], step: 1 }),
  arrow([377, 144], [480, 144], { step: 2, ink: 1 }), words(425, 118, v, { step: 2, side: "start" }), words(354, 213, len), words(500, 213, b, { side: "end" }), words(38, 110, "R", { side: "end" }), ...extra);
const blv = rails("v", "B into page", "l");
const straight = rails("7 m/s", "0.8 T in", "0.4 m");
const hField = figure("H is turned into B first, then e is B l v.", 150,
  words(90, 60, "H = 1000 A/m", { bold: true }), arrow([190, 60], [260, 60], { step: 1 }), words(225, 35, "× μ₀", { step: 1 }),
  words(360, 60, "B = 4π×10⁻⁴ T", { step: 2, bold: true }), words(280, 120, "then e = B l v", { step: 3 }));
const boat = figure("Seen from above: the boat moves east, the field points north, and the rod stands upright out of the water.", 230,
  poly([[150, 120], [310, 120], [360, 150], [310, 180], [150, 180]], { fill: 0 }), circle(240, 150, 9, { fill: 1 }), words(240, 205, "upright rod, 2 m"),
  arrow([370, 150], [470, 150], { step: 1 }), words(480, 150, "v east", { side: "start", step: 1 }), arrow([100, 180], [100, 60], { step: 2, ink: 1 }), words(100, 40, "B north", { step: 2 }));
const falling = figure("A long level wire falls from a height of 10 m to the ground.", 230,
  path([[30, 210], [530, 210]]), path([[90, 30], [430, 30]], { ink: 0, dashed: true }), path([[90, 150], [430, 150]], { ink: 0, away: [0, -120], step: 1 }),
  words(260, 12, "2500 m, east to west"), arrow([470, 40], [470, 200], { step: 2, ink: 1 }), words(480, 120, "10 m", { side: "start", step: 2 }), words(260, 182, "v = √(2gh)", { step: 3 }));

/* ---------- session 3 ---------- */
const braking = rails("v", "B into page", "L", [...arrow([347, 88], [232, 88], { step: 3, ink: 1 }), words(215, 88, "F", { step: 3, bold: true, side: "end" })]);
const leaving = (side: string) => figure(`A square loop of side ${side} being pulled out of a field that points out of the page.`, 210,
  poly([[40, 20], [300, 20], [300, 190], [40, 190]], { dashed: true }), field(70, 50, 5, 3, 55, false),
  poly([[220, 55], [330, 55], [330, 165], [220, 165]], { ink: 0, away: [-70, 0], step: 1 }), arrow([345, 110], [450, 110], { step: 2, ink: 1 }), words(460, 110, "v", { side: "start", step: 2 }), words(330, 190, side, { step: 1, side: "start" }));
const dropping = figure("A long rectangular loop, its top part in a field into the page, moving down. Its weight acts down and the magnetic force up.", 250,
  poly([[150, 15], [410, 15], [410, 110], [150, 110]], { dashed: true }), field(180, 38, 5, 2, 50, true),
  poly([[210, 65], [350, 65], [350, 185], [210, 185]], { ink: 0, away: [0, -30], step: 1 }), words(200, 165, "l wide", { side: "end" }),
  arrow([280, 185], [280, 240], { step: 2, ink: 1 }), words(294, 220, "mg", { side: "start", step: 2 }), arrow([440, 110], [440, 45], { step: 3, ink: 1 }), words(452, 78, "F", { side: "start", bold: true, step: 3 }));
const rod = (says: string, tip: string) => figure(`A rod turning about one end in a field into the page. ${says}.`, 240,
  field(90, 30, 5, 4, 55, true), path(arc(160, 200, 180, 180, 0, 70), { dashed: true }), path([[160, 200], [340, 200]], { dashed: true }),
  path([[160, 200], [287, 73]], { ink: 0, step: 1 }), circle(160, 200, 8, { fill: 1 }), arrow([343, 150], [322, 105], { step: 2, ink: 1 }), words(355, 128, "ω", { side: "start", step: 2 }), words(380, 200, tip, { side: "start", step: 1 }), words(140, 222, "O"));
const offCentre = figure("A rod AC turning about O. AO is L and OC is 3L.", 190,
  field(150, 30, 6, 2, 60, true), path([[100, 120], [460, 120]], { ink: 0 }), circle(190, 120, 8, { fill: 1 }), words(80, 120, "A", { side: "end" }), words(190, 96, "O"), words(480, 120, "C", { side: "start" }),
  words(110, 148, "L", { step: 1 }), words(360, 148, "3L", { step: 1 }), path(arc(190, 120, 270, 90, -35, -5), { dashed: true, step: 2 }), arrow([454, 139], [459, 127], { step: 2, ink: 1 }), words(480, 170, "ω", { side: "start", step: 2 }));
const rotCoil = graph("Flux through a turning coil and its e.m.f.: when one is greatest, the other is zero.",
  { from: 0, to: 6.4, low: -1.3, high: 1.3, curves: [{ f: Math.cos, says: "Φ" }, { f: Math.sin, says: "e" }] });
const powerCurve = graph("The power e squared over R rises and falls: its average is half of its peak.",
  { from: 0, to: 6.4, low: 0, high: 1.3, curves: [{ f: (t) => (t <= 5.75 ? Math.sin(t) ** 2 : NaN), says: "P" }], level: [0.5], up: [[1, "1"], [0.5, "½"]] });

/* ---------- session 4 ---------- */
const solenoid = (says: string, under: string) => figure(`A solenoid. ${says}.`, 170,
  coil(110, 90, 9, 38), path([[70, 90], [110, 90]], { ink: 0 }), path([[452, 90], [492, 90]], { ink: 0 }),
  arrow([130, 110], [430, 110], { step: 1, ink: 1 }), words(280, 140, under, { step: 1 }), words(280, 30, says, { step: 2, bold: true }));
const lSlope = graph("Flux linkage against current is a straight line through the origin. The steeper line has the larger L.",
  { from: 0, to: 6.5, low: 0, high: 10, curves: [{ f: (i) => (i <= 4.8 ? 2 * i : NaN), says: "big L" }, { f: (i) => (i <= 4.8 ? 0.6 * i : NaN), says: "small L" }], across: [[6.3, "I"]], up: [[9, "Φ"]] });
const turnsBars = columns(["600 turns", [[108, "108 mH"]]], ["500 turns", [[75, "75 mH"]]]);
const doubled = figure("A core with every length doubled: twice as long and four times the area of cross-section.", 200,
  poly([[60, 100], [140, 100], [140, 140], [60, 140]], { fill: 0 }), words(100, 165, "l, A"), words(220, 120, "× 2 →", { bold: true, step: 1 }),
  poly([[320, 60], [480, 60], [480, 140], [320, 140]], { fill: 1, step: 2 }), words(400, 165, "2l, 4A", { step: 2 }));
const twoSol = figure("Two solenoids: the second is three times as long and three times as wide.", 200,
  poly([[70, 85], [150, 85], [150, 115], [70, 115]], { ink: 0 }), words(110, 140, "r, l"), poly([[250, 55], [490, 55], [490, 145], [250, 145]], { ink: 1, step: 1 }), words(370, 170, "3r, 3l", { step: 1 }));
const wire = figure("A thin wire of length lw wound into N turns of radius r, on a solenoid of length l.", 180,
  path([[60, 40], [500, 40]], { ink: 1 }), words(280, 18, "wire: 2πr × N"), arrow([280, 55], [280, 90], { step: 1 }), coil(150, 130, 8, 32, { step: 2 }), words(280, 165, "length l", { step: 2 }));

/* ---------- session 5 ---------- */
const branch = figure("From A to B: a resistor R and then an inductor L, with current i.", 150,
  path([[60, 80], [140, 80]]), resistor(140, 80, 100), path([[240, 80], [300, 80]]), coil(300, 80, 5, 30), path([[450, 80], [500, 80]]),
  words(45, 80, "A", { side: "end" }), words(515, 80, "B", { side: "start" }), words(190, 120, "iR", { step: 1 }), words(375, 120, "L di/dt", { step: 2 }), arrow([80, 40], [160, 40], { step: 1, ink: 1 }), words(170, 40, "i", { side: "start", step: 1 }));
const reverse = graph("The current falls steadily from plus 5 amperes to minus 5 amperes in half a second.",
  { from: 0, to: 0.7, low: -7, high: 7, curves: [{ f: (t) => (t <= 0.5 ? 5 - 20 * t : NaN) }], up: [[5, "5"], [-5, "−5"]], across: [[0.5, "0.5 s"]] });
const current6 = graph("The current i = 2t in amperes: at 3 seconds it is 6 amperes and it rises 2 amperes every second.",
  { from: 0, to: 4, low: 0, high: 9, curves: [{ f: (t) => (t <= 3.6 ? 2 * t : NaN), says: "i" }], dots: [[3, 6, "6 A"]], across: [[3, "3 s"], [4, "t"]] });
const rising = graph("The current rises steadily from 10 A to 25 A in 1 second.",
  { from: 0, to: 1.4, low: 0, high: 30, curves: [{ f: (t) => (t <= 1 ? 10 + 15 * t : NaN) }], level: [17.5], up: [[10, "10"], [25, "25"]], across: [[1, "1 s"]] });
const halfI = columns(["current I", [[4, "U"]]], ["current I/2", [[1, "U/4"]]]);
const uArea = graph("The energy stored is the area under the flux linkage L I against the current.",
  { from: 0, to: 5, low: 0, high: 6, curves: [{ f: (i) => i, says: "LI" }], areas: [{ f: (i) => i, from: 0, to: 4, says: "U" }], across: [[4, "I"]] });
const inSer = figure("Inductors one after another: the same current goes through each, and the inductances add.", 120,
  path([[40, 50], [60, 50]]), coil(60, 50, 4, 30), path([[180, 50], [220, 50]]), coil(220, 50, 4, 30), path([[340, 50], [380, 50]]), coil(380, 50, 4, 30), path([[500, 50], [520, 50]]), words(280, 95, "L = L₁ + L₂ + L₃", { step: 1, bold: true }));
const inPar = (a: string, b: string, c: string) => figure(`Three inductors side by side between the same two points: ${a}, ${b} and ${c}.`, 240,
  path([[120, 40], [120, 200]]), path([[440, 40], [440, 200]]), [40, 120, 200].flatMap((y) => [path([[120, y], [220, y]]), coil(220, y, 4, 30), path([[340, y], [440, y]])]),
  path([[60, 120], [120, 120]]), path([[440, 120], [500, 120]]), words(455, 40, a, { side: "start" }), words(280, 145, b), words(455, 200, c, { side: "start" }));
const twoPar = figure("Two 60 mH inductors in parallel make 30 mH.", 200,
  path([[100, 50], [100, 150]]), path([[400, 50], [400, 150]]), [50, 150].flatMap((y) => [path([[100, y], [190, y]]), coil(190, y, 4, 30), path([[310, y], [400, y]])]),
  path([[50, 100], [100, 100]]), path([[400, 100], [450, 100]]), words(250, 80, "60 mH"), words(250, 180, "60 mH"), words(460, 100, "30 mH", { side: "start", step: 1, bold: true }));
const samePower = figure("Two coils whose currents rise at the same rate and take the same power.", 180,
  path([[60, 70], [100, 70]]), coil(100, 70, 4, 30), path([[220, 70], [260, 70]]), words(160, 110, "L₁, current I₁"),
  path([[300, 70], [340, 70]]), coil(340, 70, 4, 30), path([[460, 70], [500, 70]]), words(400, 110, "L₂, current I₂"),
  words(280, 155, "same dI/dt, same power", { step: 1, bold: true }));

/* ---------- session 6 ---------- */
const pair = figure("Current changing in the first coil makes flux through the second coil.", 220,
  coilDown(140, 50, 5, 24, -1), coilDown(340, 50, 5, 24, 1), [80, 110, 140].flatMap((y) => arrow([150, y], [330, y], { step: 1, dashed: true })),
  words(140, 195, "coil 1: I₁"), words(340, 195, "coil 2: e₂"), words(240, 30, "flux = M I₁", { step: 2, bold: true }));
const ramp6to3 = graph("The current in the first coil falls from 6 A to 3 A.",
  { from: 0, to: 4, low: 0, high: 7, curves: [{ f: (t) => (t <= 3 ? 6 - t : NaN) }], dots: [[0, 6, ""], [3, 3, ""]], up: [[6, "6"], [3, "3"]], across: [[3, "Δt = ?"]] });
const sine = graph("The current 10 sin 100πt: it changes fastest as it crosses zero.",
  { from: 0, to: 0.025, low: -13, high: 13, curves: [{ f: (t) => 10 * Math.sin(100 * Math.PI * t), says: "i" }], tangents: [{ f: (t) => 10 * Math.sin(100 * Math.PI * t), at: 0.01, says: "steepest" }], up: [[10, "10"]], across: [[0.025, "t"]] });
const rings = (small: string, big: string, r2 = 34) => figure(`A small ring ${small} at the centre of a large ring ${big} in the same plane.`, 250,
  circle(240, 125, 110, { ink: 0 }), circle(240, 125, r2, { ink: 1, step: 2 }), field(227, 112, 2, 2, 26, false), path([[240, 125], [318, 47]], { dashed: true, step: 1 }),
  words(362, 50, big, { side: "start", step: 1 }), words(362, 160, small, { side: "start", step: 2 }), path([[240 + r2, 125], [355, 160]], { step: 2 }));
const coupled = columns(["L₁", [[75, "75 mH"]]], ["L₂", [[48, "48 mH"]]], ["√(L₁L₂)", [[60, "60 mH"]]], ["M", [[37.2, "37.2 mH"]]]);
const core = (p: string, s: string, under: string) => figure(`A transformer: two coils on one iron core. Primary ${p}, secondary ${s}.`, 240,
  poly([[150, 30], [410, 30], [410, 190], [150, 190]]), poly([[190, 66], [370, 66], [370, 154], [190, 154]]),
  coilDown(150, 62, 4, 24, -1), coilDown(410, 62, 6, 16, 1), words(115, 110, p, { side: "end" }), words(445, 110, s, { side: "start", step: 1 }), words(280, 222, under, { step: 2 }));
const impedance = figure("Coil S has resistance 4 ohm and reactance 3 ohm: together they make an impedance of 5 ohm.", 220,
  poly([[150, 180], [390, 180], [390, 20]], { ink: 0 }), words(270, 204, "R = 4 Ω", { step: 1 }), words(405, 100, "ωL = 3 Ω", { side: "start", step: 2 }), words(240, 90, "Z = 5 Ω", { side: "end", step: 3, bold: true }));

/** MHT-CET Electromagnetic Induction. From /notes/mht-cet-physics/electromagnetic-induction and the past questions. */
export const CET_PHYSICS_ELECTROMAGNETIC_INDUCTION = chapter(
  { exam: "MHT-CET", subject: "Physics", chapter: "Electromagnetic Induction", slug: "cet-physics-electromagnetic-induction" },
  [
    {
      title: "Flux, Faraday and Lenz",
      goal: "Find the flux, the induced e.m.f. and the way the induced current flows.",
      recall: [
        ask("Face or edge?", "A loop of area 0.5 m² faces a 2 T field. What is the flux? And edge on?", "1 Wb facing the field, 0 edge on.", undefined, after(faceOn)),
        ask("Slope of a curve", "If $y = 5t^2$, what is $\\frac{dy}{dt}$ at $t = 2$?", "$10t = 20$."),
      ],
      basic: [
        ask("Through the floor", "A field has parts along x, y and z. Which part goes through a floor tile lying in the x-y plane?", "Only the z part, straight through it.", undefined, after(floor)),
        idea("Magnetic flux", r`\phi = \vec B\cdot\vec A = BA\cos\theta`, ["θ is between the field and the NORMAL to the area.", "Only the part of B along the normal counts.", "Unit: weber (Wb)."], thetaLoop),
        q("1187cd25-3bc6-403b-aafc-281a3e9d96f0", { trap: "$\\sqrt{29}$ uses the whole field. Two parts of it slide along the square and never cross it." }),
        q("296db28c-6c18-4101-b943-f4fbd3f7fff3", disc, { faster: "$\\frac{7}{22}\\times\\pi = 1$, so the flux is just $r^2\\cos 60^\\circ = 0.04\\times 0.5$." }),
      ],
      build: [
        ask("How fast?", "The flux through one turn goes from 2 Wb to 8 Wb in 3 s, steadily. What e.m.f. is induced?", "2 V: the change, 6 Wb, over 3 s.", undefined, after(rise)),
        idea("Faraday's law", r`e = -N\,\frac{d\phi}{dt}, \qquad e_{av} = \frac{N\,\Delta\phi}{\Delta t}`, ["No change of flux, no e.m.f.", "Flux given as a function of t: differentiate.", "Flux given before and after: take the change."], fluxE),
        q("138112b7-c168-4338-9071-fe656ec1ea35", after(flip), { trap: "0 V looks right because the flux has the same size before and after. Its sign flips, so the change is $2NBA$." }),
        q("d4dd8487-1dc8-41d1-a5e9-295f9ad4f8c3", after(quarter), { trap: "$\\frac{BA}{4}$ is the flux that is left. Faraday needs the flux that changed." }),
        q("903810d8-d87e-4953-82f5-a3ae145180f7", after(slope903), { trap: "Differentiating gives the e.m.f., 200 V. Divide by R for the current." }),
        q("478f897c-91ef-4378-aada-c5cc9bc4c8b5", after(fifth), { faster: "The average over one second equals $10t + 6$ at its middle, $t = 4.5$." }),
      ],
      exam: [
        ask("Push or pull?", "A north pole moves towards a closed ring. Does the ring attract it or push it away?", "It pushes it away.", undefined, after(opposes)),
        idea("Lenz's law", undefined, ["The induced current opposes the CHANGE of flux.", "Flux growing: its own field points the other way.", "Flux falling: its own field points the same way.", "This is conservation of energy."]),
        q("ff56fa95-00c3-4fc1-893f-994095450809", after(ringFall), { faster: "Lenz: anything induced works against the fall, so less than g." }),
        ask("A cut in the ring", "The copper ring now has a cut, so it is not a complete loop. A magnet is dropped through it. What is its acceleration?", "g. An e.m.f. is induced, but no current can flow, so there is no force on the magnet.", undefined, after(cutRing)),
        challenge("ac369739-24df-41a1-9d5e-827f783e33e2", after(overWire), { faster: "Flux out of the page is growing, so the ring's own field is into the page: clockwise." }),
      ],
      close: [
        wrong("Using the whole field", "$B_0(2\\hat i + 3\\hat j + 4\\hat k)$ through an x-y square: flux $= \\sqrt{29}\\,B_0L^2$.", "Only the part along the normal: flux $= 4B_0L^2$."),
        recap("$\\phi = BA\\cos\\theta$, with θ to the normal.", "e.m.f. is the rate of change of $N\\phi$.", "Turned through 180°: change is $2NBA$.", "Lenz: oppose the change, not the field."),
        ...homework("b9fdf1dd-a375-4499-9035-9f991b7c1a25", "31493565-9c5b-4b8e-bcf2-2d61d7e96091", "dd4d0fa5-16f4-4413-9c0a-2e023a27f425", "d6891ef6-9e69-4400-9def-cf176e25d220", "226944c8-3c68-4b25-b738-7321ee2b076e", "dd1fb075-dff6-44c0-8965-1574fb8303af"),
      ],
    },
    {
      title: "Induced charge and motional e.m.f.",
      goal: "Find the current and charge that flow, and the e.m.f. of a moving conductor.",
      recall: [
        ask("Charge and current", "A steady current of 2 A flows for 3 s. What charge passes?", "$q = It = 6$ C."),
        ask("Two resistors in a row", "R and 2R are joined in series. What is the total?", "3R."),
      ],
      basic: [
        ask("Fast or slow?", "The same flux change is done fast, then slowly. Which sends more charge round the circuit?", "Both the same: a fast change is a bigger current for a shorter time.", undefined, after(chargeSame)),
        idea("Induced current and charge", r`I = \frac{e}{R}, \qquad q = \frac{N\,\Delta\phi}{R}`, ["$R$ is the total resistance of the loop.", "Time cancels in q: speed does not matter.", "To get the flux change back: $N\\Delta\\phi = qR$."], circuitQ),
        q("8fdb1277-4f6d-4b7d-ae36-05e001724963", { faster: "$q = It = \\frac{\\Delta\\phi}{R\\,\\Delta t}\\times\\Delta t$: the time cancels." }),
        q("45d1f698-0949-417d-8155-53ce90752bc7", after(turned), { trap: "$4\\pi$ takes the turn as 180°. Here it is 90°: the flux only falls from $BA$ to 0." }),
        q("8ecab405-368d-48f0-87c9-ad2fa412dffd", after(flip), { trap: "A turn of 180° takes the flux from $+BA$ to $-BA$. The change is $2BA$, not $BA$ and not 0." }),
      ],
      build: [
        ask("Which R?", "A coil of resistance R is joined to a resistor R/2. Which resistance decides the current?", "The total, $\\frac{3R}{2}$.", undefined, after(inSeries)),
        q("5ca29d28-ecf2-431e-8b50-196dfdc5bcec", { faster: "Write $\\frac{n\\Delta\\phi}{t}$ and divide by $R + \\frac{R}{2} = 1.5R$." }),
        q("ba4634b1-ee56-4fc1-b421-613a71cfbe4b", { trap: "$2\\times 10^{-3}$ is $I\\times t$, which is the charge. The flux change is that times R." }),
        idea("Motional e.m.f.", r`e = Blv`, ["B, l and v must be at right angles to each other.", "Think of it as area swept each second, times B.", "A rod moving along the field cuts nothing.", "Field given as H: first $B = \\mu_0 H$."], blv),
      ],
      exam: [
        q("1cb3c31b-7ec8-493a-bb19-275c068713a4", straight, { trap: "2.80 is $l\\times v$ with B left out." }),
        q("e52ca2b4-8313-4ff6-9456-1810da3c03b9", after(hField), { trap: "1000 A/m is H, not B. Multiply by $\\mu_0$ first." }),
        q("f2753d35-f5fa-49cc-9382-905cb67f98b3", boat, { faster: "$3.6\\times 2\\times 2 = 14.4$, so $14.4\\times10^{-5}$ V, which is 0.144 mV." }),
        challenge("dddc6e66-bb1d-468d-9ed1-0ba950472f08", after(falling), { faster: "$v = 10\\sqrt2$ and $R = 25\\sqrt2$: the roots cancel. $I = \\frac{2\\times10^{-5}\\times 2500\\times 10}{25}$." }),
      ],
      close: [
        wrong("Faster change, more charge", "Move the magnet quicker, so more charge flows.", "A bigger e.m.f. for a shorter time: $q = \\frac{N\\Delta\\phi}{R}$ stays the same."),
        recap("$q = \\frac{N\\Delta\\phi}{R}$: no time in it.", "R means the whole loop.", "$e = Blv$, all three at right angles.", "Turned 180°: twice the flux changes."),
        ...homework("a9bbc574-457a-4f66-9085-805490e28b0c", "0f94a154-4b06-4d6d-bc99-f9ed37574d4e", "ad092143-cc4b-40dc-b7ff-924ef55c3dea", "076bf86c-da53-4bdb-9a84-d802676b944a", "94e4bb5a-04c6-444a-9356-1d6889dca913", "c07b1248-98ef-4dcb-ac14-d0c73568c2d0"),
      ],
    },
    {
      title: "Braking force and rotating conductors",
      goal: "Use the force on a moving conductor, and the e.m.f. of turning rods and coils.",
      recall: [
        ask("Force on a wire", "A wire of length L carries current I across a field B. What force acts on it?", "$F = BIL$."),
        ask("Power in a resistor", "An e.m.f. e drives a resistance R. What power is used?", "$\\frac{e^2}{R}$."),
      ],
      basic: [
        ask("Why does it push back?", "You pull a rod along rails. A current starts. Which way does the field push the rod?", "Backwards, against your pull.", undefined, after(braking)),
        idea("Braking force and power", r`F = \frac{B^2l^2v}{R}, \qquad P = Fv = \frac{B^2l^2v^2}{R}`, ["$e = Blv$, then $I = \\frac{e}{R}$, then $F = BIl$.", "Your work becomes heat in R.", "Falling: speed rises until $F = mg$."]),
        q("f0ddf120-efa9-4fd1-9ef5-377b9b38fdba", { trap: "$\\frac{BVL}{R}$ is the current. The force is $BI L$." }),
        q("256c05f0-780b-4820-b209-e8c614048e44", rails("V", "B into page", "L"), { trap: "$\\frac{B^2L^2V^2}{R^2}$ is $I^2$. Heat each second is $I^2R$." }),
        q("1d1e23c0-496d-49ea-8f03-61490f4cb76c", leaving("5 cm"), { faster: "$e = \\frac{BA}{t} = 0.1$ V, then $W = \\frac{e^2}{R}\\,t = 10^{-3}$ J." }),
        q("0ae2163c-19df-4a34-aae6-c677d9688907", dropping, { faster: "No acceleration means $mg = \\frac{B^2l^2v}{R}$." }),
      ],
      build: [
        ask("Which speed?", "A rod of length l turns about one end. The tip has speed ωl. What is the average speed along it?", "$\\frac{\\omega l}{2}$, so $e = Bl\\times\\frac{\\omega l}{2}$.", undefined, after(rod("length l", "l"))),
        idea("A turning rod or disc", r`e = \tfrac12 B\omega l^2, \qquad \omega = 2\pi n`, ["n is turns per second.", "A disc or wheel, centre to rim: $\\tfrac12 B\\omega R^2$.", "Spokes are in parallel: their number does not matter."]),
        q("ff683056-1096-4191-934a-d29e1bcf2dd1", rod("length 1 m, 5 rad/s", "1 m"), { trap: "$Blv$ with the tip speed gives twice the answer. The centre end hardly moves." }),
        q("15a3301b-8fcb-4336-80b5-5239ae00dd65", { faster: "$\\frac{e}{Bl^2}$ is per second. Only the option $\\frac{e}{\\pi Bl^2}$ has that form." }),
      ],
      exam: [
        idea("A turning coil", r`e = NBA\omega\sin\omega t, \qquad P_{av} = \frac{(NBA\omega)^2}{2R}`, ["Flux is greatest when the coil faces the field; e is then 0.", "Flux and e.m.f. differ in phase by $\\frac{\\pi}{2}$."], rotCoil),
        q("d2394660-afc7-49bb-9dc7-3a313f4a6578", { faster: "Flux is a cosine and its slope is a sine: a quarter cycle apart." }),
        q("73a9eb36-afb9-4b32-b20f-c11f3cade9b1", after(powerCurve), { trap: "$\\frac{(NBA\\omega)^2}{R}$ is the peak power. The average over a cycle is half." }),
        challenge("a73ce9d2-d0b3-4fb9-a40c-974bc6dbcc1e", offCentre, { faster: "Both arms start at O: $V_A - V_C = \\tfrac12 B\\omega(9L^2 - L^2)$." }),
      ],
      close: [
        wrong("Tip speed for the whole rod", "$e = Bl(\\omega l) = B\\omega l^2$", "Average speed is half: $e = \\tfrac12 B\\omega l^2$."),
        recap("Force $\\frac{B^2l^2v}{R}$, heat $\\frac{B^2l^2v^2}{R}$ a second.", "Terminal speed $\\frac{mgR}{B^2l^2}$.", "Turning rod $\\tfrac12 B\\omega l^2$.", "Turning coil: peak $NBA\\omega$."),
        ...homework("1584f4cf-ca1e-4b3a-b353-7c2656c6df4c", "7596524e-380f-4e82-b189-000629281f12", "07b7fce4-b8d5-46f5-8955-8bc0503db78b", "881290fa-ba4a-4170-a1b0-fceff6d3a766", "cff1e70e-2a7c-46bc-8c76-e7c24f84be49", "bfca83f9-7000-427e-a445-d553a0726082"),
      ],
    },
    {
      title: "Self-inductance",
      goal: "Find L from flux and current, and see how it changes with turns, size and core.",
      recall: [
        ask("All the turns", "Each of 100 turns links 0.01 Wb. What is the total flux linkage?", "$N\\phi = 1$ Wb."),
        ask("Field inside", "What is B inside a long solenoid with n turns per metre carrying I?", "$B = \\mu_0 nI$."),
      ],
      basic: [
        ask("Twice the current", "A coil's current is doubled. What happens to its flux linkage, and to flux linkage ÷ current?", "Linkage doubles. The ratio stays: it belongs to the coil.", undefined, after(lSlope)),
        idea("Self-inductance", r`N\phi = LI \;\Rightarrow\; L = \frac{N\phi}{I}`, ["L is the flux linkage for each ampere.", "Unit: henry, which is V s per A.", "On a graph of flux against I, L is the slope."]),
        q("a38c8496-3b70-4643-89c0-782670fdb879", solenoid("1500 turns, 35 A", "2.8×10⁻² Wb per turn"), { trap: "Leave out N and you get $8\\times10^{-4}$ H. Every turn links the flux." }),
        q("b69c1cad-4f41-4234-a37e-1ab7cbb36b88", after(columns(["coil A", [[144, "0.144 H"]]], ["coil B", [[360, "0.36 H"]]])), { faster: "Same current, so compare $N\\phi$ only: $\\frac{180\\times 0.8}{360\\times 1}$." }),
        q("839a2ccc-2908-45df-9891-88dbbec3cd7d", { faster: "Steepest line, largest L. No numbers needed." }),
      ],
      build: [
        ask("Why N squared?", "Double the turns on the same length. What happens to B, and to the turns that catch it?", "Both double, so the linkage is 4 times.", undefined, after(solenoid("2N turns: L × 4", "same length"))),
        idea("L of a solenoid", r`L = \frac{\mu_0\mu_r N^2 A}{l} = \mu_0\mu_r n^2 Al`, ["It depends on turns, size and core.", "It does not depend on the current.", "Use $N^2$ if N changes, $n^2Al$ if n is fixed."], solenoid("N turns, area A", "length l")),
        q("6986a5a4-f39d-4eb9-9fd1-6d4b0b55d7a8", solenoid("1000 turns, A = 10⁻³ m²", "10π cm"), { faster: "Length $10\\pi$ cm is $0.1\\pi$ m, so π cancels with $\\mu_0 = 4\\pi\\times10^{-7}$." }),
        q("ef82b857-5123-4301-8225-50233894a32f", after(turnsBars), { trap: "90 mH takes L in step with N. It goes as $N^2$." }),
        q("3b807a43-f6dd-4213-8dab-e61ab27029fe", solenoid("core μr = 1000", "turns cut to N/10"), { trap: "10 H divides by 10 only once. Turns are squared: divide by 100." }),
      ],
      exam: [
        idea("Read what is fixed", undefined, ["N fixed: $L \\propto \\frac{r^2}{l}$.", "n fixed (turns per metre): $L \\propto r^2 l$.", "All lengths × k with n fixed: L × $k^3$."], doubled),
        q("4ad6e256-4e18-4180-9168-f251fe8c5f8f", { trap: "4 counts only the area. With n fixed, the longer core also holds more turns." }),
        q("08ceb2ca-b1f4-4086-a18e-e6dab6b19082", twoSol, { trap: "1 : 9 looks only at the area. The length is also 3 times." }),
        challenge("cdcbab17-b427-404f-a32a-10b852112216", after(wire), { faster: "Only $\\sqrt{\\frac{4\\pi lL}{\\mu_0}}$ has the unit of length: $\\frac{L}{\\mu_0}$ is in metres." }),
      ],
      close: [
        wrong("L in step with N", "$108\\times\\frac{500}{600} = 90$ mH", "$108\\times\\left(\\frac{500}{600}\\right)^2 = 75$ mH"),
        recap("$L = \\frac{N\\phi}{I}$, the slope of the flux graph.", "Solenoid: $\\frac{\\mu_0\\mu_r N^2A}{l}$.", "Turns are squared.", "Ask what is held fixed: N or n."),
        ...homework("8ec9aafa-53ab-41b3-960b-2973677c0976", "9103d1eb-e4b3-4594-93c8-43cf1dae1a4c", "75346eb1-6271-46a3-b84b-c1c297c21a3a", "1f94f0e3-7cd3-4dd9-b4b8-2cd0db3e72d7", "94613423-4647-46c8-b61d-d2ed4eda2716", "765c129f-8cf9-47d0-a6c0-67b78eb2bc64"),
      ],
    },
    {
      title: "The inductor in a circuit",
      goal: "Find the voltage across an inductor, the energy it stores, and join inductors.",
      recall: [
        ask("Steady current", "A steady current flows through a pure inductor. What is the voltage across it?", "Zero: the flux is not changing."),
        ask("Two equal resistors", "Two 60 Ω resistors are in parallel. What is the total?", "30 Ω."),
      ],
      basic: [
        ask("Reversed", "A current goes from 5 A one way to 5 A the other way. What is the change?", "10 A, not 0.", undefined, after(reverse)),
        idea("The induced e.m.f.", r`e = -L\,\frac{dI}{dt}, \qquad V_{AB} = iR + L\,\frac{di}{dt}`, ["It opposes the change of current.", "Along the current: a resistor drops $iR$.", "An inductor drops $L\\,\\frac{di}{dt}$; a falling current makes it negative."], branch),
        q("fa368bec-dc1a-4ae2-9cdc-3aee11cce558", { trap: "Reversing the current is a change of $5 - (-5) = 10$ A." }),
        q("6ca8afbd-8a2a-4067-bc0b-8620ab4582e1", { faster: "Add the two readings: the L terms cancel, so $18 = 6R$." }),
        q("05402378-4513-490b-b49a-85d653bf2df6", after(current6), { trap: "q is the charge, not the current. Differentiate once for i, twice for $\\frac{di}{dt}$." }),
      ],
      build: [
        ask("Half the current", "An inductor's current is halved. What happens to $\\tfrac12 LI^2$?", "It becomes one quarter.", undefined, after(halfI)),
        idea("Energy in an inductor", r`U = \tfrac12 LI^2 = \tfrac12 N\phi I`, ["The energy is kept in the magnetic field.", "It goes as the square of the current.", "For a change: $\\tfrac12 L(I_2^2 - I_1^2)$."], uArea),
        q("0e388378-ad2c-4410-9e95-70179d86ad1f", { trap: "Half is for the flux. Energy goes as $I^2$." }),
        q("ac906157-9f03-415a-9439-0fc0a8aea63a", { faster: "Skip L: $U = \\tfrac12\\times 400\\times 3\\times10^{-3}\\times 4$." }),
        q("f3ec9a51-251b-4779-9b65-686bc81edfdb", rising, { faster: "e.m.f. × average current × time: $25\\times 17.5\\times 1$." }),
      ],
      exam: [
        idea("Joining inductors", r`L_s = L_1 + L_2 + \dots \qquad \frac{1}{L_p} = \frac{1}{L_1} + \frac{1}{L_2} + \dots`, ["They join like resistors (far apart, no shared flux).", "Same e.m.f. across parallel ones: $L_1I_1 = L_2I_2$."], inSer),
        q("f6ef4ccf-edac-4107-9f4f-7523b4f4f48b", after(inPar("2 H", "4 H", "6 H")), { trap: "$\\frac{11}{12}$ is $\\frac1L$. Turn it over." }),
        q("84957879-90ab-407f-9ee6-da9cbe48d9df", after(twoPar), { faster: "Two equal ones in parallel: half of one, 30 mH. Then $\\tfrac12\\times 0.03\\times 4.84$." }),
        challenge("bf7dc90d-d73c-4247-827e-e05e61fa8d28", samePower, { faster: "Same power and same rate: $L_1I_1 = L_2I_2$, so $\\frac{U_1}{U_2} = \\frac{I_1}{I_2} = \\frac{L_2}{L_1}$." }),
      ],
      close: [
        wrong("Halving the energy", "Half the current stores half the energy.", "Energy goes as $I^2$: one quarter."),
        recap("$e = -L\\,\\frac{dI}{dt}$: only a change counts.", "Reversed current: add the two sizes.", "$U = \\tfrac12 LI^2$.", "Series adds; parallel adds the reciprocals."),
        ...homework("b8a9f09a-671f-423e-964a-81ed8d60ac45", "f7055b18-ed03-47bf-b55b-eb16f654f442", "734865b9-272f-413e-9d31-dc2459a8ee2e", "22efddba-ed4a-4ee6-aae2-f77999f8fc8f", "573bb117-92b3-421a-9a37-020773b3f1b2", "d602d76d-b516-4122-9b92-9defb0d0e538"),
      ],
    },
    {
      title: "Mutual inductance and transformers",
      goal: "Work with two coils: mutual inductance, coupling and the transformer.",
      recall: [
        ask("Field at the centre", "What is B at the centre of a ring of radius R carrying I?", "$B = \\frac{\\mu_0 I}{2R}$."),
        ask("Steepest sine", "If $i = I_0\\sin\\omega t$, what is the largest value of $\\frac{di}{dt}$?", "$I_0\\omega$."),
      ],
      basic: [
        ask("Steady current next door", "The current in coil 1 is large but steady. What e.m.f. does it make in coil 2?", "None: the flux through coil 2 is not changing.", undefined, after(pair)),
        idea("Mutual inductance", r`N_2\phi_2 = MI_1, \qquad e_2 = M\,\frac{dI_1}{dt}`, ["A changing current in one coil makes an e.m.f. in the other.", "M is the same whichever coil carries the current.", "Sine current: peak $e = MI_0\\omega$."]),
        q("791e5faa-2ffb-44ee-b1a6-b1dc37255574", ramp6to3, { trap: "$6\\times10^{-3}$ uses 6 A. The change is 3 A." }),
        q("3e42bd7f-47b7-41bf-a321-307ee9b455c1", { faster: "$M = \\frac{15\\text{ mV}}{10\\text{ A/s}} = 1.5$ mH. Then flux $= 1.5\\times 1.8$ mWb." }),
        q("fd80318f-83e8-4061-993d-1893f0f14047", sine, { faster: "$M = \\frac{e_0}{I_0\\omega} = \\frac{5\\pi}{10\\times 100\\pi}$." }),
      ],
      build: [
        ask("Which ring's field?", "A tiny ring sits at the centre of a big ring carrying I. What is the flux through the tiny one?", "Big ring's field × small ring's area.", undefined, after(rings("radius r₂", "radius r₁"))),
        idea("Two rings, and coupling", r`M = \frac{\mu_0\pi r_2^2}{2r_1}, \qquad K = \frac{M}{\sqrt{L_1L_2}}`, ["$r_1$ is the big ring, $r_2$ the small one.", "Small radius squared on top, big radius below.", "K lies from 0 to 1; all flux shared: $K = 1$."]),
        q("60b8ce11-3604-4541-994d-fb8c2abf79a5", { trap: "$\\frac{R^2}{r}$ swaps them. The area is the small ring's; the field is the big ring's." }),
        q("7c61f099-20f4-4f41-9992-69ce11424c78", rings("r", "2r", 55), { trap: "$\\frac{\\mu_0\\pi r}{2}$ puts r under the field. The big ring's radius is 2r." }),
        q("4abaa332-063c-47e2-a1a2-13a820518106", after(coupled), { faster: "$75\\times 48 = 3600$, so $\\sqrt{L_1L_2} = 60$ mH." }),
      ],
      exam: [
        idea("Transformer", r`\frac{V_s}{V_p} = \frac{N_s}{N_p}, \qquad V_sI_s = \eta\,V_pI_p`, ["It works only with a changing current.", "Step up the voltage, and the current steps down.", "Lossless: $\\eta = 1$.", "Laminated core: smaller eddy currents."], core("Np, Vp", "Ns, Vs", "one iron core")),
        q("0347c39d-b759-4ff5-b9e6-8774e29e8b1f", core("120 turns", "560 V", "input 1 kW, 5 A"), { faster: "$V_p = 200$ V, so 0.6 turn per volt. $0.6\\times 560 = 336$." }),
        q("74fa5331-46a7-4ff8-b908-2cb4dfbdeb60", core("230 V", "2300 V", "4 A in, 40 % lost"), { trap: "0.4 A forgets the loss. Only 60 % of 920 W reaches the secondary." }),
        challenge("67a13213-a97d-4053-8868-20b9c61faa23", after(impedance), { trap: "1.5 A divides 6 V by 4 Ω only. Coil S also has reactance." }),
      ],
      close: [
        wrong("Big radius on top", "$M \\propto \\frac{r_1^2}{r_2}$", "$M \\propto \\frac{r_2^2}{r_1}$: small squared over big."),
        recap("$e_2 = M\\,\\frac{dI_1}{dt}$; sine: $MI_0\\omega$.", "Rings: $\\frac{\\mu_0\\pi r_2^2}{2r_1}$.", "$K = \\frac{M}{\\sqrt{L_1L_2}}$.", "Transformer: volts go with turns, power is kept."),
        ...homework("61c9ed23-d113-4be4-8bab-17d7a583f29b", "6adbf627-540b-4d17-b5b6-62660afe9142", "818f2845-6b41-4c0d-8414-05a7e8eff179", "acc34064-1721-4bf8-8da9-422c4ab025ac", "b69935ab-044c-4573-88d4-9875e000636d", "68a63c0d-acd1-4538-86be-6c066a909db3"),
      ],
    },
  ]
);
