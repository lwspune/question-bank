import { step, teaching } from "../core";
import { angle, arrow, draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Line and Plane: Angles between lines and planes, direction conditions. */
export const TEACH: TeachSet = {
  "cetlp-dr-dc-foundations": teaching(
    r`Line: direction from the bottom numbers, when each top is like $x - 2$. Plane: normal from the front numbers. Divide by length for cosines.`,
    step(
      r`A line's direction is any arrow along it. Its three parts are called direction ratios. In a line written as fractions, with tops like $x - 5$, they are the bottom numbers.`,
      r`What are direction ratios of $\frac{x-1}{2} = \frac{y+3}{-1} = \frac{z}{2}$?`,
      r`$2, -1, 2$`,
      [[r`$1, -3, 0$`, r`That is a point on the line, not its direction.`], [r`$-1, 3, 0$`, r`You copied the numbers from the tops. Look below the fraction bar.`]],
      r`Read only the numbers under the line in each fraction.`
    ),
    step(
      r`Direction cosines are the cos of the angles with the x, y and z axes. Get them by dividing each ratio by the arrow's length: square the ratios, add, take the root. The cosines' squares add to 1.`,
      r`What are the direction cosines for ratios $2, -1, 2$?`,
      r`$\frac{2}{3}, -\frac{1}{3}, \frac{2}{3}$`,
      [[r`$\frac{2}{9}, -\frac{1}{9}, \frac{2}{9}$`, r`9 is the sum of squares. Take its root to get the length.`], [r`$\frac{2}{3}, \frac{1}{3}, \frac{2}{3}$`, r`The middle ratio is minus, so its cosine is minus too.`]],
      r`The length is $\sqrt{4 + 1 + 4}$.`
    ),
    step(
      r`A line may have $z = 5$ all along. Then z never changes, so its z ratio is 0. Keep that 0 in your working.`,
      r`A line has $x = 2$ all along, and $\frac{y-1}{3} = \frac{z+4}{4}$. What are its direction ratios?`,
      r`$0, 3, 4$`,
      [[r`$2, 3, 4$`, r`2 is the value of x. A ratio tells how much x changes.`], [r`$1, 3, 4$`, r`x does not change at all, so its ratio is not 1.`]],
      r`How much does x change as you move along the line?`
    ),
    step(
      r`A plane has one arrow standing at $90^\circ$ to it, called the normal. For $2x + 5y - z = 7$ it is $(2, 5, -1)$, the numbers in front.`,
      r`What is the normal of the plane $3x - 4y + z = 5$?`,
      r`$(3, -4, 1)$`,
      [[r`$(3, 4, 1)$`, r`The minus sign belongs to the y part.`], [r`$(3, -4, 5)$`, r`5 is on the right side. Read what stands in front of z.`]],
      r`Read the number in front of x, then y, then z, with signs.`
    )
  ),

  "cetlp-angle-between-lines": teaching(
    r`Use only the directions. Take the dot product without its sign, divided by both lengths.`,
    step(
      r`The angle between two lines depends only on their directions. Dot them: multiply matching parts and add. Then divide by both lengths to get $\cos\theta$.`,
      r`What is the angle between directions $(1, 0, 0)$ and $(1, 1, 0)$?`,
      r`$45^\circ$`,
      [[r`$60^\circ$`, r`The second length is $\sqrt{2}$, not 2.`], [r`$90^\circ$`, r`The dot product is 1, not 0.`]],
      r`Dot product 1, lengths 1 and $\sqrt{2}$.`
    ),
    step(
      r`Two lines make a small angle and a big one. Questions want the acute one, below $90^\circ$. So drop the minus sign of the dot product.`,
      r`The dot product is $-3$ and both lengths are $\sqrt{6}$. What is $\cos\theta$ for the acute angle?`,
      r`$\frac{1}{2}$`,
      [[r`$-\frac{1}{2}$`, r`A minus cosine gives the wide angle.`], [r`$\frac{1}{12}$`, r`$\sqrt{6} \times \sqrt{6}$ is 6, not 36.`]],
      r`Take 3 over the product of the two lengths.`
    ),
    step(
      r`Some lines come as $2x = 3y = -z$. Divide all of it by 6, which 2 and 3 both go into, to get $\frac{x}{3} = \frac{y}{2} = \frac{z}{-6}$. Now the bottom numbers are the direction.`,
      r`What is the direction of $6x = 3y = -2z$?`,
      r`$1, 2, -3$`,
      [[r`$6, 3, -2$`, r`These are the numbers in front. The direction is the bottom numbers.`], [r`$1, 2, 3$`, r`The z part has a minus sign. Keep it.`]],
      r`Divide every part by 6.`
    ),
    step(
      r`In a cube of side 1, a diagonal has direction $(1, 1, 1)$ and an edge $(1, 0, 0)$. So $\cos\theta = \frac{1}{\sqrt{3}}$. Answers often use tan: $\tan^{-1} 2$ means the angle whose tan is 2.`,
      r`In a right triangle, the side next to $\theta$ is 1 and the longest side is $\sqrt{3}$. What is $\tan\theta$?`,
      r`$\sqrt{2}$`,
      [[r`$\frac{1}{\sqrt{2}}$`, r`tan is the facing side over the next side, not the other way.`], [r`$\sqrt{3}$`, r`That is the longest side. tan uses the side facing the angle.`]],
      r`First find the side facing $\theta$: $\sqrt{3 - 1}$.`,
      draw("The triangle for the cube angle", { A: [0, 0], B: [1, 0], C: [1, 1.414] }, [side("A", "B", "1", false), side("B", "C", undefined, false), side("A", "C", "√3", false), angle("A", "B", "C", "θ"), angle("B", "C", "A")])
    )
  ),

  "cetlp-angle-between-planes": teaching(
    r`Angle between planes is the angle between their normals. With an unknown, square both sides.`,
    step(
      r`A plane's tilt is set by its normal, the numbers in front of x, y, z. So the angle between two planes is the angle between the normals. Start with their dot product.`,
      r`What is the dot product of the normals of $x + y + z = 2$ and $2x - y + z = 5$?`,
      r`2`,
      [[r`4`, r`The y part of the second normal is minus.`], [r`10`, r`The 2 and 5 on the right are not parts of the normals.`]],
      r`Use $(1, 1, 1)$ and $(2, -1, 1)$.`
    ),
    step(
      r`Then divide by both lengths, as for lines: $\cos\theta = \dfrac{|@p\cdot@q|}{|@p||@q|}$. Here $@p, @q$ are the normals and $|@p|$ means length.`,
      r`Normals are $(1, 0, 1)$ and $(0, 1, 1)$. What is the angle?`,
      r`$60^\circ$`,
      [[r`$45^\circ$`, r`You divided by only one length. Divide by both.`], [r`$90^\circ$`, r`The dot product is 1, not 0.`]],
      r`Dot product 1. Each length is $\sqrt{2}$.`
    ),
    step(
      r`If a number in one normal is unknown and the angle is given, write the formula, then square both sides. Square the right side too.`,
      r`$\dfrac{|k|}{\sqrt{k^2 + 3}} = \dfrac{1}{2}$. What is $k^2$?`,
      r`1`,
      [[r`3`, r`The $\frac{1}{2}$ must be squared as well.`], [r`$\frac{3}{4}$`, r`After cross multiplying, move the $k^2$ from the right across.`]],
      r`Squaring gives $\dfrac{k^2}{k^2 + 3} = \dfrac{1}{4}$.`
    ),
    step(
      r`Often you get $ak^2 + bk + c = 0$ and are asked for the difference of the two values. It is $\dfrac{\sqrt{b^2 - 4ac}}{|a|}$.`,
      r`What is the difference of the roots of $k^2 + 4k - 3 = 0$?`,
      r`$2\sqrt{7}$`,
      [[r`$-4$`, r`That is the sum of the roots.`], [r`2`, r`c is minus 3, so $-4ac$ is plus 12.`]],
      r`Work out $b^2 - 4ac$ with $c = -3$.`
    )
  ),

  "cetlp-angle-line-plane": teaching(
    r`Line with plane uses sin: dot the direction with the normal, divide by both lengths.`,
    step(
      r`We find this angle using the normal, which is at $90^\circ$ to the plane. The angle with the plane is what is left from $90^\circ$.`,
      r`A line makes $70^\circ$ with the normal. What is its angle with the plane?`,
      r`$20^\circ$`,
      [[r`$70^\circ$`, r`That is the angle with the normal.`], [r`$110^\circ$`, r`Take it from $90^\circ$, not from $180^\circ$.`]],
      r`The two angles together make $90^\circ$.`,
      draw("Line, plane and normal", { P: [-1, 0], Q: [5, 0], O: [0, 0], N: [0, 4], L: [3.464, 2] }, [side("P", "Q", "plane", false), arrow("O", "N", "normal"), arrow("O", "L", "line"), angle("O", "Q", "L", "θ")])
    ),
    step(
      r`So the cos with the normal is the sin with the plane: $\sin\theta = \dfrac{|@d\cdot@n|}{|@d||@n|}$. In $@r = @a + \lambda@d$ the direction is $@d$. In $@r\cdot@n = 10$ the normal is $@n$. $3#i + #j - 2#k$ means $(3, 1, -2)$.`,
      r`$@d = (1, -1, 2)$ and $@n = (2, 1, 1)$. What is the angle between line and plane?`,
      r`$30^\circ$`,
      [[r`$60^\circ$`, r`You took the value as cos. Here it is sin.`], [r`$\sin^{-1}\frac{5}{6}$`, r`$-1 \times 1$ is minus 1 in the dot product.`]],
      r`Dot product 3. Each length is $\sqrt{6}$.`
    ),
    step(
      r`Make each part of the line look like $x$ minus a number, over a number. $5 - y$ is $-(y - 5)$, so its ratio is minus. $3z - 9$ is $3(z - 3)$, so divide top and bottom by 3.`,
      r`What is the direction of $x - 1 = 2 - y = \frac{2z - 6}{4}$?`,
      r`$1, -1, 2$`,
      [[r`$1, 1, 2$`, r`$2 - y$ turns the sign of the middle part.`], [r`$1, -1, 4$`, r`Divide $2z - 6$ and 4 by 2 first.`]],
      r`Make each top a single letter minus a number, then look at the bottoms.`
    ),
    step(
      r`Some questions give the angle and hide a number $k$. If the angle is a $\cos^{-1}$, first get $\sin\theta = \sqrt{1 - \cos^2\theta}$. Put it in the formula and square.`,
      r`$\theta = \cos^{-1}\frac{2\sqrt{2}}{3}$, direction $(1, 0, 0)$, normal $(1, 2, k)$. What is $k^2$?`,
      r`4`,
      [[r`9`, r`The length of the normal also has 1 and 4 under its root.`], [r`8`, r`The 2 in the normal also counts in its length.`]],
      r`$\sin\theta = \frac{1}{3}$, so $\dfrac{1}{\sqrt{5 + k^2}} = \dfrac{1}{3}$.`
    )
  ),

  "cetlp-parallel-perp-conditions": teaching(
    r`Perpendicular: dot product 0. Line parallel to a plane: direction dot normal is 0.`,
    step(
      r`No angle number needed here. If two lines are perpendicular, the dot product of their directions is 0.`,
      r`Directions $(m, 2, -1)$ and $(3, -1, 4)$ are perpendicular. What is $m$?`,
      r`2`,
      [[r`$-2$`, r`A number changes sign when it moves to the other side.`], [r`$\frac{2}{3}$`, r`$2 \times (-1)$ is minus 2. Check the middle sign.`]],
      r`$3m - 2 - 4 = 0$.`
    ),
    step(
      r`Parallel lines point the same way. So one direction is a number times the other.`,
      r`$(2, -1, 3)$ is parallel to $(4, k, 6)$. What is $k$?`,
      r`$-2$`,
      [[r`2`, r`The middle part must be multiplied by the same number, minus and all.`], [r`26`, r`That makes them perpendicular.`]],
      r`Every part of the second is 2 times the first.`
    ),
    step(
      r`A line parallel to a plane runs across the normal. So the line's direction dot the normal is 0, not proportional to it.`,
      r`A line with direction $(4, b, 2)$ is parallel to $3x - 2y + 5z = 1$. What is $b$?`,
      r`11`,
      [[r`$-\frac{8}{3}$`, r`You matched numbers in proportion, as for parallel arrows. Here the line is across the normal.`], [r`$-11$`, r`Check the sign when you move the $b$ term to the other side.`]],
      r`$12 - 2b + 10 = 0$.`,
      draw("The line runs across the normal", { P: [-3, 0], Q: [3, 0], O: [0, 0], N: [0, 2.5], A: [-2, 1.5], B: [2.5, 1.5] }, [side("P", "Q", "plane", false), arrow("O", "N", "normal"), arrow("A", "B", "line")])
    ),
    step(
      r`Bring each fraction to the form $x$ minus a number, over a number. $\frac{7y - 14}{2p}$ is $\frac{y - 2}{2p/7}$.`,
      r`What is the y ratio in $\frac{3y - 6}{p}$?`,
      r`$\frac{p}{3}$`,
      [[r`$p$`, r`y still has a 3 in front. Divide top and bottom by 3.`], [r`$3p$`, r`Dividing the top by 3 divides the bottom too.`]],
      r`Write the top as $3(y - 2)$.`
    )
  ),

  "cetlp-line-in-plane": teaching(
    r`A line lies in a plane when its point fits the plane and its direction dot the normal is 0.`,
    step(
      r`For a line to lie in a plane, two things must be true. A point of the line is on the plane, and the line runs across the normal.`,
      r`A line is parallel to a plane, but one of its points is not on it. Does the line lie in the plane?`,
      r`No, it runs beside the plane`,
      [[r`Yes, since it is parallel`, r`A parallel line can float above the plane.`], [r`No, it cuts through once`, r`A parallel line never pierces the plane.`]],
      r`Think of a ruler held level. Must it touch the table?`,
      draw("A line parallel to a plane", { P: [-3, 0], Q: [3, 0], A: [-2.5, 1.5], B: [2.5, 1.5] }, [side("P", "Q", "plane", false), side("A", "B", "line", false)])
    ),
    step(
      r`Read the point of the line with care. It makes each top zero. So $\frac{y + 3}{2}$ means the point has $y = -3$.`,
      r`Which point is on $\frac{x - 4}{1} = \frac{y - 2}{1} = \frac{z + m}{2}$?`,
      r`$(4, 2, -m)$`,
      [[r`$(4, 2, m)$`, r`Put your z into $z + m$. The top must become 0.`], [r`$(1, 1, 2)$`, r`Those are the bottom numbers, the direction.`]],
      r`Make each top equal to zero.`
    ),
    step(
      r`Now put that point in the plane. It gives an equation for the unknown.`,
      r`$(3, 1, -m)$ lies on $x + 2y + z = 8$. What is $m$?`,
      r`$-3$`,
      [[r`3`, r`It is $-m$ that sits in place of z.`], [r`13`, r`You added 8 to 5. Take 5 across as minus.`]],
      r`$3 + 2 - m = 8$.`
    ),
    step(
      r`With two unknowns, use both conditions. The direction one is: direction dot normal is 0.`,
      r`A line of direction $(3, 2, 1)$ lies in $lx + my - z = 4$. Which equation does the direction give?`,
      r`$3l + 2m - 1 = 0$`,
      [[r`$3l + 2m + 1 = 0$`, r`The z part of the normal is $-1$.`], [r`$3l + 2m - 1 = 4$`, r`The right side of the plane is used with a point, not the direction.`]],
      r`Dot $(3, 2, 1)$ with $(l, m, -1)$.`
    )
  ),

  "cetlp-direction-angle-systems": teaching(
    r`Squares of cosines add to 1. With two rules, replace one letter and you get two lines.`,
    step(
      r`A line has cosines with the three axes, and their squares add to 1. If two of its angles are equal, that gives one unknown only.`,
      r`A line is at $90^\circ$ to the x axis and makes equal acute angles $\beta$ with y and z. What is $\beta$?`,
      r`$45^\circ$`,
      [[r`$60^\circ$`, r`Then the squares add to only $\frac{1}{2}$.`], [r`$30^\circ$`, r`Then the squares add to more than 1.`]],
      r`$0 + 2\cos^2\beta = 1$.`
    ),
    step(
      r`To find the sum of the three angles, first get the equal angle from the squares. Then count it twice.`,
      r`A line makes $45^\circ$ with x and equal acute angles with y and z. What is the sum of the three angles?`,
      r`$165^\circ$`,
      [[r`$105^\circ$`, r`The equal angle comes twice.`], [r`$180^\circ$`, r`The angles of a line with the axes need not add to 180.`]],
      r`Start with $\frac{1}{2} + 2\cos^2\beta = 1$.`
    ),
    step(
      r`Call the three direction cosines $l, m, n$. Given two rules on them, use the simple one to remove $n$. With $l + m + n = 0$, put $n = -(l + m)$.`,
      r`Also $l^2 = m^2 + n^2$. So $l^2 = m^2 + (l + m)^2$, which tidies to $m(l + m) = 0$. Which cases follow?`,
      r`$m = 0$ or $l + m = 0$`,
      [[r`only $m = 0$`, r`The bracket can also be zero. That gives a second line.`], [r`$l = 0$ or $m = 0$`, r`The second factor is $l + m$, not $l$.`]],
      r`A product is zero when one of the factors is zero.`
    ),
    step(
      r`Each case gives one line: put it into $n = -(l + m)$. $m = 0$ gives $(1, 0, -1)$. $l = -m$ gives $(1, -1, 0)$. Then find the angle between them.`,
      r`What is the acute angle between $(1, 0, -1)$ and $(1, -1, 0)$?`,
      r`$60^\circ$`,
      [[r`$90^\circ$`, r`The dot product is 1, not 0.`], [r`$30^\circ$`, r`$30^\circ$ needs $\cos\theta = \frac{\sqrt{3}}{2}$. Work out your value again.`]],
      r`Dot product 1, each length $\sqrt{2}$.`
    )
  ),

  "cetlp-line-of-intersection-axis": teaching(
    r`Where two planes meet, the direction is the cross product of their normals.`,
    step(
      r`The line where two planes meet lies in both. So it is at right angles to both normals. Seen end on, the two planes cross at that line.`,
      r`Where the planes $x = 0$ and $y = 0$ meet, what line do you get?`,
      r`The z axis`,
      [[r`The x axis`, r`x is fixed at 0 on this line, so it cannot run along x.`], [r`The y axis`, r`y is fixed at 0 on this line.`]],
      r`Which letter is still free to change?`,
      draw("Two planes seen end on", { A: [-3, 0], B: [3, 0], C: [-2, -2], D: [2, 2], O: [0, 0] }, [side("A", "B", "plane", false), side("C", "D", "plane", false)], { O: "line" })
    ),
    step(
      r`So its direction is the cross product of the two normals: $(a, b, c)\times(d, e, f) = (bf - ce,\ cd - af,\ ae - bd)$. $#i, #j, #k$ mark the three parts.`,
      r`What is $(2, 3, 1)\times(1, 3, 2)$?`,
      r`$3#i - 3#j + 3#k$`,
      [[r`$3#i + 3#j + 3#k$`, r`The middle part needs its sign changed.`], [r`$2#i + 9#j + 2#k$`, r`You multiplied column by column. A cross product multiplies across.`]],
      r`First part: $3\times2 - 1\times3$.`
    ),
    step(
      r`For the angle with an axis, take that part of the direction over its length. sec turns the cos upside down.`,
      r`A line has direction $(1, -1, 1)$. What is $\sec\alpha$ with the x axis?`,
      r`$\sqrt{3}$`,
      [[r`$\frac{1}{\sqrt{3}}$`, r`That is cos. sec is its flip.`], [r`3`, r`The length is $\sqrt{3}$, not 3.`]],
      r`First find $\cos\alpha$ from the x part and the length.`
    ),
    step(
      r`Sometimes a line is given by two equations like $x = 3y + 4$ and $z = 4y + 5$. Raise $y$ by 1: the changes give the direction.`,
      r`What is the direction of $x = 2y + 1$, $z = 3y - 2$?`,
      r`$2, 1, 3$`,
      [[r`$1, 0, -2$`, r`That is the point at $y = 0$, not the direction.`], [r`$2, 0, 3$`, r`y itself goes up by 1.`]],
      r`See how much x, y and z change when y goes up by 1.`
    )
  ),
};
