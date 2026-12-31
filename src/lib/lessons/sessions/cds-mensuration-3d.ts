import { box, cuboid, figure, line, poly, words } from "../figures";
import { ball, block, bowl, cone, cylinder, dome, frustum, glide, solids, triangle } from "../geometry";
import { withAnswer as after } from "../pictures";
import type { Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;
/** The six faces of a box laid flat, each with what it says. */
const net = (l: number, b: number, h: number, says: [string, string, string, string]) => {
  const k = Math.min(540 / (2 * (l + b)), 200 / (h + 2 * b));
  const y = 6 + b * k;
  const walls = [l, b, l, b].reduce<number[]>((x, w) => [...x, x[x.length - 1] + w * k], [4]);
  return figure(
    `A box laid flat: ${says.filter(Boolean).join(", ")}.`,
    12 + (h + 2 * b) * k,
    [l, b, l, b].flatMap((w, i) => [box(walls[i], y, w * k, h * k, { fill: 0, step: i + 1 }), ...(says[i % 2 ? 1 : 0] ? [words(walls[i] + (w * k) / 2, y + (h * k) / 2, says[i % 2 ? 1 : 0], { step: i + 1 })] : [])]),
    [y - b * k, y + h * k].flatMap((top, i) => [box(4, top, l * k, b * k, { fill: 1, step: 5 }), ...(says[2 + i] ? [words(4 + (l * k) / 2, top + (b * k) / 2, says[2 + i], { step: 5 })] : [])]),
  );
};
/** The curved side of a cylinder unrolled into a rectangle. */
const unrolled = (r0: number, h: number, says: [across: string, up: string]) => {
  const k = Math.min(330 / (2 * Math.PI * r0), 130 / h);
  const wide = 2 * Math.PI * r0 * k;
  return figure(`The side of a cylinder unrolled: a rectangle ${says[0]} across and ${says[1]} up.`, 60 + h * k, glide([-150, 0], box(90, 14, wide, h * k, { fill: 0, step: 1 })), words(90 + wide / 2, 34 + h * k, says[0], { bold: true, step: 2 }), words(100 + wide, 14 + (h * k) / 2, says[1], { side: "start", bold: true, step: 2 }));
};
/** Something sinks into a jar and the water comes up. */
const sunk = (before: number, rise: number, says: string) => {
  const k = 150 / (before + rise + 2);
  const [w0, w1] = [before * k, rise * k];
  return figure(
    `A jar of water. A body sinks in and the level comes up: ${says}.`,
    214,
    box(60, 200 - w0, 180, w0, { fill: 1 }),
    { ...box(60, 200 - w0 - w1, 180, w1, { fill: 0, step: 3 }), grow: true } as Shape,
    poly([[60, 30], [60, 200], [240, 200], [240, 30]]),
    glide([0, -120], { type: "circle", x: 150, y: 176, r: 22, fill: 2, step: 2 }),
    words(252, 200 - w0 - w1 / 2, says, { side: "start", bold: true, step: 3 }),
  );
};
/** A cone cut across: the small cone on top and the piece below. */
const cut = (r1: number, h: number, part: number, top: string, below: string) =>
  figure(
    `A cone cut across, ${top} from the top.`,
    222,
    poly([[180, 10], [180 + (r1 / h) * 190 * part, 10 + 190 * part], [180 - (r1 / h) * 190 * part, 10 + 190 * part]], { fill: 0, step: 1 }),
    poly([[180 - (r1 / h) * 190 * part, 10 + 190 * part], [180 + (r1 / h) * 190 * part, 10 + 190 * part], [180 + (r1 / h) * 190, 200], [180 - (r1 / h) * 190, 200]], { fill: 1, step: 2 }),
    words(330, 10 + 95 * part, top, { side: "start", bold: true, step: 1 }),
    words(330, 10 + 190 * part + 95 * (1 - part), below, { side: "start", bold: true, step: 2 }),
  );
/** A box with the line from one corner to the far corner. */
const rod = (l: number, b: number, h: number, says: [string, string, string]) => {
  const k = Math.min(340 / (l + 0.45 * b), 170 / (h + 0.35 * b));
  const at = (x: number, y: number, z: number): [number, number] => [110 + k * (x + 0.45 * y), 190 - k * (z + 0.35 * y)];
  return figure(
    `A box ${says.join(" by ")} with the line from one corner to the far corner.`,
    216,
    poly([at(0, 0, 0), at(l, 0, 0), at(l, 0, h), at(0, 0, h)]),
    line(at(0, 0, h), at(0, b, h)), line(at(l, 0, h), at(l, b, h)), line(at(0, b, h), at(l, b, h)), line(at(l, 0, 0), at(l, b, 0)), line(at(l, b, 0), at(l, b, h)),
    line(at(0, 0, 0), at(l, b, 0), { dashed: true, step: 1 }),
    line(at(0, 0, 0), at(l, b, h), { step: 2 }),
    words(at(l / 2, 0, 0)[0], 204, says[0], { bold: true }),
    words(at(l, b / 2, 0)[0] + 14, at(l, b / 2, 0)[1] + 10, says[1], { side: "start", bold: true }),
    words(100, at(0, 0, h / 2)[1], says[2], { side: "end", bold: true }),
  );
};
/** A vertical cut through a cone: the circle inside it touches the sides. */
const sphereInCone = (radius: number, high: number) => {
  const k = 190 / high;
  const inner = (radius * high) / (radius + Math.hypot(radius, high));
  return figure(
    `A cut through a cone of radius ${radius} and height ${high} with the biggest sphere inside it.`,
    216,
    poly([[220 - radius * k, 10], [220 + radius * k, 10], [220, 200]], { fill: 0 }),
    { type: "circle", x: 220, y: 10 + inner * k, r: inner * k, fill: 1, step: 1 },
    words(220 + radius * k + 14, 16, `radius ${radius}`, { side: "start" }),
    words(220 + radius * k + 14, 110, `height ${high}`, { side: "start" }),
  );
};

/** A cut through a tent: a wall with a cone on top, to scale. */
const tent = (radius: number, wall: number, top: number, says: [radius: string, wall: string, top: string, slant: string]) => {
  const k = Math.min(150 / radius, 170 / (wall + top));
  const [x, w, floor] = [190, radius * k, 196];
  const eave = floor - wall * k;
  const tip = eave - top * k;
  return figure(
    `A cut through a tent: radius ${says[0]}, wall ${says[1]}, cone ${says[2]}.`,
    222,
    box(x - w, eave, 2 * w, wall * k, { fill: 0, step: 1 }),
    poly([[x - w, eave], [x + w, eave], [x, tip]], { fill: 1, step: 2 }),
    line([x, tip], [x, eave], { dashed: true, step: 2 }),
    words(x + w / 2, 210, says[0], { bold: true }),
    words(x - w - 10, eave + (wall * k) / 2, says[1], { side: "end", bold: true, step: 1 }),
    words(x - w - 10, eave - (top * k) / 2 - 4, says[2], { side: "end", bold: true, step: 2 }),
    words(x + w / 2 + 10, (tip + eave) / 2 - 12, says[3], { side: "start", bold: true, step: 2 }),
  );
};

/** CDS Mensuration 3D. From /notes/cds-maths/mensuration-3d and the past questions. */
export const CDS_MENSURATION_3D = chapter(
  { exam: "CDS", subject: "Elementary Mathematics", chapter: "Mensuration 3D", slug: "cds-mensuration-3d" },
  [
    {
      title: "Cubes and boxes",
      goal: "Find surface, walls and the longest rod of a cube or a box.",
      recall: [
        ask("Volume", "A box is 5 by 4 by 3. Its volume?", "60.", undefined, after(cuboid(5, 4, 3, ["5", "4", "3"], true))),
        ask("A cube", "A cube has edge 2. How many faces, and what is its total surface?", "6 faces, 24.", undefined, after(net(2, 2, 2, ["4", "4", "4", "4"]))),
      ],
      basic: [
        ask("Join two cubes", "Two cubes of edge 1 are joined face to face. How many unit faces are left outside?", "10.", "12 faces, and 2 are hidden.", after(cuboid(2, 1, 1, ["2", "1", "1"], true))),
        idea("Surface and walls", r`S = 2(lb + bh + hl), \quad \text{walls} = 2(l+b)h`, ["n cubes in a row: a box na by a by a.", r`Its surface is $(4n + 2)a^2$.`, "Cans of paint: always round up."], net(3, 2, 2, ["l h", "b h", "l b", "l b"])),
        q("871a9beb-caa9-450e-bb17-f0f8092d56a9", after(cuboid(3, 1, 1, ["21", "7", "7"], true)), { faster: r`14 faces of $7 \times 7$ show: $14 \times 49$.` }),
        q("d7364332-93db-4f71-bdd9-ed322c401bf8", after(cuboid(9, 1, 1, ["90", "10", "10"], true))),
        q("d4a3871b-1fc8-4ea3-b8e0-910cbfb5ff69", net(10, 5, 4, ["40", "20", "floor", "top"])),
        q("5a7d80dc-f593-4077-a159-058dde215e5e", after(net(6, 4, 2.5, ["15", "10", "", ""])), { trap: "12.5 cans rounds up to 13, never down." }),
        q("83a6b1e6-d6d6-47fb-91a3-a4ec895e364e", { trap: "11.875 cans rounds up to 12, not down to 11.", faster: r`$250 - 2 \times 6.25 = 237.5$ m², then divide by 20 and round up.` }),
      ],
      build: [
        ask("Corner to corner", "The floor of a room is 3 by 4. How long is the floor diagonal?", "5.", undefined, after(triangle(Math.atan(3 / 4) * 180 / Math.PI, ["4", "3", "5"], ""))),
        idea("The longest rod", r`d = \sqrt{l^2 + b^2 + h^2}, \quad \text{cube: } a\sqrt3`, ["The floor diagonal and the height make a right triangle.", "A sphere round a box has this as its diameter."], rod(4, 3, 2, ["l", "b", "h"])),
        q("1a719971-e394-4b27-a08c-857c7dedbafd", after(rod(21, 16, 12, ["21", "16", "12"])), { faster: r`$29^2 - 21^2 = 400$, and $400 - 16^2 = 144$.` }),
        q("7da6d548-8e0e-4514-8540-ea3f6dc8a8f0", after(rod(12, 9, 8, ["12", "9", "8"])), { faster: r`$17^2 - 15^2 = 64$, so $H = 8$. Then 9, 12, 15.` }),
        q("ff4c6f59-2281-41c0-83c9-f014e64b8cec", { faster: "Take H = 12: B = 16, L of room = 21, rod = 29." }),
        q("4e2ebb6a-60ae-410e-920f-c0fc982f5b57", { faster: r`Side 1: $l = \sqrt3$ and surface 6. Only $2l^2$ gives 6.` }),
      ],
      exam: [
        idea("Two helpful facts", r`(l+b+h)^2 = d^2 + S, \quad xyz = V^2`, ["d is the diagonal, S the total surface.", "x, y, z are the areas of three faces that meet."]),
        q("764e2857-09dc-4da4-9901-790a3f702c80", { faster: r`$3600^2 \div (225 \times 144) = 400$.` }),
        challenge("0d1ca03a-2e52-4178-9b23-b7bd16a848cf", after(rod(9, 6, 2, ["l", "b", "h"])), { faster: r`$121 + 240 = 361 = 19^2$.` }),
      ],
      close: [
        wrong("Round down the cans", "12.5 litres of paint needs 12 cans", "12 cans cannot cover it. Buy 13.", net(6, 4, 2.5, ["15", "10", "", ""])),
        recap("Walls = floor perimeter × height.", "Rod = √(l² + b² + h²).", "n joined cubes: surface (4n + 2)a².", "(l + b + h)² = d² + S."),
        ...homework("f9773485-1d34-4ba6-a183-b752828a7565", "d983177a-b794-4ed1-8c21-4fd0777d76d6", "6e755c7c-749c-4728-875b-99e3ce107644", "a2a072a2-3a11-413f-9d0c-75168ffdfcdc", "faa0123e-9459-4132-b097-fd670852c111"),
      ],
    },
    {
      title: "Cylinders",
      goal: "Use the curved surface, total surface and volume of a cylinder.",
      recall: [
        ask("Volume", "A cylinder has radius 7 and height 10. Its volume with π = 22/7?", "1540.", undefined, after(solids(cylinder(7, 10, ["7", "10"])))),
        ask("Circle", "A circle is 44 round. Its radius?", "7."),
      ],
      basic: [
        ask("Unroll it", "Cut the side of a tin and lay it flat. What shape is it?", "A rectangle: the rim by the height.", undefined, after(unrolled(7, 10, ["2πr", "h"]))),
        idea("Cylinder", r`V = \pi r^2 h, \quad \text{curved} = 2\pi r h, \quad \text{total} = 2\pi r(r+h)`, ["Rolling a sheet: one side becomes the rim.", "The other side becomes the height."], unrolled(7, 10, ["2πr", "h"])),
        q("45b1011d-ee77-486d-bf02-ebe73939426f", after(solids(cylinder(7, 44, ["7", "44"]))), { faster: r`$r = 7$, so $154 \times 44$.` }),
        q("820add93-aee5-4b44-9ac2-639eedf6e7f5", after(solids(cylinder(7, 22, ["7", "22"], "x"), cylinder(3.5, 44, ["3.5", "44"], "y"))), { trap: "1 : 1 is the curved surface. The volumes differ." }),
        q("69e8c8ab-bf74-461a-88b8-806e208c5d63", { faster: r`Volume goes as $\text{rim}^2 \times \text{height}$.` }),
        q("764ec28c-8843-4355-bb8f-6e9f82c1ac7d", after(solids(cylinder(3.14, 3.14, ["π", "π"]))), { faster: "Curved is half the total only when r = h." }),
      ],
      build: [
        ask("Which is bigger", "For a cylinder with r = h, how does curved compare with total surface?", "Curved is half.", undefined, after(solids(cylinder(5, 5, ["r", "r"])))),
        idea("Two clean facts", r`\frac{\text{curved}}{\text{total}} = \frac{h}{r+h}, \qquad V = \frac{\text{curved} \times r}{2}`, ["Given r : h as 2 : 3, write 2k and 3k.", "Find k from the volume."], solids(cylinder(2, 3, ["2k", "3k"]))),
        q("9e07281d-f23d-4642-a8e8-49ae6da27530", after(solids(cylinder(3, 6, ["r", "2r"])))),
        q("e17e0a50-b0dd-4408-89b2-25e2826c36fa", after(solids(cylinder(7, 7, ["7", "7"]))), { faster: "Curved = half the total means r = h." }),
        q("6932cb10-62c1-4b98-b360-4362fcd1c488", after(solids(cylinder(7, 10.5, ["7", "10.5"]))), { trap: "462 is only the curved surface." }),
        q("9c023322-17e9-4b35-9a9c-70dbceed1e38", solids(cylinder(10, 15.9, ["10", ""])), { faster: r`$V = 1000 \times 10 \div 2$.` }),
        q("9ff55aed-bb2e-487f-b2a6-34d359c46b77", after(solids(cylinder(7, 14, ["7", "14"]))), { faster: "r × h = 98 and r + h = 21: 7 and 14." }),
      ],
      exam: [
        q("d1116bc7-127a-49d3-9568-3a68c4e94f18", after(solids(cylinder(4, 10, ["4", "10"]))), { trap: "4 cm is the radius. The question asks the diameter." }),
        challenge("72b8f1c8-0d21-428a-bebc-38bb3ddbbc40", figure("The end of a pipe: two circles with one centre.", 216, { type: "circle", x: 140, y: 108, r: 100, fill: 0 }, { type: "circle", x: 140, y: 108, r: 80, fill: 1 }, line([140, 108], [240, 108], { step: 1 }), line([140, 108], [140, 28], { step: 2 }), words(252, 108, "R", { side: "start", bold: true, step: 1 }), words(132, 60, "r", { side: "end", bold: true, step: 2 })), { faster: r`$R - r = 0.5$. Then $99 = \pi \times 14 \times 0.5 \times (R + r)$.` }),
      ],
      close: [
        wrong("Diameter as radius", r`A well of diameter 2 m: volume $= \pi \times 2^2 \times h$`, r`Halve it first: $\pi \times 1^2 \times h$.`, solids(cylinder(1, 3, ["1", "h"]))),
        recap("Volume = πr²h.", "Curved surface = rim × height.", "r = h when curved is half the total.", "Volume = curved × r ÷ 2."),
        ...homework("08b55c1e-79c1-45a0-ad84-63406cc26043", "dfa72ab4-b1c1-4183-87c8-9fb9b8878fde", "c0fe3c7b-1813-4521-9250-f5220280f73f", "4dcdbe92-1a8c-4764-947e-4746c517c583", "fec2c25e-d45c-4019-8ee7-860370acacce"),
      ],
    },
    {
      title: "Cones",
      goal: "Use radius, height and slant of a cone, and compare two cones.",
      recall: [
        ask("Right triangle", "The two short sides are 3 and 4. The longest?", "5.", undefined, after(triangle(Math.atan(4 / 3) * 180 / Math.PI, ["3", "4", "5"], ""))),
        ask("A third", "A cylinder holds 30. A cone of the same base and height holds?", "10.", undefined, after(solids(cylinder(5, 8, ["", ""], "30"), cone(5, 8, ["", ""], "10")))),
      ],
      basic: [
        ask("Which length", "For the cloth of a tent, do we use the height or the slant?", "The slant.", undefined, after(solids(cone(5, 12, ["5", "12", "13"])))),
        idea("Cone", r`l^2 = r^2 + h^2, \quad V = \tfrac13\pi r^2 h, \quad \text{curved} = \pi r l`, ["Volume uses the height h.", "Surface uses the slant l."], solids(cone(3, 4, ["r", "h", "l"]))),
        q("138248de-a45d-4311-8c5d-c63da702da7d", solids(cone(4.2, 34.7, ["r", "", "35"])), { trap: "8.4 is the diameter." }),
        q("b098b699-dd11-4f7b-b117-74acbb30bf8d", after(solids(cone(70, 38.7, ["70", "h", "80"]))), { trap: "Change 1.76 m² to 17,600 cm² first." }),
        q("f9785cbb-e1b3-4700-a237-cbdd08b67ed2", after(solids(cone(7, 24, ["7", "24", "25"]))), { faster: "7, 24, 25: the curved surface is 22 × 25 = 550." }),
        q("9b77a3d4-cf45-48a3-83e5-cbd344323db7", after(solids(cone(6, 3.6, ["6", "", "7"]))), { faster: r`Area 132, so length $= 132 \div 3$.` }),
      ],
      build: [
        ask("Angle 90", "A cone has 90° at its top. Compare radius and height.", "They are equal.", undefined, after(triangle(45, ["r", "h = r", "l"], "45°"))),
        idea("The angle at the top", r`\text{half angle } \alpha: \; r = l\sin\alpha, \; h = l\cos\alpha`, ["Halve the angle at the top first.", "90°: r = h. 60°: r = l ÷ 2.", r`120°: $h = \tfrac l2$, $r = \tfrac{\sqrt3}{2} l$.`], solids(cone(5, 5, ["r", "h", "l"]))),
        q("b54632f7-0742-4193-b3e4-5d8fc521fcbc", after(solids(cone(1, 1, ["r", "r"]))), { faster: "90° at the top: h = r." }),
        q("4cc32efd-742e-4770-a53f-89ec1805cb34", after(solids(cone(7, 12.1, ["7", "7√3", "14"]))), { trap: r`$1078\sqrt3$ forgets the one third.` }),
        q("b64814e4-89d3-4eb5-803a-bdd6f771c3fb", after(solids(cone(5.2, 3, ["3√3", "3", "6"])))),
        idea("Two cones", r`\frac{V_1}{V_2} = \frac{r_1^2 h_1}{r_2^2 h_2}`, ["Square the radius ratio.", "Then multiply by the height ratio."], solids(cone(4, 6, ["4", "6"], "A"), cone(5, 6, ["5", "6"], "B"))),
        q("69a1d6ca-5698-4e1c-b624-a648163e553c", after(solids(cone(4, 5, ["4", ""], "A"), cone(5, 12.8, ["5", ""], "B"))), { trap: "16 : 25 is only the radius squared." }),
        q("7037b939-03f2-4fe8-b77e-07af04eb8826", after(solids(cone(3, 1, ["3", "1"]), cone(1, 3, ["1", "3"]))), { trap: "9 : 1 forgets the heights." }),
      ],
      exam: [
        q("29381238-ebd4-4c5b-8d0b-7a794caf3e6a", after(solids(cone(3, 3, ["3", "3"]))), { faster: "1 m from the middle loses 1 m of height, so the radius is 3." }),
        challenge("7633b02b-2f63-4142-9944-18a924aa9bfb", solids(cone(3.99, 6.91, ["r", "h", "l"]))),
      ],
      close: [
        wrong("Slant in the volume", r`$r = 9$, $l = 15$: $V = \tfrac13\pi \times 81 \times 15$`, r`Find h first: $h = 12$, so $V = 324\pi$.`, solids(cone(9, 12, ["9", "12", "15"]))),
        recap("l² = r² + h².", "Volume uses h, cloth uses l.", "Halve the angle at the top.", "Volume ratio = radius² ratio × height ratio."),
        ...homework("287c13e9-8b9b-41f6-8032-770fde535ba5", "6d752bfc-2e1f-435c-ab8f-a87f13879101", "feea7c6d-9501-4fe1-859c-705ae1c1b338"),
      ],
    },
    {
      title: "Spheres and changing size",
      goal: "Use sphere formulas and see what happens when a length is scaled.",
      recall: [
        ask("Cube of 2", "A cube of edge 2 and one of edge 4. How many times more volume?", "8 times.", undefined, after(solids(block(2, 2, 2, ["2", "2"]), block(4, 4, 4, ["4", "4"])))),
        ask("Surface", "And how many times more surface?", "4 times."),
      ],
      basic: [
        ask("Half a ball", "Cut a solid ball in two. What is the total surface of one half?", "3πr²: curved 2πr² and a flat circle πr².", undefined, after(solids(dome(5, ["r"])))),
        idea("Sphere", r`V = \tfrac43\pi r^3, \quad S = 4\pi r^2`, [r`Hemisphere: $V = \tfrac23\pi r^3$.`, r`Curved $2\pi r^2$, total $3\pi r^2$.`], solids(ball(5, ["r"]), dome(5, ["r"]))),
        q("e0b2f80e-6567-41fa-8b0e-9cf70b72a569", after(solids(ball(3, ["3"])))),
        q("c7bbda28-71c3-4617-85af-2e87248a68e8", figure("A ball cut into eight equal slices through one line.", 216, { type: "circle", x: 140, y: 108, r: 100, fill: 0 }, ...Array.from({ length: 4 }, (_, i) => line([140 + 100 * Math.sin((i * Math.PI) / 4), 108 - 100 * Math.cos((i * Math.PI) / 4)], [140 - 100 * Math.sin((i * Math.PI) / 4), 108 + 100 * Math.cos((i * Math.PI) / 4)], { step: i + 1 })), words(252, 108, "8 slices", { side: "start", step: 4 })), { faster: r`Curved $\tfrac18 \times 4\pi r^2$, plus two half circles that make $\pi r^2$.` }),
      ],
      build: [
        ask("Double it", "The radius of a ball is doubled. Surface and volume become?", "4 times and 8 times.", undefined, after(solids(ball(2, ["r"]), ball(4, ["2r"])))),
        idea("Scaling", r`\text{length} \times k: \quad \text{area} \times k^2, \; \text{volume} \times k^3`, ["Area ratio: take the square root to get lengths.", "A p% rise means a factor of 1 + p/100."], solids(ball(2, ["1"]), ball(4, ["2"]), ball(6, ["3"]))),
        q("d082fa9d-84e2-4d3a-9846-d4c01e9980c2", after(solids(ball(9, ["r"]), ball(3, ["r ÷ 3"]))), { trap: "One ninth is the area ratio, not the radius ratio." }),
        q("8c693e20-61d3-417b-9665-7e0fda006786", after(solids(ball(3, ["1"]), ball(6, ["2"]))), { faster: "Radius ratio 1 : 2, so volume 1 : 8." }),
        q("caa10210-19a8-4b84-a123-a4dbc413d2be", after(solids(ball(3, ["r"]), ball(6, ["2r"]))), { trap: "700% more means 8 times, not 7." }),
        q("45a3d77b-6e5c-4efe-a733-aad127314d57", { trap: r`Halving 25% gives 12.5. The length is $\sqrt{1.25}$.`, faster: r`$\sqrt{1.25}$ is about $1.118$.` }),
      ],
      exam: [
        idea("Same base", r`\text{cone : hemisphere : cylinder} = 1 : 2 : 3`, ["True when all three have radius r and height r.", "Cone and hemisphere with equal volume: h = 2r."], solids(cone(4, 4, ["r", "r"], "1"), dome(4, ["r"], "2"), cylinder(4, 4, ["r", "r"], "3"))),
        q("33ff31f5-1134-41af-b892-219a74f0bdd0", after(solids(cone(4, 8, ["r", "2r"]), dome(4, ["r"]))), { trap: "1 : 1 would give the cone only half the volume." }),
        q("4f409ee7-9f4e-41c8-80e3-b3680dfa988c", after(solids(cone(4, 4, ["r", "r"]), dome(4, ["r"]), cylinder(4, 4, ["r", "r"]))), { faster: r`$1 + 2 + 3$ parts of $\tfrac13\pi r^3$ make $2\pi r^3$.` }),
        q("7a088b65-85b6-4a33-b583-f442d55dbe8f", after(solids(block(10, 10, 10, ["", ""], "old"), block(11, 12, 15, ["", ""], "new"))), { faster: r`$1.1 \times 1.2 \times 1.5 = 1.98$.` }),
        q("fb42dbd0-5692-4679-89e8-4aac83310aa7", solids(cone(5, 8, ["r", "h"])), { faster: r`Try $p = 10$: the rise is 21%. Only one option gives 21.` }),
        challenge("820aa874-bd44-4a9e-b517-01f297c8006f", { faster: r`$6x^2 = 4\pi y^2$ gives $x \approx 1.45y$.` }),
      ],
      close: [
        wrong("Ratio of areas as radii", "Surfaces are 1 : 4, so volumes are 1 : 64", "Radii are 1 : 2, so volumes are 1 : 8.", solids(ball(3, ["1"]), ball(6, ["2"]))),
        recap("Sphere: 4πr² and 4/3 πr³.", "Area goes as k², volume as k³.", "Cone : hemisphere : cylinder = 1 : 2 : 3.", "Turn a percentage into a factor first."),
        ...homework("8e5c3e4e-0af5-41d9-8619-d3607120fcb9", "5be338ef-537e-4c90-bbdf-ac98936a256d", "b01a6b07-49c4-4e2b-be5a-0cb0c6d314d3", "550ab222-0f2e-4c1c-b9ec-a2d4e419ab64", "e98b45e1-261e-4857-a31a-37af359e675b"),
      ],
    },
    {
      title: "Melting and counting",
      goal: "Keep the volume the same when a solid is melted, poured or cut.",
      recall: [
        ask("Pieces", "A block of 12 is cut into cubes of volume 2. How many?", "6."),
        ask("Cube root", "Which number cubed is 216?", "6."),
      ],
      basic: [
        ask("Melt it", "Two clay balls of volume 5 become one ball. Its volume?", "10. The surface changes, the volume does not.", undefined, after(solids(ball(2, ["5"]), ball(2, ["5"]), ball(2.52, ["10"])))),
        idea("The volume stays", r`V_{\text{old}} = V_{\text{new}}`, ["Cancel π on both sides first.", "Use one unit for every length.", "A hollow body: use only the metal."], solids(ball(3, ["r"]), cylinder(3, 4, ["r", "h"]))),
        q("33be827a-9c0f-4f5d-9e53-b14b6cf770ba", after(solids(ball(3, ["3, hole 2"]), cone(4, 4.75, ["4", "4.75"]))), { faster: r`$\tfrac43(27 - 8) = \tfrac{16h}{3}$.` }),
        q("2122e5d2-5943-4afa-879b-a10f16e54f8a", solids(ball(3, ["3"]), cylinder(5, 4, ["5", "4"])), { faster: r`$36 = 4(25 - r^2)$, so $r = 4$.` }),
        q("cdb5e5df-1840-4158-90bf-7f4ddfc335c9", solids(cylinder(1.75, 16, ["1.75", "16"]), cone(7, 3, ["7", ""])), { faster: r`$1.75^2 \times 16 = \tfrac13 \times 49h$.` }),
      ],
      build: [
        ask("Add cubes", "Balls of radius 1 and 2 melt into one. Is the new radius 3?", "No. 1 + 8 = 9, and the cube root of 9 is about 2.08.", undefined, after(solids(ball(1, ["1"]), ball(2, ["2"]), ball(2.08, ["2.08"])))),
        idea("Balls into balls", r`R^3 = r_1^3 + r_2^3 + r_3^3`, ["The 4/3 π cancels.", r`One ball into n equal balls: the total surface is $\sqrt[3]{n}$ times.`], solids(ball(3, ["r₁"]), ball(4, ["r₂"]), ball(5, ["r₃"]), ball(6, ["R"]))),
        q("41040a6e-078e-4c25-859f-5f0161556d8f", after(solids(ball(3, ["3"]), ball(4, ["4"]), ball(5, ["5"]), ball(6, ["6"]))), { trap: "12 cm adds the radii. Add their cubes." }),
        q("c647de6b-6d68-40df-8bc3-905f18f274e7", solids(ball(3, ["6"]), ball(1, ["2"]), ball(2, ["4"]), ball(2.62, ["x"])), { faster: r`Radius cubed is 18: between $2.6^3$ and $2.7^3$.` }),
        q("9781bc0c-983b-4bd3-8f9c-3c40de29171d", after(solids(ball(3, ["6"]), ball(4, ["8"]), ball(5, ["10"]), ball(6, ["12"]))), { faster: "Surfaces go as 9 + 16 + 25 = 50 and 36: down 14 in 50." }),
        idea("How many", r`n = \frac{\text{big volume}}{\text{small volume}}`, ["Filling cones, bottles or bricks is the same count.", "Change mm and cm to one unit first."], solids(cylinder(6, 7, ["", ""]), cone(2, 3, ["", ""]))),
        q("6de812c8-5330-4533-b2fd-825adc7f6809", solids(cylinder(17.5, 32, ["17.5", "32"]), cone(2, 7, ["2", "7"])), { faster: r`$35^2 \times 32 \times 3 \div (4^2 \times 7)$.` }),
        q("4955159a-37cc-4357-a793-a715db2c0f64", solids(block(21, 11, 7, ["21", "7"])), { faster: "4 mm is 0.4 cm: one coin holds 3.85." }),
      ],
      exam: [
        q("4bad777a-5843-4e99-bfd0-6c64625a6161", solids(ball(1.5, ["1.5"])), { trap: "0.3 cm is the radius of the wire." }),
        q("a32591ff-d17b-4b69-9443-5afdaf392156", solids(ball(3, ["3"])), { faster: r`$\tfrac43 \times 27 \div 0.25^2 = 576$ cm.` }),
        challenge("65083eda-6522-4b4e-8579-6681c3933af4", figure("A round plate with a 150 degree slice cut off. 210 degrees remain.", 216, { type: "sector", x: 140, y: 108, r: 100, from: 150 / 360, to: 1, fill: 0 }, { type: "sector", x: 140, y: 108, r: 100, from: 0, to: 150 / 360, step: 1, dashed: true }, words(260, 60, "150° cut off", { side: "start", step: 1 }), words(260, 150, "210° stays", { side: "start" }))),
      ],
      close: [
        wrong("Add the radii", "Balls of radius 3, 4 and 5 make one of radius 12", r`Add cubes: $27 + 64 + 125 = 216$, so radius 6.`, solids(ball(3, ["3"]), ball(4, ["4"]), ball(5, ["5"]), ball(6, ["6"]))),
        recap("Volume before = volume after.", "Cancel π early.", "Balls into one: add r³.", "Use one unit everywhere."),
        ...homework("30460dad-b4ab-4e25-b17a-5411e2b0390e", "fdc733fc-6548-49c3-ad6f-b1c0ee02adcf", "e39dd0b2-a64a-406e-9c86-f2b78ce7d0e8", "960a042f-8d7f-4917-b0fe-7bf14eab5015", "d4c2befc-0a52-4afa-84dd-35b76b70a669"),
      ],
    },
    {
      title: "Water, rain and flow",
      goal: "Find how high water rises, and how much flows or falls.",
      recall: [
        ask("Units", "How many litres in 1 cubic metre? How many square metres in a hectare?", "1000 litres. 10,000 m²."),
        ask("Tank", "A tank floor is 10 m². Water 2 m deep. Volume?", "20 m³.", undefined, after(cuboid(5, 2, 2, ["5", "2", "2"]))),
      ],
      basic: [
        ask("Drop a stone", "A stone of volume 100 cm³ goes into a jar with base area 50 cm². How much does water rise?", "2 cm.", undefined, after(sunk(5, 2, "2 cm"))),
        idea("Rise of water", r`\text{rise} = \frac{V_{\text{body}}}{\pi R^2}`, ["The body must be fully under water.", "Many balls: multiply one ball's volume by the count."], sunk(5, 2, "rise")),
        q("177e1383-dcee-4bc8-93b2-80193c12344f", after(sunk(6, 1.67, "5/3")), { faster: r`Rise $= \tfrac{4r^3}{3R^2}$.` }),
        q("b77c6952-e5d0-4a83-99b8-027ce996f089", after(sunk(8, 2.33, "7/3")), { faster: r`$\tfrac43 \times 7^3 \div 14^2$.` }),
        q("05933d64-d680-48a4-bfbe-46d415a8f4ca", after(sunk(8, 3, "3")), { faster: "Rise holds 324 × 3 = 972, one ball holds 0.972." }),
        q("daeeae5d-a9a2-4a58-968a-352f9a574816", after(solids(cylinder(3, 6, ["", ""], "V"), ball(3, [""], "2V/3"))), { trap: "2V/3 is what spills out. V/3 stays." }),
      ],
      build: [
        ask("Rain", "1 cm of rain falls on 100 m². How much water?", "1 m³.", undefined, after(cuboid(10, 10, 1, ["10", "10", "1 cm"]))),
        idea("Rain and flow", r`V = \text{area} \times \text{depth}, \quad V \text{ per second} = \text{area} \times \text{speed}`, ["Rain: the depth in metres.", "Flow: the cross section times the length that passes."], solids(cylinder(3, 8, ["", ""]))),
        q("300e97ed-26e7-4227-8937-b133d7df4394", cuboid(10, 10, 1, ["2 ha", "", "5 cm"]), { trap: "5 cm is 0.05 m. Using 0.5 m gives 10,000." }),
        q("e1d249b4-df0b-4e05-8389-70b175942247", solids(cylinder(1, 3.5, ["1", "3.5"])), { faster: r`Vessel holds 11 m³ and $11 \div 440 = 0.025$ m.` }),
        q("1fddbc53-4c1e-4580-b1cb-2e9cc35c4a8f", { trap: "4,000 is in m³. Multiply by 1000 for litres." }),
      ],
      exam: [
        q("8a03c565-de02-468c-8d95-378fd187afb5", solids(cylinder(10, 14, ["10", ""])), { trap: "0.014 m a minute is 1.4 cm, not 14 cm." }),
        q("a0d37a66-a3b5-42c4-95f5-78317524e758", solids(cylinder(7, 20, ["7", ""])), { faster: r`$154000 \div 154 = 1000$ cm a minute.` }),
        q("e961ca8f-af6f-48c3-9f1a-28814db0d7d0", after(cuboid(30, 4, 3, ["30", "4", "3"])), { faster: r`$24 \div (30 \times 0.2)$.` }),
        challenge("b41b835f-95dd-4d3c-b9b6-79e4782614bb", after(solids(cylinder(1, 1, ["1 m", "1 m"]))), { faster: r`Cancel $\pi$: $10^6 \div \tfrac43 = 750000$ seconds.` }),
      ],
      close: [
        wrong("Mixed units", "Rain 5 cm on 2 hectare: 20000 × 5 = 100000 m³", "Use metres: 20000 × 0.05 = 1000 m³.", cuboid(10, 10, 1, ["2 ha", "", "5 cm"])),
        recap("Rise = body volume ÷ base area.", "1 m³ = 1000 litres.", "1 hectare = 10,000 m².", "Write the unit beside every number."),
        ...homework("2bb9c878-d4c6-4a30-ae91-caec3739bbe5", "7934784d-38c0-4f93-a24b-fca5f521d560", "c6e8d11e-4dd1-4da1-b305-f560794de1c1", "147fba83-5304-4713-ba15-1902eb528c95"),
      ],
    },
    {
      title: "Frustum and cut cones",
      goal: "Find the volume of a bucket and the parts of a cone cut across.",
      recall: [
        ask("Similar", "A cone is cut half way down. The small cone's radius is what part of the big?", "One half.", undefined, after(cut(5, 10, 0.5, "half", "half"))),
        ask("Cubed", "What part of the volume is the small cone?", "One eighth.", "(1/2) cubed."),
      ],
      basic: [
        ask("Lift the top", "A cone of volume 80 has a small cone of volume 10 on top. What is left below?", "70.", undefined, after(cut(5, 10, 0.5, "10", "70"))),
        idea("The frustum", r`V = \tfrac13\pi h (R^2 + Rr + r^2), \quad l = \sqrt{h^2 + (R-r)^2}`, ["R and r are the two end radii.", "The slant uses their difference.", r`Curved $= \pi(R + r)l$.`], solids(frustum(5, 3, 6, ["R", "r", "h", "l"]))),
        q("39675c2d-9ac7-4b7c-b536-e40227750ae1", after(solids(frustum(1, 2, 3, ["x", "2x", "3x"]))), { faster: r`$x^2 + 2x^2 + 4x^2 = 7x^2$, times $\tfrac{22}{7} \times x$.` }),
        q("53aa5300-56ee-45ff-ab7f-5d9650d9ec96", solids(frustum(105, 42, 16, ["105", "42", "16"])), { faster: "Difference 63, height 16: 16, 63, 65." }),
        q("f98ecc86-7175-4a05-b77b-4a725aa70366", solids(frustum(2, 9, 24, ["2", "9", "24"])), { faster: r`$8 \times (4 + 18 + 81)$.` }),
        q("dbd81f35-65e1-4565-b165-234394441c8a", solids(frustum(1.25, 1, 1, ["1.25k", "k", "k"]))),
      ],
      build: [
        ask("Cut by a third", "A small cone has a third of the height. What part of the curved surface?", "One ninth.", undefined, after(cut(5, 12, 1 / 3, "h ÷ 3", "2h ÷ 3"))),
        idea("Cut parallel to the base", r`k = \tfrac{\text{small height}}{\text{big height}}: \; \text{volume } k^3, \; \text{surface } k^2`, ["k is measured from the top.", "Frustum gets what is left.", "Height from the base = (1 − k) × height."], cut(5, 10, 0.6, "k h", "(1 − k) h")),
        q("a8174f0e-9737-40ec-838c-a276a2c9472b", after(cut(10, 30, 1 / 3, "10", "20")), { trap: "10 cm is the small cone's height." }),
        q("962ee149-1ba4-4a11-b6fa-3334ceaf0612", after(cut(5, 10, 0.5, "1", "7")), { trap: "1 : 8 is small cone to whole cone." }),
      ],
      exam: [
        q("8e82515d-dc92-4734-bb76-ac5eca7ab189", after(cut(4, 24 / 4, 0.75, "18", "6")), { faster: "Rims 30 and 40 make heights 3 parts and 4 parts." }),
        worked("Slant and area", "A bucket has end radii 6 and 14 and height 15. Find the slant height and curved surface.", ["Difference of radii = 8.", r`Slant $= \sqrt{15^2 + 8^2} = 17$.`, r`Curved $= \pi (6 + 14) \times 17 = 340\pi$.`], r`17 and $340\pi$`, solids(frustum(6, 14, 15, ["6", "14", "15", "17"]))),
        challenge("401220c6-a8bf-4fc2-8fbe-cd2b2fddc1b4", after(cut(5, 10, 0.8, "64", "61")), { faster: "k = 4/5: surface 16 parts and 25 − 16 = 9." }),
      ],
      close: [
        wrong("Slant with the full radius", r`$l = \sqrt{h^2 + R^2}$`, r`$l = \sqrt{h^2 + (R - r)^2}$.`, solids(frustum(6, 14, 15, ["6", "14", "15", "17"]))),
        recap("Frustum = πh(R² + Rr + r²) ÷ 3.", "Slant uses R − r.", "Small cone: volume k³, surface k².", "k is measured from the top."),
        ...homework("58c098bd-3fa6-403b-b05a-6e528037199c", "c6597474-e7d2-4f6a-9b9a-cd636cd3f45e"),
      ],
    },
    {
      title: "Solids joined and solids inside",
      goal: "Add or take away the right faces when two solids meet.",
      recall: [
        ask("Tent", "A tent is a cylinder with a cone on top. Which faces get canvas?", "Both curved faces, not the floor.", undefined, after(solids(cylinder(5, 4, ["", ""]), cone(5, 3, ["", ""])))),
        ask("Hemisphere", "Curved surface of a hemisphere of radius r?", r`$2\pi r^2$.`),
      ],
      basic: [
        ask("On a cube", "A hemisphere sits on one face of a cube. The face circle is hidden. What is added to the surface?", r`$\pi r^2$: you lose a circle and gain $2\pi r^2$.`, undefined, after(solids(block(14, 14, 14, ["14", "14"]), dome(7, ["7"])))),
        idea("Join the solids", r`\text{add the volumes, leave out the hidden faces}`, ["The circle where they meet is inside.", "Cut a cone out of a cylinder: add its curved face."], solids(dome(7, ["7"]), cone(7, 16, ["7", "16"]))),
        q("620dbd8e-8296-45e7-8776-eba021436644", after(solids(dome(7, ["7"]), cone(7, 16, ["7", "16"]))), { faster: r`$\tfrac13\pi \times 49 \times (16 + 14) = 1540$.` }),
        q("e76f2bfd-419b-4837-bf40-832052cedf7f", after(solids(block(14, 14, 14, ["14", "14"]), dome(7, ["7"]))), { trap: "The flat circle is hidden. Add only πr² to the cube." }),
        q("c3c04122-8395-499e-b487-c377c922b383", solids(cylinder(2, 4, ["r", "2r"]), dome(2, ["r"])), { trap: "2 m is the radius, not the height." }),
      ],
      build: [
        ask("Canvas", "Canvas for a tent of radius r, wall h and slant l?", r`$2\pi r h + \pi r l$.`, undefined, after(tent(63, 5, 16, ["63", "5", "16", "65"]))),
        q("430dc7cb-330c-4296-ae74-014d3f9eacd8", tent(50, 10, 5, ["50", "10", "5", ""]), { trap: "25000π is the cylinder only." }),
        q("08885023-01bd-4a3e-951c-41d386518f18", after(tent(63, 5, 16, ["63", "5", "16", "65"])), { faster: r`$\pi r (2h + l) = \tfrac{22}{7} \times 63 \times 75$.` }),
        q("c1b58306-aa2c-4362-a274-fea052b79264", solids(dome(3, ["x"]), cone(3, 6, ["x", "2x"])), { faster: r`Cone $\tfrac23\pi x^3$ and dome $\tfrac23\pi x^3$: total $\tfrac43\pi x^3$.` }),
        q("c2e818d7-7a62-488d-8da8-2a4fb021e584", solids(dome(3, ["x"]), cone(3, 6, ["x", "2x"])), { faster: r`$\pi x^2 (\sqrt5 + 2)$.` }),
      ],
      exam: [
        idea("A sphere inside", r`\text{sphere in cone: radius} = \frac{rh}{r + l}`, ["Look at a vertical cut: a circle inside a triangle.", "Cylinder round a sphere: h = 2r."], sphereInCone(12, 16)),
        q("8e47fce6-af15-47fb-9040-5b1d44ffccfa", after(sphereInCone(12, 16)), { faster: "Triangle area 192, half perimeter 32: radius 6." }),
        q("7e2dd834-5457-494d-813c-2da37792b959", after(sphereInCone(12, 16)), { trap: "288π is what spills out. 768π − 288π stays." }),
        q("c44d2515-1eae-4dfb-b54d-7943fce09139", after(solids(ball(4, ["r"]), cylinder(4, 8, ["r", "2r"]))), { faster: r`Both are $4\pi r^2$.` }),
        challenge("35b530a6-4193-426c-803f-6662db7e3e32", figure("A vertical cut: a cylinder inside a sphere, its corners on the circle.", 216, { type: "circle", x: 140, y: 108, r: 100 }, box(140 - 86.6, 58, 173.2, 100, { fill: 0, step: 1 }), line([140, 108], [226.6, 58], { step: 2 }), words(240, 58, "2x", { side: "start", bold: true, step: 2 }), words(140, 180, "height 2x", { step: 1 }))),
      ],
      close: [
        wrong("The joining circle", "Cone on a hemisphere: add πr² for the base", "That circle is inside. Add only the curved faces.", solids(dome(7, ["7"]), cone(7, 16, ["7", "16"]))),
        recap("Joined faces are not surface.", "Tent canvas = 2πrh + πrl.", "Sphere in a cylinder: same curved area.", "Sphere in a cone: rh ÷ (r + l)."),
        ...homework("6cab5d8f-e6cd-45f7-8f7f-c149da9bdb15", "89cea19c-f936-4336-88e7-14d8ccaa8a93", "517c2f82-f0e9-4bfc-b119-990baca309fc", "99dea6b5-f5f7-46e8-ab9b-6ea72a87f9d2", "3231a5e8-e7c1-4289-b12c-d9fe9a34877c"),
      ],
    },
  ],
);
