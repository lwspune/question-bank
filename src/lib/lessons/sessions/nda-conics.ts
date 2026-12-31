import { coords, dot, line, note, oval, path, ring, seg, shape, slid, type Item } from "../coordinateFigures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type P = [number, number];
/** A plan from x0 to x1 and y0 to y1. */
const on = (alt: string, x: P, y: P, ...items: (Item | Item[])[]) => coords(alt, { x, y }, ...items);
/** y² = 4ax, opening to the right (to the left when a is negative). */
const sideways = (a: number, reach: number) => path((t) => [a * t * t, 2 * a * t], -reach, reach);
/** x² = 4ay, opening up (down when a is negative). */
const upright = (a: number, reach: number) => path((t) => [2 * a * t, a * t * t], -reach, reach);
/** Both branches of x²/a² − y²/b² = 1. */
const branches = (a: number, b: number): Item[] => [1, -1].map((s) => path((u) => [s * a * Math.cosh(u), b * Math.sinh(u)], -2.5, 2.5));
const foci = (c: number): Item[] => [dot(-c, 0, "F′"), dot(c, 0, "F")];

/** NDA Conics. From /notes/nda-maths/conics and the past questions. */
export const NDA_CONICS = chapter(
  { exam: "NDA", subject: "Mathematics", chapter: "Conics", slug: "nda-conics" },
  [
    {
      title: "The parabola",
      goal: "Find the focus, directrix, latus rectum and focal distance of a parabola.",
      recall: [
        ask("Which way?", "Which way does $y^2 = 8x$ open?", "To the right.", undefined, after(on("The parabola y squared = 8x", [-3, 6], [-5, 5], sideways(2, 1.2)))),
        ask("And this?", "Which way does $x^2 = -4y$ open?", "Downwards.", undefined, after(on("The parabola x squared = -4y", [-5, 5], [-5, 2], upright(-1, 2.2)))),
      ],
      basic: [
        ask("Try first", "Find the point on $y^2 = 4x$ with $x = 9$, above the axis.", "(9, 6).", undefined, after(on("The point (9, 6) on y squared = 4x", [-2, 12], [-7, 7], sideways(1, 3.4), dot(9, 6, "(9, 6)")))),
        idea("The standard parabola", r`y^2 = 4ax`, ["Vertex (0, 0), focus (a, 0), directrix x = −a.", "Latus rectum: the chord through the focus, length 4a.", "a negative: opens left. x² = 4ay opens up or down."], on("Parabola with its focus, directrix and latus rectum", [-4, 6], [-5, 5], sideways(1.5, 1.6), dot(1.5, 0, "F"), line(1, 0, 1.5, { dashed: true, says: "x = −a" }), seg([1.5, -3], [1.5, 3], { says: "4a" }))),
        q("f74c0512-9761-43c8-be7d-a4092a690c58", after(on("Focus (-3, 0), directrix x = 3 and the curve", [-9, 5], [-7, 7], line(1, 0, -3, { dashed: true, says: "x = 3" }), dot(-3, 0, "F"), sideways(-3, 1.1))), { faster: "The focus is on the left, so the curve opens left: only one option does." }),
        q("703e9ade-10f3-468b-9c86-c12aad7e27ea", after(on("The parabola y squared = -8x and its directrix", [-6, 4], [-6, 6], sideways(-2, 1.2), dot(-2, 0, "F"), line(1, 0, -2, { says: "x = 2" }))), { trap: "b² + b − 2 = 0 gives 1 and −2. Take −2, as b < 0." }),
        q("8f65e2c3-6979-4d98-a735-20984fec8700", on("The parabola 4x squared + y = 0", [-2, 2], [-5, 1], upright(-1 / 16, 16)), { faster: "Every parabola has e = 1. No working is needed." }),
      ],
      build: [
        idea("Focal distance", r`PF = x + a`, ["A point is as far from the focus as from the directrix.", "For y² = 4ax: distance to the focus is x + a.", "A shifted parabola: complete the square first."], on("A point P with equal distances to focus and directrix", [-4, 8], [-5, 5], sideways(1, 2.3), line(1, 0, 1, { dashed: true }), dot(1, 0, "F"), [seg([4, 4], [1, 0]), seg([4, 4], [-1, 4]), dot(4, 4, "P")])),
        q("ec0d14b1-6d83-4fae-a068-70ae362b1259", after(on("The point (6, 4 root 3) on y squared = 8x", [-4, 10], [-8, 8], sideways(2, 2), line(1, 0, 2, { dashed: true }), [seg([6, 4 * Math.sqrt(3)], [2, 0]), seg([6, 4 * Math.sqrt(3)], [-2, 4 * Math.sqrt(3)]), dot(6, 4 * Math.sqrt(3), "P")])), { faster: "x + a = 8 with a = 2 gives x = 6, and y² = 48." }),
        q("14b1d92b-ff0c-4852-b1aa-2c456f0e31fa", after(on("x squared = -3y with its latus rectum line", [-5, 5], [-5, 2], upright(-0.75, 2.6), dot(0, -0.75, "F"), line(0, 4, 3, { dashed: true }))), { trap: "x² = −3y opens down, and the focus is below: 4y + 3 = 0." }),
        q("139c4c6f-3254-4f56-9081-116cd7dc3e87", after(on("The angle PAQ at the vertex", [-2, 8], [-6, 6], sideways(1, 2.6), [dot(4, 4, "P"), dot(4, -4, "Q"), dot(0, 0, "A")], [seg([0, 0], [4, 4]), seg([0, 0], [4, -4])])), { faster: "AP runs at 45° above the axis, AQ at 45° below." }),
        q("bc4be4db-484c-4a95-bae7-29e448a4683d", after(on("y squared = 4ax and x squared = 4ay meeting", [-3, 7], [-3, 7], sideways(1, 2.6), upright(1, 2.6), line(1, -1, 0, { dashed: true, says: "y = x" }), [dot(0, 0), dot(4, 4, "(4a, 4a)")]))),
        q("48c6f241-5348-4319-a7c8-c2af964061e8", after(on("The parabola (x - 3) squared = -4(y - 2)", [-2, 8], [-3, 4], path((t) => [3 - 2 * t, 2 - t * t], -2.2, 2.2), dot(3, 2, "vertex"), dot(3, 1, "focus"))), { trap: "It opens down, so the focus is a below the vertex, not above." }),
      ],
      exam: [
        q("6a9591db-8f5c-470b-9abd-24c182abbdb5", after(on("The tangent of slope 1 touching y squared = 4x", [-3, 6], [-3, 5], sideways(1, 2.4), line(1, -1, 1), dot(1, 2, "(1, 2)"))), { faster: "Slope of y² = 4x is 2/y. For slope 1, y = 2." }),
        q("71fa80cd-23d8-43b6-83e8-4ef9fa6e3056", on("A chord from the vertex of y squared = x", [-0.3, 2], [-0.9, 1.1], sideways(0.25, 4), seg([0, 0], [1 / 3, 1 / Math.sqrt(3)]), note(0.45, 0.13, "θ")), { faster: "Try θ = 60°: the end is (1/3, 1/√3), so the chord is 2/3." }),
        challenge("2876a2e4-63df-40bb-8232-7adb84114597", after(on("An equilateral triangle inside x squared = root 3 y", [-5, 5], [-1, 6.5], upright(Math.sqrt(3) / 4, 8), shape([[0, 0], [3, 3 * Math.sqrt(3)], [-3, 3 * Math.sqrt(3)]], ["p", "p", ""]))), { trap: "Each side from the vertex makes 30° with the axis, not 45°." }),
      ],
      close: [
        wrong("The sign of the directrix", r`$y^2 = -8x$ has directrix $x = -2$`, r`It opens left with focus $(-2, 0)$, so the directrix is $x = 2$.`, on("y squared = -8x with focus and directrix", [-6, 4], [-6, 6], sideways(-2, 1.2), dot(-2, 0, "F"), line(1, 0, -2, { dashed: true }))),
        recap("y² = 4ax: focus (a, 0), directrix x = −a.", "Latus rectum = 4a.", "Focal distance = x + a.", "Every parabola has e = 1."),
        ...homework("c806693c-7ec3-4166-8e0f-d277a6848dfe", "aa816485-f654-4c01-9634-08ddb764c091", "4a16c33d-3276-4256-a363-5f9d586ac69e", "ec8fb40a-1836-443a-9b27-52b5ddec480e", "279a3c7a-ce9a-4fb9-abd5-aa6d190fe453"),
      ],
    },
    {
      title: "The ellipse: foci and distances",
      goal: "Find a, b and the foci, and use the sum of the focal distances.",
      recall: [
        ask("Cuts", r`Where does $\frac{x^2}{25} + \frac{y^2}{9} = 1$ cut the axes?`, "(±5, 0) and (0, ±3).", undefined, after(on("The ellipse with half-widths 5 and 3", [-7, 7], [-4, 4], oval(0, 0, 5, 3), [dot(5, 0, "5"), dot(0, 3, "3")]))),
        ask("Inside?", r`Is $(1, 1)$ inside $x^2 + 4y^2 = 9$?`, "Yes: 1 + 4 = 5 is less than 9.", undefined, on("The point (1, 1) inside an ellipse", [-4, 4], [-2.5, 2.5], oval(0, 0, 3, 1.5), dot(1, 1, "(1, 1)"))),
      ],
      basic: [
        ask("Try first", "Two pins are 6 cm apart. A string of 10 cm is looped from pin to pin. What curve does the pencil draw?", "An ellipse with a = 5.", undefined, on("A pencil held by a string from two pins", [-7, 7], [-5, 5], foci(3), [seg([-3, 0], [3, 3.2]), seg([3, 0], [3, 3.2]), dot(3, 3.2, "P")], oval(0, 0, 5, 4, { dashed: true }))),
        idea("The ellipse", r`\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1,\quad c^2 = a^2 - b^2`, ["Foci are c from the centre, on the longer axis.", "PF + PF′ = 2a, the length of the major axis.", "Eccentricity e = c/a, less than 1."], on("Ellipse with a, b and c", [-7, 7], [-4.5, 4.5], oval(0, 0, 5, 3), foci(4), [seg([0, 0], [0, 3], { says: "b" }), seg([0, 3], [4, 0], { says: "a" }), note(2, -0.7, "c")])),
        q("2e9d38b0-0e93-4402-8cad-fd05415bd0ea", on("A point on an ellipse joined to both foci", [-7, 7], [-4, 4], oval(0, 0, 5, 3), foci(4), [seg([-4, 0], [2.5, 2.6]), seg([4, 0], [2.5, 2.6]), dot(2.5, 2.6, "P")])),
        q("20b64586-b922-4896-a49e-0631e3673b94", after(on("The ellipse 4x squared + 9y squared = 1", [-0.7, 0.7], [-0.45, 0.45], oval(0, 0, 0.5, 1 / 3), foci(Math.sqrt(5) / 6), dot(0.5, 0, "P"))), { trap: "4x² = x² ÷ (1/4), so a = 1/2 and 2a = 1.", faster: "Take P at the end (1/2, 0): the two distances add to 2a." }),
        q("b069f538-b41a-4a5c-9b4b-d929dcc4b980", after(on("A tall ellipse with foci on the y-axis", [-7, 7], [-6, 6], oval(0, 0, 4, 5), [dot(0, 3, "Q"), dot(0, -3, "R")], [seg([0, 3], [4, 0]), seg([0, -3], [4, 0]), dot(4, 0, "P")])), { trap: "The bigger number is under y², so a = 5, not 4.", faster: "Take P = (0, 5): 2 + 8 = 10." }),
        q("c02c97e5-8e3a-4049-a232-dd4af2f00e8a", after(on("The ellipse x squared + 2 y squared = 1", [-1.6, 1.6], [-1, 1], oval(0, 0, 1, Math.SQRT1_2), foci(Math.SQRT1_2))), { trap: "c = 1/√2 is half. The distance between the foci is 2c." }),
      ],
      build: [
        q("669dd204-4380-4e78-95f2-55816ad51e11", after(on("The ellipse 4x squared + 9 y squared = 1 and its foci", [-0.7, 0.7], [-0.45, 0.45], oval(0, 0, 0.5, 1 / 3), foci(Math.sqrt(5) / 6))), { trap: "In NDA practice, 33 in 100 chose (±√5/3, 0). Here a² = 1/4, not 1/2." }),
        q("65ec7666-7ac6-4dc7-b587-dc24083dcd67", after(on("The race course: an ellipse with flag posts 8 apart", [-7, 7], [-4, 4], oval(0, 0, 5, 3), [dot(-4, 0, "post"), dot(4, 0, "post")], seg([0, 0], [0, 3], { says: "b" }))), { faster: "a = 5, c = 4, so b = 3. Area πab." }),
        q("9c391aa3-dd32-46a2-ac8f-a4bc78dfb2ba", after(on("The centre of the ellipse and its two foci", [-6, 10], [-8, 2], oval(2, -3, 5, 4), [dot(-1, -3, "F′"), dot(5, -3, "F")], dot(2, -3, "(2, −3)"))), { trap: "(2, −3) is the centre, not a point on the ellipse: 3 + 3, not 2a." }),
        q("9a0413fc-f577-4df7-888d-76797ffefd4d", on("An ellipse 3 across and 5 up", [-7, 7], [-6, 6], oval(0, 0, 3, 5), [dot(3, 0, "3"), dot(0, 5, "5")]), { faster: "Semi-axes 5 and 3 give c = 4, so e = 4/5." }),
      ],
      exam: [
        q("88fd7bc8-60a2-42fb-ac23-7d5e0fddd724", after(on("A right angle at the focus to the ends of the minor axis", [-5, 5], [-3.4, 3.4], oval(0, 0, 3 * Math.SQRT2, 3), foci(3), [seg([3, 0], [0, 3]), seg([3, 0], [0, -3])], [dot(0, 3, "B"), dot(0, -3, "B′")])), { trap: "The right angle is at a focus, so b = c, and e = c/a = 1/√2." }),
        q("cf01e03f-e0af-4d0c-816c-257cc6c322f8", on("Focus at (-c, 0) and a point P", [-7, 7], [-4, 4], oval(0, 0, 5, 3), dot(-4, 0, "F"), [seg([-4, 0], [2.5, 2.6]), dot(2.5, 2.6, "P")]), { faster: "Put P = (a, 0): PF is a + c. Only one option gives it." }),
        q("e6dd9f94-4e26-40a0-822c-663dbcb0b270", on("The point (1, 2) outside the ellipse", [-5, 5], [-2.6, 2.6], oval(0, 0, Math.sqrt(10), Math.sqrt(20 / 7)), dot(1, 2, "(1, 2)")), { faster: "2 + 28 = 30 is more than 20: outside." }),
      ],
      close: [
        wrong("a from the wrong term", r`$25x^2+16y^2=400$: $2a = 8$`, r`$\frac{x^2}{16} + \frac{y^2}{25} = 1$: the longer axis is along y, $2a = 10$.`, on("A tall ellipse", [-7, 7], [-6, 6], oval(0, 0, 4, 5), [dot(0, 3), dot(0, -3)])),
        recap("Write it with 1 on the right.", "a² is the bigger number; foci on that axis.", "c² = a² − b², e = c/a.", "PF + PF′ = 2a."),
        ...homework("c8af6a78-76a8-4a95-a675-254d9410c944", "7c786a17-743f-411f-91bc-7b1ad51e1bc0", "09d8f943-acac-4e44-9395-a394beb54743", "e64b0aba-1362-4b70-81c0-dc89ba4806cf", "bec78562-3998-4b22-93b6-89cfba958304"),
      ],
    },
    {
      title: "Building the ellipse",
      goal: "Write the equation from foci, vertices, eccentricity, latus rectum or points.",
      recall: [
        ask("Find c", "An ellipse has $a = 13$, $b = 5$. Find $c$ and $e$.", "c = 12, e = 12/13.", undefined, after(on("Ellipse with half-widths 13 and 5", [-15, 15], [-7, 7], oval(0, 0, 13, 5), foci(12)))),
        ask("Latus rectum", r`Length of the latus rectum of $\frac{x^2}{25} + \frac{y^2}{16} = 1$?`, "2b²/a = 32/5.", undefined, on("The latus rectum of an ellipse", [-7, 7], [-5, 5], oval(0, 0, 5, 4), foci(3), seg([3, -3.2], [3, 3.2]))),
      ],
      basic: [
        ask("Try first", "Write the ellipse with vertices $(\\pm 3, 0)$ and ends of the minor axis $(0, \\pm 2)$.", "x²/9 + y²/4 = 1.", undefined, after(on("Ellipse with half-widths 3 and 2", [-5, 5], [-3, 3], oval(0, 0, 3, 2), [dot(3, 0, "3"), dot(0, 2, "2")]))),
        idea("Facts to use", r`b^2 = a^2(1-e^2)`, [r`Latus rectum $= \frac{2b^2}{a}$.`, r`Directrices $x = \pm\frac ae$.`, "Major axis on y: the bigger number goes under y²."], on("Ellipse with a directrix", [-8, 8], [-4.5, 4.5], oval(0, 0, 5, 3), foci(4), line(1, 0, -6.25, { dashed: true, says: "x = a/e" }))),
        q("8fb55def-aa2d-4272-8b15-0ce3ce8c29fd", after(on("Vertices at 5 and foci at 4", [-7, 7], [-4, 4], oval(0, 0, 5, 3), [dot(-5, 0, "−5"), dot(5, 0)], [dot(-4, 0), dot(4, 0, "F")])), { trap: "b² = 25 − 16 = 9. The foci give c, not b." }),
        q("5a33edf2-36f9-4541-bffe-608371e78d21", { faster: "a = c ÷ e = 8, so 64 stands under x². One option does that." }),
        q("0793fc53-32d7-475c-b08a-aa35fe422a7d", { trap: "The focus is on the y-axis, so 25 goes under y²." }),
      ],
      build: [
        q("bd3a250d-5847-42ca-9268-71005bbea532", after(on("Ellipse with e = 3/4 and latus rectum 4", [-6, 6], [-3.4, 3.4], oval(0, 0, 32 / 7, Math.sqrt(64 / 7)), foci(24 / 7), seg([24 / 7, -2], [24 / 7, 2], { says: "4" }))), { faster: "b² = 2a and 1 − b²/a² = 9/16 give a = 32/7." }),
        q("e680a69d-82fb-4ebe-8c82-03eb88210296", after(on("Ellipse with directrix x = 4", [-4, 6], [-2.6, 2.6], oval(0, 0, 2, Math.sqrt(3)), foci(1), line(1, 0, -4, { says: "x = 4" }))), { faster: "a/e = 4 with e = 1/2 gives a = 2." }),
        q("ad831e0c-9f3d-48e6-8821-712ae87f55b7", on("Foci 8 apart and directrices 25 apart", [-14, 14], [-6, 6], oval(0, 0, Math.sqrt(50), Math.sqrt(34)), foci(4), line(1, 0, 12.5, { dashed: true }), line(1, 0, -12.5, { dashed: true })), { faster: "a² = (ae)(a/e) = 4 × 12.5 = 50." }),
        q("b386ee9e-c42f-406a-b1a8-ffef4c4ea5d6", after(on("An equilateral triangle on the foci and B", [-7, 7], [-5, 5], oval(0, 0, 5, 5 * Math.sqrt(3) / 2), shape([[-2.5, 0], [2.5, 0], [0, 5 * Math.sqrt(3) / 2]], ["2c", "a", "a"]))), { trap: "SB equals a, not b. So a = 2c." }),
        q("d0cef3aa-9789-413f-a8f4-c2d293ce7f77", on("Distances of P to a focus and its directrix", [-6, 10], [-5, 5], oval(0, 0, 5, 4), dot(3, 0, "F"), line(1, 0, -25 / 3, { dashed: true }), [seg([3, 0], [-1, 0.8 * Math.sqrt(24)]), dot(-1, 0.8 * Math.sqrt(24), "P"), seg([-1, 0.8 * Math.sqrt(24)], [25 / 3, 0.8 * Math.sqrt(24)])]), { faster: "Distance to focus = e × distance to directrix: 6 ÷ (3/5) = 10." }),
      ],
      exam: [
        q("6493ceaa-d7d1-4fbe-b6f3-2373c0c58ee3", after(on("Ellipse with centre (-1, 2)", [-6, 4], [-1.5, 5.5], oval(-1, 2, 3, Math.sqrt(5)), dot(-1, 2, "centre"), [dot(-3, 2, "F′"), dot(1, 2, "F")])), { faster: "The centre is (−1, 2): only one pair has this mid-point." }),
        q("9c75d34b-a28e-4365-b1ae-ed6bfdce3bed", after(on("Ellipse with a = 20 and b = 12", [-24, 24], [-14, 14], oval(0, 0, 20, 12), foci(16), seg([16, -7.2], [16, 7.2]))), { trap: "The question adds the full axes, 2a + 2b, not a + b." }),
        challenge("ad56ecf0-e92e-4c8d-ad5d-ae63d3e80113", on("A tall ellipse through (3, 2) and (1, 6)", [-9, 9], [-7, 7], oval(0, 0, Math.sqrt(10), Math.sqrt(40)), [dot(3, 2, "(3, 2)"), dot(1, 6, "(1, 6)")]), { trap: "Major axis on y: e² = 1 − (smaller ÷ bigger)." }),
      ],
      close: [
        wrong("c used as b", r`Vertices $\pm5$, foci $\pm4$: $\frac{x^2}{25}+\frac{y^2}{16}=1$`, r`$b^2 = a^2 - c^2 = 9$.`, on("Ellipse with a 5 and c 4", [-7, 7], [-4, 4], oval(0, 0, 5, 3), foci(4))),
        recap("c = ae, b² = a² − c².", "Directrices at ±a/e.", "Latus rectum 2b²/a.", "Look which axis the foci are on."),
        ...homework("4efe6451-90c2-4bd9-8fb3-75932a1fefaa", "4e8d8138-7fd5-4d93-9a1e-d2dc54ed83d3", "91c43e35-811a-47bf-b29a-95e86227e7e4", "54eda4c2-87ec-432e-906e-57bb00622e76", "d250d57f-3a72-4d55-9afd-9c598f6097ca"),
      ],
    },
    {
      title: "Hyperbola, and naming a conic",
      goal: "Find the foci and eccentricity of a hyperbola, and tell which conic an equation is.",
      recall: [
        ask("Sign", r`What curve is $\frac{x^2}{4} - \frac{y^2}{9} = 1$?`, "A hyperbola.", undefined, after(on("A hyperbola with vertices at 2", [-7, 7], [-6, 6], branches(2, 3)))),
        ask("Add or take?", "For an ellipse $c^2 = a^2 - b^2$. What is it for a hyperbola?", "c² = a² + b².", undefined, after(on("Hyperbola with foci outside the vertices", [-7, 7], [-5, 5], branches(3, 2.5), foci(Math.sqrt(15.25))))),
      ],
      basic: [
        ask("Try first", r`Find the foci of $\frac{x^2}{9} - \frac{y^2}{16} = 1$.`, "(±5, 0).", undefined, after(on("Hyperbola with foci at 5", [-9, 9], [-7, 7], branches(3, 4), foci(5)))),
        idea("The hyperbola", r`\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1,\quad c^2 = a^2 + b^2`, ["e = c/a, more than 1.", "|PF − PF′| = 2a.", "a² is under the positive term, big or small."], on("A point on a hyperbola joined to both foci", [-9, 9], [-6, 6], branches(3, 4), foci(5), [seg([-5, 0], [5, 16 / 3]), seg([5, 0], [5, 16 / 3]), dot(5, 16 / 3, "P")])),
        q("2afe7ee0-6e06-4740-9bf4-e03d7b894a7e", after(on("The hyperbola x squared by 9 minus y squared by 3", [-8, 8], [-5, 5], branches(3, Math.sqrt(3)), foci(Math.sqrt(12)))), { trap: "Divide by 225 first. Then c² = 9 + 3, added, not taken away." }),
        q("d41c9935-13d7-4e66-b5bd-81f6acf4027c", after(on("The hyperbola x squared minus 4 y squared = 1", [-3, 3], [-1.6, 1.6], branches(1, 0.5), foci(Math.sqrt(1.25)))), { trap: "c² = 1 + 1/4. Taking away gives √3, the ellipse rule." }),
        q("5d6036fe-f0a7-4921-8664-f24ff3240513", on("A hyperbola opening up and down", [-7, 7], [-5, 5], [1, -1].map((s) => path((u) => [3 * Math.sinh(u), s * 2 * Math.cosh(u)], -1.6, 1.6)), [dot(0, 2, "2"), dot(0, -2)]), { trap: "sec goes with the positive term: y²/4 − x²/9 = 1, so a = 2." }),
        q("bba062f9-5674-4bc8-ba9f-2b15446a885d", on("The case θ = 45°", [-3, 3], [-2, 2], branches(Math.SQRT1_2, Math.SQRT1_2), foci(1)), { faster: "a² + b² = cos²θ + sin²θ = 1, so the foci are always (±1, 0)." }),
      ],
      build: [
        idea("Name the conic", r`e = 0,\ e < 1,\ e = 1,\ e > 1`, ["In order: circle, ellipse, parabola, hyperbola.", "x² and y² with the same number: a circle.", "Only one of them squared: a parabola. Opposite signs: a hyperbola.", "Complete the squares: right side 0 gives a point or lines."], on("A circle, an ellipse and a parabola side by side", [-7, 9], [-4, 4], ring(-4.5, 0, 2), oval(1, 0, 3, 1.5), path((t) => [5 + t * t / 2, t], -3, 3))),
        q("c979880e-6222-40d7-a9a0-4688edff1af8", on("Circle, ellipse and parabola", [-7, 9], [-4, 4], ring(-4.5, 0, 2, { says: "e = 0" }), oval(1, 0, 3, 1.5), path((t) => [5 + t * t / 2, t], -3, 3, { says: "e = 1" }))),
        q("689a67c6-b1c1-48ce-b006-3ad0fbb59e0b", after(on("The curve 2x squared - 3 y squared = 6", [-6, 6], [-4, 4], branches(Math.sqrt(3), Math.SQRT2))), { faster: "x² and y² have opposite signs." }),
        q("4f521bba-b815-42f5-8142-2b0c193cc9e8", after(on("Only the point (1, 1/2)", [-2, 4], [-2, 3], dot(1, 0.5, "(1, 1/2)"))), { trap: "It looks like an ellipse, but the right side becomes 0: one point." }),
        q("fc41eb9d-7111-4367-9464-4c9287514187", on("Circle, ellipse and hyperbola from one equation", [-7, 7], [-4, 4], ring(0, 0, 2), oval(0, 0, Math.sqrt(10), Math.sqrt(6)), branches(Math.sqrt(24), Math.sqrt(8))), { faster: "Just put each k in: the denominators are (5, 3), (12, −4), (4, 4)." }),
        q("ea25ad10-8964-4694-9e94-1d66e720e6cd", on("A hyperbola from k = 10", [-6, 6], [-4, 4], branches(Math.SQRT2, Math.SQRT2)), { faster: "k = 10 gives x²/2 − y²/2 = 1. k = 0 gives an ellipse." }),
      ],
      exam: [
        q("a502dded-a7ca-44e8-896b-1c6d67f22e15", after(on("Hyperbola with centre (-4, -1)", [-14, 6], [-8, 6], [1, -1].map((s) => path((u) => [-4 + s * 4 * Math.cosh(u), -1 + 3 * Math.sinh(u)], -1.5, 1.5)), dot(-4, -1, "centre"), [dot(-9, -1), dot(1, -1, "F")])), { faster: "Shifting does not change e: use 9 and 16 to get a² = 16, b² = 9." }),
        q("cc892355-09ec-4efd-b812-9a7365bf8fc6", on("A hyperbola and its conjugate", [-5, 5], [-3.5, 3.5], branches(1.5, 1.5), [1, -1].map((s) => path((u) => [1.5 * Math.sinh(u), s * 1.5 * Math.cosh(u)], -1.5, 1.5, { dashed: true })), line(1, -1, 0, { dashed: true }), line(1, 1, 0, { dashed: true })), { faster: "Take a = b: both have e = √2, and 1/2 + 1/2 = 1." }),
        q("ee17843b-a3a6-483b-a11d-febebdaa32db", after(on("Hyperbola with a = 4 and foci at 5", [-9, 9], [-6, 6], branches(4, 3), foci(5), seg([5, -2.25], [5, 2.25]))), { trap: "Halve first: c = 5 and a = 4, so b² = 9." }),
        challenge("25672be2-b528-455b-9cf1-218b60f5c16d", on("An ellipse and a hyperbola", [-7, 7], [-4.5, 4.5], oval(0, 0, 4, Math.sqrt(7)), branches(3, Math.sqrt(7))), { faster: "e₁ = 3/4 and e₂ = 4/3." }),
      ],
      close: [
        wrong("The ellipse rule on a hyperbola", r`$x^2 - 4y^2 = 1$: $c^2 = 1 - \frac14$`, r`A hyperbola adds: $c^2 = 1 + \frac14$, so $2c = \sqrt5$.`, on("Hyperbola with its foci", [-3, 3], [-1.6, 1.6], branches(1, 0.5), foci(Math.sqrt(1.25)))),
        recap("Hyperbola: c² = a² + b², e > 1.", "a² goes with the positive term.", "Complete squares before you name it.", "A shift does not change a, b or e."),
        ...homework("8c4e9d8c-81cd-489e-8020-f02719036f15", "442437f6-fce5-49ad-b093-765e285b0c04", "e826aa41-a17c-4b8c-9c34-c7ee738bb94c", "6de964ec-62e3-47f5-b313-2d51c8fa11f7", "30e6e3de-6273-400d-8e6e-ad390777f843"),
      ],
    },
  ]
);
