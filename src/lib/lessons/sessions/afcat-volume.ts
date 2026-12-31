import { areas, box, cuboid, figure, line, numberLine, poly, squares, tank, words } from "../figures";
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

/** AFCAT Surface Area and Volume. From /notes/afcat-maths/surface-area-and-volume, shortened. */
export const AFCAT_VOLUME = chapter(
  { exam: "AFCAT", subject: "Numerical Ability", chapter: "Surface Area and Volume", slug: "afcat-volume" },
  [
    {
      title: "Cubes and boxes",
      goal: "Volume, surface and longest rod, and what doubling does.",
      recall: [
        ask("Floor", "A floor is 4 m by 3 m. Its area?", "12 m².", undefined, after(squares({ across: ["", "", "", ""], down: ["", "", ""], shade: () => true }))),
        ask("Cube root", "Which number times itself three times is 125?", "5."),
      ],
      basic: [
        ask("Count the cubes", "How many unit cubes make this box?", "24.", "4 × 3 in a layer, 2 layers.", cuboid(4, 3, 2, ["4", "3", "2"], true)),
        idea("Box and cube", r`V = lbh \qquad V = a^3`, ["A layer, times how many layers.", "Volume in cm³.", "1000 cm³ = 1 litre. 1 m³ = 1000 litres."], cuboid(4, 3, 2, ["l", "b", "h"], true)),
        q("b521510d-f644-4eb1-98c5-fe1edd0ea4f6", cuboid(6, 4, 3)),
        q("357d8275-b847-412d-9b26-6bf94fe8fcb6", cuboid(10, 6, 2, ["10", "6", "h"])),
        q("71868a57-0fab-4df9-9e0c-beb10d2c9849", after(solids(block(8, 4, 2, ["8", "2"]), block(4, 4, 4, ["4", "4"])))),
        q("49add3a2-b5b6-4d3c-9884-7a10e13fd6dd"),
      ],
      build: [
        ask("Paint it", "How many faces must you paint on a closed box? On its four walls only?", "6, and 4.", undefined, net(6, 3, 4, ["wall", "wall", "top", "floor"])),
        idea("Surface", r`S = 2(lb + bh + hl) \qquad S = 6a^2`, ["Four walls: 2h(l + b), or 4a² for a cube.", "Open tank: leave out the top.", "Wet part: floor and the walls up to the water."], net(6, 3, 4, ["l × h", "", "l × b", "l × b"])),
        q("57f172bc-a554-4146-9599-acf31f5cf39e", cuboid(4, 4, 4)),
        q("a8e9408e-70e5-4446-998f-44a932b56fc3", cuboid(10, 8, 5)),
        q("ded81204-53cb-41f3-89d4-6da66f411b32", cuboid(8, 6, 4)),
        q("97f9e66b-7c62-4db6-a78f-96f8f9bf2dca", after(cuboid(6, 4, 1.25, ["6", "4", "1.25"]))),
        q("83abfd31-2f46-4fdd-ae9b-f4ae965f8b0e"),
      ],
      exam: [
        ask("Longest rod", "Box 3 by 4 by 12. Floor diagonal is 5. Longest rod inside?", "13: 5 and 12 make 13.", undefined, cuboid(4, 3, 12, ["4", "3", "12"])),
        idea("Rod and scale", r`d = \sqrt{l^2 + b^2 + h^2}`, [r`Cube: face $a\sqrt 2$, corner to corner $a\sqrt 3$.`, "Edge k times: surface k², volume k³."], cuboid(1, 1, 1, ["a", "a", "a"])),
        q("8ca81e97-6465-44f2-8480-abb8de51f169", cuboid(4, 3, 5, ["4", "3", "5"])),
        q("cf14b2fc-5618-4016-b8cb-5070fe459614", cuboid(1, 1, 1)),
        q("a8938d5d-c70b-4cde-bc0d-7d4a3335f5f3", solids(block(2, 2, 2, ["2", ""], "8"), block(3, 3, 3, ["3", ""], "27"))),
        q("4892cdea-9636-402c-919e-eae843ecb232"),
        q("c0cbc2dc-47ca-46bc-ba2f-a10a1348e42a", cuboid(4, 2, 1, ["4k", "2k", "k"])),
        challenge("2e1f3b67-98ee-4388-8d16-adc0134371b4", cuboid(6, 3, 1, ["6k", "3k", "k"])),
      ],
      close: [
        wrong("Cube it", "Edge doubled, so volume doubled", "2 × 2 × 2 = 8 times", cuboid(2, 2, 2, ["2", "2", "2"], true)),
        recap("Volume: layers.", "Surface: faces you can see.", "Longest rod: three squares, one root.", "Edges k, surface k², volume k³."),
        ...homework("9a0aa7fe-9e59-49fe-96f3-1dfbd320709b", "94eee179-4ffd-45fc-b5c7-63d10ad6bc81", "841917be-a7a1-4c41-a5bb-723de04a6d02", "9952c80f-6cb2-4e2f-8fe8-d13408f2807e", "6d1e9d74-f830-4919-95c5-ddb034cf2cc8"),
      ],
    },
    {
      title: "Cylinders, prisms and pipes",
      goal: "Base times height, the unrolled side, and hollow pipes.",
      recall: [
        ask("Circle", "Area of a circle of radius 7?", "154."),
        ask("Rim", "Rim of a circle of radius 7?", "44.", undefined, after(numberLine(0, 50, [0, "0"], [44, "44"]))),
      ],
      basic: [
        ask("Pile of coins", "Each coin covers 154 cm². The pile is 10 cm high. Volume?", "1540 cm³: base times height.", undefined, solids(cylinder(7, 10, ["7", "10"]))),
        idea("Base × height", r`V = \pi r^2 h`, ["Any straight solid: base area × height.", "So a prism works the same way.", "Halve the diameter first."], solids(cylinder(7, 10, ["r", "h"]))),
        q("94ebef39-db5a-4d1b-a14e-39cca2bd4ca8", solids(cylinder(7, 10))),
        q("d89af0b3-b846-4a86-a2bf-6e1328c5fd71", solids(cylinder(5, 14, ["5", "h"]))),
        q("52717e04-4fc2-4c3f-a19e-41d178306b2e", solids(cylinder(7, 5, ["r", "5"]))),
        q("8bb903d1-2c93-4e30-8d10-d8bbc3087ed8", solids(cylinder(3.5, 4, ["3.5", "h"]))),
        q("dc60c488-fe0c-40bd-9906-ca799a1249a0"),
        q("451b4f6a-d45f-4a63-9d10-4facc82fa76f"),
      ],
      build: [
        ask("Unroll it", "Peel the label off a tin and lay it flat. What shape?", "A rectangle: the rim by the height.", undefined, unrolled(2, 5, ["rim", "height"])),
        idea("Curved side", r`2\pi r h \qquad \text{total } 2\pi r (r + h)`, ["Pillar: only the curved side.", "Open tank: curved side and one circle.", "Volume ÷ curved side = r ÷ 2."], unrolled(2, 5, ["2πr", "h"])),
        q("656bfd11-2155-4dfc-8adf-8a3c5d0cc646", solids(cylinder(6, 7, ["6", "h"]))),
        q("16cdf48d-56b1-424d-9d34-ad86e14a398d", unrolled(7, 14, ["44", "14"])),
        q("bfa82891-671a-4bd0-8f9b-89ed7f0cfc39", solids(cylinder(3, 7))),
        q("6330121a-b43c-4cfb-91ab-7acad11b8c5e", solids(cylinder(3.5, 4))),
        q("bd3f15a6-479f-4fc5-ab74-f22702113433", solids(cylinder(0.35, 4, ["0.35", "4 m"]))),
        q("f80c7ea5-afb4-48fd-aaae-b7a9ea6c30e2"),
      ],
      exam: [
        ask("Hollow", "Outer radius 5, inner 3. Area of the ring at the end?", "16π, not 4π.", undefined, solids(cylinder(5, 8, ["outer 5", ""]), cylinder(3, 8, ["inner 3", ""]))),
        idea("Pipes and pairs", r`V = \pi h (R^2 - r^2)`, ["Whole surface: outside, inside, two rings.", "Two cylinders: compare r²h with r²h.", "Same volume: thinner means longer."], solids(cylinder(5, 8, ["R", "h"]), cylinder(3, 8, ["r", ""]))),
        q("b336d9cc-e01b-4c1d-ab86-f33bd1471cb4"),
        q("ccc3501b-7247-4ad0-b017-de8c960e4177"),
        q("27ca62e4-2f67-459a-a69e-eda89a75e3ce", after(solids(cylinder(4, 5), cylinder(5, 3.2)))),
        q("11228810-0291-4a15-bbf6-a4d734f18b9a"),
        q("d4e5c2cd-27ef-4d13-ba87-17f0e44a3ab6"),
        q("f316b014-4249-41af-9e1a-243c89b48944", after(solids(cylinder(18, 9)))),
        challenge("36531e2e-1b65-4934-b247-cae4d1ea6966"),
      ],
      close: [
        wrong("Ring", "π × 7 × (5 − 3)² = 28π", "π × 7 × (25 − 9) = 112π", solids(cylinder(5, 7, ["outer 5", "7"]), cylinder(3, 7, ["inner 3", ""]))),
        recap("Base area × height.", "Side unrolled: 2πr by h.", "Pick only the faces you need.", "Pipe: R² − r²."),
        ...homework("0f89985f-c908-4f74-a37e-8a13a43e607f", "d00b43e7-23ea-4086-b381-8bbdfd2c7a90", "ea876340-7a9f-4d11-af6b-8c1fafc08fbd", "085ac610-82be-4c43-b736-8dea2c21f0cc"),
      ],
    },
    {
      title: "Cones, pyramids and buckets",
      goal: "One third, the slant height, and a cone cut across.",
      recall: [
        ask("Pythagoras", "3 and 4 at a right angle. The long side?", "5.", undefined, after(triangle(53.13, ["3", "4", "5"], ""))),
        ask("Cylinder", "Radius 3, height 4. Volume in π?", "36π.", undefined, solids(cylinder(3, 4))),
      ],
      basic: [
        ask("Fill it", "Pour cones of water into a cylinder of the same base and height. How many fill it?", "3.", undefined, after(tank(3, [[1, "cone 1"], [1, "cone 2"], [1, "cone 3"]]))),
        idea("One third", r`V = \tfrac13 \pi r^2 h`, ["Any pointed solid: ⅓ × base × height.", "So a pyramid too.", "Height twice: volume twice. Radius twice: 4 times."], solids(cylinder(3, 6, ["r", "h"], "3 parts"), cone(3, 6, ["r", ""], "1 part"))),
        q("3534d181-8509-4f6a-92b7-4f64a99a99ab", solids(cone(7, 15))),
        q("cc13170d-3e4a-4133-9d4d-abc2941b16be"),
        q("79c9101b-a214-48b1-af01-8174eef7c002"),
        q("cb51ba47-7227-4df2-bce5-0a0d1ccd3d98", after(solids(cone(3, 4, ["r", "h"]), cone(3, 8, ["r", "2h"])))),
        q("1b5ec2da-f87b-4103-b518-06e21fbae2c2", solids(cylinder(3, 6, ["r", "h"]), cone(3, 6, ["r", ""]))),
      ],
      build: [
        ask("Up the side", "A cone: radius 3, height 4. How far up its side?", "5.", undefined, after(solids(cone(3, 4, ["3", "4", "5"])))),
        idea("Slant height", r`l = \sqrt{r^2 + h^2} \qquad \text{curved } \pi r l`, ["Tent cloth: curved side only.", "Whole surface: add the circle.", "Pyramid: ½ × round the base × slant."], solids(cone(3, 4, ["r", "h", "l"]))),
        q("e9fb192e-5211-45ab-b034-1a35b09afeba", solids(cone(3, 4, ["3", "4", "l"]))),
        q("c1d92055-d79f-4762-88c2-a591a4d28e8b", solids(cone(5, 12, ["5", "h", "13"]))),
        q("fa8bf37f-6513-45d9-ab45-4ce9e37318a7", solids(cone(5, 12, ["5", "", "13"]))),
        q("c14427bd-dff8-4b1d-be47-d3a2dffdd119"),
        q("feb1fd5c-2686-4359-b6ea-ee249c810ef6"),
        q("596d36d8-52b4-4926-8838-f429b508c1e6", after(solids(cone(7, 24, ["7", "24", "25"])))),
      ],
      exam: [
        ask("Cut half way", "A cone is cut half way up. What part of the volume is the small cone?", "One eighth.", "All three lengths are halved.", after(cut(5, 10, 0.5, "1 part", "7 parts"))),
        idea("Cut across", r`\frac{\text{small}}{\text{whole}} = k^3`, ["k: small height ÷ whole height.", "Radius and slant shrink by the same k.", "Bucket: ⅓πh(R² + r² + Rr)."], cut(5, 10, 0.5, "1 part", "7 parts")),
        q("57f7dfc3-7744-4516-990a-182d668fba4a", after(cut(5, 10, 1 / 3, "10 cm", "20 cm"))),
        q("4883a1fe-b22f-46fc-a654-5a5ff6a9f1fd", cut(6, 18, 0.5, "radius 3", "radius 6")),
        q("0383aff8-0475-4954-acc6-6e67987851c9", after(cut(5, 10, 0.5, "radius 2.5", "radius 5"))),
        q("86629ba1-3505-43d1-b494-7cc2a64db8b0", solids(frustum(14, 35, 40, ["14", "35", "40"]))),
        q("484e44f0-7759-434a-8e54-ce8a76b79fb8", after(solids(cone(6, 8, ["6", "8", "10"])))),
        challenge("01caca83-c1e4-428c-9345-2bc01e947bad"),
      ],
      close: [
        wrong("Slant or height?", "Cone 3, 4: curved side π × 3 × 4", "Slant 5: π × 3 × 5 = 15π", solids(cone(3, 4, ["3", "4", "5"]))),
        recap("Pointed: one third.", "Surface needs the slant.", "Cut across: k, k², k³.", "Bucket: R² + r² + Rr."),
        ...homework("c64dce64-54fd-4b90-a38b-4c9d27dc14b0"),
      ],
    },
    {
      title: "Spheres and solids together",
      goal: "Balls and bowls, one solid in another, and what surface shows.",
      recall: [
        ask("Cube", "Edges 2 : 3. Volumes?", "8 : 27.", undefined, after(solids(block(2, 2, 2, ["2", ""], "8"), block(3, 3, 3, ["3", ""], "27")))),
        ask("Cone", "Cylinder 3 parts. Same base cone?", "1 part.", undefined, solids(cylinder(3, 6, ["", ""], "3"), cone(3, 6, ["", ""], "?"))),
      ],
      basic: [
        ask("Orange skin", "An orange is peeled. The skin covers 4 circles of its own size. Surface?", "4πr².", undefined, solids(ball(3, ["r"]))),
        idea("Ball", r`S = 4\pi r^2 \qquad V = \tfrac43 \pi r^3`, ["Half ball: curved 2πr², volume ⅔πr³.", "Solid half ball: add the flat face, 3πr².", "Radius k: surface k², volume k³."], solids(ball(3, ["r"], "ball"), dome(3, ["r"], "half ball"))),
        q("fd175230-aa6a-42b7-bbd9-cf3ee011696e", solids(ball(5))),
        q("f08c20f8-9aad-4207-85a4-0955660d3eb7", solids(ball(7))),
        q("e486b646-572a-4d10-a97a-09dc2fafde38", solids(dome(3))),
        q("59dbf951-7b25-43c7-95cd-0ebb93e26cbd"),
        q("cbca496e-6918-4897-94b9-844a77a66ca2", after(solids(ball(2, ["2"], "8"), ball(1, ["1"], "1")))),
        q("76816de8-13e3-4905-872f-1a11dedef9e7", after(solids(ball(7, ["7"], "616"), ball(3.5, ["3.5"], "154")))),
      ],
      build: [
        ask("Snug fit", "The biggest ball in a box 4 cm wide. Its radius?", "2 cm: half the edge.", undefined, solids(block(4, 4, 4, ["4", "4"]), ball(2, ["r"]))),
        idea("One inside another", undefined, ["Ball in a cube: diameter = edge.", "Same r, height r: cylinder 3, half ball 2, cone 1.", "Find the length they share."], solids(cylinder(3, 3, ["r", "r"], "3"), dome(3, ["r"], "2"), cone(3, 3, ["r", ""], "1"))),
        q("52e3dacf-071b-4ffa-a493-5f837cc19090", solids(ball(3), block(6, 6, 6, ["", ""]))),
        q("62ab5a6f-259e-4336-b5a6-a1dc39666d0b"),
        q("e7063bd2-86ce-4c2e-8cc5-18e79f1f4053", after(solids(block(3, 3, 3, ["3", ""]), ball(1.5)))),
        q("ced5d77a-fab7-490a-b361-758c0f566f6c", solids(dome(3, ["r"]), cone(3, 3, ["r", "r"]))),
        q("8680a28b-836e-448b-9351-d71888be8929", solids(cone(4, 6, ["2r", "h"]), cylinder(2, 6, ["r", ""]))),
        q("b5868994-6643-49c1-a068-06f4bee21a12", after(solids(ball(3, ["r"]), cone(3, 12, ["r", "4r"])))),
      ],
      exam: [
        ask("Hidden faces", "A cone sits on a half ball. Which faces can you not see?", "The two flat circles where they meet.", undefined, solids(cone(3, 4, ["3", "4"]), bowl(3, ["3"]))),
        idea("Joined or drilled", undefined, ["Volume: add the parts, or take the hole away.", "Surface: only what you can touch.", "A hole adds its own inside surface."], solids(cone(3, 4, ["3", "4"]), bowl(3, ["3"]))),
        q("754b1a49-8efa-4551-9594-8738e07e7867", solids(cylinder(3, 4), cone(3, 4, ["3", "", "5"]))),
        q("5410234b-eb95-4722-9a68-c6da0f10dc26"),
        q("6d297c21-b4ba-47ac-b90b-43d92041307f", solids(cylinder(3, 6, ["r", "2r"]), ball(3, ["r"]))),
        q("bed5ebae-1e1b-4f3b-a157-3b680095aa67", after(solids(cylinder(3, 3, ["r", "r"]), ball(3, ["r"])))),
        challenge("29b57659-2fba-415d-af15-9cdc955d7e54"),
      ],
      close: [
        wrong("Flat face too", "Solid half ball: surface 2πr²", "2πr² + πr² = 3πr²", solids(dome(3, ["r"]))),
        recap("Ball: 4πr², ⁴⁄₃πr³.", "Half ball: 3πr² in all.", "3 : 2 : 1 at the same r and height.", "Surface: only what you can touch."),
        ...homework("f86f4d43-2127-4440-8504-f01a9c14423f", "66e5c0f6-e95d-4f4f-9ae7-9f6f99520a35", "3aded44a-6022-4937-bab1-1664f1b82357", "32179a5e-f74b-4bac-ba70-1b9317e2cd47"),
      ],
    },
    {
      title: "Melting, water and earth",
      goal: "Volume before equals volume after, in every story.",
      recall: [
        ask("Cube", "A cube of edge 9. Volume?", "729.", undefined, solids(block(9, 9, 9, ["9", "9"]))),
        ask("Ball", "Radius twice. Volume?", "8 times.", undefined, after(solids(ball(1, ["1"], "1"), ball(2, ["2"], "8")))),
      ],
      basic: [
        ask("Clay", "A clay box is rolled into a ball. What stays the same?", "The volume. Not the surface.", undefined, after(solids(block(4, 4, 4, ["", ""]), ball(2.4814, [""])))),
        idea("Melt and make", r`V_{\text{before}} = V_{\text{after}}`, ["Write both volumes and cancel π.", r`How many small balls: $\left(\frac Rr\right)^3$.`, r`Many into one: $R^3 = r_1^3 + r_2^3 + \dots$`], solids(ball(4, ["R"]), ball(1, ["r"]), ball(1, ["r"]), ball(1, ["r"]))),
        q("a019c108-b55d-4f9a-964a-c7c2a10a7ab7"),
        q("9b82d9d0-6b02-495b-8fe6-0863ef51534a", after(solids(ball(0.2, ["0.2"], "27"), ball(0.6, ["0.6"], "one")))),
        q("6d687c07-4e4c-40c1-bfc9-772871fd7e99", after(solids(cylinder(3, 32), ball(6)))),
        q("1320e0ea-8ead-4d0c-a319-913c11cabdac", after(solids(cylinder(60, 10, ["60", "10"]), ball(30, ["30"])))),
      ],
      build: [
        ask("Bath time", "You sit in a full bath. Why does it spill?", "Your body pushes its own volume out.", undefined, sunk(8, 3, "?")),
        idea("Rise of water", r`\text{rise} = \frac{\text{volume sunk}}{\text{area of the base}}`, ["Many bodies: multiply first.", "Both in cm, or both in m."], sunk(8, 3, "the rise")),
        q("741633ee-9f17-473b-a246-f767aab58b03", after(sunk(8, 4.05, "4.05 cm"))),
        q("a4a5abbc-8af6-4b47-9563-67d2cb64a11d"),
        q("69cc88a4-f0ff-4408-8b55-e921d1b2a510"),
        q("d922acd6-c819-4025-b0f0-2a26d9aa10f7", solids(cone(3, 6, ["r", "h"]), cylinder(6, 2, ["2r", "?"]))),
        q("194df1f6-4eaf-4a06-bd36-8882c1490011"),
      ],
      exam: [
        ask("Flow", "Water moves 10 m in a second through a pipe of end area 2 m². How much comes out?", "20 m³: a rod of water 10 m long.", undefined, figure("A pipe with the water that passes in one second, 10 metres long.", 130, glide([-300, 0], box(60, 30, 380, 50, { fill: 1, step: 1 })), line([20, 30], [540, 30]), line([20, 80], [540, 80]), words(250, 106, "10 m in a second", { bold: true, step: 2 }))),
        idea("Dig and flow", r`\text{per hour} = \text{end area} \times \text{speed}`, ["Earth spread: volume ÷ area covered.", "On the rest of the field: take the pit's area away.", "1 m² = 10,000 cm²."], areas([["field", 12, 10, "12", "10"], ["pit", 5, 4, "5", "4"]], "true shape")),
        q("0804adb3-8ab1-4c55-8c56-013d7c6483c9", areas([["field", 12, 10, "12", "10"], ["pit", 5, 4, "5", "4"]], "true shape")),
        q("e8c03041-1e86-4b75-b2e0-32c4bc7871a3"),
        q("d0e103b5-b9e3-46d0-9908-b1d4d75d0171"),
        q("ed173914-820a-4010-997a-de6d4a744dbd"),
        challenge("4307c3f5-01f5-4d86-9e99-25dc83e8e930"),
      ],
      close: [
        wrong("Rest of the field", "Earth spread on 12 × 10 = 120 m²", "120 − 20 = 100 m²: the pit is not covered", areas([["field", 12, 10, "12", "10"], ["pit", 5, 4, "5", "4"]], "true shape")),
        recap("Volume stays.", "Small balls: cube of R ÷ r.", "Rise: volume ÷ base.", "Flow: end area × speed."),
        ...homework("fe1c2498-6222-46df-8974-e37725947fc4"),
      ],
    },
  ],
);
