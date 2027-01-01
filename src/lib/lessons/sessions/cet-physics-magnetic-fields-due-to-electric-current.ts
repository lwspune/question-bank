import { bars, withAnswer as after } from "../pictures";
import { circle, figure, line, poly, words } from "../figures";
import type { Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type P = [number, number];
type L = { ink?: number; step?: number; dashed?: boolean };

/** An arrow from a to b. */
function arrow(a: P, b: P, look: L = {}): Shape[] {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const [ux, uy] = [(b[0] - a[0]) / d, (b[1] - a[1]) / d];
  const back = (s: number): P => [b[0] - 15 * ux - s * 8 * uy, b[1] - 15 * uy + s * 8 * ux];
  return [line(a, b, look), poly([b, back(1), back(-1)], { fill: look.ink ?? 0, step: look.step })];
}
/** Points on a circle; angles in degrees, anticlockwise from the right. */
const on = (x: number, y: number, radius: number, deg: number): P => [x + radius * Math.cos((deg * Math.PI) / 180), y - radius * Math.sin((deg * Math.PI) / 180)];
const arcOf = (x: number, y: number, radius: number, from: number, to: number, look: L = {}): Shape => ({
  type: "line",
  at: Array.from({ length: 49 }, (_, i) => on(x, y, radius, from + ((to - from) * i) / 48)),
  ...look,
});
/** An arc with its head at the far end. */
function turn(x: number, y: number, radius: number, from: number, to: number, look: L = {}): Shape[] {
  const way = to > from ? 1 : -1;
  const end = on(x, y, radius, to);
  const near = on(x, y, radius, to - way * (900 / radius));
  return [arcOf(x, y, radius, from, to, look), ...arrow(near, end, look)];
}
/** A wire seen end on: a dot comes out of the board, a cross goes in. */
function end(x: number, y: number, out: boolean, step?: number): Shape[] {
  const mark = out ? [circle(x, y, 5, { fill: 0, step })] : [line([x - 9, y - 9], [x + 9, y + 9], { step }), line([x - 9, y + 9], [x + 9, y - 9], { step })];
  return [circle(x, y, 16, { step }), ...mark];
}
const dot = (x: number, y: number, step?: number): Shape => circle(x, y, 6, { fill: 0, step });
/** Field coming out of the board: dots in rows. */
const field = (left: number, top: number, across: number, down: number, gap: number): Shape[] =>
  Array.from({ length: across * down }, (_, i) => circle(left + (i % across) * gap, top + Math.floor(i / across) * gap, 3, { fill: 1 }));

/** A long wire end on, with its round field lines. */
const rings = (alt: string) =>
  figure(alt, 250, ...end(280, 125, true), turn(280, 125, 55, 20, 340, { ink: 0, step: 1 }), turn(280, 125, 105, 20, 340, { ink: 0, step: 2 }), words(280, 156, "I out", { step: 1 }));

/** Two points beside an upward current: the field there goes into the board. */
const beside = (alt: string, first: [number, string, string], second: [number, string, string]) =>
  figure(
    alt,
    220,
    line([70, 10], [70, 210], { ink: 1 }),
    arrow([70, 130], [70, 40], { ink: 1 }),
    words(84, 20, "I", { side: "start" }),
    [first, second].flatMap(([d, says, value], i) => {
      const y = i ? 170 : 80;
      return [line([70, y], [54 + d, y], { dashed: true }), words(70 + d / 2, y - 20, says, { step: i }), ...end(70 + d, y, false, i + 1), words(96 + d, y, value, { side: "start", step: i + 1 })];
    }),
  );

/** Two wires end on and the point midway, with the two fields there. */
function midway(alt: string, left: string, right: string, opposite: boolean, gap: string, sizes = [80, 65]) {
  return figure(
    alt,
    240,
    ...end(120, 120, true),
    ...end(440, 120, !opposite),
    words(120, 158, left),
    words(440, 158, right),
    dot(280, 120),
    ...arrow([280, 120], [280, 120 - sizes[0]], { ink: 0, step: 1 }),
    ...(opposite ? arrow([296, 120], [296, 120 - sizes[1]], { ink: 1, step: 2 }) : arrow([280, 120], [280, 200], { ink: 1, step: 2 })),
    line([120, 212], [440, 212], { dashed: true }),
    words(280, 228, gap),
  );
}

/** A point P whose lines to two wires meet at a right angle. */
const square = (alt: string, a: string, b: string, gap: string, each: string) =>
  figure(
    alt,
    250,
    line([150, 200], [410, 200], { dashed: true }),
    line([150, 200], [280, 70]),
    line([410, 200], [280, 70]),
    poly([[268, 82], [280, 94], [292, 82], [280, 70]]),
    ...end(150, 200, true),
    ...end(410, 200, false),
    dot(280, 70),
    words(280, 40, "P"),
    words(120, 200, a, { side: "end" }),
    words(440, 200, b, { side: "start" }),
    words(280, 230, gap),
    words(195, 120, each, { side: "end" }),
  );

/** An arc of a circle round its centre O. */
const arcWire = (alt: string, from: number, to: number, says: string) =>
  figure(
    alt,
    250,
    arcOf(280, 135, 100, 0, 360, { dashed: true }),
    turn(280, 135, 100, from, to, { ink: 0, step: 1 }),
    dot(280, 135),
    line([280, 135], on(280, 135, 100, from), { dashed: true }),
    line([280, 135], on(280, 135, 100, to), { dashed: true }),
    words(280, to - from > 180 ? 90 : 170, says, { step: 1 }),
  );

/** A coil seen edge on: radius R, a point at distance x on the axis, and the slant. To scale. */
function axis(alt: string, times: number, xSays: string, slant: string, radius = "R") {
  const R = 90;
  const x = R * times;
  const left = (560 - x) / 2;
  return figure(
    alt,
    250,
    { type: "line", at: Array.from({ length: 41 }, (_, i): P => [left + 18 * Math.cos((i * Math.PI) / 20), 120 - R * Math.sin((i * Math.PI) / 20)]), ink: 0 },
    line([left - 40, 120], [left + x + 40, 120]),
    line([left, 120], [left, 30], { dashed: true }),
    dot(left, 120),
    dot(left + x, 120),
    line([left, 30], [left + x, 120], { ink: 1, step: 1 }),
    words(left - 30, 70, radius, { side: "end" }),
    words(left + Math.max(x / 2, 64), 148, xSays),
    words(left + x / 2 + 16, 52, slant, { side: "start", step: 1 }),
  );
}

/** A charge going round: it makes a ring of current. */
const goingRound = (alt: string, charge: string, rate: string, radius = "r") =>
  figure(
    alt,
    250,
    turn(280, 125, 100, 90, 420, { ink: 0, step: 1 }),
    circle(280, 25, 12, { fill: 1 }),
    words(310, 16, charge, { side: "start" }),
    dot(280, 125),
    line([280, 125], on(280, 125, 100, 0), { dashed: true }),
    words(330, 145, radius),
    words(280, 185, rate, { step: 1 }),
  );

/** A solenoid: turns side by side and the field along the middle. */
const solenoid = (alt: string, says: string) =>
  figure(
    alt,
    220,
    Array.from({ length: 11 }, (_, i) => arcOf(130 + i * 30, 100, 55, 0, 360)),
    arrow([70, 100], [500, 100], { ink: 0, step: 1 }),
    words(520, 100, "B", { side: "start", step: 1 }),
    words(280, 190, says),
  );

/** Charges on circles in a field that comes out of the board. */
function paths(alt: string, first: [number, string], second: [number, string], end = -60) {
  return figure(
    alt,
    260,
    field(40, 25, 13, 5, 42),
    turn(150, 120, first[0], 270, end, { ink: 0, step: 1 }),
    turn(400, 120, second[0], 270, end, { ink: 1, step: 2 }),
    words(150, 246, first[1], { step: 1 }),
    words(400, 246, second[1], { step: 2 }),
  );
}

/** Two parallel wires, currents up or down, and the force on each. */
function pair(alt: string, first: [boolean, string], second: [boolean, string], gap: string, forces = true) {
  const same = first[0] === second[0];
  const wire = (x: number, up: boolean, says: string) => [line([x, 20], [x, 190], { ink: 1 }), ...arrow([x, up ? 130 : 80], [x, up ? 60 : 150], { ink: 1 }), words(x, 212, says)];
  return figure(
    alt,
    262,
    wire(160, ...first),
    wire(400, ...second),
    ...(forces ? [...arrow([170, 105], same ? [240, 105] : [90, 105], { ink: 0, step: 1 }), ...arrow([390, 105], same ? [320, 105] : [470, 105], { ink: 0, step: 1 })] : []),
    line([160, 236], [400, 236], { dashed: true }),
    words(420, 240, gap, { side: "start" }),
  );
}

/** A loop lying flat, seen at a slant. */
const flat = (x: number, y: number, rx: number, ry: number): Shape => ({
  type: "line",
  at: Array.from({ length: 49 }, (_, i): P => [x + rx * Math.cos((i * Math.PI) / 24), y + ry * Math.sin((i * Math.PI) / 24)]),
  ink: 0,
});
/** Loops made from one length of wire, side by side. */
const ring_ = (x: number, y: number, radius: number, step?: number): Shape => arcOf(x, y, radius, 0, 360, { ink: 0, step });
const rewound = (alt: string, n: number, big: string, small: string) =>
  figure(
    alt,
    250,
    ring_(150, 115, 90),
    Array.from({ length: n }, (_, i) => ring_(400 + i * 6, 115 - i * 5, 90 / n, 1)),
    ...arrow([260, 115], [320, 115], { step: 1 }),
    words(150, 232, big),
    words(410, 232, small, { step: 1 }),
  );

/** The current splitting between a galvanometer and its shunt. */
const split = (alt: string, top: string, bottom: string) =>
  figure(
    alt,
    240,
    line([40, 120], [140, 120]),
    line([140, 60], [140, 180]),
    line([420, 60], [420, 180]),
    line([420, 120], [520, 120]),
    line([140, 60], [245, 60]),
    line([315, 60], [420, 60]),
    circle(280, 60, 35),
    words(280, 60, "G"),
    line([140, 180], [220, 180]),
    poly([[220, 165], [340, 165], [340, 195], [220, 195]]),
    line([340, 180], [420, 180]),
    ...arrow([150, 60], [230, 60], { ink: 0, step: 1 }),
    ...arrow([150, 180], [210, 180], { ink: 1, step: 1 }),
    words(440, 40, top, { side: "start", step: 1 }),
    words(280, 224, bottom, { step: 1 }),
  );

/** MHT-CET Physics, Magnetic Fields Due to Electric Current. From /notes and the past questions. */
export const CET_PHYSICS_MAGNETIC_FIELDS = chapter(
  { exam: "MHT-CET", subject: "Physics", chapter: "Magnetic Fields Due to Electric Current", slug: "cet-physics-magnetic-fields-due-to-electric-current" },
  [
    {
      title: "Straight wires",
      goal: "Find the field of one or two long wires, and use Ampere's law.",
      recall: [
        ask("Right hand", "Your right thumb points along the current. What do the curled fingers show?", "The direction of the field. It goes in circles round the wire.", undefined, after(rings("a wire end on with circular field lines"))),
        ask("Two fields at right angles", "Fields of 3 T and 4 T meet at 90°. What is the total?", r`$\sqrt{3^2 + 4^2} = 5$ T.`, undefined, after(figure("3 across and 4 up give 5", 240, ...arrow([190, 200], [340, 200], { ink: 0 }), ...arrow([340, 200], [340, 20], { ink: 1 }), ...arrow([190, 200], [340, 20], { step: 1 }), words(265, 226, "3"), words(362, 110, "4", { side: "start" }), words(240, 96, "5", { step: 1 })))),
      ],
      basic: [
        ask("Twice as far", "The field 2 cm from a long wire is 6 μT. What is it 4 cm away?", "3 μT. Twice the distance, half the field.", undefined, after(beside("at twice the distance the field is half", [150, "2 cm", "6 μT"], [300, "4 cm", "3 μT"]))),
        idea("Long straight wire", r`B = \frac{\mu_0 I}{2\pi d} = \frac{2\times10^{-7}\, I}{d}`, [r`$B \propto I$ and $B \propto \frac1d$.`, "d is the perpendicular distance, in metres.", "Field lines are circles: right hand thumb rule."], rings("the field of a long wire: circles round it")),
        q("4b1283e9-c3bc-4105-8543-ab00190fea59", after(beside("B at r and half of B at 2r", [150, "r", "B"], [300, "2r", "B/2"]))),
        q("a906271f-5b87-4c9d-8104-6eafdde9844a", { faster: "B × distance stays the same. One third of the distance: three times the field." }, after(beside("at one third of the distance the field is 3B", [300, "x", "B"], [100, "x/3", "3B"]))),
        q("04b0911a-ea8a-418e-8e8f-676506bc1153", { trap: "0.08 is the distance in metres. The question asks in mm.", faster: "d = 2×10⁻⁷ × I / B gives metres. Times 1000 for mm." }, figure("a 12 A wire and a point P at distance R", 220, line([120, 20], [120, 200], { ink: 1 }), ...arrow([120, 140], [120, 60], { ink: 1 }), words(104, 40, "12 A", { side: "end" }), line([120, 120], [420, 120], { dashed: true }), dot(420, 120), words(270, 100, "R = ?"), words(420, 150, "P"), words(420, 86, "3×10⁻⁵ T"))),
      ],
      build: [
        ask("In the middle", "Two equal currents flow the same way. What is the field midway?", "Zero. The two fields are equal and opposite.", undefined, after(midway("two equal currents, same way: the fields cancel midway", "I", "I", false, "d"))),
        idea("Midway between two wires", r`B = \frac{\mu_0 (I_1 - I_2)}{\pi d} \quad\text{or}\quad \frac{\mu_0 (I_1 + I_2)}{\pi d}`, ["Same direction: the fields oppose. Take the difference.", "Opposite directions: the fields help. Take the sum.", "d is the full gap. Each wire is d/2 away."], midway("opposite currents: both fields point up midway", "I₁", "I₂", true, "d")),
        q("3c711974-8aa1-4916-9f96-c0e514980ec6", { faster: "Same current, same distance, same direction: the two fields cancel." }, after(midway("5 mA in each, 20 cm apart, same way", "5 mA", "5 mA", false, "20 cm"))),
        q("4e4a9603-2cf1-4b41-af9c-2402f7049a77", { trap: "μ₀/2π comes from taking the difference. Opposite currents add at the middle." }, after(midway("3 A and 4.5 A opposite, 3 m apart", "3 A", "4.5 A", true, "3 m", [55, 82]))),
        q("a081abfb-45fd-472f-8538-7b92a01da725", { trap: "1 : 4 is difference : sum. The question asks I₂ : I₁.", faster: "Difference : sum = 1 : 4, so I₂ : I₁ = (4 − 1) : (4 + 1)." }, after(bars(["I₁ − I₂", [[8, "8"]]], ["I₁ + I₂", [[32, "32"]]]))),
      ],
      exam: [
        idea("Lines to the wires at 90°", r`B = \sqrt{B_1^2 + B_2^2}`, [r`P equally far from both: $r = \frac{d}{\sqrt2}$.`, "The two fields are at right angles too.", r`So $B = \frac{\mu_0}{2\pi r}\sqrt{I_1^2 + I_2^2}$.`], square("P sees two wires at right angles", "I₁", "I₂", "d", "d/√2")),
        q("921e29d6-f7ca-4b53-975c-a9bfd1777cfc", { faster: "8, 15, 17: B = 2×10⁻⁷ × 17 / r, and r = 7/1.4 = 5 cm." }, square("8 A and 15 A, 7 cm apart", "8 A", "15 A", "7 cm", "r")),
        q("c28decc2-f372-4140-a9c0-099220da9a7e", { trap: "5.5 μ₀ adds all three. The 1 A outside does not count, and the two inside oppose." }, figure("a loop with 3 A and 1.5 A inside, opposite ways, and 1 A outside", 250, arcOf(210, 120, 110, 0, 360, { dashed: true }), ...end(160, 120, true), ...end(270, 120, false), ...end(430, 120, false), words(160, 160, "3 A"), words(270, 160, "1.5 A"), words(430, 160, "1 A"), words(210, 40, "P"))),
        idea("Ampere's law", r`\oint \vec B\cdot d\vec l = \mu_0 I_{\text{enclosed}}`, ["Count only the currents inside the loop.", "Opposite currents get opposite signs.", "Far from a cable: use the net current in the long wire formula."], figure("only currents inside the loop count", 240, arcOf(230, 120, 100, 0, 360, { ink: 0 }), ...end(190, 120, true), ...end(270, 120, false), ...end(440, 120, true), words(230, 190, "counts"), words(440, 160, "no", { step: 1 }))),
        challenge("159ba9f8-9edd-41ff-a7df-e5b0caea8e54", { trap: "Inside the wire only the current within radius r/2 counts: a quarter of I." }, figure("a thick wire of radius r with points at r/2 and 3r", 250, circle(170, 125, 60, { fill: 1 }), dot(170, 125), dot(200, 125), dot(350, 125), line([170, 125], [350, 125], { dashed: true }), words(200, 160, "r/2", { step: 1 }), words(360, 160, "3r", { step: 1 }), words(170, 40, "radius r"))),
      ],
      close: [
        wrong("Adding at the middle", "Same direction currents, so add the two fields.", "At the middle they point opposite ways. Same direction: subtract.", midway("same way: one field up, one down", "I₁", "I₂", false, "d")),
        recap("One wire: 2×10⁻⁷ I / d.", "Midway: same way subtract, opposite add.", "Right angle at P: square, add, root.", "Ampere: only enclosed current, with signs."),
        ...homework("3844f079-fb2a-4601-bb34-e143cb249652", "3af49c1a-6ce3-4e58-87a2-f0f508f44868", "f250d803-b60c-4ea7-93b5-df9d842a7614", "e4c953aa-5ce6-431f-a99d-1a94aedb7b9d", "dc1ec973-3113-4195-969a-3d9bdc7d4a5f", "f3bf402c-a161-425f-a25d-a2275c9dc4cc", "42f22b77-4d2c-408d-8180-82951517870c", "17870e1d-d17c-4243-8023-97b7e39b3f5a", "3a32c47e-467c-476c-ade8-649d75ef657d"),
      ],
    },
    {
      title: "Arcs, bent wires and coils",
      goal: "Find the field at the centre of arcs, bent wires and coils.",
      recall: [
        ask("Which part of a circle", r`What fraction of a circle is an angle of $\frac{\pi}{2}$? Of $\pi$?`, "A quarter. A half.", undefined, after(arcWire("a quarter of a circle", 0, 90, "π/2"))),
        ask("Directions", "Two fields at one point are opposite. How do you combine them?", "Subtract the smaller from the bigger."),
      ],
      basic: [
        ask("Half a loop", r`A full loop gives $\frac{\mu_0 I}{2R}$ at its centre. What does a semicircle give?`, r`Half of it: $\frac{\mu_0 I}{4R}$.`, undefined, after(arcWire("a semicircle and its centre", 0, 180, "semicircle"))),
        idea("Arc of angle θ", r`B = \frac{\mu_0 I \theta}{4\pi R}`, ["θ in radians. It is the share θ/2π of a full loop.", r`Full $\frac{\mu_0I}{2R}$, half $\frac{\mu_0I}{4R}$, quarter $\frac{\mu_0I}{8R}$.`, "Anticlockwise current: field comes out towards you."], arcWire("an arc of angle theta", 20, 140, "θ")),
        q("4b2e2b6c-1625-46c5-8001-04f5c34552c4", { trap: "μ₀I/4R is for a semicircle. π/2 is only a quarter of the circle." }, arcWire("an arc of angle pi by 2", 45, 135, "π/2")),
        q("4c036532-64ef-4977-b277-48b0debcc8f7", { faster: "3/4 of the full loop value: 3/4 × μ₀I/2R. Anticlockwise means upward." }, arcWire("three quarters of a circle, anticlockwise", 0, 270, "3/4 circle")),
      ],
      build: [
        idea("Straight pieces", r`B_{\text{half wire}} = \frac{\mu_0 I}{4\pi r}`, ["A straight piece whose line passes through O gives zero.", "A very long piece ending beside O gives half a long wire.", "Find each piece, then fix its direction."], figure("one piece points at O and gives zero, one passes beside it", 240, line([40, 160], [200, 160], { ink: 1 }), line([200, 160], [260, 160], { dashed: true }), dot(280, 160), words(280, 196, "O"), words(110, 192, "zero"), line([280, 60], [530, 60], { ink: 0 }), line([280, 60], [280, 160], { dashed: true }), words(300, 112, "r", { side: "start" }), words(420, 34, "half wire"))),
        q("e57ae58f-4280-44a0-83f4-323594f5e3ce", { trap: "μ₀I/2R is a full loop. The two straight parts point at O and give nothing." }, after(figure("only the semicircle below O gives a field at O", 220, line([60, 70], [180, 70], { dashed: true }), arcOf(280, 70, 100, 180, 360, { ink: 0 }), line([380, 70], [500, 70], { dashed: true }), dot(280, 70), words(280, 40, "O"), words(100, 45, "0"), words(450, 45, "0"), words(280, 200, "μ₀I/4R")))),
        q("3dc369a5-9d62-48b5-8a36-d0c81f6b6b68", { faster: "Count in units of μ₀I/4πr: half wire 1, arc its angle π/2, half wire 1." }, figure("a wire that turns a quarter circle between two long straight parts", 250, line([180, 20], [180, 120], { ink: 1 }), arcOf(280, 120, 100, 180, 270, { ink: 0 }), line([280, 220], [500, 220], { ink: 1 }), dot(280, 120), words(280, 90, "O"), line([180, 120], [280, 120], { dashed: true }), line([280, 120], [280, 220], { dashed: true }), words(300, 170, "r", { side: "start" }))),
        q("ddb833c3-1188-479a-a1e2-e0f7e978797f", { trap: "π + 1 adds them. Here the straight wire and the loop oppose at O." }, figure("a long straight wire bent into one circular loop", 240, line([40, 210], [520, 210], { ink: 1 }), ring_(280, 120, 90), dot(280, 120), words(280, 90, "O"), line([280, 120], [370, 120], { dashed: true }), words(325, 142, "r"))),
      ],
      exam: [
        idea("Same wire, n turns", r`B_n = n^2 B_1`, ["n turns: the radius becomes n times smaller.", "The field gains n from the turns and n from the radius.", r`Coil at centre: $B = \frac{\mu_0 N I}{2R}$.`], rewound("one turn rewound into three small turns", 3, "1 turn", "3 turns")),
        q("fbd68c10-87df-4adc-a154-3d4566f6518f", { faster: "Two turns give 4B. Only n²B gives 4B at n = 2." }, after(rewound("one turn into two turns", 2, "B", "n²B"))),
        q("61925ffe-0442-4ad6-bbbe-a2684ebb8114", { trap: "2 : 1 is the current ratio. The bigger coil also has twice the resistance." }, after(figure("coil A has twice the radius of coil B", 240, ring_(170, 120, 90), ring_(410, 120, 45), words(170, 120, "A: 2r"), words(410, 120, "B: r"), words(170, 228, "2I, 2R", { step: 1 }), words(410, 228, "I, R", { step: 1 })))),
        q("5eb60d0e-973a-41e9-8496-0c732ef36335", { trap: "3μ₀I/2R adds them as numbers. Coils at right angles give fields at right angles." }, after(figure("fields 1 and 2 at right angles give root 5", 250, ...arrow([190, 200], [280, 200], { ink: 0 }), ...arrow([190, 200], [190, 20], { ink: 1 }), ...arrow([190, 200], [280, 20], { step: 1 }), words(235, 228, "1"), words(164, 100, "2", { side: "end" }), words(262, 110, "√5", { side: "start", step: 1 })))),
        challenge("5f65d487-0201-41fd-a0fd-881c6519b065", { faster: "Compare I/R: 0.2/0.2 = 1 and 0.3/0.4 = 0.75. Difference 0.25, times 10μ₀/2." }, figure("two circles with one centre, currents opposite", 260, turn(280, 130, 100, 100, 420, { ink: 0 }), turn(280, 130, 50, 60, -260, { ink: 1 }), dot(280, 130), words(392, 112, "outer", { side: "start" }), words(392, 148, "40 cm, 0.3 A", { side: "start" }), words(168, 112, "inner", { side: "end" }), words(168, 148, "20 cm, 0.2 A", { side: "end" }))),
      ],
      close: [
        wrong("Keeping the radius", "Wire rewound into n turns: the field becomes n times.", r`The radius also shrinks n times. The field becomes $n^2$ times.`, rewound("one turn into three", 3, "B", "9B")),
        recap("Arc: μ₀Iθ/4πR.", "A piece pointing at O gives zero.", "Long piece ending beside O: μ₀I/4πr.", "Same wire, n turns: n² times the field."),
        ...homework("061e814e-970b-41ce-8373-7d87d2855e84", "e7c93e84-8e3c-4e26-9292-0a83c09cdd5d", "3fb952bd-a916-4dbd-801e-07960e561d93", "606877b0-a0a3-481b-b41a-1ef7c510549e", "7e0b0e50-973b-4acb-8f1f-b0db48e0cfca", "94813f3e-3f11-4f01-9b67-5e903f676b20", "cbde4eab-4c05-471e-8bcd-9d23f9bf5fad", "05fbace0-376c-4e01-a3d8-997cf03c415b", "ccf7ed1b-8623-418c-8af5-5e22d4b49cf2"),
      ],
    },
    {
      title: "Axis, rotating charge and solenoid",
      goal: "Find the field on a coil's axis, at the centre of a charge's circle, and inside a solenoid.",
      recall: [
        ask("Centre of a coil", "What is the field at the centre of a coil of N turns?", r`$\frac{\mu_0 N I}{2R}$.`, undefined, after(figure("a coil and its centre", 240, ring_(280, 120, 100), dot(280, 120), line([280, 120], [380, 120], { dashed: true }), words(330, 145, "R")))),
        ask("Charge per second", "A charge q passes a point f times each second. What is the current?", r`$I = qf$.`),
      ],
      basic: [
        ask("Move along the axis", r`At $x = R$ on the axis, is the field more or less than at the centre?`, r`Less: $\frac{1}{2\sqrt2}$ of it.`, undefined, after(axis("a point at distance R on the axis", 1, "x = R", "√2 R"))),
        idea("On the axis", r`B = \frac{\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}}`, [r`$\frac{B_{\text{axis}}}{B_{\text{centre}}} = \left(\frac{R}{\text{slant}}\right)^3$.`, r`Far away: $B = \frac{\mu_0}{4\pi}\frac{2m}{x^3}$, with $m = NIA$.`], axis("radius, distance and slant", 1.6, "x", "√(R²+x²)")),
        q("f78ee8bd-b8d3-4768-ae9a-17756f38fb1e", { trap: "8 : 1 is centre : axis. The question asks axis : centre.", faster: "x = √3R makes the slant 2R. The field falls by 2³ = 8." }, after(axis("x is root 3 R, slant 2R", Math.sqrt(3), "√3 R", "2R"))),
        q("eaeb0e9c-27d1-4c7d-ab69-85d159b27df7", { faster: "8 = 2³, so the slant is 2R. Then x = √3 R." }, after(axis("slant 2R", Math.sqrt(3), "x = ?", "2R"))),
        ask("Slant first, then cube", r`A coil has radius $r$. What fraction of the centre field is left on the axis at $x = 2\sqrt2\,r$?`, r`The slant is $\sqrt{r^2 + 8r^2} = 3r$. So $\frac{1}{3^3} = \frac{1}{27}$ is left.`, undefined, after(axis("x is 2 root 2 r, slant 3r", 2 * Math.SQRT2, "2√2 r", "3r", "r"))),
      ],
      build: [
        idea("A charge going round", r`I = qf, \qquad B = \frac{\mu_0 q f}{2r}`, ["One charge round a circle is a ring of current.", "f is the number of turns per second.", r`A charged ring spinning: the same formula.`], goingRound("a charge going round a circle", "q", "f per second")),
        q("c2eb2ceb-6358-4402-9380-c10d81d4bb28", figure("a ring with charge spread all round it, spinning f times a second", 275, turn(280, 115, 100, 100, 420, { ink: 0, step: 1 }), Array.from({ length: 10 }, (_, i) => { const [x, y] = on(280, 115, 80, i * 36 + 18); return [line([x - 6, y], [x + 6, y], { ink: 1 }), line([x, y - 6], [x, y + 6], { ink: 1 })]; }).flat(), dot(280, 115), line([280, 115], [380, 115], { dashed: true }), words(330, 135, "R"), words(420, 50, "charge q", { side: "start" }), words(280, 246, "f per second", { step: 1 }))),
        q("f8f81145-606c-4043-b1c1-1ffbf7b9c487", { faster: "I = 100e = 1.6×10⁻¹⁷ A, and 2r = 1.6 m. So B = μ₀ × 10⁻¹⁷." }, goingRound("100e going once a second, radius 0.8 m", "100 e", "1 per second", "0.8 m")),
        challenge("02872e42-f0b4-4e60-a301-5237f3fe01c4", { faster: "μ₀ cancels on both sides: r = q f / 2x." }, goingRound("1000e once a second, radius unknown", "1000 e", "1 per second")),
      ],
      exam: [
        idea("Solenoid and toroid", r`B = \mu_0 n I, \qquad H = nI, \qquad B_{\text{toroid}} = \frac{\mu_0 N I}{2\pi r}`, ["n is turns per metre.", "B does not depend on the radius of the solenoid or of the wire.", "A core of higher permeability makes B bigger."], solenoid("a solenoid with the field along its axis", "n turns per metre")),
        q("f17f906d-a47c-43f9-a5b5-a53bc1188b5d", { trap: "3B forgets that n is halved." }, after(bars(["old", [[2, "B"]]], ["I × 3", [[6, "3B"]]], ["n ÷ 2", [[3, "3B/2"]]]))),
        q("0464c4a1-cc07-4319-bee7-64dd2e9a39e8", { faster: "2×10⁻⁷ × N I / r = 2×10⁻⁷ × 20000 / 0.2." }, figure("a toroid: turns wound on a ring of mean radius 20 cm", 260, ring_(280, 130, 120), ring_(280, 130, 70), Array.from({ length: 24 }, (_, i) => line(on(280, 130, 66, i * 15), on(280, 130, 124, i * 15))), arcOf(280, 130, 95, 0, 360, { dashed: true }), dot(280, 130), line([280, 130], [375, 130], { ink: 1 }), words(310, 108, "20 cm"))),
        q("c0d92177-21a8-44e9-a8d4-e6056f8b5932"),
      ],
      close: [
        wrong("Radius of the solenoid", "A wider solenoid gives a bigger field.", r`$B = \mu_0 nI$ has no radius in it. Only turns per metre, current and core.`, solenoid("the field depends on n and I", "B = μ₀ n I")),
        recap("Axis: centre field × (R / slant)³.", "Going charge: I = qf.", "Solenoid: μ₀nI, toroid: μ₀NI/2πr.", "H = nI, no μ₀."),
        ...homework("7d6be346-d3bc-4eb2-9af7-52b0eac329e2", "67d77254-8d32-4ff3-8114-1b0c2efd7756", "4be5b55a-75e0-4edf-94b4-45f77b94e007", "454208ba-b57b-4702-a05b-599470094bed", "7f048549-abc4-4a01-8b43-be2f5bfb228f", "b5c60edf-79e0-490a-9326-73ca4a3efed7", "1778d4e7-f050-4f53-b90f-f27954cbd852", "dfd1d460-e8af-4e77-9c5e-24cf2bea705f", "93f5b342-8a67-46dd-9b0f-8ea7ce503f3d"),
      ],
    },
    {
      title: "Charges moving in a field",
      goal: "Use the force on a moving charge, and the radius and time of its circle.",
      recall: [
        ask("Circle", "What force keeps a mass m on a circle of radius r at speed v?", r`$\frac{mv^2}{r}$, towards the centre.`),
        ask("Cross product", r`What is $\hat i \times \hat j$? And $\hat i \times \hat i$?`, r`$\hat k$, and zero.`, undefined, after(figure("i cross j gives k", 250, ...arrow([230, 180], [400, 180], { ink: 0 }), ...arrow([230, 180], [230, 30], { ink: 1 }), ...arrow([230, 180], [130, 230], { step: 1 }), words(420, 180, "i", { side: "start" }), words(250, 30, "j", { side: "start" }), words(110, 230, "k", { side: "end", step: 1 })))),
      ],
      basic: [
        ask("Along the field", "A charge moves along a field line. What force does the field give?", "Zero, because sin 0° = 0.", undefined, after(figure("velocity along the field", 160, ...arrow([60, 50], [500, 50], { ink: 1 }), circle(200, 100, 14, { fill: 0 }), ...arrow([214, 100], [380, 100], { ink: 0 }), ...arrow([60, 130], [500, 130], { ink: 1 }), words(520, 50, "B", { side: "start" }), words(396, 100, "v", { side: "start" })))),
        idea("Force on a charge", r`\vec F = q\vec E + q(\vec v \times \vec B), \qquad F_B = qvB\sin\theta`, [r`$F_B$ is at right angles to v and to B.`, "So it does no work. Speed and energy do not change.", "A charge at rest feels no magnetic force."], figure("v, B and F at right angles", 250, ...arrow([230, 180], [400, 180], { ink: 0 }), ...arrow([230, 180], [230, 30], { ink: 1 }), ...arrow([230, 180], [130, 230], { step: 1 }), words(420, 180, "v", { side: "start" }), words(250, 30, "B", { side: "start" }), words(110, 230, "F", { side: "end", step: 1 }))),
        q("536eb23e-3a0f-4571-9d50-09e38597ba8e", { trap: "qa(b + c) adds the two parts. They are at right angles: square, add, root." }, after(figure("b and c at right angles", 230, ...arrow([200, 180], [380, 180], { ink: 0 }), ...arrow([380, 180], [380, 60], { ink: 1 }), ...arrow([200, 180], [380, 60], { step: 1 }), words(290, 208, "b"), words(400, 120, "c", { side: "start" }), words(260, 96, "√(b²+c²)", { step: 1 })))),
        q("bf58a0af-e0d3-4e42-82db-4a0a9af4b1df", figure("the force on a circle points to the centre, across the motion", 250, arcOf(280, 125, 100, 0, 360, { dashed: true }), circle(380, 125, 10, { fill: 0 }), ...arrow([380, 125], [380, 45], { ink: 0 }), ...arrow([380, 125], [305, 125], { ink: 1 }), words(400, 60, "v", { side: "start" }), words(340, 148, "F"))),
      ],
      build: [
        idea("The circle", r`r = \frac{mv}{qB} = \frac{p}{qB} = \frac{\sqrt{2mK}}{qB}`, ["B makes the charge turn. That force is mv²/r.", r`$r \propto v$, $r \propto \frac1B$.`, r`$r \propto \sqrt K$, not K.`], paths("a fast charge makes a bigger circle", [45, "v"], [90, "2v"])),
        q("24563cbb-cc1f-4b7f-855b-f50f439fc3ed", { faster: "r ∝ v/B: half on top, double below. A quarter." }, after(paths("speed halved and field doubled", [96, "R"], [24, "R/4"], 600))),
        q("41f7a077-fcc0-4cf8-be35-3585eabd204c", { trap: "3R treats r as following the energy. r follows √K." }, after(paths("energy three times, radius root 3 times", [56, "K: R"], [97, "3K: √3 R"]))),
        q("0daf5515-3bc4-4db1-b318-273f03a6531a", { trap: "The electron is lighter, but the momenta are equal, so the radius is the same." }, after(figure("opposite charges, same radius, turning opposite ways", 260, field(40, 25, 13, 6, 42), turn(180, 130, 80, 270, 550, { ink: 0, step: 1 }), turn(380, 130, 80, 270, -10, { ink: 1, step: 1 }), words(180, 130, "−"), words(380, 130, "+")))),
      ],
      exam: [
        idea("Accelerated, then turned", r`qV = \tfrac12 mv^2, \qquad r = \frac1B\sqrt{\frac{2mV}{q}}`, [r`So $m = \frac{qB^2r^2}{2V}$.`, r`Time for one round: $T = \frac{2\pi m}{qB}$.`, "T has no v and no r in it."], figure("a charge speeds up between plates and then goes round a half circle", 260, line([60, 30], [60, 140], { ink: 1 }), line([180, 30], [180, 140], { ink: 1 }), ...arrow([70, 70], [262, 70], { ink: 0 }), field(282, 35, 6, 5, 44), turn(262, 140, 70, 90, -90, { ink: 0, step: 1 }), words(120, 168, "V"))),
        q("bc77e63d-5696-45cc-a22d-b7c5f290b818", { trap: "q²r²B²/2V has q twice. The charge enters once through qV." }, figure("a particle turned on a circle of radius r", 260, field(70, 25, 11, 5, 42), turn(280, 120, 80, 270, -60, { ink: 0, step: 1 }), words(280, 246, "radius r", { step: 1 }))),
        q("c19393df-29ba-49dd-a73a-016bc4a13d60", { trap: "m₁/m₂ forgets the root: r ∝ √m when q and V are the same." }, after(paths("the heavier particle takes the bigger circle", [55, "m₂"], [90, "m₁"]))),
        q("a1e71c6a-19bb-40ba-9f06-ba6f89e0245f", { faster: "10 × 2πm/qB. The radius 5 is not needed." }, after(paths("the time for a round does not depend on the radius", [45, "T"], [90, "T"]))),
        challenge("f149a5eb-197f-4f2e-a280-82c7ca70ac8e", { faster: "A magnetic force never changes speed. So p, and h/p, stay the same." }, after(figure("the electron goes round at one speed, so its wavelength stays the same", 260, field(40, 25, 13, 5, 42), turn(280, 120, 80, 270, 600, { ink: 0, step: 1 }), words(280, 246, "same speed, same λ", { step: 1 })))),
      ],
      close: [
        wrong("Radius and energy", "Energy doubled, so the radius doubles.", r`$r = \sqrt{2mK}/qB$. The radius becomes $\sqrt2$ times.`, paths("energy doubled", [65, "K"], [92, "2K"])),
        recap("Magnetic force does no work.", "r = mv/qB = √(2mK)/qB.", "Through V: r = √(2mV/q)/B.", "Period 2πm/qB, free of speed."),
        ...homework("ba58cb98-180c-4def-a670-47d29c2135d6", "046f3810-23fd-4c11-9f81-d3a925d26f00", "5e963527-b848-433f-8353-3282bfb9b2fb", "2c990af3-80de-434c-af5f-f0cf7f312e94", "4d5dc6ad-87c6-4a1a-b03a-edfb07c3b018", "6dcac203-98d8-4649-a60d-7a62fe8b86f2"),
      ],
    },
    {
      title: "Forces on wires",
      goal: "Find the force on a wire in a field, and between parallel wires.",
      recall: [
        ask("Which way", "Do two parallel currents in the same direction attract or repel?", "They attract.", undefined, after(pair("same way currents attract", [true, "I"], [true, "I"], "d"))),
        ask("Field of the other", "What field does a long wire make at distance d?", r`$\frac{\mu_0 I}{2\pi d}$.`),
      ],
      basic: [
        ask("Quick force", "A 2 m wire carries 3 A across a field of 0.5 T, at 90°. Force?", r`$F = ILB = 3$ N.`, undefined, after(figure("a wire across a field that comes out of the board", 230, field(110, 35, 9, 4, 42), line([60, 100], [500, 100], { ink: 1 }), ...arrow([200, 100], [300, 100], { ink: 1 }), ...arrow([280, 110], [280, 200], { ink: 0, step: 1 }), words(520, 100, "I", { side: "start" }), words(300, 210, "F", { side: "start", step: 1 })))),
        idea("Force on a wire", r`\vec F = I\,\vec L \times \vec B, \qquad F = ILB\sin\theta`, ["θ is between the current and the field.", "A wire along the field feels nothing.", "With vectors: drop the part of B along the wire."], figure("wire and field at an angle", 220, ...arrow([100, 180], [470, 180], { ink: 1 }), ...arrow([100, 180], [360, 40], { ink: 0 }), arcOf(100, 180, 60, 0, 28), words(190, 156, "θ"), words(490, 180, "I", { side: "start" }), words(376, 30, "B", { side: "start" }))),
        q("c4fd8c2f-519d-468e-8c4b-f857dfc6e07b", { faster: "Wire along x: throw away the î part. √(2² + 2²) = √8." }, after(figure("the part of B across the wire", 240, ...arrow([100, 190], [460, 190], { ink: 1 }), ...arrow([100, 190], [160, 20], { ink: 0, step: 1 }), line([160, 20], [160, 190], { dashed: true }), words(480, 190, "x", { side: "start" }), words(176, 24, "B", { side: "start", step: 1 }), words(176, 130, "√8 B", { side: "start", step: 2 })))),
        q("a4f5cab8-17af-4d7a-a8e8-b7b8091b089e", { trap: "θ is between the 5 cm side and the 13 cm side, so sin θ = 12/13, not 5/13." }, figure("a 5, 12, 13 triangle with the field along the 13 side", 250, poly([[170, 200], [410, 200], [170, 100]]), words(140, 150, "5", { side: "end" }), words(290, 228, "12"), words(310, 130, "13"), ...arrow([200, 50], [390, 130], { ink: 0, step: 1 }), words(400, 140, "B", { side: "start", step: 1 }))),
      ],
      build: [
        idea("Two parallel wires", r`\frac{F}{l} = \frac{\mu_0 I_1 I_2}{2\pi d} = \frac{2\times10^{-7}\, I_1 I_2}{d}`, ["Same direction: attract. Opposite: repel.", r`$F \propto I_1 I_2$ and $F \propto \frac1d$.`, "The two wires feel equal and opposite forces."], pair("opposite currents repel", [true, "I₁"], [false, "I₂"], "d")),
        q("5d2dce77-a391-4526-af5e-077699621d6c", { trap: "4×10⁻⁷ N comes from using 4πd below. For two wires it is 2πd." }, pair("2 A and 4 A the same way, 20 cm apart", [true, "2 A"], [true, "4 A"], "20 cm")),
        q("e7742266-3b07-49a5-af30-a057194c19fd", { faster: "I = P/V = 10 A. Then 2×10⁻⁷ × 100 / 0.002." }, after(pair("the two leads of a heater carry opposite currents", [true, "10 A"], [false, "10 A"], "2 mm"))),
        q("18548b48-2cf0-494e-8c7f-76a2b58bffca", { faster: "Currents 2 × 2, distance half: 4 × 2 = 8 times." }, after(bars(["old", [[1, "F"]]], ["2I, 2I", [[4, "4F"]]], ["d/2", [[8, "8F"]]]))),
        q("613cbd3d-04c9-4e9f-81f5-a2647f61c08a", { trap: "F/3 misses the doubling, and the sign: a reversed current turns attraction into repulsion." }, after(pair("one current doubled and reversed", [true, "I₁"], [false, "2 I₂"], "3d"))),
      ],
      exam: [
        idea("No force, or held up", undefined, ["Three wires: the two forces on one wire cancel.", "Same way currents: the spot lies between them, nearer the weaker one.", r`Floating wire: $\frac{\mu_0 I_1 I_2 l}{2\pi h} = mg$.`, "Loop near a wire: near side force minus far side force."], figure("a wire held up against its weight", 240, line([60, 210], [500, 210], { ink: 1 }), line([60, 80], [500, 80], { ink: 1 }), ...arrow([280, 80], [280, 20], { ink: 0, step: 1 }), ...arrow([280, 80], [280, 150], { step: 1 }), words(300, 30, "F", { side: "start", step: 1 }), words(300, 136, "mg", { side: "start", step: 1 }), words(160, 146, "h"), line([130, 80], [130, 210], { dashed: true }))),
        q("46594a8f-1f9b-46f1-b164-9b45d280210c", { faster: "C splits the 15 cm in the ratio of the currents, 15 : 10. So 9 cm and 6 cm." }, after(figure("C is 9 cm from A and 6 cm from B", 200, line([90, 20], [90, 140], { ink: 1 }), line([330, 20], [330, 140], { ink: 0 }), line([490, 20], [490, 140], { ink: 1 }), words(90, 166, "A"), words(330, 166, "C"), words(490, 166, "B"), words(210, 100, "9 cm", { step: 1 }), words(410, 100, "6 cm", { step: 1 })))),
        q("6869eed0-d430-4d1d-9b69-70db020df9e8", { faster: "One metre: magnetic push = weight, so mass per metre = push per metre ÷ g." }, figure("wire CD held at a height r above wire AB, currents opposite", 220, line([60, 180], [500, 180], { ink: 1 }), line([90, 70], [470, 70], { ink: 0 }), ...arrow([300, 180], [200, 180], { ink: 1 }), ...arrow([200, 70], [300, 70], { ink: 0 }), line([430, 70], [430, 180], { dashed: true }), words(450, 125, "r", { side: "start" }), words(70, 70, "C", { side: "end" }), words(490, 70, "D", { side: "start" }), words(40, 180, "A", { side: "end" }), words(520, 180, "B", { side: "start" }))),
        q("2ec23e7d-52b0-4f7c-8434-6cdc38298a66", { trap: "3μ₀I₁I₂/8π is the far side alone. Take the near side minus the far side." }, figure("a square loop at L/3 from a long wire", 260, line([100, 20], [100, 220], { ink: 1 }), ...arrow([100, 150], [100, 60], { ink: 1 }), poly([[170, 30], [380, 30], [380, 220], [170, 220]]), words(190, 120, "AB", { side: "start" }), words(360, 120, "CD", { side: "end" }), words(135, 244, "L/3"), words(275, 244, "L"), words(84, 40, "I₂", { side: "end" }))),
        challenge("759ec51d-37ef-40bf-9857-baede81d9fae", { faster: "d × 3 alone gives F/3. To get 2F/3 one current doubles. Repel: it is reversed." }, after(pair("the currents after the change repel", [true, "I₁"], [false, "?"], "3d"))),
      ],
      close: [
        wrong("Like charges repel", "Parallel currents in the same direction repel.", "Same direction currents attract. It is the reverse of charges.", pair("same way: attract", [true, "I₁"], [true, "I₂"], "d")),
        recap("F = ILB sin θ.", "F per metre = 2×10⁻⁷ I₁I₂/d.", "Same way attract, opposite repel.", "Loop near a wire: near minus far."),
        ...homework("9b8edce3-dcbf-4ec3-b036-e3f3c28f429f", "388c55b1-866f-493d-93a9-2c48e77752d9", "d19efd19-908d-4a29-b832-0b857a295ca5", "a0102595-6a7f-4b69-9349-65e17be03a96", "664695a8-40ca-432b-853a-2a08cd357ce5", "79328163-4dcf-4c9a-932a-744619aecb5b", "eebd5b35-46e7-4ca6-830b-d792f6243f14"),
      ],
    },
    {
      title: "Magnetic moment and galvanometer",
      goal: "Find magnetic moments of loops, their link with B, and the shunt for an ammeter.",
      recall: [
        ask("Area", "A wire of length L makes one circle. What is its radius?", r`$r = \frac{L}{2\pi}$.`, undefined, after(figure("a wire of length L bent into a circle", 250, ring_(280, 125, 100), line([280, 125], [380, 125], { dashed: true }), dot(280, 125), words(330, 148, "r"), words(280, 80, "2πr = L")))),
        ask("Parallel branches", "Two resistors in parallel share a current. Which takes more?", "The smaller resistance. Both have the same voltage."),
      ],
      basic: [
        ask("Moment of a loop", "A loop of area 0.02 m² carries 5 A, with 10 turns. Moment?", r`$m = NIA = 1\ \text{A m}^2$.`, undefined, after(figure("a loop and its moment out of its face", 240, flat(280, 160, 110, 40), dot(280, 160), ...arrow([280, 160], [280, 30], { ink: 1, step: 1 }), words(300, 40, "m", { side: "start", step: 1 }), words(404, 170, "N I A", { side: "start" })))),
        idea("Moment and torque", r`m = NIA, \qquad \tau = mB\sin\theta, \qquad \vec\tau = \vec m \times \vec B`, ["m points along the axis of the loop.", "θ is between m and B.", "Same wire rewound: turns and radius both change."], figure("m at an angle to B", 220, ...arrow([140, 180], [470, 180], { ink: 0 }), ...arrow([140, 180], [320, 40], { ink: 1 }), arcOf(140, 180, 60, 0, 38), words(230, 156, "θ"), words(490, 180, "B", { side: "start" }), words(336, 30, "m", { side: "start" }))),
        q("e19f4a93-c60a-4be9-b34b-4511c7f3f592", { trap: "1 : 9 keeps the turns fixed. The same wire makes 3 times as many turns.", faster: "For the same wire and current, m ∝ radius." }, after(rewound("radius R to radius R by 3, three turns", 3, "n turns, R", "3n, R/3"))),
        q("673f63b8-d7a7-4e7e-b2f7-dc249d83ec5a", { trap: "4NₐIₐ = N_bI_b puts the 4 on the wrong side. The small coil needs more turns or current." }, figure("coils of radius r and 2r", 240, ring_(170, 120, 45), ring_(410, 120, 90), words(170, 120, "a: r"), words(410, 120, "b: 2r"))),
      ],
      build: [
        idea("One wire, different shapes", r`m = IA \ \ (\text{one turn})`, [r`Circle: $A = \frac{L^2}{4\pi}$.`, r`Square: $A = \frac{L^2}{16}$.`, "The circle holds the most area, so the biggest moment and torque."], figure("a circle and a square from the same length of wire", 230, ring_(170, 110, 80), poly([[340, 47], [466, 47], [466, 173], [340, 173]]), words(170, 215, "L²/4π"), words(403, 215, "L²/16"))),
        q("fa3ae832-5956-430c-ac46-f29d673893c1", { faster: "Same current, so just divide the areas: (L²/4π) ÷ (L²/16) = 4/π." }, figure("the same wire as circle and square", 230, ring_(170, 110, 80), poly([[340, 47], [466, 47], [466, 173], [340, 173]]), words(170, 110, "M"), words(403, 110, "M₁"))),
        q("66e4dbe8-9b07-4660-9bfe-bd2567f008ae", { faster: "M = I L² / 4π. Solve for L." }, figure("a straight wire turned into a loop", 230, line([50, 110], [230, 110], { ink: 1 }), ...arrow([260, 110], [320, 110], { step: 1 }), ring_(420, 110, 60), words(140, 80, "L = ?"), words(420, 110, "M", { step: 1 }))),
        q("be64e6ea-280d-41c7-80fe-c1fe247579d8", { faster: "B/m = μ₀/2πR³. The current cancels. 3³ = 27." }, after(figure("a loop three times as big, with three times the current", 240, ring_(160, 120, 30), ring_(390, 120, 90), words(160, 180, "I, R: x"), words(390, 120, "3I, 3R: x/27")))),
        q("91734a82-5cdf-40a0-9355-846797979692", figure("a coil of area A with field B at its centre", 240, flat(280, 150, 110, 40), dot(280, 150), ...arrow([280, 150], [280, 30], { ink: 1 }), words(300, 40, "B", { side: "start" }), words(404, 160, "area A", { side: "start" }))),
      ],
      exam: [
        idea("Galvanometer to ammeter", r`S = \frac{I_g G}{I - I_g} = \frac{G}{\frac{I}{I_g} - 1}`, ["A small shunt S goes in parallel with the galvanometer.", r`Same voltage: $I_g G = (I - I_g) S$.`, "A bigger range needs a smaller shunt."], figure("galvanometer with a shunt in parallel", 240, line([40, 120], [140, 120]), line([140, 60], [140, 180]), line([420, 60], [420, 180]), line([420, 120], [520, 120]), line([140, 60], [245, 60]), line([315, 60], [420, 60]), circle(280, 60, 35), words(280, 60, "G"), line([140, 180], [220, 180]), poly([[220, 165], [340, 165], [340, 195], [220, 195]]), line([340, 180], [420, 180]), words(280, 224, "S"), ...arrow([50, 120], [120, 120], { ink: 0 }), words(80, 96, "I"))),
        q("ddbf3b53-d07d-4a04-a364-d39e9c3a2280", { trap: "G/25 forgets to subtract 1. The other 96% goes through the shunt.", faster: "4 parts in G, 96 in S: S = G × 4/96." }, after(split("4 percent through G and 96 percent through the shunt", "G: 4%", "S: 96%"))),
        q("eec00107-99b8-4f57-8247-59806372bb9f", { faster: "S = 200 × 3/97, about 6 Ω." }, after(split("3 percent through G and 97 percent through the shunt", "200 Ω: 3%", "S: 97%"))),
        q("3b48ae48-7834-4974-8efd-2349df411e01", { trap: "e/2m is moment ÷ momentum. The question asks L ÷ m_orb." }, goingRound("an electron going round: it has both L and a moment", "e, m", "v")),
        challenge("5bda613e-e475-433d-bca0-9c3db7b2cd78", { trap: "Both shapes use all 12a: the triangle has 4 turns and the square 3.", faster: "Total area: 4 × √3a²/4 against 3 × a²." }, after(figure("a triangle and a square of side a", 220, poly([[100, 170], [240, 170], [170, 49]]), poly([[330, 30], [470, 30], [470, 170], [330, 170]]), words(170, 198, "4 turns"), words(400, 198, "3 turns")))),
      ],
      close: [
        wrong("Rewinding", "Radius a third, so the area and the moment are one ninth.", "The turns become three times. The moment becomes one third.", rewound("one turn to three small turns", 3, "m", "m/3")),
        recap("m = NIA, torque mB sin θ.", "Same wire: circle gives the most.", "From B: m = 2πBR³/μ₀.", "Shunt: G / (I/Ig − 1)."),
        ...homework("50e7f52b-3fd4-4dcd-a113-6db712e1aecb", "c600d6dc-2436-4b02-9cfb-f2ef98b5e05d", "cc8412a0-941c-4489-bd7e-f1a356cd367f", "2a5f1d4d-4174-441b-96f7-bda61cb08dbe", "b7ef0a16-863b-42a8-98c4-4623272b9a67", "b9e630ae-66ba-411e-97b4-60a487b5dab5", "e219c7c1-2230-491b-a917-467c5b3978c8", "6ca54cac-e280-4547-920a-20c14b3d9b9a", "7d8aa846-a4d7-4374-ba0d-746caae9f01c"),
      ],
    },
  ],
);
