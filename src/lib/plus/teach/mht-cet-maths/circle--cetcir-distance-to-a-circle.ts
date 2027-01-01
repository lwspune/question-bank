import { step, teaching } from "../core";
import { angle, draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Circle: Distance to a Circle. */
export const TEACH: TeachSet = {
  "cetcir-greatest-and-least-distance": teaching(
    r`Find $d$, the distance to the centre. Least is the gap between $d$ and $r$, greatest is $d + r$.`,
    step(
      r`To find the nearest and farthest points of a circle from $P$, draw the line from $P$ through the centre. It meets the circle at both.`,
      r`A circle has radius 2 and $P$ is 5 from its centre. What is the greatest distance from $P$ to the circle?`,
      r`$7$`,
      [[r`$5$`, r`5 takes you only to the centre. Go on across to the far side.`], [r`$9$`, r`After the centre you need one radius, not a diameter.`]],
      r`Walk to the centre, then one radius more.`,
      draw("The nearest and farthest points from P", { P: [-5, 0], C: [0, 0], N: [-2, 0], M: [2, 0] }, [{ kind: "circle", center: "C", r: 2 }, side("P", "M", undefined, false)], { P: "P", C: "C", N: "near", M: "far" })
    ),
    step(
      r`$P$ can also be inside the circle. Then the nearest point is $r - d$ away. So in every case the least is the gap between $d$ and $r$.`,
      r`$r = 5$ and $P$ is 2 from the centre. What are the least and greatest distances?`,
      r`$3$ and $7$`,
      [[r`$-3$ and $7$`, r`A distance is never minus. Take the gap between 2 and 5.`], [r`$2$ and $5$`, r`These are the distance to the centre and the radius.`]],
      r`$P$ is inside. One way it is a short step out, the other way it crosses the centre.`
    ),
    step(
      r`For a line and a circle, use $p$, the distance from the centre to the line. For centre $(0, 0)$ and line $ax + by = c$, $p = \dfrac{|c|}{\sqrt{a^2 + b^2}}$. If the line misses the circle, the nearest point is $p - r$ away and the farthest is $p + r$.`,
      r`Circle $x^2 + y^2 = 4$, line $3x + 4y = 25$. What is the greatest distance from the circle to the line?`,
      r`$7$`,
      [[r`$3$`, r`That is the least distance.`], [r`$27$`, r`Divide 25 by $\sqrt{9 + 16}$ to get $p$.`]],
      r`Here $p = 5$ and $r = 2$.`
    ),
    step(
      r`Sometimes $d$ is hidden in a tangent length $L$. The tangent and radius are at right angles, so $d^2 = L^2 + r^2$.`,
      r`$P$ has tangent length 4 to a circle of radius 3. What is the sum of the greatest and least distances?`,
      r`$10$`,
      [[r`$8$`, r`That is twice the tangent. You need twice $d$.`], [r`$6$`, r`6 is their difference, which is the diameter.`]],
      r`$d^2 = 16 + 9$. Then add $d - r$ and $d + r$.`
    )
  ),

  "cetcir-line-cutting-the-circle": teaching(
    r`$p < r$ cuts, $p = r$ touches, $p > r$ misses. The chord is $2\sqrt{r^2 - p^2}$.`,
    step(
      r`Take $p$, the distance from the centre to the line. If $p$ is less than $r$, the line cuts twice. If $p = r$ it touches, and if $p$ is more it misses. From $(0, 0)$ to $ax + by = c$, $p = \dfrac{|c|}{\sqrt{a^2 + b^2}}$.`,
      r`How do $x^2 + y^2 = 9$ and $3x + 4y = 20$ meet?`,
      r`They do not meet`,
      [[r`At two points`, r`That needs $p$ less than 3. Find $p$.`], [r`At one point`, r`That needs $p$ equal to 3. Find $p$.`]],
      r`$p = \dfrac{20}{5}$. Compare it with $r = 3$.`
    ),
    step(
      r`With an unknown in the line, write $p < r$ and solve. "Two different points" means the equals sign is not allowed.`,
      r`For how many whole numbers $k$ does $y = x + k$ cut $x^2 + y^2 = 18$ at two points?`,
      r`$11$`,
      [[r`$13$`, r`$k = 6$ and $k = -6$ only touch the circle.`], [r`$5$`, r`$k$ can be minus or 0 too.`]],
      r`$\dfrac{|k|}{\sqrt{2}} < 3\sqrt{2}$, so $|k| < 6$.`
    ),
    step(
      r`The piece of the line inside the circle is the chord. The perpendicular from the centre cuts it in half.`,
      r`$r = 5$ and $p = 3$. How long is the chord?`,
      r`$8$`,
      [[r`$4$`, r`That is half the chord.`], [r`$2\sqrt{34}$`, r`The radius is the long side, so take $p^2$ away.`]],
      r`Half the chord is $\sqrt{25 - 9}$.`,
      draw("The perpendicular from the centre halves the chord", { C: [0, 0], F: [0, -3], A: [-4, -3], B: [4, -3] }, [{ kind: "circle", center: "C", r: 5 }, side("A", "B", undefined, false), side("C", "F", "p"), side("C", "B", "r", false), angle("F", "C", "B")], { C: "C", A: "A", B: "B" })
    ),
    step(
      r`Backwards: if the chord is given, then $r^2 = p^2 + (\text{half chord})^2$. This gives the circle's equation.`,
      r`A line 3 from the centre cuts a chord of length 8. What is $r^2$?`,
      r`$25$`,
      [[r`$73$`, r`Use half the chord, not the whole.`], [r`$7$`, r`Add the two squares. $r$ is the long side.`]],
      r`Half of 8 is 4.`
    )
  ),

  "cetcir-segment-area-and-circumcircle-facts": teaching(
    r`Segment $= \frac{r^2}{2}(\theta - \sin\theta)$. Equilateral triangle: median $= \frac{3R}{2}$.`,
    step(
      r`A chord cuts off a small piece of the disc, called a segment. It is the sector minus the triangle made with the two radii.`,
      r`$r = 2$ and the angle at the centre is $90^\circ$. What is the area of the small segment?`,
      r`$\pi - 2$`,
      [[r`$\pi$`, r`That is the whole sector. Take the triangle away.`], [r`$\pi - 4$`, r`The triangle is half of $2 \times 2$.`]],
      r`The sector is a quarter of $\pi \times 2^2$.`,
      draw("Segment: sector minus triangle", { O: [0, 0], A: [3, 0], B: [0, 3] }, [{ kind: "circle", center: "O", r: 3 }, side("O", "A", "r", false), side("O", "B", "r", false), side("A", "B", undefined, false)], { O: "O", A: "A", B: "B" })
    ),
    step(
      r`In one line it is $\frac{r^2}{2}(\theta - \sin\theta)$, with $\theta$ in radians. If you know the chord's distance $p$ from the centre, use $\cos\frac{\theta}{2} = \frac{p}{r}$.`,
      r`$r = 4$ and the chord is 2 from the centre. What is $\theta$?`,
      r`$120^\circ$`,
      [[r`$60^\circ$`, r`That is half the angle. Double it.`], [r`$30^\circ$`, r`Use cos of the half angle, not sin, and then double.`]],
      r`$\cos\frac{\theta}{2} = \frac{2}{4}$.`
    ),
    step(
      r`In an equilateral triangle, the centre of the circle through the corners also cuts each median as $2 : 1$. A median joins a corner to the middle of the other side. So $R$ is two thirds of it.`,
      r`An equilateral triangle has corner $(3, 4)$, and its circle has centre $(0, 0)$. How long is the median from that corner?`,
      r`$\frac{15}{2}$`,
      [[r`$5$`, r`5 is $R$. The median goes on past the centre.`], [r`$\frac{10}{3}$`, r`The median is longer than $R$. Divide by $\frac{2}{3}$.`]],
      r`$R = 5$, and this is two thirds of the median.`
    )
  ),
};
