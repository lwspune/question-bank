import { withAnswer as after } from "../pictures";
import { arc, arrow, dot, rightAt, seg, space, flat, text } from "../spaceFigures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type Pt = number[];
const O = [0, 0];
const plus = (a: Pt, b: Pt) => a.map((v, i) => v + b[i]);
const minus = (a: Pt, b: Pt) => a.map((v, i) => v - b[i]);
const times = (k: number, a: Pt) => a.map((v) => k * v);

/** a, then b from its tip, then the one arrow from start to finish. */
const triangle = (a: Pt, b: Pt, says: [string, string, string] = ["a", "b", "a + b"]) =>
  flat("Two arrows tip to tail, and the arrow that closes them", [arrow(O, a, says[0]), arrow(a, plus(a, b), says[1], { step: 1 }), arrow(O, plus(a, b), says[2], { step: 2 })]);
/** The parallelogram on a and b, with one or both diagonals. */
const slant = (a: Pt, b: Pt, says: [string, string, string?, string?], both = true) =>
  flat("A parallelogram with its two sides and diagonals", [
    arrow(O, a, says[0]),
    arrow(O, b, says[1]),
    seg(a, plus(a, b), undefined, { dashed: true }),
    seg(b, plus(a, b), undefined, { dashed: true }),
    arrow(O, plus(a, b), undefined, { step: 1 }),
    ...(says[2] ? [text(times(0.74, plus(a, b)), says[2], { side: "nw", step: 1 })] : []),
    ...(both ? [arrow(b, a, undefined, { step: 2 })] : []),
    ...(says[3] ? [text(plus(b, times(0.72, minus(a, b))), says[3], { side: "ne", step: 2 })] : []),
  ]);
/** A triangle with named corners and, if asked, its medians meeting at G. */
const medians = (A: Pt, B: Pt, C: Pt) => {
  const mid = (p: Pt, s: Pt) => times(0.5, plus(p, s));
  const G = times(1 / 3, plus(plus(A, B), C));
  return flat("A triangle, the midpoints of its sides and the point G where the medians meet", [
    seg(A, B),
    seg(B, C),
    seg(C, A),
    seg(A, mid(B, C), undefined, { dashed: true, step: 1 }),
    seg(B, mid(C, A), undefined, { dashed: true, step: 1 }),
    seg(C, mid(A, B), undefined, { dashed: true, step: 1 }),
    dot(A, "A", { side: "sw" }),
    dot(B, "B", { side: "se" }),
    dot(C, "C", { side: "n" }),
    dot(mid(B, C), "D", { side: "ne", step: 1 }),
    dot(mid(C, A), "E", { side: "nw", step: 1 }),
    dot(mid(A, B), "F", { side: "s", step: 1 }),
    dot(G, "G", { side: "e", step: 2 }),
  ]);
};
const HEX: Pt[] = [180, 240, 300, 0, 60, 120].map((d) => [Math.cos((d * Math.PI) / 180), Math.sin((d * Math.PI) / 180)]);
/** The regular hexagon ABCDEF with the joins named. */
const hexagon = (joins: [number, number][]) => {
  const at = (["w", "sw", "se", "e", "ne", "nw"] as const);
  return flat("A regular hexagon ABCDEF with some of its arrows", [
    ...HEX.map((p, i) => seg(p, HEX[(i + 1) % 6])),
    ...joins.map(([i, j], k) => arrow(HEX[i], HEX[j], undefined, { step: k + 1 })),
    ...HEX.map((p, i) => dot(p, "ABCDEF"[i], { side: at[i] })),
  ], { tall: 320 });
};
/** Points on one line. */
const onLine = (marks: [number, string][], says?: string) =>
  flat("Points on one straight line, to scale", [
    seg([marks[0][0], 0], [marks[marks.length - 1][0], 0], says, { side: "s" }),
    ...marks.map(([x, name], i) => dot([x, 0], name, { side: "n", step: i })),
  ]);
/** One arrow on the axes with the parts it is made of. */
const parts = (v: Pt, says: string) =>
  space("An arrow in space with its parts along x, y and z", [
    seg(O.concat(0), [v[0], 0, 0], undefined, { dashed: true }),
    seg([v[0], 0, 0], [v[0], v[1], 0], undefined, { dashed: true, step: 1 }),
    seg([v[0], v[1], 0], v, undefined, { dashed: true, step: 2 }),
    arrow([0, 0, 0], v, says, { step: 3, side: "w" }),
  ], { axes: Math.max(...v.map(Math.abs)) + 1 });
/** Two arrows from one point with the angle between them. */
const between = (a: Pt, b: Pt, says: [string, string, string]) =>
  flat("Two arrows from one point with the angle between them", [arrow(O, a, says[0]), arrow(O, b, says[1]), arc(O, a, b, says[2], { step: 1 })]);
const square = (a: Pt, b: Pt, says: [string, string]) =>
  flat("Two arrows at a right angle", [arrow(O, a, says[0]), arrow(O, b, says[1]), rightAt(O, a, b, { step: 1 })]);
/** The shadow of a on the line of b. */
const shadow = (a: Pt, b: Pt, says: [string, string, string]) => {
  const k = (a[0] * b[0] + a[1] * b[1]) / (b[0] ** 2 + b[1] ** 2);
  const foot = times(k, b);
  return flat("An arrow, a line along b, and the shadow of the arrow on that line", [
    arrow(O, b, says[1], { side: "s" }),
    arrow(O, a, says[0], { side: "nw" }),
    seg(a, foot, undefined, { dashed: true, step: 1 }),
    rightAt(foot, a, O, { step: 1 }),
    seg(O, foot, says[2], { side: "s", step: 2 }),
  ]);
};
/** Two arrows lying flat and the arrow that stands at a right angle to both. */
const upright = (a: Pt, b: Pt, says: [string, string, string], tall = 3) =>
  space("Two arrows on a flat floor and a third one standing straight up from both", [
    arrow([0, 0, 0], a, says[0]),
    arrow([0, 0, 0], b, says[1], { side: "e" }),
    seg(a, plus(a, b), undefined, { dashed: true }),
    seg(b, plus(a, b), undefined, { dashed: true }),
    arrow([0, 0, 0], [0, 0, tall], says[2], { step: 1, side: "w" }),
    rightAt([0, 0, 0], [0, 0, 1], a, { step: 2 }),
    rightAt([0, 0, 0], [0, 0, 1], b, { step: 2 }),
  ]);
/** A force at a point, and the arrow from the point we turn about. */
const turning = (from: string, at: string) =>
  flat("The arrow from the turning point to where the force acts, and the force", [
    arrow(O, [4, 1], "r", { side: "s" }),
    arrow([4, 1], [4.8, 3.4], "F", { side: "e" }),
    seg([4, 1], [6, 1.5], undefined, { dashed: true }),
    arc([4, 1], [6, 1.5], [4.8, 3.4], "θ", { step: 1 }),
    dot(O, from, { side: "sw" }),
    dot([4, 1], at, { side: "s" }),
  ]);
/** A slanted box built on three arrows. */
const slantBox = (a: Pt, b: Pt, c: Pt, says: [string, string, string]) => {
  const o = [0, 0, 0];
  const edges: [Pt, Pt][] = [[a, plus(a, b)], [b, plus(a, b)], [c, plus(a, c)], [c, plus(b, c)], [a, plus(a, c)], [b, plus(b, c)], [plus(a, b), plus(plus(a, b), c)], [plus(a, c), plus(plus(a, b), c)], [plus(b, c), plus(plus(a, b), c)]];
  return space("A slanted box built on three arrows", [
    ...edges.map(([p, s]) => seg(p, s, undefined, { dashed: true })),
    arrow(o, a, says[0], { side: "w" }),
    arrow(o, b, says[1], { side: "s" }),
    arrow(o, c, says[2], { side: "w" }),
  ]);
};
const flatThree = flat("Three arrows lying in one flat sheet", [arrow(O, [4, 0], "a"), arrow(O, [1, 3], "b"), arrow(O, [5, 2], "c")]);

/** NDA Vectors. From /notes/nda-maths/vectors and the past questions. */
export const NDA_VECTORS = chapter(
  { exam: "NDA", subject: "Mathematics", chapter: "Vectors", slug: "nda-vectors" },
  [
    {
      title: "Add, subtract, divide",
      goal: "Walk along arrows: join them, subtract them and find points that divide a line.",
      recall: [
        ask("From A to B", r`A is $(1, 3)$ and B is $(5, 1)$. Write $\vec{AB}$.`, r`$4\hat i - 2\hat j$. End minus start.`, undefined, after(flat("Arrows to A and B from O, and the arrow from A to B", [arrow(O, [1, 3], "a"), arrow(O, [5, 1], "b"), arrow([1, 3], [5, 1], "b − a", { side: "ne", step: 1 })]))),
        ask("Round trip", r`What is $\vec{AB} + \vec{BC} + \vec{CA}$?`, "The zero vector. You end where you began.", undefined, flat("A triangle walked round once", [arrow(O, [5, 0], "AB"), arrow([5, 0], [3, 3], "BC"), arrow([3, 3], O, "CA")])),
      ],
      basic: [
        q("aade885c-3c88-44a9-8efc-b9966e7c0340", flat("A triangle with its three arrows taken in order", [arrow(O, [5, 0], "AB"), arrow([5, 0], [2, 3], "BC"), arrow([2, 3], O, "CA")]), { trap: "Minus CA is plus AC, so line 2 gives 2AC, not zero." }),
        idea("Tip to tail", r`\vec{AB} + \vec{BC} = \vec{AC}, \qquad \vec{AB} = \vec b - \vec a`, ["Join the second arrow to the tip of the first.", "Turning an arrow round changes its sign.", "Lengths do not simply add."], triangle([4, 1], [1, 3])),
        q("91f9766a-1470-46f0-a7d0-2af9866c8f9b", flat("A quadrilateral ABCD with its diagonals", [seg(O, [5, 0]), seg([5, 0], [6, 3]), seg([6, 3], [1, 4]), seg([1, 4], O), seg(O, [6, 3], undefined, { dashed: true }), seg([5, 0], [1, 4], undefined, { dashed: true }), dot(O, "A", { side: "sw" }), dot([5, 0], "B", { side: "se" }), dot([6, 3], "C", { side: "ne" }), dot([1, 4], "D", { side: "nw" })]), { faster: "Write each arrow as end minus start. Only BD + CA matches a − b + d − c." }),
        q("47355704-3cea-47bc-a4e8-ef11a32a6519", flat("A parallelogram whose diagonals meet at P, and a point O outside it", [seg([0, 0], [5, 0]), seg([5, 0], [6, 3]), seg([6, 3], [1, 3]), seg([1, 3], [0, 0]), seg([0, 0], [6, 3], undefined, { dashed: true }), seg([5, 0], [1, 3], undefined, { dashed: true }), dot([0, 0], "A", { side: "sw" }), dot([5, 0], "B", { side: "se" }), dot([6, 3], "C", { side: "ne" }), dot([1, 3], "D", { side: "nw" }), dot([3, 1.5], "P", { side: "n" }), dot([-2, 1.5], "O", { side: "w" })]), { faster: "P is the middle of AC and of BD, so each pair adds to 2OP." }),
      ],
      build: [
        ask("Halfway", r`A and B have position vectors $\vec a$ and $\vec b$. Where is the midpoint?`, r`$\frac{\vec a + \vec b}{2}$.`, undefined, after(onLine([[0, "A"], [3, "M"], [6, "B"]]))),
        idea("Points that divide", r`\text{mid} = \tfrac{\vec a + \vec b}{2}, \qquad G = \tfrac{\vec a + \vec b + \vec c}{3}`, [r`P divides AB as $m : n$ gives $\frac{m\vec b + n\vec a}{m+n}$.`, "G is where the three medians meet.", r`Points are in line when $\vec{AB} = k\,\vec{BC}$.`], medians([0, 0], [6, 0], [2, 4])),
        q("e5219e5f-57ad-4606-8d5d-5b4f3f57c485", medians([0, 0], [6, 0], [2, 4]), { trap: "AG is g minus a. Writing g alone gives the first option." }),
        q("c6e478ef-a758-4557-8a58-54449366854c", medians([0, 0], [6, 0], [2, 4]), { faster: "D, E, F make a triangle with the same centroid G, so the sum is zero." }),
        q("bf814f0f-d9fe-405d-92de-cc89ec533d10", after(onLine([[0, "A"], [1, "B"], [4, "C"]])), { faster: "b = (3a + c)/4, so B is a quarter of the way from A to C." }),
        q("22b8735b-ab8f-46c4-988e-ba166b82e795", flat("Two arrows along the same line", [arrow(O, [6, 2], "first"), arrow([1, -1.4], [5, -1 / 15], "second", { side: "se" })]), { faster: "Parallel: the k parts give the ratio 2 : 3. So p is 2/3 of 4, q is 2/3 of 1." }),
      ],
      exam: [
        q("fd094a97-71e2-4df2-9844-d448aef38e6f", after(flat("Parallelogram PQRS with its diagonals a = PR and b = QS", [seg([4, 0], [5, 3]), seg([1, 3], [5, 3]), seg([0, 0], [1, 3]), arrow([0, 0], [4, 0], "PQ", { side: "s" }), arrow([0, 0], [5, 3], "a", { side: "nw", step: 1 }), arrow([4, 0], [1, 3], "b", { side: "ne", step: 2 }), dot([0, 0], "P", { side: "sw" }), dot([4, 0], "Q", { side: "se" }), dot([5, 3], "R", { side: "ne" }), dot([1, 3], "S", { side: "nw" })])), { faster: "Take a square: a = (1, 1), b = (−1, 1). Only (a − b)/2 gives PQ = (1, 0)." }),
        q("75643f23-8608-46b6-aca4-8464271b780e", hexagon([[0, 3], [1, 2]]), { trap: "CF runs opposite to AB, so n is −2, not 2." }),
        q("4ba76e86-bc1e-4663-8b71-d24a60683e5b", hexagon([[0, 1], [1, 2]]), { faster: "AD is 2b and DE is −a. Every other side follows." }),
        challenge("4b7ffc76-ed5d-49f2-a5f1-199f9b3bdb27", hexagon([[0, 1], [0, 2], [0, 3], [0, 4], [0, 5]]), { faster: "AB + AE = AD and AC + AF = AD. With AD itself that is 3AD." }),
      ],
      close: [
        wrong("Start minus end", r`$\vec{AB} = \vec a - \vec b$`, r`$\vec{AB} = \vec b - \vec a$. End minus start.`, triangle([4, 1], [1, 3], ["a", "AB", "b"])),
        recap("Tip to tail adds arrows.", "AB is b minus a.", "Midpoint: half the sum. Centroid: a third.", "Parallel arrows are multiples of each other."),
        ...homework("3dc2a5c9-9203-46a1-935e-25821d1fc076", "4c07f464-7c6d-4ef1-8bed-21a107b41fed", "51e73578-7f06-4eb5-aeca-922d1e193a08", "e9ac23a0-16f9-4c32-a948-7cdfc35bd0fb", "5e737ef3-de79-4335-9ece-bf75e94e0650", "bb9923be-2842-479a-9acf-6db042f19e8a"),
      ],
    },
    {
      title: "Length, unit vector, direction",
      goal: "Find the length of an arrow, make it 1 long, and use its angles with the axes.",
      recall: [
        ask("Length", r`How long is $3\hat i + 4\hat j$?`, "5.", undefined, after(triangle([3, 0], [0, 4], ["3", "4", "5"]))),
        ask("Make it 1 long", r`Find the unit vector along $2\hat i + 2\hat j + \hat k$.`, r`$\frac{2\hat i + 2\hat j + \hat k}{3}$.`, undefined, parts([2, 2, 1], "v")),
      ],
      basic: [
        q("23dd6f2e-b5aa-4fb1-9760-a3344d958db2", flat("The points A and B and the arrow between them", [arrow(O, [Math.SQRT2 - 1, -1], "a"), arrow(O, [1, Math.SQRT2 + 1], "b", { side: "w" }), arrow([Math.SQRT2 - 1, -1], [1, Math.SQRT2 + 1], "AB", { side: "e" })]), { faster: "The parts are 2 − √2 and 2 + √2. Their squares add to 12." }),
        idea("Length and unit vector", r`|\vec v| = \sqrt{v_1^2 + v_2^2 + v_3^2}, \qquad \hat v = \frac{\vec v}{|\vec v|}`, ["Subtract first, then square and add.", "A unit vector is exactly 1 long.", r`Sum and difference of sides give the two diagonals.`], parts([2, 3, 4], "v")),
        q("9bf3f0a3-00d1-481f-a98c-903d8c16a5d4", slant([3, 0.5], [1, 2.5], ["side", "side", "sum", "difference"]), { trap: "√3 and √14 are the sides. In NDA practice, 50 in 100 chose them." }),
        q("b2b45473-fa01-4a3a-b288-cf9183cacfc7", after(flat("A triangle with three equal sides", [seg([0, 0], [6, 0], "√38"), seg([6, 0], [3, 3 * Math.sqrt(3)], "√38"), seg([3, 3 * Math.sqrt(3)], [0, 0], "√38")])), { trap: "Find all three sides. Stopping after two equal ones gives isosceles." }),
        q("3451f19d-ac45-41c4-911a-ee9d7d9f89e5", flat("A triangle ABC with the median from A", [seg(O, [6, 0]), seg(O, [2, 4]), seg([6, 0], [2, 4]), arrow(O, [4, 2], "median", { side: "se", step: 1 }), dot(O, "A", { side: "sw" }), dot([6, 0], "B", { side: "se" }), dot([2, 4], "C", { side: "n" })]), { faster: "Median from A is half of AB + AC. No midpoint needed." }),
      ],
      build: [
        idea("Direction cosines", r`l^2 + m^2 + n^2 = 1`, [r`$l = \cos\alpha = \frac{v_1}{|\vec v|}$, and the same for m and n.`, r`Arrow of length r: $r(l\,\hat i + m\,\hat j + n\,\hat k)$.`, r`So $\sin^2\alpha + \sin^2\beta + \sin^2\gamma = 2$.`], space("An arrow and the angle it makes with each axis", [arrow([0, 0, 0], [3, 3, 3], "v"), arc([0, 0, 0], [1, 0, 0], [3, 3, 3], "α"), arc([0, 0, 0], [0, 0, 1], [3, 3, 3], "γ")], { axes: 4 })),
        q("694c444b-bcc3-4019-aeec-261ef350508a", between([3, 0], [2.6, 1.5], ["x", "a", "30°"])),
        q("ecbcd264-d509-4acd-9a45-99e5e7986700", after(between([3, 0], [2.12, 2.12], ["x", "2 long", "45°"])), { trap: "Equal angles give a = b, then 2a² = 4. So a is √2, not 2." }),
        q("687c01b9-37bb-4633-84aa-a47d53fbd399", parts([2, 1.5, 2.5], "r"), { faster: "The z part is 1 and the length is √2. So cos γ = 1/√2." }),
        q("726be99a-ef1f-44ff-b8c2-87f2264fc2a0", { faster: "cos² add to 1, so sin² add to 3 − 1 = 2." }),
        q("35cdefdc-ee30-4007-8883-9d79b6095438", parts([2, 1, -2], "v")),
      ],
      exam: [
        q("d0b9a1d4-5e5c-44a3-bf02-46c925c74248", parts([4, 3, 3], "OA"), { trap: "x takes cos 45° and y takes cos 60°. Swapping them gives the second option." }),
        q("c50d194c-fb6a-4706-b43d-c81c7b164dd6", slant([4, 1], [1, 4], ["side", "side", "d₁", "d₂"]), { faster: "Diagonals cross at right angles: side = half of √(26 + 49)." }),
        challenge("70d17286-ca04-488c-87b0-93785a28cffb", space("Three arrows along the face diagonals of a cube from one corner", [arrow([0, 0, 0], [0, 1, 1], "a"), arrow([0, 0, 0], [2, 0, 2], "2a", { side: "w" }), arrow([0, 0, 0], [3, 3, 0], "3a", { side: "s" })], { axes: 4 }), { trap: "The three arrows do not point the same way, so a + 2a + 3a = 6a is wrong." }),
      ],
      close: [
        wrong("The sines", r`$\sin^2\alpha + \sin^2\beta + \sin^2\gamma = 1$`, "It is 2. Only the cosines add to 1.", parts([2, 2, 2], "v")),
        recap("Length: root of the squares.", "Unit vector: divide by the length.", "The three cos² add to 1.", "One angle missing means two answers."),
        ...homework("004d8012-542d-4085-9265-41c1c08a1db1", "d6b9e5c9-95ec-44ca-b44a-44b29fd5fbb9", "d72212c6-09f3-4db1-8d61-a291b8b1bd1f", "dd2b87c2-589f-4372-8bf3-dcada5a656a4", "05d7767b-d48d-408d-8e1e-8a594ffe056f", "acd79641-3a6c-4e13-989f-522907a707bb"),
      ],
    },
    {
      title: "Dot product and right angles",
      goal: "Use the dot product to test for a right angle and to find an angle.",
      recall: [
        ask("Multiply and add", r`Find $(\hat i + 2\hat j + 3\hat k)\cdot(3\hat i + \hat k)$.`, "3 + 0 + 3 = 6.", undefined, parts([1, 2, 3], "v")),
        ask("Right angle", r`Is $2\hat i + \hat j$ at right angles to $-\hat i + 2\hat j$?`, "Yes. The dot product is −2 + 2 = 0.", undefined, after(square([4, 2], [-2, 4], ["(2, 1)", "(−1, 2)"]))),
      ],
      basic: [
        q("5debf414-9cb4-4e7d-bcbe-2bf9f070f5f3", square([4, 1], [-1, 4], ["a", "b"])),
        idea("Dot product", r`\vec a\cdot\vec b = a_1b_1 + a_2b_2 + a_3b_3 = |\vec a||\vec b|\cos\theta`, ["The answer is a number, not an arrow.", r`Zero means $90^\circ$. Negative means obtuse.`, r`$\cos\theta = \frac{\vec a\cdot\vec b}{|\vec a||\vec b|}$.`], between([4, 0], [2.5, 3], ["a", "b", "θ"])),
        q("a69ae498-1441-4681-bd8c-0df9e00e3f62"),
        q("56bb2cbb-4fc6-4093-a21d-5e850685994d", after(square([0, -3], [3, 0], ["a", "b"])), { faster: "Solve like two equations: b = i and a = −j. Those are at 90°." }),
      ],
      build: [
        idea("Equal diagonals", r`|\vec a + \vec b| = |\vec a - \vec b| \iff \vec a\cdot\vec b = 0`, [r`Square both sides: $\pm 2\vec a\cdot\vec b$ are left.`, r`Also $|\vec a + \vec b|^2 = |\vec a|^2 + |\vec b|^2$ only at $90^\circ$.`, r`Angle at a point C uses $\vec{CA}$ and $\vec{CB}$.`], slant([4, 0], [0, 3], ["a", "b", "a + b", "a − b"])),
        q("652231da-8a0f-4df4-8652-ef129cd9c059", after(slant([3.2, 0], [0, 2.4], ["a", "b", "4", "4"])), { trap: "The number 4 does not make a and b unit vectors, or equal." }),
        q("5eb94c5b-14c9-4175-8ee3-3500d57fe46b", after(square([4, 0], [0, 3], ["a", "b"])), { faster: "Open the left side: it has an extra 2a·b, which must be 0." }),
        q("77319cff-1210-425f-9d1c-c42ddbcac754", after(flat("Triangle ABC with a right angle at C", [seg([0, 0], [6, 0], "AB"), seg([0, 0], [1.5, 2.6]), seg([6, 0], [1.5, 2.6]), rightAt([1.5, 2.6], [0, 0], [6, 0]), dot([0, 0], "A", { side: "sw" }), dot([6, 0], "B", { side: "se" }), dot([1.5, 2.6], "C", { side: "n" })]))),
        q("4ddb62aa-c402-4254-95ea-05db978fcd2b", after(flat("A triangle with two sides to compare", [seg(O, [4, 0], "AB"), seg(O, [0, 4], "AC"), seg([4, 0], [0, 4], "BC"), dot(O, "A", { side: "sw" }), dot([4, 0], "B", { side: "se" }), dot([0, 4], "C", { side: "nw" })])), { trap: "Check the angle too. In NDA practice, 52 in 100 stopped at isosceles." }),
      ],
      exam: [
        idea("Open the brackets", r`(p\vec a + q\vec b)\cdot(r\vec a + s\vec b)`, [r`Four products. $\vec a\cdot\vec a = |\vec a|^2$.`, "For unit vectors that is 1.", r`The two middle ones are both $\vec a\cdot\vec b$.`], square([4, 0], [0, 4], ["first", "second"])),
        q("d9b215a5-3a68-459f-acb4-f0c8f2c5aa49", after(between([4, 0], [2, 3.46], ["a", "b", "60°"])), { trap: "In NDA practice, 36 in 100 chose π/2. a and b are not the vectors at 90°." }),
        q("e7dbdc05-7790-456d-8320-e7e64e623568", after(flat("a, and b twice as long, with a + b at right angles to a", [arrow(O, [2, 0], "a", { side: "s" }), arrow([2, 0], [0, 3.46], "b", { side: "ne" }), arrow(O, [0, 3.46], "a + b", { side: "w" }), rightAt(O, [2, 0], [0, 3.46])])), { faster: "Take a = i and b = −i + √3j. Then (4a + b)·b = −3 + 3 = 0." }),
        q("d6685f93-ff52-4a40-9fa0-0996d7cfd320", between([4, 1], [-3, 2], ["first", "second", "obtuse"]), { faster: "x = 1 gives −3, so it works. x = 0 gives 0, which is 90°, not obtuse." }),
        challenge("5cc5d47f-69ab-4105-ad1b-a547313abb07", flat("P, Q, and R between them, seen from O", [seg([2, 4], [8, 1]), arrow(O, [2, 4], "p", { side: "w" }), arrow(O, [8, 1], "q", { side: "s" }), arrow(O, [4.4, 2.8], "OR", { side: "nw", step: 1 }), dot([2, 4], "P", { side: "n" }), dot([8, 1], "Q", { side: "e" }), dot([4.4, 2.8], "R", { side: "ne", step: 1 })]), { trap: "R = (3p + 2q)/5: the 3 goes with p. Putting it with q gives 4p² = 9q²." }),
      ],
      close: [
        wrong("Obtuse means below zero", r`Obtuse angle, so $\vec a\cdot\vec b \le 0$`, r`Only $\vec a\cdot\vec b < 0$. At 0 the angle is $90^\circ$.`, between([4, 0], [-2, 3], ["a", "b", "θ"])),
        recap("Dot 0 means 90°.", "cos θ is dot over the two lengths.", "Equal diagonals mean a ⟂ b.", "Open all four products in a bracket."),
        ...homework("1636b77f-ef7e-42c9-8e8f-e6c525fd9073", "a793d4e1-4e30-4fef-94cf-0c2474e6a38d", "9a24f466-1876-4b61-aa97-8f21487dd4a3", "3e8ec97f-67dc-40fb-82b3-1312f206014a", "14fa3556-d5c2-474c-8b1b-dea88246a00c", "26cfa06a-e183-4012-8634-79270430b837"),
      ],
    },
    {
      title: "Projection, work and lengths of sums",
      goal: "Find the shadow of one arrow on another and the length of a sum or difference.",
      recall: [
        ask("Find the angle", r`$\vec a\cdot\vec b = 6$, $|\vec a| = 3$, $|\vec b| = 4$. Find $\cos\theta$.`, r`$\frac12$.`, undefined, between([3, 0], [2, 3.46], ["3", "4", "θ"])),
        ask("Square a sum", r`Open $|\vec a + \vec b|^2$.`, r`$|\vec a|^2 + |\vec b|^2 + 2\vec a\cdot\vec b$.`, undefined, triangle([4, 1], [1, 3])),
      ],
      basic: [
        ask("Shadow", r`How long is the shadow of $3\hat i + 4\hat j$ on the x axis?`, "3.", undefined, after(shadow([3, 4], [5, 0], ["(3, 4)", "x", "3"]))),
        idea("Projection", r`\text{projection of } \vec a \text{ on } \vec b = \frac{\vec a\cdot\vec b}{|\vec b|}`, ["Divide by the length of the one you project ON.", "A minus sign means the angle is obtuse.", r`Work done $= \vec F\cdot\vec d$, with $\vec d$ = end minus start.`], shadow([3, 3], [6, 1], ["a", "b", "shadow"])),
        q("3a42bc1e-6815-4bed-9c20-a8317c806cee", shadow([0.8, 6], [6, 0], ["first", "second", "?"])),
        q("e33f5444-b5a0-4196-8e3c-57d438de365b", shadow([4, 2], [6, 0], ["a", "b", "?"]), { trap: "√6/9 is |a| over |b|. The top must be a·b = 19, not |a|." }),
        q("428159b1-6aa4-4edb-8ac4-b679b9fb881f", shadow([3, 3], [6, 1], ["a", "b", "7/3"]), { faster: "Put the options in. λ = 2 gives 7 over 3 at once." }),
        q("3e90da64-69f7-4372-8c82-3889be25fffe", flat("A force pulling a point from A to B", [arrow([0, 0], [6, 1], "A to B", { side: "s" }), arrow([0, 0], [2, 3], "F", { side: "w" }), dot([0, 0], "A", { side: "sw" }), dot([6, 1], "B", { side: "se" })]), { trap: "Use B minus A as the movement, not B alone." }),
        q("9fbfa412-9828-42b4-9b95-ccc23466e38a", shadow([-5.2, 3], [5, 0], ["a", "b", "negative"]), { faster: "|a| cos 150° = −9/√3, so |a| = 6." }),
      ],
      build: [
        idea("Length of a sum", r`|\vec a \pm \vec b|^2 = |\vec a|^2 + |\vec b|^2 \pm 2\vec a\cdot\vec b`, [r`Unit vectors: $|\vec a - \vec b| = 2\sin\frac\theta2$.`, r`Two equal lengths at $60^\circ$ make an equal sided triangle.`, r`$(\vec a + \vec b)\cdot(\vec a - \vec b) = |\vec a|^2 - |\vec b|^2$.`], slant([4, 0], [2, 3.46], ["a", "b", "a + b", "a − b"])),
        q("cbd74c22-14ca-4ab4-bc49-ccded79c8af6", after(slant([3, 0], [0, 4], ["a", "b", "5", "5"])), { faster: "3, 4, 5 means a right angle. So the other diagonal is 5 too." }),
        q("bf0149b1-bfce-45de-8de3-5432e0039083", slant([4, 0], [2, 3.46], ["a", "b", "a + b", "a − b"]), { faster: "Take b = −a: sin² 90° = 1. Only |a − b|² / 4 gives 1." }),
        q("44ec415e-706e-4582-be2b-356d8e63e604", after(flat("a, b and a − b make a triangle with three equal sides", [arrow(O, [4, 0], "a", { side: "s" }), arrow(O, [2, 3.46], "b", { side: "w" }), arrow([2, 3.46], [4, 0], "a − b", { side: "e" })])), { faster: "a, b and a − b make an equal sided triangle. Every angle is 60°." }),
      ],
      exam: [
        q("9ade7e8b-141c-4e35-96d0-80cc338b424c", space("Three unit arrows at right angles", [arrow([0, 0, 0], [3, 0, 0], "a", { side: "w" }), arrow([0, 0, 0], [0, 3, 0], "b"), arrow([0, 0, 0], [0, 0, 3], "c", { side: "w" })]), { trap: "Minus signs disappear when squared. All three lengths are √3." }),
        q("d1bde17a-c097-46bd-aec3-986eb5d1bb05", slant([5, 0], [-0.6, 2.8], ["a", "b", "a + b", "a − b"]), { faster: "The dot of the diagonals is |a|² − |b|² = 45 − 14." }),
        challenge("da109399-22e7-4144-8cee-6e24edbc3053", flat("A triangle with a right angle at B", [seg([0, 0], [0, 3]), seg([0, 0], [4, 0]), seg([4, 0], [0, 3], "p"), rightAt([0, 0], [4, 0], [0, 3]), dot([0, 3], "A", { side: "nw" }), dot([0, 0], "B", { side: "sw" }), dot([4, 0], "C", { side: "se" })]), { faster: "Take AB = BC = 1, so p² = 2. The sum is 1 + 0 + 1 = 2 = p²." }),
      ],
      close: [
        wrong("The wrong length below", r`Projection of $\vec a$ on $\vec b = \frac{\vec a\cdot\vec b}{|\vec a|}$`, r`Divide by $|\vec b|$, the one you project on.`, shadow([3, 3], [6, 1], ["a", "b", "shadow"])),
        recap("Projection: dot over |b|.", "Work: force dot movement.", "Square a sum to get the dot product.", "Draw it: 3-4-5 and 60° triangles save time."),
        ...homework("4a27cdc1-23d7-49fc-8a4b-2661dfe681a3", "dd013b20-630d-4527-b046-ff0f10053246", "1193b068-9148-4d7c-ace4-07d93d43518e", "24e53ee5-62bf-4b62-9089-b70ce07d1c5d", "3853822a-732e-40a7-8bdd-98d534f71f9f", "6d361ed9-cfa2-4980-8e5f-4aa7336cddfa"),
      ],
    },
    {
      title: "Cross product, area and moment",
      goal: "Use a × b for areas, for a vector at right angles to two others, and for moments.",
      recall: [
        ask("Unit arrows", r`What is $\hat i\times\hat j$? And $\hat j\times\hat i$?`, r`$\hat k$ and $-\hat k$.`, undefined, after(upright([3, 0, 0], [0, 3, 0], ["i", "j", "k"]))),
        ask("Same direction", r`What is $\vec a\times 3\vec a$?`, "The zero vector.", undefined, flat("Two arrows along one line", [arrow(O, [2, 1], "a", { side: "nw" }), arrow(O, [6, 3], "3a", { side: "se" })])),
      ],
      basic: [
        q("8c613d06-8a57-4fdd-b44d-dd5c30c4cd95", slant([4, 1], [1, 3], ["first", "second"], false), { trap: "½√26 is the triangle, not the parallelogram." }),
        idea("Cross product", r`|\vec a\times\vec b| = |\vec a||\vec b|\sin\theta`, ["The answer is an arrow at right angles to both.", "Its length is the parallelogram area.", "The triangle is half of it.", r`$|\vec a\times\vec b|^2 + (\vec a\cdot\vec b)^2 = |\vec a|^2|\vec b|^2$.`], slant([4, 0], [1.5, 3], ["a", "b"], false)),
        q("56bfdff8-dc2c-4f48-9c46-9ac1875a5798", slant([4, 0], [1.5, 3], ["AB", "AC"], false), { trap: "Forgetting the half gives 8, and sends you to None of these." }),
        q("46c6888e-6b85-4012-944c-60db61d1e9ad", slant([4, 0], [1.5, 3], ["a", "b"], false), { trap: "Line 1 says triangle. |a × b| is the parallelogram." }),
        q("d1c8dc56-fcf5-4ccc-b3c1-e8af6a33f8db", between([2, 0], [6.06, 3.5], ["2", "7", "?"]), { faster: "|a × b| = 7 and |a||b| = 14, so sin θ = ½." }),
      ],
      build: [
        idea("Right angles to two", r`\hat n = \pm\frac{\vec a\times\vec b}{|\vec a\times\vec b|}`, ["Cross first, then divide by the length.", "Any multiple of a × b also stands on both.", "Only length 1 makes it a unit vector."], upright([3, 0, 0], [1, 3, 0], ["a", "b", "a × b"])),
        q("b60f495b-8969-4983-9278-05af6ef8d00e", upright([3, 0, 0], [1.5, 3, 0], ["first", "second", "?"]), { faster: "Dot each option with both vectors. Only the first gives 0 twice." }),
        q("2a0ba1f7-a89a-4722-bc8a-7418c7f73018", { faster: "α × β is along (1, −1, −1). Then γ·δ = 10 gives the multiple −2." }),
        q("c2dde489-5683-4e6f-b661-8b2fabd62b76", upright([3, 0, 0], [2.6, 1.5, 0], ["b", "c", "a"]), { trap: "|b × c| is sin 30° = ½, so double it. −2(b × c) also works, but is not an option." }),
        q("5467b627-f5fe-43da-b2c5-e131884e14dc", between([4, 0], [-1, 3], ["a", "b", "sin θ"]), { trap: "Sine uses the cross product. The dot product would give cosine." }),
      ],
      exam: [
        idea("Moment of a force", r`\vec M = \vec r\times\vec F`, ["r runs FROM the point we turn about TO the force.", "r first, then F. Swapping changes the sign.", r`M is at right angles to F, so $\vec M\cdot\vec F = 0$.`], turning("O", "P")),
        q("20886e44-e7f6-4075-bee4-904c75029793", turning("B", "A"), { faster: "The moment is at 90° to F: 32 + 16λ = 0, so λ = −2." }),
        q("b6768bdf-d82a-444e-abcc-4388f2f95fc9", turning("O", "P"), { faster: "Test M·F = 0 with F = (3, 0, 1). Only (−3, 11, 9) passes." }),
        challenge("fdede7ec-e9de-40f0-9b05-ae48f81fc926", parts([2, 2, 3], "a"), { faster: "Try a = i: the sum is 0 + 1 + 1 = 2. Only 2|a|² gives 2." }),
      ],
      close: [
        wrong("Half for the triangle", r`Triangle area $= |\vec a\times\vec b|$`, r`Triangle area $= \frac12|\vec a\times\vec b|$.`, slant([4, 0], [1.5, 3], ["a", "b"], false)),
        recap("Cross length is the parallelogram area.", "a × b stands on both a and b.", "Divide by the length for a unit vector.", "Moment is r cross F, in that order."),
        ...homework("50ec4797-d961-44e3-bc2a-f866aa9e95ef", "e3f7b99f-1721-4e19-a674-58538f43a82a", "eeade996-18a0-4f82-864b-4a4831c6ae71", "3320f00a-6271-46b1-8156-6d447c820712", "3da05cd8-adbc-4ef7-bbd1-b60d37b4834c"),
      ],
    },
    {
      title: "Combinations and triple products",
      goal: "Cross two combinations, test three vectors for one plane, and open a triple product.",
      recall: [
        ask("Itself", r`What is $\vec a\times\vec a$?`, "The zero vector.", undefined, flat("Two arrows on top of each other", [arrow(O, [5, 2], "a", { side: "nw" }), arrow(O, [5, 2], "a", { side: "se" })])),
        ask("Swap", r`Write $\vec b\times\vec a$ using $\vec a\times\vec b$.`, r`$-\,\vec a\times\vec b$.`, undefined, upright([3, 0, 0], [1.5, 3, 0], ["a", "b", "a × b"])),
      ],
      basic: [
        q("8f4e3041-d0ac-4896-888b-0c3e8edf2416", slant([4, 0], [1.5, 3], ["a", "b", "a + b", "a − b"]), { faster: "Take a = i, b = j: (i − j) × (i + j) = 2k." }),
        idea("Cross two combinations", r`(p\vec a + q\vec b)\times(r\vec a + s\vec b) = (ps - qr)\,\vec a\times\vec b`, [r`$\vec a\times\vec a$ and $\vec b\times\vec b$ vanish.`, "Area of the new shape is |ps − qr| times the old one."], slant([4, 0], [1.5, 3], ["a", "b"], false)),
        q("6b1414ce-c38a-44c6-9d8c-d8dd4721de14", slant([4, 0], [2, 3.46], ["a", "b", "q", "p"]), { trap: "p × q is 2(a × b). Do not stop at |a × b|." }),
        q("e53ed6cf-dda1-4e57-ad8c-41793df0cacd", slant([4, 0], [3.46, 2], ["a", "b"], false), { trap: "|a × b| is sin 30° = ½, not 1. Taking it as 1 gives 8." }),
        q("69e54220-acb9-4aab-a8cb-b2f1c66a00b5", flat("Three arrows with a + 2b + 3c back to the start", [arrow(O, [2, 0], "2b", { side: "s" }), arrow([2, 0], [2, 3], "3c", { side: "e" }), arrow([2, 3], O, "a", { side: "w" })]), { faster: "Take b = i, c = j, a = −2i − 3j. The sum is 6k and b × c is k." }),
      ],
      build: [
        idea("Scalar triple product", r`[\vec a\,\vec b\,\vec c] = \vec a\cdot(\vec b\times\vec c)`, ["It is the determinant of the nine parts.", "Its size is the volume of the slanted box.", "It is 0 when the three lie in one plane.", "Swapping two changes the sign."], slantBox([3, 0, 0], [0, 4, 0], [1, 1, 3], ["b", "c", "a"])),
        q("33491eff-866f-48f8-9244-f982244f9ed8", flatThree, { trap: "The determinant is 7p + 7 = 0, so p is −1. A lost sign gives 1." }),
        q("83d1a007-7a25-4a6a-ae4c-19d5909a0ebd", flatThree, { trap: "Length gives m² + n² = 5. m can be plus or minus 2." }),
        q("008d83b0-4c86-4ce4-883e-b581ba8e077a", flatThree, { faster: "Take b + c away from a + b + c. Then a sits twice, so the value is 0." }),
      ],
      exam: [
        idea("Vector triple product", r`\vec a\times(\vec b\times\vec c) = (\vec a\cdot\vec c)\,\vec b - (\vec a\cdot\vec b)\,\vec c`, ["The answer lies in the plane of the two inside the bracket.", "It is at right angles to the one outside.", "Moving the bracket changes the answer."], upright([3, 0, 0], [1, 3, 0], ["b", "c", "b × c"])),
        q("25f2290d-6934-4b16-b0ae-5823382a12f5", square([4, 0], [0, 4], ["a", "b"]), { faster: "Take a = i, b = j: (i + j) × k = i − j, which is a − b." }),
        q("46bb7542-65b2-403c-a2bd-1c781f17be31", upright([3, 0, 0], [1, 3, 0], ["a", "b", "a × b"]), { trap: "d stands on a × b and on c. Standing on a × b puts it in the plane of a, b." }),
        q("a5282353-fda4-4815-9c19-3b3931d41fbd", { trap: "A dot gives a number, and a number cannot be dotted or crossed again." }),
        challenge("1e105bf4-6fe7-4360-8790-549fa1002546", after(space("Three arrows at right angles to each other", [arrow([0, 0, 0], [3, 0, 0], "a", { side: "w" }), arrow([0, 0, 0], [0, 2, 0], "b"), arrow([0, 0, 0], [0, 0, 3], "c", { side: "w" })])), { faster: "Lengths: c = ab and a = bc, so b = 1 and a = c." }),
      ],
      close: [
        wrong("Moving the bracket", r`$\vec a\times(\vec b\times\vec c) = (\vec a\times\vec b)\times\vec c$`, "Not equal. Try a = i, b = i, c = j: left is −j, right is zero.", upright([3, 0, 0], [1, 3, 0], ["a", "b", "a × b"])),
        recap("Only ps − qr is left in a × b form.", "Coplanar means triple product 0.", "Open a × (b × c) with BAC minus CAB.", "Check: number or arrow?"),
        ...homework("80fa4454-cd3a-413f-b641-4f0da082c75b", "7fca7b8c-ec59-462f-8bb5-016b95f28f98", "73cfe5d8-0f99-4cef-99b1-e5473a685edc", "d7ab42e8-647c-4f4a-ab41-f10571332818"),
      ],
    },
  ],
);
