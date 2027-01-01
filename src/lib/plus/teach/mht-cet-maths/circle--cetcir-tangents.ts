import { step, teaching } from "../core";
import { angle, draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Circle: Tangents. */
export const TEACH: TeachSet = {
  "cetcir-tangent-at-a-point": teaching(
    r`Tangent at $(x_1, y_1)$: write $xx_1$ for $x^2$, $yy_1$ for $y^2$, $x + x_1$ for $2x$, $y + y_1$ for $2y$.`,
    step(
      r`A tangent touches the circle at one point. There it is at right angles to the radius. Two lines at right angles have slopes that multiply to $-1$.`,
      r`On $x^2 + y^2 = 25$, what is the slope of the tangent at $(3, 4)$?`,
      r`$-\frac{3}{4}$`,
      [[r`$\frac{4}{3}$`, r`That is the slope of the radius.`], [r`$\frac{3}{4}$`, r`Turn the radius slope over and change its sign.`]],
      r`The radius goes from $(0, 0)$ to $(3, 4)$.`,
      draw("The tangent is at right angles to the radius", { O: [0, 0], P: [3, 4], Q: [7, 1] }, [{ kind: "circle", center: "O", r: 5 }, { kind: "line", through: ["P", "Q"], label: "tangent", tone: "brand" }, side("O", "P", undefined, false)], { O: "O", P: "P" })
    ),
    step(
      r`A quick way to get the whole line: change one $x$ of $x^2$ into $x_1$, and one $y$ of $y^2$ into $y_1$. Here $(x_1, y_1)$ is the touching point.`,
      r`What is the tangent to $x^2 + y^2 = 5$ at $(2, 1)$?`,
      r`$2x + y = 5$`,
      [[r`$x + 2y = 5$`, r`$x$ takes the $x$ of the point, and $y$ takes its $y$.`], [r`$2x + y = \sqrt{5}$`, r`The constant stays as it is. Only $x^2$ and $y^2$ change.`]],
      r`Here $x_1 = 2$ and $y_1 = 1$. Put them in place of one $x$ and one $y$.`
    ),
    step(
      r`With $x$ and $y$ terms, change $2x$ into $x + x_1$. So $-4x$ becomes $-2(x + x_1)$: the number in front is halved. Do the same with $y$.`,
      r`What is the tangent to $x^2 + y^2 - 4x + 2y - 20 = 0$ at $(5, 3)$?`,
      r`$3x + 4y = 27$`,
      [[r`$x + 5y = 34$`, r`Halve $-4$ and $2$ before you use them.`], [r`$5x + 3y = 20$`, r`The $x$ and $y$ terms must also change.`]],
      r`$5x + 3y - 2(x + 5) + (y + 3) - 20 = 0$.`
    ),
    step(
      r`For $x^2 + y^2 = a^2$ at the point $(a\cos\theta, a\sin\theta)$ the tangent is $x\cos\theta + y\sin\theta = a$. The line at right angles to it at that point is the normal. It always goes through the centre.`,
      r`What is the tangent to $x^2 + y^2 = 16$ at $\theta = 60^\circ$?`,
      r`$x + \sqrt{3}y = 8$`,
      [[r`$\sqrt{3}x + y = 8$`, r`Cos goes with $x$. $\cos 60^\circ$ is a half.`], [r`$x + \sqrt{3}y = 4$`, r`Multiply both sides by 2 to clear the halves.`]],
      r`Put $a = 4$, $\cos 60^\circ = \frac{1}{2}$ and $\sin 60^\circ = \frac{\sqrt{3}}{2}$ into the tangent.`
    )
  ),

  "cetcir-tangent-with-a-given-slope": teaching(
    r`A line touches when its distance from the centre equals $r$. For centre $(0, 0)$: $y = mx \pm r\sqrt{1 + m^2}$.`,
    step(
      r`Lines of one slope can touch a circle on two sides. For $x^2 + y^2 = a^2$ they are $y = mx \pm a\sqrt{1 + m^2}$.`,
      r`What are the tangents of slope 1 to $x^2 + y^2 = 8$?`,
      r`$y = x \pm 4$`,
      [[r`$y = x \pm 2\sqrt{2}$`, r`You left out $\sqrt{1 + m^2}$.`], [r`$y = x \pm 16$`, r`That is $c^2$. Take its square root.`]],
      r`Here $a^2 = 8$ and $m = 1$. Find $a$ and $\sqrt{1 + m^2}$ first.`,
      draw("Two tangents with the same slope", { O: [0, 0], P: [-1.2, 1.6], Q: [1.2, -1.6] }, [{ kind: "circle", center: "O", r: 2 }, { kind: "line", through: ["P", [0, 2.5]], tone: "brand" }, { kind: "line", through: ["Q", [0, -2.5]], tone: "brand" }, side("O", "P", undefined, false), side("O", "Q", undefined, false)], { O: "O" })
    ),
    step(
      r`Parallel to a line means the same slope. So keep $ax + by$, call the constant $c$, and make the distance from the centre equal $r$. From $(0, 0)$ to $ax + by = c$ that distance is $\dfrac{|c|}{\sqrt{a^2 + b^2}}$.`,
      r`Tangents to $x^2 + y^2 = 4$ parallel to $3x + 4y = 1$ are $3x + 4y = c$. What is $c$?`,
      r`$\pm 10$`,
      [[r`$\pm 2$`, r`Divide $|c|$ by 5 first, then set that equal to 2.`], [r`$\pm 14$`, r`The bottom is $\sqrt{9 + 16}$, not $3 + 4$.`]],
      r`$\dfrac{|c|}{\sqrt{9 + 16}} = 2$.`
    ),
    step(
      r`Perpendicular to a line means slope $-\frac{1}{m}$. Change the slope first, then use the formula.`,
      r`Which tangents to $x^2 + y^2 = 5$ are perpendicular to $y = 2x + 1$?`,
      r`$y = -\frac{x}{2} \pm \frac{5}{2}$`,
      [[r`$y = 2x \pm 5$`, r`These are parallel to the line, not perpendicular.`], [r`$y = -2x \pm 5$`, r`Turn the 2 over as well as changing its sign.`]],
      r`$m = -\frac{1}{2}$, so $\sqrt{1 + m^2} = \frac{\sqrt{5}}{2}$.`
    ),
    step(
      r`For a circle with centre away from $(0, 0)$, use the distance from its own centre. Put the centre into $ax + by - c$, drop any minus sign, and divide by $\sqrt{a^2 + b^2}$.`,
      r`$x + y = k$ touches $(x - 2)^2 + (y - 1)^2 = 2$. What is $k$?`,
      r`$1$ or $5$`,
      [[r`$2$ or $-2$`, r`You measured from $(0, 0)$. The centre is $(2, 1)$.`], [r`Only $5$`, r`There is a tangent on each side of the circle.`]],
      r`$\dfrac{|3 - k|}{\sqrt{2}} = \sqrt{2}$.`
    )
  ),

  "cetcir-tangents-from-an-external-point": teaching(
    r`Tangent length $\sqrt{S_1}$, kite area $r\sqrt{S_1}$, and $\sin\frac{\theta}{2} = \frac{r}{CP}$.`,
    step(
      r`From a point outside, put it into the left side of the circle, with $x^2$ having the number 1. That value is $S_1$. The tangent length is $\sqrt{S_1}$.`,
      r`What is the length of the tangent from $(4, 5)$ to $x^2 + y^2 - 2x - 4y - 4 = 0$?`,
      r`$3$`,
      [[r`$9$`, r`That is $S_1$. Take the square root.`], [r`$\sqrt{37}$`, r`Put the point into the $x$ and $y$ terms too.`]],
      r`$16 + 25 - 8 - 20 - 4$.`
    ),
    step(
      r`Two tangents and two radii make a kite. It is two equal right triangles, each with short sides $r$ and $L$, where $L$ is the tangent length.`,
      r`$r = 3$ and the tangent length is 4. What is the area of the kite?`,
      r`$12$`,
      [[r`$6$`, r`That is one triangle. The kite has two.`], [r`$24$`, r`Each triangle is half of $3 \times 4$, so do not double twice.`]],
      r`Find one triangle, then double it.`,
      draw("Two tangents and two radii", { O: [0, 0], P: [5, 0], A: [1.8, 2.4], B: [1.8, -2.4] }, [{ kind: "circle", center: "O", r: 3 }, side("O", "A", "r", false), side("O", "B", undefined, false), side("P", "A", "L", false), side("P", "B", undefined, false), side("O", "P"), angle("A", "O", "P")], { O: "O", P: "P", A: "A", B: "B" })
    ),
    step(
      r`Let $\theta$ be the angle between the tangents, and $C$ the centre. The line $CP$ cuts $\theta$ in half. In the right triangle, $\sin\frac{\theta}{2} = \dfrac{r}{CP}$.`,
      r`$r = 4$ and $CP = 8$. What is the angle between the tangents?`,
      r`$60^\circ$`,
      [[r`$30^\circ$`, r`That is half the angle. Double it.`], [r`$120^\circ$`, r`That is the angle at the centre. We want the angle at $P$.`]],
      r`$\sin\frac{\theta}{2} = \frac{4}{8}$.`
    ),
    step(
      r`If the tangents are at right angles, then $CP = r\sqrt{2}$. All such points make the director circle: same centre, $r^2$ doubled.`,
      r`Tangents to $x^2 + y^2 = 9$ meet at right angles. On which circle is the meeting point?`,
      r`$x^2 + y^2 = 18$`,
      [[r`$x^2 + y^2 = 36$`, r`That has radius $2r$, which is for $60^\circ$ between the tangents.`], [r`$x^2 + y^2 = 81$`, r`Double $r^2$, do not square it.`]],
      r`Here $r^2 = 9$.`
    )
  ),

  "cetcir-tangent-length-loci-and-the-diameter-tangent-result": teaching(
    r`Ratio $m : n$ of tangent lengths: $n^2S_1 = m^2S_2$. Crossed diameter tangents: $PQ \cdot RS = 4r^2$.`,
    step(
      r`A tangent length squared is the circle's left side, $S$. If the tangents from a point to two circles are equal, then $S_1 = S_2$. The squares cancel and a line is left.`,
      r`Where are the tangents to $x^2 + y^2 - 1 = 0$ and $x^2 + y^2 - 6x + 5 = 0$ equal?`,
      r`On $x = 1$`,
      [[r`On $x = -1$`, r`$-1 = -6x + 5$ gives a plus value of $x$.`], [r`On $x = \frac{2}{3}$`, r`Check each sign when you move the numbers across.`]],
      r`Set the two left sides equal.`
    ),
    step(
      r`If the lengths are in the ratio $m : n$, square it: $\dfrac{S_1}{S_2} = \dfrac{m^2}{n^2}$. So $n^2S_1 = m^2S_2$.`,
      r`The tangent lengths to two circles are as $2 : 3$. Which is right?`,
      r`$9S_1 = 4S_2$`,
      [[r`$4S_1 = 9S_2$`, r`This makes the first tangent longer. It should be shorter.`], [r`$3S_1 = 2S_2$`, r`Square the ratio, because $S$ is a length squared.`]],
      r`$\dfrac{S_1}{S_2} = \dfrac{4}{9}$. Cross multiply.`
    ),
    step(
      r`Now open the brackets and bring all to one side. For a ratio other than $1 : 1$ the squares stay, so the path is a circle.`,
      r`From $4(x^2 + y^2 + 2x) = x^2 + y^2 - 4x$, all moved to the left, what is the $x$ term?`,
      r`$12x$`,
      [[r`$4x$`, r`$-4x$ becomes plus $4x$ when it crosses.`], [r`$6x$`, r`Multiply the 4 into $2x$ first.`]],
      r`First $4 \times 2x = 8x$. Then bring $-4x$ across.`
    ),
    step(
      r`$PR$ is a diameter. $PQ$ and $RS$ are tangents at its ends. If $PS$ and $RQ$ cross on the circle, then $PQ \cdot RS = (2r)^2$.`,
      r`Here $PQ = 4$ and $RS = 9$. What is the radius?`,
      r`$3$`,
      [[r`$6$`, r`6 is the diameter $2r$. Halve it.`], [r`$\frac{13}{4}$`, r`Multiply the two lengths. Do not add them.`]],
      r`$(2r)^2 = 36$.`
    )
  ),
};
