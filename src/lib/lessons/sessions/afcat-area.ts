import { areas, box, circle, clock, figure, line, poly, rightAngle, sector, tiles, words } from "../figures";
import { glide, plan, shape, sides } from "../geometry";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;
type P = [number, number];
const rect = (l: number, b: number, says = [`${l}`, `${b}`]) => shape(`A rectangle ${says.join(" by ")}.`, [[0, 0], [l, 0], [l, b], [0, b]], says);
/** A rectangle with its diagonal. */
const across = (l: number, b: number, says: [string, string, string]) =>
  shape(`A rectangle ${says[0]} by ${says[1]} with its diagonal ${says[2]}.`, [[0, 0], [l, 0], [l, b], [0, b]], says.slice(0, 2), (at) => [line(at(0, 0), at(l, b), { step: 1 }), words(at(l / 2, b / 2)[0] - 14, at(l / 2, b / 2)[1] - 16, says[2], { side: "end", bold: true, step: 1 })]);
/** A path of one width inside or round a rectangle. */
const path = (l: number, b: number, w: number, inner: string) =>
  shape(`A rectangle ${l} by ${b} with a path ${w} wide inside it.`, [[0, 0], [l, 0], [l, b], [0, b]], [`${l}`, `${b}`], (at) => [poly([at(w, w), at(l - w, w), at(l - w, b - w), at(w, b - w)], { fill: 1, step: 1 }), words(...at(l / 2, b / 2), inner, { step: 1 })]);
/** A triangle with its height: base, how far along the base the top stands, how high. */
const tri = (b: number, foot: number, h: number, says: string[], high: string) =>
  shape(`A triangle: ${says.filter(Boolean).join(", ")}, height ${high}.`, [[0, 0], [b, 0], [foot, h]], says, (at) => [line(at(foot, 0), at(foot, h), { dashed: true, step: 1 }), rightAngle(at(foot, 0), at(b, 0), at(foot, h), { step: 1 }), words(at(foot, 0)[0] + 10, at(foot, h * 0.4)[1], high, { side: "start", step: 1 })]);
const right = (a: number, b: number, says: [string, string, string]) => shape(`A right triangle with sides ${says.filter(Boolean).join(", ")}.`, [[0, 0], [a, 0], [0, b]], [says[0], says[2], says[1]], (at) => [rightAngle(at(0, 0), at(a, 0), at(0, b))]);
/** Two copies of a triangle: the second moves in and makes a rectangle. */
const doubled = figure(
  "A right triangle 8 by 5, and a second one that moves in to make a rectangle 8 by 5.",
  214,
  poly([[60, 176], [316, 176], [60, 16]], { fill: 0 }),
  glide([190, 0], poly([[316, 16], [316, 176], [60, 16]], { fill: 1, step: 1 })),
  words(188, 196, "8", { bold: true }),
  words(50, 96, "5", { side: "end", bold: true }),
);
/** A slanted shape whose end moves over to make a rectangle. */
const slid = figure(
  "A parallelogram, base 10 and height 6. The corner cut from the left moves to the right and makes a rectangle.",
  200,
  poly([[190, 16], [430, 16], [370, 160], [190, 160]], { fill: 0 }),
  poly([[190, 16], [190, 160], [130, 160]], { dashed: true }),
  glide([-240, 0], poly([[430, 16], [430, 160], [370, 160]], { fill: 1, step: 1 })),
  words(310, 180, "10", { bold: true }),
  words(440, 88, "6", { side: "start", bold: true, step: 1 }),
);
const kite = (d1: number, d2: number, up = d2 / 2, says = [`${d1}`, `${d2}`]) =>
  plan(`A four sided figure whose diagonals ${says.join(" and ")} cross at right angles.`, d1, d2, (at) => [
    poly([at(0, d2 / 2), at(up === d2 / 2 ? d1 / 2 : d1 * 0.35, 0), at(d1, d2 / 2), at(up === d2 / 2 ? d1 / 2 : d1 * 0.35, d2)], { fill: 0 }),
    line(at(0, d2 / 2), at(d1, d2 / 2), { step: 1 }),
    line(at(up === d2 / 2 ? d1 / 2 : d1 * 0.35, 0), at(up === d2 / 2 ? d1 / 2 : d1 * 0.35, d2), { step: 2 }),
    words(at(d1, 0)[0] + 10, at(0, d2 / 2)[1], says[0], { side: "start", bold: true, step: 1 }),
    words(at(up === d2 / 2 ? d1 / 2 : d1 * 0.35, 0)[0], at(0, 0)[1] + 18, says[1], { bold: true, step: 2 }),
  ]);
const trap = (a: number, b: number, h: number) =>
  shape(`A trapezium with parallel sides ${a} and ${b}, height ${h}.`, [[0, 0], [b, 0], [(b + a) / 2, h], [(b - a) / 2, h]], [`${b}`, "", `${a}`], (at) => [line(at((b - a) / 2, 0), at((b - a) / 2, h), { dashed: true, step: 1 }), words(at((b - a) / 2, 0)[0] + 10, at(0, h / 2)[1], `${h}`, { side: "start", step: 1 })]);
const ringOf = (n: number, radius = 1): P[] => Array.from({ length: n }, (_, i) => [radius * (1 + Math.sin((2 * Math.PI * (i + 0.5)) / n)), radius * (1 - Math.cos((2 * Math.PI * (i + 0.5)) / n))]);
/** A regular polygon standing on one side, cut into triangles from the middle. */
const regular = (n: number, side: string, cut = true) =>
  plan(`A regular shape with ${n} sides${side ? `, each ${side}` : ""}${cut ? `, cut into ${n} triangles` : ""}.`, 2, 2, (at) => {
    const points = ringOf(n).map(([x, y]) => at(x, y));
    return [poly(points, { fill: 0 }), cut ? points.map((p, i) => line(at(1, 1), p, { step: i + 1 })) : [], side ? words(at(1, 0)[0], at(1, 1 - Math.cos(Math.PI / n))[1] + 18, side, { bold: true }) : []];
  });
const equal = (a: string, h: string) => shape(`An equal sided triangle, side ${a}, height ${h}.`, [[0, 0], [2, 0], [1, Math.sqrt(3)]], [a, a, a], (at) => [line(at(1, 0), at(1, Math.sqrt(3)), { dashed: true, step: 1 }), rightAngle(at(1, 0), at(2, 0), at(1, 1), { step: 1 }), h ? words(at(1, 0)[0] + 8, at(1, 0.5)[1], h, { side: "start", step: 1 }) : []]);
/** A circle with one radius and what else is asked of it. */
const round = (says: string, turn = 1, inner?: [size: number, says: string]) =>
  figure(
    `A circle of radius ${says}${turn < 1 ? `, ${+(turn * 360).toFixed(0)} degrees of it shaded` : ""}${inner ? `, with a circle of radius ${inner[1]} inside it` : ""}.`,
    208,
    circle(120, 104, 96, turn < 1 ? {} : { fill: 0 }),
    turn < 1 ? sector(120, 104, 96, 0, turn, { fill: 0, step: 1 }) : [],
    inner ? circle(120, 104, 96 * inner[0], { fill: 1, step: 1 }) : [],
    line([120, 104], [216, 104], { step: 1 }),
    words(226, 104, says, { side: "start", bold: true, step: 1 }),
    inner ? [line([120, 104], [120, 104 - 96 * inner[0]], { step: 2 }), words(226, 40, `inside ${inner[1]}`, { side: "start", step: 2 })] : [],
  );
/** A wheel that rolls one full turn: the ground it covers is its rim laid flat. */
const rolling = (says: string) => figure(`A wheel rolls once along the ground and covers ${says}, the length of its rim.`, 176, line([4, 130], [556, 130]), glide([-400, 0], circle(470, 66, 63.7, { fill: 0, step: 1 })), line([70, 142], [470, 142], { step: 2 }), words(270, 160, says, { bold: true, step: 2 }));
/** One shape inside another. */
const inBox = (outer: string, inside: string) => figure(`A square of side ${outer} with the largest circle inside it, radius ${inside}.`, 224, box(100, 4, 190, 190, { fill: 0 }), circle(195, 99, 95, { fill: 1, step: 1 }), line([195, 99], [290, 99], { step: 2 }), words(195, 210, outer, { bold: true }), words(302, 99, inside, { side: "start", step: 2 }));
const inCircle = (n: 3 | 4 | 6, says: string, radius: string) =>
  plan(`A regular shape with ${n} sides in a circle of radius ${radius}.`, 2, 2, (at, k) => {
    const points = ringOf(n).map(([x, y]) => at(x, y));
    return [circle(...at(1, 1), k), poly(points, { fill: 0, step: 1 }), line(at(1, 1), points[0], { step: 2 }), n === 4 ? line(at(1, 1), points[2], { dashed: true, step: 2 }) : n === 6 ? points.map((p) => line(at(1, 1), p, { step: 2 })) : [], words(at(2, 0)[0] + 12, at(0, 1.6)[1], `radius ${radius}`, { side: "start", step: 2 }), says ? words(at(2, 0)[0] + 12, at(0, 1)[1], says, { side: "start", bold: true, step: 3 }) : []];
  }, { left: 80, right: 80, up: 10, down: 16 });

/** AFCAT Area and Perimeter. From /notes/afcat-maths/area-and-perimeter, shortened. */
export const AFCAT_AREA = chapter(
  { exam: "AFCAT", subject: "Numerical Ability", chapter: "Area and Perimeter", slug: "afcat-area" },
  [
    {
      title: "Rectangles and squares",
      goal: "Area, perimeter, diagonal, and what each one is used for.",
      recall: [
        ask("Round it", "A room is 6 m by 4 m. How far is one walk round it?", "20 m.", undefined, rect(6, 4, ["6", "4"])),
        ask("Cover it", "Same room. How many 1 m tiles cover it?", "24.", undefined, after(tiles(6, 4, 1))),
      ],
      basic: [
        ask("Which one?", "Fence, carpet, wall paint, string round a box. Area or perimeter?", "Fence and string: perimeter. Carpet and paint: area.", undefined, path(20, 12, 2, "inside")),
        idea("Rectangle and square", r`A = lb \qquad P = 2(l + b)`, [r`Square: area $a^2$, perimeter $4a$.`, "Perimeter in m, area in m².", "1 m² = 10,000 cm²."], rect(12, 8)),
        q("4da4cf41-ff9c-435a-8fad-0b4d63ceb858", rect(15, 10)),
        q("64e42c6f-9fa8-4921-ab28-1ea5dd9b99b7", rect(12, 8)),
        q("245dae21-e94e-4c5f-a0d4-1ddcf4c64752", rect(7, 7, ["7", "7"])),
        q("cc5b7a1f-b976-4caf-a89e-367255f7c9de", rect(100, 50)),
        q("09015b79-2056-42b5-bcb8-5043701f723f", after(areas([["48", 8, 6, "8", "6"], ["48", 12, 4, "12", "4"]], "true shape"))),
      ],
      build: [
        ask("Corner to corner", "A rectangle is 4 by 3. How long is the diagonal?", "5.", r`$\sqrt{16 + 9} = 5$`, after(across(4, 3, ["4", "3", "5"]))),
        idea("Diagonal", r`d = \sqrt{l^2 + b^2}`, [r`Square: $d = a\sqrt 2$.`, r`So the area of a square is $\frac{d^2}{2}$.`, "Know 3-4-5, 5-12-13, 8-15-17."], across(4, 3, ["4", "3", "5"])),
        q("10b01cb6-5ceb-4cb5-8387-964262889ddd", after(across(12, 5, ["12", "5", "13"]))),
        q("b0a5bfd8-8326-4eea-be90-b4cbb92a25fd", across(5, 5, ["5", "5", "d"])),
        q("c39eed02-9dc8-40e2-a81b-097f8e67a311", across(5, 5, ["a", "a", "8"])),
        q("f8aa7c21-1f0d-477d-b438-836c6cd5eb24"),
      ],
      exam: [
        ask("Half first", "Perimeter 48, length 2 more than breadth. What is l + b?", "24: half the perimeter.", undefined, after(rect(13, 11, ["l", "b"]))),
        idea("Two facts, two sides", r`l + b = \frac P2`, ["Halve the perimeter first.", "Then use the ratio or the difference.", "Path: take the small rectangle from the big one.", "Fewest square slabs: side = HCF."], path(20, 10, 2, "16 × 6")),
        q("4bc3e6ab-fda3-48a0-8390-733d5a03a29e"),
        q("f6a83896-2f73-46a8-926d-ec69517f87bd", after(rect(75, 45))),
        q("7b8ea123-f9dd-48d9-a672-733deabd0105", after(path(20, 10, 2, "16 × 6 = 96"))),
        q("45e753b3-8686-4e35-a4e9-b6b94df0cb24", after(tiles(10.5, 3, 1.5))),
        challenge("4fc3a9fe-bf98-4bd4-9d70-2694433782a2"),
      ],
      close: [
        wrong("Halve it", "Perimeter 240, ratio 5 : 3: sides 150 and 90", "Half is 120: sides 75 and 45", rect(75, 45)),
        recap("Round: perimeter. Cover: area.", "Diagonal: Pythagoras.", "Square: d² ÷ 2.", "Half the perimeter is l + b."),
        ...homework("f7fd177d-adf0-49b1-b74d-53eb16870d5b"),
      ],
    },
    {
      title: "Triangles",
      goal: "Half base times height, right triangles, and three sides given.",
      recall: [
        ask("Rectangle", "Area of a rectangle 8 by 5?", "40.", undefined, after(rect(8, 5))),
        ask("Pythagoras", "Legs 6 and 8. The long side?", "10.", undefined, after(right(8, 6, ["8", "6", "10"]))),
      ],
      basic: [
        ask("Fold it", "Cut an 8 by 5 rectangle along its diagonal. Area of one piece?", "20: half of 40.", undefined, doubled),
        idea("Area of a triangle", r`A = \frac12 \times \text{base} \times \text{height}`, ["The height is straight up from the base.", "A slant side is not the height.", "Right triangle: use the two short sides."], tri(10, 3, 8, ["base"], "height")),
        q("62178242-3aca-421b-8e85-59b089d56573", tri(10, 3, 8, ["10"], "8")),
        q("df5eae74-0066-4ba9-bb31-609f1bd3e299", right(8, 6, ["8", "6", ""])),
      ],
      build: [
        ask("Right or not?", "Sides 30, 40, 50. What kind of triangle?", "Right: 3-4-5, ten times.", undefined, after(right(40, 30, ["40", "30", "50"]))),
        idea("Two equal sides", r`h = \sqrt{a^2 - \left(\tfrac b2\right)^2}`, ["The height cuts the base in half.", "So half the triangle is a right triangle.", r`Equal legs $a$: the long side is $a\sqrt 2$.`], tri(12, 6, 8, ["12", "10", "10"], "8")),
        q("25532c72-b80a-4250-983b-e0880b49aff9", after(right(40, 30, ["40", "30", "50"]))),
        q("bcf53ba8-1e66-4891-a280-939ac0c5436c", after(tri(12, 6, 8, ["12", "10", "10"], "8"))),
        q("45013137-1ff7-4c85-92a9-2d8b7dc30ae9", after(tri(24, 12, 5, ["24", "13", "13"], "5"))),
        q("5301f5f3-f63f-48ff-ab09-424f5dcdc583", after(right(20, 20, ["20", "20", "20√2"]))),
      ],
      exam: [
        ask("No height", "Sides 13, 14, 15. Half the perimeter?", "21.", undefined, shape("A triangle with sides 13, 14, 15.", [[0, 0], [14, 0], [5, 12]], ["14", "15", "13"])),
        idea("Three sides known", r`A = \sqrt{s(s - a)(s - b)(s - c)}`, ["s is half the perimeter.", "First see if it is a right triangle.", "Split into primes, do not multiply out."], shape("A triangle with sides 13, 14, 15.", [[0, 0], [14, 0], [5, 12]], ["14", "15", "13"])),
        q("69fa5eca-46dd-41e1-9c5e-d48f044d1a6a", after(tri(14, 5, 12, ["14", "15", "13"], "12"))),
        worked("Height from area", "Sides 13, 14, 15, area 84. Height on the side 14?", [r`$\frac12 \times 14 \times h = 84$`], "12", tri(14, 5, 12, ["14", "15", "13"], "h")),
        q("66dc0a34-865c-4042-8da7-8193cdc143ed", after(right(24, 10, ["24", "10", "26"]))),
        challenge("f008dbe7-2a03-42c5-8492-89c9f843e151"),
      ],
      close: [
        wrong("Not the slant side", "Base 12, sides 10: ½ × 12 × 10 = 60", "Height 8: ½ × 12 × 8 = 48", tri(12, 6, 8, ["12", "10", "10"], "8")),
        recap("Half base × height.", "Equal sides: height halves the base.", "Look for 3-4-5 first.", "Three sides: s, then the root."),
        ...homework("4afb5b03-0d34-49cc-b159-2503f66013ac", "59f36336-3182-4439-b614-904df9ce2b1c"),
      ],
    },
    {
      title: "Four sides and more",
      goal: "Parallelogram, trapezium, rhombus, and regular shapes.",
      recall: [
        ask("Triangle", "Base 10, height 6. Area?", "30.", undefined, after(tri(10, 3, 6, ["10"], "6"))),
        ask("Straight line", "Angles of a triangle add to?", "180°.", undefined, shape("A triangle.", [[0, 0], [10, 0], [3, 6]], [])),
      ],
      basic: [
        ask("Push it over", "Cut the corner and move it across. What shape do you get?", "A rectangle, 10 by 6. Area 60.", undefined, slid),
        idea("Parallelogram, trapezium", r`A = bh \qquad A = \tfrac12 (a + b)h`, ["Height is straight, never the slant side.", "Trapezium: average of the two, times height.", "Each side has its own height."], trap(8, 12, 5)),
        q("a542e0e4-5f1b-45e7-858e-fdafffdd0b54", slid),
        q("0055e7e2-3683-4646-a88d-e7fd8374667b", trap(8, 12, 5)),
        q("91ff82e7-1037-46a8-9ca0-7e771646a456", trap(15, 25, 7)),
        q("a73bc8cb-019c-44e2-90f4-36266b6347cb"),
      ],
      build: [
        ask("Cross", "Diagonals 10 and 12 cross at right angles. Compare with a 10 by 12 rectangle.", "Half of it: 60.", undefined, kite(12, 10)),
        idea("Rhombus and kite", r`A = \tfrac12 d_1 d_2`, ["Diagonals cross at right angles.", "Rhombus side: halve both, then Pythagoras.", "Any four sides: ½ × diagonal × (two heights)."], kite(12, 10)),
        q("3a7fc211-e825-44d0-b10d-a8a1d397c744", kite(12, 10)),
        q("5e573daa-9d3d-4a8d-b332-a9d15374d375", kite(14, 10, 1)),
        q("c0b0b19d-7f7f-4790-81b8-fd4691eaff93", kite(24, 10)),
        q("b1968f91-ebbe-428f-9d58-7aaed20a9087", plan("A field with a diagonal of 128 and heights 22.7 and 17.3 on it.", 128, 40, (at) => [poly([at(0, 17.3), at(80, 0), at(128, 17.3), at(45, 40)], { fill: 0 }), line(at(0, 17.3), at(128, 17.3), { step: 1 }), line(at(45, 40), at(45, 17.3), { dashed: true, step: 2 }), line(at(80, 0), at(80, 17.3), { dashed: true, step: 2 }), words(at(45, 0)[0] + 8, at(0, 27)[1], "22.7", { side: "start", step: 2 }), words(at(80, 0)[0] - 8, at(0, 9)[1], "17.3", { side: "end", step: 2 }), words(at(128, 0)[0] + 10, at(0, 17.3)[1], "128", { side: "start", bold: true, step: 1 })])),
      ],
      exam: [
        ask("Six triangles", "A hexagon is cut from its middle. How many equal triangles?", "6, all sides equal.", undefined, after(regular(6, "a"))),
        idea("Equal sides", r`A_{\triangle} = \frac{\sqrt 3}{4} a^2 \qquad h = \frac{\sqrt 3}{2} a`, ["Hexagon: 6 such triangles.", "Angles inside add to (n − 2) × 180°.", "Each outside angle: 360° ÷ n."], regular(6, "a")),
        q("37db30cd-c285-44de-985c-486709340ad6", equal("6", "")),
        q("a52d556d-f08a-4437-b0b3-535e9f8b1150", equal("4", "h")),
        q("5c7bea90-6dd2-464b-bf4a-1692158adffb", regular(6, "2")),
        q("9c1ed670-a2b0-4279-8142-e66446d75113", after(regular(7, "", false))),
        q("b35c82eb-c5a8-4dae-95b2-845adf04163b", regular(5, "", false)),
        q("76a0bacb-9b70-43bc-8a5e-4e164e52e625", after(plan("Four sides 9, 40, 28, 15 cut by a diagonal of 41 into two triangles.", 40, 21.6, (at) => { const c: P = [40, 0]; const a: P = [0, 9]; const u: P = [40 / 41, -9 / 41]; const d = (15 ** 2 - 28 ** 2 + 41 ** 2) / 82; const h = Math.sqrt(225 - d * d); const f: P = [a[0] + d * u[0] + h * (9 / 41), a[1] + d * u[1] + h * (40 / 41)]; const all = [at(0, 0), at(...c), at(...f), at(...a)]; return [poly(all, { fill: 0 }), sides(all, ["40", "28", "15", "9"]), line(at(...a), at(...c), { step: 1 }), words(...at(11, 3.2), "41", { bold: true, step: 1 })]; }))),
        challenge("16af66c7-5f5f-4d70-ae4e-79519b5ebc3f"),
      ],
      close: [
        wrong("Halve the diagonals", "Rhombus 24 and 10: side is √(24² + 10²) = 26", "Halves 12 and 5: side 13", kite(24, 10)),
        recap("Slide the corner: base × height.", "Trapezium: average × height.", "Rhombus: half the product.", "Hexagon: six equal triangles."),
        ...homework("675baf26-71db-4a5e-a591-7cd57e98b515", "c21c05a2-638e-427a-9119-5ecf159cd3cc", "e039ae2a-f106-4698-b68a-86ef8a774736", "a01f2149-f93c-4cf7-9af8-8ccce0200cdc", "b9cc8ed3-f6aa-46af-b107-9e22eed1bfd2"),
      ],
    },
    {
      title: "Circles, rings and sectors",
      goal: "Go between radius, rim and area, and take a part of a circle.",
      recall: [
        ask("Radius", "Diameter 14. Radius?", "7.", undefined, after(round("7"))),
        ask("Pi", "22 ÷ 7 is close to?", "3.14."),
      ],
      basic: [
        ask("One roll", "A wheel is 70 cm across. How far does it go in one turn?", "220 cm: once its rim.", r`$\frac{22}{7} \times 70$`, rolling("one rim")),
        idea("Rim and area", r`C = 2\pi r \qquad A = \pi r^2`, ["Halve the diameter first.", "Turns × rim = distance.", "Wire bent again: the length stays."], round("r")),
        q("54d2e04c-7615-44e2-8948-877ae466f5e1", round("7")),
        q("97245545-f5c1-446b-aed5-c5b25523368e"),
        q("3d1ba9d3-b859-4094-99ab-859ef6194953", after(round("7"))),
        q("286cfda7-ac8a-4375-adb3-4836c7215134", rolling("220")),
        q("068ed9d5-e259-47de-bdbc-00fa6e1470bf", after(figure("A circle of radius 42 and the square made from the same wire, side 66.", 214, circle(110, 94, 90, { fill: 0 }), line([110, 94], [200, 94]), words(154, 80, "42"), box(270, 24, 141.4, 141.4, { fill: 1, step: 1 }), words(341, 184, "66", { bold: true, step: 1 })))),
        q("9f955b29-2810-49f8-8289-4d688f56ee14"),
      ],
      build: [
        ask("A track", "Circle of radius 5, with one of radius 3 taken out. What is left?", "25π − 9π = 16π.", undefined, round("5", 1, [0.6, "3"])),
        idea("Ring", r`A = \pi (R^2 - r^2) = \pi (R + r)(R - r)`, ["Square first, then take away.", "Track of width w: R = r + w.", "Touching circles: centres R + r apart."], round("R", 1, [0.6, "r"])),
        q("ab9f6fee-f714-47d7-90a3-c13252d4165e", round("5", 1, [0.6, "3"])),
        q("12ea6548-1c94-4063-89ce-21e2f67a49c1", after(round("84", 1, [70 / 84, "70"]))),
        q("41b5a02d-528c-4183-b303-a7914e89fbf1", round("R", 1, [6 / 13, "6"])),
        q("db23599a-5818-4388-bfbc-dea40a1eecd5", after(figure("Two circles touching, radii 11 and 3.", 208, circle(110, 104, 96, { fill: 0, step: 1 }), circle(110 + (96 * 14) / 11, 104, (96 * 3) / 11, { fill: 1, step: 2 }), line([110, 104], [110 + (96 * 14) / 11, 104], { step: 3 }), words(110, 80, "11", { step: 1 }), words(272, 104, "3", { side: "start", step: 2 })))),
      ],
      exam: [
        ask("Slice", "A 90° slice of a pizza. What part of it?", "A quarter.", undefined, after(round("r", 0.25))),
        idea("Part of a circle", r`\text{part} = \frac{\theta}{360}`, ["Arc: that part of the rim.", "Sector: that part of the area.", "Round the slice: arc + 2 radii.", "Minute hand: 6° a minute."], round("r", 0.2)),
        q("c95dd8a7-8bff-4581-a211-21998b6380a8", round("7", 0.25)),
        q("ab613ac1-7e3a-491f-a96f-b048873ab7c9", round("42", 0.2)),
        q("6d9042b2-04c3-4d07-909e-e3b481345fe0", figure("A half circle of radius 7 with its straight edge.", 140, sector(150, 120, 108, 0.75, 1.25, { fill: 0 }), line([150, 120], [258, 120], { step: 1 }), words(270, 112, "7", { side: "start", bold: true }))),
        q("9b8b983f-b72f-41db-9f63-62e395d64441", clock([[12, 0], [12, 35]])),
        q("1569b777-80f9-4003-85a2-a4f523d43e6b", after(figure("A rope from a corner of 30 degrees: 330 degrees of a circle are free.", 208, sector(140, 104, 96, 30 / 360 + 0.25, 1.25, { fill: 0, step: 1 }), poly([[140, 104], [280, 104], [140 + 140 * Math.cos(Math.PI / 6), 104 + 70]], { fill: 2 }), words(300, 40, "330° free", { side: "start", bold: true, step: 1 }), words(300, 150, "30°", { side: "start" })))),
        challenge("ea50fb46-a59e-4792-b8af-e4f466974af2", figure("A triangle with equal sides and a 60 degree slice at one corner.", 214, poly([[60, 194], [272, 194], [166, 10]]), sector(60, 194, 148, 1 / 12, 0.25, { fill: 0, step: 1 }), words(290, 194, "6", { side: "start" }))),
      ],
      close: [
        wrong("Halve the diameter", "14 across: area 22/7 × 14 × 14", "Radius 7: 22/7 × 7 × 7 = 154", round("7")),
        recap("Rim: 2πr. Area: πr².", "Ring: R² − r².", "Slice: θ ÷ 360 of the circle.", "Roll once: one rim."),
        ...homework("25af14e6-2b07-445e-a84b-ee2183f3c7df", "90a626ae-36ab-41d0-a472-7d304d9a66cb", "b90539a5-e192-4a7b-b3cc-d30c2865454b", "183a9777-8edd-49b2-a6d8-f954eaf6e71d", "1f45abdb-9f7e-4939-b22e-138e842c37fc", "e14a6d56-1ac8-42f7-be03-2c267651ee91"),
      ],
    },
    {
      title: "Combined figures and change",
      goal: "Find the link between two shapes, and see what growing does.",
      recall: [
        ask("Square", "Diagonal 10. Area of the square?", "50.", undefined, across(5, 5, ["", "", "10"])),
        ask("Circle", "Area of a circle of radius 7?", "154.", undefined, round("7")),
      ],
      basic: [
        ask("Biggest circle", "A square is 14 wide. Radius of the biggest circle inside?", "7: half the side.", undefined, after(inBox("14", "7"))),
        idea("Find the link", undefined, ["Circle in a square: diameter = side.", "Square in a circle: diagonal = diameter.", "Shaded = whole − cut out."], inBox("a", "a/2")),
        q("c3d7c5b6-e65a-4f9f-a3ca-28e5d8f84ed0", inBox("14", "")),
        q("2f5b9419-973a-464f-858e-a769e3b11bd5", inBox("", "5")),
        q("a38f4a26-9250-4846-9515-1862b8d97f26", inBox("10", "")),
        q("5fe66524-5b1e-46b6-b281-0926d63fdd9d", inCircle(4, "", "5")),
        q("60684060-27fd-4fd9-bfad-e4f2f2c1d748"),
      ],
      build: [
        ask("Hexagon in a circle", "Side of the hexagon against the radius?", "The same: six equal triangles.", undefined, inCircle(6, "", "r")),
        q("d81d5f4c-f762-4757-a3e7-486c1f3d19ff", inCircle(6, "", "r")),
        q("538a2a54-d54f-4bad-bf0b-bc8a5ced0580", inCircle(3, "", "r")),
        q("217f29dc-96fa-4c51-8528-e5131c436c4d", figure("A rectangle 15 by 10 with a quarter circle of radius 10 cut from one corner.", 218, box(60, 8, 270, 180, { fill: 0 }), sector(60, 188, 180, 0, 0.25, { fill: 1, step: 1 }), words(195, 206, "15", { bold: true }), words(50, 98, "10", { side: "end", bold: true }))),
        worked("Rounded ends", "A track: 100 by 70 with a half circle on each 70 side. Distance round?", [r`Two straights: $200$.`, r`Two halves make one circle: $\frac{22}{7} \times 70 = 220$.`], "420", figure("A rectangle 100 by 70 with half circles on its short sides.", 178, box(160, 14, 200, 140, { fill: 0 }), sector(160, 84, 70, 0.5, 1, { fill: 1, step: 1 }), sector(360, 84, 70, 0, 0.5, { fill: 1, step: 1 }), words(260, 84, "100 × 70", { bold: true }))),
      ],
      exam: [
        ask("Twice as wide", "Every side of a square is doubled. The area?", "4 times.", undefined, after(tiles(2, 2, 1))),
        idea("Sides k, area k²", r`\text{area change} = a + b + \frac{ab}{100}\,\%`, ["Sides 2 : 3, areas 4 : 9.", "Areas 4 : 9, sides 2 : 3.", "Turn each % into a factor: +50% is 1.5."], areas([["4", 2, 2, "2", "2"], ["9", 3, 3, "3", "3"]], "true shape")),
        q("9b99e268-ba22-4091-83d1-2024faa9bc6a"),
        q("7da636c8-3772-4445-a5df-20c8321562a9", after(areas([["1", 1, 1, "1", "1"], ["2.25", 1.5, 1.5, "1.5", "1.5"]], "true shape"))),
        q("9cf9c528-34c7-418b-a94b-266805615553", after(round("r", 1, [0.5, "r/2"]))),
        q("d98f52d8-0538-4865-8643-926783754237", after(areas([["1", 1, 1, "1", "1"], ["1.8", 1.5, 1.2, "1.5", "1.2"]], "true shape"))),
        q("7c5c01ee-bdcd-4da7-8380-3b66e51f30f4", after(areas([["1", 1, 1, "1", "1"], ["1", 1.6, 0.625, "1.6", ""]], "true shape"))),
        q("8e58c785-ad58-4d6e-ad70-b3265fb203bb"),
        challenge("fe964fc2-4880-4a7f-b1a9-ee2853bef90e"),
      ],
      close: [
        wrong("Square it", "Side +50%, so area +50%", "1.5 × 1.5 = 2.25: area +125%", areas([["1", 1, 1, "1", "1"], ["2.25", 1.5, 1.5, "1.5", "1.5"]], "true shape")),
        recap("Find what the two shapes share.", "Shaded: whole − cut out.", "Sides k, area k².", "Changes: multiply the factors."),
        ...homework("ca76f860-0eeb-4fad-93ac-5871ed9fe831", "415940fb-bca0-40d9-8f60-5db73cec13ff", "564ba3b4-9465-4adf-99b4-5bb93ed782bb", "8c11acb6-7c1f-40b9-b8f1-cb9c75b9a58f", "e5e0db33-8ea9-45fe-a0c1-37d79ff33a3f"),
      ],
    },
  ],
);
