import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** The shaded part between y = f(x) and the x axis, from a to b. */
const under = (f: (x: number) => number, a: number, b: number) => ({
  kind: "polygon",
  points: [[a, 0], ...Array.from({ length: 9 }, (_, i) => a + ((b - a) * i) / 8).map((x) => [x, Math.round(f(x) * 1000) / 1000]), [b, 0]],
});

/** MHT-CET Maths, Applications of Definite Integral: Area Under a Curve. */
export const TEACH: TeachSet = {
  "cetadi-area-under-a-curve-definition": teaching(
    r`Area from $x = a$ to $x = b$ above the axis is $\int_a^b y\,dx$.`,
    step(
      r`Cut the shaded region into thin upright strips. Each is $y$ tall and $dx$ wide. Adding all of them from the left end to the right end gives $\int y\,dx$.`,
      r`Which gives the area under $y = x^2$ from $x = 1$ to $x = 3$?`,
      r`$\int_1^3 x^2\,dx$`,
      [[r`$\int_0^3 x^2\,dx$`, r`The region starts at $x = 1$, not at 0.`], [r`$\int_1^3 2x\,dx$`, r`You used the slope. The height of a strip is $y$.`]],
      r`The height is $y = x^2$. Use the two ends as limits.`,
      { title: "One thin strip under a curve", axes: { ticks: false }, items: [under((x) => 0.3 * x + 1, 1, 4), { kind: "curve", f: "0.3*x+1", x: [0, 5] }, { kind: "polygon", points: [[2.4, 0], [2.7, 0], [2.7, 1.77], [2.4, 1.77]] }, { kind: "label", at: [2.55, 2.4], text: "strip" }] }
    ),
    step(
      r`If no ends are given, the curve and the $x$ axis close the region. Find where it meets the axis by putting $y = 0$.`,
      r`Where does $y = 3x - x^2$ meet the $x$ axis?`,
      r`At $x = 0$ and $x = 3$`,
      [[r`At $x = 0$ and $x = -3$`, r`$x(3 - x) = 0$ gives $x = +3$.`], [r`Only at $x = 3$`, r`$x = 0$ also makes $y$ equal to 0.`]],
      r`Write it as $x(3 - x) = 0$.`
    ),
    step(
      r`Now integrate between those two points, and put the upper limit minus the lower.`,
      r`What is the area under $y = 2x - x^2$ from 0 to 2?`,
      r`$\frac{4}{3}$`,
      [[r`4`, r`That is only the $2x$ part. The $-x^2$ part must be taken away.`], [r`$\frac{8}{3}$`, r`That is only the $x^2$ part. It is taken away from the $2x$ part.`]],
      r`Put 2 into $x^2 - \dfrac{x^3}{3}$.`
    ),
    step(
      r`For a line given as $ax + by = c$, make $y$ the subject first. Then integrate between the given $x$ lines.`,
      r`Area under $x + y = 4$ from $x = 1$ to $x = 3$?`,
      r`4`,
      [[r`8`, r`You integrated only 4. Take away the $x$ part.`], [r`12`, r`$y$ is $4 - x$, not $4 + x$.`]],
      r`$\int_1^3 (4 - x)\,dx$.`
    )
  ),

  "cetadi-curve-crossing-the-axis": teaching(
    r`Split where the curve crosses the axis. Make each piece plus, then add.`,
    step(
      r`Below the $x$ axis, $y$ is minus, so the integral comes out minus. An area is never minus, so drop the sign.`,
      r`What is the area between $y = -3$ and the $x$ axis, from 0 to 2?`,
      r`6`,
      [[r`$-6$`, r`That is the integral. An area has no minus sign.`], [r`3`, r`3 is the height. The width is 2.`]],
      r`It is a rectangle 2 wide and 3 deep.`
    ),
    step(
      r`If the curve crosses the axis between the limits, one integral cancels part against part. Split at the crossing. From $-1$ to 1, $y = x$ has area 1, not 0.`,
      r`What is the area between $y = x$ and the axis from $-1$ to 3?`,
      r`5`,
      [[r`4`, r`That is one integral, where the left part cancels. Add it instead.`], [r`$\frac{9}{2}$`, r`That is only the right piece. Add the left one.`]],
      r`Find the two triangles and add them.`,
      { title: "The line y = x crosses the axis", axes: { ticks: true }, items: [under((x) => x, -1, 0), under((x) => x, 0, 3), { kind: "curve", f: "x", x: [-1, 3] }] }
    ),
    step(
      r`$y = |x - 2|$ is never below the axis. Its graph is a V with the point at $x = 2$. Split there into two triangles.`,
      r`What is the area under $y = |x - 1|$ from 0 to 3?`,
      r`$\frac{5}{2}$`,
      [[r`$\frac{3}{2}$`, r`That is $\int (x - 1)\,dx$. Left of 1, $y$ is $1 - x$.`], [r`2`, r`That is only the right triangle.`]],
      r`One triangle is from 0 to 1, the other from 1 to 3.`
    ),
    step(
      r`For any curve: find where it meets the axis inside the limits. Cut there, integrate each piece, and add the sizes.`,
      r`What is the area between $y = x^2 - 1$ and the $x$ axis, from 0 to 2?`,
      r`2`,
      [[r`$\frac{2}{3}$`, r`That is one integral, where the part below cancels. Split it.`], [r`$\frac{4}{3}$`, r`That is only the piece above the axis. There is a piece below too.`]],
      r`The curve meets the axis at $x = 1$. Find each piece on its own.`
    )
  ),

  "cetadi-integrate-in-y-horizontal-strips": teaching(
    r`If $x$ is given in $y$, use flat strips: area $= \int_c^d x\,dy$.`,
    step(
      r`Here the strips lie flat, from the $y$ axis to the curve. Each is $x$ long and $dy$ thick. So the area is $\int x\,dy$.`,
      r`Area between $x = y^2$ and the $y$ axis, from $y = 0$ to $y = 2$?`,
      r`$\frac{8}{3}$`,
      [[r`4`, r`4 is the length of the top strip. Add all the strips.`], [r`2`, r`You integrated $y$. The strip length is $y^2$.`]],
      r`Integrate $y^2$ from 0 to 2.`,
      { title: "One flat strip", axes: { x: "x", y: "y", ticks: false }, items: [{ kind: "polygon", points: [[0, 0], [0.25, 0.5], [1, 1], [2.25, 1.5], [4, 2], [6.25, 2.5], [0, 2.5]] }, { kind: "curve", f: "sqrt(x)", x: [0, 7] }, { kind: "polygon", points: [[0, 1.5], [2.25, 1.5], [2.5, 1.65], [0, 1.65]] }, { kind: "label", at: [1.2, 1.95], text: "strip" }] }
    ),
    step(
      r`A curve like $y = x^2$, bounded by the $y$ axis and flat lines, can be turned around. Make $x$ the subject, then integrate in $y$.`,
      r`In the first quadrant, area between $y = x^2$, the $y$ axis and $y = 4$?`,
      r`$\frac{16}{3}$`,
      [[r`$\frac{8}{3}$`, r`That is the part under the curve, down to the $x$ axis.`], [r`8`, r`That is the whole rectangle of width 2 and height 4.`]],
      r`$x = \sqrt{y}$. Integrate it from 0 to 4.`
    ),
    step(
      r`A sideways parabola meets the $y$ axis where $x = 0$. Those values of $y$ are your limits.`,
      r`Area between $x = 4 - y^2$ and the $y$ axis?`,
      r`$\frac{32}{3}$`,
      [[r`$\frac{16}{3}$`, r`That is only the top half. $y$ runs from $-2$ to 2.`], [r`16`, r`That is a rectangle around it. Integrate.`]],
      r`$x = 0$ at $y = -2$ and $y = 2$.`
    ),
    step(
      r`$y^2 = 4ax$ has a half above and a half below the $x$ axis. Between two upright lines, each strip is $2y$ tall.`,
      r`Area between $y^2 = 4x$ and the line $x = 1$?`,
      r`$\frac{8}{3}$`,
      [[r`$\frac{4}{3}$`, r`That is the top half only. There is a half below too.`], [r`4`, r`That is a rectangle. The curve cuts off part of it.`]],
      r`Each strip runs from $-2\sqrt{x}$ up to $2\sqrt{x}$.`
    )
  ),

  "cetadi-curve-with-unknown-coefficients": teaching(
    r`A point gives one equation, the area gives another. Solve, then give what is asked.`,
    step(
      r`A curve has unknown numbers in it. If it passes through a point, put that $x$ and $y$ into it.`,
      r`$y = ax^2 + b$ passes through $(1, 4)$. Which equation?`,
      r`$a + b = 4$`,
      [[r`$a + b = 1$`, r`The $y$ value is 4. It goes on the right.`], [r`$16a + b = 1$`, r`You swapped $x$ and $y$.`]],
      r`Put $x = 1$ and $y = 4$.`
    ),
    step(
      r`A given area is another equation. Integrate with the letters kept, then put it equal to the area.`,
      r`Area under $y = kx^2$ from 0 to 3 is 18. What is $k$?`,
      r`2`,
      [[r`$\frac{2}{3}$`, r`$\int x^2\,dx$ is $\dfrac{x^3}{3}$, which gives $9k$.`], [r`9`, r`9 is what multiplies $k$. You still have to find $k$.`]],
      r`$k \times \dfrac{3^3}{3} = 18$.`
    ),
    step(
      r`With two unknowns, solve both equations together. Then read the last line: it may ask for $a - b$, not $a$.`,
      r`$a + b = 5$ and $a + 3b = 9$. What is $a - b$?`,
      r`1`,
      [[r`5`, r`That is $a + b$.`], [r`6`, r`That is $a \times b$.`]],
      r`Subtract the first from the second to get $b$.`
    ),
    step(
      r`If the slope $f'(x)$ is given, integrate it to get $f(x) + $ a constant. A point on the curve fixes the constant.`,
      r`$f'(x) = 4x$ and the curve passes through $(1, 5)$. What is $f(x)$?`,
      r`$2x^2 + 3$`,
      [[r`$2x^2 + 5$`, r`At $x = 1$ this gives 7, not 5.`], [r`$4x^2 + 1$`, r`$\int 4x\,dx$ is $2x^2$, not $4x^2$.`]],
      r`$f(x) = 2x^2 + c$. Put $x = 1$, $y = 5$.`
    )
  ),

  "cetadi-halving-an-area-and-accumulated-change": teaching(
    r`Half: area up to $\alpha$ is half the total. Rate: its integral is the change, then add the old value.`,
    step(
      r`A line $x = \alpha$ cuts an area into two equal parts. Find the whole area first. Then the area up to $\alpha$ is half of it.`,
      r`$y = 2x$ from 0 to 4. At which $\alpha$ is the area halved?`,
      r`$\sqrt{8}$`,
      [[r`2`, r`Half the width is not half the area. The region is taller on the right.`], [r`8`, r`8 is half the area, not $\alpha$. Find where the area so far is 8.`]],
      r`The whole area is 16. Up to $\alpha$ it is $\alpha^2$.`,
      { title: "The area to be cut in half", axes: { ticks: false }, items: [under((x) => 2 * x, 0, 4), { kind: "curve", f: "2*x", x: [0, 4.4], label: "y = 2x" }, { kind: "segment", from: [4, 0], to: [4, 8] }] }
    ),
    step(
      r`For curves the steps are the same, and $\alpha$ often comes as a cube root.`,
      r`$y = 3x^2$ from 0 to 2. At which $\alpha$ is the area halved?`,
      r`$\sqrt[3]{4}$`,
      [[r`1`, r`Half the width is not half the area.`], [r`2`, r`At 2 you have the whole area.`]],
      r`The whole area is 8. Solve $\alpha^3 = 4$.`
    ),
    step(
      r`If you are given a rate, like $\dfrac{dP}{dx}$, its integral is the change in $P$.`,
      r`$\dfrac{dP}{dx} = 6x$. How much does $P$ change as $x$ goes from 0 to 3?`,
      r`27`,
      [[r`18`, r`That is the rate at $x = 3$. Integrate the rate.`], [r`54`, r`$\int 6x\,dx$ is $3x^2$, not $6x^2$.`]],
      r`Put 3 into $3x^2$.`
    ),
    step(
      r`The question may want the new value, not the change. Then add the change to what you had at the start.`,
      r`$P$ is 600 now. $\dfrac{dP}{dx} = 50 - 3\sqrt{x}$, and $x$ goes 0 to 4. New $P$?`,
      r`784`,
      [[r`184`, r`That is only the change. Add the 600.`], [r`816`, r`The root term is taken away, not added.`]],
      r`The change is $50x - 2x^{3/2}$ at $x = 4$.`
    )
  ),
};
