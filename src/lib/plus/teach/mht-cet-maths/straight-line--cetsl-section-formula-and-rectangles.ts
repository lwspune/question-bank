import { step, teaching } from "../core";
import { angle, draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Straight Line: Section Formula, Midpoints and Rectangles. */
export const TEACH: TeachSet = {
  "cetsl-section-formula-internal-and-external": teaching(
    r`In $m : n$, $m$ goes with the second point. For external division, turn the plus into minus.`,
    step(
      r`$P$ cuts $AB$ in $m : n$. A bigger $m$ pushes $P$ towards $B$, so $m$ multiplies $B$: $x = \dfrac{mx_2 + nx_1}{m + n}$. Do the same for $y$.`,
      r`Which point divides $(1, 2)$ to $(6, 12)$ in $2 : 3$?`,
      r`$(3, 6)$`,
      [[r`$(4, 8)$`, r`You gave 2 to the first point. It goes with the second.`], [r`$(15, 30)$`, r`Divide by $m + n = 5$.`]],
      r`$x = \dfrac{2 \times 6 + 3 \times 1}{5}$.`,
      draw("P cuts AB in m : n", { A: [0, 0], B: [10, 5], P: [4, 2] }, [side("A", "P", "m"), side("P", "B", "n")], { A: "A", B: "B", P: "P" })
    ),
    step(
      r`External division puts $P$ outside $AB$, on the line carried further. Use the same formula with minus: $x = \dfrac{mx_2 - nx_1}{m - n}$.`,
      r`Which point divides $(1, 2)$ to $(4, 8)$ externally in $2 : 1$?`,
      r`$(7, 14)$`,
      [[r`$(3, 6)$`, r`That point is between them. External uses minus.`], [r`$(-2, -4)$`, r`The order is turned round. $m$ goes with $(4, 8)$.`]],
      r`$x = \dfrac{2 \times 4 - 1 \times 1}{2 - 1}$.`
    ),
    step(
      r`If a point divides the part of a line between the axes, take the ends as $(a, 0)$ and $(0, b)$. The formula then gives $a$ and $b$.`,
      r`$(4, 1)$ divides the join of $(a, 0)$ and $(0, b)$ in $1 : 2$. What are $a$ and $b$?`,
      r`$a = 6$, $b = 3$`,
      [[r`$a = 12$, $b = \frac{3}{2}$`, r`The weights are swapped. $m = 1$ goes with $(0, b)$.`], [r`$a = 4$, $b = 1$`, r`Those are the point itself. Use the formula.`]],
      r`$x = \dfrac{2a}{3}$ and $y = \dfrac{b}{3}$.`
    ),
    step(
      r`A line through the origin cuts two parallel lines at $A$ and $B$, one on each side. Then $AO : OB$ equals the ratio of the origin's distances to the two lines. The distance from the origin to $ax + by = c$ is $\dfrac{|c|}{\sqrt{a^2 + b^2}}$.`,
      r`$3x + 4y = 10$ and $3x + 4y = -5$ are cut like this. What is $AO : OB$, with $A$ on the first?`,
      r`$2 : 1$`,
      [[r`$1 : 2$`, r`$A$ is on the farther line, so $AO$ is longer.`], [r`$3 : 4$`, r`Those are the numbers with $x$ and $y$. Find the two distances.`]],
      r`Here $\sqrt{3^2 + 4^2} = 5$ for both lines.`
    )
  ),

  "cetsl-midpoints-rectangles-and-circumcentre": teaching(
    r`Diagonals share a midpoint. A right angle means the slopes multiply to $-1$.`,
    step(
      r`In a rectangle the two diagonals cut each other in half. So the midpoint of one diagonal is the centre, and the other diagonal passes through it too.`,
      r`$(0, 2)$ and $(4, 8)$ are opposite corners. The other two lie on $y = 2x + c$. What is $c$?`,
      r`1`,
      [[r`2`, r`$(0, 2)$ is not on that line. Use the centre.`], [r`0`, r`You used the corner $(4, 8)$. It is not on that line. Use the centre.`]],
      r`The centre is $(2, 5)$. Put it into the line.`,
      draw("The diagonals share a midpoint", { A: [0, 0], B: [6, 0], C: [6, 4], D: [0, 4], M: [3, 2] }, [side("A", "B", undefined, false), side("B", "C", undefined, false), side("C", "D", undefined, false), side("D", "A", undefined, false), side("A", "C"), side("B", "D")], { A: "A", B: "B", C: "C", D: "D" })
    ),
    step(
      r`Each corner of a rectangle is a right angle. So from a corner, the slopes to the two ends of the other diagonal multiply to $-1$, if neither side is upright.`,
      r`A right angle sits at $(3, k)$, with arms to $(0, 0)$ and $(6, 0)$. If $k > 0$, what is $k$?`,
      r`3`,
      [[r`9`, r`That is $k^2$. Take the root.`], [r`6`, r`The slopes are $\frac{k}{3}$ and $-\frac{k}{3}$.`]],
      r`$\frac{k}{3} \times \left(-\frac{k}{3}\right) = -1$.`
    ),
    step(
      r`In a rhombus or a square, the diagonals also cross at $90^\circ$. So the other diagonal goes through the midpoint, with the perpendicular slope: turn the fraction upside down and change its sign.`,
      r`$A(1, 1)$ and $C(5, 3)$ are opposite corners of a rhombus. What is diagonal $BD$?`,
      r`$2x + y = 8$`,
      [[r`$x - 2y = -1$`, r`That is $AC$ itself.`], [r`$2x + y = 3$`, r`That goes through $A$. $BD$ goes through the midpoint.`]],
      r`The midpoint is $(3, 2)$, and the new slope is $-2$.`
    ),
    step(
      r`The circumcentre is equally far from all three corners. In a right triangle it is the midpoint of the longest side. Otherwise, put the squared distances equal.`,
      r`A triangle has corners $(0, 0)$, $(6, 0)$ and $(0, 8)$. Where is its circumcentre?`,
      r`$(3, 4)$`,
      [[r`$(0, 0)$`, r`That is where the right angle is. It is not equally far from all.`], [r`$(2, \frac{8}{3})$`, r`That is the average of the corners, called the centroid. It is not equally far from them.`]],
      r`It has a right angle at the origin.`
    )
  ),
};
