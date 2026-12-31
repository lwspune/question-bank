import { circle, figure, line, poly, words } from "../figures";
import { plan, sight, triangle } from "../geometry";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";
import type { Shape } from "../types";

const r = String.raw;
type P = [number, number];
type Part = { from: P; to: P; says?: string; beside?: "left" | "right" | "below" | "above"; dashed?: boolean; step?: number };
/** Lines in the question's own units, ground at y = 0, each with a word beside its middle. `spots` name points. */
const scene = (alt: string, w: number, h: number, parts: Part[], spots: [P, string][] = [], base = 0) =>
  plan(alt, w, h, (at) => [
    line(at(0, base), at(w, base)),
    parts.flatMap(({ from, to, says, beside = "right", dashed, step = 1 }): Shape[] => {
      const [a, b] = [at(...from), at(...to)];
      const [mx, my] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      const where: P = beside === "left" ? [mx - 10, my] : beside === "below" ? [mx, my + 18] : beside === "above" ? [mx, my - 14] : [mx + 10, my];
      const side = beside === "left" ? "end" : beside === "right" ? "start" : "middle";
      return [line(a, b, { dashed, step }), ...(says ? [words(where[0], where[1], says, { side, bold: true, step })] : [])];
    }),
    spots.flatMap(([p, name]): Shape[] => {
      const [x, y] = at(...p);
      return [circle(x, y, 4, { fill: 1 }), words(x - 12, y - 10, name, { side: "end", bold: true })];
    }),
  ]);

const tan = (deg: number) => Math.tan((deg * Math.PI) / 180);
const root3 = Math.sqrt(3);
/** A pole of height `low`, then on top of it a second part up to `high`, seen from a point `d` away. */
const flag = (d: number, low: number, high: number, says: [string, string, string], name = "P") =>
  scene(
    `A pole with a flagstaff on top, seen from ${Number(d.toFixed(2))} away.`,
    d,
    high,
    [
      { from: [d, 0], to: [d, low], says: says[0], step: 1 },
      { from: [d, low], to: [d, high], says: says[1], step: 2 },
      { from: [0, 0], to: [d, low], step: 3 },
      { from: [0, 0], to: [d, high], step: 3 },
      { from: [0, 0], to: [d, 0], says: says[2], beside: "below" },
    ],
    [[[0, 0], name]],
  );
/** A ladder from the ground leaning on a flagstaff, L long, its top L below the flagstaff top, at angle `up` to the ground. */
const ladder = (L: number, up: number) => {
  const d = L * Math.cos((up * Math.PI) / 180);
  const y = L * Math.sin((up * Math.PI) / 180);
  const k = 300 / (y + L);
  const at = (x: number, h: number): P => [280 + (x - d / 2) * k, 30 + (y + L - h) * k];
  const [foot, rest, base, top] = [at(0, 0), at(d, y), at(d, 0), at(d, y + L)];
  return figure(
    `A ladder ${L} m long resting ${L} m below the top of a flagstaff.`,
    364,
    line([foot[0] - 40, foot[1]], [base[0] + 60, base[1]]),
    line(base, top),
    line(foot, rest, { step: 1 }),
    words((foot[0] + rest[0]) / 2 - 12, (foot[1] + rest[1]) / 2 - 8, `${L} m`, { side: "end", bold: true, step: 1 }),
    words(base[0] + 12, (rest[1] + top[1]) / 2, `${L} m`, { side: "start", bold: true, step: 2 }),
    line(foot, top, { dashed: true, step: 2 }),
    words(foot[0], foot[1] + 20, "foot", { bold: true }),
  );
};
/** A building of height `b` on the left, a tower or hill of height `t` at distance d: lines from its top and foot. */
const two = (alt: string, b: number, t: number, d: number, says: [string, string, string]) =>
  scene(alt, d, Math.max(b, t), [
    { from: [0, 0], to: [0, b], says: says[0], beside: "left", step: 1 },
    { from: [d, 0], to: [d, t], says: says[1], step: 1 },
    { from: [0, b], to: [d, b], dashed: true, step: 2 },
    { from: [0, b], to: [d, t], step: 2 },
    { from: [0, 0], to: [d, t], step: 3 },
    { from: [0, 0], to: [d, 0], says: says[2], beside: "below" },
  ]);
/** Looking down from the top of a building (height H) at the top and foot of a tower (height h) distance D away. */
const down = (H: number, h: number, D: number, says: [string, string, string]) =>
  scene("From the top of a building, lines down to the top and the foot of a tower.", D, H, [
    { from: [0, 0], to: [0, H], says: says[0], beside: "left", step: 1 },
    { from: [D, 0], to: [D, h], says: says[1], step: 1 },
    { from: [0, H], to: [D, H], dashed: true, step: 2 },
    { from: [0, H], to: [D, h], step: 2 },
    { from: [0, H], to: [D, 0], step: 3 },
    { from: [0, 0], to: [D, 0], says: says[2], beside: "below" },
  ]);
/** A man at A sees the top of a tower of height h due north; B is due east of A. */
const corner = scene(
  "Looked at from above: the tower foot, A due south of it, and B due east of A, with a right angle at A.",
  10,
  7,
  [
    { from: [3, 6], to: [3, 1], says: "h cot x", beside: "left", step: 1 },
    { from: [3, 1], to: [8, 1], says: "z", beside: "below", step: 2 },
    { from: [3, 6], to: [8, 1], says: "h cot y", step: 3 },
  ],
  [[[3, 6], "tower"], [[3, 1], "A"], [[8, 1], "B"]],
  0,
);
/** A balloon (circle) seen from P: the line to its centre and the two tangents. */
const balloon = plan("A balloon seen at an angle from a point on the ground", 10, 6, (at, k) => {
  const [P, C] = [at(0, 0), at(7, 4)];
  const R = 1.6 * k;
  const d = Math.hypot(C[0] - P[0], C[1] - P[1]);
  const [centre, half] = [Math.atan2(C[1] - P[1], C[0] - P[0]), Math.asin(R / d)];
  const reach = Math.sqrt(d * d - R * R);
  const touch = (a: number): P => [P[0] + reach * Math.cos(a), P[1] + reach * Math.sin(a)];
  return [
    line(P, at(10, 0)),
    circle(C[0], C[1], R, { fill: 0 }),
    line(P, C, { dashed: true, step: 1 }),
    line(P, touch(centre - half), { step: 2 }),
    line(P, touch(centre + half), { step: 2 }),
    line(C, touch(centre - half), { step: 3 }),
    line(C, at(7, 0), { dashed: true, step: 1 }),
    words(C[0] + 4, C[1] - R / 2, "r", { side: "start", bold: true, step: 3 }),
    words(C[0] + 8, (C[1] + at(7, 0)[1]) / 2, "height", { side: "start", step: 1 }),
    words(P[0] - 8, P[1] - 12, "P", { side: "end", bold: true }),
  ];
});
/** A cloud, the eye 25 m above a lake and the cloud's image in the water, drawn to scale. */
const lake = (() => {
  const H = 25 * root3;
  const d = (H - 25) / tan(15);
  const low = H + 8;
  return scene(
    "An eye 25 m above a lake looks up at a cloud and down at its image in the water.",
    d,
    low + H + 4,
    [
      { from: [0, low], to: [0, low + 25], says: "25 m", beside: "left", step: 1 },
      { from: [0, low + 25], to: [d, low + H], step: 2 },
      { from: [0, low + 25], to: [d, low + 25], dashed: true, step: 2 },
      { from: [0, low + 25], to: [d, low - H], step: 3 },
      { from: [d, low], to: [d, low + H], says: "H", step: 1 },
      { from: [d, low], to: [d, low - H], says: "H", dashed: true, step: 3 },
    ],
    [[[d, low + H], "cloud"], [[d, low - H], "image"]],
    low,
  );
})();
/** A circle with a chord that subtends 45 degrees at the centre. */
const slice = plan("A unit circle with a chord that subtends 45 degrees at its centre", 4, 4, (at, k) => {
  const [O, A, B] = [at(2, 2), at(4, 2), at(2 + 2 * Math.cos(Math.PI / 4), 2 + 2 * Math.sin(Math.PI / 4))];
  return [circle(O[0], O[1], 2 * k), line(O, A, { step: 1 }), line(O, B, { step: 1 }), line(A, B, { step: 2 }), words(O[0] + 40, O[1] - 16, "45°", { bold: true, step: 1 }), poly([O, A, B], { fill: 0, step: 3 })];
});

/** NDA Height and Distance. From /notes/nda-maths/height-distance and the past questions. */
export const NDA_HEIGHTS = chapter(
  { exam: "NDA", subject: "Mathematics", chapter: "Height & Distance", slug: "nda-heights" },
  [
    {
      title: "One right triangle",
      goal: "Put the height, the distance and the angle in one triangle and use tan.",
      recall: [
        ask("Tan values", r`What are $\tan 30^\circ$, $\tan 45^\circ$, $\tan 60^\circ$?`, r`$\frac1{\sqrt3}$, $1$, $\sqrt3$.`, undefined, triangle(30, ["√3", "1", "2"])),
        ask("Which ratio?", r`You know the slant length and want the height. sin, cos or tan?`, "sin: height over slant.", undefined, triangle(40, ["ground", "height", "slant"], "θ")),
      ],
      basic: [
        ask("Try it", r`A tower is seen at $45^\circ$ from 20 m away. How tall is it?`, "20 m.", undefined, sight("h", [[45, "right", "20 m"]])),
        idea("Sight triangle", r`\tan\theta = \frac{\text{height}}{\text{ground}}`, ["Depression from the top = elevation from the ground.", "Height and ground: tan.", "Slant length: sin or cos.", "Draw first, then pick."], sight("h", [[35, "right", "d"]], "top")),
        q("53ef47ce-c1d5-4d00-816f-52007887209f", sight("100 m", [[22.62, "right", ""]], "top"), { faster: r`$\tan = \frac{5}{12}$, so the ground is $100\times\frac{12}{5}$.` }),
        q("87f679f5-989c-44b4-bbb5-90ad736d6316", sight("122 m", [[48, "right", ""]], "top"), { trap: r`Length is $122\cot48^\circ = 122\tan42^\circ$. Do not pick $122\tan48^\circ$.` }),
        q("1b7f6028-d339-4eae-b436-e94584dcb1b4", triangle(60, ["2√3 m", "6 m", ""], "θ"), { faster: r`Flagstaff and its own shadow: $\tan\theta = \frac{6}{2\sqrt3} = \sqrt3$.` }),
        q("9d738a49-5fb5-4da5-8aad-719ea02bc2f2", triangle(67.5, ["", "height", "10 km"], "67.5°"), { trap: r`10 km is along the sight line: use $\sin$, not $\tan$.` }),
      ],
      build: [
        ask("Two heights", r`From one point, a pole top is seen at $30^\circ$, and the flag top above it at $45^\circ$. The ground is $\sqrt3$. Flag length?`, r`$\sqrt3 - 1$.`, r`Heights $1$ and $\sqrt3$.`, flag(root3, 1, root3, ["1", "?", "√3"])),
        q("1b682bde-cdc8-46b9-9c11-1b053264dc4c", after(ladder(6, 60)), { faster: r`Two sides of 6 m make it isosceles: the ladder stands at $2\times75^\circ - 90^\circ = 60^\circ$.` }),
        q("4642fcd9-c158-4280-85bd-ff597a02d7c4", ladder(9, 30), { trap: "The ladder top is 9 m below the flagstaff top, not at the top." }),
      ],
      exam: [
        idea("Shadows", r`\text{shadow} = h\cot\theta`, ["Low sun, long shadow.", r`Extra length $= h(\cot\theta_2 - \cot\theta_1)$.`, "Write both shadows with cot."], sight("h", [[60, "right", "s₁"], [45, "right", "s₂"]])),
        q("3bb47103-ed02-43ba-a8ef-6d0869a04bcd", sight("h", [[60, "right", ""], [45, "right", ""]]), { faster: r`$x = h\left(1-\frac1{\sqrt3}\right) = \frac{h(3-\sqrt3)}{3}$.` }),
        q("b419b5f1-4f2e-42be-a69d-0019fc7466bb", { faster: r`First shadow is $x$, second is $2x$: $\tan\theta = \frac{\sqrt3}{2} \approx 0.87$.` }),
        challenge("157c9f67-acc2-469c-9fed-28a19c6588d6", slice, { faster: r`Chord $= 2\sin\frac{\theta}{2} = 2\sin22.5^\circ$.` }),
      ],
      close: [
        wrong("Slant taken as ground", r`10 km away, so $h = 10\tan67.5^\circ$`, r`10 km is the sight line: $h = 10\sin67.5^\circ$.`, triangle(67.5, ["", "h", "10 km"])),
        recap("Height and ground: tan.", "Depression = elevation.", "Ladder top is below the flag top.", "Longer shadow, lower sun."),
        ...homework("50824b5b-6fe7-4d23-b23f-066cd1b717ad", "5c73b263-dc6e-404a-9452-b25222d7946f", "409855af-bc77-47f3-9e8a-6856805c3579", "0cc0f905-9e44-435e-b45d-442a780f02cb", "c77dd2d3-2bcf-4c50-ba37-61c3e02fd240", "d4b22b39-0d02-472d-9977-ae698e9f5637"),
      ],
    },
    {
      title: "Two viewpoints",
      goal: "Write two triangles with one common distance, then remove it.",
      recall: [
        ask("Same ground", r`A tower is seen at $45^\circ$ from a point $d$ away. A flag top above it at $60^\circ$. Which angle is bigger, and why?`, "The higher point: 60°.", undefined, flag(10, 10, 10 * root3, ["tower", "flag", "d"])),
        ask("Equal heights", r`If $\tan 30^\circ = \frac{h}{d}$, write $d$.`, r`$d = h\sqrt3$.`, undefined, triangle(30, ["d", "h", ""])),
      ],
      basic: [
        ask("Try it", r`From a point 10 m up, the top of a pole is seen level and its foot at $45^\circ$ below. How far is the pole?`, "10 m.", undefined, two("A man 10 m up sees a pole of the same height", 10, 10, 10, ["10 m", "10 m", "?"])),
        idea("Common distance", r`\frac{H}{d} = \tan\alpha, \quad \frac{H-h}{d} = \tan\beta`, ["Same ground distance for both lines.", r`The line from the top sees $H - h$, not $H$.`, "Divide the two to remove d."], two("Hill seen from the top and the foot of a building", 10, 30, 30, ["h", "H", "d"])),
        q("0597b94f-bc6a-48d6-85ed-54d793899945", two("Hill seen from the top and the foot of a building", 10, 15, 8.66, ["h", "H", ""]), { faster: r`$\tan$ values are $3:1$, so $H - h = H/3$.` }),
        q("a0d97a18-3dc5-4146-bb05-3836d6c47bed", two("Tower seen from the top and the foot of a pole", 10, 23.66, 23.66, ["pole", "tower", ""]), { faster: r`Take the ground $= \sqrt3$: $h_T = \sqrt3$, $h_P = \sqrt3 - 1$.` }),
        q("ab875421-2b37-4267-a517-3fdc7a1bbcbe", after(down(10, 7.32, 10, ["H", "h", "D"])), { faster: r`$\beta = 45^\circ$ means $H = D$.` }),
      ],
      build: [
        q("ed678582-4d83-43b5-b864-94022e5200e1", down(12, 5, 14, ["H", "h", "D"]), { trap: r`In NDA practice, 41 in 100 chose $\sin(\beta+\alpha)$. $h = D(\tan\beta - \tan\alpha)$ gives $\beta - \alpha$.` }),
        q("31d978c4-1aff-4259-a905-17f5d54c6270", after(flag(10, 10, 30, ["10", "20", "x"])), { trap: "The distances are 10 and 30. Neither is the flagstaff height 20." }),
        idea("Seen from two directions", r`AB^2 = h^2\cot^2 y - h^2\cot^2 x`, [r`Ground distances are $h\cot x$ and $h\cot y$.`, "South then east gives a right angle at A.", "Use Pythagoras on the ground."], corner),
        q("7e488e4a-e36c-443e-b523-25bfea2df3df", corner, { faster: r`Try $x = 45^\circ$, $y = 30^\circ$, $h = 1$: then $z^2 = 3 - 1 = 2$. Only the first option fits.` }),
      ],
      exam: [
        q("234235cb-85c5-4d16-9850-52564b673bd4", balloon, { faster: r`Centre distance $= \frac{r}{\sin(\alpha/2)}$, height $=$ distance $\times \sin\beta$.` }),
        q("09c2ae51-1ead-4ad0-ae4b-96d557c71180", after(lake), { trap: r`The image is $H$ below the lake, so it is $H+25$ below the eye.` }),
        q("9d52f35d-197e-46b4-89f3-504b39f8b835", scene("An observer 30 m up, level with the top of a 5 m flag on a 25 m building", 6.12, 30, [
          { from: [0, 0], to: [0, 30], says: "30 m", beside: "left" },
          { from: [6.12, 0], to: [6.12, 25], says: "25", step: 1 },
          { from: [6.12, 25], to: [6.12, 30], says: "5", step: 1 },
          { from: [0, 30], to: [6.12, 30], step: 2 },
          { from: [0, 30], to: [6.12, 25], step: 2 },
          { from: [0, 30], to: [6.12, 0], step: 3 },
        ]), { trap: "The eye is level with the flag top, so the flag angle starts from the level line." }),
        challenge("43977aa7-9638-4f8e-a05f-ca7a2d4a58ba", scene("A walk up a slope of 15 degrees towards a hill", 61.2, 61.2, [
          { from: [0, 0], to: [48.3, 12.9], says: "500 m", beside: "below", step: 1 },
          { from: [0, 0], to: [61.2, 61.2], step: 2 },
          { from: [48.3, 12.9], to: [61.2, 61.2], step: 3 },
          { from: [61.2, 0], to: [61.2, 61.2], says: "H" },
        ], [[[0, 0], "P"], [[48.3, 12.9], "Q"], [[61.2, 61.2], "T"]]), { faster: r`Angle at $P$ is $30^\circ$, at $Q$ is $120^\circ$, so $PT = 500\sqrt3$ and $H = PT\sin45^\circ$.` }),
      ],
      close: [
        wrong("Forgetting the offset", r`From the top, $\tan\beta = \frac{H}{d}$`, r`From the top of a building $h$, the rise is $H - h$.`, two("Hill seen from the top and the foot of a building", 10, 15, 8.66, ["h", "H", ""])),
        recap("Draw both sight lines.", "Keep one distance d for both.", "Subtract the eye height.", "Two directions: right angle on the ground."),
        ...homework("670cee52-233f-483b-847c-365ec7777ff7", "bc016e45-e857-4c1d-a55e-b120b662c5d3", "1c358df4-5093-48f6-a61c-992c7ca5aa3f", "1c99ccac-9203-417c-b7cc-54a828854565", "3c628ac5-5e1f-4853-b943-d3807986882f", "5bad5d87-08b1-45f1-83b1-70b1a85aa0f0"),
      ],
    },
  ],
);
