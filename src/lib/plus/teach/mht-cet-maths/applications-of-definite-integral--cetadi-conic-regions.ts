import { step, teaching } from "../core";
import { draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Applications of Definite Integral: Circles, Ellipses and Hyperbolas. */
export const TEACH: TeachSet = {
  "cetadi-circle-standard-integral-and-sector": teaching(
    r`Quarter disc $\frac{\pi a^2}{4}$. A wedge from the centre is $\frac{1}{2}r^2\theta$.`,
    step(
      r`$y = \sqrt{a^2 - x^2}$ is the top half of a circle of radius $a$. From $x = 0$ to $x = a$, the area under it is a quarter of the circle: $\dfrac{\pi a^2}{4}$.`,
      r`What is $\int_0^6\sqrt{36 - x^2}\,dx$?`,
      r`$9\pi$`,
      [[r`$36\pi$`, r`That is the whole circle. These limits give only a quarter.`], [r`$18\pi$`, r`That is the half circle. $x$ goes from 0, not from $-6$.`]],
      r`The radius is 6. Take a quarter of $\pi r^2$.`,
      { title: "A quarter of a circle", axes: { ticks: false }, x: [-1.4, 1.4], y: [-0.3, 1.3], items: [{ kind: "arc", center: [0, 0], r: 1, from: 0, to: 180 }, { kind: "segment", from: [0, 0], to: [0, 1], dash: true }, { kind: "label", at: [1, -0.15], text: "a" }, { kind: "label", at: [-1, -0.15], text: "-a" }] }
    ),
    step(
      r`So first look at the limits. From $-a$ to $a$ you get the whole top half: $\dfrac{\pi a^2}{2}$.`,
      r`Area under $y = \sqrt{16 - x^2}$ from $x = -4$ to $x = 4$?`,
      r`$8\pi$`,
      [[r`$4\pi$`, r`That is only one quarter. The limits cover both sides.`], [r`$16\pi$`, r`That is the full circle. The curve is only the top half.`]],
      r`Half of $\pi r^2$, with $r = 4$.`
    ),
    step(
      r`A line through the centre cuts off a slice, called a sector. Its area is $\frac{1}{2}r^2\theta$, with the angle in radians ($\pi$ means $180^\circ$). No integral is needed.`,
      r`In the first quadrant, what is the area inside $x^2 + y^2 = 16$ between the $x$ axis and $y = x$?`,
      r`$2\pi$`,
      [[r`$4\pi$`, r`That is the whole quarter. The line cuts it in two.`], [r`$8\pi$`, r`That is half the circle. Find the angle between the $x$ axis and the line.`]],
      r`The line $y = x$ is at angle $\frac{\pi}{4}$.`,
      draw("A sector cut by a line", { O: [0, 0], A: [4, 0], B: [2.828, 2.828] }, [side("O", "A"), side("O", "B"), { kind: "arc", center: "O", r: 4, from: 0, to: 45 }], { A: "", B: "" })
    ),
    step(
      r`Find the angle from the slope, as slope $= \tan\theta$. Write the line with $y$ alone first, so that you read the slope correctly.`,
      r`Radius is 6. What is the area between the $x$ axis, $x = \sqrt{3}\,y$ and the circle, in quadrant one?`,
      r`$3\pi$`,
      [[r`$6\pi$`, r`You took $60^\circ$. Here $y = \frac{x}{\sqrt{3}}$, so find its angle again.`], [r`$9\pi$`, r`That is the whole quarter. Stop at the line.`]],
      r`$\tan\theta = \frac{1}{\sqrt{3}}$. Then use $\frac{1}{2}r^2\theta$.`
    )
  ),

  "cetadi-circle-segment-cut-by-a-line": teaching(
    r`Cap cut by $x = c$: sector $a^2\theta$ minus triangle, with $\cos\theta = \frac{c}{a}$.`,
    step(
      r`The line $x = c$ cuts a cap off the circle. The cap is the same above and below the $x$ axis. So integrate the top half from $c$ to $a$, and double it.`,
      r`Which gives the smaller part of $x^2 + y^2 = 25$ cut off by $x = 3$?`,
      r`$2\int_3^5\sqrt{25 - x^2}\,dx$`,
      [[r`$\int_3^5\sqrt{25 - x^2}\,dx$`, r`That is only the part above the axis.`], [r`$2\int_0^3\sqrt{25 - x^2}\,dx$`, r`That is the strip before the line. The cap lies past it.`]],
      r`$x$ runs from the line to the edge of the circle. Do not forget the lower half.`,
      draw("The cap cut off by x = c", { O: [0, 0], A: [2.5, 4.33], B: [2.5, -4.33] }, [{ kind: "circle", center: "O", r: 5 }, side("A", "B"), side("O", "A", "a", false)], { A: "", B: "" })
    ),
    step(
      r`There is a quicker way. Join the centre to the two ends of the cut. Let $\theta$ be the angle between the $x$ axis and one radius. Then $\cos\theta = \dfrac{c}{a}$: distance to the line over radius.`,
      r`For radius 6 and the line $x = 3$, what is $\theta$?`,
      r`$\frac{\pi}{3}$`,
      [[r`$\frac{\pi}{6}$`, r`That is where sin is $\frac{1}{2}$. Use cos.`], [r`$\frac{2\pi}{3}$`, r`That is the full angle between both radii. $\theta$ is half of it.`]],
      r`$\cos\theta = \frac{3}{6}$.`
    ),
    step(
      r`The two radii make a slice with angle $2\theta$. Its area is $\frac{1}{2}a^2 \times 2\theta = a^2\theta$.`,
      r`With $a = 6$ and $\theta = \frac{\pi}{3}$, what is the area of the slice?`,
      r`$12\pi$`,
      [[r`$6\pi$`, r`That is the slice for $\theta$ only. The angle is $2\theta$.`], [r`$36\pi$`, r`That is the whole circle.`]],
      r`$a^2\theta = 36 \times \frac{\pi}{3}$.`
    ),
    step(
      r`The slice is the cap plus a triangle. That triangle is $\frac{1}{2}a^2\sin 2\theta$. So take it away from the slice. For a wide angle, $\sin 120^\circ = \sin 60^\circ$.`,
      r`What is the smaller part of $x^2 + y^2 = 36$ cut off by $x = 3$?`,
      r`$12\pi - 9\sqrt{3}$`,
      [[r`$12\pi + 9\sqrt{3}$`, r`The triangle lies inside the slice. Take it away.`], [r`$6\pi - \frac{9\sqrt{3}}{2}$`, r`That is the part above the axis only.`]],
      r`The slice is $12\pi$. The triangle is $18\sin\frac{2\pi}{3}$.`
    )
  ),

  "cetadi-ellipse-quadrant-minus-triangle": teaching(
    r`Arc to chord: quarter ellipse $\frac{\pi ab}{4}$ minus triangle $\frac{ab}{2}$.`,
    step(
      r`The ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ is a stretched circle. Its whole area is $\pi ab$. One quadrant holds a quarter of it.`,
      r`What is the first quadrant area of $\frac{x^2}{36} + \frac{y^2}{4} = 1$?`,
      r`$3\pi$`,
      [[r`$6\pi$`, r`That is half the ellipse. A quadrant is a quarter.`], [r`$36\pi$`, r`36 and 4 are $a^2$ and $b^2$. Take roots first.`]],
      r`$a = 6$, $b = 2$. Find $\pi ab$, then quarter it.`
    ),
    step(
      r`The chord joins $(a, 0)$ to $(0, b)$. With the two axes it makes a right triangle, of area $\frac{1}{2}ab$.`,
      r`What is the triangle under the chord for $a = 6$, $b = 2$?`,
      r`6`,
      [[r`12`, r`That is the full rectangle. A triangle is half of it.`], [r`4`, r`Do not add the sides and halve. Multiply them, then halve.`]],
      r`Base 6, height 2.`,
      { title: "Between the arc and the chord", axes: { ticks: false }, x: [-0.6, 7], y: [-0.6, 3], points: { A: [6, 0], B: [0, 2] }, names: { A: "(a, 0)", B: "(0, b)" }, items: [{ kind: "curve", f: "2*sqrt(1-x^2/36)", x: [0, 6] }, { kind: "segment", from: "A", to: "B" }] }
    ),
    step(
      r`The part between the curved arc and the straight chord is what is left: quarter ellipse minus triangle.`,
      r`For $\frac{x^2}{36} + \frac{y^2}{4} = 1$, what is the first quadrant area between arc and chord?`,
      r`$3\pi - 6$`,
      [[r`$6\pi - 6$`, r`You used half of the ellipse. Use a quarter.`], [r`$3\pi + 6$`, r`The triangle is not outside. Take it away.`]],
      r`You have both areas already: $3\pi$ and 6.`
    ),
    step(
      r`Sometimes the curve is written as $y = b\sqrt{1 - x^2}$. Square it: $x^2 + \dfrac{y^2}{b^2} = 1$, an ellipse with $a = 1$. It is the top half only.`,
      r`What is the area between $y = 4\sqrt{1 - x^2}$ and the $x$ axis?`,
      r`$2\pi$`,
      [[r`$4\pi$`, r`That is the whole ellipse. The root gives only the top half.`], [r`$8\pi$`, r`That is half a circle of radius 4. Here $a$ is 1, not 4.`]],
      r`Here $a = 1$ and $b = 4$. Only the part above the axis counts.`
    )
  ),

  "cetadi-hyperbola-and-mixed-regions": teaching(
    r`Split where the boundary changes. For a hyperbola cap, double the top half.`,
    step(
      r`A region may be inside $x^2 + y^2 \le 9$ and also obey $y^2 \le 9 - 3x$. Left of the $y$ axis the circle is the edge. Right of it the parabola is the edge.`,
      r`What is the area of the part left of the $y$ axis?`,
      r`$\frac{9\pi}{2}$`,
      [[r`$9\pi$`, r`That is the whole circle. Only the left half is here.`], [r`$\frac{9\pi}{4}$`, r`That is a quarter. The left side has a top and a bottom.`]],
      r`It is half a disc of radius 3.`,
      { title: "Circle on the left, parabola on the right", axes: true, x: [-4, 4], y: [-4, 4], items: [{ kind: "arc", center: [0, 0], r: 3, from: 90, to: 270 }, { kind: "curve", f: "sqrt(9-3*x)", x: [0, 3] }, { kind: "curve", f: "-sqrt(9-3*x)", x: [0, 3] }] }
    ),
    step(
      r`Now the right side. It runs from $x = 0$ to $x = 3$, between $y = -\sqrt{9 - 3x}$ and $y = \sqrt{9 - 3x}$. Add this to the half disc to finish.`,
      r`What is $2\int_0^3\sqrt{9 - 3x}\,dx$?`,
      r`12`,
      [[r`6`, r`That is the top half only. There is a 2 in front.`], [r`36`, r`You left out dividing by 3, the number with $x$.`]],
      r`$\int\sqrt{9 - 3x}\,dx = -\frac{2}{9}(9 - 3x)^{3/2}$.`
    ),
    step(
      r`For the hyperbola $x^2 - y^2 = a^2$, $e = \sqrt{2}$. Its latus rectum is the upright chord through the focus, on the line $x = ae$.`,
      r`For $x^2 - y^2 = 16$, which line holds the latus rectum on the right?`,
      r`$x = 4\sqrt{2}$`,
      [[r`$x = 16\sqrt{2}$`, r`$a^2 = 16$, so first take its root.`], [r`$x = 4$`, r`That is the vertex. The focus lies further out.`]],
      r`$a = 4$ and $e = \sqrt{2}$.`
    ),
    step(
      r`The cap runs from the vertex to that line, above and below. With $R = \sqrt{x^2 - a^2}$:
$\int R\,dx = \frac{x}{2}R - \frac{a^2}{2}\log(x + R)$
There is a cap on each side, so double again if both are counted.`,
      r`Which gives the right-hand cap of $x^2 - y^2 = 16$?`,
      r`$2\int_4^{4\sqrt{2}}\sqrt{x^2 - 16}\,dx$`,
      [[r`$\int_4^{4\sqrt{2}}\sqrt{x^2 - 16}\,dx$`, r`That is only the part above the axis.`], [r`$2\int_0^{4\sqrt{2}}\sqrt{x^2 - 16}\,dx$`, r`There is no curve between $x = 0$ and $x = 4$.`]],
      r`Find where the curve meets the $x$ axis. Remember the part below the axis.`
    )
  ),
};
