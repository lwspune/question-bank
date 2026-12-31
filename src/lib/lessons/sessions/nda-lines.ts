import { coords, dot, line, note, path, ring, seg, shape, slid, type Item } from "../coordinateFigures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type P = [number, number];
/** A plan from x0 to x1 and y0 to y1. */
const on = (alt: string, x: P, y: P, ...items: (Item | Item[])[]) => coords(alt, { x, y }, ...items);
const tri = (a: P, b: P, c: P) => shape([a, b, c]);

/** NDA Lines. From /notes/nda-maths/lines and the past questions. */
export const NDA_LINES = chapter(
  { exam: "NDA", subject: "Mathematics", chapter: "Lines", slug: "nda-lines" },
  [
    {
      title: "Distance, mid-point and ratio",
      goal: "Find distances, dividing points, centroids and a missing vertex.",
      recall: [
        ask("Distance", "How far is $(3, 4)$ from $(0, 0)$?", "5.", undefined, on("A 3, 4, 5 right triangle on axes", [-1, 6], [-1, 5], tri([0, 0], [3, 0], [3, 4]), dot(3, 4, "(3, 4)"))),
        ask("Mid-point", "What is the mid-point of $(2, 1)$ and $(6, 5)$?", "(4, 3).", undefined, after(on("A segment with its mid-point", [0, 8], [0, 6], [seg([2, 1], [6, 5]), dot(2, 1, "(2, 1)"), dot(6, 5, "(6, 5)")], slid([-2, -2], dot(4, 3, "(4, 3)"))))),
      ],
      basic: [
        ask("Try first", "A triangle has $A(0, 0)$, $B(8, 0)$, $C(0, 6)$. How long is $BC$?", "10.", undefined, on("Right triangle with legs 8 and 6", [-1, 10], [-1, 7], tri([0, 0], [8, 0], [0, 6]), [dot(8, 0, "B"), dot(0, 6, "C")])),
        idea("Distance and mid-point", r`d = \sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}`, [r`Mid-point $= \left(\frac{x_1+x_2}{2}, \frac{y_1+y_2}{2}\right)$.`, "The line joining two mid-points of a triangle is half the third side.", "A square's area is half the square of its diagonal."], on("A triangle with the segment joining two mid-points", [-1, 9], [-1, 7], tri([0, 0], [8, 0], [4, 6]), seg([2, 3], [6, 3], { says: "half" }))),
        q("13070d25-50aa-4181-9f95-95602dd1416b", after(on("Mid-points D and E, and BC twice DE", [0, 12], [0, 10], [seg([2, 5], [5, 9]), dot(2, 5, "D"), dot(5, 9, "E")], note(7, 3, "BC = 2 DE"))), { faster: r`$DE = \sqrt{9+16} = 5$, and BC is twice that.` }),
        q("82ef703c-c1d7-4eea-814d-af5ac0f5f624", after(on("Square with diagonal from (2, 3) to (4, 1)", [0, 6], [-1, 5], shape([[2, 3], [4, 3], [4, 1], [2, 1]]), [seg([2, 3], [4, 1], { dashed: true }), dot(2, 3, "B"), dot(4, 1, "D")])), { trap: "BD is the diagonal, not a side.", faster: r`Area $= \frac12 BD^2 = \frac12 \cdot 8$.` }),
        q("c7e0bbfb-de91-4603-826a-073ca4afcdee", after(on("The points (−1, 2) and (−1, −8), 10 apart", [-6, 4], [-10, 4], [seg([-1, 2], [-1, -8], { says: "10" }), dot(-1, 2, "(−1, a)"), dot(-1, -8, "(−1, −4a)")])), { faster: "Both points have x = −1, so the distance is just |5a|." }),
      ],
      build: [
        ask("Cut in a ratio", "$P(1, 1)$, $Q(7, 4)$. Which point cuts $PQ$ in $1 : 2$ from $P$?", "(3, 2).", undefined, after(on("PQ cut in three equal parts", [0, 8], [0, 5], [seg([1, 1], [7, 4]), dot(1, 1, "P"), dot(7, 4, "Q")], slid([-2, -1], dot(3, 2, "(3, 2)"))))),
        idea("Section formula", r`\left(\frac{mx_2+nx_1}{m+n},\ \frac{my_2+ny_1}{m+n}\right)`, ["m goes with the far point, n with the near one.", "To find a ratio, one coordinate is enough.", "A minus ratio means the point is outside the segment."], on("A point dividing a segment in m to n", [0, 10], [0, 4], [seg([1, 1], [9, 3]), dot(1, 1, "P"), dot(9, 3, "Q"), dot(4, 1.75, "m : n")])),
        q("c5b0c644-1e55-425a-917e-ef2e17c00d8d", after(on("The line x + y = 4 cutting PQ", [-3, 7], [-1, 8], seg([-1, 1], [5, 7]), line(1, 1, -4, { says: "x + y = 4" }), [dot(-1, 1, "P"), dot(5, 7, "Q"), dot(1, 3, "R")])), { faster: "Put P and Q in x + y − 4: you get −4 and 8. So PR : RQ = 4 : 8." }),
        q("86e9b380-545e-4e94-8b32-585ec6f4f630", after(on("C on the segment from A to B", [-3, 3], [-5, 1], [seg([-2, -2], [2, -4]), dot(-2, -2, "A"), dot(2, -4, "B")], dot(-2 / 7, -20 / 7, "C"))), { faster: "Use x only: from −2 to −2/7 is 12/7, and on to 2 is 16/7." }),
        q("9af33235-0707-4e5d-9b3e-e85733c27d4b", after(on("A triangle and its centroid", [-1, 12], [-7, 11], [tri([7, 5], [2, -6], [9, 10]), dot(6, 3, "G (6, 3)")])), { faster: "The three x add to 18 and the three y add to 9." }),
        q("64dce5aa-560d-4a75-bc37-1589266bc0a6", after(on("Parallelogram with its diagonals crossing", [-4, 6], [-2, 4], [tri([-2, -1], [1, 0], [4, 3]), dot(-2, -1, "A"), dot(1, 0, "B"), dot(4, 3, "C")], [slid([1, -1], dot(1, 2, "D")), seg([-2, -1], [1, 2]), seg([1, 2], [4, 3])])), { faster: "D = A + C − B, because the diagonals share a mid-point.", trap: "Consecutive means A, B, C in order, so D is opposite B." }),
      ],
      exam: [
        idea("Centroid", r`G = \left(\frac{x_1+x_2+x_3}{3},\ \frac{y_1+y_2+y_3}{3}\right)`, ["Given mid-points through A: the other corner is 2M − A.", "Outside division uses m and −n in the section formula."], on("A triangle with its medians meeting", [-1, 9], [-1, 7], tri([0, 0], [8, 0], [4, 6]), [seg([0, 0], [6, 3], { dashed: true }), seg([8, 0], [2, 3], { dashed: true }), seg([4, 6], [4, 0], { dashed: true }), dot(4, 2, "G")])),
        q("e3654130-74f8-4cc3-a83d-89e87ad82d7d", after(on("Vertex (1, 1) with two mid-points", [-5, 7], [-1, 5], tri([1, 1], [-3, 3], [5, 3]), [dot(1, 1, "A"), dot(-1, 2, "M"), dot(3, 2, "N")], dot(1, 7 / 3, "G"))), { trap: "The mid-points are not corners: first double out to B and C.", faster: "G = (2M + 2N − A) ÷ 3." }),
        q("85ae48f2-19c6-4d3d-9216-c75325517824", after(on("A with the mid-points of AB and AC", [-7, 11], [-2, 6], tri([3, 5], [-5, -1], [9, 3]), [dot(3, 5, "A"), dot(-1, 2, "D"), dot(6, 4, "E")], dot(7 / 3, 7 / 3, "G"))), { faster: "G = (2D + 2E − A) ÷ 3." }),
        q("7946ebca-bff3-47ff-a05e-08d82f3cb606", after(on("Inside and outside division points of a segment", [0, 8], [-6, 8], [seg([4, 3], [5, 7]), dot(4, 3, "A"), dot(5, 7, "B")], [dot(4.4, 4.6, "in"), dot(2, -5, "out")], seg([2, -5], [4.4, 4.6], { dashed: true }))), { faster: r`Inside is $\frac25 AB$ from A, outside is $2AB$ the other way: $\frac{12}{5}AB$.` }),
        challenge("2f6bf043-1e52-43cd-ac74-329aa8c8b435", after(on("Rectangle diagonals and the line y = 2x - 4", [-1, 8], [-2, 5], [seg([1, 3], [5, 1]), dot(1, 3, "(1, 3)"), dot(5, 1, "(5, 1)")], dot(3, 2, "centre"), line(2, -1, -4, { says: "y = 2x + c" }))), { faster: "The other diagonal passes through the centre (3, 2)." }),
      ],
      close: [
        wrong("Weights the wrong way", r`$m : n$ uses $\frac{mx_1 + nx_2}{m+n}$`, r`$\frac{mx_2 + nx_1}{m+n}$: m goes with the second point.`, on("A point near the first end", [0, 10], [0, 4], [seg([1, 1], [9, 3]), dot(1, 1, "P"), dot(9, 3, "Q"), dot(3, 1.5, "1 : 3")])),
        recap("Mid-point: take the average.", "A ratio can be found from x alone.", "Fourth vertex: A + C − B.", "Centroid: average of the three corners."),
        ...homework("c343981a-30ac-444a-a8a5-24ba5afb1195", "e4742fe1-38d9-49ce-a6a4-ad40775a494f", "46e61af9-405a-47c5-9027-8c1e720eb0c6", "e9cdb11f-3f36-491c-8dd6-f6b7be32ebd6", "8ee89254-af29-4560-888a-f3b70d993828"),
      ],
    },
    {
      title: "Slope and the equation of a line",
      goal: "Write a line from its slope, its intercepts or a point on it.",
      recall: [
        ask("Slope", "What is the slope of the line joining $(1, 2)$ and $(3, 8)$?", "3.", undefined, on("A line rising 6 for 2 across", [-1, 6], [-1, 9], seg([1, 2], [3, 8]), [seg([1, 2], [3, 2], { dashed: true, says: "2" }), seg([3, 2], [3, 8], { dashed: true, says: "6" })])),
        ask("Read it", "Where does $y = 2x - 6$ cut the two axes?", "(3, 0) and (0, −6).", undefined, after(on("The line y = 2x - 6", [-2, 6], [-7, 2], line(2, -1, -6), [dot(3, 0, "(3, 0)"), dot(0, -6, "(0, −6)")]))),
      ],
      basic: [
        ask("Try first", "A line makes $45^\\circ$ with the x-axis and passes through $(0, 2)$. Write it.", "y = x + 2.", undefined, after(on("The line y = x + 2", [-4, 4], [-1, 5], line(1, -1, 2, { says: "y = x + 2" }), dot(0, 2, "(0, 2)")))),
        idea("Slope forms", r`y = mx + c, \quad y - y_1 = m(x - x_1)`, [r`$m = \tan\theta$, θ measured from the positive x-axis.`, "For ax + by + c = 0 the slope is −a/b.", "c is the cut on the y-axis. Below the origin it is minus."], on("A line with its angle to the x-axis", [-3, 5], [-1, 5], line(1, -1, 1), [note(0.3, 0.45, "θ"), dot(0, 1, "c")])),
        q("2fb4f52f-d292-4527-b790-4a0c95d51709", after(on("Line cutting -5 on the y-axis at 120 degrees", [-6, 3], [-7, 3], line(Math.sqrt(3), 1, 5), [dot(0, -5, "−5"), note(-1.6, 1, "120°")])), { faster: "Put x = 0: y must be −5. The slope must be minus too." }),
        q("a5659610-7c17-4998-8446-8474da0c0d06", after(on("Line cutting -2 on the y-axis at 30 degrees", [-2, 6], [-4, 3], line(1, -Math.sqrt(3), -2 * Math.sqrt(3)), [dot(0, -2, "−2"), note(4.6, 1.6, "30°")])), { faster: "Put x = 0 in each option. Only one gives y = −2.", trap: "Negative direction: the intercept is −2, not 2." }),
        q("560c8853-5e46-4944-a3c6-b7b37886e95d", on("Lines ax + by + c = 0 in three positions", [-4, 4], [-3, 3], line(1, 0, -2, { says: "x = 2" }), line(0, 1, -1, { says: "y = 1" }), line(1, 1, 0, { says: "x + y = 0" })), { trap: "If a and b are both 0 there is no x or y left, so no line." }),
      ],
      build: [
        ask("Intercepts", "A line cuts 4 on the x-axis and 3 on the y-axis. Write it.", r`$\frac x4 + \frac y3 = 1$, so $3x + 4y = 12$.`, undefined, on("Line through (4, 0) and (0, 3)", [-1, 6], [-1, 4], seg([4, 0], [0, 3]), [dot(4, 0, "4"), dot(0, 3, "3")])),
        idea("Intercept form", r`\frac{x}{a} + \frac{y}{b} = 1`, ["a and b are read only when the right side is 1.", "Equal intercepts: x + y = a.", "An intercept is a number with a sign, not a length."], on("Intercepts a and b of a line", [-1, 7], [-1, 5], seg([6, 0], [0, 4]), [dot(6, 0, "a"), dot(0, 4, "b")])),
        q("90547403-dff5-471c-88aa-37fb5d7ec13b", after(on("Line through (1, -2) with equal intercepts", [-4, 4], [-4, 2], line(1, 1, 1), [dot(1, -2, "(1, −2)"), dot(-1, 0, "−1"), dot(0, -1, "−1")])), { faster: "Put (1, −2) in each option. Only one gives 0.", trap: "Equal intercepts can both be negative." }),
        q("aff845cc-1f96-4cf5-9118-03169da0c989", after(on("Line through (2, 3) with y-intercept twice the x-intercept", [-2, 7], [-1, 8], line(2, 1, -7), [dot(2, 3, "(2, 3)"), dot(3.5, 0, "a"), dot(0, 7, "2a")])), { faster: "Two options pass through (2, 3). Only one has a positive y-intercept." }),
        q("4a119c9d-9e4e-45e8-a10d-7f36ffc33202", on("A line with its two intercepts", [-1, 4], [-1, 3], seg([2, 0], [0, 2]), [dot(2, 0, "x-cut"), dot(0, 2, "y-cut")]), { trap: "Divide by the right side first: the cuts are not a² and b²." }),
        q("79e4781c-b872-4a07-acad-f30b54b9e88c", after(on("The intercept piece with mid-point (3, 4)", [-1, 9], [-1, 9], seg([6, 0], [0, 8]), dot(3, 4, "P"), [dot(6, 0, "6"), dot(0, 8, "8")])), { faster: "Mid-point (3, 4) means the intercepts are 6 and 8." }),
      ],
      exam: [
        q("f3b8180f-45e8-4b35-9d36-c603d3a2ace8", after(on("N divides PQ in 1 to 2", [-1, 5], [-1, 4], seg([3, 0], [0, 3]), [dot(2, 1, "N"), dot(3, 0, "P"), dot(0, 3, "Q")])), { trap: "PN : NQ = 1 : 2, so N is nearer P. P carries the weight 2." }),
        q("3a0a3f53-524c-481a-87a6-f9b872eaa293", after(on("Line with intercepts 5 and -3", [-3, 7], [-5, 3], line(3, -5, -15), [dot(5, 0, "p = 5"), dot(0, -3, "q = −3")])), { trap: "p > q, so p = 5 and q = −3, not the other way." }),
        challenge("f20f361e-72d7-4755-8bb3-6b293d2ba89c", after(on("Two lines that are cut 3 to 2 at (2, 3)", [-1, 6], [-1, 8], seg([5, 0], [0, 5], { says: "x + y = 5" }), seg([10 / 3, 0], [0, 7.5]), dot(2, 3, "(2, 3)"))), { trap: "3 : 2 does not say from which axis, so there are two lines." }),
      ],
      close: [
        wrong("Right side not 1", r`$2x + 3y = 6$ cuts 2 and 3`, r`Divide by 6: $\frac x3 + \frac y2 = 1$, so it cuts 3 and 2.`, on("The line 2x + 3y = 6", [-1, 5], [-1, 3], line(2, 3, -6), [dot(3, 0, "3"), dot(0, 2, "2")])),
        recap("Slope of ax + by + c = 0 is −a/b.", "Intercept form needs 1 on the right.", "Check an option with the given point.", "A ratio on an intercept may work from either end."),
        ...homework("8599e172-9d2a-428f-bd2a-9975eb92cf04", "24ba368d-33fa-4fd7-ae5f-b120763e4c83", "2cab78be-9fae-4eb0-b84a-a53f72f5739d", "49c87605-314f-41b1-bbd3-a70b3c80991e", "3e3c262c-44fc-461d-92ce-40d6d9673ab7"),
      ],
    },
    {
      title: "Parallel, perpendicular and the angle",
      goal: "Test two lines for parallel or perpendicular, and find the angle between them.",
      recall: [
        ask("Slopes", "Which is perpendicular to $y = 2x$: $y = -2x$ or $x + 2y = 3$?", "x + 2y = 3, slope −1/2.", undefined, after(on("y = 2x and x + 2y = 3 at right angles", [-3, 5], [-2, 4], line(2, -1, 0, { says: "y = 2x" }), line(1, 2, -3, { says: "x + 2y = 3" })))),
        ask("Parallel", "Are $x + 2y = 3$ and $2x + 4y = 9$ parallel?", "Yes: same slope, different lines.", undefined, on("Two parallel lines", [-2, 6], [-1, 4], line(1, 2, -3), line(2, 4, -9))),
      ],
      basic: [
        ask("Try first", "Write the line through $(1, 1)$ parallel to $y = 3x + 5$.", "y = 3x − 2.", undefined, after(on("Two parallel lines of slope 3", [-4, 4], [-4, 6], line(3, -1, 5), dot(1, 1, "(1, 1)"), slid([-2, 0], line(3, -1, -2))))),
        idea("Parallel and perpendicular", r`m_1 = m_2, \qquad m_1 m_2 = -1`, ["Parallel to ax + by + c = 0: ax + by + k = 0.", "Perpendicular to it: bx − ay + k = 0.", "Find k by putting the point in."], on("A line, a parallel and a perpendicular", [-4, 6], [-3, 4], line(1, -2, 0), line(1, -2, 4), line(2, 1, -5))),
        q("eb599bfb-9142-4d52-8258-cc359029ecc2", after(on("x + y = 5 through (3, 2) across y = x", [-1, 7], [-1, 6], line(1, -1, 0, { says: "y = x" }), dot(3, 2, "(3, 2)"), line(1, 1, -5))), { faster: "Perpendicular to y = x is x + y = k. Put (3, 2): k = 5." }),
        q("f3c63da0-f23a-4cb7-8fc6-65c4ab342e4f", after(on("Parallel line through (-1, 2)", [-5, 4], [-3, 4], line(2, 3, 1), dot(-1, 2, "(−1, 2)"), slid([0, -1.6], line(2, 3, -4)))), { faster: "Keep 2x + 3y and put (−1, 2): it is 4." }),
        q("233e6dae-f77c-46e3-8b27-a20e77ab94f3", on("Two lines at right angles", [-4, 4], [-3, 3], line(1, 1, -1), line(1, -1, 0)), { trap: "m²n² − mn = 0 gives mn = 1. The second x-coefficient is n²." }),
      ],
      build: [
        idea("Angle between two lines", r`\tan\theta = \left|\frac{m_1 - m_2}{1 + m_1 m_2}\right|`, ["This gives the acute angle. The obtuse one is 180° minus it.", "If 1 + m₁m₂ = 0 the lines are at 90°.", "A line x = c has no slope: use its own angle, 90°."], on("Two lines and the angle between them", [-2, 6], [-1, 4], line(1, -3, 0), line(1, -1, 0), note(3, 1.9, "θ"))),
        q("b5e9509b-40f5-43fa-9f74-75e1d96de86e", after(on("A vertical line and a line at 60 degrees", [-1, 5], [-3, 4], line(1, 0, -2, { says: "x = 2" }), line(Math.sqrt(3), -1, -2), note(2.35, 2.6, "30°"))), { faster: "The slant line makes 60° with the x-axis, so 30° with an upright." }),
        q("3698a0f1-de9b-4d37-8334-e4603913b3d9", after(on("The second pair of lines, 30 degrees apart", [-5, 3], [-2, 5], line(1, -Math.sqrt(3), 2 * Math.sqrt(3)), line(Math.sqrt(3), -1, 1), note(-1.4, 3.6, "β = 30°"))), { faster: "Slopes −1 and 1 give α = 90°, the most an angle between lines can be." }),
        q("1265efbd-5451-4221-94ad-93262c7ee25d", after(on("Lines at 15 and 75 degrees", [-3, 5], [-1, 4], line(2 - Math.sqrt(3), -1, 0, { says: "15°" }), line(2 + Math.sqrt(3), -1, 0, { says: "75°" }))), { faster: "2 − √3 = tan 15° and 2 + √3 = tan 75°. The gap is 60°.", trap: "The formula gives the acute 60°. Obtuse is 180° − 60°." }),
        q("14ecbda3-826c-4cda-8f8f-c801797ce610", on("The two given lines", [-2, 4], [-2, 3], line(Math.SQRT2, Math.sqrt(3), -1), line(Math.sqrt(3), Math.SQRT2, -2)), { trap: "m₁m₂ = +1 here, so the denominator is 2, not 0." }),
        q("1532b938-ffe3-498f-82e0-bfeed796d1f8", on("Two general lines and their angle", [-2, 6], [-1, 4], line(1, -3, 0, { says: "1" }), line(1, -1, 0, { says: "2" })), { faster: "Parallel must give 0 (top: lm′ − l′m). Perpendicular: bottom ll′ + mm′ = 0." }),
      ],
      exam: [
        q("d755665f-32a4-4090-87da-8309ac17c19a", on("Lines parallel to x + y = 1", [-3, 6], [-3, 4], line(1, 1, -1, { says: "x + y = 1" }), line(1, 1, -3.5, { dashed: true })), { trap: "Equate slopes, not coefficients: k − 3 = k² − 5." }),
        q("3684a3b6-1554-46c2-8fad-adf9069909f3", on("The case p = 1, q = 0: x = 1 and y = x", [-2, 4], [-1, 3], line(1, 0, -1, { says: "x = 1" }), line(1, -1, 0, { says: "y = x" })), { faster: "Take p = 1, q = 0: the lines are x = 1 and y = x, at 45°.", trap: "tan θ = 1 here. The question asks sin θ." }),
        q("14ba23e2-9281-4681-be80-f26ab9b7ded9", on("At θ = 0: the point (0, 1) and the line x = 9", [-2, 11], [-2, 3], line(1, 0, -9, { says: "x = 9" }), dot(0, 1, "(0, 1)"), line(0, 1, -1, { dashed: true })), { faster: "Put θ = 0: the line through (0, 1) is y = 1. Only one option gives it." }),
        challenge("d9696ce4-d2aa-4dfc-b9c1-47fbd4748486", on("The case m = 2, n = 1", [-3, 5], [-1, 5], line(3, -2, 1), line(1, -6, 8)), { faster: "Try m = 2, n = 1: slopes 3/2 and 1/6, tan = 16/15." }),
      ],
      close: [
        wrong("Same slope is not enough", r`$ax+by+c=0$, $bx+ay+c=0$ parallel if $a^2 = b^2$`, r`If $a = b$ they are one line. Only $a + b = 0$ gives parallel lines.`, on("x - y + 1 = 0 and -x + y + 1 = 0 are parallel", [-4, 4], [-3, 3], line(1, -1, 1), line(-1, 1, 1))),
        recap("Parallel keeps the x and y part.", "Perpendicular swaps them and one sign.", "tan θ is the acute angle.", "Try θ = 0 or small numbers in letter questions."),
        ...homework("383d0797-02d0-406f-9613-97db776d3969", "67b873bd-cc3f-4c6a-9a66-d37a9fccc284", "b8766308-5a07-4949-9426-fbb56b69721a", "66b30da6-3591-4233-a760-2eeb31ea466d", "14d44a4f-434e-465f-a6f6-ee04b27885ea", "2bd14784-80ac-49f0-97ba-7d3a6fee0049"),
      ],
    },
    {
      title: "Distance from a line, and images",
      goal: "Find how far a point or a line is, and reflect a point.",
      recall: [
        ask("Foot", "Which point of the x-axis is nearest to $(3, 4)$?", "(3, 0), at distance 4.", undefined, after(on("Perpendicular from (3, 4) to the x-axis", [-1, 6], [-1, 5], dot(3, 4, "(3, 4)"), [seg([3, 4], [3, 0], { dashed: true, says: "4" }), dot(3, 0)]))),
        ask("Mirror", "What is the image of $(2, 5)$ in the x-axis?", "(2, −5).", undefined, after(on("A point and its mirror image", [-3, 6], [-6, 6], dot(2, 5, "P"), [seg([2, 5], [2, -5], { dashed: true }), slid([0, 10], dot(2, -5, "P′"))]))),
      ],
      basic: [
        ask("Try first", "Find the distance of $(0, 0)$ from $3x + 4y = 10$.", "2.", undefined, on("Perpendicular from the origin to 3x + 4y = 10", [-2, 5], [-1, 4], line(3, 4, -10, { says: "3x + 4y = 10" }), seg([0, 0], [1.2, 1.6], { dashed: true }))),
        idea("Perpendicular distance", r`d = \frac{|ax_0 + by_0 + c|}{\sqrt{a^2+b^2}}`, [r`Parallel lines: $\frac{|c_1 - c_2|}{\sqrt{a^2+b^2}}$.`, "First make the x and y numbers of the two lines the same.", "Write the line with 0 on the right."], on("Two parallel lines and the gap between them", [-2, 6], [-1, 5], line(1, 1, -2), line(1, 1, -6), seg([1, 1], [3, 3], { dashed: true, says: "d" }))),
        q("fb63c76c-86d3-4195-87c0-ccbd58581642", on("3x + 4y = 9 and 6x + 8y = 15", [0, 4], [0, 3], line(3, 4, -9), line(6, 8, -15)), { trap: "Double the first line: 6x + 8y = 18. Then use 18 − 15." }),
        q("b767fabd-02e6-4aa7-ad60-d82c3734d4fe", after(on("Square between two parallel lines 4 apart", [-4, 8], [-3, 6], line(3, -4, -5), line(3, -4, 15), shape([[3, 1], [0.6, 4.2], [3.8, 6], [6.2, 2.8]], [], { dashed: true, bare: true }), note(3, 3.4, "side 4"))), { trap: "The gap 4 is the side. The area is 4 × 4." }),
        q("6b13011b-f3b1-4081-a07e-8a656d22154f", on("Two sides of the square on parallel lines", [-4, 5], [-3, 4], line(2, 1, -3), line(4, 2, 5)), { trap: "Make 2x + y − 3 into 4x + 2y − 6 first." }),
      ],
      build: [
        idea("Image and mirror line", r`P' = 2F - P`, ["The mid-point of P and its image is on the mirror.", "The segment joining them is perpendicular to the mirror.", "So the mirror is the locus of points equally far from both."], on("A point, the mirror and the image", [-1, 7], [-1, 6], line(1, -1, 0, { says: "mirror" }), dot(1, 4, "P"), [seg([1, 4], [4, 1], { dashed: true }), slid([-3, 3], dot(4, 1, "P′"))], dot(2.5, 2.5, "F"))),
        q("e8c1c9ee-2594-4d9e-a53b-4604273720c7", after(on("Foot of the perpendicular from (0, 5)", [-2, 7], [-3, 6], line(3, -4, -5), dot(3, 1, "(3, 1)"), [seg([3, 1], [0, 5], { dashed: true }), dot(0, 5, "(0, k)")])), { faster: "From the foot the normal goes 3 left and 4 up." }),
        q("02e609af-e17b-42db-9093-e5043133982e", after(on("Mirror y = 2x between (-4, 2) and (4, -2)", [-6, 6], [-5, 5], [dot(-4, 2, "(−4, 2)"), dot(4, -2, "(4, −2)")], seg([-4, 2], [4, -2], { dashed: true }), line(2, -1, 0))), { faster: "The mirror passes through the mid-point (0, 0), with slope 2." }),
        q("64a3386f-c3ce-4c3c-805b-83bf2716e174", { faster: "Mid-point (a, 3a/2) fits two options. The slope must be 2/3." }),
        q("b719477b-19e3-4555-8cf8-42c795ba4a13", on("The case (2, 0) and (0, 0): the line x = 1", [-2, 5], [-2, 3], [dot(2, 0, "(2, 0)"), dot(0, 0, "(0, 0)")], line(1, 0, -1, { dashed: true })), { faster: "Take (2, 0) and (0, 0): the locus is x = 1, so k = −2. One option fits." }),
      ],
      exam: [
        q("d2cf906e-6937-4d24-b817-18ef59e027f6", on("Perpendicular from the origin to x + y = 1", [-2, 3], [-1, 2], line(1, 1, -1), seg([0, 0], [0.5, 0.5], { says: "p" })), { faster: "Test x + y = 1, where p² = 1/2: statements 1 and 2 agree, but 3 gives 1/3." }),
        q("cccb14e4-f4d0-4623-8203-e8021b1b5db7", on("A line whose normal is at 15 degrees", [-2, 18], [-1, 17], line(Math.cos(Math.PI / 12), Math.sin(Math.PI / 12), -4), seg([0, 0], [4 * Math.cos(Math.PI / 12), 4 * Math.sin(Math.PI / 12)], { dashed: true, says: "4" })), { trap: "Use x cos 15° + y sin 15° = 4, then sin 15° cos 15° = 1/4." }),
        q("0872a167-7355-4760-af27-300775819804", after(on("Distance from (1, 3) along a slope of -4", [-1, 5], [-1, 4], line(2, 3, -6), dot(1, 3, "(1, 3)"), [seg([1, 3], [1.5, 1], { says: "√17/2" }), dot(1.5, 1)])), { trap: "5/√13 is the straight-down distance. This one is along slope −4." }),
        challenge("b099724d-b160-4b80-b653-38759b6fcad5", after(on("A ray from (1, 2) bouncing off the x-axis to (5, 3)", [-1, 7], [-4, 4], [seg([1, 2], [2.6, 0]), seg([2.6, 0], [5, 3]), dot(1, 2, "P"), dot(5, 3, "Q"), dot(2.6, 0, "N")], [seg([2.6, 0], [5, -3], { dashed: true }), slid([0, 6], dot(5, -3, "Q′"))])), { faster: "Reflect Q to (5, −3). Then P, N, Q′ lie on one straight line." }),
      ],
      close: [
        wrong("Unequal coefficients", r`$3x+4y=9$, $6x+8y=15$: $d = \frac{15-9}{10}$`, r`Double the first: $d = \frac{18-15}{10} = \frac{3}{10}$.`, on("The two close parallel lines", [0, 4], [0, 3], line(3, 4, -9), line(6, 8, -15))),
        recap("Distance: put the point in, divide by √(a² + b²).", "Parallel lines: match the x and y numbers first.", "Mirror = perpendicular bisector.", "Ray problems: reflect one end."),
        ...homework("bc8b72aa-30f2-4ae6-9444-dc3764d413cd", "28fb8efa-d6ca-47c0-bfde-420eae17fba0", "1ad05040-b31b-45be-975e-c2b33773a31f", "2459b3e1-108a-4c4f-9aa1-08add3d87f88", "2bca1228-26c8-4a01-80c5-7b72c01284c6", "5a98274d-a726-4931-b4e9-6ded1b35f054"),
      ],
    },
    {
      title: "Where lines meet: families and loci",
      goal: "Use the point where two lines meet, without always solving for it.",
      recall: [
        ask("Meet", "Where do $x + y = 3$ and $x - y = 1$ meet?", "(2, 1).", undefined, after(on("Two lines meeting at (2, 1)", [-1, 5], [-2, 4], line(1, 1, -3), line(1, -1, -1), dot(2, 1, "(2, 1)")))),
        ask("Always through", "Which point is on $y - 2 = m(x - 3)$ for every $m$?", "(3, 2).", undefined, after(on("Lines of different slopes through (3, 2)", [-1, 6], [-1, 5], line(1, -1, -1), line(1, 1, -5), line(0, 1, -2), dot(3, 2, "(3, 2)")))),
      ],
      basic: [
        ask("Try first", "Three lines $x = 1$, $y = 2$, $x + y = k$ pass through one point. Find $k$.", "3.", undefined, after(on("Three lines through (1, 2)", [-2, 5], [-1, 5], line(1, 0, -1), line(0, 1, -2), line(1, 1, -3), dot(1, 2, "(1, 2)")))),
        idea("Family of lines", r`L_1 + \lambda L_2 = 0`, ["Every line through the point where L₁ and L₂ meet has this form.", "One more condition gives λ.", "Three lines are concurrent if the third passes through where two meet."], on("A family of lines through one point", [-2, 6], [-1, 5], line(1, -2, 2), line(1, 1, -4), line(0, 1, -2, { dashed: true }), line(1, 0, -2, { dashed: true }))),
        q("ccb085f6-15cd-4bb9-acf5-22cb8485814a", on("Two of the three lines", [-6, 3], [-2, 6], line(4, 3, -1), line(1, -1, 5)), { trap: "Solve the two lines with no b first: (−2, 3)." }),
        q("895972f6-26c9-4cb1-9713-3ce564a7bcad", after(on("4y = mx - m + 2 for three values of m", [-2, 4], [-2, 3], line(1, -4, 1), line(4, -4, -2), line(-4, -4, 6), dot(1, 0.5, "(1, 1/2)"))), { faster: "Write 4y − 2 = m(x − 1): every line passes through (1, 1/2)." }),
        q("e8887f93-4117-494d-9391-16b79f1ff677", after(on("Lines with A, B, C in AP meeting at (1, -1)", [-2, 4], [-3, 2], line(1, 2, 1), line(1, 4, 3), line(2, 2, 0), dot(1, -1, "(1, −1)"))), { faster: "Try A = B = C = 1: x + 2y + 1 = 0. Only one option fits it." }),
      ],
      build: [
        q("0c0b5471-0f18-4e3a-8e70-0c56125851d7", { trap: "All four options pass through (2, 3). The meeting point decides." }),
        q("dedf9d15-1b5b-4cab-ac7c-cb1dccd80efd", { faster: "Only x − y = −18/5 passes through (−7/5, 11/5)." }),
        q("51dd9efc-d4fb-4b39-870d-4c7ce885b4f9", { faster: "The two lines swap x and y, so they meet where x = y = 6/5." }),
        q("9e869f60-e400-4bde-8036-dc36bf83a2a9", after(on("Line with equal intercepts in the fourth quadrant", [-3, 4], [-4, 2], line(1, 2, 2), line(2, -3, -3), [dot(0, -1, "(0, −1)"), dot(1, 0, "1"), line(1, -1, -1, { dashed: true })])), { trap: "Fourth quadrant: the cuts are a and −a, so x − y = a." }),
      ],
      exam: [
        q("17378311-370b-4e0b-b994-460377094bf8", after(on("Mid-points of x + y = p lie on y = x", [-2, 6], [-2, 5], line(1, 1, -2), line(1, 1, -4), line(1, -1, 0, { dashed: true }), [dot(1, 1), dot(2, 2)])), { faster: "The cuts are p and p, so the mid-point is (p/2, p/2)." }),
        q("9bcc94ab-7b68-4ae0-940b-4238c1bb7b9a", after(on("Perpendicular bisector of AB and Q on it", [-1, 6], [-2, 3], [seg([3, -1], [1, 1]), dot(3, -1, "A"), dot(1, 1, "B")], dot(2, 0, "P"), [line(1, -1, -2, { dashed: true }), dot(3, 1, "Q")])), { faster: "Only one option is √2 from P(2, 0)." }),
        challenge("2662c5ad-ec55-468c-912f-f8ec8f8622bd", after(on("Mid-points of the lines lie on a unit circle", [-2.5, 2.5], [-1.2, 2.2], ring(0, 0, 1, { dashed: true }), seg([2 * Math.cos(0.8), 0], [0, 2 * Math.sin(0.8)]), dot(Math.cos(0.8), Math.sin(0.8), "M"))), { faster: "Put θ = 45°: M = (1/√2, 1/√2), at distance 1." }),
      ],
      close: [
        wrong("Passing the given point is not enough", r`Option passes (2, 3), so tick it`, r`Check the second condition too: all four options may pass the point.`, on("Many lines through one point", [-1, 5], [-1, 5], line(1, -1, 1), line(1, 1, -5), line(0, 1, -3), dot(2, 3, "(2, 3)"))),
        recap("L₁ + λL₂ is every line through the meeting point.", "Concurrent: the third passes through it.", "Locus: take the point as (h, k).", "Mid-point of cuts p, q is (p/2, q/2)."),
        ...homework("3c92c5c0-1fb2-454e-b93e-6a1059470206", "a337493f-41e1-4714-ba19-b2a6e65ffb2a", "c49022c9-3ac3-4d0a-9a9d-a6c94551e12a", "ccb0f069-10b3-4b25-a492-c6bd23acf7da", "b42cf889-583f-40a5-9c7d-4b2d62195596", "5ecb1da6-0ff9-47da-902d-2c9ffd768573"),
      ],
    },
    {
      title: "Triangles and squares on the axes",
      goal: "Tell what figure the points make, and find diagonals, areas and centres.",
      recall: [
        ask("Right angle", "Is the triangle $(0,0), (3,0), (0,4)$ right angled? Where?", "Yes, at the origin.", undefined, on("A right triangle at the origin", [-1, 5], [-1, 5], tri([0, 0], [3, 0], [0, 4]))),
        ask("Same line", "Are $(1, 1)$, $(2, 2)$ and $(5, 5)$ on one line?", "Yes, all on y = x.", undefined, on("Three points on y = x", [-1, 6], [-1, 6], line(1, -1, 0, { dashed: true }), [dot(1, 1), dot(2, 2), dot(5, 5)])),
      ],
      basic: [
        ask("Try first", "Area of the triangle $(0, 0)$, $(4, 0)$, $(1, 3)$?", "6.", undefined, on("A triangle of base 4 and height 3", [-1, 6], [-1, 4], tri([0, 0], [4, 0], [1, 3]), [seg([1, 3], [1, 0], { dashed: true, says: "3" }), note(2, -0.6, "4")])),
        idea("Area and collinear points", r`\Delta = \tfrac12\left|x_1(y_2-y_3)+x_2(y_3-y_1)+x_3(y_1-y_2)\right|`, ["Area 0 means the three points are on one line.", "Or compare slopes: AB and BC must have the same slope.", "A parallelogram on (0,0), (a,b), (c,d) has area |ad − bc|."], on("A triangle with its corners", [-1, 8], [-1, 6], [tri([1, 1], [7, 2], [3, 5]), dot(1, 1, "1"), dot(7, 2, "2"), dot(3, 5, "3")])),
        q("f5d4de8b-ea1c-48dd-90dd-cbcdc42b61ff", on("Three points on one line through the origin", [-1, 6], [-1, 4], line(1, -2, 0, { dashed: true }), [dot(4, 2, "(a, b)"), dot(2, 1, "(c, d)")]), { trap: "Collinear needs the slopes equal, so ad = bc, not ab = cd." }),
        q("ca6224a6-3158-4e62-bcbd-df4488cfc7cd", on("Three points on the curve y = 1/x", [0, 5], [0, 2.5], path((t) => [t, 1 / t], 0.4, 5, { dashed: true }), [dot(1, 1), dot(2, 0.5), dot(3, 1 / 3)]), { faster: "Try x = 1, 2, 3: the area is 1/6. Only one option gives it.", trap: "The area formula has a half in front." }),
        q("5e6a98e4-167c-47e8-a687-290439ce0e04", after(on("Triangle with a right angle at the origin", [-1, 3], [-1, 2], line(1, 1, -1, { says: "x + y = 1" }), tri([0, 0], [1, 0], [0, 1]), dot(0, 0, "H"))), { trap: "In NDA practice, 40 in 100 chose (1, 0). The right angle is at (0, 0)." }),
        q("647a5cbc-0726-4fcd-89f5-076374493f03", after(on("The three lines form an equilateral triangle", [-2, 2], [-0.5, 2], line(Math.sqrt(3), -1, 0), line(Math.sqrt(3), 1, 0), line(0, 1, -1), note(0, 0.75, "60°"))), { trap: "In NDA practice, 35 in 100 chose right angled. The slopes are ±√3: 60°." }),
      ],
      build: [
        q("9286119b-2bca-4cd0-96c4-c92070dbcb67", after(on("Square on the axes with its diagonals", [-1, 6], [-1, 5], shape([[0, 0], [4, 0], [4, 4], [0, 4]]), [seg([4, 0], [0, 4]), dot(4, 0, "B"), dot(0, 4, "D")], [seg([0, 0], [4, 4]), dot(0, 0, "A"), dot(4, 4, "C")])), { faster: "A is the origin. AC is at right angles to BD: y = x." }),
        q("98d7cfb3-de06-42d8-8dc3-99e0050b681f", after(on("The other diagonal through (1, -1)", [-1, 4], [-2, 3], line(3, 2, -5), dot(1, -1, "(1, −1)"), line(2, -3, -5, { dashed: true }))), { trap: "(1, −1) is not on 3x + 2y = 5, so it lies on the other diagonal.", faster: "The other diagonal is 2x − 3y = k. Put (1, −1): k = 5." }),
        q("ad2bc086-48f8-48f0-ac35-f57dd7391433", after(on("Diagonal BD at right angles to OA", [-5, 6], [-5, 5], [dot(4, 2, "A"), seg([0, 0], [4, 2])], shape([[4, 2], [-2, 4], [-4, -2], [2, -4]], [], { bare: true, dashed: true }), line(2, 1, 0, { says: "BD" }))), { faster: "OA has slope 1/2, so BD has slope −2 through O." }),
        q("9754b891-002d-4945-893b-1f6975a39337", after(on("Equilateral triangle and its centre", [-1, 3], [-0.5, 2], tri([0, 0], [2, 0], [1, Math.sqrt(3)]), dot(1, 1 / Math.sqrt(3), "I"))), { faster: "All sides are 2, so the incentre is the centroid." }),
        q("b6934b10-dfd0-4192-8172-763a26e9090d", after(on("Isosceles right triangle and its incentre", [-1, 3], [-0.4, 1.4], tri([0, 0], [2, 0], [1, 1]), dot(1, Math.SQRT2 - 1, "P"))), { faster: "The height of P is the inradius: area ÷ half-perimeter = 1/(1 + √2)." }),
      ],
      exam: [
        q("918fc4d6-72da-45b5-87bd-0d18f1c8de8a", after(on("Two corners and the third at (1, 1)", [-3, 3], [-2, 3], [dot(-1, -1, "(−1, −1)"), dot(-Math.sqrt(3), Math.sqrt(3), "(−√3, √3)")], seg([-1, -1], [-Math.sqrt(3), Math.sqrt(3)]), [shape([[-1, -1], [1, 1], [-Math.sqrt(3), Math.sqrt(3)]]), dot(1, 1, "(1, 1)")])), { faster: "Each side² is 8. Only one option is that far from (−1, −1)." }),
        q("55a5dbc1-7bcb-44d5-9eb7-ff1f1dff0a01", after(on("Isosceles triangle on the two lines", [-1, 6], [-3, 6], line(7, -1, -3), line(1, 1, -5), dot(1, 4, "A"))), { trap: "First find angle A: tan A = 4/3. Then θ = (180° − A)/2." }),
        challenge("c5ae619c-19e4-4323-bba5-4fff40fc130e", after(on("C moving on a line parallel to AB", [-1, 11], [-1, 5], line(0, 1, -3, { dashed: true }), shape([[0, 0], [10, 0], [3, 3]], ["10", "", ""]), seg([3, 3], [3, 0], { dashed: true, says: "y" }))), { faster: "cot A + cot B = AB ÷ height = 10/y." }),
      ],
      close: [
        wrong("The vertex is not on the diagonal", r`Vertex (1, −1): draw 3x + 2y = 5 through it`, r`Check first. Off the given diagonal, it is on the other one.`, on("A vertex off one diagonal", [-1, 4], [-2, 3], line(3, 2, -5), dot(1, -1, "(1, −1)"))),
        recap("Area 0 means collinear.", "Square: diagonals cross at right angles at the middle.", "Equilateral: all centres are one point.", "Draw the lines before you name the figure."),
        ...homework("36b0d3d9-1d87-47ec-8c99-32d0030d3945", "01f29bb7-1529-4769-a013-c78242fcfd3a", "6c4e10c4-bc08-4b9c-9bfe-2b8f13ab6305", "1d4cd08c-2eab-4ca4-9ff7-ecf8377cad6f", "40d61636-4a78-40b1-b6d4-eece65d716e5"),
      ],
    },
  ]
);
