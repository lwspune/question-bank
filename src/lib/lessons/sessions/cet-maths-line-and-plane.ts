import { withAnswer as after } from "../pictures";
import { arc, arrow, dot, face, flat, rightAt, seg, space, text, type Item, type Side } from "../spaceFigures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type Pt = number[];
const O3 = [0, 0, 0];
const add = (a: Pt, b: Pt) => a.map((v, i) => v + b[i]);
const sub = (a: Pt, b: Pt) => a.map((v, i) => v - b[i]);
const mul = (k: number, a: Pt) => a.map((v) => k * v);
const dp = (a: Pt, b: Pt) => a.reduce((s, v, i) => s + v * b[i], 0);
const len = (a: Pt) => Math.sqrt(dp(a, a));
const unit = (a: Pt) => mul(1 / len(a), a);
const cross = ([a, b, c]: Pt, [p, q2, s]: Pt) => [b * s - c * q2, c * p - a * s, a * q2 - b * p];
const span = (pts: Pt[]) => Math.max(1, ...pts.flatMap((p) => p.map((v) => v))) * 1.15;
const low = (pts: Pt[]) => Math.max(0, ...pts.flatMap((p) => p.map((v) => -v)));

/** Points placed by their coordinates on the three axes. */
const points = (marks: [Pt, string, Side?][], joins: [number, number][] = []) => {
  const all = marks.map((m) => m[0]);
  return space("Points placed on the three axes", [
    ...joins.map(([i, j]) => seg(all[i], all[j])),
    ...marks.map(([p, name, side], i) => dot(p, name, { step: i, side })),
  ], { axes: span(all), back: low(all) });
};
/** Arrows from one point along the true directions. */
const arrows = (list: [Pt, string, Side?][]) =>
  space("Arrows from one point along their true directions", list.flatMap(([v, says, side], i) => [
    arrow(O3, v, undefined, { step: i }),
    text(v, says, { side: side ?? (i ? "se" : "nw"), step: i }),
  ]));
/** Two lines by point and direction. Meeting or parallel lines are drawn in their own
 *  plane, so the angle between them is true; skew lines are drawn in space. */
const twoLines = (p1: Pt, d1: Pt, p2: Pt, d2: Pt, says: [string, string], mid: string) => {
  const w = sub(p1, p2);
  const [a, b, c, d, e] = [dp(d1, d1), dp(d1, d2), dp(d2, d2), dp(d1, w), dp(d2, w)];
  const den = a * c - b * b;
  const s = den ? (b * e - c * d) / den : 0;
  const t = den ? (a * e - b * d) / den : e / c;
  const q1 = add(p1, mul(s, d1));
  const q2 = add(p2, mul(t, d2));
  const gap = len(sub(q1, q2));
  if (!den)
    return flat("Two parallel lines and the shortest way between them", [
      seg([0, 0], [10, 2]),
      seg([0, 3], [10, 5]),
      text([10, 2], says[0], { side: "e" }),
      text([10, 5], says[1], { side: "e" }),
      seg([5.4, 1.08], [4.9, 3.98], mid, { dashed: true, step: 1, side: "e" }),
      rightAt([5.4, 1.08], [10, 2], [4.9, 3.98], { step: 1 }),
    ]);
  if (gap < 1e-6) {
    const turn = 15 + (Math.acos(Math.min(1, Math.abs(b) / Math.sqrt(a * c))) * 180) / Math.PI;
    const [u, v] = [ray(15), ray(turn)];
    return flat("Two crossing lines at their true angle", [
      seg(mul(-1, u), u),
      seg(mul(-1, v), v),
      text(u, says[0], { side: "se" }),
      text(v, says[1], { side: "nw" }),
      dot([0, 0], mid, { side: "nw", step: 1 }),
    ]);
  }
  const L = Math.max(3.5, gap * 1.1);
  const through = (at: Pt, v: Pt, name: string, side: Side) => {
    const u = mul(L, unit(v));
    return [seg(sub(at, u), add(at, u)), text(add(at, u), name, { side })];
  };
  return space("Two straight lines in space", [
    ...through(q1, d1, says[0], "n"),
    ...through(q2, d2, says[1], "s"),
    seg(q1, q2, mid, { dashed: true, step: 1, side: "e" }),
    dot(q1, undefined, { step: 1 }),
    dot(q2, undefined, { step: 1 }),
  ]);
};
/** Two directions lying on a floor at their true angle, and the direction standing on both. */
const across = (d1: Pt, d2: Pt, says: [string, string, string]) => {
  const turn = (Math.acos(dp(d1, d2) / (len(d1) * len(d2))) * 180) / Math.PI;
  const on = (deg: number): Pt => [...ray(deg, 3), 0];
  const [u, v] = [on(45 - turn / 2), on(45 + turn / 2)];
  return space("Two arrows on a flat floor and one standing on both", [
    face(floor),
    arrow(O3, u),
    arrow(O3, v),
    text(u, says[0], { side: "w" }),
    text(v, says[1], { side: "e" }),
    arrow(O3, [0, 0, 4], undefined, { step: 1 }),
    text([0, 0, 4], says[2], { side: "n", step: 1 }),
  ]);
};
/** A point, a line and the perpendicular that joins them. */
const footOn = (P: Pt, A: Pt, d: Pt, names: [string, string, string?], at: [Side, Side] = ["n", "s"]) => {
  const F = add(A, mul(dp(sub(P, A), d) / dp(d, d), d));
  const u = mul(Math.max(len(sub(P, F)), 3), unit(d));
  return space("A point, a line and the perpendicular from the point to the line", [
    seg(sub(F, u), add(F, u)),
    seg(P, F, names[2], { dashed: true, step: 1, side: "w" }),
    rightAt(F, P, add(F, u), { step: 1 }),
    dot(P, names[0], { side: at[0] }),
    dot(F, names[1], { side: at[1], step: 1 }),
  ]);
};
/** The right triangle: slant side, its shadow on the line and the distance. All to scale. */
const shadowTri = (along: number, off: number, says: [string, string, string]) =>
  flat("A right triangle: the join, its shadow along the line and the distance from the line", [
    seg([0, 0], [along, 0], says[1], { side: "s" }),
    seg([0, 0], [along, off], says[0], { side: "nw" }),
    seg([along, 0], [along, off], says[2], { side: "e", step: 1 }),
    rightAt([along, 0], [0, 0], [along, off]),
  ]);
const ray = (deg: number, k = 5): Pt => [k * Math.cos((deg * Math.PI) / 180), k * Math.sin((deg * Math.PI) / 180)];
/** Two directions from one point at their true angle. */
const angle = (deg: number, says: [string, string, string]) =>
  flat("Two arrows from one point with the angle between them", [
    arrow([0, 0], [5, 0], says[0], { side: "s" }),
    arrow([0, 0], ray(deg), says[1], { side: "nw" }),
    arc([0, 0], [5, 0], ray(deg), says[2], { step: 1 }),
  ]);
/** Seen from the side: the plane, its normal and a line at θ to the plane. */
const onPlane = (deg: number, says = "θ") =>
  flat("A flat plane seen from the side, its normal and a line crossing it", [
    seg([-4, 0], [6, 0], "plane", { side: "s" }),
    arrow([0, 0], [0, 5], "n", { side: "w" }),
    arrow([0, 0], ray(deg, 6), "line", { side: "se", step: 1 }),
    arc([0, 0], [5, 0], ray(deg), says, { step: 2 }),
  ]);
/** Seen from the side: a plane and points at their true signed distances. */
const heights = (marks: [string, number, string][]) =>
  flat("A flat plane seen from the side, with points at their distances from it", [
    seg([-1.5, 0], [marks.length * 4 - 1, 0]),
    text([-1.5, 0], "plane", { side: "s" }),
    ...marks.flatMap(([name, h, says], i): Item[] => {
      const x = i * 4 + 0.5;
      const size = (Math.sign(h) * Math.max(Math.abs(h), 1.2));
      return [
        seg([x, 0], [x, size], says, { dashed: true, side: "e", step: i }),
        dot([x, size], name, { side: h > 0 ? "n" : "s", step: i }),
      ];
    }),
  ]);
/** A point and its mirror image: one perpendicular, the same distance on both sides. */
const mirrored = (name: string) =>
  flat("A point, its foot on a plane and its image on the same perpendicular", [
    seg([-4, 0], [4, 0]),
    text([-4, 0], "plane", { side: "s" }),
    dot([0, 2.5], name, { side: "n" }),
    seg([0, 2.5], [0, 0], undefined, { dashed: true, step: 1 }),
    dot([0, 0], "foot", { side: "nw", step: 1 }),
    rightAt([0, 0], [1, 0], [0, 1], { step: 1 }),
    seg([0, 0], [0, -2.5], undefined, { dashed: true, step: 2 }),
    dot([0, -2.5], "image", { side: "e", step: 2 }),
  ]);
/** A patch of the plane with this normal, and the normal standing on it; `line` draws a line lying in it. */
const plane = (n: Pt, says: string, extra: Item[] = [], holds = false) => {
  const k = unit(n);
  const u = unit(cross(k, Math.abs(k[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1]));
  const v = cross(k, u);
  const at = (a: number, b: number) => add(mul(3.5 * a, u), mul(3.5 * b, v));
  const corners = [at(1, 1), at(-1, 1), at(-1, -1), at(1, -1)];
  const height = (p: Pt) => p[2] - 0.4 * p[0];
  const lowest = corners.reduce((m, p) => (height(p) < height(m) ? p : m));
  const tip = mul(4.5, k);
  return space("A flat plane and the arrow standing at a right angle to it", [
    face(corners),
    arrow(O3, tip),
    text(tip, says, { side: tip[1] - 0.5 * tip[0] < 0 ? "w" : "e" }),
    text(lowest, holds ? "plane holding the line" : "plane", { side: "s" }),
    ...(holds ? [seg(at(-0.6, -0.6), at(0.6, -0.6), undefined, { step: 1 })] : []),
    ...extra,
  ]);
};
/** The triangle a plane cuts from the axes. */
const cuts = (a: number, b: number, c: number, names: [string, string, string], at: [Side, Side, Side] = ["nw", "s", "w"]) =>
  space("The triangle a plane cuts from the three axes", [
    face([[a, 0, 0], [0, b, 0], [0, 0, c]]),
    dot([a, 0, 0], names[0], { side: at[0] }),
    dot([0, b, 0], names[1], { side: at[1] }),
    dot([0, 0, c], names[2], { side: at[2] }),
  ], { axes: Math.max(a, b, c, 1) * 1.25, back: Math.max(0, -a, -b, -c) * 1.1 });
const floor = [[-4, -4, 0], [4, -4, 0], [4, 4, 0], [-4, 4, 0]];
/** Two planes meeting in one line, each with its name. */
const meet = (one: string, two: string, common = "common line") =>
  space("Two flat planes meeting along one line", [
    face(floor),
    face([[0, -4, 0], [0, 4, 0], [-2.5, 4, 3.5], [-2.5, -4, 3.5]], undefined, { fill: 2 }),
    text([4, 1.5, 0], one, { side: "s" }),
    text([-2.5, 0, 3.5], two, { side: "n" }),
    seg([0, -4, 0], [0, 4, 0], common, { side: "s", step: 1 }),
  ]);
/** A line lying flat in a plane. */
const lying = (point: string, dir: string) =>
  space("A line lying inside a flat plane, with the plane's normal", [
    face(floor),
    arrow([1, -3, 0], [1, 3, 0], dir, { side: "s" }),
    dot([1, -1, 0], point, { side: "n", step: 1 }),
    arrow([-2, -2, 0], [-2, -2, 3], "n", { side: "w" }),
  ]);
/** A tetrahedron with its corners named. */
const solid = (A: Pt, B: Pt, C: Pt, D: Pt, names: string[]) => {
  const seen = ([x, y, z]: Pt) => [y - 0.5 * x, z - 0.4 * x];
  const middle = mul(0.25, [A, B, C, D].reduce(add));
  const outward = (p: Pt): Side => {
    const [x, y] = seen(sub(p, middle));
    return (["e", "ne", "n", "nw", "w", "sw", "s", "se"] as const)[(Math.round(Math.atan2(y, x) / (Math.PI / 4)) + 8) % 8];
  };
  return space("A solid with four corners and four flat faces", [
    face([A, B, C]),
    seg(A, D),
    seg(B, D),
    seg(C, D, undefined, { dashed: true }),
    ...[A, B, C, D].map((p, i) => dot(p, names[i], { side: outward(p) })),
  ]);
};
/** MHT-CET Line and Plane. From /notes/mht-cet-maths/line-and-plane and the past questions. */
export const CET_MATHS_LINE_AND_PLANE = chapter(
  { exam: "MHT-CET", subject: "Maths", chapter: "Line and Plane", slug: "cet-maths-line-and-plane" },
  [
    {
      title: "Directions and lines",
      goal: "Read the direction of a line, write its equation and find where it crosses a coordinate plane.",
      recall: [
        ask("Make it a unit", r`A line has direction ratios $2, -3, 6$. What are its direction cosines?`, r`$\frac{2}{7}, -\frac{3}{7}, \frac{6}{7}$. Divide by $\sqrt{4 + 9 + 36} = 7$.`, undefined, points([[[2, -3, 6], "(2, −3, 6)", "w"], [O3, "O"]], [[0, 1]])),
        ask("End minus start", r`A is $(1, 2, 3)$ and B is $(4, 0, 3)$. Give direction ratios of line AB.`, r`$3, -2, 0$.`, r`The $0$ means the line is flat: it never climbs.`, points([[[1, 2, 3], "A"], [[4, 0, 3], "B"]], [[0, 1]])),
      ],
      basic: [
        q("d6754bd6-1bb6-47e9-8b3a-de99061e50cd", arrows([[[4, 0, 0], "x"], [[0, 4, 0], "y", "se"], [[0, 0, 4], "z", "ne"], [mul(4.5, [0.707, 0.5, -0.5]), "line"]]), { trap: r`$\cos^2\gamma = \frac14$ gives $\pm\frac12$. The word obtuse picks the minus sign.` }),
        idea("Direction cosines", r`\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1`, ["α, β, γ are the angles with the x, y, z axes.", r`$l = \cos\alpha,\ m = \cos\beta,\ n = \cos\gamma$.`, "Squares add to 1. The cosines themselves do not."], space("A line from the origin and its angles with the three axes", [arrow(O3, [3, 3.5, 3], "line", { side: "e" }), arc(O3, [1, 0, 0], [3, 3.5, 3], "α", { step: 1, side: "w" }), arc(O3, [0, 1, 0], [3, 3.5, 3], "β", { step: 2, side: "s" }), arc(O3, [0, 0, 1], [3, 3.5, 3], "γ", { step: 3, side: "n" })], { axes: 5 })),
        q("c8f1005b-1136-440c-954a-60bab07e7c8b", after(flat("Three squares of cosines that fill one whole bar", [seg([0, 0], [10, 0]), dot([0, 0], "0"), dot([5, 0], "1/2", { step: 1 }), dot([7.5, 0], "3/4", { step: 2 }), dot([10, 0], "1", { step: 3 })])), { trap: "Equal angles does not mean 45° each. That gives 135°." }),
        q("2f305e9f-5297-4141-a242-8149f0851541", points([[[3, 2, 1], "A", "s"], [[1, 3, 1], "B"]], [[0, 1]]), { faster: "Both points have z = 1. Only one option says z = 1." }),
      ],
      build: [
        idea("The line in two forms", r`\vec r = \vec a + \lambda\vec b \;\Longleftrightarrow\; \frac{x-x_1}{a} = \frac{y-y_1}{b} = \frac{z-z_1}{c}`, ["Numerators give a point on the line.", "Denominators give its direction.", "First make the coefficient of x, y, z equal to 1."], flat("A line through a point, stepping along its direction", [seg([0, 0], [8, 4]), dot([2, 1], "a", { side: "nw" }), arrow([2, 1], [5, 2.5], "b", { side: "se", step: 1 }), dot([8, 4], "r", { side: "nw", step: 2 })])),
        q("49b619ff-64bb-4044-9ce3-41279f6d3138", { faster: "Make each part zero: x = 1, y = −1/3, z = 1/3. Direction 1/2, 1/3, 1/6, that is 3, 2, 1." }),
        q("8ab3b80c-e809-409b-babc-303d85b41096", space("A line in the flat plane y = 2", [face([[0, 2, 0], [4, 2, 0], [4, 2, 6], [0, 2, 6]]), seg([0, 2, 1.67], [3, 2, 5.67], "line", { step: 1, side: "e" }), text([4, 2, 0], "y = 2", { side: "s" })], { axes: 6 }), { trap: "y = 2 is fixed, so the direction has no y part." }),
        q("92ad8cb6-1fdb-45f2-8c78-b3d4d39f86ac", points([[[3, 4, 1], "A"], [[5, 1, 6], "B"]], [[0, 1]]), { faster: "z goes from 1 at A to 6 at B. z = 0 is one fifth of AB behind A." }),
      ],
      exam: [
        idea("Crossing a coordinate plane", r`XY:\ z = 0 \quad YZ:\ x = 0 \quad ZX:\ y = 0`, ["Take a general point on the line.", "Put the missing coordinate equal to zero.", "Find the parameter, then the other two."], space("A line passing down through the flat plane z = 0", [face(floor), arrow([0, 0, 0], [0, 3, 4], "line", { side: "e" }), seg([0, 0, 0], [0, -2, -2.7], undefined, { dashed: true }), dot([0, 0, 0], "z = 0", { side: "s", step: 1 })])),
        q("7b068fe0-6d38-45f6-b172-c08950941c99", points([[[3, 1, 0], "A", "s"], [[0, -2, 3], "B", "n"]], [[0, 1]]), { trap: "XY plane means z = 0 only, not x = y = 0." }),
        q("7f4e9360-d255-4878-bf36-ddaea01b9c72", points([[[5, 1, 6], "P", "w"], [[3, 4, 1], "Q", "e"]], [[0, 1]]), { trap: "Use x first: it has no unknown. It gives the parameter." }),
        challenge("51be179a-0e8c-47ac-b35d-393c53c976cb", { faster: "A and B lie on the given line, so AB is that line: through (1, −2, 0), direction 2, −1, 1." }),
      ],
      close: [
        wrong("Read the numerator sign", r`In $\frac{x+2}{3}$ the point has $x = 2$.`, r`$x + 2 = 0$, so $x = -2$.`),
        recap("Squares of the direction cosines add to 1.", "Numerators give the point, denominators the direction.", "XY plane: z = 0. YZ: x = 0. ZX: y = 0."),
        ...homework("d1f429b4-b468-4792-aa80-5c589ba92065", "0b428b02-2958-4ddb-aa67-f3aee6f4e360", "a13d35f0-7555-47f1-8f4d-8743767a8255", "5a7bf4b5-95ba-4510-ae37-dce5f2b20786", "8d125332-bcd8-442c-83dd-b8af89792215", "20332399-2e30-4661-9023-7f3d74cbc7af"),
      ],
    },
    {
      title: "Angle between two lines",
      goal: "Use the dot product for angles and right angles, and the cross product for a line at right angles to two others.",
      recall: [
        ask("Dot it", r`Find $(1, 2, 2)\cdot(2, 1, -2)$. What does it tell you?`, r`$2 + 2 - 4 = 0$. The two are at right angles.`, undefined, after(angle(90, ["(1, 2, 2)", "(2, 1, −2)", "90°"]))),
        ask("Cross it", r`What is $\hat i \times \hat j$?`, r`$\hat k$. It stands at right angles to both.`, undefined, after(space("Two arrows on a flat floor and a third standing on both", [arrow(O3, [3, 0, 0], "i", { side: "w" }), arrow(O3, [0, 3, 0], "j", { side: "s" }), arrow(O3, [0, 0, 3], "k", { step: 1, side: "w" })]))),
      ],
      basic: [
        q("d9e9aced-05e2-40c1-9d84-8c7b1b4640b4", after(angle(90, ["2, 3, −6", "−12, 2, −3", "90°"])), { trap: r`$3x = 2y = -z$ has ratios $2, 3, -6$, not $3, 2, -1$.` }),
        idea("Angle between lines", r`\cos\theta = \frac{|\vec b_1\cdot\vec b_2|}{|\vec b_1|\,|\vec b_2|}`, ["Only the directions matter, not the points.", "The modulus gives the acute angle.", "Dot product zero: the lines are perpendicular."], angle(55, ["b₁", "b₂", "θ"])),
        q("136407ae-2cc8-4797-a604-78bfe474ad93", after(angle(65.9, ["2, −4, 1", "−(−1, 2, 3)", "θ"])), { trap: "The dot product is −7. For the acute angle take its size." }),
        q("52949f34-c44e-4ad5-9209-278e5a65d9a7", after(angle(120, ["first", "second", "120°"])), { trap: "The signs of the direction cosines are kept here: cos θ = −1/2, so 120°." }),
      ],
      build: [
        idea("Perpendicular: find the unknown", r`a_1a_2 + b_1b_2 + c_1c_2 = 0`, [r`Write each part as $\frac{x - x_1}{a}$ first.`, r`$\frac{7y - 14}{2p}$ has ratio $\frac{2p}{7}$.`, r`$\frac{6 - z}{5}$ has ratio $-5$.`], angle(90, ["b₁", "b₂", "90°"])),
        q("9d0db322-4293-4420-9e2b-9c54130c1dd8", after(angle(90, ["3, 2, −6", "2, −12, −3", "90°"])), { faster: "Try k = 3: the ratios are 3, 2, −6 and 2, −12, −3. 6 − 24 + 18 = 0." }),
        q("630bc967-c3e1-4594-a9c9-ad47762e041d", { trap: "(6 − z)/5 has ratio −5. Taking +5 gives −70/11." }),
        q("c74736f5-7645-4365-a984-f985fe6545c2", after(across([1, 2, 3], [-3, 2, 5], ["1, 2, 3", "−3, 2, 5", "2, −7, 4"])), { faster: "Dot each option's direction with (1, 2, 3). Only 2, −7, 4 gives 0." }),
      ],
      exam: [
        idea("Perpendicular to both", r`\vec b = \vec b_1 \times \vec b_2`, ["One line at right angles to two others: cross their directions.", "Unit vector: divide by the length.", "Check with one dot product."], across([1, 0, 0], [0, 1, 0], ["b₁", "b₂", "b₁ × b₂"])),
        q("76ab54ff-224a-4444-a2fa-222d5b6d431d", after(across([3, 1, 2], [1, 2, 3], ["L₁", "L₂", "−1, −7, 5"])), { trap: "The j part carries a minus sign. Miss it and you get +7." }),
        q("a82d4b62-08bf-4a7a-a139-10420f3b6d38", after(across([3, -16, 7], [3, 8, -5], ["3, −16, 7", "3, 8, −5", "2, 3, 6"])), { trap: "One zero is not enough: 5, 4, 7 is at right angles to the first line only." }),
        q("55ec8247-7ba5-4d0f-908d-9601685424d8", after(angle(60, ["1, 0, −1", "1, −1, 0", "60°"]))),
        challenge("48dc4ca2-402b-4725-a80f-d909e1e8448c", { trap: "(1 − 2y)/6 has ratio −3, not 6." }),
      ],
      close: [
        wrong("Ratios are not points", r`Angle between lines joining points: dot the position vectors.`, r`Subtract first. Dot the directions $\vec b - \vec a$.`),
        recap("Angle: dot over the two lengths.", "Perpendicular: dot product zero.", "At right angles to two lines: cross product.", "Put every equation in standard form first."),
        ...homework("38134bda-2427-4ef8-b574-d60db9c21fcc", "df0b10c8-1846-4632-b6f3-a3d131173e52", "1ed84e4d-834d-4ed5-a926-f8eba1ce7c33", "3eca3aaf-146b-4ffb-9c16-aa0409b11b46", "58e0bf31-d1a6-48c8-80c1-978496845962", "0174d03e-6b08-4b6a-a326-2bb5b4c01176"),
      ],
    },
    {
      title: "Distances and lines",
      goal: "Find how far a point or another line is from a line.",
      recall: [
        ask("To the x-axis", r`How far is $(2, 3, 4)$ from the x-axis?`, r`$\sqrt{9 + 16} = 5$. Drop the x coordinate.`, undefined, space("A point and its nearest point on the x-axis", [seg([2, 0, 0], [2, 3, 4], "?", { dashed: true, side: "w" }), dot([2, 3, 4], "(2, 3, 4)", { side: "n" }), dot([2, 0, 0], "(2, 0, 0)", { side: "se" })], { axes: 5 })),
        ask("Shadow length", r`What is the shadow of $(3, 4, 0)$ on the x-axis?`, r`$3$. It is $\vec a\cdot\hat i$.`, undefined, shadowTri(3, 4, ["5", "?", "4"])),
      ],
      basic: [
        q("d6f2eebf-c8e9-492e-8d6f-82cde2e76973", space("A point and its three distances to the axes", [seg(O3, [3, 4, 5], "OP", { side: "e" }), seg([3, 4, 5], [3, 0, 0], undefined, { dashed: true, step: 1 }), seg([3, 4, 5], [0, 4, 0], undefined, { dashed: true, step: 1 }), seg([3, 4, 5], [0, 0, 5], undefined, { dashed: true, step: 1 }), dot([3, 4, 5], "P", { side: "e" })], { axes: 7 }), { trap: "The three squares add to twice OP², so 18 is wrong." }),
        idea("Point to line", r`d^2 = |\vec{AP}|^2 - \left(\frac{\vec{AP}\cdot\vec b}{|\vec b|}\right)^2`, ["A is the point on the line, read from the numerators.", "The second part is the shadow of AP on the line.", "Pythagoras gives the distance."], flat("A right triangle on a line: the join, its shadow and the distance", [seg([-1, 0], [9, 0], "line", { side: "s" }), arrow([0, 0], [6, 4], "AP", { side: "nw" }), seg([6, 4], [6, 0], "d", { side: "e", step: 2 }), rightAt([6, 0], [0, 0], [6, 4], { step: 2 }), dot([0, 0], "A", { side: "n" }), dot([6, 4], "P", { side: "n" }), seg([0, 0], [6, 0], "shadow", { side: "n", step: 1 })])),
        q("5bdada45-937f-4057-9d81-21e9b902f58f", after(shadowTri(1, 2, ["√5", "1", "2"])), { trap: "y + 3 and z + 1 mean the point is (1, −3, −1)." }),
        q("8f5b68e1-d3d4-485a-84f4-339ea359d881", after(shadowTri(Math.sqrt(17), 7, ["√66", "√17", "7"])), { faster: "No need for the foot: 66 − 17 = 49." }),
      ],
      build: [
        idea("Foot of the perpendicular", r`(\vec a + \lambda\vec b - \vec p)\cdot\vec b = 0`, ["Write the foot F with one unknown λ.", "Join P to F. It is at right angles to the line.", "Solve for λ, then read F."], footOn([0, 2, 5], O3, [0, 1, 0], ["P", "F"])),
        q("aa23ace4-3f07-46af-84c7-bac3fa1bd742", footOn([1, 2, 3], [6, 7, 7], [3, 2, -2], ["(1, 2, 3)", "F"], ["w", "e"]), { faster: "Test an option: (3, 5, 9) is on the line (λ = −1) and (2, 3, 6)·(3, 2, −2) = 0." }),
        q("729a5c53-5a1e-4c7e-98ef-a09682850115", footOn([4, 3, 2], [2, 4, 1], [2, 1, 2], ["A", "M"], ["n", "e"]), { trap: "41/9 and 28/9 in the wrong order is option A. Keep x, y, z in order." }),
        q("05d80da8-ab4c-42ef-a71f-2bea5f12b95d", twoLines([0, 1, 0], [3, -2, 1], [-4, 3, -2], [3, -2, 1], ["L₁", "L₂"], "d"), { trap: "12/14 is d². Take the root at the end." }),
      ],
      exam: [
        idea("Shortest distance: skew lines", r`d = \frac{|(\vec a_2 - \vec a_1)\cdot(\vec b_1\times\vec b_2)|}{|\vec b_1\times\vec b_2|}`, ["Skew lines never meet and are not parallel.", "The shortest join is at right angles to both.", "Parallel lines: use the cross of the join with b instead."], twoLines([0, 0, 0], [0, 1, 0], [0, 0, 3], [1, 0.2, 0], ["L₁", "L₂"], "d")),
        q("e079863a-c616-45be-8833-136d8dc55efd", after(twoLines([1, 4, 3], [2, 3, 4], [2, 4, 7], [2, 3, 4], ["L₁", "L₂"], "13/√29")), { trap: "4, 6, 8 is twice 2, 3, 4. Parallel lines: the skew formula gives 0/0." }),
        q("cc92d48d-9ee7-4f87-850f-8c8cf45cd70f", twoLines([0, 0, 0], [2, 0, 3], [2, 5, 0], [2, 1, 0], ["L₁", "L₂"], "d"), { trap: "Subtract to get each direction: (2, 0, 3) and (2, 1, 0)." }),
        q("156b0e21-e7d1-4cc7-a27d-decf1434c64e", twoLines([-1, -1, -1], [7, -6, 1], [3, 5, 7], [1, -2, 1], ["L₁", "L₂"], "p"), { faster: "The join (4, 6, 8) is along b₁ × b₂, so p is just its length √116." }),
        challenge("b2248104-045b-4e51-b9c5-c73203d384b1", footOn([-4, 2, 5], O3, [0, 1, 0], ["P", "midpoint"]), { faster: "Use x and z of the midpoint first: they hold only a." }),
      ],
      close: [
        wrong("Divide once", r`$d = \frac{|\vec{AP}\times\vec b|}{|\vec b|^2}$`, r`$d = \frac{|\vec{AP}\times\vec b|}{|\vec b|}$, one power of the length.`),
        recap("Point to line: Pythagoras with the shadow.", "Foot: one λ and one dot product.", "Check parallel before using the skew formula."),
        ...homework("f0005bcd-9892-491c-beb5-2a8a5b59eff9", "b258e284-e6fe-45e7-83e1-b556e56e2d96", "f8c0565d-2399-42fe-8afd-f2f6bab7a033", "92012430-3c01-40d5-b7e2-afff693d50c7", "3b961adb-8cf6-4dc0-9eb7-4e4440e3b1c0", "9e235789-0182-4cef-9033-ff5a8c5c121d"),
      ],
    },
    {
      title: "Do two lines meet?",
      goal: "Find where two lines meet, and the value that makes them meet.",
      recall: [
        ask("A point on a line", r`Which point of $(1 + 2t,\; 3 - t,\; t)$ has $t = 2$?`, r`$(5, 1, 2)$.`, undefined, points([[[1, 3, 0], "t = 0", "s"], [[5, 1, 2], "t = 2", "n"]], [[0, 1]])),
        ask("In one plane", r`Three vectors lie in one plane. What is their box product?`, "Zero. The box they build is flat.", undefined, space("Three arrows lying flat on one floor", [face(floor), arrow(O3, [3, 0, 0], "a", { side: "w" }), arrow(O3, [0, 3.5, 0], "b", { side: "e" }), arrow(O3, [-2, 2.5, 0], "c", { side: "n" })])),
      ],
      basic: [
        q("5412b18d-c5be-4e3b-94cd-d8fe08ec5a45", twoLines([6, 2, 1], [3, -1, 0], [6, 2, 1], [2, 0, 3], ["L₁", "L₂"], "?"), { faster: "One line has z = 1, the other y = 2. Only (6, 2, 1) has both." }),
        idea("Where do they meet?", r`\vec a_1 + \lambda\vec b_1 = \vec a_2 + \mu\vec b_2`, ["Write a general point on each line.", "Use two coordinates to find λ and μ.", "The third coordinate must agree. If not, they do not meet."], twoLines([0, 0, 0], [1, 3, 1], [0, 0, 0], [0, -1, 2], ["L₁", "L₂"], "P")),
        q("30bc3b0a-0ec1-4b4b-88fc-712379f3df28", twoLines([3, 5, 1], [1, 2, -1], [4, 2, 4], [2, -1, 2], ["L₁", "L₂"], "P"), { faster: "Put the options in the first line: (2, 3, 2) gives −1, −1, −1." }),
        q("5ed53944-f814-43d3-bd54-dd1c05f1df2d", after(twoLines([1, -2, 3], [-1, 1, -2], [1, -2, -1], [1, 1, -2], ["L₁", "L₂"], "")), { trap: "Not parallel does not mean they meet. Test the third coordinate." }),
      ],
      build: [
        idea("Meet or lie flat together", r`\begin{vmatrix} x_2 - x_1 & y_2 - y_1 & z_2 - z_1 \\ a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \end{vmatrix} = 0`, ["Rows: the join of the two points, then the two directions.", "Zero means coplanar: they meet or are parallel.", "Unknown k? Expand and solve."], space("Two crossing lines lying in one flat plane", [face(floor), seg([-3, -3, 0], [3, 3, 0], "L₁", { side: "s" }), seg([3, -3, 0], [-3, 3, 0], "L₂", { side: "n" }), dot(O3, "P", { side: "e", step: 1 })])),
        q("36364c7c-d002-463f-b997-b521a8852580", { faster: "b₁ × b₂ = (−5, 2, 1). Its dot with the join (2, k + 1, −1) is 0." }),
        q("010c9246-0ba2-4ab5-b847-6cb2debf9ef0", { trap: "m sits in both lines. Start with x and z: they have no m." }),
        q("ab89aa0d-ae2d-4599-8e0f-fde71f74a7ac", after(points([[O3, "O"], [[2, 3, 4], "P"]], [[0, 1]])), { trap: "The question wants OP, not k." }),
      ],
      exam: [
        q("9335c699-450e-4578-bc47-a6d509f7d5e6", { faster: "At k = 0 the join (−1, 1, 1) is b₂ − b₁, so they are coplanar. Only one option has 0." }),
        q("20e6f93b-1a36-43ce-8ebe-7cf7bf80165a", after(twoLines([1, 1, -1], [3, -1, 0], [4, 0, -1], [2, 0, 3], ["L₁", "L₂"], "P")), { faster: "The join (3, −1, 0) is the first direction itself, so they meet." }),
        q("6c151fc8-57d4-45cf-8950-df877654ce88", { trap: "α is only the first step. Find the point of L₂." }),
        q("577b7da5-a6a5-4900-bf8e-825b390b2997", { faster: "Collinear gives q = 2. Only one option has q = 2." }),
        challenge("f863b2a5-49fc-480a-8a5b-d12fa564a111", after(twoLines([1, -1, 1], [2, 3, 4], [3, 4.5, 0], [1, 2, 1], ["L₁", "L₂"], "c = 9/2")), { trap: "9/2 is c. The question wants the radius." }),
      ],
      close: [
        wrong("Two equations are not enough", r`λ and μ solve the x and y equations, so the lines meet.`, "Check z too. If z fails, the lines are skew.", twoLines([0, 0, 0], [0, 1, 0], [0, 0, 2.5], [1, 0.3, 0], ["L₁", "L₂"], "gap")),
        recap("General point on each line, then solve.", "Coplanar: join and two directions give determinant 0.", "Use the coordinates without the unknown first."),
        ...homework("7b4354d4-77ad-43ca-9ea8-8e815787140a", "eb620138-0e1d-4574-976a-12ee2e5f735c", "2d3b0a03-b2ae-4668-b252-c5ac6353f3f9", "afe2b9fc-91aa-43da-a658-592e7347e64a", "c54d1337-545f-4a07-a777-2560b318a894", "b84550ea-ae93-4f9e-97c2-c5b67f4c633e"),
      ],
    },
    {
      title: "Build a plane",
      goal: "Write a plane from its normal and one point, and find the normal from what is given.",
      recall: [
        ask("Read the normal", r`What is the normal of $2x - y + 3z = 5$?`, r`$(2, -1, 3)$, the three coefficients.`, undefined, plane([2, -1, 3], "n")),
        ask("On it or not", r`Is $(1, 0, 1)$ on $2x - y + 3z = 5$?`, r`Yes: $2 - 0 + 3 = 5$.`, undefined, cuts(2.5, -5, 5 / 3, ["2.5", "−5", "5/3"], ["s", "n", "ne"])),
      ],
      basic: [
        q("4024ace8-4c02-40b0-924c-2b16563e2e0d", plane([4, -2, 5], "n = OF", [dot(O3, "F", { side: "e" })]), { trap: "+45 on the left (option C) does not pass through the foot." }),
        idea("Normal and one point", r`a(x - x_1) + b(y - y_1) + c(z - z_1) = 0`, ["(a, b, c) is the normal.", r`Vector form: $\vec r\cdot\vec n = \vec a\cdot\vec n$.`, "Foot from the origin F: the normal is OF itself."], plane([0, 0, 1], "n", [dot([2, 2, 0], "(x₁, y₁, z₁)", { side: "n", step: 1 })])),
        q("059c9f96-8d59-4543-99ca-ee4dbbcffba9", after(shadowTri(Math.sqrt(41), Math.sqrt(8), ["ON = 7", "√41", "2√2"])), { trap: "a > 0, so a = +2√2, not −2√2." }),
        q("e08259d4-3e3c-4481-9880-9e9cc12bd700", flat("A segment cut in half at a right angle by a plane seen edge on", [seg([0, 0], [6, 0]), dot([0, 0], "A", { side: "s" }), dot([6, 0], "B", { side: "s" }), dot([3, 0], "M", { side: "se", step: 1 }), seg([3, -2.5], [3, 2.5], undefined, { step: 2 }), text([3, 2.5], "plane", { side: "n", step: 2 }), rightAt([3, 0], [6, 0], [3, 2], { step: 2 })]), { faster: "The normal is AB = (1, 2, −3). Of the options with it, only one holds the midpoint." }),
      ],
      build: [
        idea("Find the normal by crossing", r`\vec n = \vec u \times \vec v`, ["Three points: cross two sides.", "Parallel to two lines: cross their directions.", "Perpendicular to two planes: cross their normals."], across([1, 0, 0], [0, 1, 0], ["u", "v", "u × v"])),
        q("0ebce59e-1f9b-4a7d-8eeb-bda1d4804a13", space("A triangle through three given points", [face([[3, 1, 1], [1, 2, 3], [-1, 4, 2]]), dot([3, 1, 1], "A", { side: "w" }), dot([1, 2, 3], "B", { side: "n" }), dot([-1, 4, 2], "C", { side: "e" })]), { faster: "Put (3, 1, 1) into each option. Only one gives 0." }),
        q("7140664e-d204-48bf-9192-d42947e4d9c8", after(plane([2, -7, -3], "2, −7, −3")), { faster: "The normal must give 0 with (2, 1, −1). Only 2, −7, −3 does." }),
        q("21e20d16-db00-4fe9-9dd6-097b07d43e0e", space("A plane standing parallel to the z axis", [face([[1, -1, 0], [3, 2, 0], [3, 2, 5], [1, -1, 5]]), dot([1, -1, 2], "A", { side: "w" }), dot([3, 2, 4], "B", { side: "e" })], { axes: 5.5, back: 1 }), { trap: "Parallel to the z axis: no z term. The z values of A and B are not used." }),
      ],
      exam: [
        q("53e64cc4-2e4c-4504-9fb9-fafe5bc872cc", after(heights([["(1, 2, 2)", 2.83, "2√2"]])), { faster: "Crossing the two normals leaves no z. The plane is x + y = −1." }),
        q("30db7906-6193-4f6a-84fe-79f81775141d", after(plane([2, -7, -5], "2, −7, −5", [], true)), { trap: "The line gives the point (−1, 2, −5). Watch the three signs." }),
        q("4b9cc83a-e7d3-46e7-ba12-ddf1905a3aa4", after(heights([["O", 1.21, "5/√17"]])), { faster: "The y part of the normal comes out 0: the plane is 4x + z = 5." }),
        challenge("9599577e-d05e-46b3-92eb-84139b9a3b31", flat("A segment cut in half at a right angle, with its midpoint", [seg([0, 0], [6, 2]), dot([0, 0], "A", { side: "s" }), dot([6, 2], "B", { side: "e" }), dot([3, 1], "M", { side: "se", step: 1 }), seg([3.8, -1.4], [2.2, 3.4], undefined, { step: 2 }), text([2.2, 3.4], "plane", { side: "n", step: 2 })])),
      ],
      close: [
        wrong("Normal or direction?", "For a plane parallel to two lines, use one line's direction as the normal.", "The normal is the cross product of both directions.", across([2, 1, 0], [0, 1, 0], ["b₁", "b₂", "b₁ × b₂"])),
        recap("A plane needs a normal and one point.", "Two directions in the plane: cross them.", "Parallel to an axis: that letter is missing."),
        ...homework("e167d24e-022d-4a0f-849d-2cf504f5c1c5", "1b50b18b-bae7-4293-ac75-e5d3b9658235", "37da8102-d7d3-4917-9843-b86d60b60307", "dab43a11-3fe6-45b7-96ec-5f44ed91ad79", "9f46bbfd-894c-46af-b8c9-f7ef6b3b998a", "79179fa8-89ef-42db-909d-7ad47eaacfcd"),
      ],
    },
    {
      title: "Planes holding a line",
      goal: "Use the two conditions for a line in a plane, and build planes that hold a given line.",
      recall: [
        ask("Point and direction", r`For $\frac{x-1}{2} = \frac{y}{3} = \frac{z+2}{1}$ give a point and the direction.`, r`Point $(1, 0, -2)$, direction $(2, 3, 1)$.`),
        ask("Two walls", r`Along which line do the planes $y = 0$ and $z = 0$ meet?`, "Along the x-axis.", undefined, after(meet("z = 0", "y = 0", "x-axis"))),
      ],
      basic: [
        q("2c5f3a36-f151-448a-a235-7d7079add77c", lying("(4, 2, −m)", "1, 1, 2"), { trap: "z + m means the point has z = −m. Reading +m gives 7." }),
        idea("A line lies in a plane", r`\vec b\cdot\vec n = 0 \quad\text{and}\quad ax_1 + by_1 + cz_1 = d`, ["The direction runs along the plane.", "One point of the line is on the plane.", "Both are needed. Two conditions, two unknowns."], lying("point", "b")),
        q("5f1425b5-79b3-4d5c-b87c-3abcb013d185", lying("(2, 1, −2)", "3, 5, 2"), { trap: "b·n = 0 gives p. Only then does the point give q." }),
        q("47abf034-a52b-490d-9324-164acd577914", meet("x − y + z = 5", "x − 3y = 6"), { faster: "The line is at right angles to both normals. Only 3, 1, −2 gives 0 with both." }),
      ],
      build: [
        idea("The line of two planes", r`\vec b = \vec n_1 \times \vec n_2`, ["The line lies in both planes.", "So it is at right angles to both normals.", "For a point on it, put one coordinate zero."], meet("n₁", "n₂", "n₁ × n₂")),
        q("74b978ab-2417-42ad-93e3-7eddee491eba", { trap: "3, −3, 3 has length 3√3. Divide before you read cos α." }),
        idea("All planes through that line", r`P_1 + \lambda P_2 = 0`, ["One number λ picks one plane of the family.", "The extra condition finds λ.", "Point, parallel line or right angle: all work."], space("Three planes turning about one common line", [face(floor), face([[0, -4, 0], [0, 4, 0], [-2.5, 4, 3], [-2.5, -4, 3]], undefined, { fill: 2, step: 1 }), face([[0, -4, 0], [0, 4, 0], [2.5, 4, 3], [2.5, -4, 3]], undefined, { fill: 0, step: 2 }), seg([0, -4, 0], [0, 4, 0], "line", { side: "s" })])),
        q("fbfe66f9-020f-4c8a-9021-4209831b2d18", meet("x + y + z = 1", "2x + 3y − z = −4"), { faster: "P₂ − 3P₁ removes y at once." }),
        q("97c01907-0190-43e0-8d40-867e07f3833a", { trap: "At (1, 1, 1): P₁ = 3, P₂ = 1. So λ = −3, with the minus." }),
      ],
      exam: [
        q("fa6595ed-ae27-4593-870e-ec8f2c8602d8", lying("(−1, −2, 2)", "2, 1, 3"), { faster: "Put the line's point (−1, −2, 2) in the options. Only one gives 0." }),
        q("cf56ef56-8b6b-4287-8914-f2ebd6d69b0b", after(plane([3, 5, -4], "3, 5, −4", [], true)), { faster: "The normal is (1, 1, 2) × (3, −1, 1). Then the point (2, 0, −1) gives 10." }),
        q("c60e5d69-a7e6-46de-933b-4aef98cb4ec5", after(heights([["O", 1.73, "d = √3"]])), { trap: "The question asks d², which is 3." }),
        challenge("2b734fa2-ae30-40ad-90b0-e044f01e9182", meet("2x − y + z = 3", "4x − 3y + 5z = −9"), { faster: "(0, −12, −9) is on both planes. It makes 11x − 3y − 2z equal to 54." }),
      ],
      close: [
        wrong("Only half the test", "The point of the line is on the plane, so the line lies in it.", r`Also check $\vec b\cdot\vec n = 0$, or the line only pierces it.`, onPlane(40)),
        recap("In the plane: direction test and point test.", "Line of two planes: cross the normals.", "Through that line: P₁ + λP₂ = 0."),
        ...homework("e5bd54f4-f146-40ce-8601-2963fe083e94", "03d096bc-5e02-465f-a84f-ce0ff929d21f", "0e34828c-ebe7-4f42-bdaf-0db709caa654", "3a54ba70-b6d5-482f-89df-a032aad5f7e4", "a0318b43-fa69-4519-b03c-aa643217adac", "710f8e93-e692-4c4b-96b7-f58507cc4f72"),
      ],
    },
    {
      title: "Line meets plane",
      goal: "Find angles with a plane, the point where a line meets it and distances measured along a line.",
      recall: [
        ask("The other angle", r`A line makes $30^\circ$ with the normal of a plane. What angle does it make with the plane?`, r`$60^\circ$. The two add to $90^\circ$.`, undefined, after(onPlane(60, "60°"))),
        ask("Is it flat to it?", r`Direction $(1, 1, 0)$, normal $(0, 0, 1)$. How does the line sit?`, "Dot product 0: the line is parallel to the plane, or lies in it.", undefined, space("A line running above a flat plane", [face(floor), arrow([0, -2, 2], [0, 3.5, 2], "b", { side: "n" }), arrow([2, -2.5, 0], [2, -2.5, 3.5], "n", { side: "w" })])),
      ],
      basic: [
        q("9101ff16-e82e-41a6-b295-7f9f1b146b67", after(onPlane(28.1)), { trap: "This ratio is sin θ, not cos θ." }),
        idea("Angle with a plane", r`\sin\theta = \frac{|\vec b\cdot\vec n|}{|\vec b|\,|\vec n|}`, ["The dot product measures the angle with the normal.", "The angle with the plane is the rest of 90°.", "So it is sine here, cosine for line and line."], onPlane(35)),
        q("04ecd0e4-1942-410f-b3bd-79604d605999", flat("A line crossing a flat plane at one point", [seg([-5, 0], [5, 0]), text([-5, 0], "plane", { side: "s" }), seg([-3, 3], [3, -3]), text([3, -3], "line", { side: "e" }), dot([0, 0], "?", { side: "sw", step: 1 })]), { faster: "Only one option satisfies 2x + 4y − z = 3." }),
        q("fb970fd7-d629-4828-a9c0-bcceb40cf80f", space("A line running parallel to a flat plane", [face(floor), arrow([0, -2, 2], [0, 3.5, 2], "5, b, 3", { side: "n" }), arrow([2, -2.5, 0], [2, -2.5, 3.5], "n", { side: "w" })]), { trap: "Parallel to the plane means b·n = 0, not b ∥ n." }),
      ],
      build: [
        idea("Meets the plane, or distance along a line", r`(x_1 + a\lambda,\; y_1 + b\lambda,\; z_1 + c\lambda)`, ["Put the general point in the plane.", "Solve for λ: you have the meeting point.", "Along a line: measure from the start to that point."], flat("From P along a slanting line to the plane", [seg([-1, 0], [9, 0], "plane", { side: "s" }), dot([2, 4], "P", { side: "n" }), seg([2, 4], [7, 0], "along the line", { side: "e", step: 1 }), dot([7, 0], "Q", { side: "ne", step: 1 }), seg([2, 4], [2, 0], "not this", { dashed: true, side: "w", step: 2 })])),
        q("d40f49d8-f35a-4970-b1bc-c693b1b8eab5", flat("Two ways from a point to a plane, straight down and along a slant", [seg([-1, 0], [17, 0], "plane", { side: "s" }), dot([2, 5.77], "P", { side: "n" }), seg([2, 5.77], [2, 0], "drop", { dashed: true, side: "w" }), seg([2, 5.77], [16, 0], "along x = y = z", { side: "ne", step: 1 }), dot([16, 0], "Q", { side: "n", step: 1 })]), { trap: "10/√3 is the straight drop. The question asks along the line." }),
        q("4218f1d2-956b-41f3-9e3c-e48906737afa", space("A point joined to a point that moves on a line, beside a plane", [face(floor), seg([2, -3, 2.25], [-1, 3, 4.75], "line", { side: "n" }), dot([2.5, 2.5, 3.5], "P", { side: "e" }), dot([0.5, 0, 3.5], "Q", { side: "s", step: 1 }), seg([2.5, 2.5, 3.5], [0.5, 0, 3.5], undefined, { dashed: true, step: 1 })]), { trap: "PQ is parallel to the plane: dot PQ with the normal, not with the line." }),
        q("83523e99-2225-492c-9c43-ff63223eaae4", { trap: "λ = 5/3, but λ + 1 is asked." }),
      ],
      exam: [
        idea("Angle between planes", r`\cos\theta = \frac{|\vec n_1\cdot\vec n_2|}{|\vec n_1|\,|\vec n_2|}`, ["It is the angle between the two normals.", "Unknown in a normal: square, then solve.", "A face of a solid: cross two of its edges."], flat("Two planes seen edge on, with their normals", [seg([-5, 0], [5, 0]), seg([-4, -2.6], [4, 2.6]), arrow([0, 0], [0, 4], "n₁", { side: "e", step: 1 }), arrow([0, 0], [-2.2, 3.35], "n₂", { side: "w", step: 1 }), arc([0, 0], [5, 0], [4, 2.6], "θ", { step: 2 })])),
        q("cc3b45b3-aef3-4927-a6fc-5588a19aa874", { faster: "Try p = −1: |3 − 1| over √3 √6 is √2/3. It works." }),
        q("d7c19d54-34e6-4af5-bd58-28ff04740ccb", angle(85.9, ["n₁", "n₂", "θ"]), { faster: "Difference of the roots is √D over a. Do not find the two roots." }),
        q("bfb688a6-5d01-4ba7-bccc-110e360bd8f3", { trap: "λ = 1 is only the parameter. The distance is from (1, 6, 2) to Q." }),
        challenge("e2683fe5-68a1-4e23-a191-eeafd3956abd", solid(O3, [1, 2, 1], [2, 1, 3], [-1, 1, 2], ["O", "A", "B", "C"]), { trap: "Use the normals of the two faces, not their edges." }),
      ],
      close: [
        wrong("Sine or cosine", r`Line and plane: $\cos\theta = \frac{|\vec b\cdot\vec n|}{|\vec b||\vec n|}$`, r`It is $\sin\theta$. If $\cos^{-1}$ is given, change it to sine first.`, onPlane(30)),
        recap("Line and plane: sine. Plane and plane: cosine.", "Parallel to a plane: b·n = 0.", "Along a line: find the meeting point first."),
        ...homework("1f256fe9-e2f4-412b-86df-5680a04793ef", "c096844e-3ca0-4cd9-b057-5e5d3383d4da", "b4b86d72-76b1-41a1-98fa-af79ddac0b82", "6953735d-92b6-490b-9431-9c7d027399a2", "4e9b2652-8050-478b-8533-a7915efd9ab4", "eae0a51b-6150-457c-9b6a-f17b2c6ba06a"),
      ],
    },
    {
      title: "Distance from a plane",
      goal: "Find distances, feet and images, and measure what a plane cuts from the axes.",
      recall: [
        ask("From the origin", r`How far is the origin from $x + 2y + 2z = 9$?`, r`$\frac{9}{\sqrt{1 + 4 + 4}} = 3$.`, undefined, after(heights([["O", 3, "3"]]))),
        ask("Cuts on the axes", r`Where does $3x + 2y + z = 6$ cut the axes?`, r`At $2$ on x, $3$ on y and $6$ on z.`, undefined, after(cuts(2, 3, 6, ["2", "3", "6"]))),
      ],
      basic: [
        q("00b227c8-1726-4715-9a19-7a379ad37eec", heights([["P", 2.84, "?"]]), { trap: "13/21 forgets the square root below." }),
        idea("Point to plane", r`d = \frac{|ax_1 + by_1 + cz_1 + d_0|}{\sqrt{a^2 + b^2 + c^2}}`, ["Take every term to one side first.", "Distance is never negative.", "Equal distances: plug values are equal, or opposite."], heights([["P", 3, "d"], ["R", -3, "d"]])),
        q("3c32419d-0723-4f79-a142-520cf4ed07d1", heights([["(1, 1, μ)", 0.62, ""], ["(−3, 0, 1)", -0.62, "8/13"]]), { trap: "Keep both signs: 20 − 12μ = 8 or −8." }),
        q("7bd47413-0b68-4188-8096-dc1a739ab265", { faster: "Foot − P must be along (2, −3, 1). Only (1, −2, 3) fits." }),
      ],
      build: [
        idea("Foot and image", r`\frac{x - x_1}{a} = \frac{y - y_1}{b} = \frac{z - z_1}{c} = -k\,\frac{ax_1 + by_1 + cz_1 + d_0}{a^2 + b^2 + c^2}`, ["k = 1 gives the foot.", "k = 2 gives the mirror image.", "The foot is the midpoint of the point and its image."], flat("A point, its foot on a plane and its image below", [seg([-4, 0], [4, 0]), text([-4, 0], "plane", { side: "s" }), dot([0, 3], "P", { side: "n" }), seg([0, 3], [0, 0], undefined, { dashed: true, step: 1 }), dot([0, 0], "F", { side: "nw", step: 1 }), seg([0, 0], [0, -3], undefined, { dashed: true, step: 2 }), dot([0, -3], "image", { side: "e", step: 2 }), rightAt([0, 0], [1, 0], [0, 1], { step: 1 })])),
        q("c3b87219-7167-4ad6-bec1-c3db1c38999c", mirrored("P"), { trap: "One step lands on the plane at (−2, 3, −2). The image is two steps." }),
        q("12d8d1ef-51c0-40e1-a3fd-fc5e7e03d8ba", cuts(2, 3, 6, ["A", "B", "C"]), { faster: "Area = ½√((ab)² + (bc)² + (ca)²) for intercepts a, b, c." }),
        q("39da1b39-7372-41bc-8556-f0a891e6c7d4", cuts(3, 2, 6, ["A", "B", "C"]), { trap: "36 is abc. The solid is abc/6." }),
        q("84675fdf-7f79-493e-8d64-70e553ec0cb4", solid(O3, [1, 2, 3], [1, 5, 2], [2, 1, -2], ["O", "A", "B", "C"]), { trap: "O is a corner too: add four points and divide by 4." }),
      ],
      exam: [
        q("12cb6910-20a7-4522-9358-4cf3ef857239", cuts(6, -2, 1.5, ["A", "B", "C"], ["w", "nw", "ne"]), { faster: "The intercepts are three times the centroid: 6, −2, 3/2." }),
        q("f499884f-f4e0-466c-981a-d8d8fbacc571", solid([0, 0, 0], [4, 1, 0], [0, 4, 0], [1, 2, 4], ["A", "B", "C", "D"]), { faster: "Volume is |7x − 17| / 6. At x = 4 it is 11/6." }),
        q("7ee9c0a1-02af-4d5e-b8f1-9c9d7c2804a9", heights([["P", -5, "5"]]), { trap: "α > 0, so |−5 − α| = 15 gives α = 10." }),
        challenge("0ba0bc6e-4410-4f5a-b278-d52e0854ea5b", mirrored("R"), { faster: "The midpoint of R and its image lies on x + y − 2z = 3. Only (6, 5, −2) passes." }),
      ],
      close: [
        wrong("Volume and area", r`Volume of OABC $= abc$`, r`Volume $= \frac{|abc|}{6}$, from the intercepts.`, cuts(3, 4, 5, ["a", "b", "c"])),
        recap("Distance: plug in, take the size, divide by |n|.", "Foot: one step. Image: two steps.", "Intercepts give area, volume and centroid."),
        ...homework("592c9d16-774d-4cc1-a3f7-019c514deee5", "7034b935-1277-4c42-b66e-ac89096b148d", "f8143f88-95ac-47c9-b593-8915fa27d2d6", "20a7983c-2d24-47dc-a953-0514461cf94e", "c2dd7550-7a17-45b3-9c21-81ef640970bb", "06f81e68-d07d-4852-ab7a-d90dc534a720"),
      ],
    },
  ]
);
