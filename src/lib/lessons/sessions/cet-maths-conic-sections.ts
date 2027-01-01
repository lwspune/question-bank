import { coords, dot, line, note, oval, path, seg, shape, type Item } from "../coordinateFigures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type P = [number, number];
/** A plan from x0 to x1 and y0 to y1. */
const on = (alt: string, x: P, y: P, ...items: (Item | Item[])[]) => coords(alt, { x, y }, ...items);
/** y² = 4ax, opening to the right. */
const sideways = (a: number, reach: number) => path((t) => [a * t * t, 2 * a * t], -reach, reach);
/** x² = 4ay, opening up (down when a is negative). */
const upright = (a: number, reach: number) => path((t) => [2 * a * t, a * t * t], -reach, reach);
/** Both branches of (x − h)²/a² − (y − k)²/b² = 1. */
const branches = (a: number, b: number, h = 0, k = 0): Item[] =>
  [1, -1].map((s) => path((u) => [h + s * a * Math.cosh(u), k + b * Math.sinh(u)], -2.5, 2.5));
const foci = (c: number): Item[] => [dot(-c, 0, "S′"), dot(c, 0, "S")];

/** MHT-CET Conic Sections. From /notes/mht-cet-maths and the past questions. */
export const CET_MATHS_CONIC_SECTIONS = chapter(
  { exam: "MHT-CET", subject: "Maths", chapter: "Conic Sections", slug: "cet-maths-conic-sections" },
  [
    {
      title: "The three curves and their parts",
      goal: "Read a parabola, an ellipse and a hyperbola: focus, directrix, latus rectum and eccentricity.",
      recall: [
        ask("Which way?", "Which way does $x^2 = -8y$ open?", "Downwards. y can only be 0 or negative.", undefined, after(on("The parabola x squared = -8y opening downwards", [-9, 9], [-8, 2], upright(-2, 2)))),
        ask("Complete the square", "Write $x^2 - 6x$ as a square minus a number.", r`$(x - 3)^2 - 9$`),
      ],
      basic: [
        ask("Try first", "For $y^2 = 16x$, how far is the focus from the directrix?", "a = 4, so the distance is 2a = 8.", undefined, after(on("Focus (4, 0) and directrix x = -4 of y squared = 16x", [-9, 12], [-10, 10], sideways(4, 1.25), dot(4, 0, "S"), line(1, 0, 4, { dashed: true, says: "x = −4" }), seg([-4, 0], [4, 0], { says: "8" })))),
        idea("The parabola", r`y^2 = 4ax`, ["Focus (a, 0), directrix x = −a.", "Latus rectum: the chord through the focus at 90° to the axis, length 4a.", "x² = 4ay: focus (0, a), directrix y = −a.", "A minus sign turns the curve the other way."], on("A parabola with its focus, directrix and latus rectum", [-5, 7], [-5, 5], sideways(1.5, 1.6), dot(1.5, 0, "S"), line(1, 0, 1.5, { dashed: true, says: "x = −a" }), seg([1.5, -3], [1.5, 3], { says: "4a" }))),
        q("9859416c-fea1-4e2e-b5e5-adb84362513e", after(on("Triangle from the vertex to the ends of the latus rectum of x squared = 20y", [-14, 14], [-2, 10], upright(5, 1.35), [shape([[0, 0], [10, 5], [-10, 5]]), dot(0, 5, "S")], [seg([0, 0], [0, 5], { says: "5" }), seg([-10, 5], [10, 5], { says: "20" })])), { faster: "Base 4a, height a, so the area is 2a². Here 2 × 25 = 50.", trap: "100 is base × height. A triangle takes half of it." }),
        q("57f2328f-2118-47c9-96a0-bb2579000d41", after(on("The parabola (y + 2) squared = -4(x - 1/2) and its directrix", [-8, 5], [-7, 3], path((t) => [0.5 - t * t, -2 - 2 * t], -2.6, 2.6), [dot(0.5, -2, "V"), dot(-0.5, -2, "S")], line(2, 0, -3, { says: "x = 3/2" }))), { trap: "x = 1 forgets the shift. The curve opens left, so go 1 to the right of the vertex x = 1/2." }),
      ],
      build: [
        idea("The ellipse", r`b^2 = a^2(1 - e^2)`, [r`$\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ with $a > b$.`, "Foci (±ae, 0), latus rectum 2b²/a.", "a² is the BIGGER number. Foci lie on that axis."], on("An ellipse with a = 5, b = 3 and ae = 4", [-7, 7], [-4.5, 4.5], oval(0, 0, 5, 3), foci(4), [seg([0, 0], [0, 3], { says: "b" }), seg([0, 0], [4, 0], { says: "ae" }), seg([0, 3], [4, 0], { says: "a" })])),
        q("e0687d5a-ad86-4d80-b77a-d33c1bd50d46", after(on("The point (0, 3) is the same distance from both foci", [-7, 7], [-4.5, 4.5], oval(0, 0, 5, 3), foci(4), [seg([-4, 0], [0, 3], { says: "5" }), seg([4, 0], [0, 3], { says: "5" }), dot(0, 3, "(0, 3)")])), { trap: "In MHT-CET practice, 36 in 100 chose (5, 0). It is 9 from one focus and 1 from the other." }),
        q("ede95403-26ee-43c2-b644-d0ba389697c7", after(on("An ellipse where the angle at B to the two foci is a right angle", [-6, 6], [-3.6, 3.6], oval(0, 0, 3 * Math.SQRT2, 3), foci(3), [seg([-3, 0], [0, 3]), seg([3, 0], [0, 3]), dot(0, 3, "B")], [seg([0, 0], [0, 3], { says: "b" }), seg([0, 0], [3, 0], { says: "ae" })])), { faster: "The right angle at B splits into two 45° angles, so b = ae. Then e = 1/√2." }),
        idea("The hyperbola", r`b^2 = a^2(e^2 - 1)`, [r`$\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$.`, "a² is under the PLUS term, big or small.", "Foci (±ae, 0), and e is more than 1."], on("A hyperbola with a = 4, b = 3 and ae = 5", [-10, 10], [-6, 6], branches(4, 3), foci(5), [seg([-5, 0], [20 / 3, 4]), seg([5, 0], [20 / 3, 4]), dot(20 / 3, 4, "P")])),
        q("f9171b65-68ef-4d98-9ff6-8a7ec0b8fa2b", on("A hyperbola through (3, 0) and (3√2, 2)", [-9, 9], [-4.5, 4.5], branches(3, 2), [dot(3, 0, "(3, 0)"), dot(3 * Math.SQRT2, 2, "(3√2, 2)")]), { faster: "(3, 0) gives a² = 9 at once. The other point gives 2 − 4/b² = 1, so b² = 4 and e² = 1 + 4/9." }),
        q("45d5cabb-8fbb-406c-a749-9e43ad1d6c6e", after(on("An ellipse with centre (1, -2), half-width 8", [-9, 11], [-9, 5], oval(1, -2, 8, Math.sqrt(28)), dot(1, -2, "(1, −2)"), [seg([1, -2], [9, -2], { says: "8" }), seg([1, -2], [1, Math.sqrt(28) - 2], { says: "√28" })]))),
      ],
      exam: [
        q("e1a9536e-8f0e-49cd-b8ab-76c0fcece0d7", after(on("A tall ellipse with half-widths √18 and √32", [-9, 9], [-7, 7], oval(0, 0, Math.sqrt(18), Math.sqrt(32)), [dot(0, Math.sqrt(14), "S"), dot(0, -Math.sqrt(14), "S′")], [seg([0, 0], [Math.sqrt(18), 0]), note(6, 1, "√18"), seg([0, 0], [0, -Math.sqrt(32)], { says: "√32" })])), { trap: "7/16 is e². Take the root." }),
        q("4d5bff09-8ec4-4cb0-9d00-8e0260039a24", after(on("Triangle on the two foci and a point P of the ellipse", [-7, 7], [-5, 5], oval(0, 0, 5, 4), foci(3), [shape([[-3, 0], [3, 0], [1.25 * Math.sqrt(7), 3]]), dot(1.25 * Math.sqrt(7), 3, "P: height 3")], seg([1.25 * Math.sqrt(7), 0], [1.25 * Math.sqrt(7), 3]))), { faster: "Base SS′ = 6 and area 9 give height 3. Put y = 3 in the curve." }),
        q("024e285f-bb67-48cf-901b-dbac6e89c6df", after(on("An ellipse and a hyperbola with the same foci", [-9, 9], [-5, 5], oval(0, 0, 5, 3), foci(4), branches(2, Math.sqrt(12)))), { trap: "x²/12 − y²/4 = 1 also has its foci at ±4, but its e is not 2.", faster: "ae = 4 and e = 2 give a² = 4. Only one option starts with x²/4." }),
        challenge("b795a4f2-6c99-4558-84f9-1c2f2017704d", after(on("A hyperbola with centre (1, 2)", [-8, 10], [-6, 10], branches(Math.sqrt(3), 4, 1, 2), dot(1, 2, "(1, 2)")))),
      ],
      close: [
        wrong("The wrong a²", r`$\frac{x^2}{9} + \frac{y^2}{25} = 1$: $e^2 = 1 - \frac{25}{9}$`, r`The bigger number is a²: $e^2 = 1 - \frac{9}{25}$, so $e = \frac45$. The foci are on the y-axis.`, on("A tall ellipse with its foci on the y-axis", [-8, 8], [-6, 6], oval(0, 0, 3, 5), [dot(0, 4, "S"), dot(0, -4, "S′")])),
        recap("y² = 4ax: focus (a, 0), directrix x = −a.", "Ellipse b² = a²(1 − e²).", "Hyperbola b² = a²(e² − 1).", "Shifted curve: complete the squares first."),
        ...homework("c7df3c47-3a5f-4aa6-8232-fa2e11e8761c", "6a5fbc78-3ef3-49f2-849f-6269a75380ec", "7904fea7-bb9e-46a1-a363-1c3d49a3ab8d", "04c92f14-b551-410e-9584-3918860b5398", "460d8bfd-03df-4598-8e30-4cedc85a1c75", "967af587-a862-44f6-aafa-16b9ddc6281b"),
      ],
    },
    {
      title: "Tangents and right angle crossings",
      goal: "Write a tangent of a given slope to any of the three curves, and use slopes at a crossing.",
      recall: [
        ask("Perpendicular", "What is the slope of a line perpendicular to $4x + 3y = 7$?", "3/4.", "The line has slope −4/3.", after(on("The line 4x + 3y = 7 and a line perpendicular to it", [-6, 6], [-3.5, 4.5], line(4, 3, -7), line(3, -4, 0)))),
        ask("Equal roots", "When does $Ax^2 + Bx + C = 0$ have two equal roots?", r`When $B^2 - 4AC = 0$.`),
      ],
      basic: [
        ask("Try first", "Put $y = x + 1$ in $y^2 = 4x$. How many points do they share?", "One, (1, 2). The line is a tangent.", r`$(x + 1)^2 = 4x$ gives $(x - 1)^2 = 0$.`, after(on("The line y = x + 1 touching y squared = 4x", [-4, 7], [-3, 5], sideways(1, 2.4), line(1, -1, 1), dot(1, 2, "(1, 2)")))),
        idea("Tangent of slope m", r`y = mx + \frac{a}{m}`, [r`For $y^2 = 4ax$: $c = \frac am$.`, r`It touches at $\left(\frac{a}{m^2}, \frac{2a}{m}\right)$.`, r`For $x^2 = 4ay$: $c = -am^2$.`], on("Three tangents to y squared = 4x with slopes 2, 1 and a half", [-4, 7], [-2.5, 5.5], sideways(1, 2.7), [line(2, -1, 0.5), dot(0.25, 1)], [line(1, -1, 1), dot(1, 2)], [line(1, -2, 4), dot(4, 4)])),
        q("1eca3490-87fb-4d9d-9982-cd8c50f90feb", after(on("The line y = x/3 + 3 touching y squared = 4x", [-11, 15], [-4, 8], sideways(1, 3.8), line(1, -3, 9), dot(9, 6, "(9, 6)"))), { faster: "c = a/m, so 3 = 1/m." }),
        q("64b95aca-75c2-4cdf-8f54-5b02dc1ae18e", after(on("The tangent to y squared = 8x parallel to 4x - y + 3 = 0", [-3, 3], [-4, 5], sideways(2, 1.2), line(4, -1, 3, { dashed: true }), line(8, -2, 1))), { trap: "The slope of 4x − y + 3 = 0 is 4. Two options have slope 1/4, to catch a swap." }),
        q("6e558390-0ffc-4ded-b3c6-04f9b295f066", after(on("Tangents at the ends of the latus rectum of y squared = 12x", [-9, 11], [-9, 9], sideways(3, 1.5), seg([3, -6], [3, 6], { says: "LR" }), [line(1, -1, 3), dot(3, 6, "(3, 6)")], [line(1, 1, 3), dot(3, -6)])), { faster: "Tangents at the ends of the latus rectum of y² = 4ax are y = ±(x + a)." }),
      ],
      build: [
        idea("Ellipse and hyperbola", r`c^2 = a^2m^2 \pm b^2`, [r`Line $y = mx + c$.`, "Ellipse: c² = a²m² + b².", "Hyperbola: c² = a²m² − b².", "First make the right side 1."], on("Two tangents of slope 1 to an ellipse", [-9, 9], [-6, 6], oval(0, 0, 4, 3), [line(1, -1, 5), line(1, -1, -5)])),
        q("688f2e71-801a-48cc-83cb-583808dcc5dd", after(on("The lines y = 2x + 16 and y = 2x - 16 touching the hyperbola", [-28, 28], [-22, 22], branches(10, 12), [line(2, -1, 16), dot(-12.5, -9)], [line(2, -1, -16), dot(12.5, 9)])), { trap: "a² is 100 and b² is 144 after dividing by 3600. Do not use 36 and 25." }),
        q("67dcaa46-eb3e-4071-b858-ddea490b71ed", after(on("The lines 3x + 4y = ±12√2 touching the ellipse", [-9, 9], [-6, 6], oval(0, 0, 4, 3), [line(3, 4, 12 * Math.SQRT2), line(3, 4, -12 * Math.SQRT2)])), { trap: "3√2 is c of y = mx + c. Here c = −k/4, so k is 4 times as big." }),
        q("ff6ba583-0945-49d6-beea-d241b1f35469", after(on("A tangent of slope -1/2 cutting a triangle off the axes", [-4, 7], [-2.5, 3.5], oval(0, 0, 2, Math.sqrt(3)), line(1, 2, -4), [shape([[0, 0], [4, 0], [0, 2]]), dot(4, 0, "A"), dot(0, 2, "B")]))),
        q("75c858bc-8a97-406a-a1d0-843fcaa30e7b", after(on("A tangent of slope 3/4 to the hyperbola with its two intercepts", [-9, 11], [-5, 5], branches(Math.sqrt(20), Math.sqrt(5)), line(3, -4, -10), [dot(10 / 3, 0, "10/3"), dot(0, -2.5, "−5/2")])), { faster: "A line of positive slope has intercepts of opposite signs. Only one option does." }),
      ],
      exam: [
        idea("Cutting at right angles", r`m_1 \, m_2 = -1`, ["Take the slope of each curve at the common point.", "Differentiate each equation with respect to x.", "Multiply the two slopes and put −1.", "Use the curves to remove x and y."], on("An ellipse and a hyperbola crossing at right angles", [-5, 5], [-3, 3.4], oval(0, 0, 3, Math.sqrt(5)), branches(1, Math.sqrt(3)), [seg([-0.5, 2.7965], [3.5, 1.076], { dashed: true }), seg([1, 0.775], [2, 3.098], { dashed: true }), dot(1.5, Math.sqrt(15) / 2)])),
        q("ac1049b2-8d16-4ed3-9636-5f50b7a3f9c8", after(on("The parabola y squared = 6x cutting an ellipse at right angles", [-3.5, 4.5], [-2.6, 2.6], sideways(1.5, 1.4), oval(0, 0, 4 / 3, Math.sqrt(32) / 3), dot(0.507, 1.744, "90°")))),
        q("56568a1b-7818-4b87-a338-0af5f0ee08d6", after(on("One line touching both y squared = 4x and x squared = 32y", [-16, 13], [-8, 8], sideways(1, 3.4), upright(8, 0.9), line(1, 2, 4), [dot(4, -4, "(4, −4)"), dot(-8, 2, "(−8, 2)")])), { trap: "In MHT-CET practice, 36 in 100 chose x + 2y − 4 = 0. Here m = −1/2, so c = a/m = −2." }),
        challenge("5e2f93cd-1da3-487a-8c6f-51dbb46b5d8a", after(on("Two tangents from (3, 4) to an ellipse and the chord joining the points of contact", [-6, 7], [-2.5, 4.5], oval(0, 0, 3, 2), dot(3, 4, "P"), [seg([3, 4], [3, 0]), seg([3, 4], [-1.8, 1.6])], [seg([-1.8, 1.6], [3, 0], { dashed: true }), dot(3, 0, "A"), dot(-1.8, 1.6, "B")])), { faster: "x = 3 touches, so A is (3, 0). On AB, x = 3 − 3y, and B has y = 8/5. So AB = √10 × 8/5." }),
      ],
      close: [
        wrong("Plus for a hyperbola", r`$y = x + c$ touches $\frac{x^2}{9} - \frac{y^2}{4} = 1$: $c^2 = 9 + 4$`, r`A hyperbola takes away: $c^2 = 9 - 4 = 5$.`, on("The lines of slope 1 touching a hyperbola", [-9, 9], [-5, 5], branches(3, 2), [line(1, -1, Math.sqrt(5)), line(1, -1, -Math.sqrt(5))])),
        recap("Parabola: c = a/m or c = −am².", "Ellipse adds b², hyperbola takes it away.", "Intercepts come from y = mx + c.", "Right angle: product of slopes −1."),
        ...homework("92d12e9e-c7ad-41c9-9d38-6d9453da23f2", "b9f124c3-014a-473a-addb-543f2eb44731", "c59ed19e-91cc-45bb-ba86-8c510e4b0269", "65dce443-d788-4cbe-8a6a-961197125ddb", "f50dc713-7e0e-4592-b822-4e5f23ec1a48", "c59e89cf-5db6-40b2-8e7d-4bdb137fb021"),
      ],
    },
  ]
);
