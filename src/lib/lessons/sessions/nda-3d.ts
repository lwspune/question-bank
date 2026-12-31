import { withAnswer as after } from "../pictures";
import { arc, arrow, ball, dot, face, flat, rightAt, seg, space, text } from "../spaceFigures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type Pt = number[];
const O3 = [0, 0, 0];
const span = (...pts: Pt[]) => Math.max(1, ...pts.flatMap((p) => p.map(Math.abs))) + 1;
const low = (...pts: Pt[]) => Math.max(0, ...pts.flatMap((p) => p.map((v) => -v)));

/** Points on the three axes' frame, joined if asked. */
const points = (marks: [Pt, string][], joins: [number, number][] = []) => {
  const all = marks.map((m) => m[0]);
  return space("Points placed on the three axes", [
    ...joins.map(([i, j]) => seg(all[i], all[j])),
    ...marks.map(([p, name], i) => dot(p, name, { step: i })),
  ], { axes: span(...all), back: low(...all) });
};
/** Points on one straight line, to scale. */
const onLine = (marks: [number, string][]) =>
  flat("Points on one straight line, to scale", [
    seg([marks[0][0], 0], [marks[marks.length - 1][0], 0]),
    ...marks.map(([x, name], i) => dot([x, 0], name, { side: "n", step: i })),
  ]);
/** Arrows from one point, with their names. */
const arrows = (list: [Pt, string][]) =>
  space("Arrows from the origin along given directions", list.flatMap(([v, says], i) => [arrow(O3, v, undefined, { step: i }), text(v, says, { side: i ? "se" : "nw", step: i })]), { axes: span(...list.map((l) => l[0])), back: low(...list.map((l) => l[0])) });
/** Two directions at 90°, with their true lengths. */
const atRight = (a: number, b: number, one: string, two: string) =>
  flat("Two arrows at a right angle", [arrow([0, 0], [a, 0], one, { side: "s" }), arrow([0, 0], [0, b], two, { side: "e" }), rightAt([0, 0], [a, 0], [0, b])]);
const bare = space("The three axes, meeting at right angles", [], { axes: 5 });
/** One direction and the angles it makes with the axes. */
const slope = (v: Pt, says = "line") =>
  space("A line from the origin and the angles it makes with the axes", [
    arrow(O3, v, says),
    arc(O3, [1, 0, 0], v, "α", { step: 1, side: "w" }),
    arc(O3, [0, 1, 0], v, "β", { step: 2, side: "s" }),
    arc(O3, [0, 0, 1], v, "γ", { step: 3, side: "n" }),
  ], { axes: span(v), back: low(v) });
const floor = [[-4, -4, 0], [4, -4, 0], [4, 4, 0], [-4, 4, 0]];
/** Says on the picture that it shows the idea, not the numbers. */
const sketch = text([0, 4, -3.2], "sketch");
/** A point above a flat plane, and the shortest way down. */
const above = (says: string, extra: "normal" | "image" | "plain" = "plain") =>
  space("A point, a flat plane, and the line from the point that meets the plane at a right angle", [
    face(floor),
    seg([0, 1, 3], [0, 1, 0], says, { dashed: true, side: "e", step: 1 }),
    rightAt([0, 1, 0], [0, 1, 1], [0, 3, 0], { step: 1 }),
    dot([0, 1, 3], "P", { side: "n" }),
    dot([0, 1, 0], "F", { side: "s", step: 1 }),
    ...(extra === "image" ? [seg([0, 1, 0], [0, 1, -3], undefined, { dashed: true, step: 2 }), dot([0, 1, -3], "Q", { side: "s", step: 2 })] : []),
    ...(extra === "normal" ? [arrow([0, -2, 0], [0, -2, 3], "n", { side: "w" })] : []),
    sketch,
  ]);
/** The plane that cuts the axes at a, b and c. */
const cuts = (a: number, b: number, c: number, names: [string, string, string]) =>
  space("The triangle a plane cuts from the three axes", [
    face([[a, 0, 0], [0, b, 0], [0, 0, c]]),
    dot([a, 0, 0], names[0], { side: "w" }),
    dot([0, b, 0], names[1], { side: "s" }),
    dot([0, 0, c], names[2], { side: "w" }),
  ], { axes: Math.max(a, b, c) + 2 });
/** A line that lies in the plane, with the normal. */
const lying = space("A line lying in a flat plane, with the plane's normal", [
  face(floor),
  arrow([1, -3, 0], [1, 3, 0], "line", { side: "s" }),
  arrow([-2, -2, 0], [-2, -2, 3], "n", { side: "w" }),
  sketch,
]);
/** 2x − y − 2z = 2 meets the axes at 1, −2 and −1. */
const signedCuts = space("The triangle the plane 2x − y − 2z = 2 cuts from the axes", [
  face([[1, 0, 0], [0, -2, 0], [0, 0, -1]]),
  dot([1, 0, 0], "1", { side: "nw" }),
  dot([0, -2, 0], "−2", { side: "n" }),
  dot([0, 0, -1], "−1", { side: "e" }),
], { axes: 2, back: 2.5 });
/** Two planes side by side, both flat. */
const stacked = (says: [string, string], gap = "d") =>
  space("Two parallel flat planes and the gap between them", [
    face(floor, says[0], { side: "s" }),
    face(floor.map(([x, y]) => [x, y, 3]), says[1], { fill: 2 }),
    seg([0, 2, 0], [0, 2, 3], gap, { dashed: true, side: "e", step: 1 }),
    rightAt([0, 2, 0], [0, 2, 1], [0, 0, 0], { step: 1 }),
    sketch,
  ]);
/** A line that crosses a plane at one point. */
const through = (says = "M") =>
  space("A straight line passing through a flat plane at one point", [
    face(floor),
    seg([0, 0, 0], [0, -2, -2.5], undefined, { dashed: true }),
    arrow([0, 0, 0], [0, 3, 3.5], "line", { side: "e" }),
    dot([0, 0, 0], says, { side: "s", step: 1 }),
    sketch,
  ]);
/** A line that stays above a plane: its direction and the normal are at a right angle. */
const beside = (says: string) =>
  space("A line running parallel to a flat plane, with the plane's normal", [
    face(floor),
    arrow([0, -3, 2], [0, 3, 2], says, { side: "n" }),
    arrow([0, -3, 0], [0, -3, 3.5], "n", { side: "w" }),
    rightAt([0, -3, 2], [0, -3, 3], [0, -1, 2], { step: 1 }),
    sketch,
  ]);
/** Two planes meeting in a line. */
const meet = (third?: boolean) =>
  space("Two flat planes meeting along one line", [
    face(floor),
    face([[0, -4, 0], [0, 4, 0], [-2.5, 4, 3], [-2.5, -4, 3]], undefined, { fill: 2 }),
    ...(third ? [face([[0, -4, 0], [0, 4, 0], [2, 4, 3], [2, -4, 3]], undefined, { fill: 0, dashed: true, step: 1 })] : []),
    seg([0, -4, 0], [0, 4, 0], "common line", { side: "s", step: 1 }),
    sketch,
  ]);
/** A ball with its centre and radius marked. */
const round = (says: [string, string], rad = 3) =>
  space("A ball with its centre and a radius", [
    ball([0, 0, 0], rad),
    seg([0, 0, 0], [0, rad * 0.8, rad * 0.6], says[1], { side: "nw", step: 1 }),
    dot([0, 0, 0], says[0], { side: "s" }),
  ]);
/** A ball resting on a flat plane. */
const touching = (says: string) =>
  space("A ball touching a flat plane at one point", [
    face(floor.map(([x, y]) => [x * 1.2, y * 1.2, 0])),
    ball([0, 0, 2.5], 2.5),
    seg([0, 0, 2.5], [0, 0, 0], says, { dashed: true, side: "e", step: 1 }),
    dot([0, 0, 2.5], "C", { side: "nw" }),
    dot([0, 0, 0], "T", { side: "s", step: 1 }),
  ]);
/** A ball through the origin that cuts the axes again at A, B and C. */
const through3 = space("A ball through the origin meeting the three axes again at A, B and C", [
  face([[4, 0, 0], [0, 4, 0], [0, 0, 4]]),
  ball([2, 2, 2], Math.sqrt(12)),
  dot(O3, "O", { side: "nw" }),
  dot([4, 0, 0], "A", { side: "w" }),
  dot([0, 4, 0], "B", { side: "se" }),
  dot([0, 0, 4], "C", { side: "nw" }),
  dot([2, 2, 2], "centre", { side: "e", step: 1 }),
], { axes: 6 });
/** Triangle with named corners, drawn flat at its true shape. */
const corner = (a: Pt, b: Pt, c: Pt, names: [string, string, string], right?: 0 | 1 | 2) => {
  const t = [a, b, c];
  return flat("A triangle with its corners named", [
    seg(a, b),
    seg(b, c),
    seg(c, a),
    ...(right === undefined ? [] : [rightAt(t[right], t[(right + 1) % 3], t[(right + 2) % 3], { step: 1 })]),
    dot(a, names[0], { side: "sw" }),
    dot(b, names[1], { side: "se" }),
    dot(c, names[2], { side: "n" }),
  ]);
};
const room = (() => {
  const [A, B, C, D] = [[0, 0, 0], [0, 12, 0], [-6, 12, 0], [-6, 0, 0]];
  const up = (p: Pt) => [p[0], p[1], 4];
  const base = [A, B, C, D];
  return space("A box 12 long, 6 wide and 4 high with the diagonal from A to G", [
    ...base.flatMap((p, i) => [seg(p, base[(i + 1) % 4]), seg(up(p), up(base[(i + 1) % 4])), seg(p, up(p))]),
    arrow(A, up(C), "14", { side: "n", step: 1 }),
    seg(A, C, undefined, { dashed: true, step: 2 }),
    dot(A, "A", { side: "sw" }),
    dot(B, "B", { side: "se" }),
    dot(C, "C", { side: "ne" }),
    dot(up(C), "G", { side: "n" }),
  ]);
})();

/** NDA 3D Geometry. From /notes/nda-maths/3d-geometry and the past questions. */
export const NDA_THREE_D = chapter(
  { exam: "NDA", subject: "Mathematics", chapter: "3D Geometry", slug: "nda-3d" },
  [
    {
      title: "Points in space",
      goal: "Find distances, dividing points, centroids and whether points lie on one line.",
      recall: [
        ask("Distance", "How far is $(2, 3, 6)$ from the origin?", r`$\sqrt{4 + 9 + 36} = 7$.`, undefined, points([[[2, 3, 6], "P"]], [])),
        ask("Midpoint", "Midpoint of $(2, 0, 4)$ and $(6, 2, 0)$?", "(4, 1, 2).", undefined, points([[[2, 0, 4], "A"], [[6, 2, 0], "B"]], [[0, 1]])),
      ],
      basic: [
        q("178b8a82-93c4-4221-b030-2e9f5a7eabe6", bare),
        idea("Distance", r`AB = \sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}`, ["Subtract coordinate by coordinate.", r`Centroid: average the three points.`, "Distance to the x axis uses only y and z."], points([[[1, 2, 1], "A"], [[3, 5, 4], "B"]], [[0, 1]])),
        q("81c9837f-ad35-46a9-9985-ba2717c0ccaa", corner([0, 0], [6, 0], [2, 4], ["A", "B", "C"]), { faster: "All three y values are −3, so the centroid has y = −3." }),
        q("0878ec1c-2ac3-4800-a24b-246d2e78eb2b", points([[[4, 0, 0], "A"], [[0, 4, 0], "B"], [[0, 0, 4], "C"]]), { trap: "The centroid of A, B, C gives a/3. Equidistant is not the centroid.", faster: "Equidistant from O and (a, 0, 0) forces x = a/2. Same for y and z." }),
        q("778decc7-566f-43ea-8764-a3fdbd6d5274", after(points([[[2, 3, 4], "P"], [[2, 0, 0], "foot"]], [[0, 1]])), { faster: "Distance to the x axis uses only y and z: √(9 + 16) = 5." }),
      ],
      build: [
        idea("Dividing a line", r`P = \left(\tfrac{mx_2 + nx_1}{m+n}, \tfrac{my_2 + ny_1}{m+n}, \tfrac{mz_2 + nz_1}{m+n}\right)`, [r`A plane cuts AB in ratio $-z_1 : z_2$ (for xy).`, "A minus ratio means outside the segment.", "Or write P = A + t(B − A) and set one coordinate."], onLine([[0, "A"], [2, "P"], [5, "B"]])),
        q("b70487e2-2f6b-4e1d-bf07-70ec9597547a", after(onLine([[0, "cut"], [4, "A"], [6, "B"]])), { trap: "Same sign of z means external. Calling 2 : 3 internal gives the first option.", faster: "z is 4 and 6 at the two ends. The ratio is 4 : 6, which is 2 : 3." }),
        q("904d9555-5ab8-401d-9ea2-c29bd969b389", points([[[1, 2, -1], "A"], [[3, -1, 2], "B"]], [[0, 1]]), { faster: "x goes 1 to 3, so x = 0 is half a step back from A." }),
        q("bd259375-a6b0-48fa-936f-e99a3a23c211", points([[[-3, 4, -8], "A"], [[5, -6, 4], "B"]], [[0, 1]]), { faster: "z goes −8 to 4, so z = 0 is two thirds of the way." }),
        q("85f1f4eb-47a0-451c-9126-9c9b294476f1", onLine([[0, "P"], [2, "A"], [3, "B"]]), { faster: "From A, z must rise by 4 and each step to B drops it by 2: go back 2 steps." }),
      ],
      exam: [
        idea("On one line", r`\frac{x_2-x_1}{x_3-x_1} = \frac{y_2-y_1}{y_3-y_1} = \frac{z_2-z_1}{z_3-z_1}`, ["Make two arrows from one point.", "They must be multiples of each other.", "One unmatched coordinate is enough to fail."], onLine([[0, "P"], [2, "Q"], [4, "R"]])),
        q("2e0fc07c-965a-434f-b02f-324eb87c916e", onLine([[0, "S"], [1, "P"], [2, "Q"], [3, "R"]]), { faster: "PQ = (1, 3, −2). Every other difference is a multiple of it." }),
        q("fb9a92e4-4b7f-4dd9-8d70-937a8d510b11", onLine([[0, "first"], [1, "(2, 0, −1)"], [3, "(4, 2, 3)"]]), { faster: "From (2, 0, −1) the z step to −3 is minus half of the step to 3." }),
        challenge("5470775c-7d09-41ce-87e9-f163a4bc123d", corner([0, 0], [6, 0], [2, 4], ["A", "B", "C"]), { faster: "Sum of median squares is 3/4 of the sum of side squares: 3/4 of 112." }),
      ],
      close: [
        wrong("Distance to an axis", "Distance of (2, 3, 4) from the x axis = √29", r`$\sqrt{29}$ is the distance from O. From the x axis it is 5.`, points([[[2, 3, 4], "P"], [[2, 0, 0], "foot"]], [[0, 1]])),
        recap("Distance: root of three squares.", "Negative ratio means external.", "Line points: A + t(B − A).", "Collinear: the arrows are multiples."),
        ...homework("5e91c99d-506e-4ac6-9573-2e9f3ed5ceaf", "19f12423-e86a-4352-9caa-3a881d960d32", "b91d71b7-59ec-46c0-8de6-d02e0cb1d313", "8e82d6a2-82b2-4986-865e-a9059f867673", "07f885e0-5233-4009-a565-ad6087e370d8", "c1bcdbfe-a28b-4c8a-8108-24f1d2cb9ae8"),
      ],
    },
    {
      title: "Direction ratios and cosines",
      goal: "Read a line's direction and use the rule that the three cos² add to 1.",
      recall: [
        ask("Length", "How long is the arrow $(2, -1, 2)$?", "3.", undefined, arrows([[[2, -1, 2], "3 long"]])),
        ask("Unit step", "Make $(2, -1, 2)$ one unit long.", r`$\left(\frac23, -\frac13, \frac23\right)$.`, undefined, arrows([[[2, -1, 2], "v"]])),
      ],
      basic: [
        q("018195e3-6923-4e8d-af6a-251e980b1e66", arrows([[[0, 4, 0], "(0, 1, 0)"]])),
        idea("Ratios and cosines", r`l = \frac{a}{\sqrt{a^2+b^2+c^2}}, \qquad l^2+m^2+n^2 = 1`, ["Ratios: any multiple of the direction.", "Cosines: the unit length version.", "Perpendicular to an axis means that part is 0."], slope([3, 3, 3])),
        q("af19bf10-1355-45ad-9733-e47469f67089", arrows([[[0, 4, 0], "(0, 4, 0)"], [[3, 3.6, 0], "(5, 6, 0)"]]), { trap: "(0, 4, 0) is a fine ratio for the y axis. Ratios need not be 1 long." }),
        q("56587865-53d7-4690-8f35-934343068287", slope([2, 3, 2]), { faster: "The squares of any line's cosines add to 1. The letters do not matter." }),
      ],
      build: [
        idea("Read it right", r`\frac{x-x_1}{a} = \frac{y-y_1}{b} = \frac{z-z_1}{c}`, [r`Make each top $x$, $y$, $z$ with coefficient 1.`, r`$2(y+3)$ means the ratio part is $\frac12$.`, r`$1 - z$ flips the sign of the part.`], slope([2, 4, 3])),
        q("cc9fd2e7-5569-4a99-a9b0-7c6cf83fd739", arrows([[[2, 1, -2], "(2, 1, −2)"]]), { faster: "Scale (1, ½, −1) to (2, 1, −2), length 3: (16 + 1 + 16)/81." }),
        q("ed0781c2-23a5-4b09-b45c-cdf047b3a4b1", slope([2, 2, 2.83]), { faster: "Read the number beside p in each place: (1, 1, √2). Its length is 2." }),
        q("0bcef7ad-08f5-457e-b6fd-780455a2c64e", slope([6, 3, 2]), { trap: "cos 2θ = 2cos² θ − 1, not 1 − 2cos² θ. The swap gives 31/49." }),
      ],
      exam: [
        idea("Angle identities", r`\sum\cos^2 = 1, \quad \sum\sin^2 = 2, \quad \sum\cos 2\theta = -1`, ["These work for any line at all.", "Missing third angle: solve for cos² and keep both signs."], slope([3, 3, 3])),
        q("42fe3a06-0ab6-44d2-bc05-9e3c447954a4", slope([2, 3, 3], "OP"), { trap: "Line 2: sin² α + sin² β is 1 + cos² γ, not cos² γ." }),
        q("c525d444-10ac-417c-a055-380360066b81", slope([3, 2, 3]), { faster: "Take the z axis: α = β = 90°, γ = 0. cos 180° · cos 0° = −1 = −cos² γ." }),
        challenge("302ae213-5302-4258-9b42-f029d039dfde", slope([2, 3, 2]), { trap: "α + β = 90° forces γ = 90°. Then use cos α + sin α." }),
      ],
      close: [
        wrong("Ratios are not cosines", r`Ratios $(1, 1, 1)$, so $l = 1$`, r`Divide by the length: $l = \frac{1}{\sqrt3}$.`, slope([3, 3, 3])),
        recap("Divide ratios by their length.", "cos² add to 1, sin² add to 2.", "Flip signs for terms like 1 − z.", "Acute angle: take |cos|."),
        ...homework("946b7450-5838-4a41-add8-fa6436c75889", "aba5e5ea-e129-402f-907a-47e841a93fb3", "1889ec25-9ea2-4e4e-8d65-9b9e01c227d3", "2220c889-d3dc-42c0-82c2-34d4bf63b089", "e1bbf86c-de69-44ee-960f-bddc9fd33d9a", "35ad3726-324a-4889-bffa-585d76c0aa5a"),
      ],
    },
    {
      title: "Angles in space",
      goal: "Find angles between lines, at a corner of a triangle, and areas from three points.",
      recall: [
        ask("Dot", r`Find $(1, 2, 2)\cdot(2, 0, -1)$.`, "0, so they are at right angles.", undefined, arrows([[[1, 2, 2], "a"], [[2, 0, -1], "b"]])),
        ask("Cos of 45", r`If $\cos\theta = \frac{1}{\sqrt2}$, what is $\theta$?`, r`$45^\circ$.`, undefined, flat("Two arrows at 45 degrees", [arrow([0, 0], [4, 0]), arrow([0, 0], [3, 3]), arc([0, 0], [4, 0], [3, 3], "θ")])),
      ],
      basic: [
        q("19746fec-a6af-467b-b021-bade60caccdf", arrows([[[4, 2, 4], "(6, 3, 6)"], [[3, 3, 0], "(3, 3, 0)"]]), { faster: "Divide first: (2, 1, 2) and (1, 1, 0). Then 3 over 3√2." }),
        idea("Angle between lines", r`\cos\theta = \frac{|a_1a_2 + b_1b_2 + c_1c_2|}{\sqrt{\sum a_1^2}\,\sqrt{\sum a_2^2}}`, ["Use the directions of the lines.", "Zero on top means 90°.", "Parallel: the ratios are multiples."], flat("Two lines crossing with the angle between them", [seg([-4, 0], [4, 0]), seg([-2, -3], [2, 3]), arc([0, 0], [4, 0], [2, 3], "θ")])),
        q("e815d161-2c74-481e-9f26-7b2e1f8d062e", after(atRight(7, 12.5, "(3, 2, −6)", "(2, −12, −3)")), { faster: "Ratios (3, 2, −6) and (2, −12, −3): 6 − 24 + 18 = 0." }),
        q("526a9d54-ea4f-4b94-8821-903050a80586", after(atRight(5.4, 2.45, "(2, 3, 4)", "(1, −2, 1)"))),
      ],
      build: [
        idea("At right angles to two", r`(a, b, c) = \vec d_1 \times \vec d_2`, ["Or solve the two dot equations.", "Divide by the length for cosines.", "A projection on a line is a dot with its unit."], space("Two arrows on a floor and one standing up", [arrow(O3, [4, 0, 0], "d₁", { side: "w" }), arrow(O3, [1, 4, 0], "d₂", { side: "s" }), arrow(O3, [0, 0, 3], "cross", { side: "w", step: 1 })])),
        q("c2fe5985-44d3-4061-936e-b1e4d16c33f2", flat("Two lines crossing at 45 degrees", [seg([-4, 0], [4, 0]), seg([-3, -3], [3, 3]), arc([0, 0], [4, 0], [3, 3], "45°")]), { trap: "x = 52 also works, but the question asks for the smaller one." }),
        q("70b6c190-b294-43b4-86b2-d71d8671d4eb", arrows([[[-1, 2, 2], "first"], [[0, 3, 1.5], "second"]]), { faster: "Dot each option with both. Only (2, −1, 2) gives 0 twice." }),
        q("3756b9a5-607f-48ce-853d-6a2ebbea8b5b", arrows([[[4, -0.5, -3], "line"]]), { faster: "Cross (1, 2, 1) with (2, −2, 3): (8, −1, −6). Length² is 101." }),
        q("070e8447-110a-42d4-80d2-40107e97d4fe", points([[[-1, 0, 3], "A"], [[2, 5, 1], "B"]], [[0, 1]])),
      ],
      exam: [
        idea("At a corner", r`\cos B = \frac{\vec{BA}\cdot\vec{BC}}{|BA|\,|BC|}`, [r`Both arrows start at the corner.`, "Dot 0 gives a right angle there.", r`Triangle area $= \frac12|\vec{AB}\times\vec{AC}|$.`], corner([0, 0], [5, 0], [1.5, 3], ["B", "C", "A"])),
        q("3f6ecf1e-302f-4ffe-863b-6e662758779b", corner([0, 0], [0, -3], [4, 0], ["B", "A", "C"], 0)),
        q("c233d2f0-0a5d-477e-b0d4-3b28a17cbb90", after(corner([0, 0], [2.45, 0], [0, 5.92], ["P", "Q", "R"], 0)), { faster: "PQ·PR = 0, so P is 90°. The other two angles add to 90°." }),
        q("04a33bac-678b-44a8-b3c3-179b0a28133d", corner([0, 0], [3, 3], [6, 0], ["A", "B", "C"]), { trap: "The cross product gives 18. The triangle is half, 9." }),
        challenge("03c97e3a-e552-483e-9c28-62c4e1a826f2", room, { faster: "cos 2θ = 2cos² θ − 1, so only cos² α = 36/49 and cos² β = 45/49 are needed." }),
      ],
      close: [
        wrong("Arrows from two places", r`Angle at B from $\vec{AB}$ and $\vec{BC}$`, r`Use $\vec{BA}$ and $\vec{BC}$: both leave B.`, corner([0, 0], [5, 0], [1.5, 3], ["B", "C", "A"])),
        recap("Lines: |cos| of the directions.", "Perpendicular: dot is 0.", "Cross gives the direction on both.", "Arrows at a corner start at that corner."),
        ...homework("1fa9d1e9-af95-411b-beeb-b21663ec79e8", "4be1fdf6-4450-40d8-a537-66417ff36e6b", "ca37e6b7-a2cb-4c1a-9bd5-eb967928b164", "8bb3e3ac-9587-41eb-b528-ef17c6dba733", "c442ea69-837d-4d85-bd73-0ec661e68193"),
      ],
    },
    {
      title: "The plane",
      goal: "Write a plane from its normal, and find distances to it.",
      recall: [
        ask("On the plane?", "Is $(1, 1, 1)$ on $x + 2y + 3z = 6$?", "Yes, 1 + 2 + 3 = 6.", undefined, above("d")),
        ask("Its normal", "Which direction stands on $2x - y + 2z = 5$?", "(2, −1, 2), the numbers in front.", undefined, above("d", "normal")),
      ],
      basic: [
        q("90237ad8-ae0e-40d4-983a-660b1e202fe1", stacked(["xy", "?"], "5")),
        idea("A plane from its normal", r`a(x-x_1) + b(y-y_1) + c(z-z_1) = 0`, ["(a, b, c) is the normal.", r`Intercepts p, q, r: $\frac xp + \frac yq + \frac zr = 1$.`, "A plane z = k is parallel to the xy plane."], above("d", "normal")),
        q("ab500df3-b39e-40f7-bda8-da0611cb0869", { faster: "Put P = (2, −4, 6) in each option. Only x − 2y + 3z = 28 gives 28." }),
        q("9fa51280-482d-4469-acbf-ffca5fc353df", { trap: "The normal is (1/2, 1/2, 1), not the intercepts (2, 2, 1)." }),
        q("d8d9f4d9-540e-4e91-8ee5-1357ac6a52bd", above("", "normal"), { faster: "The unit normal is (2, −3, 6)/7, so 49 cancels." }),
      ],
      build: [
        idea("Distance from a point", r`d = \frac{|ax_1 + by_1 + cz_1 + d|}{\sqrt{a^2+b^2+c^2}}`, ["Put the point in, take the size.", "Divide by the length of the normal.", "Parallel planes: make the normals equal first."], above("d")),
        q("60c98aa9-e3a0-4f59-ae11-7c7bdc38e965", above("?"), { faster: "9 over the length of (1, 2, −2), which is 3." }),
        q("7939e745-4a11-4dee-9db1-3198f04d3821", cuts(3, 3, 3, ["1", "1", "1"]), { trap: "p is 1/√3, so p² is 1/3 and 3p² is 1, not 3." }),
        q("14d831de-041b-404b-b316-21002752e5ce", touching("r"), { trap: "The radius is 2, the diameter is 4. In NDA practice, 52 in 100 chose 2." }),
        q("0fad24a0-85b4-47fa-9093-33e12adf4c17", stacked(["first", "second"]), { trap: "Double the first plane fully: 3 over 12. Using 3 over 6 gives 1/2." }),
      ],
      exam: [
        idea("Foot and image", r`\text{foot} = P - \frac{ax_1+by_1+cz_1+d}{a^2+b^2+c^2}\,(a, b, c)`, ["Walk from P along the normal.", "The image is twice as far on the same line.", "The midpoint of P and its image is on the plane."], above("", "image")),
        q("9e01da10-60f3-464e-bd6d-a41a62ffbd20", above("", "plain"), { faster: "By symmetry x = y = z, and they add to 3." }),
        q("c9333853-ce45-49d7-897f-61df4ebc555a", above("", "image"), { faster: "The normal is along P minus image. The midpoint (−1, 4, 3) gives D." }),
        challenge("3cedd8c3-d544-41b6-a0ce-5bfd727f6ed1", signedCuts, { faster: "Put all three points in each option. Only the first passes." }),
      ],
      close: [
        wrong("Forgetting to divide", r`Distance $= |ax_1 + by_1 + cz_1 + d|$`, r`Divide by $\sqrt{a^2+b^2+c^2}$.`, above("d")),
        recap("The numbers in front are the normal.", "Distance: put in, divide by length.", "Match the normals of parallel planes.", "Image lies on the normal through P."),
        ...homework("6b07afc3-d5e0-427b-878e-ffc2ca90169c", "6c2938ee-7824-4d5b-a106-b6aa60b3e315", "de3af675-c564-4f1b-bd96-f083b774962c", "1de4eb71-9ce4-491f-8be5-60f0a9c06337", "352484af-3af1-4676-ae08-e40e40a12db8", "8a89bd34-36ea-4373-9122-89132a7b489d"),
      ],
    },
    {
      title: "Lines and planes together",
      goal: "Meet a line with a plane, test if it is parallel, and build planes through a common line.",
      recall: [
        ask("A point on it", r`Find one more point on $\frac{x-2}{3} = \frac{y+1}{1} = \frac{z}{2}$.`, "Put t = 1: (5, 0, 2).", undefined, through("A")),
        ask("Direction and normal", r`Direction $(1, 1, 2)$, plane $2x - 4y + z = 7$. Dot them.`, "2 − 4 + 2 = 0.", undefined, after(beside("line"))),
      ],
      basic: [
        q("7677bdc9-a50a-4223-a196-1818f24787d3", through(), { faster: "Only (4, 1, 4) satisfies x + 2y + 3z = 18." }),
        idea("A line meets a plane", r`x = x_1 + at, \quad y = y_1 + bt, \quad z = z_1 + ct`, ["Write the point with t.", "Put it in the plane and solve for t.", "Put t back for the point."], through()),
        q("4016c410-4081-46ac-b422-428375711a01", through(), { faster: "y is fixed at −1. Only the last option has y = −1 and x + y − z = 3." }),
        q("28bb9b49-61c4-4d32-b2f4-246ea1222084", points([[[3, 5, -7], "A"], [[-2, 1, 8], "B"]], [[0, 1]]), { faster: "x goes 3 to −2, so x = 0 is 3/5 of the way." }),
        q("5673c7fe-eca6-4161-9354-931198425188", after(arrows([[[4, 0, 0], "(1, 0, 0)"]]))),
      ],
      build: [
        ask("Parallel or not", r`Direction $(1, 1, 0)$ and the plane $z = 3$: is the line parallel to it?`, "Yes: the dot with (0, 0, 1) is 0.", undefined, after(beside("line"))),
        idea("Parallel or lying in", r`\vec d\cdot\vec n = 0`, ["0 means parallel to the plane.", "A point of the line in the plane too: it lies in it.", "Direction along the normal means perpendicular."], beside("d")),
        q("87b73be4-23c1-4559-ba3f-fd5703361c76", { faster: "Dot (3, 4, 5) with each normal. Only the last gives 3 − 8 + 5 = 0." }),
        q("d2c5dccb-f14e-480e-aa0e-0fb636f0a27b", lying, { faster: "Only the point is needed: 2(4) − 4(2) + k = 7." }),
        q("a7b4558d-4e5b-4df2-9aab-20b46d9ebc69", { trap: "Through (2, −1, 1) means x − 2, y + 1, z − 1. x + 2 is wrong.", faster: "Parallel keeps the ratios. Then just check the point (2, −1, 1)." }),
      ],
      exam: [
        idea("Planes through a common line", r`P_1 + k\,P_2 = 0`, ["Every such plane holds the common line.", "Use the extra condition to find k.", "Perpendicular: the two normals dot to 0."], meet(true)),
        q("d8576695-fb8e-4783-bef0-9996274c5e0a", { trap: "x + 2y + 3z + 6 = 0 has the right normal but the wrong sign. Test a point.", faster: "The normal dots (1, −5, 3) to 0: two options stay. (−4, 5, 0) is on both planes." }),
        q("e3c7f647-fff9-42a3-bdad-cde0ab6b49e6", { faster: "(3, 2, 1) keeps the first and last options. Only the first is 3 × plane 1 + plane 2." }),
        challenge("2b753903-8c02-4f81-a533-7891805a28e1", after(flat("Two lines that meet at (4, 2, 0)", [seg([-1, 0], [8, 0], "first", { side: "s" }), seg([-0.9, -0.36], [6.5, 2.6], "second", { side: "nw" }), dot([0, 0], "(4, 2, 0)", { side: "s" })])), { faster: "(4, 2, 0) is on the first line too (t = −2). Lines that meet are coplanar." }),
      ],
      close: [
        wrong("Parallel read as perpendicular", r`$\vec d\cdot\vec n = 0$, so the line stands on the plane`, "0 means the line is parallel to the plane.", beside("d")),
        recap("Use t for any point of a line.", "d·n = 0: parallel.", "Parallel with one shared point: it lies in.", "Family of planes: P₁ + kP₂ = 0."),
        ...homework("1235150e-6c00-40f3-97b7-ff252b37b1ae", "1b3cc391-0b23-4207-af95-800af27de9f6", "504ce6d3-47c4-4f3a-a11b-4ec5628e5d9c", "7e79f6f3-5413-4d0b-8eca-285ece7f3499"),
      ],
    },
    {
      title: "The sphere",
      goal: "Read centre and radius, use tangency, and handle a sphere cutting the axes.",
      recall: [
        ask("Circle first", r`Centre and radius of $(x-1)^2 + (y+2)^2 = 9$?`, "(1, −2) and 3.", undefined, round(["C", "3"])),
        ask("Complete it", r`Write $x^2 - 6x$ as a square.`, r`$(x-3)^2 - 9$.`, undefined, flat("A square of side x with strips cut off", [seg([0, 0], [6, 0], "x"), seg([6, 0], [6, 6]), seg([6, 6], [0, 6]), seg([0, 6], [0, 0]), seg([3, 0], [3, 6], undefined, { dashed: true }), seg([0, 3], [6, 3], undefined, { dashed: true }), text([1.5, 4.5], "(x−3)²"), text([4.5, 1.5], "9")])),
      ],
      basic: [
        q("4875bcaf-6e97-4ac4-afb3-89bbdcc79699", round(["C", "6"]), { faster: "The x term is +4x, since the centre has x = −2. Then only 7 gives r = 6." }),
        idea("General form", r`x^2+y^2+z^2+2ux+2vy+2wz+d = 0`, ["Centre (−u, −v, −w): halve and flip.", r`Radius $\sqrt{u^2+v^2+w^2-d}$.`, "Through the origin means d = 0.", "Concentric: only d changes."], round(["C", "r"])),
        q("ad6994cc-2d26-4f2e-a9bd-427e375b895c", round(["C", "?"]), { faster: "u² + v² + w² is 50. Take away d = 1: radius √49." }),
        q("faab5741-c6f3-4dc4-916e-8470c8377e77", space("Two balls with the same centre", [ball([0, 0, 0], 3), ball([0, 0, 0], 2), dot([0, 0, 0], "C", { side: "s" })]), { faster: "Through the origin means no constant term. Keep −2x − 6y − 8z." }),
        q("9dd464be-b740-40f9-a7eb-5ab061da627b", round(["C", "?"]), { trap: "Take everything to one side: the centre is (6, 2, 3/2), not (12, 4, 3)." }),
      ],
      build: [
        idea("Touching and ends", r`\text{touches a plane} \iff \text{distance from centre} = r`, ["For the z axis use √(a² + b²).", r`Ends of a diameter A, B: centre is the midpoint.`, r`Any point P on it: $PA^2 + PB^2 = AB^2$.`], touching("r")),
        q("b37e230e-2285-4d16-8234-1d91d561ac5c", round(["C", "√45"]), { trap: "Distance to the z axis is √13, not √45. So it is not tangent." }),
        q("343928f5-f659-4aa5-9494-c5f7e847583f", space("A ball with the two ends of a diameter", [ball([0, 0, 0], 3), seg([0, -2.4, -1.8], [0, 2.4, 1.8]), dot([0, -2.4, -1.8], "A", { side: "w" }), dot([0, 2.4, 1.8], "B", { side: "e" }), dot([0, 0, 0], "C", { side: "s" })]), { faster: "Centre is the midpoint (3/2, 0, 1/2). u + v + w is minus its sum." }),
        q("c4bbcad0-60f5-4ab9-ae9c-6c62605e918d", touching("r")),
        q("e2894b68-d7be-4e60-9f10-fd099f3ea067", space("The three axes with one ball near them", [ball([2, 2, 2], 2.83)], { axes: 6, back: 2 }), { trap: "Centre (±a, ±a, ±a) with a√2 = r: eight choices. In NDA practice, 52 in 100 chose infinite." }),
      ],
      exam: [
        idea("A sphere through the origin", r`\text{centre} = \left(\tfrac a2, \tfrac b2, \tfrac c2\right)`, [r`It meets the axes at $(a,0,0)$, $(0,b,0)$, $(0,0,c)$.`, r`$4r^2 = a^2 + b^2 + c^2$.`, "For a locus, call the point (x, y, z) and replace a, b, c."], through3),
        q("0fd37bf9-c80b-430d-9f95-ab253846ad10", through3, { faster: "Centroid (a/3, b/3, c/3): 9 times its squares is a² + b² + c² = 4r²." }),
        q("1669f428-597d-46c0-8ff1-d4e5aa36cb32", flat("Side view: the sphere, the cutting plane and the circle radius", [ball([0, 4], 5), seg([-7, 0], [7, 0]), text([-5, 0], "plane", { side: "s" }), seg([0, 4], [0, 0], "4", { dashed: true, side: "w" }), seg([0, 4], [3, 0], "5", { side: "ne", step: 1 }), seg([0, 0], [3, 0], "?", { side: "s", step: 1 }), rightAt([0, 0], [0, 4], [3, 0], { step: 1 }), dot([0, 4], "C", { side: "nw" })], { tall: 340 }), { faster: "Radius 5 and centre 4 from the plane: the circle has radius 3." }),
        challenge("73eb6f02-6473-4820-aed4-1aee2c35c3d1", through3, { trap: "Centre is half of the intercepts, so the 2 is on the right side." }),
      ],
      close: [
        wrong("Keeping the signs", r`$x^2 + 4x$ gives centre $x = 2$`, r`$x = -2$. Halve, then flip the sign.`, round(["C", "r"])),
        recap("Halve and flip for the centre.", "r² is the sum of squares minus d.", "Touching: distance equals radius.", "Through O and intercepts: centre at half."),
        ...homework("efc1a37f-b050-4722-a924-f54ed99ecd7e", "27d6e64a-7ced-4fac-bc28-52de03de2038", "8f00459d-0ff7-4679-94f4-fbdf08b863cc", "2e704c12-dba2-4bbe-8288-21866d49e8f1", "869503a3-53d5-43f3-af82-2c693c4370f0"),
      ],
    },
  ],
);
