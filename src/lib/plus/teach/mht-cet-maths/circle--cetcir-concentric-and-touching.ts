import { step, teaching } from "../core";
import { draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Circle: Concentric and Touching Circles. */
export const TEACH: TeachSet = {
  "cetcir-concentric-circles": teaching(
    r`Same centre: keep the $x$ and $y$ terms and change only the constant.`,
    step(
      r`Concentric circles share one centre but differ in size. Make the number in front of $x^2$ and $y^2$ equal to 1. Then the $x$ and $y$ terms fix the centre, and the constant only changes the size.`,
      r`Which circle is concentric with $x^2 + y^2 - 6x + 2y + 1 = 0$?`,
      r`$2x^2 + 2y^2 - 12x + 4y - 5 = 0$`,
      [[r`$x^2 + y^2 + 6x - 2y + 1 = 0$`, r`The signs of the $x$ and $y$ terms changed. That moves the centre.`], [r`$2x^2 + 2y^2 - 6x + 2y + 1 = 0$`, r`Divide it by 2. Its $x$ and $y$ terms come out half as big.`]],
      r`If an equation starts with $2x^2$, divide all of it by 2 before you compare.`,
      draw("Two circles with one centre", { C: [0, 0] }, [{ kind: "circle", center: "C", r: 2 }, { kind: "circle", center: "C", r: 3.5, tone: "brand" }], { C: "C" })
    ),
    step(
      r`To make it pass through a point, write the constant as $\lambda$. Put the point in and solve. If $x^2$ has a number in front, divide by it first.`,
      r`$x^2 + y^2 - 4x - 6y + \lambda = 0$ passes through $(1, 1)$. What is $\lambda$?`,
      r`$8$`,
      [[r`$-8$`, r`$1 + 1 - 4 - 6 = -8$. $\lambda$ must bring it back to 0.`], [r`$10$`, r`That cancels only $-4 - 6$. Count the two squares too.`]],
      r`$1 + 1 - 4 - 6 + \lambda = 0$.`
    ),
    step(
      r`"Double the area" is about area, not radius. Area goes with $r^2$, so the new $R^2 = 2r^2$.`,
      r`A circle has radius 5. A circle with double the area has radius?`,
      r`$5\sqrt{2}$`,
      [[r`$10$`, r`Double the radius gives four times the area.`], [r`$50$`, r`That is $R^2$. Take the square root.`]],
      r`$R^2 = 2 \times 25$.`
    ),
    step(
      r`Then write the new circle as $(x - h)^2 + (y - k)^2 = R^2$ and open it. The centre does not change.`,
      r`Which circle is concentric with $x^2 + y^2 - 2x - 4y - 4 = 0$ and has double its area?`,
      r`$x^2 + y^2 - 2x - 4y - 13 = 0$`,
      [[r`$x^2 + y^2 - 2x - 4y - 31 = 0$`, r`You doubled the radius. Double $r^2$.`], [r`$x^2 + y^2 - 2x - 4y - 8 = 0$`, r`Only the constant was doubled. Find $r^2$ first.`]],
      r`Centre $(1, 2)$, and $r^2 = 1 + 4 + 4$.`
    )
  ),

  "cetcir-touching-a-line-or-an-axis": teaching(
    r`Touching a line: distance from the centre equals the radius. The contact point is the foot of the perpendicular.`,
    step(
      r`A line that just touches a circle is exactly one radius from the centre. So for centre $(h, k)$ and line $ax + by + c = 0$: $r = \dfrac{|ah + bk + c|}{\sqrt{a^2 + b^2}}$.`,
      r`A circle with centre $(1, 2)$ touches $3x + 4y - 1 = 0$. What is its radius?`,
      r`$2$`,
      [[r`$10$`, r`Divide by $\sqrt{3^2 + 4^2}$.`], [r`$\frac{12}{5}$`, r`The constant is minus 1. Keep its sign.`]],
      r`$\dfrac{|3 + 8 - 1|}{5}$.`,
      draw("The line is one radius from the centre", { C: [0, 3], F: [0, 0] }, [{ kind: "circle", center: "C", r: 3 }, { kind: "line", through: [[-1, 0], [1, 0]], label: "line", tone: "brand" }, side("C", "F", "r", false)], { C: "(h, k)" })
    ),
    step(
      r`For an axis it is even easier. Touching the x axis, the radius is $|k|$. Touching the y axis, it is $|h|$. Touching both, $|h| = |k| = r$.`,
      r`A circle with centre $(-5, 3)$ touches the y axis. What is its radius?`,
      r`$5$`,
      [[r`$3$`, r`3 is the distance from the x axis.`], [r`$-5$`, r`A radius is never minus.`]],
      r`How far left of the y axis is the centre?`
    ),
    step(
      r`The radius meets the line at a right angle there. So draw the line through the centre at right angles (swap the $x$ and $y$ numbers, change one sign) and solve both.`,
      r`A circle with centre $(0, 0)$ touches $x + y = 2$. Where does it touch?`,
      r`$(1, 1)$`,
      [[r`$(2, 0)$`, r`It is on the line, but the line from the centre is not at right angles there.`], [r`$(0, 2)$`, r`This is where the line cuts the y axis, not the nearest point.`]],
      r`From the centre go along $y = x$ until you meet the line.`
    ),
    step(
      r`A circle touching two parallel lines $ax + by + c_1 = 0$ and $ax + by + c_2 = 0$ has diameter equal to the gap, $\dfrac{|c_1 - c_2|}{\sqrt{a^2 + b^2}}$. Its centre is on the middle line.`,
      r`A circle touches $3x - 4y + 2 = 0$ and $3x - 4y - 18 = 0$. What is its radius?`,
      r`$2$`,
      [[r`$4$`, r`That is the whole gap. Halve it.`], [r`$\frac{8}{5}$`, r`The constants are 2 and minus 18. The gap uses $2 - (-18)$.`]],
      r`The gap is $\dfrac{20}{5}$.`
    )
  ),
};
