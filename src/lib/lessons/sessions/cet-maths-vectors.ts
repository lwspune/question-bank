import { withAnswer as after } from "../pictures";
import { arc, arrow, dot, face, flat, rightAt, seg, space, text, type Side } from "../spaceFigures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type Pt = number[];
const O = [0, 0];
const O3 = [0, 0, 0];
const plus = (a: Pt, b: Pt) => a.map((v, i) => v + b[i]);
const minus = (a: Pt, b: Pt) => a.map((v, i) => v - b[i]);
const times = (k: number, a: Pt) => a.map((v) => k * v);
const polar = (len: number, deg: number): Pt => [len * Math.cos((deg * Math.PI) / 180), len * Math.sin((deg * Math.PI) / 180)];

/** Arrows from one point with their real parts along x, y and z. */
const from0 = (list: [Pt, string, Side?][], axes?: number) =>
  space("Arrows from one point in space", list.map(([v, says, side], i) => arrow(O3, v, says, { side, step: i })), axes ? { axes } : {});
/** Two arrows with a true angle between them. */
const between = (deg: number, says: [string, string, string], la = 4, lb = 3) =>
  flat("Two arrows from one point with the angle between them", [arrow(O, [la, 0], says[0], { side: "s" }), arrow(O, polar(lb, deg), says[1], { side: "w" }), arc(O, [1, 0], polar(1, deg), says[2], { step: 1 })]);
/** The parallelogram on a and b, shaded. */
const slant = (a: Pt, b: Pt, says: [string, string], more: [string?, string?] = []) =>
  flat("A parallelogram on two arrows", [
    face([O, a, plus(a, b), b], undefined, { step: 2 }),
    arrow(O, a, says[0], { side: "s" }),
    arrow(O, b, says[1], { side: "w" }),
    seg(a, plus(a, b), undefined, { dashed: true }),
    seg(b, plus(a, b), undefined, { dashed: true }),
    ...(more[0] ? [arrow(O, plus(a, b), undefined, { step: 1 }), text(times(0.72, plus(a, b)), more[0], { side: "nw", step: 1 })] : []),
    ...(more[1] ? [arrow(b, a, undefined, { step: 2 }), text(plus(b, times(0.66, minus(a, b))), more[1], { side: "ne", step: 2 })] : []),
  ]);
/** A flat triangle with named corners; extras drawn on it. */
const tri = (P: [Pt, Pt, Pt], names: [string, string, string], extra: Parameters<typeof flat>[1] = []) => {
  const [A, B, C] = P;
  return flat("A triangle with its corners named", [
    seg(A, B),
    seg(B, C),
    seg(C, A),
    dot(A, names[0], { side: "sw" }),
    dot(B, names[1], { side: "se" }),
    dot(C, names[2], { side: "n" }),
    ...extra,
  ]);
};
/** A triangle placed from its three side lengths: A at the left, B on the right, C above. */
const sides = (ab: number, ac: number, bc: number): [Pt, Pt, Pt] => {
  const x = (ab * ab + ac * ac - bc * bc) / (2 * ab);
  return [O, [ab, 0], [x, Math.sqrt(ac * ac - x * x)]];
};
/** Points on one line, to scale. */
const onLine = (marks: [number, string][]) =>
  flat("Points on one straight line, to scale", [
    seg([marks[0][0], 0], [marks[marks.length - 1][0], 0]),
    ...marks.map(([x, name], i) => dot([x, 0], name, { side: "n", step: i })),
  ]);
/** The shadow of a on the line of b. */
const shadow = (a: Pt, b: Pt, says: [string, string, string]) => {
  const k = (a[0] * b[0] + a[1] * b[1]) / (b[0] ** 2 + b[1] ** 2);
  const foot = times(k, b);
  return flat("An arrow and its shadow on a line", [
    arrow(O, b, says[1], { side: "s" }),
    arrow(O, a, says[0], { side: "nw" }),
    seg(a, foot, undefined, { dashed: true, step: 1 }),
    rightAt(foot, a, O, { step: 1 }),
    seg(O, foot, says[2], { side: "s", step: 2 }),
  ]);
};
/** Arrows joined tip to tail. */
const chain = (list: [Pt, string, Side?][]) => {
  let at: Pt = O;
  return flat("Arrows joined tip to tail", list.map(([v, says, side], i) => {
    const start = at;
    at = plus(at, v);
    return arrow(start, at, says, { side, step: i });
  }));
};
/** Two arrows on a floor and a third standing at a right angle to both. */
const upright = (a: Pt, b: Pt, says: [string, string, string], tall = 3) =>
  space("Two arrows on a floor and a third standing straight up from both", [
    face([O3, a, plus(a, b), b], undefined, { step: 0 }),
    arrow(O3, a, says[0], { side: "nw" }),
    arrow(O3, b, says[1], { side: "n" }),
    arrow(O3, [0, 0, tall], says[2], { step: 1, side: "w" }),
    rightAt(O3, [0, 0, 1], a, { step: 2 }),
    rightAt(O3, [0, 0, 1], b, { step: 2 }),
  ]);
/** A slanted box built on three arrows; `height` drops the height onto the floor of the first two. */
const solid = (a: Pt, b: Pt, c: Pt, says: [string, string, string], height?: string) => {
  const ab = plus(a, b);
  const edges: [Pt, Pt][] = [[a, ab], [b, ab], [c, plus(a, c)], [c, plus(b, c)], [a, plus(a, c)], [b, plus(b, c)], [ab, plus(ab, c)], [plus(a, c), plus(ab, c)], [plus(b, c), plus(ab, c)]];
  const top = plus(c, times(0.5, ab));
  return space("A slanted box built on three arrows", [
    face([O3, a, ab, b], undefined, { step: 1 }),
    ...edges.map(([p, s]) => seg(p, s, undefined, { dashed: true })),
    arrow(O3, a),
    text(times(0.5, a), says[0], { side: "e" }),
    arrow(O3, b),
    text(times(0.75, b), says[1], { side: "n" }),
    arrow(O3, c, says[2], { side: "w" }),
    ...(height ? [seg(top, [top[0], top[1], 0], undefined, { step: 2 }), text([top[0], top[1], 0.75 * top[2]], height, { side: "e", step: 2 })] : []),
  ]);
};
/** A tetrahedron on four points. */
const pyramid = (P: Pt[], names: string[], at: Side[] = ["nw", "se", "e", "n"]) => {
  const pairs = [[0, 1], [0, 2], [0, 3], [1, 2], [2, 3], [3, 1]];
  return space("A solid with four corners", [
    face([P[0], P[1], P[2]], undefined, { step: 1 }),
    ...pairs.map(([i, j]) => seg(P[i], P[j])),
    ...P.map((p, i) => dot(p, names[i], { side: at[i] })),
  ]);
};
/** Three arrows lying in one flat sheet. */
const sheet = (a: Pt, b: Pt, c: Pt, says: [string, string, string]) =>
  space("Three arrows lying on one flat floor", [
    face([times(-0.2, plus(a, b)), a, plus(a, b), b], undefined, {}),
    arrow(O3, a, says[0], { side: "w" }),
    arrow(O3, b, says[1], { side: "s" }),
    arrow(O3, c, says[2], { side: "e", step: 1 }),
  ]);

/** MHT-CET Vectors, from /notes and the past papers. */
export const CET_MATHS_VECTORS = chapter(
  { exam: "MHT-CET", subject: "Maths", chapter: "Vectors", slug: "cet-maths-vectors" },
  [
    {
      title: "Length, direction and dividing a side",
      goal: "Find unit vectors and direction angles, and place points on the sides of a triangle.",
      recall: [
        ask("Make it 1 long", r`Find the unit vector along $2\hat i + 2\hat j + \hat k$.`, r`$\frac13(2\hat i + 2\hat j + \hat k)$.`, undefined, from0([[[2, 2, 1], "v"]], 3)),
        ask("In the ratio", r`A and B are $\vec a$ and $\vec b$. P divides AB in $2 : 3$. Find P.`, r`$\frac{2\vec b + 3\vec a}{5}$.`, undefined, after(onLine([[0, "A"], [2, "P"], [5, "B"]]))),
      ],
      basic: [
        q("4250302d-0e91-459b-addb-a7e8a1b4b194", from0([[[2, -1, 1], "a"], [[1, 1, -2], "b"], [[4, -2, 1], "c"]]), { faster: "x part: 6 + 1 − 8 = −1. y part: −3 + 1 + 4 = 2. Only one option has these signs." }),
        idea("Length, unit vector, angles", r`\hat v = \frac{\vec v}{|\vec v|}, \qquad \cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1`, ["Length: square, add, take the root.", r`$\cos\alpha = \frac{v_1}{|\vec v|}$, and so on for y and z.`, r`Parallel vectors: $\vec b = \lambda\vec a$.`], space("An arrow and its three parts", [seg(O3, [3, 0, 0], "v₁", { side: "nw", step: 1 }), seg([3, 0, 0], [3, 4, 0], "v₂", { side: "s", step: 2 }), seg([3, 4, 0], [3, 4, 4], "v₃", { side: "e", step: 3 }), arrow(O3, [3, 4, 4], "v", { side: "nw" })], { axes: 5 })),
        q("3f98b44c-6af8-47ea-a3f8-4a29d00c8a1e", after(flat("The two arrows that make 60 degrees and 120 degrees with the z axis", [arrow(O, [0, 3], "z", { side: "w" }), arrow(O, polar(3, 30), "60°", { side: "se" }), arrow(O, polar(3, -30), "120°", { side: "sw", step: 1 })])), { trap: "cos θ can be +½ or −½, so keep both angles." }),
        q("4db61dcc-cb36-4dec-84b8-f7d07668b632", after(space("OP and its three parts", [seg(O3, [8.5, 0, 0], undefined, { dashed: true }), seg([8.5, 0, 0], [8.5, 6, 0], undefined, { dashed: true, step: 1 }), seg([8.5, 6, 0], [8.5, 6, 6], undefined, { dashed: true, step: 2 }), arrow(O3, [8.5, 6, 6], "12", { step: 3, side: "w" })], { axes: 10 })), { trap: "z² = 36 gives z = +6 or −6. A single sign is only half the answer." }),
      ],
      build: [
        idea("Bisector and incentre", r`BD : DC = AB : AC, \qquad I = \frac{a\vec A + b\vec B + c\vec C}{a+b+c}`, [r`D on BC: $\frac{AC\,\vec B + AB\,\vec C}{AB + AC}$.`, "a, b, c are the sides opposite A, B, C.", "Take the side lengths first.", "Dot product: multiply matching parts, then add."], tri(sides(6, 4, 5), ["A", "B", "C"], [seg(O, plus(times(0.4, [6, 0]), times(0.6, sides(6, 4, 5)[2])), undefined, { dashed: true, step: 1 }), dot(plus(times(0.4, [6, 0]), times(0.6, sides(6, 4, 5)[2])), "D", { side: "ne", step: 1 })])),
        q("664dd797-b71a-48a8-a34a-f771d42680ec", after(tri(sides(3, 2, Math.sqrt(5)), ["A", "B", "C"], [seg(O, plus(times(0.4, sides(3, 2, Math.sqrt(5))[1]), times(0.6, sides(3, 2, Math.sqrt(5))[2])), undefined, { step: 1 }), dot(plus(times(0.4, sides(3, 2, Math.sqrt(5))[1]), times(0.6, sides(3, 2, Math.sqrt(5))[2])), "D", { side: "ne", step: 1 })])), { faster: "Work from A: AD = (2 AB + 3 AC)/5. No position of D is needed." }),
        q("668dd6e0-46bf-4d43-b219-45dca0b47d45", tri(sides(4.24, 6, Math.sqrt(18)), ["A", "B", "C"], [seg(O, plus(times(0.586, sides(4.24, 6, Math.sqrt(18))[1]), times(0.414, sides(4.24, 6, Math.sqrt(18))[2])), undefined, { step: 1 }), dot(plus(times(0.586, sides(4.24, 6, Math.sqrt(18))[1]), times(0.414, sides(4.24, 6, Math.sqrt(18))[2])), "D", { side: "ne", step: 1 })]), { trap: "BD : DC is AB : AC = 1 : √2. Turned round, you get the wrong weights." }),
        q("0a947e7d-1d80-4cbf-8041-541ac761c335", tri(sides(2, 3, 3), ["B", "C", "A"], [dot(times(1 / 8, plus(times(3, sides(2, 3, 3)[1]), times(2, sides(2, 3, 3)[2]))), "I", { side: "n", step: 1 })]), { faster: "No vertex has a negative y or z, and no vertex has x above 0. Only one option fits." }),
      ],
      exam: [
        idea("Two lines crossing inside", undefined, ["Put a weight on each corner.", "A side point balances its two ends.", "On a cut line: lengths go opposite to weights."], tri([O, [7, 0], [2.5, 4.5]], ["B", "C", "A"], [seg([2.5, 4.5], [3, 0], undefined, { step: 1 }), dot([3, 0], "P", { side: "s", step: 1 }), seg(O, [4.75, 2.25], undefined, { step: 2 }), dot([4.75, 2.25], "Q", { side: "ne", step: 2 })])),
        q("7a4250d6-c51e-4989-a0f3-aa13029619df", tri([O, [7, 0], [2, 5]], ["B", "C", "A"], [seg([2, 5], [3, 0], undefined, { step: 1 }), dot([3, 0], "P", { side: "s", step: 1 }), seg(O, plus([7, 0], times(5 / 8, [-5, 5])), undefined, { step: 2 }), dot(plus([7, 0], times(5 / 8, [-5, 5])), "Q", { side: "ne", step: 2 })]), { faster: "Weights B 4, C 3, A 5. P holds 7, so AG : GP = 7 : 5." }),
        challenge("5cc53bd3-86c0-46db-aff1-f5e182a212eb", tri([[0, 0], [1, 3], [-1, 2]], ["O", "B", "A"], [seg(O, plus([-1, 2], times(Math.SQRT2 - 1, [2, 1])), undefined, { step: 1 }), dot(plus([-1, 2], times(Math.SQRT2 - 1, [2, 1])), "D", { side: "n", step: 1 })]), { faster: "OA · AB = 0. So OD · AB = AD · AB = 5/(1 + √2)." }),
      ],
      close: [
        wrong("Which side gets which", r`$BD : DC = AC : AB$`, r`$BD : DC = AB : AC$. The part next to B goes with side AB.`, tri(sides(6, 3, 5), ["A", "B", "C"], [seg(O, plus(times(1 / 3, sides(6, 3, 5)[1]), times(2 / 3, sides(6, 3, 5)[2])), undefined, { step: 1 }), dot(plus(times(1 / 3, sides(6, 3, 5)[1]), times(2 / 3, sides(6, 3, 5)[2])), "D", { side: "ne", step: 1 })])),
        recap("Unit vector: divide by the length.", "The three cos² add to 1.", "Bisector: BD : DC = AB : AC.", "Incentre: weigh each corner by the opposite side."),
        ...homework("345a0bf5-eeab-4e2e-8151-1178c44fb282", "9fa4714c-0082-43d1-be05-2b2cb0965996", "b999dad4-5c8c-4a71-b244-895ef60ac9e1", "2c6ad222-4672-46bf-9ae3-6ced8f7c5eb8", "d555d053-24ee-41f6-b062-e084af8daef7", "40e63cb7-fd9e-490e-8bc2-b18aeceb2f5f"),
      ],
    },
    {
      title: "Dot product, angles and right angles",
      goal: "Use the dot product for right angles, unknowns, angles and projections.",
      recall: [
        ask("Multiply and add", r`Find $(\hat i + 2\hat j + 3\hat k)\cdot(3\hat i + \hat k)$.`, "3 + 0 + 3 = 6.", undefined, from0([[[1, 2, 3], "a", "e"], [[3, 0, 1], "b", "nw"]], 4)),
        ask("Right angle", r`Is $2\hat i + \hat j$ at $90^\circ$ to $-\hat i + 2\hat j$?`, "Yes. The dot product is −2 + 2 = 0.", undefined, after(flat("Two arrows at a right angle", [arrow(O, [4, 2], "(2, 1)"), arrow(O, [-2, 4], "(−1, 2)"), rightAt(O, [4, 2], [-2, 4], { step: 1 })]))),
      ],
      basic: [
        q("1233d4ce-8a2f-487b-87a8-20835523c327", after(flat("A vector a + λb standing at a right angle to c", [arrow(O, [3, 1], "c"), arrow(O, times(3, [-1, 3]), "a + λb", { side: "w" }), rightAt(O, [3, 1], [-1, 3], { step: 1 })])), { trap: "b · c is −1. Lose its sign and you get −8." }),
        idea("Dot product", r`\vec a\cdot\vec b = a_1b_1 + a_2b_2 + a_3b_3 = |\vec a||\vec b|\cos\theta`, [r`Zero means $90^\circ$. Negative means more than $90^\circ$.`, r`$\cos\theta = \frac{\vec a\cdot\vec b}{|\vec a||\vec b|}$.`, "Unknown in a right angle: set the dot to 0."], between(60, ["a", "b", "θ"])),
        q("237e396c-9f4f-498a-8972-7a40999c4573", from0([[[1, -1, 2], "a"], [[2, 4, 1], "b"]]), { faster: "a · c = 0 alone picks the pair: λ − 1 + 2μ = 0 fits only (−3, 2)." }),
        q("1836837c-69fc-4bf0-ae91-5e10a3e83693", after(tri(sides(6, 3, Math.sqrt(13)), ["A", "B", "C"])), { faster: "CA · CB = −7. An obtuse angle is always the largest one." }),
      ],
      build: [
        idea("Open the brackets", r`(p\vec a + q\vec b)\cdot(r\vec a + s\vec b) = 0`, [r`$\vec a\cdot\vec a = |\vec a|^2$. For unit vectors it is 1.`, r`Both middle terms are $\vec a\cdot\vec b$.`, "Solve for the dot product, then the angle."], flat("Two arrows at a right angle", [arrow(O, [4, 0], "first"), arrow(O, [0, 3], "second"), rightAt(O, [4, 0], [0, 3], { step: 1 })])),
        q("54cdbae7-7420-466f-aad0-de027c8cb84a", after(between(60, ["a", "b", "60°"], 3, 3)), { faster: "Unit vectors: squares give 5 − 8, cross terms (10 − 4) cos θ. So −3 + 6 cos θ = 0." }),
        q("f2af939f-2275-435d-a2d8-989d2f9e9ce0", after(flat("a + 3b and 7a − 5b at a right angle when a and b are at 60 degrees", [arrow(O, [2.5, 2.6], "a + 3b", { side: "w" }), arrow(O, [4.5, -4.33], "7a − 5b", { side: "w" }), rightAt(O, [2.5, 2.6], [4.5, -4.33], { step: 1 })])), { faster: "Try 60° with equal lengths 1: both dot products come to 0." }),
        q("51fbd74c-5243-46ee-8fd8-aa64b66a25aa", flat("Two arrows with an obtuse angle", [arrow(O, [4, 0], "a"), arrow(O, polar(3, 130), "b"), arc(O, [1, 0], polar(1, 130), "obtuse", { step: 1 })]), { faster: "At x = 1 the dot is 7, so drop every option holding 1. Then x = ¼ gives a negative value." }),
      ],
      exam: [
        idea("Projection", r`\text{vector projection of } \vec a \text{ on } \vec b = \left(\frac{\vec a\cdot\vec b}{|\vec b|^2}\right)\vec b`, [r`Scalar projection: $\frac{\vec a\cdot\vec b}{|\vec b|}$.`, "Divide by the vector you project ON.", "A minus sign means it points backwards."], shadow([3, 3], [6, 1], ["a", "b", "shadow"])),
        q("78c29c1c-22b7-4e92-b5d4-73c7dfb029dc", after(shadow([-0.17, 2.94], [5, 0], ["AB", "CD", "projection"])), { faster: "The answer lies along CD = (3, −6, 2). Only one option is parallel to it." }),
        q("b9296f55-86df-4560-9eaa-853cf004e7b6", after(flat("AB, AD and the turned side AD′", [arrow(O, [5, 0], "AB", { side: "s" }), arrow(O, polar(3, 27.3), "AD", { side: "se" }), arrow(O, [0, 3], "AD′", { side: "w" }), arc(O, polar(1, 27.3), [0, 1], "α", { step: 1 }), rightAt(O, [1, 0], [0, 1], { step: 1 })])), { trap: "8/9 is the cosine between AB and AD, not of the turn α." }),
        challenge("e9d96a03-854c-4f28-95c7-2378e1eecf68", after(flat("3a + 5b and 5a + 3b", [arrow(O, polar(4, 20), "3a + 5b"), arrow(O, polar(4, 67), "5a + 3b"), arc(O, polar(1, 20), polar(1, 67), "θ", { step: 1 })])), { faster: "a and b are equally long, so both new vectors have one length. Square it once." }),
      ],
      close: [
        wrong("Obtuse means below zero", r`Obtuse angle, so $\vec a\cdot\vec b \le 0$`, r`Only $\vec a\cdot\vec b < 0$. At 0 the angle is $90^\circ$.`, between(125, ["a", "b", "θ"])),
        recap("Dot 0 means 90°.", "Open all four products in a bracket.", "Obtuse: dot below 0.", "Projection: divide by the one you project on."),
        ...homework("311da47d-68d9-4b32-a5b9-7faefd5125f7", "79cb57fe-d45f-47cc-be01-4dc07bbbf1d6", "5990420c-9a06-426d-aba1-343a19052dd9", "2c3f4b19-6d39-4a80-a0ff-fd9fcf10373c", "06d48216-dee2-4003-a59e-534509c93105", "056a635e-c55e-47b6-a000-71b281cbe212"),
      ],
    },
    {
      title: "Lengths of sums",
      goal: "Square a sum to find a length or an angle, for two vectors and for three.",
      recall: [
        ask("Square a sum", r`Open $|\vec a + \vec b|^2$.`, r`$|\vec a|^2 + |\vec b|^2 + 2\vec a\cdot\vec b$.`, undefined, chain([[[4, 1], "a"], [[1, 3], "b"]])),
        ask("At right angles", r`$|\vec a| = 3$, $|\vec b| = 4$, $\vec a\perp\vec b$. Find $|\vec a + \vec b|$.`, "5.", undefined, after(chain([[[3, 0], "3", "s"], [[0, 4], "4", "e"]]))),
      ],
      basic: [
        q("9c74ed7d-7332-47e4-9a12-53387aa98560", after(flat("Two unit vectors and their sum of length 1", [arrow(O, [3, 0], "a", { side: "s" }), arrow([3, 0], polar(3, 60), "b", { side: "e" }), arrow(O, polar(3, 60), "a + b", { side: "w" })])), { trap: "π/3 makes a − b the unit vector, not a + b." }),
        idea("Two unit vectors", r`|\vec a + \vec b| = 2\cos\tfrac\theta2, \qquad |\vec a - \vec b| = 2\sin\tfrac\theta2`, ["Both come from squaring the sum.", r`$|\vec a+\vec b| = |\vec a-\vec b|$ means $90^\circ$.`, "Dividing the two gives cot of half the angle."], slant([4, 0], polar(4, 60), ["a", "b"], ["a + b", "a − b"])),
        q("8909b3d3-db1f-49e0-ae14-c3632dea2b35", slant([4, 0], polar(4, 80), ["a", "b"], ["a + b", "a − b"]), { faster: "Try θ = 60°: the ratio is √3. Only cot 30° is √3." }),
        q("ad0f4736-9673-4f41-abe6-d4190dc5459a", after(chain([[[24, 0], "a", "s"], [[0, 7], "b", "e"], [[-24, -7], "c", "nw"]])), { trap: "31 is 24 + 7. Lengths do not simply add." }),
      ],
      build: [
        idea("Three vectors", r`|\vec a+\vec b+\vec c|^2 = \sum|\vec a|^2 + 2(\vec a\cdot\vec b + \vec b\cdot\vec c + \vec c\cdot\vec a)`, [r`Each one $\perp$ the sum of the other two: the dots add to 0.`, r`$\vec a + \vec b + \vec c = \vec 0$: move one across and square.`, "Three equal lengths with sum 0 stand at 120°."], chain([[[4, 0], "a", "s"], [polar(3, 110), "b", "e"], [polar(3, 200), "c", "n"]])),
        q("1c5abb4e-32c7-4e00-ad96-8aafd41e1497", from0([[[1, 0, 0], "a"], [[0, 2, 0], "b"], [[0, 0, 3], "c"]]), { trap: "14 is the square of the length. Take the root." }),
        q("a52b3047-cead-4dd6-a22b-6df44e337dc2", from0([[[8, 0, 0], "8"], [[0, 1, 0], "1"], [[0, 0, 4], "4"]]), { trap: "13 is 8 + 1 + 4. The squares add, not the lengths." }),
        q("7cc22333-24f1-4c13-92dd-5e1a77b857dc", after(chain([[[3, 0], "a", "s"], [polar(3, 120), "b", "e"], [polar(3, 240), "c", "w"]])), { faster: "Equal lengths, sum zero: the angle is 120°. tan² = 3." }),
      ],
      exam: [
        q("9f9aa8c3-ddc2-467c-9e54-3041a7598a1b", flat("u, and v and w with the same shadow on u", [arrow(O, [1, 0], "u", { side: "s" }), arrow(O, [1.664, 1.109], "v", { side: "nw" }), arrow(O, [1.664, -2.496], "w", { side: "sw" }), seg([1.664, 1.109], [1.664, -2.496], undefined, { dashed: true, step: 1 }), rightAt(O, [1.664, 1.109], [1.664, -2.496], { step: 2 })], { tall: 330 }), { faster: "u·v = u·w and v·w = 0, so only 1 + 4 + 9 is left. Take its root." }),
        q("503def98-bb72-42cf-aec2-82d638906098", chain([[[7, 0], "7", "s"], [minus(sides(7, 3, 5)[2], [7, 0]), "5", "ne"], [times(-1, sides(7, 3, 5)[2]), "3", "nw"]]), { faster: "The π is a disguise: −π/4 = −11/14. So find cos(a ∧ c) first." }),
        challenge("0beceea4-6030-41d8-a395-429dd4223b21", after(flat("Three equal arrows from one point at 120 degrees to each other", [arrow(O, [3, 0], "a", { side: "s" }), arrow(O, polar(3, 120), "b", { side: "w" }), arrow(O, polar(3, 240), "c", { side: "w" }), arc(O, [1, 0], polar(1, 120), "120°", { step: 1 })])), { trap: "−½ is the cosine of one angle. The question adds three of them." }),
      ],
      close: [
        wrong("Adding lengths", r`$|\vec a + \vec b| = |\vec a| + |\vec b|$`, "True only when both point the same way. Square first.", chain([[[4, 0], "a", "s"], [[1, 3], "b", "e"]])),
        recap("Square the sum to get the dots.", "Unit vectors: 2 cos and 2 sin of half θ.", "Perpendicular to the other two: dots add to 0.", "Sum zero: draw the triangle."),
        ...homework("5b35bb5b-4cda-44c3-8983-16142b496c26", "2b52da3a-fc39-47c5-8703-a16283fd15f5", "0d8ac43b-26fa-455e-af45-551652acea42", "0b5a2417-c726-42d3-8cc9-203422560d49", "b35ed03f-465a-4f06-a2af-686c4f11188b", "6cdcfc8b-f432-46d9-991f-f04680af7499"),
      ],
    },
    {
      title: "Cross product and area",
      goal: "Use a × b for a perpendicular vector and for the area of triangles and parallelograms.",
      recall: [
        ask("Unit arrows", r`What are $\hat i\times\hat j$ and $\hat j\times\hat i$?`, r`$\hat k$ and $-\hat k$.`, undefined, after(upright([3, 0, 0], [0, 3, 0], ["i", "j", "k"]))),
        ask("Same line", r`What is $\vec a\times 3\vec a$?`, "The zero vector.", undefined, flat("Two arrows along one line", [arrow(O, [2, 1], "a", { side: "nw" }), arrow(O, [6, 3], "3a", { side: "se" })])),
      ],
      basic: [
        q("1e73f2fc-15ec-44f4-a56b-8c07127bb90b", between(132, ["5", "3", "θ"], 5, 3), { trap: "The angle is obtuse, so the dot product is −10, not 10." }),
        idea("Cross product", r`\vec a\times\vec b = \begin{vmatrix}\hat i & \hat j & \hat k\\ a_1 & a_2 & a_3\\ b_1 & b_2 & b_3\end{vmatrix}`, [r`At $90^\circ$ to both. Unit vector: divide by $|\vec a\times\vec b|$.`, r`$|\vec a\times\vec b| = |\vec a||\vec b|\sin\theta$.`, r`$|\vec a\times\vec b|^2 + (\vec a\cdot\vec b)^2 = |\vec a|^2|\vec b|^2$.`], upright([3, 0, 0], [1, 3, 0], ["a", "b", "a × b"])),
        q("b4f27ade-5352-452a-bb8b-ec18c9d57641", upright([3, 0, 0], [1.5, 3, 0], ["u", "v", "?"]), { faster: "Dot each option with i − 2j + k. Only one gives 0." }),
        q("a39b2092-fa3d-447a-93fd-3c777d94da87", upright([3, 0, 0], [1.2, 3, 0], ["AB", "AC", "?"]), { faster: "Dot each option with AB = (1, 1, −3). It must give 0." }),
      ],
      build: [
        idea("Areas", r`\triangle = \tfrac12|\overrightarrow{AB}\times\overrightarrow{AC}|, \qquad \text{parallelogram} = |\vec a\times\vec b| = \tfrac12|\vec d_1\times\vec d_2|`, ["Sides: no half for a parallelogram.", "Diagonals: half.", "Triangle: half."], slant([4, 0], [1.5, 3], ["a", "b"], ["d₁", "d₂"])),
        q("31a4fe43-d9aa-437a-8381-dd59f2386239", space("A triangle in space", [face([[1, 2, 0], [1, 0, 2], [0, 3, 1]]), dot([1, 2, 0], "A", { side: "s" }), dot([1, 0, 2], "B", { side: "n" }), dot([0, 3, 1], "C", { side: "e" })]), { faster: "Put the options in. x = 3 makes the area √6." }),
        q("614a2c88-06d7-48b0-b5cd-da56f378ee57", slant([4, 0], [1.5, 3], ["side", "other"], ["diagonal"]), { faster: "Other side = d − a, so a × other = a × d. Cross the two given vectors." }),
        q("3c495406-0f28-4cf4-928f-6b3b4519786b", slant([4, 0], [1.5, 3], ["a", "b"], ["d₁", "d₂"]), { faster: "Only one option holds −4. Put α = −4: d₁ × d₂ = (−2, 8, 5), length √93." }),
      ],
      exam: [
        idea("Cross two combinations", r`(p\vec a + q\vec b)\times(r\vec a + s\vec b) = (ps - qr)\,\vec a\times\vec b`, [r`$\vec a\times\vec a = \vec 0$ and $\vec b\times\vec a = -\vec a\times\vec b$.`, "New area = |ps − qr| × old area."], slant([3, 0], [1, 2.5], ["a", "b"])),
        q("0aeab4ef-cf0b-4472-a6b5-330136c5b71d", after(slant([4, 0], [2, 3], ["3a + 2b", "a + 3b"])), { faster: "ps − qr = 9 − 2 = 7. So 7 × 16." }),
        q("a558c141-5348-4639-800b-9f5f259987f5", between(45, ["a", "b", "45°"], 3, 3), { trap: "3√2 is |d₁ × d₂|. With diagonals you still need the half." }),
        challenge("6caa2107-fa98-4165-ac40-0ae618f2da56", flat("The quadrilateral ABCD with its diagonals", [face([O, [2, 0], [6, 4], [0, 2]]), arrow(O, [2, 0], "a", { side: "s" }), arrow(O, [0, 2], "b", { side: "w" }), seg([2, 0], [6, 4]), seg([6, 4], [0, 2]), seg(O, [6, 4], undefined, { dashed: true, step: 1 }), seg([2, 0], [0, 2], undefined, { dashed: true, step: 1 }), dot(O, "A", { side: "sw" }), dot([2, 0], "B", { side: "se" }), dot([0, 2], "D", { side: "nw" }), dot([6, 4], "C", { side: "ne" })])),
      ],
      close: [
        wrong("The half", r`Area from diagonals $= |\vec d_1\times\vec d_2|$`, r`$\frac12|\vec d_1\times\vec d_2|$. A parallelogram from its sides needs no half.`, slant([4, 0], [1.5, 3], ["a", "b"], ["d₁", "d₂"])),
        recap("a × b stands on both.", "Sides: |a × b|. Diagonals or triangle: half.", "Combinations: ps − qr.", "Dot² + cross² = product of squares."),
        ...homework("d871fc11-57fe-4e25-93e3-4b9d89dbc94b", "9ef959ff-9268-47fa-a8de-0869090c2367", "5683325a-1a99-4b53-bcfe-6322933f286e", "d851fbc2-6f3b-4053-9ec5-8c496ee88324", "a521f9b4-2f66-49be-95cb-44b15053a1ef", "3f803361-ac70-4c88-90ab-7d4c33846143"),
      ],
    },
    {
      title: "Solving vector equations",
      goal: "Find an unknown vector from a cross condition and a dot condition.",
      recall: [
        ask("Zero cross", r`$\vec a\times\vec b = \vec 0$, both non zero. What follows?`, r`They are parallel: $\vec b = \lambda\vec a$.`, undefined, flat("Two parallel arrows", [arrow(O, [3, 1], "a", { side: "nw" }), arrow([1, -1], [7, 1], "b", { side: "se" })])),
        ask("Self dot", r`What is $\vec a\cdot(\vec a\times\vec b)$?`, "0. The cross stands at 90° to a.", undefined, upright([3, 0, 0], [1, 3, 0], ["a", "b", "a × b"])),
      ],
      basic: [
        q("27d52e5d-6d1b-4ca4-b6f6-887117f6539e", after(flat("R = C + tB on the line through C along B", [arrow(O, [5, 1], "C", { side: "s" }), arrow(O, [1, 1], "B", { side: "w" }), seg([5, 1], [0, -4], undefined, { dashed: true, step: 1 }), arrow(O, [0, -4], "R", { side: "w", step: 2 })], { tall: 300 })), { faster: "R · A = 0 means 2x + z = 0. Only one option passes." }),
        idea("Move to one side", r`\vec r\times\vec b = \vec c\times\vec b \;\Rightarrow\; \vec r = \vec c + t\,\vec b`, [r`$(\vec r - \vec c)\times\vec b = \vec 0$.`, r`Never cancel $\vec b$.`, "The dot condition fixes t."], flat("Every r = c + tb lies on one line", [arrow(O, [1, 3], "c", { side: "w" }), arrow(O, [4, 0.5], "b", { side: "s" }), seg([1, 3], [7, 3.75], undefined, { dashed: true, step: 1 }), arrow(O, [5, 3.5], "r", { side: "se", step: 2 })])),
        q("47f2608a-3a29-4dea-a88d-b08a8cfabc68", from0([[[1, 1, 1], "a"], [[1, -3, 2], "b"]]), { trap: "√14 is |b|. The part ta must be added first." }),
        q("057734c0-0184-4879-80ef-88f55bcaa3f4", after(flat("Two lines, one through b along a and one through a along b", [arrow(O, [3, 0], "a", { side: "s" }), arrow(O, [1, 2], "b", { side: "w" }), seg([1, 2], [4, 2], undefined, { dashed: true, step: 1 }), seg([3, 0], [4, 2], undefined, { dashed: true, step: 1 }), dot([4, 2], "a + b", { side: "ne", step: 2 })])), { faster: "The two lines meet at a + b." }),
      ],
      build: [
        idea("Cross and dot together", r`\vec a\times\vec r = \vec b,\;\; \vec a\cdot\vec r = k`, ["Take r = (x, y, z) and compare parts.", "One cross equation alone leaves one unknown free.", r`Quick check: $\vec b\cdot\vec a$ must be 0.`], upright([3, 0, 0], [1.5, 3, 0], ["a", "r", "a × r"])),
        q("cc6f3d2d-d8c0-422c-b318-675ae060a093", from0([[[1, 1, 1], "a"], [[0, 1, -1], "a × b"]]), { faster: "Test the options: only i gives both a · b = 1 and a × b = j − k." }),
        q("15a35a9a-71a6-4e49-a3f6-ec8aa403993f", from0([[[1, 1, 1], "a"], [[0, 1, -1], "b"]]), { faster: "Only the first option has a · r = 3." }),
        q("88b2045a-6bac-4b15-b855-2925bab1d511", upright([3, 0, 0], [2.5, 2.5, 0], ["a", "b", "c"], 2.2), { faster: "|a|²|b|² = |c|² + (a · b)², so 2|b|² = 2 + 9." }),
      ],
      exam: [
        q("220ef9c8-86a8-4d95-ada4-c25bbef990f6", flat("d = c + tb, turned until it is at a right angle to a", [arrow(O, [0, 3], "a", { side: "w" }), arrow(O, [2, 2.5], "c"), arrow(O, [2, 1], "b", { side: "se" }), seg([2, 2.5], [-3, 0], undefined, { dashed: true, step: 1 }), arrow(O, [-3, 0], "d", { side: "s", step: 2 })]), { faster: "Dot the option with a: it must come to 0." }),
        q("470ca149-3085-4b3b-adaa-f5a034996645", from0([[[2, 3, -1], "a"], [[1, 2, -2], "c"]]), { faster: "Projection gives α = 2. The k part of b × c is 6 + β = 7.", trap: "α + β = 3 is also an option. The question asks 2α + β." }),
        challenge("18eff9b3-f13e-4260-aaed-b1dc05b57061", upright([3, 0, 0], [1.5, 3, 0], ["r", "v", "r × v"]), { faster: "The cross is at 90° to v, so x = 1. Then use r · (i − k) = 0." }),
      ],
      close: [
        wrong("Cancelling a cross", r`$\vec a\times\vec b = \vec a\times\vec c$, so $\vec b = \vec c$`, r`$\vec a\times(\vec b - \vec c) = \vec 0$, so $\vec b = \vec c + t\vec a$.`, flat("b and c differ by a multiple of a", [arrow(O, [3, 0], "a", { side: "s" }), arrow(O, [1, 3], "c", { side: "w" }), arrow([1, 3], [5, 3], "ta"), arrow(O, [5, 3], "b", { side: "se", step: 1 })])),
        recap("r × b = c × b gives r = c + tb.", "The dot condition fixes t.", "Test the options in the dot condition first.", "A cross is at 90° to both."),
        ...homework("50b85207-0061-4241-945e-13931efeacd7", "b2bc0146-1251-41bf-9b0f-f09efce33e8b", "57ce5fae-7763-4cb5-bf55-2ee5edaf8948", "8171b40a-4ed1-426f-907b-302db8fb23df", "7535fb45-b0ca-46d6-a722-c8c89981f98f", "f579f935-6107-4f40-b552-b015cc4542f6"),
      ],
    },
    {
      title: "Vector triple product",
      goal: "Open a × (b × c) and use it to find angles and lengths.",
      recall: [
        ask("Itself", r`What is $\vec b\times\vec b$?`, "The zero vector.", undefined, flat("Two arrows on top of each other", [arrow(O, [5, 2], "b and b", { side: "nw" }), arrow(O, [5, 2])])),
        ask("Which plane?", r`Is $\hat i\times(\hat i\times\hat j)$ in the plane of $\hat i, \hat j$?`, r`Yes. It is $-\hat j$.`, undefined, after(upright([3, 0, 0], [0, 3, 0], ["i", "j", "i × j"]))),
      ],
      basic: [
        q("6f2bda6f-11d9-4ff8-8f01-4bbf4f409ad9", after(from0([[[3, 0, 0], "a"], [[0, 3, 0], "b"], [[1, 0, 3], "c"]])), { faster: "Right side has no c, so a · b = 0." }),
        idea("BAC minus CAB", r`\vec a\times(\vec b\times\vec c) = (\vec a\cdot\vec c)\,\vec b - (\vec a\cdot\vec b)\,\vec c`, [r`The answer lies in the plane of $\vec b, \vec c$.`, "Compare the parts along b and along c.", "Moving the bracket can change the answer."], upright([3, 0, 0], [1, 3, 0], ["b", "c", "b × c"])),
        q("098bb057-a6fa-483d-9bdd-8b803f77f08a", after(between(150, ["b", "a", "150°"], 3, 3)), { trap: "The number with c is −(a · b). So a · b is −√3/2." }),
        q("09584835-5b9a-4bad-8eaa-597682d8cbf1", after(between(82, ["r", "p", "82°"], 3, 3)), { trap: "1/7 is the cosine, so tan⁻¹(1/7) is wrong. Change to sine." }),
      ],
      build: [
        idea("Nested with a", r`|\vec a\times(\vec a\times\vec c)| = |\vec a|^2|\vec c|\sin\theta`, [r`$\vec a$ is at $90^\circ$ to $\vec a\times\vec c$.`, "So the two lengths just multiply."], upright([3, 0, 0], [1, 3, 0], ["a", "c", "a × c"])),
        q("ac96dfef-db6e-4f5e-913c-83cc6bc55579", after(between(30, ["c", "a", "30°"], 4, 2)), { faster: "Lengths: 1 × 2 sin θ = 1." }),
        q("58aea16c-b720-4675-8266-51f962a198ba", after(between(30, ["c", "a", "30°"], 4, 3.5)), { trap: "2/√3 is sec θ. The question asks for sec² θ." }),
        q("c2dc9f3d-fca2-435c-bb78-ca05df4183f1", from0([[[3, 0, 1], "a"], [[2, 3, -6], "b"]]), { trap: "a · b = 0 leaves −|2a − b|². The minus sign is the whole trap." }),
      ],
      exam: [
        idea("With an angle given", r`|(\vec a\times\vec b)\times\vec c| = |\vec a\times\vec b|\,|\vec c|\sin\phi`, [r`Treat $\vec a\times\vec b$ as one vector.`, r`Find $|\vec c|$ from $|\vec c - \vec a|$ by squaring.`, r`$\vec a$ in the plane of $\vec b, \vec c$: $\vec a \perp \vec b\times\vec c$.`, r`$[\vec a\,\vec b\,\vec c] = \vec a\cdot(\vec b\times\vec c)$. One swap changes its sign.`], between(60, ["a × b", "c", "φ"])),
        q("603ee081-70cd-4b2c-8db2-880004f53caa", sheet([2, 0, 0], [4, 4, 0], [0, 1.5, 0], ["b", "c", "a"]), { faster: "At 45°, |b × c| = b · c = 8, and a is at 90° to it. No need for |c|." }),
        q("1eb6799b-53e2-4721-b736-666fd6acf1ef", between(120, ["a × b", "c", "120°"], 3, 1), { trap: "3/2 comes from taking sin 120° as ½. It is √3/2." }),
        q("38031478-ce4d-4ee8-b21d-e947ebb33214", between(30, ["a × b", "c", "30°"], 3, 2), { faster: "3 × |c| × ½ = 3 gives |c| = 2. Then square c − a." }),
        challenge("60219941-749c-411e-82a8-080e483ab766", between(60, ["a", "c", "60°"], 3, 3), { trap: "The working gives [b a c] = 10. [a b c] is its negative." }),
      ],
      close: [
        wrong("Moving the bracket", r`$\vec a\times(\vec b\times\vec c) = (\vec a\times\vec b)\times\vec c$`, r`Not equal in general. With $\hat i, \hat i, \hat j$: left is $-\hat j$, right is $\vec 0$.`, upright([3, 0, 0], [0, 3, 0], ["i", "j", "i × j"])),
        recap("BAC minus CAB.", "Compare parts along b and c.", "a × (a × c): lengths multiply.", "Find |c| first, then the sine."),
        ...homework("26383c9c-7d1e-4c3f-b0e5-66793ae28878", "08a6d350-e4ac-443f-a039-38873288b35d", "2ec9f983-a8fb-4780-bdce-cae992b1e2f0", "44d13a15-e70d-4f8f-82d3-f5f810b44a3a", "8bb196bf-7f0d-47ff-9309-7630c49ab526", "9d43470a-a03b-46c9-907b-5d0118b634b9"),
      ],
    },
    {
      title: "Triple product and coplanar vectors",
      goal: "Work with [a b c], test for one plane and build a vector inside a plane.",
      recall: [
        ask("Box of unit arrows", r`Find $\hat i\cdot(\hat j\times\hat k)$.`, "1.", undefined, after(solid([3, 0, 0], [0, 3, 0], [0, 0, 3], ["i", "j", "k"]))),
        ask("Expand it", r`Evaluate $\begin{vmatrix}1&2&0\\0&1&3\\1&0&1\end{vmatrix}$.`, "7. Expand along the top row: 1 × 1 − 2 × (−3)."),
      ],
      basic: [
        q("58845741-7513-41ce-aeda-58e07229fcdd", solid([3, 0, 0], [0, 3, 0], [0, 0, 3], ["a", "b", "c"]), { faster: "Take a = i, b = j, c = k. The value is −1." }),
        idea("Scalar triple product", r`[\vec a\,\vec b\,\vec c] = \vec a\cdot(\vec b\times\vec c) = \begin{vmatrix}a_1&a_2&a_3\\ b_1&b_2&b_3\\ c_1&c_2&c_3\end{vmatrix}`, ["For combinations: determinant of the coefficients × [a b c].", "Swapping two changes the sign.", "Cycling all three does not."], solid([3, 0, 0], [0, 4, 0], [1, 1, 3], ["b", "c", "a"])),
        q("60a709d5-000f-4a23-b558-ca0373f7bb59", solid([3, 1, 0], [0, 3, 1], [1, 0, 3], ["a", "b", "c"]), { trap: "2 × 3 × 1 = 6 is only one diagonal. The other terms add 6 more." }),
        q("11906d1b-4cb0-466e-b1c6-3a76b2530ced", pyramid([O3, [4, 0, 0], [1, 4, 0], [1, 1, 4]], ["O", "A", "B", "C"]), { trap: "[a b c] is 6 × the tetrahedron, not the tetrahedron itself." }),
      ],
      build: [
        idea("Coplanar", r`[\vec a\,\vec b\,\vec c] = 0 \iff \vec a, \vec b, \vec c \text{ in one plane}`, ["Three vectors in one plane make a flat box.", "Write the determinant and set it to 0.", r`If $\vec a, \vec b$ are not parallel: $\vec c = x\vec a + y\vec b$.`, "Linearly dependent means the same."], sheet([4, 0, 0], [1, 4, 0], [3, 2.5, 0], ["a", "b", "c"])),
        q("8016530d-ff38-4c7f-acc4-f680ba97be0c", sheet([4, 0, 0], [1, 4, 0], [3, 3, 0], ["a", "b", "c"]), { faster: "Write c = pa + qb. Take the y part from the x part: p = 1. The z part then gives q = −3, so x = −2." }),
        q("793ea810-3080-4c43-9d23-076b797ace38", sheet([4, 0, 0], [1, 3, 0], [4, 3, 0], ["first", "second", "third"]), { faster: "Try a = 1, b = 4: the determinant gives c² = 4." }),
        q("afe2f1cf-02f4-4c14-bf25-1527ffbc335c", sheet([3, 0, 0], [0, 3, 0], [2, 2, 0], ["a", "b", "c"]), { faster: "No λ² term, so the roots add to 0. All three are real: 7 at λ = 0, −1 at λ = 1." }),
      ],
      exam: [
        idea("A vector inside a plane", r`\vec v = x\,\vec b + y\,\vec c`, ["In the plane of b and c: a mix of b and c.", r`$\perp \vec a$ and coplanar: $(\vec a\cdot\vec c)\vec b - (\vec a\cdot\vec b)\vec c$.`, "Divide by the length if a unit vector is asked."], space("A vector in a floor at a right angle to another arrow", [face([[-2, -0.5, 0], [4, -0.5, 0], [4, 4, 0], [-2, 4, 0]]), arrow(O3, [3, 0, 0], "b", { side: "s" }), arrow(O3, [1, 3, 0], "c", { side: "s" }), arrow(O3, [2, 1, 3], "a", { side: "n" }), arrow(O3, [-1.5, 3, 0], "v", { side: "n", step: 1 }), rightAt(O3, [2, 1, 3], [-1.5, 3, 0], { step: 2 })])),
        q("3a06e2c3-b2f7-4b04-b215-90ecfda81673", sheet([3, 0, 0], [1, 3, 0], [-1.5, 2, 0], ["first", "second", "?"]), { faster: "Dot the options with i + j + k. Only one gives 0." }),
        q("46bc8705-e641-48ae-ac5f-fdbb075d0278", sheet([3, 0, 0], [1, 3, 0], [3, 2, 0], ["a", "b", "v"]), { faster: "a and b have equal i and k parts, so v does too." }),
        q("660f7fdf-ecd5-4bb5-96de-f7ec9be04c9e", sheet([3, 2, 0], [2, 4, 0], [2, -2, 0], ["b", "c", "?"]), { faster: "a · c = 13 and a · b = 7, so the vector is 13b − 7c." }),
        challenge("507c1b7a-1876-479f-8d4f-65f48b35b027", solid([3, 0, 0], [0, 3, 0], [1, 1, 3], ["a", "b", "c"]), { faster: "Add column 1 to column 3. The top row becomes 1, 0, 0, and what is left is 1." }),
      ],
      close: [
        wrong("The sign of a swap", r`$[\vec b\,\vec a\,\vec c] = [\vec a\,\vec b\,\vec c]$`, r`One swap changes the sign: $[\vec b\,\vec a\,\vec c] = -[\vec a\,\vec b\,\vec c]$.`, solid([3, 0, 0], [0, 3, 0], [1, 1, 3], ["a", "b", "c"])),
        recap("Combinations: coefficient determinant × [a b c].", "Coplanar: determinant 0.", "In a plane: mix two vectors.", "Check options with the dot condition."),
        ...homework("5fcadb96-0b6f-470e-9e0e-1e120d0e2f1c", "049b400f-aa2a-43ce-bc4d-c4e7228c4753", "3922495f-b1de-4903-935d-2ddf4299e96b", "b90381c5-fba3-4116-9ddf-3f8492ac3e8e", "688e7a12-9590-4dd0-88cb-6f4fe16444ae", "753aba8d-1420-4df5-91cd-91f82d5d4308"),
      ],
    },
    {
      title: "Volumes and heights",
      goal: "Find volumes, heights and face angles of boxes and tetrahedra.",
      recall: [
        ask("A brick", r`Box on $2\hat i$, $3\hat j$, $4\hat k$. Volume?`, "24.", undefined, after(solid([2, 0, 0], [0, 3, 0], [0, 0, 4], ["2i", "3j", "4k"]))),
        ask("Two the same", r`What is $[\vec a\,\vec b\,\vec b]$?`, "0. The box is flat.", undefined, sheet([4, 0, 0], [1, 4, 0], [1, 4, 0], ["a", "b twice", ""])),
      ],
      basic: [
        q("262a0841-24d8-4ee6-b736-85a072225049", solid([3, 1, 0], [0, 3, 1], [1, 0, 4], ["a", "b", "c"]), { faster: "Put n = 8: 3 × 64 − 40 + 6 = 158." }),
        idea("Two volumes", r`V_{\text{box}} = |[\vec a\,\vec b\,\vec c]|, \qquad V_{\text{tetra}} = \tfrac16|[\vec a\,\vec b\,\vec c]|`, ["Edges must start at one corner.", "From four points: AB, AC, AD.", "An unknown edge gives two signs."], pyramid([O3, [4, 0, 0], [1, 4, 0], [1, 1, 4]], ["A", "B", "C", "D"])),
        q("7df0f57a-09b5-48a1-90ce-7bc7db60e0dd", pyramid([O3, [4, 0, 0], [1, 4, 0], [1, 1, 4]], ["O", "a", "b", "c"]), { trap: "Volume 11 means the determinant is +66 or −66. Add both values of λ." }),
        q("e50f1bed-79dd-48b2-a7b0-d33e5a146f7b", solid([3, 0, 0], [2, 3.46, 0], [0, 0, 2], ["b", "c", "a"]), { faster: "a stands on b and c, so the size of [a b c] is |a| × |b × c|." }),
      ],
      build: [
        idea("Height of a box", r`h = \frac{|[\vec a\,\vec b\,\vec c]|}{|\text{cross of the two base edges}|}`, ["Volume = base area × height.", "Read which two vectors make the base.", "Angle between two faces: dot their normals."], solid([3, 0, 0], [0, 4, 0], [1, 1, 3], ["b", "c", "a"], "h")),
        q("d3b60384-eb5c-421e-857b-3e35c7fbb517", solid([3, 0, 0], [0, 4, 0], [2, 1, 3], ["b", "c", "a"], "h"), { trap: "b and c make the base, not a. Cross b with c." }),
        q("e71a12a0-f00a-44ae-80ce-500a1f2a1102", solid([3, 0, 0], [0, 4, 0], [1, 2, 3], ["a", "b", "c"], "h")),
        q("feb26228-37c6-4538-b759-17a8c72cdfe7", pyramid([[0, 0, 0], [2, 1, 3], [-1, 1, 2], [1, 2, 1]], ["O", "P", "Q", "R"], ["sw", "w", "e", "e"]), { faster: "Normals: OP × OQ and PQ × PR. Their dot is 25." }),
      ],
      exam: [
        idea("Crosses of the edges", r`[\vec a\times\vec b\;\; \vec b\times\vec c\;\; \vec c\times\vec a] = [\vec a\,\vec b\,\vec c]^2`, [r`Reciprocal set: $\vec p = \frac{\vec b\times\vec c}{[\vec a\vec b\vec c]}$ gives $\vec p\cdot\vec a = 1$.`, r`$\vec p\cdot\vec b = \vec p\cdot\vec c = 0$.`, "Find [a b c] first."], upright([3, 0, 0], [1, 3, 0], ["b", "c", "b × c"])),
        q("171e4b00-5d7b-4070-b990-1cc65210589d", pyramid([O3, [3, 0, 0], [0, 4, 0], [0, 0, 3]], ["O", "a", "b", "c"]), { trap: "36 is [a b c]. Square it, then divide by 6." }),
        q("60cfd0f9-b084-4e57-9eaf-4a58e4d3f0dd", solid([3, 0, 0], [0, 3, 0], [1, 2, 2], ["a", "b", "c"])),
        q("868ebf63-efb4-4638-94d5-9420263decc3", solid([3, 0, 0], [0, 3, 0], [0, 0, 3], ["a", "b", "c"]), { faster: "Take a, b, c = i, j, k. Then x, y, z are i, j, k." }),
        challenge("2a609593-f7a5-4ca4-8a17-cacdedc1dc46", pyramid([O3, [3, 0, 0], [0, 4, 0], [1, 1, 3]], ["O", "P", "Q", "R"]), { trap: "36 is the box on the three crosses. The tetrahedron is a sixth of it." }),
      ],
      close: [
        wrong("Tetrahedron as a box", r`Tetrahedron $= [\vec a\,\vec b\,\vec c]$`, r`Tetrahedron $= \frac16|[\vec a\,\vec b\,\vec c]|$.`, pyramid([O3, [4, 0, 0], [1, 4, 0], [1, 1, 4]], ["O", "a", "b", "c"])),
        recap("Box: |[a b c]|. Tetrahedron: a sixth.", "Height: volume over base area.", "Unknown edge: two signs.", "Crosses of edges: [a b c] squared."),
        ...homework("50dcdee7-786d-4dd5-8b49-ad16a82526ac", "debd57e5-98db-4199-a7fa-50ff4126fbe3", "e1c8cf16-c7aa-4c10-8a5a-a5bac4ca330f", "b146271f-c81e-4872-b9e5-bf0f068479dd", "ca0a824a-2b16-46c8-8d7b-75fda4a09253", "d3a711c8-58ca-47b5-9817-488f54f75780"),
      ],
    },
  ],
);
