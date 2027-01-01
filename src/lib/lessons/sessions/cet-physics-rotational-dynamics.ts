import { clock, figure, line, circle, poly, words } from "../figures";
import { banked, conical, perpendicular, slope, spin, torque, turn, verticalCircle } from "../mechanicsFigures";
import { withAnswer as after } from "../pictures";
import type { Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type P = [number, number];
const ellipse = (x: number, y: number, a: number, b: number): P[] =>
  Array.from({ length: 49 }, (_, i) => [x + a * Math.cos((i * Math.PI) / 24), y + b * Math.sin((i * Math.PI) / 24)]);
const arrow = (a: P, b: P, look: { step?: number; ink?: number } = {}): Shape[] => {
  const d = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const wing = (turnBy: number): P => [b[0] - 14 * Math.cos(d + turnBy), b[1] - 14 * Math.sin(d + turnBy)];
  return [line(a, b, { ink: 0, ...look }), poly([b, wing(0.45), wing(-0.45)], { fill: look.ink === 1 ? "orange" : "blue", step: look.step })];
};
const ball = (x: number, y: number, size: number, step?: number) => circle(x, y, size, { fill: 0, step });
/** An axis standing in the picture, thick and in the second colour. */
const axis = (a: P, b: P, step?: number) => line(a, b, { ink: 1, step });

/** Two points on one spinning disc, at radii in the ratio a : b. */
const twoRadii = (a: number, b: number, first: string, second: string) => {
  const c: P = [200, 160];
  const ra = (130 * a) / Math.max(a, b);
  const rb = (130 * b) / Math.max(a, b);
  return figure(
    `Two points going round the same centre on circles of radius ${first} and ${second}, in the same time.`,
    320,
    circle(c[0], c[1], ra), circle(c[0], c[1], rb), circle(c[0], c[1], 4),
    line(c, [c[0] + ra, c[1]], { dashed: true }), line(c, [c[0], c[1] - rb], { dashed: true }),
    ball(c[0] + ra, c[1], 12, 1), ball(c[0], c[1] - rb, 12, 2),
    words(370, 110, first, { side: "start", step: 1 }), words(370, 170, second, { side: "start", step: 2 }),
    words(370, 230, "same T, same ω", { side: "start", bold: true, step: 3 }),
  );
};

/** A dial cut into the angle turned in each second from rest: 1 : 3 : 5 : 7. */
const seconds = (count: number, says: string) => {
  const parts = Array.from({ length: count }, (_, i) => 2 * i + 1);
  const total = count * count;
  let done = 0;
  const shapes: Shape[] = [];
  parts.forEach((n, i) => {
    shapes.push({ type: "sector", x: 160, y: 160, r: 140, from: done / total, to: (done + n) / total, fill: i % 3, step: i + 1 });
    done += n;
    shapes.push(words(340, 70 + i * 50, `second ${i + 1}: ${n} part${n > 1 ? "s" : ""}`, { side: "start", step: i + 1 }));
  });
  return figure(says, 320, shapes, circle(160, 160, 140));
};

/** Speeds before and after a fan slows: equal steps of ω² for equal angle. */
const fanSlows = (turnsSoFar: number, left: number) =>
  figure(
    `A line of rotations: ω² falls evenly with the angle turned, from ω₀² down to (ω₀/3)² after ${turnsSoFar} rotations, then to zero.`,
    300,
    line([60, 30], [60, 250]), line([60, 250], [520, 250]),
    line([60, 60], [60 + (turnsSoFar + left) * 15, 250], { ink: 0, step: 1 }),
    line([60 + turnsSoFar * 15, 250], [60 + turnsSoFar * 15, 250 - 190 / 9], { dashed: true, step: 2 }),
    words(80, 45, "ω₀²", { side: "start" }),
    words(68 + turnsSoFar * 15, 192, "ω₀²/9", { side: "start", step: 2 }),
    words(60 + turnsSoFar * 7.5, 275, `${turnsSoFar} turns`, { step: 2 }),
    words(60 + (turnsSoFar + left / 2) * 15, 275, "?", { bold: true, step: 3 }),
    words(420, 60, "ω² against angle"),
  );

/** Radial (to the centre) and tangential acceleration at one point of a circle, to scale. */
const both = (at: number, ac: number, says: [string, string, string]) => {
  const c: P = [220, 180];
  const p: P = [c[0] + 130, c[1]];
  const k = 110 / Math.max(at, ac);
  const t: P = [p[0], p[1] - at * k];
  const n: P = [p[0] - ac * k, p[1]];
  const net: P = [n[0], t[1]];
  return figure(
    `A particle on a circle: ${says[0]} along the tangent, ${says[1]} to the centre, and their sum ${says[2]}.`,
    330,
    circle(c[0], c[1], 130), circle(c[0], c[1], 4),
    arrow(p, t, { step: 1 }), arrow(p, n, { ink: 1, step: 2 }),
    line(t, net, { dashed: true, step: 3 }), line(n, net, { dashed: true, step: 3 }), arrow(p, net, { step: 3 }),
    ball(p[0], p[1], 10),
    words(p[0] + 14, p[1] - at * k * 0.6, says[0], { side: "start", step: 1 }),
    words(p[0] - ac * k * 0.55, p[1] + 28, says[1], { step: 2 }),
    words(net[0] - 10, net[1] - 20, says[2], { step: 3 }),
  );
};

/** A hill or a dip in the road with a car at the top or bottom. */
const bridge = () => {
  const arc = (y: number, x1: number): P[] => Array.from({ length: 25 }, (_, i) => [x1 + i * 20, y + ((i - 12) * (i - 12)) * 0.6]);
  return figure(
    "A car at the highest point of a convex bridge: weight down, normal force up, the centre of the curve below.",
    330,
    { type: "line", at: arc(150, 40), ink: 0 },
    poly([[250, 112], [310, 112], [310, 142], [250, 142]], { fill: 2 }),
    circle(262, 143, 8), circle(298, 143, 8),
    arrow([280, 112], [280, 40], { step: 1 }), arrow([280, 150], [280, 250], { ink: 1, step: 2 }),
    words(296, 55, "N", { side: "start", step: 1 }), words(296, 240, "mg", { side: "start", step: 2 }),
    words(280, 305, "centre is below", { step: 3 }),
  );
};

/** A smooth cone, vertex down, with a particle on a level circle at height h. */
const funnel = () =>
  figure(
    "A conical funnel with its vertex down. A particle goes round a level circle of radius R at height h above the vertex.",
    330,
    line([280, 300], [110, 40]), line([280, 300], [450, 40]),
    { type: "line", at: ellipse(280, 40, 170, 24) },
    { type: "line", at: ellipse(280, 142, 103, 18), dashed: true },
    ball(383, 142, 12),
    line([280, 142], [383, 142], { dashed: true, step: 1 }), words(330, 122, "R", { step: 1 }),
    line([280, 142], [280, 300], { dashed: true, step: 2 }), words(262, 230, "h", { side: "end", step: 2 }),
    arrow([383, 142], [305, 91], { step: 3 }), words(285, 85, "N", { side: "end", step: 3 }),
    arrow([383, 154], [383, 235], { ink: 1, step: 3 }), words(398, 225, "mg", { side: "start", step: 3 }),
  );

/** A mass whirled on a spring on a smooth table. */
const springTurn = () => {
  const coil: P[] = Array.from({ length: 21 }, (_, i) => [200 + i * 9, i === 0 || i === 20 ? 170 : 170 + (i % 2 ? -10 : 10)]);
  return figure(
    "A body on a spring going round a level circle: natural length L plus extension x.",
    330,
    circle(200, 170, 180 > 150 ? 150 : 180), circle(200, 170, 5),
    { type: "line", at: coil.map(([x, y]) => [200 + ((x - 200) * 150) / 180, y]), ink: 0 },
    ball(350, 170, 14),
    words(275, 210, "L + x", { step: 1 }),
    words(380, 100, "spring pull kx", { side: "start", step: 2 }),
    words(380, 240, "= mω²(L + x)", { side: "start", step: 3 }),
  );
};

/** Point masses at the corners of a square, drawn with side b. */
const squareMasses = (names: [string, string, string, string], says: string, axisAt: "centre" | "D", side = "b") => {
  const at: P[] = [[150, 60], [370, 60], [370, 280], [150, 280]];
  const o: P = axisAt === "centre" ? [260, 170] : [150, 280];
  return figure(
    says,
    340,
    poly(at),
    at.map(([x, y], i) => ball(x, y, 12 + (names[i].length > 1 ? 4 : 0), 1)),
    at.map(([x, y], i) => words(x < 260 ? x - 26 : x + 26, y, names[i], { side: x < 260 ? "end" : "start", step: 1 })),
    circle(o[0], o[1], 7, { fill: "orange", step: 2 }),
    at.map((p) => line(o, p, { dashed: true, step: 3 })),
    words(260, 40, side, {}),
  );
};

/** Two thin rods: one turned about its middle, one about an end. */
const rodTwice = () =>
  figure(
    "The same rod of length L twice: first with the axis through its middle, then through one end.",
    300,
    line([100, 80], [460, 80], { ink: 0 }), axis([280, 40], [280, 120], 1),
    line([100, 210], [460, 210], { ink: 0 }), axis([100, 170], [100, 250], 2),
    words(280, 140, "k = L/√12", { step: 1 }), words(280, 275, "k = L/√3", { step: 2 }),
  );

/** A wheel slowing evenly from 600 rpm to rest in half a minute. */
const slowsDown = () =>
  figure(
    "Angular speed against time: a straight line falling from 600 rpm to zero in 30 seconds.",
    300,
    line([60, 30], [60, 250]), line([60, 250], [520, 250]),
    line([60, 70], [460, 250], { ink: 0, step: 1 }),
    words(80, 55, "600 rpm", { side: "start" }),
    words(460, 275, "30 s", { step: 2 }),
    words(400, 70, "ω against time"),
  );

/** A sphere with its diameter axis and a parallel axis one third of a radius away, to scale. */
const sphereThird = () =>
  figure(
    "A solid sphere with an axis through its centre and a parallel axis R/3 from the centre.",
    360,
    circle(240, 170, 120, { fill: 0 }), circle(240, 170, 4),
    axis([240, 30], [240, 310]),
    line([240, 170], [120, 170], { dashed: true }), words(180, 150, "R"),
    axis([280, 30], [280, 310], 1),
    line([240, 315], [280, 315], { step: 2 }), words(260, 338, "R/3", { step: 2 }),
  );

/** A disc with its own axis and parallel axes midway and at the rim, to scale. */
const discThreeAxes = () =>
  figure(
    "A disc with an axis through its centre, and parallel axes midway to the rim and at the rim.",
    360,
    { type: "poly", at: ellipse(220, 170, 160, 50), fill: 0 },
    axis([220, 40], [220, 330]), axis([300, 40], [300, 330], 1), axis([380, 40], [380, 330], 2),
    line([220, 260], [300, 260], { step: 1 }), words(260, 245, "R/2", { step: 1 }),
    line([220, 310], [380, 310], { step: 2 }), words(340, 295, "R", { step: 2 }),
  );

/** Discs drawn flat, with radii to scale. */
const discs = (a: number, b: number, names: [string, string], says: string, hollow = false) => {
  const k = 90 / Math.max(a, b);
  return figure(
    says,
    300,
    circle(150, 150, a * k, hollow ? {} : { fill: 0 }), circle(400, 150, b * k, hollow ? {} : { fill: 1 }),
    line([150, 150], [150 + a * k, 150], { dashed: true }), line([400, 150], [400 + b * k, 150], { dashed: true }),
    words(150, 270, names[0], { step: 1 }), words(400, 270, names[1], { step: 2 }),
  );
};

/** A straight wire bent into a ring. */
const bend = (turnsAbout: "diameter" | "tangent") =>
  figure(
    `A straight wire of length L is bent into a ring of radius R = L/2π; the axis is a ${turnsAbout} of the ring.`,
    330,
    line([60, 40], [500, 40], { ink: 0 }), words(280, 20, "length L"),
    arrow([280, 55], [280, 100], { step: 1 }),
    { type: "circle", x: 280, y: 200, r: 75, step: 1 },
    axis(turnsAbout === "diameter" ? [280, 105] : [355, 105], turnsAbout === "diameter" ? [280, 300] : [355, 300], 2),
    line([280, 200], [227, 147], { dashed: true, step: 3 }),
    words(232, 185, "R", { step: 3 }),
    words(440, 200, "2πR = L", { side: "start", step: 3 }),
  );

/** One solid body melted and made into another. */
const recast = () =>
  figure(
    "A flat disc of radius R and thickness R/6 is melted and made into a solid sphere of radius r.",
    290,
    { type: "line", at: ellipse(140, 120, 110, 30), ink: 0 },
    line([30, 120], [30, 138]), line([250, 120], [250, 138]),
    { type: "line", at: ellipse(140, 138, 110, 30).slice(0, 25) },
    words(140, 200, "radius R, t = R/6"),
    arrow([280, 125], [340, 125], { step: 1 }),
    circle(435, 125, 55, { fill: 0, step: 2 }),
    words(435, 215, "radius r", { step: 2 }),
    words(280, 265, "same volume, same mass", { bold: true, step: 3 }),
  );

/** A sphere melted into a flat disc, each with its axis. */
const sphereToDisc = () =>
  figure(
    "A solid sphere about its diameter becomes a disc about an axis through its edge, normal to its face.",
    300,
    circle(110, 140, 60, { fill: 0 }), axis([110, 50], [110, 230]), words(110, 255, "I, radius R"),
    arrow([200, 140], [260, 140], { step: 1 }),
    { type: "line", at: ellipse(390, 150, 100, 32), ink: 0, step: 1 },
    axis([490, 50], [490, 240], 2), words(390, 255, "same I, radius r", { step: 2 }),
  );

/** Spheres in a row: centres `gap` apart, the axis through the first centre. */
const twoSpheres = (R: number, gap: number, ball1: string, gapSays: string) => {
  const k = 260 / (gap + R);
  const size = Math.max(22, R * k);
  const a: P = [130, 150];
  const b: P = [130 + gap * k, 150];
  return figure(
    `Two spheres of radius ${ball1} on a light rod, centres ${gapSays} apart, axis through one centre.`,
    290,
    line(a, b), ball(a[0], a[1], size), ball(b[0], b[1], size),
    axis([a[0], 40], [a[0], 245], 1),
    words((a[0] + b[0]) / 2, 120, gapSays, { step: 2 }),
    words(b[0], 260, "own I + Md²", { step: 3 }),
    words(a[0], 265, "own I", { step: 3 }),
  );
};

/** Four spheres at the corners of a square, axis along a diagonal. */
const diagonalSpheres = () =>
  figure(
    "Four spheres at the corners of a square of side 4 cm. The axis is a diagonal: two spheres sit on it, two are off it.",
    340,
    poly([[190, 60], [390, 60], [390, 260], [190, 260]]),
    axis([160, 290], [420, 30], 1),
    ball(390, 60, 22), ball(190, 260, 22), ball(190, 60, 22), ball(390, 260, 22),
    line([190, 60], [290, 160], { dashed: true, step: 2 }), line([390, 260], [290, 160], { dashed: true, step: 2 }),
    words(290, 35, "4 cm"),
    words(150, 110, "d = 2√2", { side: "end", step: 2 }),
    words(280, 315, "two on the axis, two at d", { step: 3 }),
  );

/** A square frame of four rods with the axis along one side or through the centre. */
const frame = (kind: "centre" | "side") =>
  kind === "centre"
    ? figure(
        "A square frame of four rods. The axis passes through its centre, normal to the frame; each rod's middle is L/2 away.",
        330,
        poly([[170, 60], [390, 60], [390, 280], [170, 280]], { ink: 0 }),
        circle(280, 170, 7, { fill: "orange", step: 1 }),
        line([280, 170], [390, 170], { dashed: true, step: 2 }), words(335, 148, "L/2", { step: 2 }),
        words(280, 40, "rod: M, L"), words(280, 310, "4 rods, all alike", { step: 3 }),
      )
    : figure(
        "A square frame ABCD. The axis runs along side AB: AB is on it, AD and BC stick out from it, CD is a distance l away.",
        340,
        poly([[170, 60], [390, 60], [390, 260], [170, 260]], { ink: 0 }),
        axis([90, 260], [470, 260], 1),
        words(160, 285, "A"), words(400, 285, "B"), words(400, 45, "C"), words(160, 45, "D"),
        words(280, 290, "AB: 0", { step: 1 }),
        words(150, 160, "ml²/3", { side: "end", step: 2 }), words(410, 160, "ml²/3", { side: "start", step: 2 }),
        words(280, 40, "CD: ml²", { step: 3 }),
      );

/** A disc with a hole of half its radius touching the centre. */
const holed = () =>
  figure(
    "A disc of radius R with a round hole of diameter R whose edge passes through the centre.",
    320,
    circle(220, 160, 140, { fill: 0 }), circle(290, 160, 70, { fill: "white", step: 1 }),
    circle(220, 160, 6, { fill: "orange" }), circle(290, 160, 4, { step: 1 }),
    line([220, 160], [290, 160], { dashed: true, step: 2 }), words(255, 138, "R/2", { step: 2 }),
    words(390, 70, "hole: R/2", { side: "start", step: 1 }),
    words(390, 240, "mass M/4", { side: "start", step: 3 }),
  );

/** A disc set down on a spinning one about the same axis. */
const stacked = (lower: string, upper: string, before: string, later: string, rings = false) =>
  figure(
    `A disc spinning about an upright axis (${lower}); a second one (${upper}) is placed on it and both turn together.`,
    330,
    axis([200, 40], [200, 300]),
    { type: "poly", at: ellipse(200, 230, 140, 30), fill: rings ? undefined : 0 },
    { type: "poly", at: ellipse(200, 160, 140, 30), fill: rings ? undefined : 1, step: 1, away: [0, -90] },
    words(360, 230, lower, { side: "start" }), words(360, 160, upper, { side: "start", step: 1 }),
    words(360, 280, before, { side: "start" }), words(360, 100, later, { side: "start", step: 2 }),
  );

/** A door seen from above: hinge, width, push at the edge or nearer the hinge. */
const door = () =>
  figure(
    "A door 1.2 m wide seen from above. 1 N at the free end gives the same turning as a bigger force 0.2 m from the hinge.",
    300,
    circle(60, 150, 9, { fill: "black" }), line([60, 150], [480, 150], { ink: 0 }),
    arrow([480, 205], [480, 158], { step: 1 }), words(465, 200, "1 N", { side: "end", step: 1 }),
    arrow([130, 260], [130, 158], { ink: 1, step: 2 }), words(148, 240, "F = ?", { side: "start", step: 2 }),
    words(300, 130, "1.2 m"), words(95, 125, "0.2 m", { step: 2 }),
  );

/** A force on the rim of a disc, along the tangent. */
const rim = (radius: string, says: string) =>
  figure(
    `A disc of radius ${radius} with a force ${says} along the tangent at its rim.`,
    320,
    circle(240, 170, 120, { fill: 0 }), circle(240, 170, 6, { fill: "black" }),
    line([240, 170], [240, 50], { dashed: true }), words(225, 115, radius, { side: "end" }),
    arrow([240, 50], [420, 50], { ink: 1, step: 1 }), words(430, 50, says, { side: "start", step: 1 }),
    words(420, 190, "τ = FR = Iα", { side: "start", step: 2 }),
  );

/** Vectors r, F and r × F on a slanted plane. */
const crossing = () =>
  figure(
    "The position vector r from the origin, the force F at its tip, and the torque r × F at right angles to both.",
    320,
    poly([[60, 260], [360, 260], [480, 170], [180, 170]], { dashed: true }),
    arrow([180, 230], [330, 230], {}), words(255, 250, "r"),
    arrow([330, 230], [400, 185], { ink: 1, step: 1 }), words(420, 195, "F", { side: "start", step: 1 }),
    arrow([180, 230], [180, 60], { step: 2 }), words(195, 75, "τ = r × F", { side: "start", bold: true, step: 2 }),
    circle(180, 230, 6, { fill: "black" }),
  );

/** Arms out, arms in: I down to 75 %, ω up. */
const turntable = () =>
  figure(
    "A man on a turntable twice: arms out with moment of inertia I, arms folded with 0.75 I.",
    320,
    [140, 400].flatMap((x, i): Shape[] => {
      const reach = i ? 30 : 90;
      return [
        circle(x, 80, 25, { step: i }), line([x, 105], [x, 200], { ink: 0, step: i }),
        line([x - reach, 140], [x + reach, 140], { ink: 0, step: i }),
        { type: "line", at: ellipse(x, 220, 80, 18), step: i },
      ];
    }),
    words(140, 270, "I, ω"), words(400, 270, "0.75 I, ω'", { step: 1 }),
    words(270, 300, "L stays the same", { bold: true, step: 2 }),
  );

/** A hanging or standing rod at its two places, with how far its middle moves. */
const falling = () =>
  figure(
    "A rod hinged at the bottom stands upright, then lies flat on the ground. Its middle comes down by l/2.",
    330,
    line([60, 290], [500, 290]),
    line([140, 290], [140, 40], { ink: 0 }), line([140, 290], [390, 290], { ink: 1, step: 1 }),
    { type: "line", at: Array.from({ length: 13 }, (_, i): P => [140 + 250 * Math.sin((i * Math.PI) / 24), 290 - 250 * Math.cos((i * Math.PI) / 24)]), dashed: true, step: 1 },
    circle(140, 165, 9, { fill: "black", step: 2 }), circle(265, 290, 9, { fill: "black", step: 2 }),
    line([140, 165], [210, 165], { dashed: true, step: 2 }), words(225, 165, "l/2 high", { side: "start", step: 2 }),
    circle(140, 290, 8), words(100, 40, "l", { side: "end" }),
  );

/** A rod swinging from its end: lowest place and highest place. */
const swing = () => {
  const p: P = [260, 40];
  const end = (deg: number): P => [p[0] + 240 * Math.sin((deg * Math.PI) / 180), p[1] + 240 * Math.cos((deg * Math.PI) / 180)];
  const mid = (deg: number): P => [(p[0] + end(deg)[0]) / 2, (p[1] + end(deg)[1]) / 2];
  return figure(
    "A rod swinging from one end: at the bottom it turns fastest; at the highest place its middle has risen by h.",
    330,
    circle(p[0], p[1], 7, { fill: "black" }),
    line(p, end(0), { ink: 0 }), line(p, end(50), { ink: 1, step: 1 }),
    circle(mid(0)[0], mid(0)[1], 8, { fill: "black" }), circle(mid(50)[0], mid(50)[1], 8, { fill: "black", step: 1 }),
    line(mid(0), [400, mid(0)[1]], { dashed: true, step: 2 }), line(mid(50), [400, mid(50)[1]], { dashed: true, step: 2 }),
    line([390, mid(50)[1]], [390, mid(0)[1]], { step: 2 }), words(410, (mid(0)[1] + mid(50)[1]) / 2, "h", { side: "start", step: 2 }),
    words(250, 310, "ω", { side: "end", bold: true }),
  );
};

/** Bars: the moving and spinning shares of a rolling body's energy. */
const shares = (list: [name: string, move: number, spin: number][]) =>
  figure(
    list.map(([n, m, s]) => `${n}: ${m} parts moving, ${s} parts spinning.`).join(" "),
    60 + list.length * 80,
    list.flatMap(([name, move, spinning], i): Shape[] => {
      const y = 30 + i * 80;
      const k = 300 / (move + spinning);
      return [
        words(20, y + 20, name, { side: "start", step: i + 1 }),
        poly([[130, y], [130 + move * k, y], [130 + move * k, y + 40], [130, y + 40]], { fill: 0, step: i + 1 }),
        poly([[130 + move * k, y], [430, y], [430, y + 40], [130 + move * k, y + 40]], { fill: 1, step: i + 1 }),
        words(130 + (move * k) / 2, y + 20, `${move}`, { step: i + 1 }),
        ...(spinning ? [words(430 - (spinning * k) / 2, y + 20, `${spinning}`, { step: i + 1 })] : []),
      ];
    }),
    words(280, 40 + list.length * 80, "moving : spinning", { step: list.length }),
  );

/** Two ratios as squares in rows: 1 and 3 for L, then 1 and 9 for I. */
const squared = () =>
  figure(
    "Angular momenta in the ratio 1 to 3; moments of inertia are their squares, 1 to 9.",
    290,
    words(20, 50, "L₁ : L₂", { side: "start" }),
    [1, 3].flatMap((n, i): Shape[] => Array.from({ length: n }, (_, j) => poly([[150 + i * 80 + j * 40, 30], [184 + i * 80 + j * 40, 30], [184 + i * 80 + j * 40, 64], [150 + i * 80 + j * 40, 64]], { fill: i }))),
    words(20, 160, "I₁ : I₂", { side: "start", step: 1 }),
    poly([[150, 143], [184, 143], [184, 177], [150, 177]], { fill: 0, step: 1 }),
    Array.from({ length: 9 }, (_, j) => {
      const x = 230 + (j % 3) * 36;
      const y = 109 + Math.floor(j / 3) * 36;
      return poly([[x, y], [x + 32, y], [x + 32, y + 32], [x, y + 32]], { fill: 1, step: 1 });
    }),
    words(280, 260, "equal K: I goes as L²", { step: 2 }),
  );

/** MHT-CET Physics, Rotational Dynamics. From /notes/mht-cet-physics/rotational-dynamics and the past papers. */
export const CET_PHYSICS_ROTATIONAL_DYNAMICS = chapter(
  { exam: "MHT-CET", subject: "Physics", chapter: "Rotational Dynamics", slug: "cet-physics-rotational-dynamics" },
  [
    {
      title: "Going round: angles and accelerations",
      goal: "Use ω = 2π/T, the equations of angular motion and the two accelerations.",
      recall: [
        ask("Revolutions", "A wheel makes 2 revolutions each second. What is $\\omega$?", "$\\omega = 2\\pi \\times 2 = 4\\pi$ rad/s.", undefined, turn({ speed: "v", force: "to centre", radius: "r" })),
      ],
      basic: [
        q("8293578c-a0d5-4064-98c2-c043d6f29b34", clock([[3, 0], [4, 0]]), { trap: r`$\frac{\pi}{43200}$ is one turn in 24 hours. The dial has 12 hours.` }),
        idea("Speed and angular speed", r`\omega = \frac{2\pi}{T} = 2\pi n, \quad v = \omega r, \quad a_c = \omega^2 r`, ["One full turn is $2\\pi$ radians.", "Same body, same $\\omega$ for every point.", "Bigger radius, bigger $v$ and $a_c$."], turn({ speed: "v = ωr", force: "ω²r", radius: "r" })),
        q("020c6b44-0d75-4cfa-ba6f-1f4f249a6cdb", twoRadii(2, 1, "radius R", "radius r"), { trap: "The 10 kg and 5 kg play no part. Only the radius matters." }),
        q("cd5b241f-3f0e-4d02-bd00-8c38db929028", after(turn({ speed: "v = ?", force: "ω²r", radius: "π/2 m" })), { faster: r`$v = 2\pi n r$ with $n = \frac{x}{t}$ and $r = \frac{\pi}{2}$ gives $\pi^2 n$.` }),
      ],
      build: [
        ask("From rest", "A wheel starts from rest with $\\alpha = 2$ rad/s². What angle does it turn in 3 s?", "$\\theta = \\frac12 \\times 2 \\times 9 = 9$ rad.", undefined, after(seconds(3, "Angles turned in the first, second and third second from rest: 1, 3 and 5 parts."))),
        idea("Constant angular acceleration", r`\omega = \omega_0 + \alpha t, \;\; \theta = \omega_0 t + \tfrac12\alpha t^2, \;\; \omega^2 = \omega_0^2 + 2\alpha\theta`, ["Same three equations as straight line motion.", "Angle in the nth second: $\\frac{\\alpha}{2}(2n-1)$.", "From rest the seconds give 1 : 3 : 5 : 7."], seconds(4, "Angles turned in seconds 1 to 4 from rest: 1, 3, 5 and 7 parts.")),
        q("61b842fb-307e-442a-9447-8169d0fe974d", slowsDown(), { trap: "600 rpm is 10 turns a second, so $20\\pi$ rad/s, not 600." }),
        q("76726f08-23dd-49d5-baee-9135e1c03e57", fanSlows(24, 3), { faster: r`$\omega^2$ falls evenly with angle. From $1$ to $\frac19$ took 24 turns ($\frac89$). The last $\frac19$ takes 3.` }),
        q("f15eb099-d3a4-4c41-98d4-12f6a2631de5", { faster: "Put p = 1: the angle is α/2, so α = 2β. Only 2β/(2p − 1) gives that." }),
      ],
      exam: [
        ask("Two accelerations", "On a circle $a_t = 3$ m/s² and $a_c = 4$ m/s². Net acceleration?", "$\\sqrt{3^2 + 4^2} = 5$ m/s².", undefined, after(both(3, 4, ["aₜ = 3", "4", "5"]))),
        idea("Speeding up on a circle", r`a_t = r\alpha, \quad a_c = \omega^2 r, \quad a = \sqrt{a_t^2 + a_c^2}`, ["$a_t$ changes the speed. $a_c$ changes the direction.", "From rest $a_c = a_t$ when $\\alpha t^2 = 1$.", "Net force is $ma$, using both."], both(1, 1, ["aₜ", "ω²r", "a"])),
        q("efefb78e-7e0a-4cf0-8d4e-ba0c6efe7a1b", after(both(1, 1, ["aₜ = rα", "ω²r", "a"])), { faster: r`Equal when $t = \frac{1}{\sqrt{\alpha}} = \frac12$ s. No radius needed.` }),
        q("f89cb0c5-8a94-46de-b103-4f1c56324ca8", after(both(4, 20, ["aₜ = 4", "radial 20", "a"])), { trap: "20 N uses only the tangential part. The two parts are at right angles: add their squares." }),
        challenge("705cc7f4-bf59-40ad-a43a-bb1638b14008", after(both(3, 1, ["aₜ = rα", "aₜ/3", "a"])), { trap: r`One third is of the tangential one: $\frac{V^2}{r} = \frac{r\alpha}{3}$.` }),
      ],
      close: [
        wrong("Angle in the 3rd second", "Use $\\frac12\\alpha \\times 3^2$.", "That is the angle in 3 seconds. In the 3rd second: $\\frac{\\alpha}{2}(2 \\times 3 - 1)$.", seconds(3, "Only the third piece, 5 parts, is the angle in the 3rd second.")),
        recap("$\\omega = 2\\pi n$; convert rpm first.", "Same period: speeds go as radii.", "Nth second: $\\frac{\\alpha}{2}(2n-1)$.", "Net acceleration uses both parts."),
        ...homework("3dad6cf5-5d5d-46f4-a43f-3a301eea3160", "728e1851-16ef-4355-be5b-eb0a40a4fdf8", "8116da54-ee66-4568-9f8f-e140ccc26222", "c777aa0f-d6fd-4cfe-a8b1-3394ff92cbf1", "0fb53716-577a-4d7b-91a3-99fabb08ba5d", "a9c7c479-a6b4-4edf-b597-f8ddc3af1a0c"),
      ],
    },
    {
      title: "Forces on a circle",
      goal: "Name the force that gives mv²/r: friction, banking, string or spring.",
      recall: [
        ask("Who turns the car?", "A car turns on a flat road. Which force points to the centre?", "Friction between tyres and road.", undefined, after(turn({ speed: "v", force: "friction", radius: "r" }))),
      ],
      basic: [
        q("7b85f7ca-81a4-4b93-8645-3861142cc580", after(turn({ speed: "1.2 v", force: "F = ?", radius: "1.2 r" })), { trap: "144% is the new force compared with the old. The change is 144% − 100% = 44%." }),
        idea("The centripetal force", r`F = \frac{mv^2}{r} = m\omega^2 r`, ["It is not a new force.", "Friction, tension, gravity or a normal force supplies it.", "Change m, v, r: multiply the factors."], turn({ speed: "v", force: "mv²/r", radius: "r" })),
        q("9849c378-d0a8-4986-8fbb-0c5625586603", bridge(), { trap: r`$mg + \frac{mv^2}{R}$ is for the bottom of a dip. On top, the centre is below.` }),
      ],
      build: [
        idea("Banked roads", r`\tan\theta = \frac{v^2}{rg}`, ["Part of the normal force points to the centre.", "Outer edge raised h over width b: $\\tan\\theta \\approx \\frac{h}{b}$.", "Flat road with friction: $v_{max} = \\sqrt{\\mu rg}$."], banked(30, { radius: "r" })),
        q("10f6557e-79da-418b-a749-9a14d3fbab76", after(banked(15, { radius: "R" })), { faster: "h must be a length. Only $\\frac{V^2 b}{Rg}$ has the unit of length." }),
        q("7f84d8bd-967a-4515-b44e-7d389f5b008c", after(banked(20, { friction: "in", radius: "20 m" })), { trap: "28.8 m is the new radius. The question asks for the increase." }),
        idea("Conical pendulum", r`T\sin\theta = m\omega^2 L\sin\theta \;\Rightarrow\; T = m\omega^2 L`, ["The circle radius is $L\\sin\\theta$.", "Vertical: $T\\cos\\theta = mg$.", "So $\\omega = \\sqrt{\\frac{g}{L\\cos\\theta}}$."], conical(30, { length: "L", radius: "r" })),
        q("649d19c8-e23a-4799-9ca4-d76fb68e490d", { faster: "$T = m\\omega^2 l$, so $\\omega = \\sqrt{T/(ml)}$. The angle is not needed." }),
        q("51d3cdfe-816b-4141-9983-24fa6da97ae3", after(conical(40, { length: "L", tension: "T = ?" })), { faster: r`$\omega = 2\pi \times \frac{3}{\pi} = 6$ rad/s, then $T = m \cdot 36 \cdot L$.` }),
      ],
      exam: [
        idea("Vertical circle", r`T_{bottom} - T_{top} = 6mg`, ["Bottom: $T = \\frac{mv^2}{r} + mg$.", "Top: $T = \\frac{mv^2}{r} - mg$.", "Just looping: $v_{top} = \\sqrt{gr}$, $v_{bottom} = \\sqrt{5gr}$."], verticalCircle({ top: "v = √(gr)", bottom: "v = √(5gr)", tension: true })),
        q("c2b4772a-914e-460e-b9f1-633d280bca1b", after(verticalCircle({ top: "T = 0", bottom: "T = ?", tension: true })), { trap: "5mg leaves out the weight: T = mg + m(5gr)/r = 6mg." }),
        q("5adb9f61-9e47-4fc6-816f-1f3c9ff43fa4", after(verticalCircle({ bottom: "T = mg + mω²r", tension: true })), { faster: "ω = 2πn/60, so ω² = π²n²/900." }),
        ask("Steady speed, two tensions", r`A stone goes round a vertical circle of radius 2.5 m at a steady speed. Greatest tension : least tension = 5 : 3. Find the speed. Take $g = 10$ m/s².`, r`$\frac{v^2 + gr}{v^2 - gr} = \frac53$ gives $v^2 = 4gr = 100$. So $v = 10$ m/s.`, undefined, after(verticalCircle({ top: "least T", bottom: "most T", radius: "2.5 m", tension: true }))),
        q("d5c15bfd-a3a7-4809-b2ae-6f690a560feb", after(verticalCircle({ bottom: "3.7 kg wt", radius: "4 m", tension: true })), { trap: "The thread breaks at the bottom, where T is largest. 3.7 kg wt is 37 N." }),
        challenge("74cfd098-5a32-4dec-9e46-60249d28edca", after(springTurn()), { trap: "The radius is L + x, not L." }),
      ],
      close: [
        wrong("Bottom of the loop", "Just looping, so tension at the bottom is $5mg$.", "$v^2 = 5gr$ gives $T = mg + 5mg = 6mg$.", verticalCircle({ bottom: "T = 6mg", top: "T = 0" })),
        recap("Name the force that points to the centre.", "Banking: $\\tan\\theta = v^2/rg$.", "Conical pendulum: $T = m\\omega^2 L$.", "Loop: bottom minus top is $6mg$."),
        ...homework("7bff6f5c-7643-4352-9ee7-0b9a680a50c9", "68ce4a1c-91c8-4022-a241-2dfc4c11537e", "65d9825b-0aed-4375-ac3b-a18b6d450a7d", "2ef3bf37-2998-4e7c-b707-584cd9e278f5", "dab578a9-676c-4acf-8044-0f2d1917e17f", "95c23769-38ff-47a8-a175-e8803bb5e2d2"),
      ],
    },
    {
      title: "Moment of inertia of bodies",
      goal: "Use I = Σmr², k = √(I/M), and rebuild bodies by mass and radius.",
      recall: [
        ask("One particle", "A 2 kg particle moves round an axis at 3 m from it. Its moment of inertia?", "$I = mr^2 = 2 \\times 9 = 18$ kg m².", undefined, spin("ring", { axis: "centre", says: "I = mr² for each piece" })),
      ],
      basic: [
        q("ff05708c-4964-445c-a3eb-6e523d291b35", squareMasses(["m", "2m", "3m", "4m"], "Masses m, 2m, 3m, 4m at corners A, B, C, D of a square of side b. The axis passes through D.", "D"), { trap: "The mass at D is on the axis, so it adds nothing." }),
        idea("Moment of inertia", r`I = \sum m_i r_i^2, \qquad k = \sqrt{\frac{I}{M}}`, ["r is the distance from the axis, not from a point.", "Far mass counts much more.", "k: the radius that gives the same I with all the mass."], spin("disc", { axis: "centre", says: "I = MR²/2" })),
        q("3864a57c-743b-4a4b-ab98-dbdcf0211a1d", after(squareMasses(["M", "M", "M", "M"], "Four equal masses at the corners of a square of side L. The axis is through the centre, normal to the square.", "centre", "L")), { faster: "All four are at L/√2 from the axis, so k is L/√2." }),
        idea("Standard bodies", r`\text{rod } \tfrac{ML^2}{12},\; \text{ring } MR^2,\; \text{disc } \tfrac{MR^2}{2},\; \text{sphere } \tfrac25 MR^2`, ["Rod about an end: $\\frac{ML^2}{3}$.", "Thin shell: $\\frac23 MR^2$.", "All about the central axis unless said."], spin("rod", { axis: "centre", says: "I = ML²/12" })),
        q("aaf27b30-45aa-48a2-90e7-1093157ec456", after(rodTwice()), { faster: r`$k \propto \sqrt{I}$: $\sqrt{(1/12) \div (1/3)} = \frac12$.` }),
      ],
      build: [
        ask("Same stuff, bigger disc", "Two discs of the same metal and thickness. Radius doubles. What happens to I?", "Mass ×4, radius² ×4, so I ×16.", undefined, after(discs(1, 2, ["R, M", "2R, 4M"], "Two discs of the same material and thickness, radii R and 2R."))),
        idea("Find the new mass or radius first", r`M = \rho \times \text{volume}`, ["Same thickness: $M \\propto R^2$, so $I \\propto R^4$.", "Same mass spheres: $R^3 \\propto \\frac{1}{\\rho}$.", "Recast: volume stays the same."], recast()),
        q("6e701d58-a884-42b1-b322-1ca51931be11", discs(1, 3, ["A: radius R", "B: radius 3R"], "Disc A of radius R and disc B of radius 3R, same metal and thickness."), { trap: "1 : 9 forgets that the bigger disc also has 9 times the mass." }),
        q("91171fdc-1041-4eba-9b00-1e8dcdcbb0c7", after(discs(1.3, 1, ["A: density ρA", "B: density ρB"], "Two solid spheres of equal mass; the denser one is smaller.")), { faster: r`$I \propto R^2$ and $R \propto \rho^{-1/3}$, so $I \propto \rho^{-2/3}$.` }),
        q("c9587147-7ca6-4bd2-8f9b-32fc168299e8", after(recast()), { faster: r`Volume: $\pi R^2 \cdot \frac R6 = \frac43\pi r^3$ gives $r = \frac R2$.` }),
      ],
      exam: [
        ask("Wire to ring", "A wire of length L is bent into one ring. What is the radius?", "$2\\pi R = L$, so $R = \\frac{L}{2\\pi}$.", undefined, after(bend("diameter"))),
        idea("Loops made from wire", r`M = mL, \quad R = \frac{L}{2\pi}`, ["Same wire: mass grows with the radius.", "So $I = MR^2 \\propto R^3$.", "About a diameter $\\frac{MR^2}{2}$; tangent in plane $\\frac32 MR^2$."], bend("tangent")),
        q("04657fec-3651-41b0-9545-a2bbde3435c2", bend("diameter"), { faster: r`$\frac{ML^2}{12} \div \frac{ML^2}{8\pi^2} = \frac{2\pi^2}{3}$.` }),
        q("70d0b072-5410-4d8f-a71f-bb14fdd4e4f7", after(discs(3, 1, ["loop A: R₁", "loop B: R₂"], "Two loops of the same wire, radii in the ratio 3 to 1.", true)), { trap: "27 : 1 just copies the ratio of I. With one wire $I \\propto R^3$, so take the cube root." }),
        challenge("ffadbb1a-367e-4352-9cbd-04b9c64c27e6", after(sphereToDisc()), { faster: r`$\frac32 mr^2 = \frac25 mR^2$, so $r^2 = \frac{4}{15}R^2$.` }),
      ],
      close: [
        wrong("Keeping the mass", "Loops of one wire: $I \\propto R^2$.", "The wire length, so the mass, grows too: $I \\propto R^3$.", discs(1, 2, ["R, M", "2R, 2M"], "Two loops of one wire: radius doubles, mass doubles.", true)),
        recap("$I = \\sum mr^2$ from the axis.", "$k = \\sqrt{I/M}$.", "New shape: find mass and radius first.", "Wire ring: $R = L/2\\pi$."),
        ...homework("3422a3c0-d8de-47ed-b359-62fc0fbe4f49", "95375426-cacb-4c21-bbe6-50b56430fb6c", "a6fd439f-cadb-40de-b0be-62df98ab5bd3", "c1e4300e-5102-4388-bbea-c30ada540fd5", "2617618b-fee9-4075-9529-1b225ff75006", "8f13bdfb-d75b-4880-8c76-cf8d4c4cbcf0"),
      ],
    },
    {
      title: "Moving the axis",
      goal: "Use the perpendicular and parallel axis theorems for bodies, spheres and frames.",
      recall: [
        q("a4f40432-2b74-4b41-9d95-f4ad8850cd5a", after(spin("disc", { axis: "diameter", says: "k = ?" })), { trap: r`$\frac{R}{\sqrt2}$ is for the central axis, not a diameter.` }),
      ],
      basic: [
        ask("Guess the diameter", "A disc has $I = \\frac{MR^2}{2}$ about its central axis. About a diameter: more or less?", "Less: $\\frac{MR^2}{4}$. The mass lies closer to a diameter.", undefined, after(perpendicular("disc"))),
        idea("Perpendicular axes", r`I_z = I_x + I_y`, ["Only for flat bodies.", "x and y lie in the body; z comes out of it.", "Disc diameter: $\\frac{MR^2}{4}$."], perpendicular("disc")),
        q("9a661274-133f-4986-a05b-b1b7f1c652f3", after(spin("disc", { axis: "diameter", says: "Kd = R/2" })), { faster: r`$I$ halves about a diameter, so $k$ falls by $\sqrt2$.` }),
        idea("Parallel axes", r`I = I_{cm} + Md^2`, ["One axis must go through the centre of mass.", "d is the distance between the two axes.", "Tangent: put $d = R$."], spin("disc", { axis: "centre", shift: "d" })),
        q("2fef49ab-8eff-41fc-a0af-f45c91a53fc3", discThreeAxes(), { trap: "Both axes stay normal to the disc. Do not use the in-plane tangent." }),
      ],
      build: [
        q("681cf7c6-5747-4d37-8066-ad6a4dbfc44e", sphereThird(), { faster: r`$\frac25 + \frac19 = \frac{23}{45}$.` }),
        idea("Tangents and diameters", r`\text{sphere } \tfrac75,\; \text{disc in plane } \tfrac54,\; \text{ring in plane } \tfrac32`, ["All are in units of $MR^2$.", "Each is $I_{cm}$ about a diameter plus 1.", "Disc tangent normal to plane: $\\frac32 MR^2$."], spin("sphere", { axis: "tangent", says: "7MR²/5" })),
        q("6ebd923b-c3bb-4263-8474-4e653862427e", after(spin("ring", { axis: "tangent", says: "ring tangent: 3MR²/2" })), { faster: r`$\frac14 : \frac32 = 1 : 6$.` }),
      ],
      exam: [
        ask("Rod about its end", "Rod, $I_{cm} = \\frac{ML^2}{12}$. Move the axis to one end.", "$\\frac{ML^2}{12} + M\\left(\\frac L2\\right)^2 = \\frac{ML^2}{3}$.", undefined, after(spin("rod", { shift: "L/2" }))),
        idea("Many bodies", r`I = \sum \left(I_{cm} + md^2\right)`, ["Take each part, add its own I and $md^2$.", "A part on the axis has d = 0, but keeps its own I.", "For a hole, subtract."], twoSpheres(1, 4, "R", "d")),
        q("9b203c0c-6830-4ed3-830e-05154bc11d71", after(twoSpheres(1, 4, "R/2", "2R")), { trap: "The far sphere also has its own 2/5 M(R/2)². Do not treat it as a point." }),
        q("561f3cec-d012-4f04-8345-1aa204e0d68d", frame("centre"), { faster: r`One rod: $\frac{1}{12} + \frac14 = \frac13$. Four rods: $\frac43 ML^2$.` }),
        q("cbb29713-7c80-438b-91e9-6550b5c93663", after(frame("side")), { trap: "CD is not on the axis: every bit of it is l away, so ml²." }),
        q("1aace768-bf3b-4195-8b5c-b5b71ff25788", diagonalSpheres(), { trap: "The two spheres on the axis still add 2/5 mr² each." }),
        challenge("298f37c7-466a-45e6-b025-33e678848ce9", after(holed()), { faster: r`Disc $\frac12$ minus hole $\frac14\left(\frac18 + \frac14\right) = \frac{3}{32}$ gives $\frac{13}{32}$.` }),
      ],
      close: [
        wrong("Flat bodies only", "Sphere: $I_z = I_x + I_y$.", "The perpendicular axis theorem is for flat bodies. A sphere is not flat.", spin("sphere", { axis: "diameter", says: "2MR²/5" })),
        recap("Flat body: $I_z = I_x + I_y$.", "Parallel: $I_{cm} + Md^2$.", "Sphere tangent: $\\frac75 MR^2$.", "Each part keeps its own I."),
        ...homework("f310cf5f-4831-4d57-815d-02afcf4e443f", "9cfc5d1d-63d5-4676-be31-5d5890932612", "082e8952-add1-463f-945b-65d62c0ec1a4", "2f5c9f03-eb87-4bb9-ac59-19266507f687", "a3b372f1-fe8b-4521-8f02-c57283787023", "8a81e24f-3318-433b-9256-708d6489ae99"),
      ],
    },
    {
      title: "Torque and angular momentum",
      goal: "Use τ = Iα, L = Iω, K = L²/2I and conservation of angular momentum.",
      recall: [
        ask("Turning law", "$I = 2$ kg m² and $\\alpha = 3$ rad/s². What torque?", "$\\tau = I\\alpha = 6$ N m.", undefined, rim("R", "F")),
      ],
      basic: [
        q("c9c4f5ff-ef77-4501-9a63-68198bdb994a", door(), { faster: "Same torque: 1 × 1.2 = F × 0.2. Six times nearer, six times the force." }),
        idea("Torque", r`\vec\tau = \vec r \times \vec F, \qquad \tau = rF\sin\theta = I\alpha`, ["Only the part of F at right angles turns.", "Order matters: r first, then F.", "Force on the rim: $\\tau = FR$."], torque(40, { arm: "r", force: "F" })),
        q("e7bac573-74ef-4207-a9d8-25c9e8c440aa", rim("0.2 m", "F = ?"), { trap: "240 rpm is 8π rad/s. Disc: I = MR²/2, not MR²." }),
        q("4dd33487-b0c4-4a76-9406-f061b85b21ff", crossing(), { trap: "The option with −14i starts from F × r, which flips signs." }),
      ],
      build: [
        idea("Angular momentum and energy", r`L = I\omega, \qquad K = \tfrac12 I\omega^2 = \frac{L^2}{2I} = \tfrac12 L\omega`, ["Equal K: $L \\propto \\sqrt I$.", "Equal L: $K \\propto \\frac1I$.", "Pick the form with the known quantities."], spin("disc", { axis: "centre", says: "L = Iω" })),
        q("5d37377a-0418-4887-ad55-818baff72739", after(spin("cylinder", { axis: "centre", says: "K = x, L = y" })), { faster: r`Units: $I = \frac{L^2}{2K}$, so $\frac{y^2}{2x}$.` }),
        q("4d147af7-db47-4d0a-be41-d258dc7cfb8d", after(spin("disc", { axis: "centre", says: "ω × 2, K ÷ 2" })), { faster: r`$L = \frac{2K}{\omega}$: K halves, ω doubles, so L is one quarter.` }),
        q("d23c09f5-0332-4c59-9fa7-059effce8039", after(squared()), { trap: r`Equal K gives $L \propto \sqrt I$, so $I \propto L^2$: square the ratio.` }),
      ],
      exam: [
        ask("The skater", "A skater pulls her arms in. I falls. What happens to ω?", "ω rises, so that $I\\omega$ stays the same.", undefined, after(turntable())),
        idea("Conservation", r`I_1\omega_1 = I_2\omega_2`, ["Holds when no outside torque acts.", "A disc put gently on another adds its I.", "Energy is not conserved: some is lost."], stacked("I₁", "added disc", "before: ω₁", "after: ω₂")),
        q("b0a2af62-1d15-407b-91b8-d0cdbb93eb53", stacked("mass M", "mass M/3", "ω", "ω' = ?"), { faster: r`Same radius: $\omega' = \frac{M}{M + M/3}\,\omega = \frac34\omega$.` }),
        q("618864f0-dc58-421e-a523-fb80ef0c0b02", turntable(), { trap: "I falls by 25%, but K = L²/2I rises by 1/0.75, that is 33.3%, not 25%." }),
        q("7caafc22-ac5c-4b47-a040-8ac23793b97e", after(stacked("ring, I", "same ring, I", "ω", "ω/2", true)), { faster: r`Loss: half the energy goes. $\frac12 \cdot \frac12 I\omega^2 = \frac{I\omega^2}{4}$.` }),
        challenge("fff47662-9c8a-4511-9744-67957365f769", after(stacked("I₁, had ω₁", "I₂, at rest", "before: ω₁", "after: ω₂")), { faster: r`Check $I_2 = I_1$: loss is $\frac{I\omega^2}{4}$, so $x = \frac{I}{2}$. Only $\frac{I_1I_2}{I_1+I_2}$ gives it.` }),
      ],
      close: [
        wrong("Conserving energy", "Set $\\frac12 I_1\\omega_1^2 = \\frac12 I_2\\omega_2^2$.", "Angular momentum is what stays: $I_1\\omega_1 = I_2\\omega_2$.", turntable()),
        recap("$\\tau = I\\alpha$; change rpm to rad/s.", "$K = L^2/2I = L\\omega/2$.", "No outside torque: $I\\omega$ stays.", "Joining bodies loses energy."),
        ...homework("550ef042-e138-49bd-8b7a-5029af2f1e07", "1ff6571d-63ba-4045-a098-e2129731923d", "1bacc55e-829d-42de-a71c-6576d1a233a8", "31d1ba48-d654-4619-82b2-4f1a2cc2ab70", "3da85cf0-f9b6-416f-9eb6-2bd29e6739c4", "84773d8a-0836-410c-bd10-88d6a4471485"),
      ],
    },
    {
      title: "Rolling and swinging",
      goal: "Share energy between moving and spinning for rolling bodies and swinging rods.",
      recall: [
        ask("Spin energy", "$I = 2$ kg m² spins at 3 rad/s. Its kinetic energy?", "$\\frac12 \\times 2 \\times 9 = 9$ J.", undefined, spin("disc", { axis: "centre", says: "K = Iω²/2" })),
      ],
      basic: [
        ask("A rolling ring", "A 1 kg ring rolls at 2 m/s. Moving energy is 2 J. How much spinning energy?", "Every bit of the rim has speed 2 m/s about the centre, so 2 J more.", undefined, after(shares([["ring", 1, 1]]))),
        idea("A rolling body has two energies", r`K = \tfrac12 mv^2\left(1 + \frac{k^2}{R^2}\right)`, ["Moving part $\\frac12 mv^2$, spinning part $\\frac12 I\\omega^2$.", "$k^2/R^2$: ring 1, disc ½, sphere ⅖, shell ⅔.", "Rolling means $v = \\omega R$."], shares([["ring", 1, 1], ["disc", 2, 1], ["sphere", 5, 2]])),
        q("872e3606-82f8-428d-ab37-30628b37e446", slope(30, { body: "disc", height: "h" }), { faster: "Disc: spinning is 1 part of 3, so mgh/3." }),
        q("b48425b7-7a6b-4f04-8bb3-01f1378d4677", shares([["ring 6 J", 1, 1], ["disc ?", 2, 1]]), { trap: "Same v, not same K. Ring K = mv², disc K = 3/4 mv²." }),
        q("38420132-f7b8-49e3-b2ba-0da619885fd7", after(spin("cylinder", { axis: "centre", says: "ω cyl = 2 × ω sphere" })), { faster: r`$\frac25$ against $\frac12 \times 4$: $\frac25 \div 2 = \frac15$.` }),
      ],
      build: [
        idea("Down a slope", r`v = \sqrt{\frac{2gh}{1 + k^2/R^2}}, \quad a = \frac{g\sin\theta}{1 + k^2/R^2}`, ["Sliding: $v = \\sqrt{2gh}$.", "Sphere $\\frac57$, disc $\\frac23$, ring $\\frac12$ of sliding $g\\sin\\theta$.", "Smaller $k^2/R^2$ wins the race."], slope(30, { body: "sphere", height: "h", forces: [["weight", 100, "mg"], ["normal", 87, "N"], ["up", 30, "f"]] })),
        q("1f303214-5efc-4a88-8ebd-aa2be20eedf5", slope(25, { body: "sphere", height: "h" }), { faster: "Put 1 + 2/5 = 7/5 under 2gh." }),
        q("948c9732-2740-4f90-a05c-70e288994353", slope(30, { body: "disc", height: "h" }), { trap: r`$v\sqrt{\frac32}$ is upside down. A rolling disc also spins, so it must be slower than v.` }),
        q("c03a758d-d98b-485d-8fd9-ddd1f2a3353c", after(slope(30, { body: "sphere" })), { trap: "5g/7 forgets the sin 30°." }),
      ],
      exam: [
        ask("Where is the weight?", "An upright rod of length l falls flat. How far does its centre of mass drop?", "$\\frac l2$. The weight acts at the middle.", undefined, after(falling())),
        idea("Rods that swing or fall", r`Mgh = \tfrac12 I\omega^2, \qquad I_{end} = \frac{ML^2}{3}`, ["h is how far the centre of mass moves.", "Hinged at an end: use $\\frac{ML^2}{3}$.", "No friction at the hinge, so energy is kept."], swing()),
        q("d04ea366-0a76-4b6e-9c40-be0b94aeb2d9", falling(), { trap: "The centre of mass drops l/2, not l. And m cancels, so the options with m in them are out." }),
        q("9fc3a97c-2551-401a-913e-194259eba10f", swing(), { faster: r`$Mgh = \frac{ML^2\omega^2}{6}$, so $h = \frac{L^2\omega^2}{6g}$.` }),
        challenge("bb6a0725-82ab-4bbf-bd7b-4217129e5a23", after(slope(30, { body: "sphere", length: "s = ?", height: "h" })), { faster: r`$h = \frac{7v^2}{10g} = 0.28$ m. At 30°, $s = 2h$.` }),
      ],
      close: [
        wrong("Forgetting the spin", "Rolling down: $mgh = \\frac12 mv^2$.", "That is sliding. Rolling: $mgh = \\frac12 mv^2 (1 + k^2/R^2)$.", shares([["slides", 1, 0], ["rolls", 5, 2]])),
        recap("$k^2/R^2$: ring 1, disc ½, sphere ⅖.", "$v$ depends on h, $a$ on $\\sin\\theta$.", "Rod: centre of mass moves, use l/2.", "Energy: $Mgh = \\frac12 I\\omega^2$."),
        ...homework("19a6436b-9d5c-408e-a24a-0b1a6e25837a", "ca09df33-ce57-4fda-8afa-9fbdb36991c4", "854e34b5-daf3-4b6b-874d-bb5c4ae91522", "6fee93c1-79fd-4bc4-8379-2b704f332ab0", "6fdceb30-a44e-405e-9382-843e5f9016c8", "efd432fe-cd3a-4526-a2ba-97070aa535de"),
      ],
    },
  ]
);
