import { coords, dot, line, note, path, ring, seg, shape, slid, type Item } from "../coordinateFigures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type P = [number, number];
/** A plan from x0 to x1 and y0 to y1. */
const on = (alt: string, x: P, y: P, ...items: (Item | Item[])[]) => coords(alt, { x, y }, ...items);

/** MHT-CET Maths, Circle. From /notes/mht-cet-maths/circle and the past questions. */
export const CET_MATHS_CIRCLE = chapter(
  { exam: "MHT-CET", subject: "Maths", chapter: "Circle", slug: "cet-maths-circle" },
  [
    {
      title: "Centre, radius and the forms",
      goal: "Read and write a circle in every form, and build a concentric circle.",
      recall: [
        ask("Simplest circle", "Centre and radius of $x^2 + y^2 = 25$?", "(0, 0) and 5.", undefined, after(on("A circle of radius 5 about the origin", [-9, 9], [-6, 6], ring(0, 0, 5), dot(0, 0, "O")))),
        ask("Complete the square", "Write $x^2 - 6x$ as a square minus a number.", r`$(x - 3)^2 - 9$.`),
      ],
      basic: [
        ask("Try first", "Centre and radius of $(x - 2)^2 + (y + 1)^2 = 9$?", "(2, −1) and 3.", undefined, after(on("Circle with centre (2, -1) and radius 3", [-4, 8], [-5, 3], ring(2, -1, 3), [dot(2, -1, "(2, −1)"), seg([2, -1], [5, -1], { says: "3" })]))),
        idea("The general form", r`x^2+y^2+2gx+2fy+c=0`, [r`Centre $(-g, -f)$, radius $\sqrt{g^2+f^2-c}$.`, "It is a circle only if x² and y² have the same number and there is no xy term.", "Make that number 1 before you read g and f."], on("A circle with centre (-g, -f) and radius r", [-8, 4], [-5, 3], ring(-2, -1, 3), [dot(-2, -1, "(−g, −f)"), seg([-2, -1], [1, -1], { says: "r" })])),
        q("7ececc12-ab9d-48f5-9d26-2f704087014d", after(on("Circle with centre (1, -1.5)", [-3, 5], [-4, 2], ring(1, -1.5, Math.sqrt(5) / 2), [dot(1, -1.5, "(1, −3/2)")])), { trap: "a + 1 must equal 3. Then divide by 3 before you halve and flip signs." }),
        q("af101b51-63c8-4a6c-9307-cd91b6442aa1", after(on("Two diameter lines crossing at (1, 2), circle through (1, 1)", [-1, 3.4], [0.3, 3.3], [line(1, 1, -3), line(1, -1, 1)], [dot(1, 2, "(1, 2)"), ring(1, 2, 1), dot(1, 1, "(1, 1)")])), { faster: "Differentiate in x, then in y: 2x − 2 = 0 and −2y + 4 = 0 give the centre (1, 2)." }),
      ],
      build: [
        idea("Diameter and parametric forms", r`(x-x_1)(x-x_2) + (y-y_1)(y-y_2) = 0`, ["This uses the two ends of a diameter.", r`Parametric: $x = h + r\cos\theta$, $y = k + r\sin\theta$.`, "cos goes with x, sin goes with y."], on("A circle on the diameter AB with a point at angle theta", [-6, 6], [-4, 4], ring(0, 0, 3), [seg([-3, 0], [3, 0]), dot(-3, 0, "A"), dot(3, 0, "B")], [dot(1.5, 3 * Math.sin(Math.PI / 3), "P"), seg([0, 0], [1.5, 3 * Math.sin(Math.PI / 3)], { says: "r" })], note(0.9, 0.5, "θ"))),
        q("964fe44c-b8e3-4198-b56f-1fa3e8300783", after(on("Rectangle with its diagonal as diameter", [-6, 10], [-4, 7], shape([[-2, -2], [6, -2], [6, 5], [-2, 5]]), [seg([-2, -2], [6, 5], { dashed: true }), dot(-2, -2, "(−2, −2)"), dot(6, 5, "(6, 5)")], ring(2, 1.5, Math.sqrt(113) / 2))), { faster: "The centre is (2, 3/2), so the equation starts x² + y² − 4x − 3y. One option does." }),
        q("2cb76176-684b-4087-8bec-9d8155ae4bc7", after(on("Point at 150 degrees on a circle about (1, -2)", [-3, 5], [-5, 1], ring(1, -2, 2), [dot(1, -2, "C"), seg([1, -2], [1 - Math.sqrt(3), -1], { says: "2" })], dot(1 - Math.sqrt(3), -1, "P"))), { trap: "The centre is (1, −2), not (−1, 2). And cos 150° is negative." }),
        q("72eb99f6-54c1-4aea-8971-861a5e24ad36", after(on("Circle through (2, 3) and (4, 5) with centre on 4x - y = 3", [-2, 7], [1, 8], [dot(2, 3, "(2, 3)"), dot(4, 5, "(4, 5)")], line(4, -1, -3, { dashed: true }), [dot(2, 5, "(2, 5)"), ring(2, 5, 2)])), { faster: "Only one option has its centre on 4x − y = 3." }),
      ],
      exam: [
        idea("Concentric circles", r`x^2+y^2+2gx+2fy+k=0`, ["Same centre: keep g and f, change only the constant.", "Find the new radius from the extra condition.", "Touching the x-axis: r is the size of the centre's y value. Touching a line: r = distance from the centre."], on("Circles with one centre", [-6, 6], [-4, 4], ring(0, 0, 1.5), ring(0, 0, 2.5), ring(0, 0, 3.5), dot(0, 0, "C"))),
        q("3fc40be6-c621-456c-a94e-05e57cf20642", after(on("Circle about (3, 2) touching the x-axis", [-3, 9], [-1, 5], ring(3, 2, 2), [dot(3, 2, "(3, 2)"), seg([3, 2], [3, 0], { says: "2" })])), { trap: "Radius is the y value 2. Using 3 gives the constant 4.", faster: "Put y = 0. Touching means x² − 6x + c is a perfect square, so c = 9." }),
        q("5f2a7aad-9eb6-4e84-a4d2-de808b457835", after(on("Circle and a concentric circle of double area", [-9, 15], [-6, 10], ring(3, 2, 5), ring(3, 2, Math.sqrt(50)), dot(3, 2, "(3, 2)"))), { trap: "Double area means R² = 2r² = 50. Not R = 2r, and 50 is not the right side." }),
        q("5dac877f-7906-436e-b2ba-8275de110f9c", after(on("Circle about (3, 0) touching x + y + 3 = 0", [-7, 10], [-5, 5], line(1, 1, 3, { says: "x + y + 3 = 0" }), [dot(3, 0, "(3, 0)"), ring(3, 0, Math.sqrt(18))], seg([3, 0], [0, -3], { dashed: true }))), { faster: "r² = (distance)² = 36 ÷ 2 = 18. Constant = 9 − 18 = −9." }),
        challenge("c11c230a-a4db-4586-b9c7-36657ae91843", after(on("Circle touching the parabola y = x² at (1, 1)", [-2, 3], [-0.5, 2.6], path((u) => [u, u * u], -1.6, 1.6, { says: "y = x²" }), [dot(0, 1, "(0, 1)"), dot(1, 1, "(1, 1)")], line(1, 2, -3, { dashed: true }), [dot(0.5, 1.25, "C"), ring(0.5, 1.25, Math.hypot(0.5, 0.25))])), { faster: "(0, 1) and (1, 1) put the centre on x = 1/2. Then use the normal at (1, 1)." }),
      ],
      close: [
        wrong("Not divided first", r`$3x^2 + 3y^2 - 6x + 9y + 6 = 0$ has centre $(3, -\frac92)$`, r`Divide by 3 first: centre $(1, -\frac32)$.`),
        recap("Centre (−g, −f), radius √(g² + f² − c).", "Ends of a diameter: use the diameter form.", "Concentric: change only the constant.", "Put a point or the centre into the options."),
        ...homework("cfa0896f-9eb0-4de7-ab8c-815948b57824", "c422159c-ab1f-41e6-b080-88992f709cf7", "35d7ae43-b56f-492c-8e5b-773a21cebc60", "510691c3-8f10-4bf8-9f3c-f3bc1315bb52", "8730fa44-383d-4db1-82fb-c3775405a525", "2aca0594-def3-4807-801d-00dfde3f4582"),
      ],
    },
    {
      title: "Lines, distances and tangents",
      goal: "Use the distance from the centre, write tangents, and find the nearest and farthest distance.",
      recall: [
        ask("Distance to a line", "How far is $(0, 0)$ from $3x + 4y = 10$?", "2.", undefined, on("Perpendicular from the origin to 3x + 4y = 10", [-3, 6], [-1, 4], line(3, 4, -10, { says: "3x + 4y = 10" }), seg([0, 0], [1.2, 1.6], { dashed: true }))),
        ask("Slopes", "A line is perpendicular to $5x + y = 2$. Its slope?", r`$\frac15$.`),
      ],
      basic: [
        ask("Try first", "A circle has centre $(2, 3)$ and touches the x-axis. Radius?", "3.", undefined, after(on("Circle with centre (2, 3) touching the x-axis", [-5, 9], [-1, 7], ring(2, 3, 3), [dot(2, 3, "(2, 3)"), seg([2, 3], [2, 0], { says: "3" })]))),
        idea("Line and circle", r`p = \frac{|ah+bk+c|}{\sqrt{a^2+b^2}}`, ["p is the distance of the centre from the line.", "p < r: cuts. p = r: touches. p > r: misses.", r`A cut line gives a chord $2\sqrt{r^2-p^2}$.`], on("A line that cuts, a line that touches and a line that misses", [-7, 7], [-4, 5], ring(0, 0, 3), line(0, 1, -1, { says: "cuts" }), line(0, 1, -3, { says: "touches" }), line(0, 1, -4.4, { says: "misses" }))),
        q("cd9075b5-6dd8-4bcb-9330-aaf242b4a477", after(on("Circle about (3, 4) touching 5x + 12y = 11", [-6, 12], [-2, 9], line(5, 12, -11), dot(3, 4, "(3, 4)"), ring(3, 4, 4))), { faster: "Only the constant differs: 3² + 4² − r² = 25 − 16 = 9." }),
        q("455ced01-322f-466a-a1a5-a43fc1a687ac", after(on("Parallel lines x - 2y = m against the circle", [-4, 6], [-1, 5], ring(1, 2, Math.sqrt(5)), dot(1, 2, "(1, 2)"), [line(1, -2, -2, { says: "m = 2" }), line(1, -2, 8, { says: "m = −8" })])), { trap: "m = −8 and m = 2 are tangents: one point only. Counting them gives 11." }),
      ],
      build: [
        idea("Tangent at a point", r`xx_1+yy_1+g(x+x_1)+f(y+y_1)+c=0`, [r`Swap $x^2 \to xx_1$ and $2x \to x + x_1$.`, "The tangent is at 90° to the radius.", r`With slope m on $x^2+y^2=a^2$: $y = mx \pm a\sqrt{1+m^2}$.`], on("A radius and the tangent at its end", [-6, 8], [-4, 5], ring(0, 0, 3), [seg([0, 0], [1.8, 2.4], { says: "r" }), dot(1.8, 2.4, "(x₁, y₁)")], line(3, 4, -15))),
        q("346eaeee-b97b-4f01-81f9-38d3427be8e1", after(on("Diameter of a circle and the tangent at the other end", [-7, 13], [-2, 7], ring(3, 2.5, Math.sqrt(16.25)), [seg([-1, 3], [7, 2]), dot(-1, 3, "(−1, 3)"), dot(7, 2, "(7, 2)")], line(8, -1, -54))), { trap: "All four options pass through (7, 2). Only the slope tells them apart.", faster: "Radius slope is −1/8, so the tangent slope is 8. One option has it." }),
        q("bb7c3bcd-1670-4233-9ffc-6e45791e2868", after(on("Two tangents of slope one fifth to a circle of radius 6", [-14, 14], [-8, 8], ring(0, 0, 6), line(5, 1, -2, { dashed: true }), [line(1, -5, 6 * Math.sqrt(26)), line(1, -5, -6 * Math.sqrt(26))])), { faster: "Perpendicular to 5x + y is always x − 5y + k = 0. Only one option has that shape." }),
        q("25e40db3-2509-40b5-86aa-9f4b86d2ba26", after(on("One line touching two circles", [-3, 12], [-5.8, 2.8], ring(0, 0, Math.sqrt(5)), ring(4, -3, Math.sqrt(5)), line(1, -2, -5), [dot(1, -2, "P"), dot(3, -1, "Q")], [note(9.4, -2.2, "P (1, −2)"), note(9.4, -3.8, "Q (3, −1)")])), { faster: "The point must lie on x − 2y = 5. Only one option does." }),
      ],
      exam: [
        q("954055a8-3c41-4ddf-896d-15105803d6cb", after(on("Tangent to the parabola at (1, 7)", [-6, 6], [4, 14], path((u) => [u, u * u + 6], -2.8, 2.8, { says: "x² = y − 6" }), [line(2, -1, 5), dot(1, 7, "(1, 7)")])), { trap: "Slope at (1, 7) is 2x = 2, so the tangent is 2x − y + 5 = 0." }),
        idea("Nearest and farthest", r`\text{least} = |d-r|, \quad \text{greatest} = d+r`, ["d is the distance from the point to the centre.", "Both points lie on the line through the centre. No calculus.", "From a line that misses: d is the distance of the centre from it."], on("A point with its nearest and farthest points on a circle", [-7, 8], [-4, 4], ring(2, 0, 3), dot(-5, 0, "P"), [seg([-5, 0], [5, 0]), dot(-1, 0, "near"), dot(5, 0, "far"), dot(2, 0, "C")])),
        q("841ed1c4-9fc4-42ea-aef8-85a7a0697938", after(on("Point P inside the circle", [-16, 30], [-12, 22], ring(7, 5, 15), [dot(7, 5, "C"), dot(2, -7, "P")], seg([2, -7], [7 + 75 / 13, 5 + 180 / 13], { says: "d + r" }))), { trap: "d = 13 is less than r = 15, so P is inside. Least is r − d = 2." }),
        q("71eef056-c1ef-4567-a276-a49766467f60", after(on("Tangent, nearest and farthest from a point", [-2, 10], [-2, 4], ring(1, 1, 2), [dot(7, 1, "P"), dot(1, 1, "C")], seg([7, 1], [-1, 1]), seg([7, 1], [5 / 3, 1 + (4 * Math.SQRT2) / 3], { dashed: true, says: "4√2" }))), { faster: "For a point outside, greatest + least = 2d. And d² = tangent² + r² = 36." }),
        challenge("628846bf-92b9-4ccc-b271-dde635a52caf", after(on("Circle between two parallel lines", [-9, 13], [-6, 4], [line(3, -4, 8), line(3, -4, -28)], line(1, 2, 0, { dashed: true }), [dot(2, -1, "(2, −1)"), ring(2, -1, 3.6)])), { faster: "The gap between the parallel lines is the diameter: 36/5. So r² = 324/25." }),
      ],
      close: [
        wrong("Tangent lines counted", "Two distinct points: $-8 \\le m \\le 2$", r`Two points needs $p < r$, so $-8 < m < 2$. The ends only touch.`, on("A line touching a circle at one point", [-6, 6], [-4, 4], ring(0, 0, 3), line(0, 1, -3), dot(0, 3, "one point"))),
        recap("Touching: distance from centre = radius.", "Tangent is at 90° to the radius.", "Tangent of a given slope: two answers.", "Nearest and farthest: |d − r| and d + r."),
        ...homework("32cbde8e-4b0e-4c9f-bd59-b0528f4fff9e", "8f1d6b43-3f03-4b44-8ee6-91d8c466adf9", "797d3ffe-f70f-4eba-8f23-36472af765b6", "cdb054f9-af01-4926-a775-d09ba346eee1", "5ed58d81-bd5b-4a19-bd28-fa1244b43b69", "dfec0f0b-7b4a-4961-8151-aa02fad0af3b"),
      ],
    },
    {
      title: "Tangents from outside and two circles",
      goal: "Find tangent length, area and angle, and decide how two circles sit.",
      recall: [
        ask("Pythagoras", "A right triangle has hypotenuse 13 and one side 5. The third side?", "12."),
        ask("Two centres", "How far apart are the centres $(0, 0)$ and $(6, 8)$?", "10.", undefined, on("Two centres 10 apart", [-2, 9], [-1, 9], [dot(0, 0, "(0, 0)"), dot(6, 8, "(6, 8)")], seg([0, 0], [6, 8], { dashed: true }))),
      ],
      basic: [
        ask("Try first", "$O$ is the centre, radius 3, and $OP = 5$. How long is the tangent from $P$?", "4.", undefined, on("Right triangle of radius, tangent and OP", [-6, 8], [-4, 4], ring(0, 0, 3), [seg([0, 0], [5, 0]), dot(5, 0, "P"), dot(0, 0, "O")], [seg([0, 0], [1.8, 2.4], { says: "3" }), seg([1.8, 2.4], [5, 0])])),
        idea("Tangents from a point", r`L = \sqrt{S_1}`, ["S₁: put the point in the circle equation, with x² and y² having 1.", "The two tangents are equal.", "PAOB is two right triangles, so its area is rL."], on("Two tangents from P making the kite PAOB", [-6, 9], [-4, 4], ring(0, 0, 3), [shape([[5, 0], [1.8, 2.4], [0, 0], [1.8, -2.4]]), dot(5, 0, "P"), dot(0, 0, "O"), dot(1.8, 2.4, "A"), dot(1.8, -2.4, "B")])),
        q("f9fa274d-5e1e-4761-b3af-c2fe25729af1", after(on("Tangents from (1, 7) to a circle of radius 5", [-10, 12], [-6, 9], ring(0, 0, 5), dot(1, 7, "P"), [shape([[1, 7], [-3, 4], [0, 0], [4, 3]]), dot(0, 0, "O")])), { faster: "L² = 1 + 49 − 25 = 25, so L = r. PQOR is a square of side 5." }),
        q("cda13c24-67b9-4b57-bb32-6b9ec90d91c4", after(on("Tangents from (-4, 0) to a circle of radius 2", [-6, 4], [-3, 3], ring(0, 0, 2), dot(-4, 0, "P"), [shape([[-4, 0], [-1, Math.sqrt(3)], [0, 0], [-1, -Math.sqrt(3)]]), dot(0, 0, "O"), dot(-1, Math.sqrt(3), "A"), dot(-1, -Math.sqrt(3), "B")])), { trap: "2√3 is only the tangent length. Area is r × L = 4√3." }),
      ],
      build: [
        idea("Angle between the tangents", r`\sin\frac{\theta}{2} = \frac{r}{OP}`, ["OP cuts the angle into two equal halves.", "If L = r, the angle is 90°.", "Fixed angle: P moves on a circle. At 90°: the director circle."], on("Half angle between two tangents", [-6, 10], [-4, 4], ring(0, 0, 3), [dot(6, 0, "P"), dot(0, 0, "O")], [seg([6, 0], [1.5, 1.5 * Math.sqrt(3)]), seg([6, 0], [1.5, -1.5 * Math.sqrt(3)])], [seg([6, 0], [0, 0], { dashed: true }), seg([0, 0], [1.5, 1.5 * Math.sqrt(3)], { says: "r" })])),
        q("980e9268-8f3f-4a32-961f-7363e9db3468", after(on("Tangents from the origin to a circle about (7, -1)", [-7, 18], [-7, 5], ring(7, -1, 5), dot(0, 0, "O"), [seg([0, 0], [4, 3]), seg([0, 0], [3, -4])])), { faster: "L² = 7² + 1² − 25 = 25, so L = r and the angle is 90°." }),
        q("33791c35-58ea-44b6-9997-b4e625259a23", after(on("Tangents at 60 degrees from a point 8 away", [-12, 14], [-9, 9], ring(0, 0, 4), [dot(8, 0, "P"), seg([8, 0], [2, 2 * Math.sqrt(3)]), seg([8, 0], [2, -2 * Math.sqrt(3)])], ring(0, 0, 8, { dashed: true }))), { trap: "Use half the angle: sin 30° = 4/OP, so OP = 8." }),
        idea("Two circles", undefined, [r`$d > r_1+r_2$: apart, 4 common tangents.`, r`$d = r_1+r_2$: touch outside, 3.`, r`$|r_1-r_2| < d < r_1+r_2$: cut, 2.`, r`$d = |r_1-r_2|$: touch inside, 1. Less: 0.`], on("Two circles moving to touch", [-6, 9], [-4, 4], ring(0, 0, 3), slid([3, 0], ring(5, 0, 2)))),
        q("e5aadccc-b4bb-486b-a9fc-ee181f518b09", after(on("Two separate circles", [-6, 12], [-4, 11], ring(3, 7, Math.sqrt(10)), ring(3, 0, 3), [seg([3, 0], [3, 7], { says: "7" })])), { trap: "Find both radii first: √10 and 3. Their sum is about 6.2, less than 7." }),
      ],
      exam: [
        q("c07c391d-38d5-4d7f-b61d-5158c684c889", after(on("A smaller circle touching a circle of radius 3 inside", [-6, 6], [-4, 4], ring(0, 0, 3), ring(-4 / 3, -1, 4 / 3), [dot(0, 0, "O"), dot(-4 / 3, -1, "C")])), { trap: "Inside touch means d = |r₁ − r₂|, not r₁ + r₂." }),
        q("432de46f-d33f-4112-820c-caaafa03ba8a", after(on("Two equal circles touching outside, the case a = b", [-4, 2], [-3.6, 1.6], ring(-2, 0, Math.SQRT2), ring(0, -2, Math.SQRT2), [dot(-2, 0, "(−a, 0)"), dot(0, -2, "(0, −b)")])), { faster: "Take a = b. Then a√2 = 2√(a² − c), so c = a²/2. Only one option fits." }),
        q("cdb5c79f-59d1-4b6f-9db5-853e2181c946", after(on("Square kite and the quarter of the circle inside it", [-14, 8], [-6, 8], ring(-3, 2, 5), dot(-4, -5, "P"), [shape([[-4, -5], [-7, -1], [-3, 2], [0, -2]]), dot(-3, 2, "C")])), { trap: "Subtract only a quarter of the circle, the part inside the square." }),
        challenge("f3b81147-deb4-4ad5-8b70-141a24811875", after(on("Circle of radius 5 root 2 with tangents from (6, 8)", [-16, 20], [-9, 10], dot(6, 8, "P"), [ring(0, 0, 5 * Math.SQRT2), dot(0, 0, "O")], shape([[6, 8], [-1, 7], [0, 0], [7, 1]]))), { faster: "With OP fixed, area rL is biggest when L = r. Then OP = r√2 = 10, so r = 5√2." }),
      ],
      close: [
        wrong("Half the kite", r`Area of $PAOB = \frac12 rL$`, r`PAOB is two right triangles: area $= rL$.`, on("The kite cut into two triangles", [-6, 9], [-4, 4], ring(0, 0, 3), [shape([[5, 0], [1.8, 2.4], [0, 0]]), shape([[5, 0], [1.8, -2.4], [0, 0]])])),
        recap("Tangent length √S₁, kite area rL.", "Angle: sin of half = r ÷ OP.", "Compare d with r₁ + r₂ and |r₁ − r₂|.", "Touch inside: d = difference of radii."),
        ...homework("e0a8edcc-7ed4-4827-9f1b-8dc3296bb295", "10fc6ec1-f967-42ca-93e2-c85147d36c5c", "e02330af-3fa8-45c1-a779-8c43c3b2c160", "8edcf558-ddba-4adb-8bb3-c3422383acd2", "160bdebd-a31b-4097-8c81-27ccc357f7a3", "e15f2f61-a8cf-40a3-a042-ceef12b1e898", "bafb0b15-bf5c-4d1a-b18d-712024d2ba90"),
      ],
    },
  ]
);
