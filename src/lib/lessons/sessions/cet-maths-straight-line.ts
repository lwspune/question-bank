import { coords, dot, line, note, path, seg, shape, slid, type Item } from "../coordinateFigures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type P = [number, number];
/** A plan from x0 to x1 and y0 to y1. */
const on = (alt: string, x: P, y: P, ...items: (Item | Item[])[]) => coords(alt, { x, y }, ...items);
/** The arc of an angle about (cx, cy), from one direction to another, in degrees. */
const arc = (cx: number, cy: number, radius: number, from: number, to: number) =>
  path((u) => [cx + radius * Math.cos((u * Math.PI) / 180), cy + radius * Math.sin((u * Math.PI) / 180)], from, to);
const S3 = Math.sqrt(3);

/** MHT-CET Straight Line. From /notes/mht-cet-maths/straight-line and the past questions. */
export const CET_MATHS_STRAIGHT_LINE = chapter(
  { exam: "MHT-CET", subject: "Maths", chapter: "Straight Line", slug: "cet-maths-straight-line" },
  [
    {
      title: "Slope, angle and turning a line",
      goal: "Read a slope as an angle, find the angle between lines and turn a line.",
      recall: [
        ask("Slope", "What is the slope of the line joining $(1, 2)$ and $(3, 8)$?", "3.", "$\\frac{8-2}{3-1}$.", on("A line rising 6 for 2 across", [-1, 6], [-1, 9], seg([1, 2], [3, 8]), [seg([1, 2], [3, 2], { dashed: true, says: "2" }), seg([3, 2], [3, 8], { dashed: true, says: "6" })])),
        ask("Midpoint", "What is the midpoint of $(4, -5)$ and $(-2, 9)$?", "(1, 2).", "Take the average of each.", after(on("A segment and its midpoint", [-6, 8], [-6, 10], seg([4, -5], [-2, 9]), dot(1, 2, "(1, 2)")))),
      ],
      basic: [
        ask("Try first", "A line has slope $-1$. What angle does it make with the positive $x$-axis?", r`$135^\circ$, not $-45^\circ$.`, r`$\tan 135^\circ = -1$, and the angle lies from $0^\circ$ to $180^\circ$.`, after(on("A falling line with its angle", [-3, 5], [-1, 4], line(1, 1, -2), arc(2, 0, 0.9, 0, 135), note(3.2, 1.1, "135°")))),
        idea("Slope and angle", r`m = \tan\theta = \frac{y_2 - y_1}{x_2 - x_1} = -\frac{a}{b}`, [r`θ is measured anticlockwise, $0 \le \theta < 180^\circ$.`, "Parallel lines: same slope.", r`Perpendicular lines: $m_1 m_2 = -1$.`], on("A line with its angle to the x-axis and a perpendicular", [-4, 6], [-1, 5], line(1, -1, 1), line(1, 1, -5), [arc(-1, 0, 1, 0, 45), note(0.9, 0.5, "θ")])),
        q("f3096259-d783-404b-973d-5fe8808aa634", after(on("Line from (-3, 6) to the midpoint (1, 2)", [-5, 6], [-2, 8], [dot(-3, 6, "(−3, 6)"), dot(1, 2, "(1, 2)")], line(1, 1, -3), [arc(3, 0, 1, 0, 135), note(4.6, 1.4, "135°")])), { trap: r`Slope $-1$ is $\frac{3\pi}{4}$. Choosing $\frac{\pi}{4}$ loses the minus sign.` }),
        idea("Polar coordinates", r`x = r\cos\theta, \quad y = r\sin\theta`, [r`$r = \sqrt{x^2 + y^2}$, the distance from the origin.`, "θ is the direction of OP: check the quadrant.", "Image in the y-axis: θ becomes 180° − θ."], on("A point at distance r and angle θ", [-1, 5], [-1, 4], seg([0, 0], [4, 3], { says: "r" }), dot(4, 3, "P"), [arc(0, 0, 1.4, 0, 36.87), note(2.1, 0.6, "θ")], seg([4, 0], [4, 3], { dashed: true }))),
        q("f1ae6221-9c03-4c60-a882-0b41578b62bf", after(on("P at 45 degrees and its image in the y-axis", [-3, 3], [-1, 2], [seg([0, 0], [1, 1]), dot(1, 1, "P")], [seg([1, 1], [-1, 1], { dashed: true }), slid([2, 0], dot(-1, 1, "Q"))], seg([0, 0], [-1, 1]))), { faster: "Q is in the second quadrant with r positive: only 3π/4 does that." }),
      ],
      build: [
        idea("Angle between two lines", r`\tan\theta = \left|\frac{m_1 - m_2}{1 + m_1 m_2}\right|`, ["The modulus gives the acute angle.", r`One line vertical: $\tan\theta = \frac{1}{|m|}$.`, r`$x\cos\alpha + y\sin\alpha = p$: the normal is at α.`, "Angle between lines = angle between normals."], on("Two lines and the angle between them", [-1, 7], [-1, 5], line(1, -3, 0), line(1, -1, 0), [arc(0, 0, 2.6, 18.43, 45), note(3.4, 1.9, "θ")])),
        q("188fafcb-2ba9-4db8-8430-e5512c993f0b", after(on("Normals at 30 and 60 degrees", [-2, 12], [-1, 11], line(S3, 1, -6), line(1, S3, -10), seg([0, 0], [1.5 * S3, 1.5], { dashed: true, says: "3" }), seg([0, 0], [2.5, 2.5 * S3], { dashed: true, says: "5" }))), { faster: "60° − 30° = 30°. The numbers 3 and 5 do not matter." }),
        q("0e5a6ff3-a2ee-4a7d-bcc9-e4fcc9ae955a", on("The line 4x - 2y + 13 = 0 and a line with equal intercepts", [-7, 5], [-3, 7], line(4, -2, 13, { says: "slope 2" }), line(1, 1, -3, { says: "x + y = a" })), { trap: r`$\tan^{-1}\frac13$ is the formula turned upside down. Top is the difference of slopes.` }),
      ],
      exam: [
        idea("A line at a given angle, and turning", r`\left|\frac{m - m_1}{1 + m\,m_1}\right| = \tan\alpha`, ["Solving for m gives two lines. Keep both.", "Or use angles: the new lines are at θ₁ + α and θ₁ − α.", "Turn anticlockwise: add. Clockwise: subtract."], on("Two lines through a point at 30 degrees to a third line", [-2, 7], [-1, 6], line(1, -1, 0, { says: "given" }), dot(2, 3.5, "P"), [line(2 + S3, -1, 3.5 - 2 * (2 + S3)), line(2 - S3, -1, 3.5 - 2 * (2 - S3))])),
        q("cc2a562b-1b75-4381-af1a-1f7b4cebdc28", after(on("The two lines through (3, 2)", [-2, 8], [-2, 5], line(1, -2, -3, { says: "x − 2y = 3" }), dot(3, 2, "(3, 2)"), [line(3, -1, -7), line(1, 3, -9)])), { faster: "The two lines are at 90° through (3, 2). Two options do that; only slopes 3 and −1/3 make 45° with slope 1/2." }),
        q("7311a887-478f-4428-ac74-68952d14c94b", after(on("Lines through (3, -2) at 60 degrees to the given line", [-2, 7], [-6, 4], line(S3, 1, -1, { says: "given" }), dot(3, -2, "(3, −2)"), [line(0, 1, 2, { says: "y = −2" }), line(S3, -1, -2 - 3 * S3, { says: "L" })])), { trap: "A passes through (3, −2) too, but it is parallel to the given line, not at 60° to it." }),
        q("b66d80ea-d937-4527-935f-a14e7bf950c7", after(on("MN turned about M from 45 to 90 degrees", [-1, 6], [-2, 4], line(1, -1, -2, { says: "MN" }), [dot(2, 0, "M"), dot(4, 2, "N")], [arc(2, 0, 1.2, 45, 90), line(1, 0, -2, { says: "new" })])), { faster: "45° + 45° = 90°: an upright line through M(2, 0), so x = 2." }),
        challenge("dffab745-499e-4bc4-bdc1-7529a0eea6c8", after(on("Angle PQR and its bisector", [-6, 4], [-1, 4], [seg([0, 0], [-5, 0]), seg([0, 0], [2, 2 * S3]), dot(-5, 0, "P"), dot(0, 0, "Q"), dot(2, 2 * S3, "R")], [line(S3, 1, 0), arc(0, 0, 1, 60, 180)])), { trap: r`From Q, P is in the direction $180^\circ$, not $0^\circ$. Average $180^\circ$ and $60^\circ$.` }),
      ],
      close: [
        wrong("Keeping one root", r`$\frac{m - m_1}{1 + m m_1} = \tan\alpha$ only`, r`Use $\pm\tan\alpha$: there are two lines.`, on("Two lines at 45 degrees to the x-axis through one point", [-4, 4], [-1, 4], line(0, 1, -1, { says: "given" }), dot(0, 1), [line(1, -1, 1), line(1, 1, -1)])),
        recap("Slope −1 means 135°.", "Angle between lines: use the modulus.", "At a given angle: two lines.", "Turning: add or subtract the angle."),
        ...homework("0ee2ef93-81a6-4a9f-8977-6922999bb372", "d83c18ff-56b0-4f0b-9461-e211d9a19dcd", "b58aabc9-37d5-44c2-a69a-eadc063cf4f4", "6a84d803-cac1-485b-bcc6-a8fc1e3421d8", "3757349f-d13b-43ce-8629-0be4ee1cb5f6", "267191e3-222b-4f8c-b44c-c10e58a3d9e6"),
      ],
    },
    {
      title: "Intercepts, intersections and area",
      goal: "Write a line from its intercepts or from the point where two lines meet.",
      recall: [
        ask("Intercepts", "Where does $3x + 2y = 12$ cut the two axes?", "At (4, 0) and (0, 6).", "Put y = 0, then x = 0.", after(on("The line 3x + 2y = 12", [-1, 7], [-1, 7], line(3, 2, -12), [dot(4, 0, "4"), dot(0, 6, "6")]))),
        ask("Meeting point", "Where do $x + y = 3$ and $x - y = 1$ meet?", "(2, 1).", "Add the two equations: 2x = 4.", after(on("Two lines meeting at (2, 1)", [-1, 5], [-2, 4], line(1, 1, -3), line(1, -1, -1), dot(2, 1, "(2, 1)")))),
      ],
      basic: [
        ask("Try first", "A line cuts $4$ on the $x$-axis and $-3$ on the $y$-axis. Write it.", r`$\frac x4 + \frac{y}{-3} = 1$, so $3x - 4y = 12$.`, undefined, on("Line through (4, 0) and (0, -3)", [-2, 7], [-4, 2], line(3, -4, -12), [dot(4, 0, "4"), dot(0, -3, "−3")])),
        idea("Intercept form", r`\frac{x}{a} + \frac{y}{b} = 1`, ["An intercept has a sign: it is not a length.", r`Mid-point of the cut piece: $\left(\frac a2, \frac b2\right)$.`, "Equal intercepts: x + y = c."], on("A line with intercepts a and b and the mid-point of the piece", [-1, 8], [-1, 6], seg([6, 0], [0, 4]), [dot(6, 0, "a"), dot(0, 4, "b")], dot(3, 2, "(a/2, b/2)"))),
        q("50249cb1-497e-4fc9-85b8-8802b448b63c", after(on("The line 3x + y = 6", [-1, 5], [-1, 7], line(3, 1, -6), dot(1, 3, "(1, 3)"), [dot(2, 0, "a"), dot(0, 6, "3a")]))),
        q("a84b57e2-64a6-45b2-8be6-574622cc1b31", on("A cut piece with mid-point P", [-3, 7], [-1, 7], seg([4, 0], [0, 6]), dot(2, 3, "P(a, b)"), [dot(4, 0, "A"), dot(0, 6, "B")]), { faster: "Mid-point (a, b) means the intercepts are 2a and 2b." }),
        q("ee0ecd03-37b3-47ce-bfd7-1d68dbec730f", after(on("P divides AB in 1 to 2", [-8, 2], [-1, 4], seg([-6, 0], [0, 3]), dot(-4, 1, "P"), [dot(-6, 0, "A"), dot(0, 3, "B")])), { trap: "AP : PB = 1 : 2, so P is nearer A. A is on the x-axis.", faster: "x-cut = (3/2)(−4) = −6 and y-cut = 3 × 1 = 3." }),
      ],
      build: [
        q("161bceec-6964-4f85-acfe-4bc4bdb842c2", after(on("(-5, 3) divides the piece between the axes in 4 to 3", [-13, 2], [-1, 6], seg([-35 / 3, 0], [0, 21 / 4]), dot(-5, 3, "P"), [dot(-35 / 3, 0, "A"), dot(0, 21 / 4, "B")])), { faster: "Put (−5, 3) in each option. Only one gives 0." }),
        idea("Through the meeting point", r`L_1 + \lambda L_2 = 0`, ["Find the point, then use the new condition.", "Or keep λ and use the condition on the family.", "Every member passes through the same point."], on("Many lines through one point", [-2, 6], [-2, 4], line(1, -1, -1), line(1, 1, -3), dot(2, 1), [line(2, -1, -3), line(1, -3, 1), line(3, 1, -7)])),
        q("1637b25b-c8cb-4718-9403-db6195e4323a", after(on("Two lines and the equal intercept line through their point", [-2, 5], [-3, 3], line(3, -1, -5), line(1, 3, -1), dot(1.6, -0.2), line(5, 5, -7))), { faster: "Equal intercepts: x and y have the same number and sign. Only one option does." }),
        q("8d623e8f-b07c-4c14-a6d7-052b0d986141", after(on("Line with y-intercept 5 through the meeting point", [-6, 5], [-5, 7], line(1, 2, 6), line(2, -1, -2), [dot(-0.4, -2.8), dot(0, 5, "5")], line(39, -2, 10)))),
      ],
      exam: [
        idea("Area with the axes", r`\text{Area} = \frac{|ab|}{2}`, [r`Area given: $ab$ can be $+$ or $-$. Solve both.`, "Through a fixed point (h, k), both intercepts positive:", "the least area is 2hk, when the point is the mid-point."], on("Triangle cut off by a line with the axes", [-1, 8], [-1, 6], shape([[0, 0], [6, 0], [0, 4]]), [dot(6, 0, "a"), dot(0, 4, "b")])),
        q("e75733cb-fafa-40c7-865f-dc2eea80a176", after(on("Three lines through (2, 3) cutting area 12", [-12, 8], [-16, 9], dot(2, 3, "(2, 3)"), line(3, 2, -12), [line(1 / (4 * Math.SQRT2 - 4), 1 / (-24 / (4 * Math.SQRT2 - 4)), -1), line(1 / (-4 * Math.SQRT2 - 4), 1 / (-24 / (-4 * Math.SQRT2 - 4)), -1)])), { trap: "ab = +24 alone gives one line. ab = −24 gives two more." }),
        q("5f2de04d-f437-430d-8db7-f064f272ead1", after(on("Right triangle made by the three lines", [-3, 5], [-1, 5], line(4, -7, 10), line(7, 4, -15), line(1, 1, -5), dot(1, 2, "H"))), { faster: "4x − 7y and 7x + 4y are at right angles, so H is where these two meet." }),
        challenge("86e3511a-c871-4961-9f73-c1dbafa5dfbf", after(on("The smallest triangle through (3, 3)", [-1, 9], [-1, 7], shape([[0, 0], [6, 0], [0, 6]]), dot(3, 3, "(3, 3)"), [dot(6, 0, "6"), dot(0, 6, "6")])), { faster: "Least area: (3, 3) is the mid-point, so area = 2 × 3 × 3 = 18." }),
      ],
      close: [
        wrong("Area means |ab|", r`Area 12 gives $ab = 24$`, r`$|ab| = 24$, so $ab = 24$ or $-24$.`, on("A line with a positive and a negative intercept", [-4, 6], [-3, 5], shape([[0, 0], [-2, 0], [0, 3]]), line(3, -2, 6), [dot(-2, 0, "a < 0"), dot(0, 3, "b")])),
        recap("Mid-point (p, q): intercepts 2p and 2q.", "Through a meeting point: solve first.", "Area with axes: |ab| ÷ 2.", "Test options with the given point."),
        ...homework("87bebf09-49fa-4079-8f99-3c9bf1b5471b", "16f64301-02a3-4008-8d16-e4d605425bb8", "31d71747-a477-4a2f-b7f9-41a1b63b7761", "854c5257-1aa4-441d-9d70-38c6c43b256f", "9b34c366-273f-41c0-8166-1244c5f5abb8", "8b1e0829-7be0-441c-aa71-ea551b3f75d0"),
      ],
    },
    {
      title: "Distance, normal form and the foot",
      goal: "Find distances, write a line by its perpendicular, and find the foot.",
      recall: [
        ask("Right triangle", "How far is the origin from $(3, 4)$?", "5.", undefined, on("A 3, 4, 5 triangle", [-1, 6], [-1, 5], shape([[0, 0], [3, 0], [3, 4]]), dot(3, 4, "(3, 4)"))),
        ask("Perpendicular slope", "What is the slope of a line perpendicular to $3x - y = 1$?", r`$-\frac13$.`, "The given slope is 3.", after(on("A line and its perpendicular", [-5, 6], [-2, 5], line(3, -1, -1), line(1, 3, -7)))),
      ],
      basic: [
        ask("Try first", "Find the distance of the origin from $3x + 4y = 10$.", "2.", r`$\frac{10}{\sqrt{9+16}}$.`, on("Perpendicular from the origin to 3x + 4y = 10", [-2, 5], [-1, 4], line(3, 4, -10, { says: "3x + 4y = 10" }), seg([0, 0], [1.2, 1.6], { dashed: true }))),
        idea("Perpendicular distance", r`d = \frac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}`, [r`Parallel lines: $d = \frac{|c_1 - c_2|}{\sqrt{a^2+b^2}}$.`, "First make the x and y numbers the same.", "Two opposite sides of a square: side = d."], on("Two parallel lines and the gap", [-2, 6], [-1, 5], line(1, 1, -2), line(1, 1, -6), seg([1, 1], [3, 3], { dashed: true, says: "d" }))),
        q("e9ca26c3-ca50-440a-955f-aa1cca65c981", after(on("The four lines and the origin", [-7, 8], [-3, 6.5], dot(0, 0, "O"), [line(3, -4, 4, { says: "A" }), line(2, -3, -5, { says: "B" }), line(4, -3, 12, { says: "C" }), line(5, -2, -3, { says: "D" })])), { faster: "B is above 1 and C is 2.4. Only A (4 ÷ 5) and D (3 ÷ √29, near 0.56) need comparing." }),
        q("61b9e0ca-b386-4a21-9c5f-5ae8da97c10a", after(on("Square between two parallel lines 7 apart", [-9, 12], [-7, 9], line(4, 3, -20), line(4, 3, 15), seg([-2.4, -1.8], [3.2, 2.4], { says: "7" }))), { trap: "The constants are −20 and +15: the gap uses 35, not 5." }),
        q("746ab70f-b356-49df-bd12-c243e2f39b96", after(on("The parallel lines 2x + 5y = 10 and 2x + 5y = 20", [-2, 12], [-1, 5], line(2, 5, -10, { says: "L₁" }), line(2, 5, -20, { says: "L₂" }), [dot(5, 0, "5"), dot(10, 0, "10")]))),
      ],
      build: [
        idea("Normal form", r`x\cos\alpha + y\sin\alpha = p, \quad p > 0`, ["p is the length of the perpendicular from the origin.", "α is its angle with the positive x-axis.", r`From $ax+by+c=0$: divide by $\pm\sqrt{a^2+b^2}$ so that the right side is positive.`], on("The perpendicular from the origin, its length p and angle α", [-2, 7], [-1, 5], line(3, 4, -15), seg([0, 0], [1.8, 2.4], { says: "p" }), [arc(0, 0, 0.9, 0, 53.13), note(1.3, 0.45, "α")])),
        q("1aa891db-0ad2-42c9-803e-2092b4d8717e", after(on("The line with its perpendicular at 150 degrees", [-5, 3], [-1, 6], line(S3, -1, 4), seg([0, 0], [-S3, 1], { says: "2" }), arc(0, 0, 0.8, 0, 150))), { trap: r`31 in 100 MHT-CET students chose $\frac{\pi}{6}$: they lost the minus on $\cos\alpha$.` }),
        q("23d6cab1-c334-42dc-b57e-98c964142ea3", after(on("Perpendicular of length 2 root 2 at 135 degrees", [-6, 3], [-1, 5], line(1, -1, 4), seg([0, 0], [-2, 2], { says: "2√2" }), arc(0, 0, 0.9, 0, 135))), { trap: "x + y = 4 is as far, but its perpendicular is at 45°." }),
        q("22edd5a5-a561-4f7a-8c22-e2d7b613418d", on("A perpendicular at 45 degrees and the triangle cut off", [-2, 14], [-1, 11], shape([[0, 0], [7 * Math.SQRT2, 0], [0, 7 * Math.SQRT2]]), seg([0, 0], [7 / Math.SQRT2, 7 / Math.SQRT2], { dashed: true, says: "p" }), arc(0, 0, 1.6, 0, 45)), { trap: "x + y = 7 takes p as the intercept. The intercept is p√2.", faster: "At 45° the area is p². So p = 7 and x + y = 7√2." }),
      ],
      exam: [
        idea("Foot of the perpendicular", r`\frac{h - x_1}{a} = \frac{k - y_1}{b} = -\frac{ax_1 + by_1 + c}{a^2 + b^2}`, ["The foot lies on the line.", "Image of the point = 2 × foot − point.", "Along another direction: draw that line and meet it."], on("A point, its foot on a line and its image", [-2, 8], [-1, 6], line(1, -1, 0), dot(1, 5, "P"), [seg([1, 5], [3, 3], { dashed: true }), dot(3, 3, "F")], [seg([3, 3], [5, 1], { dashed: true }), slid([-2, 2], dot(5, 1, "P′"))])),
        q("cf48ef57-1ef5-4f5c-9ea4-60a065aad76f", after(on("Foot of the perpendicular from (-2, 3)", [-5, 6], [-2, 5], line(3, -1, -1), dot(-2, 3, "(−2, 3)"), [seg([-2, 3], [1, 2], { dashed: true }), dot(1, 2, "F")])), { faster: "The foot is on the line. Only one option satisfies 3x − y = 1." }),
        q("4be86360-65d6-43eb-ad93-0a4810852ebf", after(on("Two points of x + y = 4 one unit from 4x + 3y = 10", [-9, 7], [-3, 13], line(4, 3, -10, { says: "4x + 3y = 10" }), line(1, 1, -4), [dot(3, 1, "(3, 1)"), dot(-7, 11, "(−7, 11)")])), { faster: "Put the first point of each pair in |4x + 3y − 10| ÷ 5. Only (3, 1) gives 1." }),
        q("ad6e6047-5eb0-42fe-b49a-5391296727d7", after(on("From (1, 2) to x + y = 0 along slope 3", [-3, 5], [-2, 4], line(1, 1, 0, { says: "x + y = 0" }), dot(1, 2, "(1, 2)"), [seg([1, 2], [0.25, -0.25]), dot(0.25, -0.25)], seg([1, 2], [-0.5, 0.5], { dashed: true }))), { trap: r`$\frac{3}{\sqrt2}$ is the perpendicular distance. Here we walk along slope 3.` }),
        challenge("9f8ecc5e-d8eb-4044-9f9f-bfe656317053", after(on("Equal slant distances from (2, 5)", [-9, 5], [-3, 7], line(3, 1, 4), dot(2, 5, "(2, 5)"), [seg([2, 5], [-2, 2], { says: "L₁" }), seg([2, 5], [-3, 5], { says: "L₂" })], seg([2, 5], [-2.5, 3.5], { dashed: true }))), { faster: "The perpendicular is at 18.4°, L₁ at 36.9°. So L₂ is at 0°: slope 0." }),
      ],
      close: [
        wrong("Unequal coefficients", r`$4x+3y=20$, $8x+6y=30$: $d = \frac{30-20}{5} = 2$`, r`Halve the second: $4x+3y=15$, so $d = \frac{5}{5} = 1$.`, on("The two parallel lines 4x + 3y = 20 and 15", [-1, 7], [-1, 8], line(4, 3, -20), line(4, 3, -15))),
        recap("Parallel lines: same x and y numbers first.", "Normal form: distance and direction.", "The foot lies on the line.", "Slant distance is not perpendicular distance."),
        ...homework("39a90227-1c50-47dc-9d97-a88812f60210", "1b3ae831-d2f4-40c7-be4a-ca6c64314df8", "1d341663-d85b-4ea9-9c02-790b8f1dcbac", "3be1b1e2-dde3-4989-b178-ef4c62cf110c", "3449a21e-4570-48ce-9324-e756f91ae1d9", "4beb2f67-2a47-4cee-950b-cb7405565d16", "3df5ef93-2c06-453a-9939-fbb5d35ea5af"),
      ],
    },
  ]
);
