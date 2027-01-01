import { box, circle, figure, line, poly, words } from "../figures";
import { graph } from "../graphFigures";
import { collision, forces, pulley, seesaw, train, vectors, verticalCircle } from "../mechanicsFigures";
import { withAnswer as after } from "../pictures";
import type { Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type P = [number, number];
const arrow = (a: P, b: P, look: { step?: number; ink?: number } = {}): Shape[] => {
  const d = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const wing = (turn: number): P => [b[0] - 14 * Math.cos(d + turn), b[1] - 14 * Math.sin(d + turn)];
  return [line(a, b, { ink: 0, ...look }), poly([b, wing(0.45), wing(-0.45)], { fill: look.ink === 1 ? "orange" : "blue", step: look.step })];
};

/** A person on a scale in a lift; the acceleration arrow beside it and the push of the scale as long as it must be. */
const cage = (x: number, way: "up" | "down", push: number, says: [a: string, n: string], step: number): Shape[] => [
  box(x, 40, 130, 230, { step }),
  line([x + 65, 8], [x + 65, 40], { step }),
  box(x + 22, 236, 60, 14, { fill: 2, step }),
  circle(x + 46, 140, 16, { step }),
  box(x + 30, 158, 32, 78, { step }),
  ...arrow([x + 74, 236], [x + 74, 236 - push], { step }),
  ...arrow([x + 14, 150], [x + 14, 225], { step, ink: 1 }),
  ...(way === "up" ? arrow([x + 162, 190], [x + 162, 110], { step }) : arrow([x + 162, 110], [x + 162, 190], { step })),
  words(x + 96, 236 - push - 16, says[1], { step }),
  words(x + 165, way === "up" ? 85 : 220, says[0], { step }),
  words(x + 30, 290, "mg ↓", { step }),
];
const twoLifts = figure(
  "Two lifts. Accelerating up, the scale pushes harder than mg. Accelerating down, it pushes less.",
  310,
  cage(40, "up", 120, ["a up", "N"], 1),
  cage(320, "down", 44, ["a down", "N"], 2),
);
const weighed = figure(
  "Two lifts with the same a. Going up the scale reads 660 N, going down it reads 380 N.",
  310,
  cage(40, "up", 90, ["a up", "660 N"], 1),
  cage(320, "down", 52, ["a down", "380 N"], 2),
);
const oneLift = (way: "up" | "down", push: number, a: string, n: string) =>
  figure(`A person on a weighing scale in a lift accelerating ${way}.`, 310, cage(200, way, push, [a, n], 1));

/** Balls hitting a wall and coming back. */
const rebound = (count: string) =>
  figure(
    `Balls hit a wall with speed v and come back with speed v: ${count}.`,
    240,
    box(440, 20, 30, 200, { fill: 2 }),
    [60, 110, 160].map((y) => circle(180, y, 16, { fill: 0 })),
    [60, 110, 160].flatMap((y) => arrow([205, y], [350, y], { step: 1 })),
    [85, 135, 185].flatMap((y) => arrow([420, y], [275, y], { step: 2, ink: 1 })),
    words(110, 60, "m, v", { step: 1 }),
    words(110, 185, "back: v", { step: 2 }),
    words(250, 222, count),
  );

/** A gun and its bullets, one after another. */
const gun = (says: string, force: string) =>
  figure(
    `A gun firing bullets one after another; the holder pushes back with ${force}.`,
    200,
    box(40, 70, 110, 36, { fill: 2 }),
    box(70, 106, 28, 50, { fill: 2 }),
    [230, 320, 410, 500].map((x, i) => circle(x, 88, 10, { fill: 0, step: i + 1 })),
    arrow([200, 50], [320, 50], { step: 1 }),
    words(360, 50, says, { side: "start", step: 1 }),
    arrow([150, 140], [260, 140], { step: 4, ink: 1 }),
    words(280, 140, force, { side: "start", step: 4 }),
  );

/** A bullet in a target: 30 cm gone, then the rest. */
const target = figure(
  "A bullet enters a target at speed v. After 30 cm it has v/2. It stops x cm further on.",
  230,
  box(100, 60, 380, 90, { fill: 2 }),
  circle(100, 105, 9, { fill: 0 }),
  arrow([20, 105], [90, 105]),
  words(45, 80, "v"),
  line([400, 60], [400, 150], { dashed: true, step: 1 }),
  circle(400, 105, 9, { fill: 0, step: 1 }),
  words(400, 40, "v/2", { step: 1 }),
  words(250, 180, "30 cm", { step: 1 }),
  circle(480, 105, 9, { fill: 1, step: 2 }),
  words(480, 40, "0", { step: 2 }),
  words(440, 180, "x", { step: 2 }),
  line([100, 160], [400, 160], { step: 1 }),
  line([400, 160], [480, 160], { step: 2, ink: 1 }),
);

/** A mass held by a rope at θ to the upright and pulled level by F. */
const sideways = figure(
  "A rope from the support P goes down at angle θ to the upright to Q. At Q a level force F pulls, and the mass M hangs.",
  330,
  line([120, 30], [340, 30]),
  line([200, 30], [320, 190]),
  line([200, 30], [200, 150], { dashed: true }),
  line([200, 85], [217, 83]),
  line([217, 83], [233, 74]),
  words(222, 112, "θ"),
  words(180, 20, "P"),
  words(345, 210, "Q"),
  arrow([320, 190], [450, 190], { step: 2, ink: 1 }),
  words(470, 190, "F", { step: 2 }),
  line([320, 190], [320, 250]),
  box(292, 250, 56, 44, { fill: 2 }),
  words(320, 272, "M"),
  arrow([320, 190], [260, 110], { step: 1 }),
  words(285, 110, "T", { step: 1 }),
);

/** Three masses over two smooth pulleys, the side ropes 45° from the upright. */
const knot = figure(
  "Two masses M hang over pulleys at the sides; a mass √2 M hangs from the knot. Each sloping rope is at θ to the upright.",
  330,
  line([60, 30], [500, 30]),
  circle(130, 70, 18),
  circle(430, 70, 18),
  line([130, 30], [130, 52]),
  line([430, 30], [430, 52]),
  line([143, 57], [280, 200], { ink: 0 }),
  line([417, 57], [280, 200], { ink: 0 }),
  line([112, 70], [112, 210]),
  line([448, 70], [448, 210]),
  box(86, 210, 52, 40, { fill: 2 }),
  box(422, 210, 52, 40, { fill: 2 }),
  words(112, 230, "M"),
  words(448, 230, "M"),
  line([280, 200], [280, 260]),
  box(244, 260, 72, 40, { fill: 2 }),
  words(280, 280, "√2 M"),
  line([280, 200], [280, 100], { dashed: true }),
  words(260, 140, "θ"),
  words(300, 140, "θ"),
);

/** Two uniform rods joined at the origin: 2L up the y axis, L along the x axis. */
const rods = figure(
  "A rod of length 2L up the y axis and a rod of length L along the x axis, joined at the origin. Their centres are marked.",
  330,
  line([200, 290], [470, 290]),
  line([200, 290], [200, 20]),
  line([200, 290], [200, 50], { ink: 0 }),
  line([200, 290], [320, 290], { ink: 1 }),
  circle(200, 170, 8, { fill: 0, step: 1 }),
  circle(260, 290, 8, { fill: 1, step: 2 }),
  words(150, 70, "2L"),
  words(320, 315, "L"),
  words(270, 170, "(0, L), 2m", { side: "start", step: 1 }),
  words(330, 260, "(L/2, 0), m", { side: "start", step: 2 }),
  circle(220, 210, 9, { step: 3 }),
  words(270, 225, "whole", { side: "start", step: 3 }),
);

/** Kinetic energy against momentum for a light and a heavy body. */
const kOfP = graph("Kinetic energy against momentum, K = p²/2m: at the same K the heavier body has the larger momentum.", {
  from: 0,
  to: 5.6,
  low: -0.8,
  high: 8,
  curves: [
    { f: (p) => p * p / 2, says: "m = 1" },
    { f: (p) => (p <= 4.6 ? p * p / 8 : NaN), says: "m = 4" },
  ],
  level: [2],
  dots: [[2, 2, ""], [4, 2, ""]],
  across: [[2, "2"], [4, "4"]],
  up: [[2, "K"]],
});

/** v² falls evenly with distance when the push back is steady. */
const vSquared = graph("v² against distance falls in a straight line: half is left halfway to the stop.", {
  from: 0,
  to: 45,
  low: 0,
  high: 1.15,
  curves: [{ f: (x) => 1 - x / 40 }],
  dots: [[0, 1, ""], [20, 0.5, "v²/2"], [40, 0, ""]],
  across: [[20, "s/2"], [40, "s"]],
  up: [[1, "v²"]],
});

/** Momentum up by 20%: where K goes on the curve. K = p², with p at x = 380 and K at height 100. */
const onK = (x: number): P => [x, 230 - 100 * ((x - 130) / 250) ** 2];
const kUp = figure(
  "Kinetic energy against momentum: momentum goes from p to 1.2p and K climbs the curve to 1.44K.",
  280,
  line([122, 230], [500, 230]),
  line([130, 240], [130, 30]),
  line([130, 130], [380, 130], { dashed: true }),
  line([380, 130], [380, 230], { dashed: true }),
  line([130, 86], [430, 86], { dashed: true, step: 2 }),
  line([430, 86], [430, 230], { dashed: true, step: 2 }),
  Array.from({ length: 32 }, (_, i) => line(onK(130 + i * 10), onK(140 + i * 10), { ink: 0, step: 1 })),
  circle(380, 130, 7, { fill: 2, step: 1 }),
  circle(430, 86, 7, { fill: 2, step: 2 }),
  words(122, 130, "K", { side: "end" }),
  words(122, 86, "1.44K", { side: "end", step: 2 }),
  words(380, 252, "p"),
  words(440, 252, "1.2p", { step: 2 }),
);

/** 6 kg and 1.5 kg with the same K. */
const sameK = graph("Kinetic energy against momentum for 1.5 kg and 6 kg: at the same K the 6 kg body has twice the momentum.", {
  from: 0,
  to: 5.6,
  low: -0.8,
  high: 8,
  curves: [{ f: (p) => p * p / 2, says: "1.5 kg" }, { f: (p) => (p <= 4.6 ? p * p / 8 : NaN), says: "6 kg" }],
  level: [2],
  dots: [[2, 2, ""], [4, 2, ""]],
  across: [[2, "p"], [4, "2p"]],
  up: [[2, "K"]],
});

const threeBodies = (a: string, b: string, c: string) => train([a, b, c], "F", { tensions: ["T₂", "T₁"] });

export const CET_PHYSICS_LAWS_OF_MOTION = chapter(
  { exam: "MHT-CET", subject: "Physics", chapter: "Laws of Motion", slug: "cet-physics-laws-of-motion" },
  [
    {
      title: "Forces, lifts and joined blocks",
      goal: "Use F = ma for lifts, pushed blocks, pulleys and strings.",
      recall: [
        ask("Push a trolley", "A 2 kg trolley gets a net force of 6 N. What is its acceleration?", r`$a = \dfrac{F}{m} = 3\ \text{m s}^{-2}$, along the force.`, undefined, forces([[0, 6, "6 N"]], { ground: true, name: "2 kg" })),
        ask("A still book", "A book rests on a table. What is the net force on it?", "Zero. The table pushes up as hard as gravity pulls down.", undefined, after(forces([[90, 50, "N"], [270, 50, "mg"]], { ground: true }))),
      ],
      basic: [
        ask("Where does F = ma work?", "You are in a bus. A bag on the floor slides back with no push. Is the bus speeding up or steady?", "Speeding up. In a steady bus, nothing slides by itself.", undefined, after(figure("A bus speeding up, and the bag inside seeming to slide back.", 190, box(90, 40, 320, 100), circle(150, 150, 14, { fill: 2 }), circle(350, 150, 14, { fill: 2 }), box(220, 108, 44, 32, { fill: 0 }), arrow([430, 90], [530, 90], { step: 1 }), words(480, 60, "bus", { step: 1 }), arrow([215, 124], [140, 124], { step: 2, ink: 1 }), words(170, 100, "bag", { step: 2 })))),
        idea("Inertial frames", r`\sum \vec F = m\vec a`, ["An inertial frame does not accelerate.", "At rest or steady velocity: inertial.", "Taking off, stopping, going round: not inertial.", "Gravity acts with no contact. Friction and push need contact."]),
        q("ca01af97-1ac7-4b6c-a4e8-4043eee0edea"),
        q("0aa9c07f-74ae-4e2c-bd3a-b11c8ebe61d6", after(figure("The three parts of the force: 4 along x, −2 along y, 3 along z, with size √29.", 260, line([200, 180], [420, 180]), line([200, 180], [200, 30]), line([200, 180], [120, 240]), arrow([200, 180], [360, 180], { step: 1 }), arrow([360, 180], [360, 220], { step: 2 }), arrow([360, 220], [305, 250], { step: 3 }), words(280, 160, "4 N", { step: 1 }), words(402, 200, "−2 N", { step: 2 }), words(390, 250, "3 N", { step: 3 }), words(440, 100, "|F| = √29 N", { step: 3 }))), { faster: r`Use sizes only: $v = \dfrac{|F|\,t}{m} = \dfrac{\sqrt{29} \times 10}{5} = 2\sqrt{29}$.` }),
      ],
      build: [
        ask("Lift going up", "A lift starts upward. Do you feel heavier or lighter?", "Heavier. The floor must push more than mg to speed you up.", undefined, after(oneLift("up", 120, "a up", "N"))),
        idea("Apparent weight", r`N = m(g + a) \text{ (a up)}, \quad N = m(g - a) \text{ (a down)}`, ["A scale reads N, the push on your feet.", "Use the direction of a, not of motion.", "Free fall, a = g: the scale reads 0.", "Lift cable, a up: T = m(g + a), m of the lift."], twoLifts),
        q("6644a428-0a83-477a-ab7e-07d8aaa98f87", after(oneLift("down", 44, "a = g/3", "20 N")), { trap: "30 N is the weight in a still lift, not the reading going up.", faster: r`Readings go as $(g-a) : (g+a) = 2 : 4$. So double 20 N.` }),
        q("25be303f-3f1b-4ac2-b9ba-e00a64f8c997", after(oneLift("down", 44, "a", "w₂")), { trap: r`$a = \dfrac{g}{3}$ comes from dividing by $w_2$. Divide by $w_1$.`, faster: r`$a = g\,\dfrac{w_1 - w_2}{w_1} = \dfrac{g}{4}$.` }),
        q("7645eda1-9f72-4e5b-91a6-a962fa4cc84d", weighed, { faster: "Up and down with the same a: the real weight is the average, (660 + 380)/2." }),
      ],
      exam: [
        idea("Joined bodies move as one", r`a = \dfrac{F_{\text{net}}}{m_{\text{total}}}`, ["First find a from all the masses together.", "Then cut out one body and use F = ma.", "A string pulls only what is behind it."], train([2, 3, 5], "F = 20 N", { tensions: ["T₁", "T₂"] })),
        q("3bd9325e-fde8-47c8-b26e-73304d5dfae9", after(figure("A 6 kg block pushed by 5 N with a 4 kg block in front of it.", 210, box(150, 70, 120, 80, { fill: 0 }), box(270, 90, 80, 60, { fill: 2 }), line([80, 150], [450, 150]), arrow([60, 110], [146, 110]), words(100, 85, "5 N"), words(210, 110, "6 kg"), words(310, 120, "4 kg"), words(300, 180, "a = 0.5", { step: 1 }))), { trap: "5 N is the push on the 6 kg block, not between the blocks.", faster: r`Far block's share: $\dfrac{4}{10} \times 5 = 2$ N.` }),
        q("60321fe0-f827-4843-92b5-ebb7bee094d7", after(threeBodies("2 kg", "8 kg", "12 kg")), { trap: "1 : 5 swaps the two strings. The string nearer F pulls more mass.", faster: "Tension is as the mass it drags: (2 + 8) : 2." }),
        q("42ec956f-c7c7-4003-b434-f1d387f6ebbe", pulley("hang", ["M", "M + m"], { tension: "T", accel: "a" }), { faster: "Test M = 0: the small mass falls freely, a = g. Only mg/(2M + m) gives g." }),
        challenge("664d0e0f-f634-44a2-8ddd-494e5e7260ed", after(figure("A block of mass M with a rope of mass M/2 pulled by F. The cut is at the middle of the rope.", 190, box(60, 60, 130, 90, { fill: 0 }), line([190, 105], [430, 105], { ink: 0 }), arrow([430, 105], [520, 105], { step: 1 }), line([310, 70], [310, 140], { dashed: true, step: 2 }), line([40, 150], [480, 150]), words(125, 105, "M"), words(250, 75, "M/4"), words(370, 75, "M/4"), words(500, 75, "F", { step: 1 }), words(310, 172, "T", { step: 2 }))), { trap: "The middle of the rope pulls the block and half the rope, not only the block.", faster: r`$T = F \times \dfrac{M + M/4}{M + M/2} = \dfrac{5F}{6}$.` }),
      ],
      close: [
        wrong("Sign in a lift", "Going up always means N = m(g + a).", "Only the direction of a matters. Going up but slowing down, a points down: N = m(g − a).", twoLifts),
        recap("Inertial frame: no acceleration.", "Lift: m(g + a) up, m(g − a) down.", "Joined bodies: find a together, then cut one out.", "Tension pulls the mass behind it."),
        ...homework("e9092beb-21fb-4f97-9112-2b111fe0f720", "92d70a84-9f07-4167-a702-f9b0accdd17f", "6d0369dd-d971-4c28-aca9-d26a1be240ff", "5666705b-57ca-4450-9020-9b76d271e152", "83371c8a-02e4-4578-ae01-fb714a03cb50"),
      ],
    },
    {
      title: "Momentum, impulse and collisions",
      goal: "Use p, K, impulse and e for bullets, balls and collisions.",
      recall: [
        ask("Find p and K", "A 2 kg body moves at 3 m/s. What are its momentum and kinetic energy?", r`$p = mv = 6\ \text{kg m s}^{-1}$, $K = \tfrac12 mv^2 = 9$ J.`, undefined, forces([[0, 3, "3 m/s"]], { ground: true, name: "2 kg" })),
      ],
      basic: [
        ask("Why jump on sand?", "Jumping on soft sand hurts less than on hard floor. Why?", "The sand makes the stop take longer, so the force is smaller. The change in momentum is the same. In NDA practice, 39 in 100 said the change is less.", undefined, after(figure("Two stops: a short hard one with a tall force, a long soft one with a low force. Both have the same area.", 210, line([40, 180], [530, 180]), box(100, 30, 40, 150, { fill: 0, step: 1 }), box(280, 130, 120, 50, { fill: 1, step: 2 }), words(120, 195, "hard", { step: 1 }), words(340, 195, "sand", { step: 2 }), words(200, 60, "big F", { step: 1 }), words(340, 100, "small F", { step: 2 })))),
        idea("Two links to learn", r`\vec J = \vec F\,\Delta t = \Delta \vec p, \qquad K = \dfrac{p^2}{2m}`, ["Impulse = change of momentum = area under F-t.", "Same K: heavier body has more p.", "Same p: lighter body has more K.", "p up by a factor k: K up by k²."], kOfP),
        q("b4a78344-e522-4236-93b2-8fc77af1b09d", after(kUp), { faster: r`$1.2^2 = 1.44$. So K rises 44%.` }),
        q("bee5ce93-bc60-4b67-9d51-9dd557e88dfe", after(sameK), { trap: "4 : 1 is the ratio of masses. Momentum goes as the square root." }),
        q("0d0dcc52-c818-44df-8ff8-149671713cba", after(figure("A ball comes at 8 m/s and leaves at 12 m/s the other way.", 190, box(430, 40, 24, 130, { fill: 2 }), circle(240, 100, 22, { fill: 0 }), arrow([130, 70], [220, 70], { step: 1 }), arrow([260, 130], [130, 130], { step: 2, ink: 1 }), words(175, 45, "8 m/s", { step: 1 }), words(195, 160, "12 m/s", { step: 2 }), words(320, 100, "120 g"), words(442, 20, "bat"))), { trap: "0.48 comes from 12 − 8. The ball turns back, so the speeds add." }),
      ],
      build: [
        idea("A stream of bullets or balls", r`F = n \times \Delta p_{\text{one}}`, ["n is the number each second.", "A bullet stopped or fired: Δp = mv.", "A ball bouncing back at the same speed: Δp = 2mv.", "Pressure = force ÷ area, area in m²."], gun("mv each", "F")),
        q("d37cbbf0-d836-4ec1-a988-392c0ef39464", rebound("100 balls in t s"), { trap: "100mv/t forgets the bounce. Each ball changes by 2mv." }),
        q("b4a18787-5476-4c18-89b7-186e1ee2de44", after(gun("40 g, 600 m/s", "168 N")), { faster: "One bullet carries 0.04 × 600 = 24. Then 168 ÷ 24 = 7." }),
        q("80c0d449-b6f7-429a-90f4-d8e1c9913b77", after(rebound("1000 balls each second")), { trap: "1 cm² is 10⁻⁴ m², and 1 g is 10⁻³ kg." }),
      ],
      exam: [
        idea("Restitution e", r`e = \dfrac{v_2 - v_1}{u_1 - u_2}`, ["Momentum is conserved in every collision.", "Kinetic energy is conserved only when e = 1.", "Equal masses, target at rest: v₂ = (1 + e)u/2.", "Hits a body at rest and stops: e = m/M."], collision([[1, 6, "m", "u = 6"], [1, 0, "m"]], [[1, 1.5, "m", "1.5"], [1, 4.5, "m", "4.5"]])),
        q("d2ade270-7dad-478d-a9c0-48bdb4a836c0", collision([[1, 6, "m", "V"], [2, 0, "2m"]], [[1, 0, "m", "at rest"], [2, 3, "2m", "v₂"]]), { faster: "First stops, so e = m/M = 1/2." }),
        q("29b6cb1b-e0b7-499e-92c6-845d805c6287", after(collision([[1, 9, "m", "3u"], [1, 0, "m"]], [[1, 1.5, "m", "v₁"], [1, 7.5, "m", "v₂"]])), { faster: r`Elastic, $e = 1$: the first stops, so the ratio is huge and positive. Only $\dfrac{1+e}{1-e}$.` }),
        q("a90636db-3cd9-48a6-b1e9-c2f3d84a6761", after(vectors([1, 0, "MV"], [6, 90, "6MV"], { sum: "3Mv" })), { trap: "Divide BOTH parts by the total mass 3M, not only y." }),
        challenge("3c7b6233-3017-4fed-b49d-5414bafdd0eb", after(collision([[1, 10, "A", "10"], [1, 0, "B"], [1, 0, "C"]], [[1, 2.5, "A", "2.5"], [1, 1.875, "B", "1.9"], [1, 5.625, "C", "5.6"]])), { trap: "10 m/s is the elastic case. Here e = 0.5.", faster: "Each hit passes on 0.75 of the speed: 10 × 0.75 × 0.75." }),
      ],
      close: [
        wrong("Forgetting the bounce", "A ball hits a wall at v and returns at v: Δp = mv.", "Its velocity turns round, so Δp = 2mv.", rebound("Δp = 2mv each")),
        recap("K = p²/2m.", "Impulse = area under F-t.", "Stream: force = number per second × Δp.", "e = separation speed ÷ approach speed."),
        ...homework("44dce20a-da0a-4b48-a3bb-292adeccb2e8", "ee860990-e995-49a7-9b9a-ed3329c2be52", "3e6ef9d6-c9f8-4253-8173-452bf1e3b468", "e9490b1e-0b7d-4f57-8816-751fe7f37ebe", "fe1ddfe7-3403-4c56-8a1b-8d310f789730", "6e07db24-a43b-4d42-923c-fbdcc1d84230"),
      ],
    },
    {
      title: "Balance, friction, power and circles",
      goal: "Balance forces and moments, stop a moving body, and find power and string tension.",
      recall: [
        ask("Two equal children", "Two children of equal weight sit on a see-saw 1 m and 2 m from the pivot. Which side goes down?", "The 2 m side. Its turning effect is larger.", undefined, after(seesaw([[-1, 30, "W"], [2, 30, "W"]]))),
      ],
      basic: [
        ask("Where is the balance?", "A 2 kg and a 1 kg mass sit 3 m apart. Where would you hold the rod to balance it?", "1 m from the 2 kg mass, nearer the heavy one.", undefined, after(seesaw([[0, 2, "2 kg"], [3, 1, "1 kg"]], { pivot: 1, ends: [-0.4, 3.4] }))),
        idea("Balance and centre of mass", r`\sum \vec F = 0, \; \sum \tau = 0, \quad x_{cm} = \dfrac{m_1 x_1 + m_2 x_2}{m_1 + m_2}`, ["Moment = force × perpendicular distance.", "Take moments about the force you do not want.", "The centre of mass sits nearer the heavier body."], seesaw([[-2, 30, "30 N"], [3, 20, "20 N"]])),
        q("27aab9a1-4475-40e5-a003-3b76dcd6d44d", after(seesaw([[20, 20, "w = ?"], [74, 25, "25 g"]], { pivot: 50, ends: [10, 90], unit: "cm" })), { trap: "Measure from the wedge at 50 cm: 30 cm and 24 cm, not 20 and 74." }),
        q("abf887d2-738a-4ca0-983a-bc4b81fe5021", after(seesaw([[0, 2, "2 g"], [9, 4, "4 g"]], { pivot: 6, ends: [-1, 10], unit: "cm" })), { trap: "3 cm from A is nearer the light end. The centre leans to the 4 g." }),
        q("8b8dadbc-bce2-4690-9c12-3954a30636e1", sideways, { trap: "F sin θ is upside down. The level part of T is T sin θ, and it equals F." }),
      ],
      build: [
        ask("Only friction", "A sliding box slows by 2 m/s². Take g = 10. What is μ?", r`$\mu g = a$, so $\mu = 0.2$.`, undefined, after(forces([[90, 50, "N"], [270, 50, "mg"], [180, 12, "f"]], { ground: true }))),
        idea("Stopping and power", r`v^2 = u^2 - 2as, \qquad P = \vec F \cdot \vec v`, ["Only friction, level ground: a = μg.", "v² falls evenly with distance.", "Power at an instant: F·v at that instant.", "From rest: v = ∫(F/m) dt."], vSquared),
        q("37afba07-e29d-4176-9035-29d129f47787", after(forces([[90, 50, "N"], [270, 50, "mg"], [180, 8, "μmg"]], { ground: true, name: "1 kg" })), { faster: r`$\mu = \dfrac{u}{gt} = \dfrac{4}{10 \times 5} = 0.08$.` }),
        q("0da88624-a19c-43df-9c3c-f1fb920755e2", target, { faster: "v² lost 3/4 in 30 cm, so the last 1/4 needs 10 cm." }),
        q("fc035fc9-6aab-409e-b34a-466e4fef3758", after(figure("At t = 2: the force has parts 2 and 12, the velocity parts 2 and 8.", 240, line([80, 190], [480, 190]), line([80, 190], [80, 20]), arrow([80, 190], [108, 22], { step: 1 }), arrow([80, 190], [108, 78], { step: 2, ink: 1 }), words(125, 28, "F = 2i + 12j", { side: "start", step: 1 }), words(125, 84, "v = 2i + 8j", { side: "start", step: 2 }), words(240, 150, "P = 4 + 96", { side: "start", step: 3 })))),
      ],
      exam: [
        idea("Vertical circle", r`T_{\text{bottom}} - T_{\text{top}} = 6mg`, ["Net force to the centre is mv²/r.", "Released from level: bottom T = 3mg.", "Full circle: v² at bottom = v² at top + 4gr."], verticalCircle({ top: "T top", bottom: "T bottom", tension: true })),
        q("6d6cec89-a9de-4c1f-b752-906726ae3336", after(verticalCircle({ bottom: "v² = 2gL", angle: 90, radius: "L" })), { trap: "mg forgets that the bob is moving in a circle." }),
        ask("Ratio of tensions", "A stone on a 1.2 m string goes round a vertical circle. Bottom tension is 4 times top tension. Speed at the top? (g = 10)", r`$T_b - T_t = 6mg$ and $T_b = 4T_t$, so $T_t = 2mg$. Then $\dfrac{mv^2}{l} = 3mg$, $v^2 = 36$, $v = 6\ \text{m s}^{-1}$.`, undefined, verticalCircle({ top: "T top, v = ?", bottom: "T = 4 × top", radius: "1.2 m", tension: true })),
        q("f23940d5-d1e8-49f0-a105-ced410b687d7", after(knot), { trap: "60° would hold up only Mg, not √2 Mg." }),
        challenge("1d35edf0-1f25-4d81-abb5-fb0a9ff997bb", after(rods), { trap: "Give each rod a mass in the ratio of its length, 2 : 1." }),
      ],
      close: [
        wrong("Side to top tension", "In a vertical circle, T(side) − T(top) = mg.", "It is 3mg. In Maharashtra HSC practice, 33 in 100 chose mg.", verticalCircle({ top: "T top", side: "T side", tension: true })),
        recap("Moments about the support you do not want.", "v² = u² − 2as for stopping.", "Power now = F · v now.", "Vertical circle: 6mg between bottom and top."),
        ...homework("c81ee95c-9782-419e-b08b-ab651fe29d0a", "73bee884-a0fa-4547-881e-1e9c7c357c00", "b964aa07-fa7e-4036-a321-191dc7f8ba01", "d30ce85f-cd2d-4c50-ab30-01c3455f3b44", "5ebe6b4b-d789-48be-9964-2a9a4633df97", "44831467-d3d0-4d74-81fb-2bda5e53d198"),
      ],
    },
  ],
);
