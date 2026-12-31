import { figure, line, poly, rightAngle, sector, words, circle, box, areas } from "../figures";
import { plan, shape } from "../geometry";
import { equalCoins, halfCircles, rhombus, sectorOf, segmentCut, tangentRing } from "../mensurationFigures";
import { withAnswer as after } from "../pictures";
import { triangleABC, triangleCircle } from "../triangleFigures";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;
type P = [number, number];
const tri = (a: number, b: number, c: number, says: [string, string, string], extra: { right?: boolean; foot?: "altitude" | "median"; footSays?: [string, string, string]; medial?: boolean } = {}) =>
  triangleABC({ sides: [a, b, c], says, ...extra });
const rect = (l: number, b: number, says = [`${l}`, `${b}`]) => shape(`A rectangle ${says.join(" by ")}.`, [[0, 0], [l, 0], [l, b], [0, b]], says);
/** A rectangle with a border of one width inside it. */
const border = (l: number, b: number, w: number, says: [string, string], inner: string) =>
  shape(`A rectangle ${says.join(" by ")} with a border inside it.`, [[0, 0], [l, 0], [l, b], [0, b]], says, (at) => [
    poly([at(w, w), at(l - w, w), at(l - w, b - w), at(w, b - w)], { fill: 1, step: 1 }),
    words(...at(l / 2, b / 2), inner, { step: 1 }),
  ]);
const trap = (a: number, b: number, h: number, says: [string, string, string]) =>
  shape(`A trapezium with parallel sides ${says[0]} and ${says[1]}, height ${says[2]}.`, [[0, 0], [b, 0], [(b + a) / 2, h], [(b - a) / 2, h]], [says[1], "", says[0]], (at) => [
    line(at((b - a) / 2, 0), at((b - a) / 2, h), { dashed: true, step: 1 }),
    rightAngle(at((b - a) / 2, 0), at(b, 0), at((b - a) / 2, h), { step: 1 }),
    words(at((b - a) / 2, 0)[0] + 10, at(0, h / 2)[1], says[2], { side: "start", step: 1 }),
  ]);
/** A circle with one radius named. */
const disc = (says: string, turn = 1) =>
  figure(
    `A circle of radius ${says}.`,
    208,
    circle(120, 104, 96, turn < 1 ? {} : { fill: 0 }),
    turn < 1 ? sector(120, 104, 96, 0, turn, { fill: 0, step: 1 }) : [],
    line([120, 104], [216, 104], { step: 1 }),
    words(226, 104, says, { side: "start", bold: true, step: 1 }),
  );
/** A ring between two circles: the two radii. */
const ring = (big: number, small: number, says: [string, string]) =>
  figure(
    `A ring: an inside circle of radius ${says[1]} and an outside circle of radius ${says[0]}.`,
    216,
    circle(140, 108, 100, { fill: 0 }),
    circle(140, 108, (100 * small) / big, { fill: 1, step: 1 }),
    line([140, 108], [240, 108], { step: 2 }),
    line([140, 108], [140, 108 - (100 * small) / big], { step: 1 }),
    words(252, 108, says[0], { side: "start", bold: true, step: 2 }),
    words(252, 52, `inside ${says[1]}`, { side: "start", step: 1 }),
  );
/** A wheel that rolls one full turn. */
const rolling = (says: string) =>
  figure(
    `A wheel rolls once along the ground and covers ${says}, the length of its rim.`,
    176,
    line([4, 130], [556, 130]),
    { ...circle(470, 66, 63.7, { fill: 0, step: 1 }), away: [-400, 0] as P },
    line([70, 142], [470, 142], { step: 2 }),
    words(270, 160, says, { bold: true, step: 2 }),
  );
const ringPoints = (n: number): P[] => Array.from({ length: n }, (_, i) => [1 + Math.sin((2 * Math.PI * (i + 0.5)) / n), 1 - Math.cos((2 * Math.PI * (i + 0.5)) / n)]);
/** A regular shape of 3 or 4 sides inside a circle. */
const inCircle = (n: 3 | 4, says: string) =>
  plan(
    `A regular shape with ${n} sides in a circle.`,
    2,
    2,
    (at, k) => {
      const points = ringPoints(n).map(([x, y]) => at(x, y));
      return [
        circle(...at(1, 1), k),
        poly(points, { fill: 0, step: 1 }),
        line(at(1, 1), points[0], { step: 2 }),
        says ? words(at(2, 0)[0] + 16, at(0, 1)[1], says, { side: "start", bold: true, step: 2 }) : [],
      ];
    },
    { left: 80, right: 80, up: 10, down: 16 },
  );
/** A square with the biggest circle inside it. */
const circleInSquare = (side: string, radius: string) =>
  figure(
    `A square of side ${side} with the biggest circle inside it.`,
    224,
    box(100, 4, 190, 190, { fill: 0 }),
    circle(195, 99, 95, { fill: 1, step: 1 }),
    line([195, 99], [290, 99], { step: 2 }),
    words(195, 210, side, { bold: true }),
    words(302, 99, radius, { side: "start", step: 2 }),
  );
/** Corners cut off a square: an eight sided shape, to scale. */
const octagon = (side: string, edge: string) =>
  plan(`A square with its corners cut away, leaving an eight sided shape with equal sides.`, 4, 4, (at) => {
    const c = 4 / (2 + Math.SQRT2);
    const pts: P[] = [[c, 0], [4 - c, 0], [4, c], [4, 4 - c], [4 - c, 4], [c, 4], [0, 4 - c], [0, c]];
    return [
      poly([at(0, 0), at(4, 0), at(4, 4), at(0, 4)], { dashed: true }),
      poly(pts.map(([x, y]) => at(x, y)), { fill: 0, step: 1 }),
      words(at(2, 0)[0], at(2, 0)[1] + 18, edge, { bold: true, step: 1 }),
      words(at(4, 0)[0] + 14, at(4, 2)[1], side, { side: "start", bold: true }),
    ];
  }, { left: 80, right: 80, up: 10, down: 36 });
/** A square standing on one side of an equal sided triangle. */
const squareInTriangle = (says: [string, string]) =>
  plan(`An equal sided triangle of side ${says[0]} with the biggest square standing on its base.`, 1, Math.sqrt(3) / 2, (at) => {
    const s = 2 * Math.sqrt(3) - 3;
    const x = (1 - s) / 2;
    return [
      poly([at(0, 0), at(1, 0), at(0.5, Math.sqrt(3) / 2)]),
      poly([at(x, 0), at(1 - x, 0), at(1 - x, s), at(x, s)], { fill: 0, step: 1 }),
      words(at(0.5, 0)[0], at(0, 0)[1] + 18, says[0], { bold: true }),
      words(...at(0.5, s / 2), says[1], { bold: true, step: 2 }),
    ];
  });
/** A circle in a quarter circle, to scale: it touches both straight sides and the curve. */
const quarterWithCircle = figure(
  "A quarter circle of radius R with a circle of radius r inside it, touching both straight sides and the curve.",
  236,
  poly([[120, 216], ...Array.from({ length: 41 }, (_, i): P => [120 + 200 * Math.sin((Math.PI / 2) * (i / 40)), 216 - 200 * Math.cos((Math.PI / 2) * (i / 40))])]),
  circle(120 + 200 / (1 + Math.SQRT2), 216 - 200 / (1 + Math.SQRT2), 200 / (1 + Math.SQRT2), { fill: 0, step: 1 }),
  line([120, 216], [120 + 200 / (1 + Math.SQRT2), 216 - 200 / (1 + Math.SQRT2)], { dashed: true, step: 2 }),
  words(182, 190, "r√2", { side: "start", step: 2 }),
  words(330, 130, "R", { side: "start", bold: true }),
);

/** A triangle, a square and a circle that all have an edge of 12, drawn to one scale. */
const shapesSameEdge = figure(
  "A triangle, a square and a circle, each with an edge of 12, drawn to one scale.",
  200,
  poly([[40, 150], [160, 150], [100, 150 - 60 * Math.sqrt(3)]], { fill: 0, step: 1 }),
  box(230, 60, 90, 90, { fill: 1, step: 2 }),
  circle(440, 92, 57.3, { fill: 2, step: 3 }),
  words(100, 176, "T", { bold: true, step: 1 }),
  words(275, 176, "S", { bold: true, step: 2 }),
  words(440, 176, "C", { bold: true, step: 3 }),
);

/** CDS Mensuration 2D. From /notes/cds-maths/mensuration-2d and the past questions. */
export const CDS_MENSURATION_2D = chapter(
  { exam: "CDS", subject: "Elementary Mathematics", chapter: "Mensuration 2D", slug: "cds-mensuration-2d" },
  [
    {
      title: "Areas of triangles from the sides",
      goal: "Find the area of any triangle when its three sides are known.",
      recall: [
        ask("Right triangle", "Short sides 6 and 8, a right angle between them. The area?", "24.", undefined, after(tri(10, 8, 6, ["10", "8", "6"], { right: true }))),
        ask("Half the edge", "Sides 5, 6 and 7. Half of the perimeter?", "9."),
      ],
      basic: [
        ask("Which height?", "A triangle has base 10 and height 4. Its area?", "20.", "Half of base × height.", after(tri(10, Math.hypot(4, 3), Math.hypot(4, 7), ["10", "", ""], { foot: "altitude", footSays: ["", "", "4"] }))),
        idea("Three sides only", r`\text{Area} = \sqrt{s(s-a)(s-b)(s-c)}, \quad s = \tfrac{a+b+c}{2}`, ["This is Heron's formula.", "First test the sides for a right triangle.", "Then pair the factors to take the root."], tri(7, 6, 5, ["7", "6", "5"])),
        q("6960c136-88df-4573-b9f0-ba71bff8b156", after(tri(13, 12, 5, ["13", "12", "5"], { right: true })), { faster: "5, 12, 13 is a right triangle: half of 5 × 12." }),
        q("ccecb24f-9755-48fd-a036-20eea59b77d1", tri(7, 6, 5, ["7", "6", "5"]), { faster: r`$\sqrt{216}$ lies above $14.5$, and $14.7^2 = 216.09$.` }),
      ],
      build: [
        ask("Find the third side", "Two sides are 40 and 41. The perimeter is 90. The third side?", "9.", "90 − 81 = 9."),
        idea("Known triples", r`3,4,5 \quad 5,12,13 \quad 8,15,17 \quad 9,40,41`, ["In a right triangle the area is half the two short sides.", "Multiples of a triple are right too."], tri(13, 12, 5, ["13", "12", "5"], { right: true })),
        q("75195bfb-56c3-4519-88e1-164d956f0759", after(tri(41, 40, 9, ["41", "40", "9"], { right: true })), { faster: "9, 40, 41 is a triple, so half of 9 × 40." }),
        q("a5e2c239-21aa-4f54-937a-428162d37567", after(tri(61, 60, 11, ["61", "60", "11"], { right: true, medial: true })), { trap: "165 is half the triangle. Joining mid points leaves a quarter." }),
        q("7401a768-5ef5-4820-bd45-ffdb0e843eae", after(tri(6, 4, 4, ["6", "4", "4"], { foot: "altitude", footSays: ["3", "3", "√7"] })), { trap: "8 takes the two 4s as base and height. The angle between them is not 90°." }),
        q("19ee9149-8263-4a8d-a0f7-ead5fe876f0f", tri(51, 37, 20, ["51", "37", "20"]), { faster: r`$54 \times 3 = 81 \times 2$ and $17 \times 34 = 17^2 \times 2$. Root: $9 \times 17 \times 2$.` }),
      ],
      exam: [
        idea("Sides hidden in sums", r`s - a = \tfrac{(b + c - a)}{2}`, ["Two sides added: add all three sums, then halve.", r`"$b + c$ is more than $a$ by 10" gives $s - a = 5$.`], tri(6.1, 1.1, 6, ["a", "b", "c"])),
        q("a7e54b89-5bfa-40a6-b51e-948796dc9113", { faster: "The last three numbers must add to the first: 21 + 9 + 7 = 37." }),
        q("5d1944cb-a74d-4776-be84-2e317f3ca2e7", after(tri(6, 6.1, 1.1, ["6", "6.1", "1.1"], { right: true })), { trap: "33 loses the decimal point: half of 1.1 × 6 is 3.3." }),
        q("b21d1d66-55c7-45b5-b0cb-711a99d5c797", { faster: r`Halves of 72, 10, 8 give $s-a, s-b, s-c$: 36, 5, 4. Then $s = 45$.` }),
        q("41d7cd7a-7000-43ba-a748-e2d3bb6b41dc", tri(41, 28, 15, ["x + 26", "x + 13", "x"]), { faster: r`Try $x = 15$: $\sqrt{42 \times 27 \times 14 \times 1} = 126$.` }),
        challenge("73732c75-de06-4dfa-909f-e0d11e534218", after(tri(7, Math.hypot(3, 4), Math.hypot(4, 4), ["b + c", "", ""], { foot: "altitude", footSays: ["c", "b", "a"] })), { faster: "Drop a height a: it splits the base into b and c." }),
      ],
      close: [
        wrong("Two sides are not base and height", r`Sides 4, 4, 6: area $= \tfrac12 \times 4 \times 4 = 8$`, r`Only a right angle allows that. Here the area is $3\sqrt{7}$.`, tri(6, 4, 4, ["6", "4", "4"])),
        recap("Test for a right triangle first.", "Else use Heron with s = half the perimeter.", "Mid point triangle: a quarter of the area.", "Sums of sides give s − a, s − b, s − c."),
        ...homework("be04f7b3-40c4-45c1-9c4a-3f0c5e521efa", "a1750339-3724-4086-89a3-fe2c82f5b230", "aedaa18c-5f67-4654-b807-f55c5d8e8609"),
      ],
    },
    {
      title: "Angles, equal sides and the circle inside",
      goal: "Use two sides and an angle, the equal sided triangle and the inside circle.",
      recall: [
        ask("Sines", "sin 30°, sin 60° and sin 90°?", r`$\tfrac12$, $\tfrac{\sqrt3}{2}$ and 1.`),
        ask("Heights", "An equal sided triangle has side 2. Its height?", r`$\sqrt3$.`, undefined, after(tri(2, 2, 2, ["2", "2", "2"], { foot: "altitude", footSays: ["1", "1", "√3"] }))),
      ],
      basic: [
        ask("Angle 90", "Two sides 6 and 8 with 90° between them. The area? And with 30°?", "24 and 12.", "Half of 6 × 8 × the sine of the angle."),
        idea("Two sides and the angle", r`\text{Area} = \tfrac12\, ab \sin C`, ["C is the angle between a and b.", r`Parallelogram: $ab \sin C$, with no half.`], tri(8, 7, 6, ["a", "b", "c"])),
        q("1f758fb5-011f-40ec-ad01-5e6dcbe7e812", after(tri(8, Math.sqrt(52), 6, ["8", "", "6"], { foot: "altitude" })), { trap: r`$24\sqrt3$ is $ab \sin C$. That is a parallelogram.` }),
        q("5e3230b9-adfe-4e68-a16f-a6b739ed968d", tri(Math.sqrt(193 - 84 * Math.sqrt(3)), 12, 7, ["", "12", "7"]), { trap: "42 forgets sin 30°." }),
        q("68948033-bdce-4d18-a925-4c4ae1cd93aa", { trap: r`$40\sqrt3$ uses $\cos 30^\circ$. $\sin 150^\circ = \sin 30^\circ$.` }),
      ],
      build: [
        ask("Median", "All sides are 2. How long is the line from a corner to the middle of the far side?", r`$\sqrt3$.`),
        idea("Equal sided triangle", r`h = \tfrac{\sqrt3}{2}a, \quad \text{Area} = \tfrac{\sqrt3}{4}a^2 = \tfrac{h^2}{\sqrt3}`, ["Median, height and bisector are one line.", "Small equal triangles: side 3 times means area 9 times."], tri(2, 2, 2, ["a", "a", "a"], { foot: "altitude", footSays: ["", "", "h"] })),
        q("eb527484-17db-4278-98b8-793b9a52c443", { faster: r`Side 2 has median $\sqrt3$ and area $\sqrt3$. Only $\tfrac{\sqrt3 l^2}{3}$ fits.` }),
        q("69e5494b-7e15-423c-9fe4-8a7f9c8c194c", after(tri(18, 18, 18, ["18", "18", "18"], { foot: "altitude", footSays: ["", "", "h"] })), { trap: "18 cm is the side. The question asks the height." }),
        idea("The circle inside", r`r = \frac{\text{Area}}{s}`, ["Right triangle: r = (a + b − c) ÷ 2.", r`Equal sided: $r = \dfrac{a}{2\sqrt3}$, one third of the height.`], triangleCircle([10, 8, 6], "inside", "r")),
        q("eab4b030-06d7-4ea8-98cf-25b21ae87859", after(triangleCircle([8.5, 7.5, 4], "inside", "1.5")), { faster: "4, 7.5, 8.5 is right. So r = (4 + 7.5 − 8.5) ÷ 2." }),
        q("e8709567-57e0-488d-9d05-43a1ee14a329", after(triangleCircle([20, 16, 12], "inside", "4")), { faster: "3, 4, 5 has r = 1, so 12, 16, 20 has r = 4." }),
      ],
      exam: [
        q("994e41d5-f6f8-4c5a-838c-092e4a3a5caf", after(triangleCircle([1, 1, 1], "inside", "2")), { faster: r`Height $= 3r = 6$. Area $= h^2 \div \sqrt3 = 12\sqrt3$.` }),
        q("548e9506-946f-48c9-8382-ac67ca980e72", triangleCircle([1, 1, 1], "inside"), { trap: r`Use $r = \tfrac{a}{2\sqrt3} = 1$. $\tfrac{a}{\sqrt3}$ is the circle round the corners.` }),
        q("6093bbaf-9600-4574-995f-a9ac329267ca", after(tri(10, Math.sqrt(80), Math.sqrt(20), ["10", "", ""], { foot: "altitude", footSays: ["", "", "4"], right: true })), { faster: "The long side is twice R, so 10. Half of 10 × 4." }),
        challenge("48d08000-8f39-418f-9b42-6b4133627f6d", { faster: r`Take $l = 6$: $r = \sqrt3$, square $= 2r^2 = 6 = l^2 \div 6$.` }),
      ],
      close: [
        wrong("The angle must be between", r`Any angle goes into $\tfrac12 ab \sin C$`, "C must sit between the two sides a and b.", tri(8, 7, 6, ["a", "b", "c"])),
        recap("Half of a × b × sine of the angle between.", "Equal sided: area = √3 a² ÷ 4.", "Circle inside: r = Area ÷ s.", "Right triangle: r = (a + b − c) ÷ 2."),
        ...homework("32760d68-1681-4963-b073-72dc9ba2e768", "bd840688-188f-4785-bd73-7b8fa1a92a11", "c555dbd1-2213-483c-8d16-68d637c60d17", "d9a49dfd-5a47-4ec3-831b-53c41780b6b0"),
      ],
    },
    {
      title: "Rectangles, rhombus and trapezium",
      goal: "Use the four sided shapes: borders, diagonals and parallel sides.",
      recall: [
        ask("Rectangle", "A rectangle is 8 by 5. Its area and perimeter?", "40 and 26.", undefined, rect(8, 5)),
        ask("Diagonal", "A rectangle is 3 by 4. Its diagonal?", "5."),
      ],
      basic: [
        ask("Same edge", "A 6 by 6 square and an 8 by 4 rectangle. Same perimeter. Which has more area?", "The square: 36 against 32.", undefined, after(areas([["36", 6, 6, "6", "6"], ["32", 8, 4, "8", "4"]], "true shape"))),
        idea("Rectangle and square", r`A = lb, \quad P = 2(l+b), \quad \text{square} = \tfrac{d^2}{2}`, ["d is the diagonal of the square.", "Sum and product of sides give the two sides."], rect(8, 5, ["l", "b"])),
        q("4861051e-8275-48ac-8a27-cf4d7f46fd61", after(rect(4, 1)), { faster: "Try 4 for the length: the other side is 1, and the area is 4." }),
        q("18b0e990-da0c-442b-90ff-4ea8f5e8854d", { trap: r`$d^2 = 50$ gives the diagonal $5\sqrt2$. The side is 5.` }),
        q("073c3adb-66c5-4fc2-9cd0-4bef6fb0f4fd", after(areas([["new", 11.5, 11.5, "11.5", "11.5"], ["old", 3.5, 3.5, "3.5", "3.5"]], "true shape")), { faster: r`Try 3.5: $11.5^2 - 3.5^2 = 15 \times 8 = 120$.` }),
      ],
      build: [
        ask("Cross the middle", "A rhombus has diagonals 6 and 8. Its side?", "5.", "The halves are 3 and 4, at right angles.", after(rhombus(8, 6, ["8", "6", "5"]))),
        idea("Rhombus", r`\text{Area} = \tfrac12 d_1 d_2, \quad d_1^2 + d_2^2 = 4a^2`, ["The diagonals cut each other in half at 90°.", "a is the side."], rhombus(8, 6, ["d1", "d2", "a"])),
        q("821fe9ab-9df0-4790-8e97-2f6f52ff6ebb", after(rhombus(48, 14, ["48", "14", "25"])), { trap: "Halve both diagonals. With whole ones the side is 50 and you get 200." }),
        q("c41ff357-0ef6-428d-bcf0-1a7d1781c65f", rhombus(80, 18, ["d₁", "d₂", "a"]), { faster: r`$4a^2 = 98^2 - 4 \times 720 = 6724 = 82^2$, so $4a = 164$.` }),
        q("a0b2140e-20b3-442a-802c-a6c5afda2930", after(rhombus(40, 30, ["40", "30", "25"])), { faster: "Half diagonal 20 and side 25 make 15, 20, 25." }),
        idea("Borders and paths", r`\text{Border} = \text{outer} - \text{inner}`, ["A border of width w takes 2w off the length and breadth.", "A path outside adds 2w to the length and breadth."], border(12, 8, 1.5, ["l", "b"], "inner")),
        q("c9df67a4-6584-4714-a994-b32ff56037f3", after(border(12, 6, 0.5, ["12 ft", "6 ft"], "11 × 5")), { trap: "6 inches is half a foot, and it comes off both ends." }),
      ],
      exam: [
        q("103550d0-3e0e-4350-9f18-c2e5898be1f8", after(border(22, 12, 1, ["22", "12"], "20 × 10")), { trap: "1 m once, not twice, gives 15.5%." }),
        idea("Trapezium", r`\text{Area} = \tfrac12 (p+q)\, h`, ["p and q are the parallel sides.", "Equal slant sides: each sticks out (q − p) ÷ 2."], trap(5, 8, 4, ["p", "q", "h"])),
        q("ec7eedd9-7a02-433e-9913-87cc43a7bf3a", after(trap(21, 29, 7.5, ["21", "29", "7.5"])), { trap: "375 forgets the half.", faster: "Overhang 4 and slant 8.5 give height 7.5." }),
        q("f66caa58-5b7f-454f-80a0-c9548e18b140", after(rhombus(8, 6, ["8", "6", "5"])), { trap: "48 is the product of the diagonals without the half.", faster: "Diagonals 8, 6: side 5, and 20 = 14 + 6. Area 24." }),
        challenge("f21030fc-21e7-4f66-a1ae-c338beb7e3c3", shape("A trapezium ABCD with AB 4 on top, CD 7 below, sides 3 and 2.", [[0, 0], [7, 0], [4.666667, 1.885618], [0.666667, 1.885618]], ["7", "3", "4", "2"])),
      ],
      close: [
        wrong("A path on one side only", "A 1 m path round a 20 by 10 plot: outer is 21 by 11", "It adds 1 m at both ends: outer is 22 by 12.", border(22, 12, 1, ["22", "12"], "20 × 10")),
        recap("Square and rectangle, same edge: square is bigger.", "Rhombus area = half the diagonals multiplied.", "A border takes twice its width from each side.", "Trapezium = half the sum of the parallel sides × height."),
        ...homework("6b118cf0-4128-4202-9d44-35195134e07f", "3a07c9ed-dc50-4048-8203-896c0cbdd336", "2505fc97-7661-4a85-bf9d-d61bf80c4bce", "c9b8cba0-1a06-461f-8892-2c1513e81143", "9ae62b26-f4fc-4c2b-9393-4202db401793"),
      ],
    },
    {
      title: "Circles, wheels and rings",
      goal: "Use the rim of a circle for wheels and the area of a circle for rings.",
      recall: [
        ask("Rim", r`Radius 7 and $\pi = \tfrac{22}{7}$. The circumference?`, "44.", undefined, disc("7")),
        ask("Inside", "The same circle. Its area?", "154."),
      ],
      basic: [
        ask("One turn", "A wheel is 44 cm round. How far does it go in 10 turns?", "440 cm.", undefined, after(rolling("44 cm"))),
        idea("The circle", r`C = 2\pi r = \pi d, \quad A = \pi r^2`, ["One turn of a wheel covers one circumference.", r`Turns $= \dfrac{\text{distance}}{\pi d}$.`], rolling("2πr")),
        q("81ef4c6c-7379-41b7-885e-51ec58072b96", after(rolling("2.2 m")), { faster: "One turn is 220 cm = 2.2 m. So 11,000 ÷ 2.2." }),
        q("aae9bbbe-832a-489b-be8e-0e7019f5b230", after(disc("35 cm")), { trap: "70 cm is the diameter." }),
        q("c12f00b1-2479-4e84-a7e4-21ba372844a9", after(disc("3.92")), { faster: r`$\pi d - d = \tfrac{15d}{7} = 16.8$.` }),
        q("a15ff9eb-dc02-4048-ac5a-6b0881d506e9", after(halfCircles(14, [[0, 14, "up"]], ["70", "70"])), { trap: "The edge of a half circle includes the diameter: πr + 2r." }),
      ],
      build: [
        ask("Make a ring", "Circles of radius 5 and 3 share a centre. The area between them?", "16π.", "25π − 9π.", after(ring(5, 3, ["5", "3"]))),
        idea("The ring", r`\pi(R^2 - r^2) = \pi(R+r)(R-r)`, ["A path round a circle makes a ring.", "A chord of the big circle touching the small one: the ring is π × (half chord)²."], tangentRing(5, 3, "2c")),
        q("db369a90-3cd8-48f9-a126-3ffb71eb2584", after(ring(14, 7, ["14", "7"])), { trap: "154 is the small circle and 616 the big one." }),
        q("78abe2d3-0ff1-49d8-ba08-696fdbac2674", after(ring(17, 12, ["17", "12"])), { trap: "149π adds 5 to the area. Add 5 to the radius." }),
        q("2f367617-4ddc-4918-b74e-989488795417", after(tangentRing(25, 24, "14")), { faster: r`Half chord 7: ring $= \pi \times 7^2 = 154$.` }),
      ],
      exam: [
        q("506d25e4-c1b9-492f-8413-65735cf1010e", after(rolling("0.8π m")), { faster: "66 km an hour is 1100 m a minute." }),
        q("eb4594c4-b5c7-41db-8f3e-6c7247daffe0", { trap: "The second wheel is 1 m further out: the radius is 51 m." }),
        q("27b6800e-4b68-4e56-a4e4-73b3f80bc40f", after(ring(115, 100, ["1.15", "1"])), { faster: r`$1.15^2 = 1.3225$.` }),
        challenge("e9dff099-be39-4bdb-9aa0-ef11c6fdbc94", figure("A circle cut into three parts of equal area by two circles inside it.", 208, circle(140, 104, 96, { fill: 0 }), circle(140, 104, 96 * Math.sqrt(2 / 3), { fill: 1, step: 2 }), circle(140, 104, 96 / Math.sqrt(3), { fill: 2, step: 1 })), { faster: r`Radii go as $\sqrt1, \sqrt2, \sqrt3$: ratios 1.41, then 1.22.` }),
      ],
      close: [
        wrong("Add to the area", "A 5 m path round a circle of radius 12 m: add 5 to the area", r`Add 5 to the radius: $\pi (17^2 - 12^2)$.`, ring(17, 12, ["17", "12"])),
        recap("Rim 2πr, area πr².", "Turns = distance ÷ rim.", "Ring = π(R² − r²).", "Half circle edge = πr + 2r."),
        ...homework("fe136762-b8ff-48ed-bacf-4d6d842f36e9", "5d4e131a-7ec3-4542-9909-72e93ae7fe30", "36dc7d18-8355-4df0-9649-c6272d62ef47", "375bf644-6b0f-4c35-9a11-7028c1c9067b", "5dcb7b09-2d10-41d3-9e97-a1d364c8e258"),
      ],
    },
    {
      title: "Arcs and sectors",
      goal: "Find an arc, its angle, its radius and the area of a slice.",
      recall: [
        ask("Part of a circle", "What part of a circle is 90°? And 60°?", "One quarter. One sixth."),
        ask("Half a rim", r`Radius 7, $\pi = \tfrac{22}{7}$. Half the circumference?`, "22.", undefined, after(sectorOf(180, "7", "22"))),
      ],
      basic: [
        ask("A slice of the rim", "A circle is 36 cm round. How long is the arc of 30°?", "3 cm.", "30° is one twelfth.", after(sectorOf(30, "r", "3 cm"))),
        idea("Arc length", r`l = \frac{\theta}{360^\circ} \times 2\pi r = r\theta`, [r`In $r\theta$ the angle is in radians.`, r`$180^\circ = \pi$ radians.`], sectorOf(120, "r", "l")),
        q("61fa214c-6eb3-4e26-bb46-bb94bed6cd0d", after(sectorOf(30, "6", "π"))),
        q("1c874529-055a-47db-bc89-daeefe7303ce", after(sectorOf(180, "7", "22"))),
        q("0b3781e6-3901-4228-a96d-ee09cc8f55ac", after(sectorOf(30, "105", "55")), { faster: "30° is one twelfth: the full rim is 660." }),
        q("a9761558-f86c-495a-8a28-f0e12c92b74a", after(sectorOf(42, "60", "44"))),
        q("55f63a22-1550-4c3c-b7b8-17756e803e68", { trap: "4 : 5 is the ratio of the angles. The radii go the other way." }),
      ],
      build: [
        ask("Slice area", "A circle has area 36. A slice of 90° has what area?", "9.", undefined, after(sectorOf(90, "r", ""))),
        idea("Sector", r`A = \frac{\theta}{360^\circ} \pi r^2 = \tfrac12 r l = \tfrac12 r^2 \theta`, ["l is the arc.", "Edge of a sector = 2r + l."], sectorOf(100, "r", "l")),
        q("5d5eaa91-3dcb-4f21-92d6-a5f9bf65267d", after(sectorOf(150, "21", "55")), { faster: r`$\tfrac12 \times 21 \times 55$.` }),
        q("73f78687-f2bd-4f4a-b092-f629cd8381e1", after(sectorOf(66.1, "5.2", "6")), { trap: "16.4 is the whole edge. Take away two radii first." }),
        q("9079dc8c-41c2-4a1d-883d-3b8a8ebae9c9", after(sectorOf(183.3, "4", "")), { faster: r`$\theta = 2A \div r^2 = 51.2 \div 16$.` }),
        q("69ce5148-68cd-4a3d-9247-659f0fd9d92f", after(sectorOf(120, "21", "")), { faster: "20 minutes is one third of the face." }),
      ],
      exam: [
        q("3a209387-4138-4c9a-a9aa-11f7caaa85c6", sectorOf(24, "15", ""), { faster: r`Full face $= 225\pi$, and $15\pi$ is one fifteenth of it.` }),
        q("9c016c57-913f-4b28-a44e-2177185f4317", after(sectorOf(340, "30", ""))),
        worked("Arc and area together", "A sector of radius 10 cm has area 60 cm². Find its arc and its edge.", [r`Use $A = \tfrac12 r l$.`, r`$60 = 5l$, so $l = 12$.`, "Edge = 10 + 10 + 12."], "Arc 12 cm, edge 32 cm.", sectorOf(68.75, "10", "12")),
        challenge("bdc41e6d-8bc6-4376-9ca9-a5f5526dc870", { faster: r`$\tfrac12 r^2 x = \tfrac12 r^2 x^2$.` }),
      ],
      close: [
        wrong("Degrees in rθ", r`Radius 6, angle 30: arc $= 6 \times 30 = 180$`, r`Change to radians: $6 \times \tfrac{\pi}{6} = \pi$.`, sectorOf(30, "6", "π")),
        recap("Arc = the angle's share of the rim.", "Sector = half of radius × arc.", "Edge of a sector = 2r + arc.", "rθ needs radians."),
        ...homework("e2a30842-7c23-4150-8e0c-45a5605babaa", "a9bb09f6-a286-4bef-8732-e97616224226", "efa8ff8d-f14b-4f63-b036-b2122c170912", "dd5ec883-1bf3-4bc3-ad51-e082daf9c4a1"),
      ],
    },
    {
      title: "Shaded parts",
      goal: "Take one shape away from another: segments, gaps and half circles.",
      recall: [
        ask("Quarter", "A circle of radius 2. The area of one quarter?", "π.", undefined, after(sectorOf(90, "2", ""))),
        ask("Triangle", "Two radii of 2 with 90° between them. The triangle's area?", "2."),
      ],
      basic: [
        ask("Cut off", "Take that triangle out of the quarter. What is left?", "π − 2.", "This part is called a segment.", after(segmentCut(90, "2"))),
        idea("Segment", r`\text{segment} = \text{sector} - \text{triangle}`, ["Minor segment: the small part cut by a chord.", "Major segment = circle − minor segment.", r`Triangle $= \tfrac12 r^2 \sin\theta$.`], segmentCut(120, "r")),
        q("10c3ae9e-1fb4-4664-8399-853df15ee2ae", after(segmentCut(90, "r")), { faster: r`Take $r = 2$: segment $\pi - 2$ and $l^2 = 8$.` }),
        q("79765c24-2153-437e-8884-04924cadb836", after(segmentCut(90, "r")), { faster: r`Minor is $\tfrac{2}{7}r^2$, circle $\tfrac{22}{7}r^2$: one part in eleven.` }),
        q("1c5efafe-80bf-4757-a957-3b0dbdb2c036", after(segmentCut(120, "2.1")), { trap: "1.91 is the triangle, not the segment." }),
      ],
      build: [
        ask("Three coins", "Three circles of radius 1 touch each other. Join the centres. Which triangle?", "Equal sided, side 2.", undefined, after(equalCoins(3, "1"))),
        idea("Gap between circles", r`\text{gap} = \text{polygon} - \text{slices}`, ["Join the centres of the circles.", "Each corner holds a slice as big as its angle.", "Three 60° slices make half a circle."], equalCoins(3, "r")),
        q("426a01e2-ee47-40f6-8465-7351b5cfe967", { trap: "Three 60° slices make half a circle, not a whole one." }),
        q("2dfc2482-88f8-4ca7-a609-c12d405f87fc", after(equalCoins(3, "3.5")), { faster: r`Gap $= r^2 \left(\sqrt3 - \tfrac{\pi}{2}\right)$ with $r = \tfrac72$.` }),
        q("7d15994d-0580-482b-a1d4-7fabbce1cf9e", after(equalCoins(4, "7")), { trap: "14 cm is the side of the square, twice the radius." }),
        q("31798c66-7715-4a11-93d9-93d96c0f1c91", { trap: r`Radii are not half sides: $r_A + r_B = 6$, $r_B + r_C = 10$.` }),
      ],
      exam: [
        idea("Half circles on a line", r`\text{area of half circle} = \tfrac12 \pi r^2`, ["Add the half circles that carry shade.", "Take away the white ones inside.", "Look at the figure before you add."], halfCircles(18, [[0, 18, "up"], [6, 18, "up"]], ["6", "6", "6"])),
        q("d3bede5f-87ce-4286-9b74-3a5f20b8be33", { faster: r`Radii 9, 6, 3: $\tfrac{\pi}{2}(81 - 36 + 9)$.` }),
        q("cbd972ff-60b3-49ae-8fd7-a42deaf31083", { faster: r`Shaded $8\pi$ out of $36\pi$, so $8 : 28$.` }),
        q("19b6eeb6-a398-4e3c-8ca8-20b446b4b115", after(figure("A square with two quarter circles drawn from opposite corners.", 224, box(100, 10, 200, 200), poly([...Array.from({ length: 41 }, (_, i): P => [100 + 200 * Math.sin((Math.PI / 2) * (i / 40)), 210 - 200 * Math.cos((Math.PI / 2) * (i / 40))]), ...Array.from({ length: 41 }, (_, i): P => [300 - 200 * Math.sin((Math.PI / 2) * (i / 40)), 10 + 200 * Math.cos((Math.PI / 2) * (i / 40))])], { fill: 0, step: 1 }), words(314, 110, "a", { side: "start", bold: true }))), { faster: "Two quarter circles together cover the square once, plus the overlap." }),
        challenge("415cc7e7-929d-4aa1-beb9-52eb59ad4220", { faster: r`Chord $= 2\sqrt3 h$ gives $r = 2h$: the angle is $120^\circ$.` }),
      ],
      close: [
        wrong("Sector for segment", "The segment is the slice between the two radii", "That is the sector. Take the triangle out of it.", segmentCut(90, "r")),
        recap("Segment = sector − triangle.", "Gap = joined centres − slices.", "Half circle = ½πr².", "Shaded = whole − white parts."),
        ...homework("fb1109aa-3a7b-4787-8bcd-44e228614182", "4a656859-2ae2-44f4-afa9-854316c84692", "3915c114-8f23-4d5a-955d-4f4ed4d3b284", "47f0db9c-33aa-4309-b999-0ab252598e46", "d428a093-0fe4-4b8e-b87f-ee89a86dd926"),
      ],
    },
    {
      title: "Same wire, same edge",
      goal: "Bend one length into new shapes and compare their areas.",
      recall: [
        ask("Square", "A square has perimeter 44. Its side?", "11."),
        ask("Circle", r`A circle is 44 round. Its radius? Take $\pi = \tfrac{22}{7}$.`, "7.", undefined, disc("7")),
      ],
      basic: [
        ask("Bend it", "A 44 cm wire makes a square, then a circle. Which holds more area?", "The circle: 154 against 121.", undefined, after(figure("A square of side 11 and a circle of radius 7, both of edge 44, drawn to scale.", 190, box(70, 20, 132, 132, { fill: 0, step: 1 }), circle(370, 86, 84, { fill: 1, step: 2 }), words(136, 172, "121", { bold: true, step: 1 }), words(370, 86, "154", { bold: true, step: 2 })))),
        idea("The wire keeps its length", r`\text{old perimeter} = \text{new perimeter}`, ["Semicircle edge = πr + 2r.", "Sector edge = 2r + arc."], sectorOf(150, "r", "l")),
        q("2e2847ab-8c88-4bbf-8a20-cc1cbbf4afca", { faster: r`Circle : square $= 14 : 11$, so $121 \times \tfrac{14}{11}$.` }),
        q("32892a3f-d4e8-42d5-9d09-3e2352cc23cd", { trap: "55 uses πr. A circle's rim is 2πr." }),
        q("06308b25-1083-4142-a0cf-0c49e248086d", after(tri(8, 8, 8, ["8", "8", "8"]))),
        q("f7f869bc-b379-45db-ac4b-42b718a6a20a", { trap: "The two radii are wire too: 40 + arc." }),
        q("7c5631a8-3108-4bf4-864b-65df7dad55a3", { trap: r`$\tfrac{18}{\pi}$ is for a full circle. A semicircle is $\pi r + 2r$.` }),
      ],
      build: [
        ask("Rank them", "Triangle, square, circle with one edge. Which holds most?", "The circle, then the square.", undefined, after(shapesSameEdge)),
        idea("Same edge P", r`\tfrac{\sqrt3 P^2}{36} < \tfrac{P^2}{16} < \tfrac{P^2}{4\pi}`, ["The rounder the shape, the more area.", "Circle : square = 4 : π = 14 : 11."]),
        q("3233908b-1f48-4da3-bc0d-98ba8580c7f1", { trap: "11 : 14 is square to circle." }),
        q("78e491a4-72d8-4e41-8e60-6edeca01e4da", after(shapesSameEdge)),
        q("41a44e11-3ee1-4036-954d-b4fa9590b119", after(tri(4, 4, 4, ["4", "4", "4"])), { faster: "Edge 12: triangle side 4, square side 3." }),
        q("19865cbc-8059-4a75-bd42-26ac15963a69", { trap: "Equal areas turn it round: the circle now has the shorter edge." }),
      ],
      exam: [
        q("637130e2-08ce-4f24-b9d5-4eccc99033a2", { faster: "Square side 12, triangle side 16: both edges are 48." }),
        q("1e09107a-6b63-4569-8916-9abc2a8694e5", after(circleInSquare("2r", "r")), { trap: r`$\tfrac{12}{\pi+4}$ is the diameter, not the radius.` }),
        worked("A wire cut in two", "A 44 cm wire is cut. One part makes a circle of radius 3.5 cm. The rest makes a square. Find its side.", ["The circle uses 2 × 22/7 × 3.5 = 22 cm.", "22 cm is left.", "Side = 22 ÷ 4."], "5.5 cm", rect(5.5, 5.5, ["5.5", "5.5"])),
      ],
      close: [
        wrong("Forget the flat side", "A wire of length L makes a semicircle: πr = L", "The diameter is wire too: πr + 2r = L.", halfCircles(2, [[0, 2, "up"]], ["r", "r"])),
        recap("The length of the wire never changes.", "Same edge: circle > square > triangle.", "Same edge: a square beats every other rectangle.", "Count every straight part of the edge."),
        ...homework("4f9b2f52-4fcd-4fe8-b9c8-31f9d2298026", "f1864f3e-00db-46a0-9998-a9ba0a29d9bb", "567ff71f-71e1-40ed-bd4e-8ed76e2269dd", "f36a2139-d337-4fe1-a67e-3b19f505b9c9", "f948b319-e9ad-48e2-a7a4-64d3fc251d08"),
      ],
    },
    {
      title: "One shape inside another",
      goal: "Find sizes of squares, circles and polygons that sit inside each other.",
      recall: [
        ask("Diagonal", "A square has side 1. Its diagonal?", r`$\sqrt2$.`),
        ask("Unit circle", "The area of a circle of radius 1?", "π."),
      ],
      basic: [
        ask("Square in a circle", "A square sits in a circle of radius 1. Its diagonal?", "2, the diameter.", undefined, after(inCircle(4, "r = 1"))),
        idea("Circle and square", r`\text{square inside} = 2r^2, \quad \text{circle inside} = \tfrac{\pi s^2}{4}`, ["Inside a circle: the diagonal is the diameter.", "Inside a square: the diameter is the side."], inCircle(4, "r")),
        q("5da39628-46e3-4341-aee2-5302ee1731ff", after(inCircle(4, "r = 1")), { trap: "4 is the square outside the disc." }),
        q("6f2f479b-1db9-4208-bc05-720cfc39d52a", after(inCircle(4, "r = 201")), { trap: "7 : 11 is square to circle." }),
        q("8e56b3c4-88d3-4e6d-b213-3133e1d5473f", { faster: r`$x = 2$ and $y = \tfrac{\pi}{4}$.` }),
        q("8b88e924-81c5-48ab-ae3b-d342f2ff04d7", after(circleInSquare("2a", "a"))),
      ],
      build: [
        ask("Triangle in a circle", "An equal sided triangle sits in a circle of radius 1. Its side?", r`$\sqrt3$.`, undefined, after(inCircle(3, "r = 1"))),
        idea("Sides in a circle", r`\text{triangle side} = r\sqrt3, \quad \text{square side} = r\sqrt2`, ["r is the radius of the circle.", "A hexagon in a circle has side r."], inCircle(3, "r")),
        q("8eea594b-a3fc-49dc-9040-4866e61b81f8", after(inCircle(3, "y"))),
        q("4cac010d-c302-4fc2-8a82-4ad51a946e2b", after(inCircle(3, "r")), { faster: r`Take $r = 1$: $x = 2$ and $y = \tfrac{3\sqrt3}{4}$.` }),
        q("03f6d9d0-9aec-42b8-8c81-803edc131a50", tri(3, 3, 3, ["3s", "3s", "3s"]), { faster: "Cut into small triangles of side s: 9 and 6." }),
        q("9d57f170-5d5f-43a1-ac94-0fd565095c0d", after(octagon("4", "side")), { faster: r`Side $= a(\sqrt2 - 1) = 4 \times 0.41$.` }),
      ],
      exam: [
        q("cd32a3ed-8577-4646-98d0-4791a26fe62d", { trap: "24/7 is one side. The question asks the perimeter." }),
        q("451a8318-2fb8-472d-9925-22a43e7f1898", after(quarterWithCircle), { faster: r`The centre is $r\sqrt2$ from the corner: $R = r\sqrt2 + r$.` }),
        challenge("0423a0d0-43a3-4458-a552-84298b49327e", after(squareInTriangle(["a", "s"])), { faster: r`$s = a(2\sqrt3 - 3)$.` }),
      ],
      close: [
        wrong("Diagonal or side?", "A square in a circle of radius r has side 2r", r`2r is its diagonal. The side is $r\sqrt2$.`, inCircle(4, "r")),
        recap("Square in a circle: diagonal = diameter.", "Triangle in a circle: side = r√3.", "Square in a right corner: side = ab ÷ (a + b).", "Octagon from a square: side = a(√2 − 1)."),
        ...homework("3d99bb4d-5e8a-40f7-a96b-128e4ff3b9b4", "8e510be4-74b1-4ec5-bcbb-39ade9efb278", "88b1f73d-465f-4039-a695-9eabe08bd3d0"),
      ],
    },
  ],
);
