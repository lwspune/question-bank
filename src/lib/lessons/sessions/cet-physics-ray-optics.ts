import { box, circle, figure, line, poly, words } from "../figures";
import { withAnswer as after } from "../pictures";
import type { FigurePicture, Shape } from "../types";
import { microscope, prism, rayImage, refraction, telescope } from "../waveFigures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type P = [number, number];
type Look = { ink?: number; dashed?: boolean; step?: number };
const RAD = Math.PI / 180;

/** A line with a head at `b`. */
const arrow = (a: P, b: P, look: Look = {}): Shape[] => {
  const t = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const wing = (s: number): P => [b[0] - 13 * Math.cos(t + s), b[1] - 13 * Math.sin(t + s)];
  return [line(a, b, look), line(b, wing(0.45), look), line(b, wing(-0.45), look)];
};

/** A lens as a shape: the bulge of each face in drawing units (0 flat, negative hollow). */
const lensShape = (x: number, y: number, h: number, left: number, right: number, edge = 0, step?: number): Shape =>
  poly(
    [
      ...Array.from({ length: 13 }, (_, i): P => [x + edge + right * Math.sin((Math.PI * i) / 12), y - h + (h * i) / 6]),
      ...Array.from({ length: 13 }, (_, i): P => [x - edge - left * Math.sin((Math.PI * i) / 12), y + h - (h * i) / 6]),
    ],
    { fill: 2, step },
  );

/** One incident ray and the refracted rays in four media. */
const fourMedia = (): FigurePicture => {
  const [x, y] = [250, 110];
  const out = (deg: number, len: number): P => [x + len * Math.sin(deg * RAD), y + len * Math.cos(deg * RAD)];
  return figure(
    "the same incident ray refracts at 50, 40, 30 and 20 degrees in media A, B, C and D",
    300,
    line([60, y], [500, y]),
    line([x, 20], [x, 290], { dashed: true }),
    arrow([x - 90 * Math.tan(60 * RAD), y - 90], [x, y], { ink: 0 }),
    ([["A", 50], ["B", 40], ["C", 30], ["D", 20]] as const).flatMap(([name, deg], i) => [
      ...arrow([x, y], out(deg, 150), { ink: 1, step: i + 1 }),
      words(out(deg, 172)[0], out(deg, 172)[1], name, { step: i + 1 }),
      words(420, 150 + i * 36, `${name}: ${deg}°`, { side: "start", step: i + 1 }),
    ]),
  );
};

/** Rays from a point under water bend away, so it looks nearer the surface. */
const raised = (): FigurePicture =>
  figure(
    "rays from a point in water bend away from the normal, so the point looks nearer the surface",
    270,
    box(40, 80, 400, 180, { fill: 2 }),
    circle(200, 240, 7, { fill: 1 }),
    arrow([200, 240], [200, 30], { step: 1 }),
    arrow([200, 240], [280, 80], { ink: 0, step: 1 }),
    arrow([280, 80], [325, 20], { ink: 0, step: 2 }),
    line([280, 80], [200, 188], { ink: 0, dashed: true, step: 3 }),
    circle(200, 188, 7, { fill: 0, step: 3 }),
    words(186, 240, "real", { side: "end" }),
    words(186, 188, "seen", { side: "end", step: 3 }),
    line([460, 80], [460, 240]),
    line([448, 80], [472, 80]),
    line([448, 240], [472, 240]),
    words(480, 160, "d", { side: "start" }),
  );

/** A slab on an ink dot: the dot seen t/μ below the top. */
const slab = (t: string, x: string, mu: number): FigurePicture => {
  const [top, bottom] = [60, 240];
  const seen = top + (bottom - top) / mu;
  return figure(
    `a glass slab of thickness ${t} on an ink dot; the dot is seen raised by ${x}`,
    270,
    box(100, top, 280, bottom - top, { fill: 2 }),
    line([40, bottom], [520, bottom]),
    circle(240, bottom, 7, { fill: 1 }),
    circle(240, seen, 7, { fill: 0, step: 1 }),
    arrow([200, bottom], [200, seen], { ink: 0, step: 2 }),
    words(186, (bottom + seen) / 2, x, { side: "end", step: 2 }),
    line([410, top], [410, bottom]),
    line([398, top], [422, top]),
    line([398, bottom], [422, bottom]),
    words(430, (top + bottom) / 2, t, { side: "start" }),
    words(260, seen, "image", { side: "start", step: 1 }),
    words(260, 258, "ink dot", { side: "start" }),
  );
};

/** Layers of liquid, real depth beside apparent depth, to one scale. */
const layers = (): FigurePicture => {
  const k = 17;
  const stack = (x: number, list: number[], says: string[], step?: number): Shape[] => {
    let y = 260;
    return list.flatMap((d, i): Shape[] => {
      y -= d * k;
      return [box(x, y, 120, d * k, { fill: i % 2 ? 1 : 2, step }), words(x + 60, y + (d * k) / 2, says[i], { step })];
    });
  };
  return figure(
    "three liquid layers of 6, 4 and 3 cm look 5, 3 and 2 cm deep",
    300,
    stack(80, [6, 4, 3], ["6 cm", "4 cm", "3 cm"]),
    stack(340, [5, 3, 2], ["5 cm", "3 cm", "2 cm"], 1),
    words(140, 284, "real 13 cm"),
    words(400, 284, "seen 10 cm", { step: 1 }),
  );
};

/** Water in a 21 cm vessel: what is really there and what the eye sees. */
const vessel = (): FigurePicture => {
  const k = 11;
  const base = 260;
  return figure(
    "12 cm of water in a 21 cm vessel looks 9 cm deep, the same as the 9 cm of empty space above it",
    300,
    box(100, base - 21 * k, 130, 21 * k),
    box(100, base - 12 * k, 130, 12 * k, { fill: 2 }),
    words(165, base - 6 * k, "12 cm"),
    words(165, base - 16.5 * k, "9 cm"),
    box(330, base - 18 * k, 130, 18 * k, { step: 1 }),
    box(330, base - 9 * k, 130, 9 * k, { fill: 2, step: 1 }),
    words(395, base - 4.5 * k, "9 cm", { step: 1 }),
    words(395, base - 13.5 * k, "9 cm", { step: 1 }),
    words(165, 284, "real"),
    words(395, 284, "seen: half", { step: 1 }),
  );
};

/** A lamp under water and the smallest disc that hides it. */
const disc = (): FigurePicture => {
  const [x, y, h] = [270, 80, 150];
  const reach = h / Math.sqrt((4 / 3) ** 2 - 1);
  return figure(
    "a lamp at depth h is hidden by a floating disc of radius h tan C",
    300,
    box(20, y, 520, 212, { fill: 2 }),
    circle(x, y + h, 9, { fill: 1 }),
    line([x - reach, y], [x + reach, y], { ink: 1, step: 2 }),
    arrow([x, y + h], [x + reach, y], { ink: 0, step: 1 }),
    arrow([x, y + h], [x - reach, y], { ink: 0, step: 1 }),
    line([x, y], [x, y + h], { dashed: true }),
    words(x + 14, y + 70, "h", { side: "start" }),
    words(x + reach / 2, y - 22, "r", { step: 2 }),
    words(x + 16, y + h - 45, "C", { side: "start", step: 1 }),
    words(x, 262, "lamp"),
  );
};

/** White light at a glass to air face, green just at its critical angle. */
const colours = (): FigurePicture =>
  figure(
    "at the critical angle of green, blue and violet are totally reflected while red and orange escape",
    280,
    box(20, 130, 520, 140, { fill: 2 }),
    arrow([110, 250], [270, 130], { ink: 0 }),
    arrow([270, 130], [520, 130], { step: 1 }),
    arrow([270, 130], [430, 250], { ink: 0, step: 2 }),
    arrow([270, 130], [450, 60], { ink: 1, step: 3 }),
    words(60, 225, "white"),
    words(480, 108, "green", { step: 1 }),
    words(450, 225, "B I V", { step: 2 }),
    words(470, 40, "R O Y", { step: 3 }),
    words(90, 100, "air"),
  );

/** A ray meets the first face at 2A and returns from the silvered second face. */
const silvered = (): FigurePicture => {
  const h = 15 * RAD;
  const A: P = [260, 30];
  const at = (side: number, len: number): P => [A[0] + side * len * Math.sin(h), A[1] + len * Math.cos(h)];
  const S: P = at(-1, 150);
  const d: P = [Math.cos(h), -Math.sin(h)];
  const t = (A[0] - S[0]) * d[0] + (A[1] - S[1]) * d[1];
  const Q: P = [S[0] + d[0] * t, S[1] + d[1] * t];
  const from: P = [S[0] - 130 * Math.cos(45 * RAD), S[1] + 130 * Math.sin(45 * RAD)];
  return figure(
    "a ray enters one face at angle 2A, meets the silvered face at a right angle and comes back the same way",
    300,
    poly([A, at(1, 260), at(-1, 260)], { fill: 2 }),
    line(A, at(1, 260), { ink: 1 }),
    arrow(from, S, { ink: 0, step: 1 }),
    arrow(S, Q, { ink: 0, step: 2 }),
    words(A[0], 16, "A"),
    words(from[0] + 10, from[1] + 14, "i = 2A", { step: 1 }),
    words((S[0] + Q[0]) / 2, (S[1] + Q[1]) / 2 + 24, "r₁ = A", { step: 2 }),
    words(at(1, 210)[0] + 20, at(1, 210)[1], "silvered", { side: "start" }),
  );
};

/** One thin prism in air and in water: deviations 4 to 1. */
const thinPrisms = (): FigurePicture => {
  const one = (y: number, deg: number, name: string, says: string, step: number): Shape[] => [
    ...[poly([[140, y - 50], [170, y + 40], [125, y + 40]], { fill: 2 })],
    ...arrow([30, y], [145, y], { ink: 0 }),
    line([145, y], [420, y], { dashed: true }),
    ...arrow([145, y], [145 + 270 * Math.cos(deg * RAD), y + 270 * Math.sin(deg * RAD)], { ink: 1, step }),
    words(440, y - 16, name),
    words(465, y + 40, says, { step }),
  ];
  return figure("the same thin prism bends light four times less in water than in air", 300, one(70, 16, "air", "δ", 1), one(210, 4, "water", "δ/4", 2));
};

/** Red and violet after two prisms, angles drawn from the numbers. */
const spreads = (): FigurePicture => {
  const fan = (y: number, red: number, violet: number, name: string, step: number): Shape[] => {
    const end = (deg: number): P => [90 + 300 * Math.cos(deg * RAD), y + 300 * Math.sin(deg * RAD)];
    return [
      line([90, y], [420, y], { dashed: true }),
      ...arrow([90, y], end(red), { ink: 1, step }),
      ...arrow([90, y], end(violet), { ink: 0, step }),
      words(end(red)[0] + 20, end(red)[1] - 16, `R ${red}°`, { side: "start", step }),
      words(end(violet)[0] + 20, end(violet)[1] + 14, `V ${violet}°`, { side: "start", step }),
      words(45, y, name),
    ];
  };
  return figure("prism 1 sends red and violet at 9 and 11 degrees, prism 2 at 11 and 13 degrees", 310, fan(40, 9, 11, "1", 1), fan(180, 11, 13, "2", 2));
};

/** A convex and a concave lens touching, with their powers. */
const pair = (a: string, b: string, total: string, gap = 0): FigurePicture =>
  figure(
    `a convex lens ${a} and a concave lens ${b}${gap ? " a distance d apart" : " in contact"}, together ${total}`,
    270,
    line([20, 130], [540, 130], { dashed: true }),
    lensShape(230 - gap, 130, 90, 26, 26),
    lensShape(276 + gap, 130, 90, -18, -18, 22, 1),
    words(170 - gap, 30, a, { side: "end" }),
    words(330 + gap, 30, b, { side: "start", step: 1 }),
    words(280, gap ? 22 : 250, total, { step: 2 }),
    gap ? [line([230 - gap, 232], [276 + gap, 232], { step: 1 }), words(253, 254, "d", { step: 1 })] : [],
  );

/** An equiconvex lens and the same lens with one face ground flat. */
const ground = (): FigurePicture =>
  figure(
    "grinding one face flat leaves one curved face, so the focal length doubles",
    270,
    lensShape(140, 120, 90, 30, 30),
    lensShape(400, 120, 90, 30, 0, 0, 1),
    words(140, 240, "f and P"),
    words(400, 240, "2f and P/2", { step: 2 }),
    arrow([220, 120], [320, 120], { step: 1 }),
  );

/** A lens in air and in a liquid, with parallel light. */
const dipped = (kind: "convex" | "concave", mu: string, liquid: string, says: string, meet: number): FigurePicture => {
  const x = 190;
  const rays = [-50, 50].flatMap((dy): Shape[] => {
    const inn: P = [x, 130 + dy];
    const to: P = meet > 0 ? [x + meet, 130] : [x + 160, 130 + dy * (1 + 160 / -meet)];
    return [...arrow([30, 130 + dy], inn, { ink: 0 }), ...arrow(inn, to, { ink: 1, step: 1 })];
  });
  return figure(
    `a ${kind} lens of index ${mu} in a liquid of index ${liquid}: ${says}`,
    270,
    box(20, 30, 520, 200, { fill: 2 }),
    line([20, 130], [540, 130], { dashed: true }),
    kind === "convex" ? lensShape(x, 130, 80, 24, 24) : lensShape(x, 130, 80, -20, -20, 24),
    rays,
    words(x, 16, `lens ${mu}`),
    words(450, 210, `liquid ${liquid}`),
    words(280, 252, says, { step: 1 }),
  );
};

/** Two mirrors at 90° with the object and its three images. */
const corner = (): FigurePicture =>
  figure(
    "two plane mirrors at 90 degrees give three images of one object",
    300,
    line([280, 20], [280, 280], { ink: 0 }),
    line([100, 150], [460, 150], { ink: 0 }),
    circle(360, 90, 10, { fill: 1 }),
    circle(200, 90, 10, { step: 1 }),
    circle(360, 210, 10, { step: 2 }),
    circle(200, 210, 10, { step: 3 }),
    words(378, 90, "object", { side: "start" }),
    words(182, 90, "image 1", { side: "end", step: 1 }),
    words(378, 210, "image 2", { side: "start", step: 2 }),
    words(182, 210, "image 3", { side: "end", step: 3 }),
    words(296, 30, "90°", { side: "start" }),
  );

/** A concave mirror with its lower half covered still makes the whole image. */
const covered = (): FigurePicture => {
  const x = (y: number) => 480 - ((y - 140) * (y - 140)) / 450;
  const arc = Array.from({ length: 20 }, (_, i) => line([x(40 + i * 10), 40 + i * 10], [x(50 + i * 10), 50 + i * 10], { ink: 0 }));
  return figure(
    "the upper half of a concave mirror still sends rays from every point of the object to the image",
    290,
    line([20, 140], [540, 140], { dashed: true }),
    arc,
    poly([...Array.from({ length: 11 }, (_, i): P => [x(140 + i * 10) - 7, 140 + i * 10]), ...Array.from({ length: 11 }, (_, i): P => [x(240 - i * 10) - 24, 240 - i * 10])], { fill: 1, step: 1 }),
    arrow([120, 140], [120, 70], { ink: 1 }),
    [60, 90, 120].flatMap((y) => [...arrow([120, 70], [x(y), y], { step: 2 }), ...arrow([x(y), y], [270, 181], { step: 3 })]),
    arrow([270, 140], [270, 181], { ink: 1, step: 3 }),
    words(120, 52, "object"),
    words(270, 215, "image", { step: 3 }),
    words(500, 265, "covered", { side: "end", step: 1 }),
  );
};

/** A mirror at the bottom of a tank: the object and its image seen from above. */
const tankMirror = (): FigurePicture =>
  figure(
    "an object h above a mirror at the bottom of a liquid tank, and its image h below the mirror",
    300,
    box(80, 40, 330, 180, { fill: 2 }),
    line([80, 220], [410, 220], { ink: 0 }),
    circle(230, 160, 8, { fill: 1 }),
    circle(230, 280, 8, { step: 1 }),
    line([230, 168], [230, 272], { dashed: true, step: 1 }),
    arrow([230, 150], [230, 15], { ink: 1, step: 2 }),
    words(250, 160, "P", { side: "start" }),
    words(250, 280, "image", { side: "start", step: 1 }),
    words(214, 192, "h", { side: "end" }),
    words(214, 252, "h", { side: "end", step: 1 }),
    words(430, 220, "mirror", { side: "start" }),
    words(260, 20, "eye", { side: "start" }),
  );

/** The two places of the object before a convex mirror and of its images. */
const approaching = (): FigurePicture => {
  const [O, k] = [420, 7];
  return figure(
    "an object moves from 50 m to 25 m before a convex mirror while the image moves from 25/3 m to 50/7 m behind it",
    260,
    line([20, 130], [540, 130], { dashed: true }),
    Array.from({ length: 16 }, (_, i) => {
      const y = (j: number) => 50 + j * 10;
      const x = (v: number) => O + ((v - 130) * (v - 130)) / 400;
      return line([x(y(i)), y(i)], [x(y(i + 1)), y(i + 1)], { ink: 0 });
    }),
    arrow([O - 50 * k, 130], [O - 50 * k, 70], { ink: 1 }),
    arrow([O - 25 * k, 130], [O - 25 * k, 70], { ink: 1, step: 1 }),
    arrow([O - 50 * k + 10, 70], [O - 25 * k - 10, 70], { step: 1 }),
    circle(O + (25 / 3) * k, 130, 6, { fill: 0 }),
    circle(O + (50 / 7) * k, 130, 6, { fill: 1, step: 1 }),
    words(O - 50 * k, 155, "50 m"),
    words(O - 25 * k, 155, "25 m", { step: 1 }),
    words(O + 60, 200, "images"),
  );
};

export const CET_PHYSICS_RAY_OPTICS = chapter(
  { exam: "MHT-CET", subject: "Physics", chapter: "Optics (Ray)", slug: "cet-physics-ray-optics" },
  [
    {
      title: "Refraction, apparent depth and total internal reflection",
      goal: "Use the refractive index to find speed, depth seen and the critical angle.",
      recall: [
        ask("Speed in glass", r`Light goes at $3 \times 10^8$ m/s in air. How fast in glass of $\mu = 1.5$?`, r`$2 \times 10^8$ m/s`, r`$v = c/\mu$`),
        ask("Which way does it bend?", "A ray goes from air into water. Does it bend towards the normal or away?", "Towards the normal", "It slows down, so the angle gets smaller.", after(refraction(1, 4 / 3, 50, { lines: ["air to water"] }))),
      ],
      basic: [
        ask("Who is slower?", "Light bends more in glass than in water. In which is it slower?", "In glass", "More bending means a bigger index, so a lower speed.", refraction(1, 1.5, 60, { lines: ["air to glass"] })),
        idea("Index, speed and Snell's law", r`\mu = \dfrac{c}{v} = \dfrac{\sin i}{\sin r}`, [
          r`Larger $\mu$ means slower light and more bending.`,
          r`Between two media: $\dfrac{\sin i}{\sin r} = \dfrac{v_1}{v_2}$.`,
          r`Small angles: $i \approx \mu r$.`,
        ], refraction(1, 1.5, 45)),
        q("23b1d450-a037-4493-9ca9-329b39b77a54", fourMedia(), { faster: "Same $i$ in all four, so the smallest angle of refraction means the slowest light." }),
        q("4d95513a-95d3-4533-94d0-6a9d99f8aae6", after(refraction(1, 4 / 3, 20, { lines: ["i small", "r = 3i/4", "δ = i/4"] })), {
          trap: r`A speed cut of 25% does not mean $\mu = 0.75$. Here $v = 0.75c$, so $\mu = \dfrac{4}{3}$. Using 0.75 leads to $\dfrac{i}{3}$.`,
          faster: r`At small angles, the share of $i$ lost as deviation equals the share of speed lost: 25%, so $\dfrac{i}{4}$.`,
        }),
        q("32a6e18e-3498-476a-879e-5172f8f98493", after(refraction(1, 1.6, 73.74, { lines: ["i = 2r", "μ = 1.6"] })), {
          trap: r`$\cos^{-1}\dfrac{\mu}{2}$ is only $r$. The question asks for $i = 2r$.`,
        }),
      ],
      build: [
        idea("Depth seen from above", r`d_{\text{seen}} = \dfrac{d}{\mu}`, [
          r`Shift upwards $= d\left(1 - \dfrac{1}{\mu}\right)$.`,
          r`Layers add one by one: $\sum \dfrac{d_i}{\mu_i}$.`,
          "This holds when you look straight down.",
        ], raised()),
        q("4de69a8f-6fa1-47b1-b3da-dfecce2cbf55", after(slab("6 cm", "2 cm", 1.5)), { faster: r`Shift $= t\left(1 - \dfrac{v}{c}\right) = 6 \times \dfrac{1}{3}$.` }),
        q("1f4ba888-5c80-4bfa-8970-602aa3170966", slab("t", "x", 1.5), {
          trap: r`$\dfrac{(\mu-1)x}{\mu}$ is the formula turned round. It is smaller than $x$, but a slab is always thicker than the rise.`,
          faster: r`Try $\mu = 1.5$ and $t = 3$: then $x = 1$. Only $\dfrac{\mu x}{\mu - 1}$ gives 3.`,
        }),
        q("2f591fe1-9db4-4fcd-8337-9c983cae3cc9", after(layers())),
        q("e8d154e6-1f23-4f31-99f9-2286eb06bfec", after(vessel()), {
          trap: "14 cm makes the water look half of 21 cm. But then only 7 cm of air is seen above it.",
          faster: "Water seen : air = 1 : 1, so water real : air = 4 : 3. Take 4 parts of 7.",
        }),
      ],
      exam: [
        idea("Total internal reflection", r`\sin C = \dfrac{1}{\mu} = \dfrac{\mu_2}{\mu_1} = \dfrac{v_1}{v_2}`, [
          "Light must go from denser to rarer.",
          r`And $i > C$.`,
          r`Red has the largest $C$, violet the smallest.`,
        ], refraction(1.5, 1, 60)),
        q("2ce50344-020a-4c46-9787-871fda128e2e", { faster: r`$\sin C = \dfrac{\text{speed in medium}}{\text{speed in air}} = \dfrac{4x/t_1}{x/t_0}$.` }),
        q("f05f2503-d83a-4f19-a8bf-7d5b71359d79", after(colours()), { trap: "Red is not the first to be reflected. Red has the smallest index, so the largest critical angle." }),
        challenge("71c369f4-14fb-4e7f-a43d-ff5617feafa0", after(disc()), { faster: r`If $\mu$ is near 1, no light turns back, so the disc must be huge. Only $\dfrac{h}{\sqrt{\mu^2 - 1}}$ grows without limit.` }),
      ],
      close: [
        wrong("Seen depth is smaller", r`Looks $\mu d$ deep`, r`Looks $\dfrac{d}{\mu}$ deep. A denser medium makes things look nearer.`),
        recap(r`$\mu = \dfrac{c}{v}$: slower light, more bending.`, r`Seen depth $\dfrac{d}{\mu}$, shift $d\left(1 - \dfrac{1}{\mu}\right)$.`, r`$\sin C = \dfrac{1}{\mu}$, only from denser to rarer.`),
        ...homework("76db0376-57b6-45b9-871b-b429bfd2f41a", "32f3fab2-9278-4fe5-b598-b89b98430c05", "c66169f6-9551-4d45-bc02-b005460e2d22", "4ff9269c-4d22-414d-a62b-c589f9b1cf6e", "3349c44e-b27f-426a-8fb4-3bce253f05a2", "b2d215c3-7795-41d1-9557-832973fcb7c8"),
      ],
    },
    {
      title: "The prism and dispersion",
      goal: "Trace a ray through a prism, then handle thin prisms and colours.",
      recall: [
        ask("Straight in", r`A ray meets a glass face along the normal. How much does it bend there?`, "It does not bend", r`$i = 0$, so $r = 0$.`),
        ask("Critical angle", r`What is the critical angle for $\mu = \sqrt{2}$?`, r`$45^\circ$`, r`$\sin C = \dfrac{1}{\sqrt 2}$`, after(refraction(Math.SQRT2, 1, 45, { lines: ["μ = √2", "C = ?"] }))),
      ],
      basic: [
        ask("Which way out?", "Light enters a glass prism and leaves it. Does it turn towards the base or the tip?", "Towards the base", "Both faces turn it the same way, towards the thick end.", after(prism(60, 1.5, 55, { lines: ["glass prism"] }))),
        idea("Two rules of a prism", r`r_1 + r_2 = A, \qquad \delta = i + e - A`, [
          "The ray bends at both faces, towards the base.",
          r`Least deviation: $i = e$ and $r_1 = r_2 = \dfrac{A}{2}$.`,
          "Then the ray inside an equilateral prism is parallel to the base.",
        ], prism(60, 1.5, 40)),
        q("c1fe9c06-85af-4934-b01b-65a6aa94b057", after(prism(60, 1.532, 50, { lines: ["A = 60°", "i = e = 50°", "δ = 40°"] })), { faster: r`At least deviation $\delta_m = 2i - A$.` }),
        q("54550bad-e352-4d17-bd14-10719606f8d8", after(prism(60, Math.SQRT2, 45, { lines: ["A = 60°", "i = e = 45°", "δ = 30°"] })), {
          trap: r`$45^\circ$ is the angle $e$, not the deviation. Take $A$ away from $i + e$.`,
        }),
      ],
      build: [
        idea("Prism formula", r`\mu = \dfrac{\sin\frac{A + \delta_m}{2}}{\sin\frac{A}{2}}`, [
          "This is for least deviation only.",
          r`Any other deviation comes at two values of $i$.`,
          r`Those two values are $i$ and $e$ of one ray.`,
        ], prism(60, 1.5, 48.6)),
        q("0ce5579c-8301-4aac-aa77-a518c18d915f", after(prism(60, 1.5677, 62.5, { lines: ["i = 62.5°", "e = 42.5°", "δ = 45°"] })), {
          trap: r`$32.5^\circ$ comes from $i + e = 45^\circ$. The sum is $A + \delta = 105^\circ$.`,
        }),
        idea("Two special paths", undefined, [
          r`Back along itself from a silvered face: it hits it at $90^\circ$, so $r_1 = A$.`,
          r`Grazing out of the second face: $e = 90^\circ$, so $r_2 = C$.`,
          r`Then use $\sin i = \mu \sin r_1$.`,
        ]),
        q("5b03ecba-9c69-4456-b251-57caf2d2c0ee", after(silvered()), { faster: r`Try $A = 30^\circ$: $i = 60^\circ$, $r = 30^\circ$, so $\mu = \sqrt{3}$. Only $2\cos A$ gives it.` }),
        q("431c0963-b7fe-445a-a557-7e1f6bc60a6c", after(prism(60, Math.SQRT2, 21.48, { lines: ["i = 21.5°", "r₁ = 15°", "r₂ = 45°", "e = 90°"] }))),
      ],
      exam: [
        idea("Thin prisms and colours", r`\delta = (\mu - 1)A, \qquad \omega = \dfrac{\delta_V - \delta_R}{\delta_Y}`, [
          r`In a liquid use $\dfrac{\mu_g}{\mu_l}$ in place of $\mu$.`,
          r`$\delta_Y$ is the mean of $\delta_V$ and $\delta_R$.`,
          r`Lenses touching: $P = P_1 + P_2$. No colour if $\omega_1 P_1 + \omega_2 P_2 = 0$.`,
        ]),
        q("a99069a5-adac-4dc7-9f21-ce239e6fe527", after(thinPrisms()), { faster: r`A thin prism of glass 3/2 in water 4/3 always gives $\dfrac{\delta}{4}$. Learn it.` }),
        q("97ce9ef9-2251-422b-9555-1de6d2092def", spreads(), {
          trap: "6 : 5 is prism 1 to prism 2. The question asks second to first.",
          faster: r`Both spread $2^\circ$, so the ratio is just the means turned over: $10 : 12$.`,
        }),
        q("9a136653-32c4-4b83-93a4-d278af5c5daf", after(pair("+5 D", "−3 D", "+2 D")), { trap: r`$+2$ D is the pair, not the concave lens. The concave lens is $-3$ D.` }),
        challenge("43b15231-ba3d-4995-b7d7-25e5699bc567", after(
          figure(
            "a ray meets a thin prism normally; one part passes on deviated by 1.15 degrees, one part reflects and leaves the first face at 6.3 degrees",
            272,
            poly([[220, 30], [220, 230], [290, 230]], { fill: 2 }),
            arrow([40, 140], [220, 140], { ink: 0 }),
            line([220, 140], [258, 140], { ink: 0 }),
            arrow([258, 140], [470, 168], { ink: 1, step: 1 }),
            arrow([220, 140], [60, 190], { ink: 0, step: 2 }),
            words(440, 200, "1.15°", { step: 1 }),
            words(80, 220, "6.3°", { step: 2 }),
            words(280, 250, "angles drawn larger"),
          ),
        )),
      ],
      close: [
        wrong("Prism in water", r`$\delta = (1.5 - 1.33)A$`, r`Use the ratio first: $\mu = \dfrac{3/2}{4/3} = \dfrac{9}{8}$, so $\delta = \dfrac{A}{8}$.`),
        recap(r`$r_1 + r_2 = A$, $\delta = i + e - A$.`, r`Least deviation: $i = e$.`, r`Thin prism: $(\mu - 1)A$, with the relative index.`),
        ...homework("3f1963a3-5929-467c-9422-fe582118f134", "b8100de3-d33e-4c63-a8ee-e6461e77963b", "bf4e22b2-7bdc-43ef-97be-38921762bf16", "f09f7a0d-7513-4c34-8143-1532cbe8045c", "132a9af6-bde9-4263-8a42-072cb2f86f06", "b537c5d8-4de0-4317-a363-b4fb5c93901e"),
      ],
    },
    {
      title: "Mirrors and lenses: where the image is",
      goal: "Use the mirror and lens formulas, and place a real image n times bigger.",
      recall: [
        ask("Focal length of a mirror", "A concave mirror has a radius of curvature of 40 cm. Focal length?", "20 cm", r`$f = \dfrac{R}{2}$`),
        ask("Power of a lens", "A convex lens has a focal length of 50 cm. Power?", "+2 D", r`$P = \dfrac{1}{f}$ with $f$ in metres.`),
      ],
      basic: [
        ask("In a plane mirror", "You stand 2 m in front of a plane mirror. How far from you is your image?", "4 m", "The image is as far behind the mirror as you are in front."),
        idea("The mirror formula", r`\dfrac{1}{v} + \dfrac{1}{u} = \dfrac{1}{f}, \qquad m = -\dfrac{v}{u}`, [
          r`$f = \dfrac{R}{2}$.`,
          r`Real image: inverted, so $m$ is negative.`,
          r`Plane mirror: $m = +1$.`,
        ], rayImage("concave mirror", 30, 10)),
        q("47980a74-83cf-44e1-9a00-a947297aaf72"),
        q("4e18de63-d551-4c92-a027-25b7a013803d", after(corner())),
        q("68765a2f-be89-4171-8c04-86dba6f1872f", after(covered()), { trap: "Half a mirror does not make half an image. Every point still sends light to the other half." }),
      ],
      build: [
        idea("A real image n times bigger", r`\dfrac{1}{v} - \dfrac{1}{u} = \dfrac{1}{f}, \qquad m = \dfrac{v}{u}`, [
          r`Lens: $u = f\left(1 + \dfrac{1}{n}\right)$ in size.`,
          r`Lens: $v = f(n + 1)$ in size.`,
          r`Concave mirror: $u = f\left(1 + \dfrac{1}{n}\right)$ too.`,
        ], rayImage("convex lens", 40 / 3, 10)),
        q("6f36036d-9aa5-480c-a241-1bbb3871e918", after(rayImage("convex lens", 15, 10)), { trap: r`Writing $v = +2u$ gives $0.5f$. A real image of a lens is on the other side: $v = -2u$.` }),
        q("ebdccfcf-b8d4-4e06-b8dd-4d125969e4b0", after(rayImage("convex lens", 20, 15)), { faster: r`Put $n = 1$: object and image are both at $2F$. Only $F(n + 1)$ gives $2F$.` }),
        q("d54603d9-9feb-4994-8f69-e0edf6ed23af", after(rayImage("concave mirror", 15, 10)), {
          faster: r`For $n = 2$ the object is between $f$ and $2f$. Only $\dfrac{n + 1}{n}f$ is there.`,
        }),
      ],
      exam: [
        idea("Nearest real image, and moving objects", r`D_{\min} = 4f`, [
          r`For a convex lens, object and real image are closest when both are at $2f$.`,
          "For a moving object, find where it is at each time.",
          "Then speed is distance moved divided by time.",
        ]),
        q("4d4d07e4-27e0-42a4-9afc-955475564be3", after(rayImage("convex lens", 20, 10)), { trap: r`$2f$ is the object distance alone. Add the image distance too.` }),
        q("0f96e811-bf46-4eb2-9216-b278ef5a9c84", after(tankMirror()), { faster: r`P and its image are $2h$ apart. A liquid makes that look $\dfrac{2h}{\mu}$.` }),
        challenge("5209b21c-f25e-4c2f-b4e7-13f8f839148d", after(approaching()), { trap: r`A convex mirror has $f = +10$ m and its image is behind, so $v$ is positive too.` }),
      ],
      close: [
        wrong("Sign of a real image", r`Lens, real image $n$ times: $v = +nu$`, r`$v = -nu$. Then $u = f\left(1 + \dfrac{1}{n}\right)$, not $f\left(1 - \dfrac{1}{n}\right)$.`),
        recap(r`Mirror: $\dfrac1v + \dfrac1u = \dfrac1f$. Lens: $\dfrac1v - \dfrac1u = \dfrac1f$.`, r`Real, $n$ times: object at $f\left(1 + \dfrac{1}{n}\right)$.`, r`Convex lens, real image: object to image at least $4f$.`),
        ...homework("29c78552-cbec-419a-b749-2b1585115dc7", "b8260466-7bcc-4fb1-a46b-bd5451e7ccfa", "b768cd3c-e56c-4f1a-8931-cdd18d299a41", "196a98a7-7b3a-454b-b64f-0d8ae21dff9d", "389fc81e-0385-48b7-b99b-73f11dd52146"),
      ],
    },
    {
      title: "Lensmaker, lens pairs and instruments",
      goal: "Change the lens or its surroundings, join two lenses, and read a telescope.",
      recall: [
        ask("Convex lens power", "A convex lens has a focal length of 40 cm. Power?", "+2.5 D", r`$100 / 40$`),
        ask("Concave lens power", "A concave lens has a focal length of 25 cm. Power?", "−4 D", r`$-100/25$`),
      ],
      basic: [
        ask("Bubble in water", "An air bubble in water has two bulging faces. Does it converge or diverge light?", "It diverges", "Its index is lower than that of the water around it.", after(dipped("convex", "1.0", "1.33", "air lens in water", -220))),
        idea("The lensmaker formula", r`\dfrac{1}{f} = (\mu - 1)\left(\dfrac{1}{R_1} - \dfrac{1}{R_2}\right)`, [
          r`Equal faces: $\dfrac{1}{f} = \dfrac{2(\mu - 1)}{R}$.`,
          r`One face flat: only one $\dfrac{1}{R}$ is left.`,
          r`Equal faces cut across the axis into two plano halves: each has $2f$.`,
        ]),
        q("1e214225-ee4f-43c4-9dbd-c94eafd3a4f2", after(ground()), { faster: "Equal faces: a flat face adds no power. One curved face instead of two, half the power." }),
      ],
      build: [
        idea("A lens in a liquid", r`\dfrac{P_{\text{liq}}}{P_{\text{air}}} = \dfrac{\mu/\mu_l - 1}{\mu - 1}`, [
          r`Replace $\mu$ by $\dfrac{\mu}{\mu_l}$.`,
          "Liquid rarer than glass: weaker lens, longer focal length.",
          "Liquid denser than glass: convex turns concave, and the reverse.",
        ]),
        q("16af19fd-730e-4894-bd62-822ba106ac7d", after(dipped("convex", "1.5", "1.25", "still converges, but weaker", 320))),
        q("24120c69-fb6c-494c-8a63-9d5e109ebfbb", after(dipped("convex", "1.5", "2", "now it diverges", -260)), {
          trap: "1.25 D has the right size but the wrong sign. The liquid is denser than the glass, so the lens diverges.",
          faster: "Convex lens in a liquid denser than its glass: the answer must be negative. Between −2.5 and −1.25, work out only the size.",
        }),
        q("c3bda966-a1f7-4be8-8b4a-01dcdd6d79f5", after(dipped("concave", "1.5", "1.75", "the concave lens converges", 300))),
      ],
      exam: [
        idea("Two thin lenses", r`P = P_1 + P_2 - d\,P_1 P_2`, [
          r`Touching: $d = 0$, so just add powers.`,
          r`$d$ must be in metres.`,
        ], pair("P₁", "P₂", "P", 40)),
        q("3045e932-858c-4d35-b4f3-8e160316b094", after(pair("40 cm", "25 cm", "−1.5 D")), {
          trap: "+6.5 D adds 2.5 and 4. A concave lens has negative power, so it is 2.5 − 4.",
          faster: "The concave lens has the shorter focal length, so the answer is negative. Its size is 4 − 2.5.",
        }),
        q("a58dbfa4-4d80-4841-9b76-949379e1fa2b", { faster: r`All options add to 10. From $10 - 0.25 P_1 P_2 = 6$ the product is 16: only $8 \times 2$.` }),
        q("f0e19e37-78a3-41cd-a9b5-d54cb878a9b2", after(pair("10 cm", "15 cm", "+30 cm")), { faster: r`Try the options. Only $\dfrac{1}{10} - \dfrac{1}{15} = \dfrac{1}{30}$ gives 30 cm.` }),
        idea("Telescope and microscope", r`M_{\text{tele}} = \dfrac{f_o}{f_e}, \qquad M_{\text{micro}} = \dfrac{v_o}{u_o}\cdot\dfrac{D}{f_e}`, [
          r`Relaxed eye: telescope length $= f_o + f_e$.`,
          r`Microscope length $= v_o + f_e$ for a relaxed eye.`,
          "A wide objective gives higher resolving power.",
          r`Simple microscope: $M = 1 + \dfrac{D}{f}$.`,
        ], telescope()),
        q("d9a03587-0167-43a9-8117-18083ed23010", { trap: "A wider objective does not show more of the sky. It separates finer detail." }),
        challenge("efeab964-efdd-4908-af62-ae0c8715c4e1", after(microscope({ says: "L = vo + fe" }))),
      ],
      close: [
        wrong("Lens in a liquid", r`$\dfrac{P_{\text{liq}}}{P_{\text{air}}} = \dfrac{\mu - \mu_l}{\mu - 1}$`, r`Compare $\dfrac{\mu}{\mu_l} - 1$ with $\mu - 1$.`),
        recap(r`In a liquid, use $\dfrac{\mu}{\mu_l}$.`, r`Powers add; apart, take away $dP_1P_2$.`, r`Telescope: $\dfrac{f_o}{f_e}$, length $f_o + f_e$, wide objective for resolution.`),
        ...homework("3ba31bd7-081a-4017-bece-ff903bf23105", "7029bb88-b640-4cac-80cf-3dedb0cbbdd6", "d89e9490-de1b-4dd8-8f36-22b9804ddc80", "8d1c4ed0-a83c-466b-b4d7-160b2acd63ba", "8e3a6830-eed9-4ab7-ae9d-f2457672ac25", "a6d25d67-a99a-4d28-baf7-e481732865a3"),
      ],
    },
  ],
);

