import { step, teaching } from "../core";
import { angle, draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Straight Line: Distance and Foot of the Perpendicular. */
export const TEACH: TeachSet = {
  "cetsl-distance-from-a-point-to-a-line": teaching(
    r`Distance $= \dfrac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}$. "At distance $d$" gives two answers.`,
    step(
      r`The distance from a point to a line means the shortest one, straight across. From the origin to $ax + by + c = 0$ it is $\dfrac{|c|}{\sqrt{a^2 + b^2}}$. The bars in $|c|$ mean: drop any minus sign.`,
      r`How far is the origin from $3x - 4y + 10 = 0$?`,
      r`2`,
      [[r`10`, r`Divide by $\sqrt{a^2 + b^2}$.`], [r`$\frac{2}{5}$`, r`Take the root of $9 + 16$.`]],
      r`$\sqrt{9 + 16} = 5$.`,
      draw("The shortest way to a line", { O: [0, 0], A: [5, 0], B: [0, 3.75], F: [1.8, 2.4] }, [side("A", "B"), side("O", "F", undefined, false), angle("F", "O", "A")], { O: "O", A: "", B: "", F: "" })
    ),
    step(
      r`From any other point, first put the point into the left side of the line. Then drop the sign and divide by the same root.`,
      r`How far is $(1, 2)$ from $4x + 3y + 5 = 0$?`,
      r`3`,
      [[r`1`, r`That is the distance from the origin. Put $(1, 2)$ in.`], [r`15`, r`Divide by 5.`]],
      r`$4(1) + 3(2) + 5 = 15$.`
    ),
    step(
      r`Backwards: if the distance is given, the bars give two cases, plus and minus. There is one point on each side of the line.`,
      r`$(k, 0)$ is 3 units from $3x + 4y - 6 = 0$. What can $k$ be?`,
      r`7 or $-3$`,
      [[r`7 only`, r`$3k - 6$ can also be $-15$.`], [r`3 or 1`, r`First multiply the 3 by $\sqrt{9 + 16}$.`]],
      r`$|3k - 6| = 15$.`
    ),
    step(
      r`If the point lies on another line, write it with one letter using that line. Then use the same formula.`,
      r`A point on $y = x$ is $(t, t)$. How far is it from $3x + 4y = 0$?`,
      r`$\frac{7|t|}{5}$`,
      [[r`$\frac{|t|}{5}$`, r`$3t + 4t$ is a sum.`], [r`$7|t|$`, r`Divide by $\sqrt{9 + 16}$.`]],
      r`Put $(t, t)$ into $3x + 4y$.`
    )
  ),

  "cetsl-distance-between-parallel-lines": teaching(
    r`Make $a$ and $b$ the same, then gap $= \dfrac{|c_1 - c_2|}{\sqrt{a^2 + b^2}}$.`,
    step(
      r`Parallel lines stay the same gap apart. With the same $a$ and $b$ in both, the gap is $\dfrac{|c_1 - c_2|}{\sqrt{a^2 + b^2}}$.`,
      r`How far apart are $3x + 4y = 5$ and $3x + 4y = 15$?`,
      r`2`,
      [[r`10`, r`Divide by $\sqrt{9 + 16}$.`], [r`4`, r`Subtract the two numbers, do not add them.`]],
      r`$\dfrac{15 - 5}{5}$.`,
      { title: "Two parallel lines", axes: { ticks: false }, x: [-1, 6], y: [-1, 6], items: [{ kind: "line", through: [[0, 2], [2, 0]] }, { kind: "line", through: [[0, 5], [5, 0]] }, { kind: "segment", from: [1, 1], to: [2.5, 2.5], dash: true, label: "gap" }] }
    ),
    step(
      r`If the numbers with $x$ and $y$ differ, make them match first. Multiply or divide one whole line.`,
      r`How far apart are $4x + 3y = 20$ and $8x + 6y = 30$?`,
      r`1`,
      [[r`2`, r`You subtracted before matching. Halve the second line first.`], [r`5`, r`5 is the difference after matching. Divide by the root.`]],
      r`The second line is $4x + 3y = 15$.`
    ),
    step(
      r`Two opposite sides of a square are parallel. So the gap between those lines is the side, and the area is the gap squared.`,
      r`Two sides of a square are on $5x + 12y = 1$ and $5x + 12y = 27$. What is its area?`,
      r`4`,
      [[r`2`, r`That is the side. Square it.`], [r`$\frac{784}{169}$`, r`You added 1 and 27. Subtract them.`]],
      r`The side is $\dfrac{26}{13}$.`
    )
  ),

  "cetsl-foot-of-the-perpendicular": teaching(
    r`Foot: where the line meets the perpendicular through the point. Image: $2 \times$ foot minus point.`,
    step(
      r`The foot is the point where a perpendicular from $P$ lands on the line. So first write that perpendicular: turn the slope over, change its sign, and go through $P$.`,
      r`Which line is perpendicular to $x + y = 5$ and passes through $(1, 2)$?`,
      r`$x - y = -1$`,
      [[r`$x + y = 3$`, r`That is parallel to the line.`], [r`$x - y = 1$`, r`Put $(1, 2)$ into it: you get $-1$.`]],
      r`The new slope is 1.`,
      draw("The foot of the perpendicular", { A: [0, 0], B: [8, 0], P: [3, 4], F: [3, 0] }, [side("A", "B"), side("P", "F", undefined, false), angle("F", "B", "P")], { A: "", B: "", P: "P", F: "foot" })
    ),
    step(
      r`Now solve the two lines together. The meeting point is the foot.`,
      r`What is the foot of the perpendicular from $(1, 2)$ to $x + y = 5$?`,
      r`$(2, 3)$`,
      [[r`$(3, 2)$`, r`It is on the line, but not on the perpendicular.`], [r`$(3, 4)$`, r`That is on the perpendicular, but not on $x + y = 5$.`]],
      r`Solve $x + y = 5$ with $x - y = -1$.`
    ),
    step(
      r`Call the foot $(h, k)$, the point $(x_1, y_1)$ and the line $ax + by + c = 0$. One formula gives the foot: $\dfrac{h - x_1}{a} = \dfrac{k - y_1}{b} = -\dfrac{ax_1 + by_1 + c}{a^2 + b^2}$. Keep the minus sign.`,
      r`What is the foot from $(0, 0)$ to $3x + 4y - 25 = 0$?`,
      r`$(3, 4)$`,
      [[r`$(-3, -4)$`, r`You lost the minus in front. Check it is on the line.`], [r`$(4, 3)$`, r`$h$ goes with 3 and $k$ with 4.`]],
      r`The common value is $-\dfrac{-25}{25} = 1$.`
    ),
    step(
      r`The image of $P$ in the line is as far on the other side. The foot is the midpoint, so image $= 2 \times$ foot $-$ $P$.`,
      r`$P$ is $(1, 2)$ and the foot is $(2, 3)$. What is the image?`,
      r`$(3, 4)$`,
      [[r`$(0, 1)$`, r`That goes back from $P$, away from the line.`], [r`$(\frac{3}{2}, \frac{5}{2})$`, r`That is halfway to the foot. Go past it.`]],
      r`Double the foot, then take away $P$.`
    )
  ),

  "cetsl-distance-measured-along-a-direction": teaching(
    r`Draw through the point, parallel to the direction. Find where it meets, then measure.`,
    step(
      r`"Distance measured parallel to a line" means: walk from $P$ in that direction until you hit the target. First write your path: same slope, through $P$.`,
      r`Which path goes from $(1, 1)$ parallel to $y = 2x$?`,
      r`$y = 2x - 1$`,
      [[r`$y = 2x$`, r`That does not pass through $(1, 1)$.`], [r`$x + 2y = 3$`, r`That is perpendicular to $y = 2x$. Keep the same slope.`]],
      r`$y - 1 = 2(x - 1)$.`,
      { title: "Two ways to the same line", axes: true, x: [-1, 9], y: [-1, 7], points: { P: [1, 1] }, items: [{ kind: "line", through: [[2, 6], [6, 2]], label: "x + y = 8" }, { kind: "segment", from: "P", to: [4, 4], dash: true, label: "shortest" }, { kind: "segment", from: "P", to: [7, 1], tone: "amber", label: "sideways" }] }
    ),
    step(
      r`Next solve the path with the target line. That gives the point where you arrive.`,
      r`Where does $y = 2x - 1$ meet $x + y = 8$?`,
      r`$(3, 5)$`,
      [[r`$(5, 3)$`, r`$x$ and $y$ are swapped. Check $y = 2x - 1$.`], [r`$(4, 4)$`, r`That is the foot of the perpendicular, not on your path.`]],
      r`Put $y = 2x - 1$ into $x + y = 8$.`
    ),
    step(
      r`Last, take the ordinary distance between the start and the meeting point.`,
      r`How far is it from $(1, 1)$ to $(3, 5)$?`,
      r`$2\sqrt{5}$`,
      [[r`$3\sqrt{2}$`, r`That is the straight-across distance to $x + y = 8$.`], [r`6`, r`You added the steps 2 and 4. Use squares and a root.`]],
      r`$\sqrt{2^2 + 4^2}$.`
    ),
    step(
      r`When the direction is along an axis, it is quicker. One coordinate stays the same, so put it into the line and read the other.`,
      r`How far is $(1, 2)$ from $x + y = 9$, measured parallel to the $y$ axis?`,
      r`6`,
      [[r`$3\sqrt{2}$`, r`That is the perpendicular distance.`], [r`8`, r`That is the $y$ value you reach. Take away 2.`]],
      r`Keep $x = 1$ and find $y$ on the line.`
    )
  ),
};
