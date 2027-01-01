import { columns, figure, line, circle, poly, words } from "../figures";
import { withAnswer as after } from "../pictures";
import type { Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type P = [number, number];

/** A line with a head at its far end. */
function arrow(from: P, to: P, step?: number, ink = 0): Shape[] {
  const d = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const [ux, uy] = [(to[0] - from[0]) / d, (to[1] - from[1]) / d];
  const back: P = [to[0] - ux * 16, to[1] - uy * 16];
  return [line(from, back, { ink, step }), poly([to, [back[0] - uy * 8, back[1] + ux * 8], [back[0] + uy * 8, back[1] - ux * 8]], { fill: ink, step })];
}
/** A line between two round bodies that stops at their edges, so it never crosses what is written in them. */
function between(a: P, b: P, ra: number, rb: number, look: { dashed?: boolean; step?: number } = {}): Shape {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const [ux, uy] = [(b[0] - a[0]) / d, (b[1] - a[1]) / d];
  return line([a[0] + ux * ra, a[1] + uy * ra], [b[0] - ux * rb, b[1] - uy * rb], look);
}
/** A curve through the points, in one colour. */
const curve = (at: P[], ink: number): Shape[] => at.slice(1).map((p, i) => line(at[i], p, { ink }));
/** A charged body: + in the first colour, − in the second, its size written inside. */
const charge = (x: number, y: number, says: string, sign = 1, step?: number, radius = 26): Shape[] => [
  circle(x, y, radius, { fill: sign > 0 ? 0 : sign < 0 ? 1 : 2, step }),
  words(x, y, says, { bold: true, step }),
];
/** A length written over a line with two end ticks. */
const span = (a: number, b: number, y: number, says: string, step?: number): Shape[] => [
  line([a, y], [b, y], { step }),
  line([a, y - 8], [a, y + 8], { step }),
  line([b, y - 8], [b, y + 8], { step }),
  words((a + b) / 2, y + 24, says, { step }),
];
/** Two charges with the force on each: pulling together or pushing apart. */
const pair = (a: [string, number], b: [string, number], gap: string, force: string, pulls: boolean) =>
  figure(
    `Two charges ${a[0]} and ${b[0]}, ${gap} apart, ${pulls ? "pulling together" : "pushing apart"}.`,
    170,
    charge(170, 70, a[0], a[1]),
    charge(390, 70, b[0], b[1]),
    pulls ? [...arrow([198, 70], [262, 70], 1, 1), ...arrow([362, 70], [298, 70], 1, 1)] : [...arrow([142, 70], [70, 70], 1, 1), ...arrow([418, 70], [490, 70], 1, 1)],
    words(280, 30, force, { step: 1 }),
    span(170, 390, 124, gap),
  );
/** Charges on one straight line, placed to scale by `at`, with lengths below. */
const onLine = (alt: string, list: [at: number, says: string, sign: number, step?: number][], lengths: [number, number, string, number?][], extra: Shape[] = []) =>
  figure(
    alt,
    190 + 40 * Math.max(0, ...lengths.map((l) => l[3] ?? 0)),
    [[20, 0], ...list.map(([at]) => [at, 26]).sort((a, b) => a[0] - b[0]), [540, 0]].flatMap((to, i, all) => (i ? [between([all[i - 1][0], 80], [to[0], 80], all[i - 1][1], to[1], { dashed: true })] : [])),
    list.flatMap(([at, says, sign, step]) => charge(at, 80, says, sign, step)),
    lengths.flatMap(([a, b, says, row]) => span(a, b, 128 + (row ?? 0) * 40, says)),
    extra,
  );
/** Charges at the corners of a regular figure, listed clockwise from the top left or top. */
function corners(alt: string, list: [says: string, sign: number, name?: string][], turn: number, extra: Shape[] = []) {
  const at = list.map((_, i): P => {
    const t = (2 * Math.PI * i) / list.length + turn;
    return [280 + 100 * Math.sin(t), 150 - 100 * Math.cos(t)];
  });
  return figure(
    alt,
    300,
    at.map((p, i) => between(p, at[(i + 1) % at.length], 24, 24)),
    list.flatMap(([says, sign, name], i) => [
      ...charge(at[i][0], at[i][1], says, sign, undefined, 24),
      ...(name ? [words(280 + (at[i][0] - 280) * 1.48, 150 + (at[i][1] - 150) * 1.38, name)] : []),
    ]),
    circle(280, 150, 4, { fill: 2 }),
    extra,
  );
}
/** Plates with layers between them. Stacked layers share the gap; side by side layers share the area. */
function plates(alt: string, how: "stacked" | "side", layers: [part: number, says: string, paint?: number][], over = "") {
  let done = 0;
  const [left, wide, top, tall] = [130, 300, 50, 150];
  return figure(
    alt,
    240,
    layers.flatMap(([part, says, paint], i): Shape[] => {
      const from = done;
      done += part;
      const step = i + 1;
      const [x, y, w, h] = how === "stacked" ? [left, top + from * tall, wide, part * tall] : [left + from * wide, top, part * wide, tall];
      return [
        poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], { fill: paint, dashed: true, step }),
        words(x + w / 2, y + h / 2, says, { step }),
      ];
    }),
    line([left - 20, top], [left + wide + 20, top], { ink: 0 }),
    line([left - 20, top + tall], [left + wide + 20, top + tall], { ink: 0 }),
    over ? [words(280, 22, over, { bold: true })] : [],
  );
}
/** A capacitor symbol on a wire that runs across. */
const cap = (x: number, y: number, says: string, step?: number): Shape[] => [
  line([x - 6, y - 18], [x - 6, y + 18], { ink: 0, step }),
  line([x + 6, y - 18], [x + 6, y + 18], { ink: 0, step }),
  ...(says ? [words(x, y - 34, says, { step })] : []),
];
/** A wire through the capacitors at `spots`, from x = a to x = b. */
const branch = (a: number, b: number, y: number, spots: [number, string][], step?: number): Shape[] => {
  const cuts = [a, ...spots.flatMap(([x]) => [x - 6, x + 6]), b];
  return [
    ...cuts.flatMap((x, i) => (i % 2 ? [] : [line([x, y], [cuts[i + 1], y], { step })])),
    ...spots.flatMap(([x, says]) => cap(x, y, says, step)),
  ];
};
/** A round body of radius `radius`, its words under it. */
const ball = (x: number, y: number, radius: number, says: string, paint = 0, step?: number): Shape[] => [
  circle(x, y, radius, { fill: paint, step }),
  words(x, y + radius + 22, says, { step }),
];
/** A closed surface, with whatever is inside. */
const surface = (alt: string, inside: string, out: string, radius = 80) =>
  figure(
    alt,
    240,
    circle(280, 120, radius, { dashed: true }),
    charge(280, 120, inside, 1),
    [0, 1, 2, 3, 4, 5, 6, 7].flatMap((i) => {
      const t = (Math.PI * i) / 4;
      return arrow([280 + 30 * Math.cos(t), 120 + 30 * Math.sin(t)], [280 + 112 * Math.cos(t), 120 + 112 * Math.sin(t)], 1, 1);
    }),
    words(460, 30, out, { step: 1 }),
  );
/** A dipole in a field that runs to the right, its axis at `degrees` to it. */
const dipole = (degrees: number, says: string) => {
  const t = (degrees * Math.PI) / 180;
  const [dx, dy] = [80 * Math.cos(t), -80 * Math.sin(t)];
  return figure(
    `A dipole at ${degrees} degrees to a field that points to the right.`,
    250,
    [15, 235].flatMap((y) => arrow([40, y], [520, y], undefined, 1)),
    line([280 - dx, 125 - dy], [280 + dx, 125 + dy], { ink: 0, step: 1 }),
    charge(280 - dx, 125 - dy, "−", -1, 1, 18),
    charge(280 + dx, 125 + dy, "+", 1, 1, 18),
    words(500, 40, "E"),
    words(140, 150, says, { step: 1 }),
  );
};

/** MHT-CET Electrostatics. From /notes/mht-cet-physics/electrostatics and the past questions. */
export const CET_PHYSICS_ELECTROSTATICS = chapter(
  { exam: "MHT-CET", subject: "Physics", chapter: "Electrostatics", slug: "cet-physics-electrostatics" },
  [
    {
      title: "Coulomb's law",
      goal: "Say how a force changes with charge, distance and medium, and balance a third charge.",
      recall: [
        ask("Push or pull?", "A charge +3 C is near a charge −3 C. Do they push or pull?", "They pull. Unlike charges attract, like charges repel.", undefined, after(pair(["+3", 1], ["−3", -1], "r", "F", true))),
        ask("Halve the distance", "Two charges are 2 m apart. They are brought to 1 m. What happens to the force?", "It becomes 4 times.", r`$F \propto \frac{1}{r^2}$`, after(columns(["2 m", [[1, "F"]]], ["1 m", [[4, "4F"]]]))),
      ],
      basic: [
        ask("Double one charge", "Only one of the two charges is doubled. What happens to the force on the OTHER one?", "It doubles too. Both forces of a pair are always equal.", undefined, after(pair(["2q", 1], ["q", 1], "r", "2F on each", false))),
        idea("Coulomb's law", r`F = \frac{1}{4\pi\varepsilon_0}\,\frac{q_1 q_2}{r^2}`, [r`$\frac{1}{4\pi\varepsilon_0} = 9 \times 10^9$ SI units.`, "Charges multiply, distance squares underneath.", "Both charges feel the same size of force."], pair(["q₁", 1], ["q₂", 1], "r", "F on each", false)),
        q("659cc8ad-1dde-4246-937b-842767b37389", { faster: "Charge doubled gives 2. Distance halved gives 4. Multiply: 8." }, after(columns(["before", [[1, "F"]]], ["charge ×2", [[2, "2F"]]], ["r halved", [[8, "?"]]]))),
        q("07786152-2162-4f6f-86c1-d576c832b397", { faster: "1.1 × 0.9 = 0.99, so 100 N becomes 99 N.", trap: "+10% and −10% do not cancel. The product loses 1%." }, after(columns(["before", [[100, "100 N"]]], ["after", [[99, "?"]]]))),
        q("db036321-d4c3-440d-a00d-86bdebcab250", after(pair(["−2", -1], ["+2", 1], "same r", "4 N", true)), { trap: "Add −4 C to EACH charge: they become −2 C and +2 C, so they now attract." }),
      ],
      build: [
        idea("Inside a medium", r`F_{med} = \frac{F_{air}}{K}`, ["K is the dielectric constant. A medium weakens the force.", r`Same force: $r_{med} = \frac{r_{air}}{\sqrt{K}}$.`, "So the charges must come closer in the medium."], columns(["air", [[3, "F"]]], ["K = 3", [[1, "F/3"]]])),
        q("be9a1413-8c31-48ca-ada2-523cc1c2f958", { trap: "A medium never makes the force bigger, so 5F cannot be right." }),
        q("b9aab563-74a9-44e0-bbc1-f2209cbcbd86", { faster: r`Closer in the medium: $y < x$, by $\sqrt{k}$.` }, after(onLine("The same force: distance x in air, a shorter distance y in the medium.", [[100, "q", 1], [460, "q", 1]], [[100, 460, "x in air"], [100, 220, "y = ? in medium", 1]]))),
        q("dbe4a1d3-6734-466b-85e5-a402af6047ce", after(columns(["before", [[16, "4 × 4"]]], ["after", [[9, "3 × 3"]]])), { trap: "25% leaves A, and it also cancels 25% of B. Both become 3q in size, not 3q and 4q." }),
      ],
      exam: [
        idea("Balancing a charge", r`\vec F_{1} + \vec F_{2} = 0`, ["Write the two forces on ONE charge only.", "Opposite in direction, equal in size.", "The charge being balanced cancels out."], figure("A charge pushed one way by one charge and pulled back by another.", 140, charge(280, 70, "Q", 1), arrow([308, 70], [430, 70], 1, 0), arrow([252, 70], [130, 70], 2, 1), words(400, 36, "from q₁", { step: 1 }), words(160, 36, "from q₂", { step: 2 }))),
        q("553994cc-110d-4695-830f-4ed26c3c5385", onLine("Two balls of charge q, and a third ball holding q/2 midway between them.", [[100, "q/2", 1], [280, "q/2", 1, 1], [460, "q", 1]], [[100, 280, "r/2"], [280, 460, "r/2"]]), { trap: "The ball that was touched now has only q/2." }),
        q("04039c5c-b975-48af-a548-76d880e049ef", onLine("A charge Q midway between two charges +q.", [[100, "+q", 1], [280, "Q", 0, 1], [460, "+q", 1]], [[100, 280, "d"], [280, 460, "d"]]), { faster: "Middle charge balancing two equal ends: −(end charge) ÷ 4." }),
        q("327a9dd9-2d9f-4d47-92b7-04c559459131", onLine("3Q at x = 0, q at one third and Q at 1.", [[70, "3Q", 1], [220, "q", 0, 1], [520, "Q", 1]], [[70, 220, "1/3"], [220, 520, "2/3"]]), { trap: r`Q is $\frac23$ from q, not $\frac13$. q must pull Q back, so it is negative.` }),
        challenge("b354fe5b-6a77-47a4-b939-ec859bbdddca", figure("A small charge going round a fixed charge in a circle.", 250, circle(280, 120, 100, { dashed: true }), charge(280, 120, "q₁", 1), charge(380, 120, "q₂", -1, 1, 22), arrow([358, 120], [318, 120], 2, 1), words(460, 40, "radius r"))),
      ],
      close: [
        wrong("Charge moved to one side only", "25% goes from +4q to −4q: the force is between 3q and 4q.", "The −4q also loses: it is between 3q and 3q.", columns(["wrong", [[12, "3 × 4"]]], ["right", [[9, "3 × 3"]]])),
        recap(r`$F \propto \frac{q_1 q_2}{r^2}$.`, "Medium: divide by K.", "Touching equal balls: charges share equally.", "Balance: forces on one charge, equal and opposite."),
        ...homework("574f7d4b-97d7-44be-9492-67c14ef0cd3a", "5a399088-6fac-4b68-b10b-1cba3f0bd458", "b8fd5331-4215-4cb2-90d3-fecbf07a7fd6", "ffcddee3-1a02-44a2-b707-1842f8a61c22", "94d83523-f509-4fb3-a097-95c3c864f2c2", "8da58d9c-3318-40fd-921f-d9d27cbd48dc"),
      ],
    },
    {
      title: "Electric field",
      goal: "Find the force on a charge in a field, the zero field point, and the field at a centre.",
      recall: [
        ask("Force from field", "A field is 5 N/C. What is the force on a 2 C charge?", "10 N.", r`$F = qE$`, figure("A charge in a field.", 150, [30, 120].flatMap((y) => arrow([60, y], [500, y], undefined, 1)), charge(280, 75, "2 C", 1), words(520, 75, "E"))),
        ask("Which way?", "Which way does the field of a negative charge point?", "Towards the charge.", undefined, after(figure("Field arrows pointing into a negative charge.", 240, charge(280, 120, "−q", -1), [0, 1, 2, 3, 4, 5].flatMap((i) => {
          const t = (Math.PI * i) / 3;
          return arrow([280 + 110 * Math.cos(t), 120 + 110 * Math.sin(t)], [280 + 36 * Math.cos(t), 120 + 36 * Math.sin(t)], 1, 1);
        })))),
      ],
      basic: [
        ask("Midway", "Two equal positive charges. What is the field exactly midway?", "Zero. The two fields are equal and opposite.", undefined, after(onLine("Two equal charges with opposite field arrows at the middle.", [[100, "+q", 1], [460, "+q", 1]], [], [circle(280, 80, 5, { fill: 2 }), ...arrow([280, 60], [360, 60], 1, 1), ...arrow([280, 60], [200, 60], 2, 1)]))),
        idea("Field of a point charge", r`E = \frac{1}{4\pi\varepsilon_0}\,\frac{q}{r^2}, \qquad F = qE`, ["Out of a positive charge, into a negative one.", "Lines of force never cross, and stop at a conductor.", r`Uniform field: $a = \frac{qE}{m}$.`], figure("Field lines going from a positive charge to a negative one.", 220, charge(140, 110, "+", 1), charge(420, 110, "−", -1), arrow([170, 110], [390, 110], 1, 1), ...[-1, 1].flatMap((s) => [line([150, 110 + s * 24], [230, 110 + s * 80], { ink: 1, step: 2 }), ...arrow([230, 110 + s * 80], [330, 110 + s * 80], 2, 1), line([330, 110 + s * 80], [410, 110 + s * 24], { ink: 1, step: 2 })]))),
        q("50d45b9e-200a-4a9f-b5d6-c5131359588b", { faster: r`Own charge over own mass: $\frac{3e}{2m}$, times E.` }, figure("A charge 3e of mass 2m pushed by a field.", 150, [30, 130].flatMap((y) => arrow([60, y], [500, y], undefined, 1)), charge(200, 80, "3e", 1), arrow([232, 80], [360, 80], 1), words(420, 80, "a = ?", { step: 1 }), words(520, 80, "E"))),
        q("37c66319-c558-4012-8b28-33c56d2d0bbf", { faster: "Field is 3000 N over 3 C = 1000 N/C. Over 0.01 m that is 10 V." }, figure("A 3 C charge in a field, and two points 1 cm apart along it.", 200, [30, 110].flatMap((y) => arrow([60, y], [500, y], undefined, 1)), charge(150, 70, "3 C", 1), arrow([180, 70], [270, 70], 1), words(290, 70, "3000 N", { side: "start", step: 1 }), span(390, 470, 150, "1 cm"), words(520, 70, "E"))),
        q("874a590b-80fa-4a61-96c9-444c72fe09a0", { faster: r`Momentum is $qEt$, and KE is $\frac{(qEt)^2}{2m}$.` }, figure("Speed growing steadily with time.", 220, arrow([80, 190], [500, 190]), arrow([80, 190], [80, 20]), line([80, 190], [440, 50], { ink: 0, step: 1 }), words(500, 210, "t"), words(110, 20, "v", { side: "start" }), words(330, 60, "a = qE/m", { side: "end", step: 1 }))),
      ],
      build: [
        idea("Where is the field zero?", r`\frac{q_1}{x_1^{2}} = \frac{q_2}{x_2^{2}}`, ["Like charges: between them, nearer the smaller one.", "Unlike charges: outside, beyond the smaller one.", "Take square roots before solving."], onLine("Unlike charges: the zero point is outside, beyond the smaller charge.", [[100, "+9q", 1], [340, "−q", -1]], [], [circle(460, 80, 7, { fill: 2, step: 1 }), words(460, 40, "E = 0", { step: 1 })])),
        q("ddb6eba5-e7e7-412a-99c8-0a7f63cf7905", after(onLine("Charges e and 4e with a charge q between them.", [[70, "+e", 1], [220, "+q", 1, 1], [520, "+4e", 1]], [[70, 220, "x = ?"], [70, 520, "d", 1]])), { faster: "Distances go as the square roots: 1 to 2. So x is one third of d." }),
        q("35d1cae2-9bc5-44e4-9e35-417a105ac5da", { trap: "L/4 looks at a point between them. There both fields point the same way and add." }, after(onLine("+8q at the origin and −2q at L, the point P to be found.", [[70, "+8q", 1], [280, "−2q", -1]], [[70, 280, "L"]], [words(500, 40, "P ?")]))),
        q("5bce7a31-16a6-42f4-b8cc-d17a8c9a9646", onLine("+6q and −3q a distance L apart, and a proton beyond −3q.", [[70, "+6q", 1], [220, "−3q", -1], [520, "p", 1, 1]], [[70, 220, "L"], [70, 520, "distance = ?", 1]]), { faster: "The answer must be more than L. Only the first and second are; 6/3 is not a square, so √2 stays." }),
      ],
      exam: [
        idea("Fields at a centre", r`\vec E_{net} = \vec E_1 + \vec E_2 + \cdots`, ["Same charges on opposite corners cancel.", "Opposite charges on opposite corners add.", "Cross out pairs first, then add what is left."], corners("A square with equal charges on opposite corners.", [["+q", 1], ["+q", 1], ["+q", 1], ["+q", 1]], -Math.PI / 4, [words(280, 185, "E = 0")])),
        q("5a272475-5846-46f6-b227-1c8225bbbc1a", corners("A regular hexagon ABCDEF with charges +q, −q, −q, +q, +Q, −q.", [["+q", 1, "A"], ["−q", -1, "B"], ["−q", -1, "C"], ["+q", 1, "D"], ["Q", 0, "E"], ["−q", -1, "F"]], -Math.PI / 6), { faster: "A with D, and C with F, cancel. Only B is left against E." }),
        q("379b809c-83fb-40ed-8f68-71d0043fa901", figure("Charge Q at A, charge −2Q at B, and the midpoint M between them.", 190, between([100, 80], [460, 80], 30, 44, { dashed: true }), charge(100, 80, "Q", 1, undefined, 30), charge(460, 80, "−2Q", -1, undefined, 44), circle(280, 80, 6, { fill: 2 }), words(280, 45, "M"), span(100, 280, 140, "d/2"), span(280, 460, 140, "d/2")), { trap: "At half the distance each field is 4 times. Both point the same way: 4E + 8E." }),
        challenge("f1f02e6e-ba50-4011-bb03-593a1462ba59", figure("A charged bob hanging from a thread, the electric force up and weight down.", 250, line([200, 20], [360, 20], { ink: 0 }), line([280, 20], [280, 130]), charge(280, 150, "+", 1, undefined, 20), arrow([310, 140], [310, 60], 1), arrow([280, 174], [280, 240], 2, 1), words(330, 80, "qE", { side: "start", step: 1 }), words(300, 220, "mg", { side: "start", step: 2 }), words(210, 90, "L")), { trap: "Electric force up takes away from gravity. The bob swings slower." }),
      ],
      close: [
        wrong("Looking between unlike charges", "Zero field of +8q and −2q lies between them.", "Between them both fields point to −2q and add. Look beyond −2q.", onLine("Between +8q and −2q both field arrows point right.", [[100, "+8q", 1], [460, "−2q", -1]], [], [...arrow([240, 45], [330, 45], 1, 0), ...arrow([240, 115], [330, 115], 2, 1)])),
        recap(r`$E = \frac{kq}{r^2}$ and $F = qE$.`, "Zero point: outside for unlike, between for like charges.", "Cancel opposite pairs before adding.", r`In a uniform field: $a = \frac{qE}{m}$ and $V = Ed$.`),
        ...homework("0f07582c-966f-4b90-b87e-93b7e25d5682", "a6647f64-3e12-4f2f-abba-1b78bbcf7632", "3e1342d5-fe85-43ac-93a3-46fa0297afa0", "94ce31f1-6544-4f7b-9ada-8e8282cfe1cc", "25533b72-51b7-4d6b-bebc-a29140aa7786", "bf52464b-f4ae-40b0-967c-37a7946444ce"),
      ],
    },
    {
      title: "Flux and Gauss's law",
      goal: "Use flux to find charge, and write the field of a sphere, sheet, conductor and line.",
      recall: [
        ask("Area of a sphere", "What is the surface area of a sphere of radius r?", r`$4\pi r^2$`, undefined, figure("A sphere with its radius.", 220, circle(280, 110, 90, { fill: 0 }), line([280, 110], [370, 110]), words(322, 90, "r"))),
        ask("Simple flux", r`A field of $5\,\text{N/C}$ crosses a flat area of $2\,\text{m}^2$ at right angles. What is the flux?`, r`$10\,\text{V m}$.`, r`$\phi = EA$`, figure("Field arrows crossing a flat plate at right angles.", 200, poly([[260, 20], [300, 40], [300, 180], [260, 160]], { fill: 0 }), [60, 100, 140].flatMap((y) => arrow([100, y], [470, y], 1, 1)), words(500, 100, "E"))),
      ],
      basic: [
        ask("A bigger bag", "A charge sits in a balloon. The balloon is blown up to twice the size. Does the number of field lines leaving it change?", "No. The same lines still come out.", undefined, after(surface("Field lines leaving a small closed surface.", "q", "same lines", 60))),
        idea("Gauss's law", r`\phi = \frac{q_{inside}}{\varepsilon_0}`, ["Only the charge inside counts.", "Size and shape of the surface do not matter.", "Out is positive, in is negative.", r`Unit of flux: $\text{V m}$.`], surface("A charge inside a closed surface, field lines crossing it.", "q", "φ")),
        q("53275872-d385-4fbc-9939-19148d7564c6", surface("A point charge inside a spherical Gaussian surface.", "q", "radius ↑", 95)),
        q("d3469c3b-a5e3-4843-b426-9ed675acecbc", figure("Flux going into a closed surface and flux coming out.", 200, circle(280, 100, 80, { dashed: true }), words(280, 100, "q = ?"), arrow([60, 100], [196, 100], 1, 1), arrow([364, 100], [500, 100], 2), words(110, 70, "φ₁ in", { step: 1 }), words(450, 70, "φ₂ out", { step: 2 })), { faster: "Charge is ε₀ times (out − in). Fix the order first." }),
        q("a425467a-be00-49fc-a1ac-b9ec4052604e", figure("A cube with a charge at its centre and two opposite faces shaded.", 240, poly([[170, 60], [200, 30], [200, 180], [170, 210]], { fill: 1 }), poly([[350, 60], [380, 30], [380, 180], [350, 210]], { fill: 1 }), line([170, 60], [350, 60]), line([200, 30], [380, 30]), line([170, 210], [350, 210]), line([200, 180], [380, 180], { dashed: true }), charge(275, 120, "Q", 1)), { faster: "Six equal faces. Two faces take 2/6 of Q/ε₀." }),
      ],
      build: [
        q("f223e34a-b30f-49b1-8a73-183b0bcc4da3", figure("A closed hollow cylinder with charge q inside: flat faces A and C, curved surface B.", 220, line([140, 50], [420, 50], { ink: 0 }), line([140, 170], [420, 170], { ink: 0 }), poly([[140, 50], [165, 70], [175, 110], [165, 150], [140, 170], [115, 150], [105, 110], [115, 70]], { fill: 1 }), poly([[420, 50], [445, 70], [455, 110], [445, 150], [420, 170], [395, 150], [385, 110], [395, 70]], { fill: 1 }), charge(280, 110, "q", 1), words(70, 110, "A"), words(495, 110, "C"), words(280, 25, "B: flux φ")), { trap: "Both flat faces share what is left. Do not give it all to A." }),
        q("f389d6e5-93b5-473a-af82-34268d734afb", { trap: "14 cm is the diameter. The radius is 7 cm.", faster: r`$\phi = \frac{\sigma \times 4\pi R^2}{\varepsilon_0}$. The options are far apart, so round.` }, figure("A charged sphere of diameter 14 cm.", 230, circle(280, 105, 90, { fill: 0 }), span(190, 370, 105, "14 cm"), words(460, 30, "σ"))),
        idea("Four fields to know", r`E_{sheet} = \frac{\sigma}{2\varepsilon_0}, \qquad E_{cond} = \frac{\sigma}{\varepsilon_0}`, [r`Line charge $\lambda$: $E = \frac{\lambda}{2\pi\varepsilon_0 r}$.`, "Sphere outside: as if all charge sat at the centre.", "Inside a conductor: zero.", "The field leaves a surface at right angles."], figure("A thin sheet sends field both ways, a conductor only outward.", 240, line([140, 40], [140, 200], { ink: 0 }), [80, 160].flatMap((y) => [...arrow([146, y], [220, y], 1, 1), ...arrow([134, y], [60, y], 1, 1)]), poly([[330, 40], [390, 40], [390, 200], [330, 200]], { fill: 0 }), [80, 160].flatMap((y) => arrow([390, y], [510, y], 2, 1)), words(140, 22, "sheet"), words(360, 22, "conductor"))),
        q("c7c2fa15-6f56-4c86-ab8a-de0e2db9d9ea", after(columns(["sheet", [[1, "σ/2ε₀"]]], ["conductor", [[2, "σ/ε₀"]]])), { faster: "A conductor gives twice the sheet's field." }),
        q("f3668f4e-1703-43ae-9198-03ebf16220db", figure("A large flat sheet of charge and a point 20 cm from it.", 210, line([60, 160], [500, 160], { ink: 0 }), [120, 200, 280, 360, 440].flatMap((x) => arrow([x, 154], [x, 100], 1, 1)), circle(300, 70, 6, { fill: 2 }), words(320, 60, "E = ?", { side: "start" }), words(280, 190, "200 m² sheet")), { trap: "The 20 cm is not needed. Near a large sheet the field is the same at any distance." }),
      ],
      exam: [
        q("b50cb143-1596-4d16-ba5e-f1191a16e3ac", figure("A solid ball of charge with radius r.", 230, circle(280, 110, 90, { fill: 0 }), line([280, 110], [370, 110]), words(322, 90, "r"), circle(370, 110, 6, { fill: 2 }), words(390, 110, "E = ?", { side: "start" })), { faster: r`Total charge $\rho \frac43 \pi r^3$, field $\frac{kQ}{r^2}$. The r's leave one r on top.` }),
        q("35d5bb51-0d60-4a6c-a152-990e8f8de6c7", figure("A sphere of radius 0.1 m, and a point 0.2 m beyond its surface.", 220, circle(140, 100, 80, { fill: 0 }), line([140, 100], [220, 100]), circle(380, 100, 6, { fill: 2 }), span(220, 380, 100, "0.2 m"), words(170, 75, "0.1 m"), words(400, 80, "E = ?", { side: "start" })), { trap: "Measure from the centre: 0.1 + 0.2 = 0.3 m, not 0.2 m." }),
        q("94a08cfd-b396-4213-9f66-9a9e58ce1b70", figure("A long line of charge and a point 2 cm from it.", 220, line([150, 20], [150, 200], { ink: 0 }), [60, 110, 160].flatMap((y) => arrow([156, y], [270, y], 1, 1)), circle(330, 110, 6, { fill: 2 }), span(150, 330, 185, "2 cm"), words(350, 110, "9 × 10⁸ N/C", { side: "start" }), words(120, 40, "λ")), { faster: r`$E = \frac{2k\lambda}{r}$: use $k = 9 \times 10^9$ and it cancels the 9.` }),
        challenge("c214ff12-0ff0-412b-9166-b98e23d5a20d", figure("Two charged hemispheres pressed together by forces F.", 240, poly([[274, 25], [230, 37], [198, 69], [186, 113], [198, 157], [230, 189], [274, 201]], { fill: 0 }), poly([[286, 25], [330, 37], [362, 69], [374, 113], [362, 157], [330, 189], [286, 201]], { fill: 0 }), arrow([80, 113], [180, 113], 1, 1), arrow([480, 113], [380, 113], 1, 1), words(110, 85, "F"), words(450, 85, "F"), words(280, 220, "σ, radius R")), { faster: "Force = pressure σ²/2ε₀ × area πR². Read off σ²R²/ε₀." }),
      ],
      close: [
        wrong("Out and in the wrong way", r`$q = \varepsilon_0(\phi_{in} - \phi_{out})$`, r`$q = \varepsilon_0(\phi_{out} - \phi_{in})$. More coming out means positive charge inside.`, surface("A positive charge sends lines out of a surface.", "+", "out")),
        recap(r`$\phi = \frac{q_{inside}}{\varepsilon_0}$, whatever the surface.`, "Share flux between faces by symmetry.", r`Sheet $\frac{\sigma}{2\varepsilon_0}$, conductor $\frac{\sigma}{\varepsilon_0}$.`, "For a sphere, measure r from the centre."),
        ...homework("a10ce51d-66a7-44bf-b188-ee0d1eaa2ce5", "07254085-b65d-4a87-bbee-7fc2b931c985", "ffbc778d-f1f8-40e7-af27-9aa65a7966b2", "0bf3ab07-4ea1-453e-a21e-c0b53ac9ef90", "8a292f5f-0a7a-4a9f-ae2e-7ffff703caf6", "8d02cd3d-9302-4d26-a774-27af7f91f3b8"),
      ],
    },
    {
      title: "Electric potential",
      goal: "Add potentials with their signs, use equal potential, and go between potential and field.",
      recall: [
        ask("A negative charge", "Is the potential near a negative charge positive or negative?", "Negative. Potential carries the sign of the charge.", r`$V = \frac{kq}{r}$`, after(figure("Potential against distance for a negative charge: below zero.", 220, arrow([80, 60], [500, 60]), arrow([80, 210], [80, 20]), poly([[110, 200], [130, 160], [170, 118], [240, 94], [340, 80], [470, 72], [340, 80], [240, 94], [170, 118], [130, 160]]), words(500, 40, "r"), words(110, 22, "V", { side: "start" })))),
        ask("Adding", "One charge gives +5 V at a point, another gives +5 V there. Total?", "10 V. Potentials add as plain numbers, no directions.", undefined, after(columns(["first", [[5, "5 V"]]], ["both", [[5, "5 V"], [5, "5 V"]]]))),
      ],
      basic: [
        ask("Centre of a square", "Four charges +q sit at the corners. At the centre, is the field zero? Is the potential zero?", "Field zero. Potential not zero: it is four times one charge's.", undefined, corners("Four equal charges at the corners of a square.", [["+q", 1], ["+q", 1], ["+q", 1], ["+q", 1]], -Math.PI / 4)),
        idea("Potential of charges", r`V = \sum \frac{q_i}{4\pi\varepsilon_0 r_i}`, ["Add with signs. No directions.", "Same distance: add the charges first.", "Field zero and potential zero are separate questions."], figure("Potential falls as one over r, and field as one over r squared.", 230, arrow([80, 190], [500, 190]), arrow([80, 190], [80, 20]), curve([[120, 40], [160, 80], [220, 105], [300, 120], [470, 132]], 0), curve([[140, 30], [160, 100], [200, 145], [260, 168], [470, 180]], 1), words(390, 104, "V ∝ 1/r"), words(330, 152, "E ∝ 1/r²"), words(500, 210, "r"))),
        q("840b18aa-d3ae-4a5e-878d-613c40077b80", corners("A regular hexagon of side 10 cm with 1 µC at every corner.", [["1", 1], ["1", 1], ["1", 1], ["1", 1], ["1", 1], ["1", 1]], -Math.PI / 6, [line([280, 150], [354, 150], { dashed: true }), words(322, 130, "?")]), { faster: "Hexagon: centre to corner equals the side. So V = 6kq/a." }),
        q("be216d87-65ca-4eeb-acc2-e2bc6067017f", corners("An equilateral triangle with charges 2q, −q and −q.", [["2q", 1], ["−q", -1], ["−q", -1]], 0), { faster: "Charges add to zero and all are equally far, so V = 0. The fields cannot cancel." }),
        q("78c17d6c-f25d-4375-82c3-8aabd9713f7e", figure("A square of side 2L with +q on the top corners and −q on the bottom corners, point P on top side.", 270, between([180, 60], [380, 60], 26, 26), between([380, 60], [380, 240], 26, 26), between([380, 240], [180, 240], 26, 26), between([180, 240], [180, 60], 26, 26), charge(180, 60, "+q", 1), charge(380, 60, "+q", 1), charge(380, 240, "−q", -1), charge(180, 240, "−q", -1), circle(280, 60, 6, { fill: 2 }), words(280, 35, "P"), line([280, 60], [367, 217], { dashed: true, step: 1 }), words(300, 170, "√5 L", { side: "end", step: 1 }), words(230, 35, "L"), words(140, 150, "2L")), { trap: "1 + 1/√5 comes from dropping the minus signs." }),
      ],
      build: [
        idea("Work and equal potential", r`W = q\,(V_B - V_A)`, ["Equal potential surface: no work to move on it.", "Around a point charge these are spheres.", "The field is at right angles to them."], figure("Equal potential circles round a charge, with field arrows crossing them at right angles.", 240, circle(280, 120, 60, { dashed: true }), circle(280, 120, 105, { dashed: true }), charge(280, 120, "Q", 1), [0, 1, 2, 3].flatMap((i) => {
          const t = (Math.PI * i) / 2 + Math.PI / 4;
          return arrow([280 + 28 * Math.cos(t), 120 + 28 * Math.sin(t)], [280 + 118 * Math.cos(t), 120 + 118 * Math.sin(t)], 1, 1);
        }))),
        q("95f5a280-896d-4658-bc7c-0d346f27754b", figure("A square ABCD with a charge at its centre.", 260, poly([[190, 40], [370, 40], [370, 220], [190, 220]]), circle(280, 130, 127, { dashed: true, step: 1 }), charge(280, 130, "10", 1), words(170, 25, "A"), words(390, 25, "B"), words(390, 235, "C"), words(170, 235, "D")), { faster: "A and B are equally far from the centre, so no work. No sum needed." }),
        q("e1d6f646-f54b-446a-b14c-c6be68a1392f", figure("Two places: minus 10 volt and an unknown V, with 100 J of work for 4 C.", 200, line([80, 150], [200, 150], { ink: 0 }), line([360, 60], [480, 60], { ink: 1 }), arrow([140, 140], [420, 72], 1), words(140, 175, "−10 V"), words(420, 35, "V = ?"), words(230, 70, "100 J, 4 C")), { trap: "25 V is the rise in potential. The start is −10 V, so V = −10 + 25." }),
        idea("Field from potential", r`E = -\frac{dV}{dx}, \qquad V_B - V_A = -\int_A^B E\,dx`, ["The field points down the slope of V.", "Differentiate for E, integrate for V.", "Keep the minus sign."], figure("A rising potential, with the field pointing the other way.", 220, arrow([80, 180], [500, 180]), arrow([80, 180], [80, 20]), line([100, 170], [460, 50], { ink: 0, step: 1 }), arrow([360, 140], [240, 140], 2, 1), words(390, 140, "E", { step: 2 }), words(120, 22, "V", { side: "start" }), words(500, 205, "x"))),
        q("0b734fa8-ebe6-4a29-bc07-545258b50704", { faster: "Differentiate, put x, change sign: −(8 × 0.5 + 8)." }, figure("The slope of V = 4x² + 8x − 3 at x = 0.5.", 230, arrow([80, 150], [500, 150]), arrow([80, 220], [80, 20]), poly([[80, 190], [140, 172], [200, 150], [260, 124], [320, 94], [380, 60], [430, 30], [380, 60], [320, 94], [260, 124], [200, 150], [140, 172]]), circle(260, 124, 7, { fill: 1, step: 1 }), words(250, 100, "x = 0.5", { side: "end", step: 1 }), words(510, 175, "x"), words(110, 22, "V", { side: "start" }))),
        q("d7259a64-4705-4c21-91ac-ec477e80636c", { trap: "−120 is just the field at x = 2 with a minus. V needs the integral: −10x³." }, figure("The area under E = 30x² from 0 to 2.", 230, arrow([80, 190], [500, 190]), arrow([80, 190], [80, 20]), poly([[80, 190], [160, 184], [240, 160], [320, 118], [400, 40], [400, 190]], { fill: 0, step: 1 }), words(400, 215, "2"), words(500, 215, "x"), words(110, 22, "E", { side: "start" }))),
      ],
      exam: [
        q("b910a5ed-a0a0-495d-9f0e-6cfbdd5cbd83", figure("Two concentric half rings of radii R₁ and R₂.", 220, [60, 110].flatMap((R) => [poly(Array.from({ length: 19 }, (_, i): P => [280 - R * Math.cos((Math.PI * i) / 18), 150 - R * Math.sin((Math.PI * i) / 18)]).concat(Array.from({ length: 17 }, (_, i): P => [280 - R * Math.cos((Math.PI * (17 - i)) / 18), 150 - R * Math.sin((Math.PI * (17 - i)) / 18)])))]), circle(280, 150, 6, { fill: 2 }), words(250, 72, "R₁"), words(190, 30, "R₂"), words(280, 180, "V = ?")), { faster: "One half ring gives λ/4ε₀ for any radius. Two give twice that." }),
        q("7d8eb673-fcd0-4b77-af68-61468cf97a74", figure("A cube of side r with a charge at every corner and its centre marked.", 280, poly([[170, 90], [330, 90], [330, 250], [170, 250]]), poly([[240, 40], [400, 40], [400, 200], [240, 200]]), line([170, 90], [240, 40]), line([330, 90], [400, 40]), line([330, 250], [400, 200]), line([170, 250], [240, 200]), [[170, 90], [330, 90], [330, 250], [170, 250], [240, 40], [400, 40], [400, 200], [240, 200]].map(([x, y]) => circle(x, y, 10, { fill: 0 })), line([170, 250], [400, 40], { dashed: true, step: 1 }), circle(285, 145, 6, { fill: 2, step: 1 }), words(480, 110, "diagonal", { step: 1 }), words(480, 145, "√3 r", { step: 1 }), words(250, 265, "r")), { trap: "Centre to corner is half the body diagonal, √3 r/2, not r/2." }),
        challenge("97dd280b-e662-4bd8-ae3d-c9ee1065bb45", figure("Three concentric shells of radii a, b and c with charge densities plus, minus and plus.", 250, circle(280, 120, 40), circle(280, 120, 75), circle(280, 120, 110), words(280, 100, "+σ"), words(280, 62, "−σ"), words(280, 27, "+σ"), line([280, 120], [320, 120]), words(300, 140, "a")), { faster: "Each shell gives σ × radius / ε₀ at A, with its sign." }),
      ],
      close: [
        wrong("Dropping the minus", r`$-q$ adds $+\frac{kq}{r}$ to the potential.`, r`It adds $-\frac{kq}{r}$. Distances are positive, charges keep their sign.`, onLine("+q and −q at equal distances from a point: the potential there is zero.", [[100, "+q", 1], [460, "−q", -1]], [[100, 280, "r"], [280, 460, "r"]], [circle(280, 80, 6, { fill: 2 }), words(280, 40, "V = 0", { step: 1 })])),
        recap(r`$V = \sum\frac{kq}{r}$, with signs.`, "Same potential, no work.", r`$E = -\frac{dV}{dx}$.`, "Zero charge sum at equal distances: V = 0, E need not be."),
        ...homework("005d823f-08ee-4392-9c11-91af3a4c899c", "5ed1dc27-b79c-43a6-9501-1957099f3bec", "f4a8f35b-1c64-48a2-8acb-3d49be7958a4", "3a4c0041-66be-44d7-b354-e50ad1976298", "2710dd34-8adf-4269-98c4-8f7928a51568", "99648e13-7266-4304-b3e8-1779b090417b"),
      ],
    },
    {
      title: "Potential energy and the dipole",
      goal: "Add pair energies, find the work to move charges, and use torque and energy of a dipole.",
      recall: [
        ask("Sign of energy", "Charges +q and −q are close together. Is their potential energy positive or negative?", "Negative. Work is needed to pull them apart.", r`$U = \frac{kq_1q_2}{r}$`, after(pair(["+q", 1], ["−q", -1], "r", "U < 0", true))),
        ask("Count the pairs", "How many pairs do 3 charges make? And 4 charges?", "3 pairs, and 6 pairs.", undefined, after(figure("Three charges joined by three lines, four charges joined by six.", 200, poly([[60, 160], [140, 40], [220, 160]]), [[60, 160], [140, 40], [220, 160]].map(([x, y]) => circle(x, y, 14, { fill: 0 })), poly([[340, 40], [480, 40], [480, 170], [340, 170]]), line([340, 40], [480, 170]), line([480, 40], [340, 170]), [[340, 40], [480, 40], [480, 170], [340, 170]].map(([x, y]) => circle(x, y, 14, { fill: 1 }))))),
      ],
      basic: [
        ask("Push them closer", "Two positive charges are pushed closer. Does their energy rise or fall?", "It rises. You did work against their push.", undefined, after(columns(["far", [[1, "U"]]], ["half as far", [[2, "2U"]]]))),
        idea("Energy of a group", r`U = \sum_{pairs} \frac{k\,q_i q_j}{r_{ij}}`, ["One term for every pair, with signs.", "Three charges: three terms.", "Work by you = final U − starting U."], corners("Three charges with a line for each pair.", [["q₁", 0], ["q₂", 0], ["q₃", 0]], 0)),
        q("076b95cb-62ca-49cb-aaba-66adb17d198e", corners("Three 3 µC charges on an equilateral triangle of side 6 cm.", [["3", 1], ["3", 1], ["3", 1]], 0, [words(280, 225, "6 cm")]), { trap: "1.4 J is one pair. There are three." }),
        q("25724343-b638-47f1-b288-9f1d2b89dd22", onLine("q and q a distance 2r apart with −2q at the midpoint.", [[100, "q", 1], [280, "−2q", -1], [460, "q", 1]], [[100, 280, "r"], [280, 460, "r"], [100, 460, "2r", 1]]), { trap: "Do not forget the two end charges: their pair is 2r apart." }),
        q("02037d98-e42a-4c02-a51c-9f41e67eacbd", corners("Charges +q, +2q and +Q on an equilateral triangle.", [["+Q", 0], ["+q", 1], ["+2q", 1]], 0), { faster: "Equal sides: just set the sum of products to zero. 2q² + Qq + 2Qq = 0." }),
      ],
      build: [
        q("f5812b73-33b6-4dde-80ce-b43f3e08f1b5", { faster: "kq₁q₂ is 0.216 here. Times (12.5 − 10), from 1/0.08 − 1/0.10, gives 0.54 J." }, onLine("A 6 µC charge at A and a 4 µC charge moved 2 cm closer from B.", [[70, "6", 1], [420, "4", 1, 1], [510, "4", 1]], [[70, 510, "10 cm", 1], [70, 420, "8 cm"]], arrow([490, 40], [430, 40], 1, 1))),
        q("9a8347d0-5a58-4715-9b09-14e04f829857", figure("A right isosceles triangle with Q at the right angle and −2q at the other two corners.", 270, between([180, 50], [180, 220], 26, 26), between([180, 220], [350, 220], 26, 26), between([350, 220], [180, 50], 26, 26), charge(180, 220, "Q", 0), charge(180, 50, "−2q", -1), charge(350, 220, "−2q", -1), words(160, 135, "l", { side: "end" }), words(265, 250, "l"), words(300, 120, "√2 l", { side: "start" })), { trap: "The two −2q sit on the long side, √2 l apart." }),
        q("234f7486-6551-4a7c-8e02-c724d19d8b26", { faster: "In units of q²/x the pairs are −3, −1.5 and +1/3: about −4." }, onLine("q at A and B, 3x apart, and −3q at C, x from A.", [[100, "q", 1], [220, "−3q", -1], [460, "q", 1]], [[100, 220, "x"], [220, 460, "2x"], [100, 460, "3x", 1]])),
      ],
      exam: [
        idea("A dipole in a field", r`\tau = pE\sin\theta, \qquad U = -pE\cos\theta`, [r`$p = q \times$ length.`, r`Work: $W = pE(\cos\theta_1 - \cos\theta_2)$.`, "Lowest energy along the field, highest against it.", r`Own field: on the axis $\frac{2kp}{r^3}$, on the equator $\frac{kp}{r^3}$.`], dipole(35, "θ")),
        q("5b00d0ac-35a0-48a0-9a20-bfb8f8caaf25", dipole(90, "90°"), { faster: "Maximum torque is qlE: sin θ = 1." }),
        q("9d76b3e1-58a5-452d-80e0-fe97aeaec28a", after(columns(["to 60°", [[1, "pE/2"]]], ["to 180°", [[4, "2pE"]]])), { trap: "w/2 is the work up to 90°, not 60°. Work grows as 1 − cos θ." }),
        q("7a22aa68-d3de-4463-95c1-c5955e6e3b17", dipole(180, "180°"), { faster: "U = −pE cos θ is largest when cos θ = −1." }),
        challenge("ee618553-97ba-4af7-8e0f-b9d2cc47e77b", figure("Two opposite dipoles P and 27P with centres 24 cm apart.", 200, arrow([60, 90], [120, 90], 1), arrow([500, 90], [320, 90], 2, 1), circle(90, 90, 5, { fill: 2 }), circle(410, 90, 5, { fill: 2 }), words(90, 55, "P"), words(410, 55, "27P"), span(90, 410, 140, "24 cm")), { faster: "Axis fields go as p/x³. Cube roots 1 and 3: split 24 as 6 and 18." }),
      ],
      close: [
        wrong("sin for work", r`Work to turn through 60° is $pE\sin 60^\circ$.`, r`Work uses cos: $pE(1 - \cos 60^\circ) = \frac{pE}{2}$. sin is for torque.`, dipole(60, "60°")),
        recap("Energy of a group: every pair once, with signs.", "Work done = change in U.", r`Torque $pE\sin\theta$, energy $-pE\cos\theta$.`),
        ...homework("4201b771-afa6-47a2-a68e-b531f92a3f97", "8896092a-a0ee-4ca7-b31b-8679826aad14", "3968ec34-aa2d-42d5-8fc2-e8bb226a3546", "21006f86-0e7e-4896-983a-c8820cff6f8a", "56ee6d26-da5e-4bf4-80f1-e785fab88696", "4cef871b-49e0-4c06-b401-9d230cfbda01"),
      ],
    },
    {
      title: "Spheres, drops and plates",
      goal: "Share charge between spheres, merge drops, and use a parallel plate capacitor.",
      recall: [
        ask("27 drops", "27 equal drops make one big drop. How many times bigger is its radius?", "3 times.", r`Volume $\times 27$, so radius $\times 27^{1/3}$.`, after(figure("A small drop and a big drop with three times its radius.", 220, ball(150, 110, 30, "r", 1), ball(380, 100, 90, "3r")))),
        ask("Capacitance", "A body holds 10 C at 5 V. What is its capacitance?", "2 F.", r`$C = \frac{Q}{V}$`, figure("Charge against voltage: a straight line.", 232, arrow([80, 190], [500, 190]), arrow([80, 190], [80, 20]), line([80, 190], [400, 50], { ink: 0, step: 1 }), circle(400, 50, 6, { fill: 1, step: 1 }), words(400, 215, "5 V"), words(420, 50, "10 C", { side: "start", step: 1 }), words(500, 215, "V"), words(100, 22, "Q", { side: "start" }))),
      ],
      basic: [
        ask("Touch and part", "Two equal spheres, one with 6 µC and one with none, touch. What does each have after?", "3 µC each.", undefined, after(figure("Two equal touching spheres, 3 µC each.", 180, ball(220, 80, 60, "3 µC"), ball(340, 80, 60, "3 µC", 0)))),
        idea("Spheres joined", r`C = 4\pi\varepsilon_0 R, \qquad \frac{q_1}{q_2} = \frac{R_1}{R_2}`, ["Joined spheres reach one potential.", "Charge shares as the radius.", r`Surface density goes as $\frac{1}{R}$: sharper is denser.`], figure("A small and a large sphere joined by a wire.", 220, line([200, 100], [320, 100], { ink: 1, step: 1 }), ball(160, 100, 45, "R"), ball(390, 100, 90, "2R"))),
        q("b37bd7d1-4812-4620-9ae9-8b24aeac8b9c", figure("A large charged sphere of radius r touching a small uncharged one of radius r₁.", 240, ball(220, 100, 90, "r, Q"), ball(350, 100, 40, "r₁, 0", 1)), { faster: "Small sphere takes its share of the radii: r₁ out of r + r₁." }),
        q("d0e1156c-41d3-40d6-b43e-b7b7237db1e4", figure("Two spheres of radius a and b at the same potential.", 220, ball(160, 90, 45, "A: a"), ball(400, 90, 80, "B: b")), { faster: "σ = ε₀V/R, so σ goes as 1 over the radius." }),
        q("f69d4b0b-214b-4e17-9747-d06751b425e8", figure("Spheres of radius R and 2R with equal surface density, then joined by a wire.", 220, ball(160, 90, 45, "R"), ball(400, 90, 80, "2R"), line([205, 90], [320, 90], { ink: 1, step: 1 })), { trap: "Equal σ means charges 1 and 4, not 1 and 2." }),
      ],
      build: [
        idea("Merging drops", r`V_{big} = n^{2/3}\,v`, [r`Charge becomes $nq$.`, r`Radius becomes $n^{1/3}r$.`, r`Potential is $\frac{kQ}{R}$, so it becomes $n^{2/3}$ times.`], figure("Small drops join into one big drop.", 220, [[70, 60], [130, 60], [100, 110], [70, 160], [130, 160]].map(([x, y]) => circle(x, y, 22, { fill: 1 })), arrow([190, 110], [290, 110], 1), circle(400, 110, 85, { fill: 0, step: 2 }), words(400, 110, "n drops", { step: 2 }))),
        q("60c9bd5f-7fa7-443e-8841-e935b91938e4", { faster: "27 to the power 2/3 is 9." }, figure("27 drops at 20 V make one drop.", 215, ball(140, 95, 30, "20 V", 1), words(140, 30, "27 drops"), arrow([210, 95], [300, 95], 1), ball(410, 95, 80, "V = ?"))),
        q("71d6a5f5-46d5-407a-95cd-6a8c9bf629e5", figure("A big charged bubble of radius R breaks into 27 small bubbles of radius r.", 220, ball(130, 95, 90, "R"), arrow([240, 95], [310, 95], 1), [[360, 60], [430, 60], [500, 60], [395, 120], [465, 120]].map(([x, y]) => circle(x, y, 30, { step: 2 })), words(430, 190, "27 bubbles, r", { step: 2 })), { trap: "The charge splits into 27 parts. Force per area is σ²/2ε₀, and σ drops to one third." }),
        q("8af83fe2-3ca8-46ea-9280-1e5961c4ff41", figure("The earth as a sphere with volume V and area A.", 230, circle(280, 115, 90, { fill: 0 }), line([280, 115], [370, 115]), words(322, 95, "R"), words(80, 60, "V = 4πR³/3", { side: "start" }), words(390, 190, "A = 4πR²", { side: "start" })), { faster: "R = 3V/A. Put it in 4πε₀R." }),
      ],
      exam: [
        idea("Parallel plates", r`C = \frac{\varepsilon_0 A}{d}, \quad F = \frac{QE}{2}, \quad u = \tfrac12 \varepsilon_0 E^2`, [r`$E = \frac{\sigma}{\varepsilon_0} = \frac{V}{d}$ between the plates.`, "Each plate feels only the other plate's field: half.", r`Energy $U = u \times Ad$.`, "Plates side by side on one battery add."], figure("Two plates with field arrows between them and the pull on each.", 240, line([140, 60], [420, 60], { ink: 0 }), line([140, 180], [420, 180], { ink: 0 }), [200, 280, 360].flatMap((x) => arrow([x, 70], [x, 172], 1, 1)), arrow([450, 60], [450, 105], 2), arrow([450, 180], [450, 135], 2), words(470, 120, "F", { side: "start", step: 2 }), words(120, 60, "+Q", { side: "end" }), words(120, 180, "−Q", { side: "end" }))),
        q("e6447149-bc22-4d0d-bc15-cf39c63d56d4", figure("Three capacitors in parallel, each of area A/3, with gaps d, 2d and 3d.", 230, [[110, 40, "d"], [280, 80, "2d"], [450, 120, "3d"]].flatMap(([x, g, t], i) => [line([+x - 60, 40], [+x + 60, 40], { ink: 0, step: i + 1 }), line([+x - 60, 40 + +g], [+x + 60, 40 + +g], { ink: 0, step: i + 1 }), words(+x, 40 + +g + 25, String(t), { step: i + 1 })]), words(280, 215, "each area A/3")), { faster: "One third of ε₀A/d, times (1 + 1/2 + 1/3) = 11/6." }),
        q("13edbdbd-7602-4b40-b663-df7ac59ff90d", figure("Plates with charge Q and field E between them, and the force on one plate.", 220, line([140, 50], [420, 50], { ink: 0 }), line([140, 170], [420, 170], { ink: 0 }), [200, 280, 360].flatMap((x) => arrow([x, 60], [x, 160], 1, 1)), words(100, 50, "+Q"), words(100, 170, "−Q"), arrow([450, 50], [450, 110], 2), words(470, 80, "F = ?", { side: "start", step: 2 })), { trap: "QE uses the whole field. A plate cannot push itself, so take E/2." }),
        q("d883042d-1405-4ec0-b0e8-dc0a16eafed0", { faster: r`$u = \frac{\sigma^2}{2\varepsilon_0}$ with $\sigma = \frac{q}{A}$: q and A both squared.` }),
        challenge("19ca8a57-54a7-4873-a5f3-98c9264c09cc", figure("Isolated plates pulled from separation d to 3d.", 260, line([90, 60], [250, 60], { ink: 0 }), line([90, 110], [250, 110], { ink: 0 }), arrow([270, 100], [320, 100], 1, 1), line([340, 60], [500, 60], { ink: 0, step: 1 }), line([340, 210], [500, 210], { ink: 0, step: 1 }), words(170, 85, "d"), words(420, 135, "3d", { step: 1 }), words(170, 30, "charged to V₀"), words(420, 30, "isolated", { step: 1 })), { trap: "The final energy is three times the first. The work is only the increase." }),
      ],
      close: [
        wrong("Potential of the big drop", r`$n$ drops give $n$ times the potential.`, r`Radius grows too, so $V = n^{2/3} v$. For 27 drops: 9 times.`, columns(["wrong", [[27, "27v"]]], ["right", [[9, "9v"]]])),
        recap(r`Joined spheres: $q \propto R$, $\sigma \propto \frac1R$.`, r`Drops: $V = n^{2/3} v$.`, r`$C = 4\pi\varepsilon_0 R$ and $\frac{\varepsilon_0 A}{d}$.`, r`Force between plates $\frac{QE}{2}$.`),
        ...homework("6e3bfbe6-ed10-4e14-a1cf-7da2d7fbc36b", "7520a6dc-19a2-44b5-a4ac-36afac284499", "3b623543-fd39-4eea-ba38-f2eff2f3b23b", "74198b7c-08f0-430a-821a-793ca7ab8179", "36d2e982-95d5-406f-8cfa-0b8d7c8df0b1", "16b0b817-2d51-44a4-98b1-061da2de3ea6"),
      ],
    },
    {
      title: "Capacitor groups and energy",
      goal: "Reduce a network, share voltage and charge, and follow the energy.",
      recall: [
        ask("Two 6 µF", "Join two 6 µF capacitors. What do you get in series, and in parallel?", "3 µF in series, 12 µF in parallel.", undefined, figure("Two capacitors in series above, two in parallel below.", 270, branch(100, 460, 60, [[220, "6"], [340, "6"]]), branch(180, 380, 160, [[280, "6"]]), branch(180, 380, 240, [[280, "6"]]), line([180, 160], [180, 240]), line([380, 160], [380, 240]), line([120, 200], [180, 200]), line([380, 200], [440, 200]))),
        ask("Stored energy", "A 2 F capacitor is at 3 V. How much energy does it hold?", "9 J.", r`$U = \tfrac12 CV^2$`, figure("Voltage rises with charge: the energy is the shaded triangle.", 232, arrow([80, 190], [500, 190]), arrow([80, 190], [80, 20]), poly([[80, 190], [400, 50], [400, 190]], { fill: 0, step: 1 }), words(400, 215, "6 C"), words(420, 50, "3 V", { side: "start" }), words(500, 215, "Q"), words(100, 22, "V", { side: "start" }))),
      ],
      basic: [
        ask("Which is bigger?", "Three capacitors C each. Which group holds more: all in series or all in parallel?", "Parallel: 3C. Series gives only C/3.", undefined, after(columns(["series", [[1, "C/3"]]], ["parallel", [[9, "3C"]]]))),
        idea("Series and parallel", r`\frac1{C_s} = \sum\frac1{C_i}, \qquad C_p = \sum C_i`, ["Series: same charge, voltages add.", "Parallel: same voltage, charges add.", "Reduce the innermost group first.", "Two points joined by wire are one point."], figure("A series pair, then a third capacitor across both.", 230, branch(100, 460, 80, [[220, "C₁"], [340, "C₂"]]), branch(100, 460, 180, [[280, "C₃"]]), line([100, 80], [100, 180]), line([460, 80], [460, 180]), line([50, 130], [100, 130]), line([460, 130], [510, 130]))),
        q("ef7c85b9-609a-4440-ba36-8553acbf7741", { faster: "3C in series with 3C is half of 3C." }, after(figure("Two groups of 3C each, in series between A and B.", 200, branch(80, 280, 100, [[180, "3C"]], 1), branch(280, 480, 100, [[380, "3C"]], 2), words(55, 100, "A"), words(505, 100, "B")))),
        q("cee9cc3b-07d9-476b-b40d-2475b0627748", figure("Between A and B: three capacitors in parallel, and beside them two in series.", 285, [45, 115, 185].flatMap((y) => branch(140, 420, y, [[280, "C"]])), branch(140, 420, 258, [[220, "C"], [340, "C"]]), line([140, 45], [140, 258]), line([420, 45], [420, 258]), line([80, 150], [140, 150]), line([420, 150], [480, 150]), words(55, 150, "A"), words(505, 150, "B"))),
        q("dc49323a-c050-4756-bbbb-44d2574da9b1", { faster: "Answer is just under 1 µF, and two in series give 1 µF. So two 2 µF in series with a big group." }, after(figure("Five capacitors in parallel, then two in series.", 260, [50, 95, 140, 185, 230].flatMap((y) => [line([70, y], [114, y]), line([114, y - 15], [114, y + 15], { ink: 0 }), line([126, y - 15], [126, y + 15], { ink: 0 }), line([126, y], [170, y])]), line([70, 50], [70, 230]), line([170, 50], [170, 230]), branch(170, 500, 140, [[290, "2"], [410, "2"]]), words(120, 15, "five of 2 µF")))),
      ],
      build: [
        q("438e8f5f-3308-4972-856a-af1ce6d02b68", figure("C₁ and C₂ in parallel, then C₃ in series with them, across V.", 240, branch(100, 260, 60, [[180, "C₁"]]), branch(100, 260, 160, [[180, "C₂"]]), line([100, 60], [100, 160]), line([260, 60], [260, 160]), branch(260, 480, 110, [[370, "C₃"]]), line([60, 110], [100, 110]), line([60, 110], [60, 210]), line([480, 110], [480, 210]), line([60, 210], [480, 210]), words(270, 232, "V")), { faster: "In series the smaller capacitance takes more volts: C₃ gets the other part's share." }),
        q("db39b5fa-42a6-448e-91cb-93bc3d1ed8cf", after(columns(["series", [[1, "x"]]], ["parallel", [[9, "9x"]]])), { faster: "Same voltage: energy goes as capacitance. C/3 against 3C." }),
        q("589b941d-b31e-4863-abab-859ad8130c6d", figure("n₁ capacitors C₁ in series at 6 V, and n₂ capacitors C₂ in parallel at 2 V.", 250, branch(60, 500, 60, [[160, "C₁"], [280, "C₁"], [400, "C₁"]]), words(280, 100, "n₁ in series, 6 V"), [150, 195].flatMap((y) => branch(180, 380, y, [[280, ""]])), line([180, 150], [180, 195]), line([380, 150], [380, 195]), words(280, 235, "n₂ of C₂ in parallel, 2 V")), { trap: "Series is C₁/n₁, not n₁C₁. And square the voltages: 36 and 4." }),
        idea("Energy and joining", r`U = \frac{Q^2}{2C}, \qquad V = \frac{C_1V_1 \pm C_2V_2}{C_1 + C_2}`, ["Plus for like plates, minus for opposite plates.", r`Charge up 50%: energy up $1.5^2$, that is 2.25 times.`, "Joining two at different voltages always loses energy."], figure("Energy against charge: a curve that rises as the square.", 232, arrow([80, 190], [500, 190]), arrow([80, 190], [80, 20]), poly([[80, 190], [160, 182], [240, 160], [320, 122], [400, 70], [450, 30], [400, 70], [320, 122], [240, 160], [160, 182]]), words(500, 215, "Q"), words(100, 22, "U", { side: "start" }))),
      ],
      exam: [
        q("965b8ad8-fc60-40ea-9981-80a7c2576b9d", { faster: "Energy × 1.44 means charge × 1.2. So 3 C is 20% of the charge.", trap: "44% is the rise in energy, not in charge. The charge rose only 20%." }, after(columns(["Q", [[100, "U"]]], ["Q + 3", [[144, "1.44U"]]]))),
        q("b65f0497-247a-4aea-88a1-4e8d13d1f606", figure("Capacitors C at V and 3C at 3V joined positive to negative.", 230, branch(120, 440, 60, [[280, "C, V"]]), branch(120, 440, 170, [[280, "3C, 3V"]]), line([120, 60], [120, 170]), line([440, 60], [440, 170]), words(220, 85, "+"), words(340, 85, "−"), words(220, 195, "−"), words(340, 195, "+")), { trap: "Like plates would add the charges. Here opposite plates meet: 9CV − CV." }),
        q("a5f87056-78a5-4c88-98df-5101b62fb178", figure("Two identical capacitors at V₁ and V₂ joined positive to positive.", 230, branch(120, 440, 60, [[280, "C, V₁"]]), branch(120, 440, 170, [[280, "C, V₂"]]), line([120, 60], [120, 170]), line([440, 60], [440, 170]), words(220, 85, "+"), words(340, 85, "−"), words(220, 195, "+"), words(340, 195, "−")), { faster: "The loss is zero if V₁ = V₂ and is never negative. Only (V₁ − V₂)² does both." }),
        challenge("30d00d03-dd86-4f4e-a5c9-c60273642197", figure("Two 3C in parallel and then 1C with 2C in parallel, that path across a 2C.", 270, branch(80, 280, 50, [[180, "3C"]]), branch(80, 280, 130, [[180, "3C"]]), branch(280, 480, 50, [[380, "1C"]]), branch(280, 480, 130, [[380, "2C"]]), branch(80, 480, 220, [[280, "2C"]]), line([80, 50], [80, 220]), line([280, 50], [280, 130]), line([480, 50], [480, 220]), words(50, 135, "L"), words(510, 135, "R"))),
      ],
      close: [
        wrong("Bigger capacitor, bigger voltage", "In series the bigger capacitor gets more volts.", r`Same charge, so $V = \frac{Q}{C}$: the smaller one gets more.`, columns(["3 µF", [[2, "40 V"]]], ["2 µF", [[3, "60 V"]]])),
        recap("Series: same charge. Parallel: same voltage.", r`$U = \tfrac12 CV^2 = \frac{Q^2}{2C}$.`, "Energy goes as the square of charge or voltage.", "Joined capacitors: charge is kept, energy is not."),
        ...homework("02224c80-33b2-4d44-9e5a-b60c75e3e35e", "2af7f288-a0b9-4aab-b1ad-f88c32bdaaf8", "d27581b4-306b-461f-a77f-9937a6be6d64", "4e615dc4-f478-4400-adaf-0b0273f6f7b7", "56c33409-e908-4b29-89a6-2685fc3b2e7a", "fbbeca16-3cef-4497-b6d3-5751436e5034",  "99ca7116-d047-4f23-a91b-93516d755376"),
      ],
    },
    {
      title: "Dielectrics",
      goal: "Say what stays fixed when a dielectric goes in, and handle slabs and layers.",
      recall: [
        ask("Fill the gap", "A 5 µF air capacitor is filled with a material of K = 4. New capacitance?", "20 µF.", r`$C = KC_0$`, plates("Plates filled with a material of dielectric constant 4.", "stacked", [[1, "K = 4", 0]])),
        ask("In series", "What do 6 µF and 12 µF make in series?", "4 µF.", r`$\frac16 + \frac1{12} = \frac14$`, figure("Two capacitors in series.", 130, branch(100, 460, 80, [[220, "6"], [340, "12"]]))),
      ],
      basic: [
        ask("Battery removed", "A capacitor is charged, the battery removed, and a slab put in. What happens to the voltage?", "It falls. The charge cannot change, and C grows.", r`$V = \frac{Q}{C}$`, after(columns(["air", [[4, "V"]]], ["slab, K = 4", [[1, "V/4"]]]))),
        idea("What stays fixed?", r`C = \frac{K\varepsilon_0 A}{d}`, [r`Battery removed, Q fixed: $V$, $E$, $U$ all divide by $K$.`, r`Battery connected, V fixed: $Q$ and $U$ multiply by $K$.`, "Polar molecules have their charge centres apart."], figure("Molecules turned by the field inside a dielectric, making a field against it.", 240, line([110, 30], [450, 30], { ink: 0 }), line([110, 210], [450, 210], { ink: 0 }), [170, 250, 330, 390].flatMap((x) => [...charge(x, 95, "−", -1, 1, 14), ...charge(x, 145, "+", 1, 1, 14)]), arrow([480, 40], [480, 200]), words(500, 120, "E₀", { side: "start" }), words(80, 30, "+"), words(80, 210, "−"))),
        q("15779ae3-df1f-4878-8b9f-771568361cd0", after(figure("The field inside the dielectric compared with the field outside.", 220, poly([[200, 50], [360, 50], [360, 170], [200, 170]], { fill: 0 }), [80, 140].flatMap((y) => arrow([40, y], [190, y], 1, 1)), arrow([220, 110], [300, 110], 2), words(280, 25, "dielectric"), words(100, 50, "outside"), words(280, 145, "inside ?")))),
        q("5bc341d9-65e5-4fc2-9bb3-fec9be46c2f5", plates("A slab of constant K filling the gap of an isolated capacitor.", "stacked", [[1, "K", 0]], "isolated: Q fixed"), { faster: r`Q fixed: use $\frac{Q^2}{2C}$. C × K, so U ÷ K.` }),
        q("755dc963-f23d-4f2f-b334-942070910c73", after(columns(["before", [[600, "600 pJ"]]], ["after", [[100, "100 pJ"]]])), { trap: "1 × 10⁻¹⁰ J is the energy left. The work is the energy lost, 500 pJ." }),
      ],
      build: [
        idea("A slab in part of the gap", r`C = \frac{\varepsilon_0 A}{d - t\left(1 - \frac1K\right)}`, [r`A slab of thickness $t$ acts like $\frac{t}{K}$ of air.`, r`Metal sheet: $K$ is infinite, so $C = \frac{\varepsilon_0 A}{d - t}$.`, "Where the slab sits does not matter."], plates("A slab in part of the gap, air in the rest.", "stacked", [[0.4, "air"], [0.6, "slab, K", 0]])),
        q("418ba62d-6f17-4b37-ac7a-391c08b85fa7", plates("A conducting sheet two thirds of the gap thick.", "stacked", [[1 / 3, "d/3"], [2 / 3, "metal, 2d/3", 2]]), { faster: "Only d/3 of air is left, so C is 3 times." }),
        q("cee5934a-72f3-45b5-9d9f-e0ab1691db47", plates("A 2 mm gap with 1 mm of dielectric of constant 5.", "stacked", [[0.5, "air, 1 mm"], [0.5, "K = 5, 1 mm", 0]], "A = 40 cm²"), { trap: "Change to metres: 40 cm² is 40 × 10⁻⁴ m²." }),
        q("0cd8e5fa-9d17-49d9-be0f-c1dd39902127", plates("A slab two thirds of the gap thick.", "stacked", [[1 / 3, "air, d/3"], [2 / 3, "K = ?, 2d/3", 0]], "C becomes 7C/6"), { faster: "New gap must be 6d/7. Test 14/11: d/3 + (2d/3)(11/14) = 6d/7." }),
        q("2c5a5e2c-a9e6-46a0-9123-3acfa50db982", plates("Two layers of equal thickness stacked between the plates.", "stacked", [[0.5, "K₁", 0], [0.5, "K₂", 1]]), { trap: "The question asks old over new, C_P to C_K. Read the order of the ratio." }),
      ],
      exam: [
        idea("Layers or side by side", undefined, [r`Stacked, one on another: series, $\frac{2K_1K_2}{K_1+K_2}C_0$.`, r`Side by side: parallel, $\frac{K_1+K_2}{2}C_0$.`, "Look at the boundary line in the figure."], figure("Left: two layers stacked. Right: two materials side by side.", 220, poly([[60, 50], [240, 50], [240, 110], [60, 110]], { fill: 0 }), poly([[60, 110], [240, 110], [240, 170], [60, 170]], { fill: 1 }), poly([[320, 50], [410, 50], [410, 170], [320, 170]], { fill: 0 }), poly([[410, 50], [500, 50], [500, 170], [410, 170]], { fill: 1 }), [[45, 255], [305, 515]].flatMap(([a, b]) => [line([a, 50], [b, 50], { ink: 0 }), line([a, 170], [b, 170], { ink: 0 })]), words(150, 200, "series", { step: 1 }), words(410, 200, "parallel", { step: 2 }))),
        q("56acccfc-9a7a-4d32-9508-e4efd0142752", plates("Two materials side by side, each filling half the plate area.", "side", [[0.5, "K₁ = 2", 0], [0.5, "K₂ = 4", 1]], "air: 10 µF"), { faster: "Side by side, half each: take the average K, here 3." }),
        q("cc6481e8-d0fe-49b4-bb8f-f66f1ba2d89e", plates("Layers d/4 of K₁ and 3d/4 of K₂ stacked.", "stacked", [[0.25, "K₁, d/4", 0], [0.75, "K₂, 3d/4", 1]]), { faster: "Put K₁ = K₂ = 1: the answer must be ε₀A/d." }),
        challenge("bfb4f26a-d1f1-48b2-9268-f153e28490eb", figure("Capacitors A and B in series on a battery E, with a slab in B.", 240, branch(80, 480, 70, [[200, "A"], [360, "B, K"]]), line([80, 70], [80, 180]), line([480, 70], [480, 180]), line([80, 180], [270, 180]), line([290, 180], [480, 180]), line([270, 155], [270, 205], { ink: 0 }), line([290, 168], [290, 192], { ink: 0 }), words(280, 225, "E")), { trap: "Series charge is the same on both. So B changes as much as A does." }),
      ],
      close: [
        wrong("Same words, other figure", r`Any two dielectrics give $\frac{2K_1K_2}{K_1+K_2}C_0$.`, r`Only when stacked. Side by side gives $\frac{K_1+K_2}{2}C_0$.`, plates("Two materials side by side: parallel.", "side", [[0.5, "K₁", 0], [0.5, "K₂", 1]])),
        recap("Ask first: is the charge or the voltage fixed?", r`Slab: $d - t + \frac{t}{K}$ of air.`, "Stacked is series. Side by side is parallel.", "The field inside a dielectric is less than outside."),
        ...homework("8ff7806e-874b-428d-af0f-0ad3b720efef", "720747eb-a66d-49f9-86fa-ed664dd84d56", "92ac871a-4192-4340-8ee3-9eda67985bca", "d62f6410-579c-47bc-8613-cdc22e753ac4", "00c66e16-1bde-4741-ba4d-e300a47c1636", "3f7d3e6b-2122-4d94-8fb0-0ee38f580c45", "f3476e29-aafc-48eb-8d71-ba9cb146e48a", "917aee47-1ce4-4031-b49d-71b29c19cd69", "f010d4a4-1afb-4223-a1a6-39f833a26769"),
      ],
    },
  ]
);
