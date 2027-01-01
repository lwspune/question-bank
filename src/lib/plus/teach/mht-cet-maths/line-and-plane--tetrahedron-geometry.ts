import { step, teaching } from "../core";
import { draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Line and Plane: Tetrahedron Geometry. */
export const TEACH: TeachSet = {
  "cetlp-tetrahedron-centroid": teaching(
    r`Centroid is the average of the corners: divide by 3 for a triangle, by 4 for a tetrahedron.`,
    step(
      r`The centroid of a triangle is the average of its three corners. Add the $x$ numbers and divide by 3. Do the same for $y$ and $z$.`,
      r`What is the centroid of $(1,0,2)$, $(4,3,1)$ and $(4,3,6)$?`,
      r`$(3,2,3)$`,
      [[r`$(9,6,9)$`, r`That is only the sum. Divide by the number of corners.`], [r`$(\frac{9}{4}, \frac{3}{2}, \frac{9}{4})$`, r`You divided by 4. A triangle has 3 corners.`]],
      r`Add each column, then divide by 3.`,
      draw("The centroid of a triangle", { A: [0, 0], B: [6, 0], C: [3, 5], G: [3, 1.667], M: [3, 0], N: [4.5, 2.5], L: [1.5, 2.5] }, [side("A", "B", undefined, false), side("B", "C", undefined, false), side("A", "C", undefined, false), side("C", "M"), side("A", "N"), side("B", "L")], { G: "G" })
    ),
    step(
      r`A tetrahedron is a solid with four corners. Its centroid is the average of all four, so divide by 4.`,
      r`What is the centroid of $(0,0,0)$, $(4,0,2)$, $(0,8,2)$ and $(4,4,4)$?`,
      r`$(2,3,2)$`,
      [[r`$(\frac{8}{3}, 4, \frac{8}{3})$`, r`You divided by 3. There are 4 corners, and $(0,0,0)$ counts too.`], [r`$(8,12,8)$`, r`That is the sum. Divide by 4.`]],
      r`Add each column, then divide by 4.`
    ),
    step(
      r`When the centroid is given and a corner is missing, first multiply back: sum of corners equals 3 or 4 times G. Then take away the corners you know.`,
      r`A triangle has corners $(1,2,0)$, $(3,0,4)$ and C. Its centroid is $(2,1,1)$. What is C?`,
      r`$(2,1,-1)$`,
      [[r`$(4,2,0)$`, r`You used 4 times G. A triangle needs 3 times G.`], [r`$(6,3,3)$`, r`That is the sum of all three corners. Take away the two you know.`]],
      r`Sum of corners is $(6,3,3)$. Take away $(4,2,4)$.`
    ),
    step(
      r`Some questions hide one letter in each of three corners. Solve one column at a time. Often they then ask for the distance of $(a,b,c)$ from the origin.`,
      r`Four corners have $x$ numbers $0, a, 1, 2$. The centroid has $x = 2$. What is $a$?`,
      r`5`,
      [[r`3`, r`There are four corners, so the sum is 8, not 6.`], [r`$-1$`, r`2 is the average. The sum is 4 times 2.`]],
      r`$0 + a + 1 + 2 = 8$.`
    )
  ),

  "cetlp-tetrahedron-volume-triple-product": teaching(
    r`Volume is $\frac{1}{6}$ of the size of the determinant of three edges from one corner.`,
    step(
      r`Take one corner A. The three edges from it are $@{AB}$, $@{AC}$, $@{AD}$. Each is end take away A.`,
      r`$A(1,2,3)$ and $D(1,0,7)$. What is $@{AD}$?`,
      r`$(0,-2,4)$`,
      [[r`$(0,2,-4)$`, r`That is DA. Take A from D.`], [r`$(2,2,10)$`, r`You added the points.`]],
      r`Take each number of A from the same number of D.`
    ),
    step(
      r`The determinant of the three edges gives the volume of a slanted box on them. The tetrahedron is one sixth of that box.`,
      r`The edges from one corner are $(3,0,0)$, $(0,4,0)$, $(0,0,2)$. What is the volume?`,
      r`4`,
      [[r`24`, r`24 is the whole box. Take one sixth.`], [r`8`, r`You took one third. It is one sixth.`]],
      r`The determinant is $3 \times 4 \times 2$. Divide by 6.`
    ),
    step(
      r`A volume is never minus, so drop the sign of the determinant.`,
      r`The determinant of the three edges is $-30$. What is the volume?`,
      r`5`,
      [[r`$-5$`, r`A volume cannot be minus.`], [r`30`, r`Take one sixth of it.`]],
      r`Drop the sign, then divide by 6.`
    ),
    step(
      r`If the volume is given and a number is unknown, multiply the volume by 6 first. The determinant is plus or minus that.`,
      r`The determinant is $2p + 4$, the volume is 3 and $p > 0$. What is $p$?`,
      r`7`,
      [[r`$-\frac{1}{2}$`, r`You put the determinant equal to the volume. First multiply the volume by 6.`], [r`$-11$`, r`It fits the volume, but the question says $p > 0$.`]],
      r`$2p + 4$ is $18$ or $-18$.`
    )
  ),

  "cetlp-tetrahedron-from-plane-intercepts": teaching(
    r`A plane cutting the axes at $a, b, c$ makes volume $\frac{1}{6}|abc|$ with the origin.`,
    step(
      r`A plane cuts the $x$ axis where $y$ and $z$ are 0. Do the same for each axis to get A, B and C.`,
      r`Where does $3x + 2y + 4z = 12$ cut the three axes?`,
      r`At 4, 6 and 3`,
      [[r`At 3, 2 and 4`, r`Those are the numbers in front. Divide 12 by each.`], [r`At 12, 12 and 12`, r`Divide 12 by the number in front.`]],
      r`With $y = z = 0$ you have $3x = 12$. Do the same for the others.`
    ),
    step(
      r`O and the three cut points make a tetrahedron. Its edges lie on the axes, so the volume is $\frac{1}{6}$ of the three cut lengths multiplied.`,
      r`A plane cuts the axes at 2, 3 and 5. What is the volume of OABC?`,
      r`5`,
      [[r`30`, r`That is the whole box. Take one sixth.`], [r`10`, r`You took one third. It is one sixth.`]],
      r`$2 \times 3 \times 5$, then divide by 6.`
    ),
    step(
      r`Sometimes the plane is parallel to two lines. Then its normal is the cross product of their directions. A point on the plane gives the constant.`,
      r`A normal is $(1,1,1)$ and the plane passes through $(1,2,3)$. What is its equation?`,
      r`$x+y+z=6$`,
      [[r`$x+y+z=0$`, r`That plane goes through the origin, not through $(1,2,3)$.`], [r`$x+2y+3z=6$`, r`The numbers in front come from the normal, not from the point.`]],
      r`Write $x + y + z = k$ and put the point in.`
    ),
    step(
      r`You may be asked for the area of triangle ABC. With cut lengths $a, b, c$ it is $\frac{1}{2}\sqrt{(ab)^2+(bc)^2+(ca)^2}$.`,
      r`A plane cuts the axes at 1, 2 and 2. What is the area of triangle ABC?`,
      r`$\sqrt{6}$`,
      [[r`$2\sqrt{6}$`, r`The half was left out.`], [r`$\frac{2}{3}$`, r`That is the volume of OABC, not the area of ABC.`]],
      r`The squares are $4$, $16$ and $4$. Halve the root of their sum.`
    )
  ),
};
