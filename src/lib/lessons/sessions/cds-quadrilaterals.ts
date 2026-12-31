import { inCircle } from "../circleFigures";
import { line, rightAngle, words } from "../figures";
import { shape } from "../geometry";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type Point = [number, number];
type Extras = { names?: string; more?: Record<string, Point>; lines?: string; dashed?: string; right?: string };

/** A four-sided shape to scale. `more` adds points; `lines`, `dashed` and `right` name them ("AC BD", "AOB"). */
const quad = (corners: Point[], says: string[] = [], { names = "ABCD", more = {}, lines = "", dashed = "", right = "" }: Extras = {}) => {
  const all: Record<string, Point> = { ...Object.fromEntries(corners.map((p, i) => [names[i], p])), ...more };
  const [cx, cy] = [0, 1].map((i) => corners.reduce((sum, p) => sum + p[i], 0) / corners.length);
  const split = (s: string) => s.split(" ").filter(Boolean);
  return shape(`The shape ${names}${lines ? ` with the lines ${lines}` : ""}. ${says.filter(Boolean).join(", ")}.`, corners, says, (at) => [
    ...split(lines).map((s, i) => line(at(...all[s[0]]), at(...all[s[1]]), { step: i + 1 })),
    ...split(dashed).map((s) => line(at(...all[s[0]]), at(...all[s[1]]), { dashed: true, step: 1 })),
    ...split(right).map(([a, v, b]) => rightAngle(at(...all[v]), at(...all[a]), at(...all[b]), { step: 2 })),
    ...Object.entries(all).map(([name, p]) => {
      const [x, y] = at(...p);
      const [ox, oy] = at(cx, cy);
      const far = Math.hypot(x - ox, y - oy);
      const [dx, dy] = far < 1 ? [-0.8, 0.7] : [(x - ox) / far, (y - oy) / far];
      return words(x + dx * 18, y + dy * 17, name, { side: dx > 0.35 ? "start" : dx < -0.35 ? "end" : "middle", bold: true });
    }),
  ]);
};

/** A rhombus with diagonals `w` across and `h` up, its centre O. */
const rhombus = (w: number, h: number, says: string[] = [], halves?: [string, string]) => {
  const p: Point[] = [[0, h / 2], [w / 2, h], [w, h / 2], [w / 2, 0]];
  const pic = quad(p, says, { more: { O: [w / 2, h / 2] }, dashed: "AC BD", right: "BOC" });
  if (!halves) return pic;
  const k = Math.min(400 / w, 180 / h);
  const [ox, oy] = [80 + (w / 2) * k, 30 + (h / 2) * k];
  return { ...pic, shapes: [...pic.shapes, words(ox + (w / 4) * k, oy + 16, halves[0], { bold: true }), words(ox - 8, oy - (h / 4) * k, halves[1], { side: "end" as const, bold: true })] };
};

const rectangle = (w: number, h: number, says: string[], lines = "AC BD") => quad([[0, h], [w, h], [w, 0], [0, 0]], says, { dashed: lines, more: { O: [w / 2, h / 2] } });

/** AB at the top and DC at the bottom, parallel. */
const trapezium = (top: number, low: number, h: number, shift: number, says: string[] = [], extra: Extras = {}) =>
  quad([[shift, h], [shift + top, h], [low, 0], [0, 0]].map(([x, y]): Point => [x + Math.max(0, -shift), y]), says, extra);

/** The point where the two diagonals of that trapezium cross. */
const cross = (top: number, low: number, h: number, shift: number): Point => {
  const t = top / (low + top);
  return [Math.max(0, -shift) + shift + t * (low - shift), h * (1 - t)];
};

const parallelogram = (says: string[] = [], extra: Extras = {}) => quad([[3, 4], [10, 4], [7, 0], [0, 0]], says, extra);

/** CDS Quadrilaterals. From /notes/cds-maths/quadrilaterals and the past questions. */
export const CDS_QUADRILATERALS = chapter(
  { exam: "CDS", subject: "Elementary Mathematics", chapter: "Quadrilaterals", slug: "cds-quadrilaterals" },
  [
    {
      title: "Parallelogram and rhombus",
      goal: "Use half diagonals in a rhombus and the equal parts of a parallelogram.",
      recall: [
        ask("Angles", "What do the four angles of a quadrilateral add to?", "360°.", undefined, after(parallelogram())),
        ask("Triple", "A right triangle has short sides 5 and 12. Its long side?", "13.", undefined, after(quad([[0, 0], [12, 5], [12, 0]], ["13", "5", "12"], { names: "PQR", right: "PRQ" }))),
      ],
      basic: [
        ask("Half diagonals", "A rhombus has diagonals 6 cm and 8 cm. What is its side?", "5 cm.", "The halves are 3 and 4.", after(rhombus(8, 6, ["", "5"], ["4", "3"]))),
        idea("The rhombus", r`s^2 = \left(\frac{d_1}{2}\right)^2 + \left(\frac{d_2}{2}\right)^2 \qquad \text{area} = \tfrac12 d_1 d_2`, ["All four sides are equal.", "The diagonals cut each other in half at 90°.", "So one small right triangle gives the side."], rhombus(16, 12)),
        q("f6ddaaf2-dcc2-4bf7-b3cd-ea9cde16bd55", after(rectangle(32, 24, ["32", "", "", "24"]))),
        q("8f162141-db5d-4058-9e08-a58131829559", after(rhombus(48, 20, [], ["24", "10"])), { faster: "10, 24, 26 is 5, 12, 13 doubled." }),
        q("790d3e39-91e5-4bd5-8ae6-a3e454ab8dba", after(rhombus(16, 12, [], ["8", "6"])), { faster: "Other diagonal 2 × 96 ÷ 12 = 16. Then 6, 8, 10." }),
        q("976d8dca-98ea-4149-96d9-c687a5eb28c4", after(quad([[5, 8.66], [15, 8.66], [10, 0], [0, 0]], ["10", "10"], { names: "PQRS", dashed: "PR QS" })), { trap: r`$5\sqrt3$ is only half of PR.` }),
      ],
      build: [
        ask("Diagonals of a parallelogram", "The diagonals of a parallelogram cross at O. AC is 14 cm. What is AO?", "7 cm.", "Each diagonal is cut in half.", after(parallelogram([], { dashed: "AC BD" }))),
        q("05637649-9ac1-4d43-86da-cd04701023b1", after(rhombus(8, 4, [], ["4", "2"])), { faster: "Diagonals 4 and 8: area 4 × 8 ÷ 2." }),
        q("cf4dd265-d9a6-435c-abdb-27ed55c23107", after(quad([[3, 12], [6, 8], [3, 0], [0, 8]], [], { dashed: "AC BD", names: "BCDA" })), { trap: "A kite has 90° between the diagonals: take half of 6 × 12." }),
        q("dd2de9be-44a2-4514-a9ca-f8de7a039a6f", after(parallelogram([], { more: { E: [8.5, 2], F: [20 / 3, 8 / 3] }, lines: "AE BD" }))),
        q("1464267d-6e20-418a-bfc4-38c9245204aa", after(parallelogram([], { more: { E: [3.5, 0], F: [6.5, 4], O: [5, 2] }, dashed: "AC BD EF" })), { trap: "DOE is half of DOC, so it is 1/8, not 1/4." }),
      ],
      exam: [
        q("d856f240-6ece-48dc-8cba-e0d2bbb8a79f", after(inCircle({ A: 30, B: 90, C: 150 }, ["OA", "AB", "BC", "CO"]))),
        q("505a9542-2bb3-4768-8e1b-e78b5b36b7e9"),
        challenge("e5b7c971-1818-4d2c-8d7e-d4065bdaca93", after(quad([[3, 8], [10, 8], [7, 4], [0, 4]], [], { more: { P: [3.5, 4], Q: [4, 0] }, lines: "AQ CQ", dashed: "PD" }))),
      ],
      close: [
        wrong("Halve first", r`Diagonals 10 and 24: side $= \sqrt{10^2 + 24^2}$`, r`Use the halves: $\sqrt{5^2 + 12^2} = 13$.`, rhombus(24, 10, ["", "13"], ["12", "5"])),
        recap("Parallelogram: diagonals halve each other.", "Rhombus: diagonals halve at 90°.", r`Rhombus area $= \tfrac12 d_1 d_2$.`, r`$d_1^2 + d_2^2 = 4s^2$.`),
        ...homework("07145c6a-348d-4aee-ae40-6fac1e281ef6"),
        ...homework("33fe3e53-71b6-46a2-addd-3e8ae4aff309"),
        ...homework("3f0206c3-4d20-4a39-8e7e-711aa7ef21d5", "1128d52d-38a3-46c6-8807-775dbcd4dc42"),
        ...homework("ac702c3e-87a4-461b-92e0-4148e4dccb4c"),
      ],
    },
    {
      title: "Trapeziums and midpoints",
      goal: "Use the ratio of the diagonals, the middle line and the shape made by midpoints.",
      recall: [
        ask("Area", "Two similar triangles have sides in the ratio 1 : 3. What is the ratio of their areas?", "1 : 9.", "Square the ratio.", after(trapezium(3, 9, 5, 2, [], { dashed: "AC BD" }))),
        ask("Parallel", "In a trapezium, how many pairs of sides are parallel?", "One pair.", undefined, after(trapezium(5, 9, 4, 2))),
      ],
      basic: [
        ask("Crossing", "AB is parallel to DC. AB is 4 and DC is 8. AO is 3. What is OC?", "6.", "The same ratio, 1 : 2.", after(trapezium(4, 8, 5, 2, ["4", "", "8"], { dashed: "AC BD", more: { O: cross(4, 8, 5, 2) } }))),
        idea("Diagonals of a trapezium", r`\frac{AO}{OC} = \frac{BO}{OD} = \frac{AB}{CD}`, ["The diagonals cut each other in the ratio of the parallel sides.", "Top and bottom triangles: square that ratio.", "The two side triangles have equal area."], trapezium(6, 9, 5, 1.5, [], { dashed: "AC BD", more: { O: cross(6, 9, 5, 1.5) } })),
        q("837442bd-8618-413d-866a-dca04b417493", after(trapezium(6, 10, 5, 2, [], { dashed: "AC BD", more: { O: cross(6, 10, 5, 2) } }))),
        q("29f365f9-cb21-4d9a-9e4c-ff548d99e8a0", after(trapezium(4, 8, 5, 2, [], { dashed: "AC BD", more: { P: cross(4, 8, 5, 2) } })), { faster: "Try x = 3: 4 : 8 and 5 : 10 are both 1 : 2." }),
        q("848bdd57-1033-4989-8f80-106dfb749028", after(trapezium(5, 9, 4, 2, [], { more: { E: [1, 2], F: [8, 2] }, lines: "EF", dashed: "AC BD" }))),
        q("fa192897-7418-44ee-9d63-5480fbe0d90b", after(trapezium(9, 6, 5, -1.5, [], { dashed: "AC BD", more: { O: cross(9, 6, 5, -1.5) } })), { trap: "3 : 2 is for the sides. Areas need the square." }),
      ],
      build: [
        ask("Middle line", "The parallel sides are 6 and 10. How long is the line joining the middles of the other two sides?", "8.", "Half of 6 + 10.", after(trapezium(6, 10, 5, 2, ["6", "", "10"], { more: { E: [1, 2.5], F: [9, 2.5] }, lines: "EF" }))),
        idea("Middle line and midpoints", r`EF = \frac{AB + CD}{2}`, ["Area of a trapezium = middle line × height.", "Join the middles of any four sides: a parallelogram.", "It has half the area of the shape."], quad([[2, 6], [9, 7], [11, 0], [0, 1]], [], { more: { P: [5.5, 6.5], Q: [10, 3.5], R: [5.5, 0.5], S: [1, 3.5] }, lines: "PQ QR RS SP", dashed: "AC BD" })),
        q("df41c7ee-719e-4081-969d-42267d7a227a", after(trapezium(12, 8, 5, -2, ["12", "", "8"])), { faster: "Sum 20 and difference 4: the sides are 12 and 8." }),
        q("63f8e80a-ceef-4ff4-945d-6292c6ed01c0", after(quad([[0, 5], [10, 5], [10, 0], [0, 0]], [], { more: { P: [5, 5], Q: [10, 2.5], R: [5, 0], S: [0, 2.5] }, lines: "PQ QR RS SP" }))),
        q("71d7c66b-24f1-456f-8651-dcb5bfdd22e9", after(parallelogram([], { more: { P: [6.5, 4], Q: [8.5, 2], R: [3.5, 0], S: [1.5, 2] }, lines: "PQ QR RS SP" })), { trap: "Each side of S is half a diagonal. Two of each make the full sum." }),
      ],
      exam: [
        q("bba774cc-560f-4706-947b-f900c2f7d26e", after(quad([[2, 5], [8, 5], [10, 0], [0, 0]], [], { names: "ADCB", dashed: "AC BD", more: { O: cross(6, 10, 5, 2) } }))),
        q("f4f20939-69f7-4307-b216-548a6888389d", { faster: r`$r^2 = 25 \times 16$, so $r = 20$.` }),
        q("5c941b9a-a883-4081-bd5d-f0c644da2bb1", after(quad([[2, 6], [9, 7], [11, 0], [0, 1]], [], { dashed: "AC BD" }))),
        challenge("c04ba43d-4050-42cc-aeba-d7a71d1135c3", after(trapezium(5, 9, 4, 2))),
      ],
      close: [
        wrong("Sides or areas?", r`$AB : DC = 3 : 2$, so the areas are $3 : 2$`, r`Areas use the square: $9 : 4$.`, trapezium(9, 6, 5, -1.5, ["3", "", "2"], { dashed: "AC BD", more: { O: cross(9, 6, 5, -1.5) } })),
        recap("Diagonals cut in the ratio of the parallel sides.", "Top and bottom areas: square the ratio.", "Middle line = half the sum.", "Midpoints give a parallelogram of half the area."),
        ...homework("6d9f8bd8-7b5a-439e-b405-a87e04bf32f9"),
        ...homework("df1317a8-e23c-49ea-a590-9097be75a10e"),
        ...homework("ac20b451-89d9-4601-a180-6aec8172afdd"),
        ...homework("db65c646-7770-4918-9964-091078651277"),
      ],
    },
    {
      title: "Cyclic quadrilaterals and diagonals",
      goal: "Use opposite angles in a circle, and split a shape into two triangles.",
      recall: [
        ask("Third side", "Two sides of a triangle are 6 and 10. The third side lies between which numbers?", "4 and 16.", "Difference and sum.", after(quad([[0, 0], [10, 0], [3, 5.2]], ["10", "", "6"], { names: "PQR" }))),
        ask("Right angle", "A triangle has sides 9, 40 and 41. What is its largest angle?", "90°.", r`$81 + 1600 = 1681$.`, after(quad([[0, 0], [40, 9], [40, 0]], ["41", "9", "40"], { names: "PQR", right: "PRQ" }))),
      ],
      basic: [
        ask("Opposite angle", "ABCD is in a circle. Angle A is 70°. What is angle C?", "110°.", "Opposite angles add to 180°.", after(inCircle({ A: 180, B: 80, C: 340, D: 260 }, ["AB", "BC", "CD", "DA"], { angles: [["DAB", "70°"], ["BCD", "?"]] }))),
        idea("Four points on a circle", r`\angle A + \angle C = \angle B + \angle D = 180^\circ`, ["Opposite angles add to 180°.", "A parallelogram in a circle is a rectangle.", "A trapezium in a circle has equal slant sides."], inCircle({ A: 150, B: 30, C: 320, D: 220 }, ["AB", "BC", "CD", "DA"])),
        q("3ff6bd07-fb9f-441a-a998-238bf1a8b2f3", after(inCircle({ A: 130, B: 30, C: 320, D: 220 }, ["AB", "BC", "CD", "DA"])), { trap: "Pair A with C and B with D, never A with B." }),
        q("f6e0d8b3-7f1a-494d-b796-a4f2a364427a", after(inCircle({ A: 140, B: 50, C: 330, D: 240 }, ["AB", "BC", "CD", "DA"])), { faster: "A + C = 180°, so each sine is sin 90°." }),
        q("f2b220a9-3179-4253-9356-295b3c00f141", after(inCircle({ A: 140, B: 40, C: 330, D: 210 }, ["AB", "BC", "CD", "DA"]))),
        q("60839ffa-0320-458e-a111-fdf4471a336f", after(inCircle({ A: 130, B: 50, C: 340, D: 200 }, ["AB", "BC", "CD", "DA"]))),
      ],
      build: [
        ask("Two triangles", "In ABCD, angle B is 90°, AB = 6 and BC = 8. What is AC?", "10.", "6, 8, 10.", after(quad([[0, 6], [0, 0], [8, 0], [11, 7]], ["6", "8"], { dashed: "AC", right: "ABC" }))),
        q("e96b619c-da18-4c3f-a784-adf6dbc2c360", after(quad([[0, 6], [0, 0], [8, 0], [11, 4]], [], { dashed: "AC", right: "ABC ACD" }))),
        q("d9e43f64-1172-48f5-90aa-bf5b19e72302", after(quad([[0, 3], [0, 0], [4, 0], [11.2, 9.6]], ["3", "4", "12", "13"], { dashed: "AC", right: "ABC ACD" }))),
        q("b45bbcf9-7e0f-4df3-a961-3b9920ecc3e0", { trap: "90° at B is not enough. Check the angle at D too." }),
        q("99d6e4a6-53cd-4d40-aa89-35a17d126a52", after(inCircle({ A: 150, B: 30, C: 303, D: 237 }, ["AB", "BC", "CD", "DA", "AC", "BD"])), { trap: "15 comes from 24 × 5/8. Areas need the square." }),
      ],
      exam: [
        q("7a84ce5e-8581-4de6-b50f-21d701707172", after(quad([[3.49, 4.88], [0, 0], [18, 0], [13.44, 3.9]], ["6", "18", "6", "10"], { dashed: "BD" })), { faster: "Two ranges: 4 to 16 and 12 to 24. Keep the overlap." }),
        q("c94da1c6-bb08-4d40-be52-5f6468154215", after(inCircle({ A: 90, B: 210, C: 270, D: 330 }, ["AB", "BC", "CD", "DA", "AC", "BD"]))),
        challenge("768fdd67-5fb6-4d8a-bfdf-9a290704d68c", after(inCircle({ A: 225, B: 315, C: 30, E: 150, D: [-0.548, 0.5] }, ["AB", "BC", "CD", "DA", "AE"]))),
      ],
      close: [
        wrong("Which pair?", r`In a circle $\angle A + \angle B = 180^\circ$`, r`The opposite pair: $\angle A + \angle C = 180^\circ$.`, inCircle({ A: 150, B: 30, C: 320, D: 220 }, ["AB", "BC", "CD", "DA"])),
        recap("In a circle, opposite angles add to 180°.", "Cyclic parallelogram: rectangle.", "A diagonal makes two triangles. Use both.", "Areas of similar triangles: square the ratio."),
        ...homework("c5e89024-3377-4c45-9dcf-c1362a17e1bd", "bfd2eae5-a4ba-4273-ab05-fe03e3d521dc"),
        ...homework("a44c64e0-edef-4fbc-8df0-0302fe5fd485"),
        ...homework("4861a348-9690-4a9e-85c2-c1e6eb42fa74"),
      ],
    },
  ],
);
