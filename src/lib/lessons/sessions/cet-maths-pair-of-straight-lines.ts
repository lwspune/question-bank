import { coords, dot, line, note, ring, seg, shape, slid, type Item } from "../coordinateFigures";
import { numbers } from "../figures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type P = [number, number];
/** A plan from x0 to x1 and y0 to y1. */
const on = (alt: string, x: P, y: P, ...items: (Item | Item[])[]) => coords(alt, { x, y }, ...items);
/** The line y = mx through the origin. */
const m = (slope: number, says = "") => line(slope, -1, 0, { says });
const root3 = Math.sqrt(3);

/** MHT-CET Pair of Straight Lines. From /notes/mht-cet-maths/pair-of-straight-lines and the past questions. */
export const CET_MATHS_PAIR_OF_STRAIGHT_LINES = chapter(
  { exam: "MHT-CET", subject: "Maths", chapter: "Pair of Straight Lines", slug: "cet-maths-pair-of-straight-lines" },
  [
    {
      title: "One equation, two lines: the slopes",
      goal: "Join two lines into one equation and read their slopes from a, h and b.",
      recall: [
        ask("Slope", "What is the slope of $2x + y = 0$?", "−2.", "$y = -2x$.", on("The line 2x + y = 0 through the origin", [-4, 4], [-3, 3], line(2, 1, 0, { says: "2x+y=0" }))),
        ask("Two answers at once", "Which points satisfy $(x - 2)(y - 1) = 0$?", "All points on $x = 2$ and all points on $y = 1$.", "A product is zero when either factor is zero.", after(on("The two lines x = 2 and y = 1", [-1, 5], [-1, 4], line(1, 0, -2, { says: "x=2" }), line(0, 1, -1, { says: "y=1" })))),
      ],
      basic: [
        ask("Try first", "Write one equation for the two lines $y = x$ and $y = 3x$ together.", "$(y - x)(y - 3x) = 0$, that is $3x^2 - 4xy + y^2 = 0$.", undefined, on("The lines y = x and y = 3x", [-3, 3], [-3, 3], m(1, "y=x"), m(3, "y=3x"))),
        idea("Joint equation = product", r`(a_1x+b_1y+c_1)(a_2x+b_2y+c_2) = 0`, [r`Make each line "something $= 0$", then multiply.`, r`Through the origin it is $ax^2 + 2hxy + by^2 = 0$.`, "Every term there has degree 2."], on("Two lines through the origin join into one equation", [-4, 4], [-3, 3], m(0.5, "L₁"), m(-2, "L₂"))),
        q("569e6d8e-97f4-47fe-9f0f-146ac7ac89f7", after(on("Two lines at 30 degrees to the Y-axis", [-3, 3], [-3, 3], [m(root3), m(-root3)], note(0.6, 2.6, "30°"))), {
          trap: r`$x^2 - 3y^2 = 0$ uses $\tan 30^\circ$ as the slope. The $30^\circ$ is with the Y-axis, so the slope is $\tan 60^\circ$.`,
          faster: r`One line passes through $(1, \sqrt3)$. Only one option holds there.`,
        }),
        q("f8861673-d140-42dc-a103-944e28feaf0a", on("Two lines through (1, 4): one flat, one at 45 degrees", [-5, 5], [-1, 7], line(0, 1, -4, { says: "y=4" }), line(1, -1, 3, { says: "45°" }), dot(1, 4, "(1, 4)")), {
          faster: r`$y = 4$ is one line, so at $y = 4$ the equation must vanish for every $x$. Only one option does.`,
        }),
        idea("Read the slopes", r`m_1 + m_2 = -\frac{2h}{b}, \qquad m_1 m_2 = \frac{a}{b}`, [r`Put $y = mx$: $bm^2 + 2hm + a = 0$.`, r`$2h$ is the whole $xy$ coefficient.`, "Divide by b, the y² coefficient."], on("Lines of slope 1 and 2", [-3, 3], [-3, 3], m(1, "m₁=1"), m(2), note(0.7, 2.7, "m₂=2"))),
        idea("Slopes in the ratio p : q", r`(p+q)^2\,ab = 4pq\,h^2`, [r`Take slopes $pk$ and $qk$, then use the sum and product.`, r`Ratio $1:2$ gives $9ab = 8h^2$.`, r`Check: $p = q$ gives $h^2 = ab$, one line twice.`], on("Slopes k and 2k", [-3, 3], [-3, 3], m(0.6, "k"), slid([0, 1], m(1.2, "2k")))),
        q("15c5681c-4be2-4ee3-bb60-e00a992a0204", after(on("The lines of slopes minus 1.5 and minus 4.5", [-3, 3], [-5, 5], m(-1.5, "m"), m(-4.5, "3m"))), {
          faster: r`Ratio rule: $(1+3)^2ab = 4 \cdot 3h^2$, so $16K = 108$.`,
        }),
      ],
      build: [
        q("44aae41d-1a43-424c-a39d-553f84c0d80c", on("Two lines, one slope twice the other", [-3, 3], [-3, 3], m(1, "m"), m(2, "2m")), {
          trap: r`$9:8$ treats $a, h, b$ as the coefficients. Here the coefficients are $\frac1a, \frac1h, \frac1b$.`,
          faster: r`Try slopes 1 and 2: $2x^2 - 3xy + y^2 = 0$, so $\frac1a = 2$, $\frac2h = -3$, $\frac1b = 1$. So $h^2 : ab = \frac49 : \frac12$.`,
        }),
        q("606621c1-d478-4910-8f76-1e6293171d06", after(on("The lines of slopes minus 2 and minus one half", [-4, 4], [-3, 3], m(-2, "−2"), m(-0.5, "−1/2"))), {
          faster: r`Reciprocal slopes: $m_1m_2 = 1$, so $a = 2$. Then $(2x + y)(x + 2y) = 0$: $4 + \frac14$.`,
        }),
        q("d3dc1196-a427-420d-8d93-cad4b1b3c408", after(on("Lines at 45 degrees and 30 degrees to the X-axis", [-1, 4], [-1, 3], m(1, "45°"), m(1 / root3, "30°"))), {
          trap: r`$\frac{1+\sqrt3}{1-\sqrt3}$ misses that $h$ is negative, so $m_1 + m_2$ is positive.`,
          faster: r`Factorise: $(x - y)(x - \sqrt3 y) = 0$. The angles are $45^\circ$ and $30^\circ$: find $\tan 75^\circ$.`,
        }),
      ],
      exam: [
        q("eb82350b-11a5-4329-a844-0f3d1ec51ed1", after(on("The pair 6x squared minus xy minus 5y squared: two lines", [-3, 3], [-3, 3], line(1, -1, 0, { says: "x=y" }), line(6, 5, 0, { says: "6x+5y=0" }))), {
          trap: r`Sign: with $m = -\frac65$, the term $-5m$ is $+6$, so the second $p$ is negative.`,
          faster: r`$y = x$ gives $p = 2$ at once. The other line has a negative slope and needs $p < 0$.`,
        }),
        q("69ca4b1c-2d8b-46a4-881f-545a2fc27fd8", after(on("A line and the line through the origin perpendicular to it", [-2, 6], [-1, 4], line(1, 1, -4, { says: "mx+ny=18" }), m(1, "slope n/m"))), {
          trap: r`Using the slope of the given line, $-\frac mn$, gives $an^2 - 2hmn + bm^2 = 0$. Perpendicular needs $\frac nm$.`,
        }),
        challenge("d8becf2b-8a64-4ced-b1be-3d2050c56f67", {
          trap: r`$m_1^3 + m_2^3 = s^3 - 3ps$. Without the 3 you get $b^3 + 2h(4h^2 - ab) = 0$.`,
        }),
      ],
      close: [
        wrong("Which is on top?", r`$m_1 m_2 = \frac ba$`, r`$m_1 m_2 = \frac ab$: $x^2$ coefficient over $y^2$ coefficient. In $Kx^2 + 6xy + y^2 = 0$ the product is $K$.`, on("Lines of slopes 2 and 3: product 6", [-2, 2], [-4, 4], m(2, "2"), m(3, "3"))),
        recap("Joint equation: multiply the two lines.", r`$m_1 + m_2 = -\frac{2h}{b}$, $m_1 m_2 = \frac ab$.`, r`Ratio $p:q$: $(p+q)^2ab = 4pq\,h^2$.`, r`A line $y = kx$ is in the pair when $a + 2hk + bk^2 = 0$.`),
        ...homework("6ed06b14-4b82-4fbc-98bb-1810c7ec07d2", "40afe378-2b33-41d5-8e9d-5162fa7c3c6e", "d90e8c53-9a2a-4035-bac2-23d695b35a53", "7a2cb979-46dc-40ff-8cb4-1fc2b0854c5b", "a07f9454-a09e-4e6d-bf38-e09507c1707e", "cc03951c-ec4e-4957-b52f-ec85b0f4153b"),
      ],
    },
    {
      title: "Angles, bisectors and triangles",
      goal: "Find the angle between the lines, the pair at a given angle, the bisectors and the triangle.",
      recall: [
        ask("Angle", "Find $\\tan\\theta$ between lines of slopes 1 and $\\frac12$.", r`$\frac13$.`, r`$\tan\theta = \left|\frac{m_1 - m_2}{1 + m_1m_2}\right| = \frac{1/2}{3/2}$.`, on("Lines of slopes 1 and one half", [-1, 4], [-1, 3], m(1, "1"), m(0.5, "1/2"))),
        ask("Sum and product", "For $x^2 - 5xy + 6y^2 = 0$, what are $m_1 + m_2$ and $m_1 m_2$?", r`$\frac56$ and $\frac16$.`, r`$-\frac{2h}{b} = \frac56$, $\frac ab = \frac16$.`),
      ],
      basic: [
        ask("Try first", "What is the angle between the lines $x^2 - y^2 = 0$?", r`$90^\circ$.`, "The lines are $y = x$ and $y = -x$.", on("The lines y = x and y = minus x", [-3, 3], [-3, 3], m(1, "y=x"), m(-1, "y=−x"))),
        idea("Angle between the pair", r`\tan\theta = \frac{2\sqrt{h^2 - ab}}{|a + b|}`, [r`Perpendicular: $a + b = 0$.`, r`Coincident: $h^2 = ab$.`, "Real lines need h² ≥ ab."], on("Two perpendicular lines: a + b = 0", [-3, 3], [-3, 3], [m(2, "y=2x"), m(-0.5, "a+b=0")])),
        q("ba852a30-07f9-4562-a340-51f27b6472b1", after(on("Lines at 60 and 30 degrees to the X-axis", [-1, 4], [-1, 3], m(root3, "60°"), m(1 / root3, "30°"))), {
          trap: r`$60^\circ$ is the angle one line makes with the X-axis, not the angle between the two.`,
          faster: r`The slopes are $\sqrt3$ and $\frac1{\sqrt3}$: lines at $60^\circ$ and $30^\circ$.`,
        }),
        q("1e83cfac-42cd-4136-a240-25b7a706d03e", after(on("At alpha 45 degrees the pair is the two axes", [-3, 3], [-3, 3], [line(1, 0, 0, { says: "x=0" }), line(0, 1, 0, { says: "y=0" })])), {
          trap: r`$\alpha$ is not the angle between the lines. At $\alpha = \frac\pi2$ you get $x^2 = 0$, one line twice.`,
          faster: r`Try $\alpha = \frac\pi4$: $(x+y)^2 = x^2 + y^2$, so $xy = 0$, the two axes.`,
        }),
        q("9e12301a-7632-495a-8562-ac20fc8d777d", on("The lines y = x and y = half x", [-1, 4], [-1, 3], m(1, "y=x"), m(0.5, "2y=x"), note(2.9, 2.1, "θ")), {
          trap: r`$3$ drops a minus: with $\tan\theta = \frac13$ the bottom is $3\tan\theta - 2 = -1$.`,
          faster: r`Factorise: $(x - y)(x - 2y) = 0$. Slopes 1 and $\frac12$ give $\tan\theta = \frac13$ with no roots to take. Then divide by $\cos\theta$.`,
        }),
      ],
      build: [
        idea("At angle α to a given line", r`\tan\alpha = \left|\frac{m - m_1}{1 + m\,m_1}\right|`, [r`Square it: this is a quadratic in $m$, both slopes at once.`, r`Then put $m = \frac yx$.`, r`At $45^\circ$ the two lines are perpendicular.`], on("Two lines swing out on both sides of a given direction", [-4, 4], [-3, 3], m(0, "given"), [slid([0, 1], m(0.7, "α")), slid([0, -1], m(-0.7, "α"))])),
        q("02ea7629-abef-4158-9abb-cef9996bf89c", after(on("The line 3x + y = 6 and the two lines at 45 degrees to it", [-3, 4], [-2, 4], line(3, 1, -6, { says: "3x+y=6" }), [m(2, "y=2x"), m(-0.5, "x+2y=0")])), {
          trap: r`Option B differs from A only in the sign of $2y^2$. The two lines are at $90^\circ$, so $a + b = 0$, but B has $a + b = 4$.`,
          faster: r`At $45^\circ$ the lines are perpendicular: $a + b = 0$ leaves two options. Test $m = 2$.`,
        }),
        idea("Angle bisectors", r`\frac{x^2 - y^2}{a - b} = \frac{xy}{h}`, [r`$h$ is half the $xy$ coefficient.`, "The two bisectors are always perpendicular.", "Bisectors use a − b. The angle uses a + b."], on("A pair and its two bisectors", [-3, 3], [-3, 3], [m(2), m(0.2)], [line(0.764, -1, 0, { dashed: true }), line(-1.309, -1, 0, { dashed: true })])),
        q("58757cc6-3f72-48bd-973b-41c9ba4cd4b7", after(on("The pair 2x squared plus 11xy plus 3y squared, then its bisectors", [-3, 3], [-3, 3], [m(-0.192), m(-3.475)], [line(1.095, -1, 0, { dashed: true }), line(-0.913, -1, 0, { dashed: true })])), {
          trap: r`$a - b = -1$. Losing this minus gives $11x^2 - 2xy - 11y^2 = 0$.`,
        }),
        q("b1feb77f-18bc-42b9-9213-3f7d7bb58ee4", after(on("The pair for p = 1 and its bisectors", [-3, 3], [-3, 3], [m(0.414), m(-2.414)], [line(2.414, -1, 0, { dashed: true }), line(-0.414, -1, 0, { dashed: true })])), {
          trap: r`$pq = 1$ loses a sign: $-2q = \frac2p$, so $q = -\frac1p$.`,
          faster: r`Take $p = 1$: the bisectors are $x^2 + 2xy - y^2 = 0$, so $q = -1$.`,
        }),
      ],
      exam: [
        q("7f56aaf8-a694-4a3c-a4b6-7bad36ff8459", after(on("Triangle OAB and the median from O", [-0.05, 0.45], [-0.04, 0.34], shape([[0, 0], [0.357, 0.096], [0.076, 0.283]]), [dot(0.357, 0.096, "B"), dot(0.076, 0.283, "A"), dot(0, 0, "O")], [seg([0, 0], [0.216, 0.189]), dot(0.216, 0.189, "M")])), {
          trap: r`$7x + 8y = 0$ falls. A and B have positive $x$ and $y$, so the median must rise.`,
        }),
        q("a3b06c96-4a62-4521-aa3f-63e99656f0d5", after(on("Triangle cut off by x + 3y = 10", [-6, 5], [-1, 6], line(1, 3, -10, { says: "x+3y=10" }), shape([[0, 0], [1, 3], [-2, 4]]), [dot(1, 3, "(1, 3)"), dot(-2, 4, "(−2, 4)"), dot(0, 0, "O")])), {
          faster: r`Two corners are on $x + 3y = 10$ and the third is O, so the centroid has $x + 3y = \frac{20}{3}$. Only one option does.`,
        }),
        challenge("074d4224-e9e3-47dc-8f16-686ff4843cb1", after(on("Right isosceles triangle with its right angle at P", [-1, 5], [-1, 3], line(2, 1, -3, { says: "QR" }), shape([[2, 1], [1.6, -0.2], [0.8, 1.4]]), dot(2, 1, "P"), dot(1.6, -0.2, "Q"), dot(0.8, 1.4, "R"))), {
          faster: r`Both lines pass through $P$: put $(2, 1)$ in each option. Only one becomes 0.`,
        }),
      ],
      close: [
        wrong("a + b or a − b?", r`$\tan\theta = \frac{2\sqrt{h^2-ab}}{|a - b|}$`, r`The angle has $|a + b|$ below. $a - b$ belongs to the bisectors.`, on("The pair 3x squared minus 7xy plus 2y squared: lines 45 degrees apart", [-3, 3], [-3, 3], m(3), m(0.5), note(1.6, 1.8, "45°"))),
        recap(r`$\tan\theta = \frac{2\sqrt{h^2-ab}}{|a+b|}$.`, r`Perpendicular: $a + b = 0$. Coincident: $h^2 = ab$.`, r`Bisectors: $\frac{x^2-y^2}{a-b} = \frac{xy}{h}$.`, "For a median, use the sum of roots."),
        ...homework("94faded1-94bf-4b07-ac85-df767052c73a", "59537e65-5bae-48e7-a760-af1c25db3e01", "9dc8130c-d815-4af6-ba1b-2e2e9ec7eb15", "ba0ba2b9-ffd9-4376-b1db-ea44ed3e43aa", "9d4093cc-1822-4d9b-a063-119d1dede521", "020f1a0b-f989-4d67-a1cd-c052187cbd1c"),
      ],
    },
    {
      title: "The general second degree equation",
      goal: "Test for a pair of lines, find where they meet, and the distance when they are parallel.",
      recall: [
        ask("Factorise", "Which two lines are $xy + 2x + 2y + 4 = 0$?", r`$x = -2$ and $y = -2$.`, r`$(x + 2)(y + 2) = 0$.`, after(on("The lines x = minus 2 and y = minus 2", [-5, 2], [-4, 2], line(1, 0, 2, { says: "x=−2" }), line(0, 1, 2, { says: "y=−2" })))),
        ask("Parallel lines", "How far apart are $3x + 4y = 0$ and $3x + 4y + 10 = 0$?", "2 units.", r`$\frac{10}{\sqrt{9+16}} = 2$.`, on("Two parallel lines", [-6, 3], [-4, 2], line(3, 4, 0), line(3, 4, 10), seg([0, 0], [-1.2, -1.6], { dashed: true, says: "d = ?" }))),
      ],
      basic: [
        ask("Try first", "Is $x^2 - y^2 + 2y - 1 = 0$ a pair of lines? Which?", r`Yes: $y = x + 1$ and $y = 1 - x$.`, r`$x^2 - (y-1)^2 = 0$.`, after(on("The lines y = x + 1 and y = 1 minus x", [-3, 3], [-2, 4], line(1, -1, 1), line(1, 1, -1), dot(0, 1, "(0, 1)")))),
        idea("When is it a pair?", r`abc + 2fgh - af^2 - bg^2 - ch^2 = 0`, [r`Equation: $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$.`, r`$h, g, f$ are half the coefficients you see.`, "Real lines also need h² ≥ ab: x² + y² = 0 passes the test but is only a point.", "Often it is quicker to factorise."]),
        q("80c97fa3-5d61-4955-8e8f-35cda7209cbe", after(on("For k = 5 the lines are x = minus 1.6 and y = minus 2", [-4, 2], [-4, 1], line(5, 0, 8, { says: "x=−8/5" }), line(0, 1, 2, { says: "y=−2" }))), {
          trap: r`$k = 0$ or $5$ is wrong: $k = 0$ leaves only one line, $10x + 8y + 16 = 0$.`,
          faster: r`$(x + \frac8k)(y + \frac{10}k)$ needs $\frac{80}{k^2} = \frac{16}k$, so $k = 5$.`,
        }),
        q("961982f9-0497-49dd-afff-3733e6006de8", after(on("The perpendicular pair through (0, 1)", [-3, 3], [-2, 4], line(1, -1, 1), line(1, 1, -1), dot(0, 1, "(0, 1)"))), {
          trap: "1, 3 sets n − 3 = 0 and forgets the 1 hidden in (y − 1)².",
          faster: r`Every option has $m = 1$. Now $x^2 = (y - 1)^2$ is a pair, and it reads $x^2 - y^2 + 2y - 1 = 0$. So $n - 3 = -1$.`,
        }),
        idea("Where do they meet?", r`ax + hy + g = 0, \qquad hx + by + f = 0`, ["Differentiate in x: the first equation. In y: the second.", "Solve the two together.", "Check the pair condition if a letter is left."], on("Two lines of a pair meeting at one point", [-1, 5], [-1, 4], [line(1, -1, 0), line(1, 1, -4)], dot(2, 2, "meet"))),
        q("b18049c8-f9f6-47d5-bc40-328be2af9454", after(on("The pair meeting at (0.5, 1.5)", [-3, 4], [-2, 4], line(1, -1, 1), line(1, 1, -2), dot(0.5, 1.5, "(1/2, 3/2)"))), {
          faster: r`Differentiate in $x$: $2x - 1 = 0$. Only one option has $x = \frac12$.`,
        }),
        q("81317c52-8933-4cb4-9929-9a3e17dbb408", after(on("The pair, then lines parallel to the axes through the meeting point", [-4, 6], [-1, 5], [line(1, -1, 1), line(1, -5, 9), dot(1, 2, "(1, 2)")], [line(1, 0, -1, { says: "x=1" }), line(0, 1, -2, { says: "y=2" })])), {
          trap: r`The lines are $x = 1$ and $y = 2$, so multiply $(x-1)(y-2)$, not $(x+1)(y+2)$.`,
        }),
      ],
      build: [
        idea("Parallel pair", r`h^2 = ab`, [r`The square terms make a square: put $t = lx + my$.`, r`Solve the quadratic: $t = t_1$ and $t = t_2$.`, r`Distance $= \frac{|t_1 - t_2|}{\sqrt{l^2 + m^2}}$.`], on("One line slides away parallel to the other", [-4, 4], [-3, 4], line(1, -2, 0, { says: "t=t₁" }), slid([-1, 2], line(1, -2, 4, { says: "t=t₂" })))),
        q("05381685-2cb8-4626-ba28-8db71f12b78b", on("Lines 4x minus 3y plus 5 and plus 7", [-3, 0], [-2, 2], line(4, -3, 5), line(4, -3, 7)), {
          trap: r`$\frac52$ is upside down. The gap in $t$ is 2, then divide by $\sqrt{4^2 + 3^2} = 5$.`,
          faster: r`Put $t = 4x - 3y$: $t^2 + 12t + 35 = 0$, so $t = -5, -7$. The gap 2 over $\sqrt{4^2 + 3^2}$ is $\frac25$.`,
        }),
        q("4565f466-4af6-4f07-989b-371570e9d575", after(on("Two parallel lines 3 units apart", [-7, 4], [-2, 5], line(1, -2, 0, { says: "x−2y=0" }), line(1, -2, 3 * Math.sqrt(5)), seg([-2, -1], [-3.342, 1.683], { says: "3" }))), {
          trap: r`$x - 2y + \sqrt5 = 0$ is only 1 unit away. The distance is $\frac{k}{\sqrt5}$, not $k$.`,
        }),
      ],
      exam: [
        q("a4a4cf83-0da9-4eb2-872f-8531a6c06d9c", after(on("The pair meeting at (minus 1.5, 0.5)", [-6, 2], [-3, 4], line(2.414, -1, 4.121), line(-0.414, -1, -0.121), dot(-1.5, 0.5), note(-3.4, -0.8, "(−3/2, 1/2)"))), {
          trap: r`$(-\frac12, \frac32)$ also fits $y = x + 2$. Both equations must hold.`,
          faster: r`At the meeting point $gx + fy + c = 0$ holds too. Here it is $2x + 4y + 1 = 0$, with no $a$: only one option fits.`,
        }),
        q("ae061b1d-80c3-4a1a-ae58-7e11c766785a", after(on("Right triangle cut off by the three lines, then its circumcircle", [-4.5, 2], [-3.5, 1], shape([[-2, -2], [0, -2], [-2, 0]]), [dot(-2, -2, "(−2, −2)"), dot(0, -2, "(0, −2)"), dot(-2, 0, "(−2, 0)")], [ring(-1, -1, Math.SQRT2), dot(-1, -1)])), {
          trap: "(−2, −2) is the right angle corner: that is the orthocentre.",
          faster: r`$x = -2$ and $y = -2$ meet at a right angle, so the centre is the mid-point of the side on $x + y + 2 = 0$. Only one option is on that line.`,
        }),
        challenge("aacc8164-c5b4-4702-9623-ab8259e33604", after(numbers(["−5", "−4", "−3", "−2", "−1", "0", "1", "2", "3", "4", "5"], (_, i) => i >= 3, 11)), {
          trap: r`$7$ loses $p = -2$. There $q$ has one real value, and it still counts.`,
        }),
      ],
      close: [
        wrong("Halve first", r`In $\Delta$ use $h, g, f$ = the $xy$, $x$, $y$ coefficients.`, r`They are half: $2h, 2g, 2f$ are what you see. For $4xy$, $h = 2$.`),
        recap(r`Pair: $abc + 2fgh - af^2 - bg^2 - ch^2 = 0$, with $h^2 \ge ab$.`, "Meeting point: differentiate in x and in y.", r`Parallel: $h^2 = ab$. Put $t = lx + my$.`, "Never accept a value that leaves only one line."),
        ...homework("84afd396-d34a-42b5-b3b5-8bc53dd937ac", "1ab0f73b-21a8-4762-8a4c-d7e44e9e4cb0", "472090e7-55ae-451c-8b7a-2476fb6b34dc", "c695ba9d-3950-4818-95cc-9c316c61ec0e", "c24269db-2db9-48e4-aca8-28d0994e6b97", "a9fd5377-ccee-4588-9031-fe12fd717ffa"),
      ],
    },
  ]
);
