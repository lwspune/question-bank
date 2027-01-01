import { step, teaching } from "../core";
import { angle, arrow, draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Line and Plane: Distances in 3-D. */
export const TEACH: TeachSet = {
  "cetlp-distance-axes-origin": teaching(
    r`Origin: use all three. An axis: leave out that letter. All three axis squares add to twice OP squared.`,
    step(
      r`To go from the origin to a point, you move along x, then y, then z, each at right angles. So the distance is $\sqrt{x^2 + y^2 + z^2}$.`,
      r`How far is $(2, -3, 6)$ from the origin?`,
      r`7`,
      [[r`5`, r`You added the numbers. Square each first, then add, then take the root.`], [r`49`, r`That is the sum of squares. Take its root.`]],
      r`Add 4, 9 and 36 first.`
    ),
    step(
      r`To reach an axis you do not need to move along it. So drop that letter. From the z axis, use only x and y.`,
      r`How far is $(2, 3, 4)$ from the y axis?`,
      r`$\sqrt{20}$`,
      [[r`$\sqrt{13}$`, r`That leaves out z. Near the y axis, leave out y.`], [r`$\sqrt{29}$`, r`That is the distance from the origin.`]],
      r`Use only x and z.`,
      draw("Looking down the z axis", { O: [0, 0], F: [4, 0], P: [4, 3] }, [side("O", "F", "x"), side("F", "P", "y"), side("O", "P", undefined, false), angle("F", "O", "P")], { O: "axis", P: "P" })
    ),
    step(
      r`A distance from a coordinate plane is just one number. From the XY plane it is the size of z, as z is the height above it. The other planes work the same way.`,
      r`How far is $(1, -2, 3)$ from the XZ plane?`,
      r`2`,
      [[r`3`, r`3 is the z value. It gives the distance from the XY plane.`], [r`$\sqrt{10}$`, r`That is the distance from the y axis.`]],
      r`On the XZ plane one letter is 0. Use the size of that letter.`
    ),
    step(
      r`Add the squares of the distances from all three axes. Each letter appears twice. So the total is $2(x^2 + y^2 + z^2)$. That is twice OP squared, where OP is the distance from the origin to P.`,
      r`The three squared axis distances add to 50. How far is P from the origin?`,
      r`5`,
      [[r`$\sqrt{50}$`, r`The sum counts each square twice. Halve it first.`], [r`25`, r`That is OP squared. Take the root.`]],
      r`Halve 50, then take the root.`
    )
  ),

  "cetlp-distance-point-plane": teaching(
    r`Bring all terms to one side, put the point in, drop the minus, divide by the normal's length.`,
    step(
      r`How far is a point from a plane? First put the point into $ax + by + cz + d$, and drop any minus sign. This is the top of the formula.`,
      r`What is the top for $(2, 1, -1)$ and $2x - 2y + z + 3 = 0$?`,
      r`4`,
      [[r`1`, r`The 3 at the end is part of the plane. Include it.`], [r`6`, r`z is minus 1, so that term is taken away.`]],
      r`Put $x = 2$, $y = 1$, $z = -1$ in, one term at a time. The first term is $4$.`,
      draw("The shortest way meets the plane at 90°", { A: [-3, 0], B: [3, 0], P: [0.5, 3], F: [0.5, 0] }, [side("A", "B", "plane", false), side("P", "F"), angle("F", "B", "P")], { P: "P" })
    ),
    step(
      r`Then divide by the length of the normal, $\sqrt{a^2 + b^2 + c^2}$. The answer is the shortest distance.`,
      r`The top gives $-9$ and the normal is $(2, -1, 2)$. What is the distance?`,
      r`3`,
      [[r`$-3$`, r`A distance is never minus.`], [r`1`, r`9 is the sum of squares. Divide by its root.`]],
      r`The normal is 3 long.`
    ),
    step(
      r`Every term must be on one side first. $x + 2y + 2z = 5$ becomes $x + 2y + 2z - 5 = 0$.`,
      r`How far is the origin from $2x + y - 2z = 18$?`,
      r`6`,
      [[r`18`, r`Divide by the length of the normal.`], [r`2`, r`You divided by 9. Divide by the root of 9.`]],
      r`At the origin only the number without a letter is left on top.`
    ),
    step(
      r`Bars, as in $|{-9}| = 9$, mean drop the minus. With an unknown inside them there are two values. A condition like "k is positive" chooses one.`,
      r`$(1, 1, 1)$ is 3 units from $x + 2y + 2z + k = 0$, and $k > 0$. What is $k$?`,
      r`4`,
      [[r`14`, r`Move the 5 across with a minus.`], [r`$-14$`, r`This value fits the distance, but k must be positive.`]],
      r`Solve $5 + k = 9$ and $5 + k = -9$, then choose.`
    )
  ),

  "cetlp-equidistant-parallel-planes": teaching(
    r`Same distance: the two plug-ins are equal or opposite. Parallel planes: match the normals first.`,
    step(
      r`Parallel planes share a normal. The gap between $ax + by + cz + p = 0$ and $ax + by + cz + q = 0$ is $\dfrac{|p - q|}{|@n|}$.`,
      r`How far apart are $2x - y + 2z + 3 = 0$ and $2x - y + 2z - 6 = 0$?`,
      r`3`,
      [[r`1`, r`The second constant is minus 6. Taking it away adds it.`], [r`9`, r`That is only the top. Divide by the length of the normal.`]],
      r`Take the second constant, minus 6, from the first, 3. Then divide by the length of the normal.`,
      draw("The gap between parallel planes", { A: [-3, 0], B: [3, 0], C: [-3, 2], D: [3, 2], E: [0, 0], F: [0, 2] }, [side("A", "B", undefined, false), side("C", "D", undefined, false), side("E", "F", "gap"), angle("E", "B", "F")])
    ),
    step(
      r`First make the numbers in front the same. Divide the whole equation, right side too.`,
      r`How far apart are $2x - y + 2z = 1$ and $4x - 2y + 4z = 10$?`,
      r`$\frac{4}{3}$`,
      [[r`3`, r`The normals differ. Halve the second equation first.`], [r`$\frac{3}{2}$`, r`The two constants are from different normals. Make them match first.`]],
      r`The second plane is $2x - y + 2z = 5$.`
    ),
    step(
      r`Two points equally far from one plane: their plug-ins have the same size. So one equals plus or minus the other.`,
      r`$(0, 0, k)$ and $(4, 0, 0)$ are equally far from $x + y + 2z + 1 = 0$. What is $k$?`,
      r`$k = 2$ or $-3$`,
      [[r`only $k = 2$`, r`The two plug-ins can also have opposite signs.`], [r`$k = 2$ or $-2$`, r`Solve $2k + 1 = -5$ again with care.`]],
      r`Put each point into $x + y + 2z + 1$. Then make the two sizes equal.`
    ),
    step(
      r`Questions may ask for the sum of all values of the unknown. Find both, then add.`,
      r`$|20 - 12\lambda| = 8$. What is the sum of the two values of $\lambda$?`,
      r`$\frac{10}{3}$`,
      [[r`1`, r`That is only one of the two values.`], [r`$\frac{4}{3}$`, r`That is one value minus the other. Add them.`]],
      r`Solve $20 - 12\lambda = 8$ and $20 - 12\lambda = -8$.`
    )
  ),

  "cetlp-distance-point-line-crossprod": teaching(
    r`Distance from a line: length of AP cross b, divided by length of b.`,
    step(
      r`Take a line in fraction form. The value that makes each top zero gives a point A on it. The bottom numbers give its direction $@b$.`,
      r`Which point A is on $\frac{x-7}{-2} = \frac{y-7}{2} = \frac{z-6}{3}$?`,
      r`$(7, 7, 6)$`,
      [[r`$(-7, -7, -6)$`, r`Each top is zero when the letter equals the number with the sign turned.`], [r`$(-2, 2, 3)$`, r`Those are the bottom numbers, the direction.`]],
      r`Make each top equal to zero.`
    ),
    step(
      r`Then draw the arrow $@{AP}$ from that point to P: take A away from P.`,
      r`$A(6, 7, 7)$ and $P(1, 2, 3)$. What is $@{AP}$?`,
      r`$(-5, -5, -4)$`,
      [[r`$(5, 5, 4)$`, r`That is from P to A.`], [r`$(7, 9, 10)$`, r`You added. Subtract A from P.`]],
      r`Do P minus A.`
    ),
    step(
      r`$|@{AP}\times@b|$ is the area of the parallelogram on those arrows. Divide by the base $|@b|$ and you get the height, which is the distance.`,
      r`$|@{AP}\times@b| = 21$ and $@b = (2, -3, 6)$. What is the distance?`,
      r`3`,
      [[r`$\frac{3}{7}$`, r`49 is the square of the length of b. Divide by the length once.`], [r`147`, r`Divide by the length of b, do not multiply.`]],
      r`The length of $@b$ is $\sqrt{4 + 9 + 36}$.`,
      draw("The distance is the height on b", { A: [0, 0], B: [6, 0], P: [3, 2.5], Q: [9, 2.5], F: [3, 0] }, [arrow("A", "B", "b"), arrow("A", "P"), side("P", "Q"), side("B", "Q"), side("P", "F"), angle("F", "B", "P")], { A: "A", P: "P" })
    ),
    step(
      r`There is a second way. AP is the long side of a right triangle. One short side is its shadow on the line, $\dfrac{|@{AP}\cdot@b|}{|@b|}$. The other is the distance.`,
      r`$AP = 5$, $@{AP}\cdot@b = 9$ and $|@b| = 3$. What is the distance?`,
      r`4`,
      [[r`2`, r`Take away the squares, not the lengths.`], [r`16`, r`That is the square of the distance.`]],
      r`First find the shadow, $9 \div 3$. Then use Pythagoras.`
    )
  ),

  "cetlp-distance-parallel-lines": teaching(
    r`Parallel lines: cross the join of two base points with b. Divide that length by the length of b.`,
    step(
      r`Parallel lines have directions that are a number times each other. The gap is the same everywhere along them.`,
      r`Which direction is parallel to $(3, -2, 1)$?`,
      r`$(6, -4, 2)$`,
      [[r`$(3, 2, 1)$`, r`Only one sign changed, so it is not a multiple.`], [r`$(1, -2, 3)$`, r`The same numbers in another order give another direction.`]],
      r`All three parts must be multiplied by one number.`,
      draw("The gap stays the same", { A: [0, 0], B: [6, 0], C: [1, 2], D: [7, 2], E: [2, 0], F: [2, 2], G: [5, 0], H: [5, 2] }, [arrow("A", "B", "b"), arrow("C", "D", "b"), side("E", "F", "gap"), side("G", "H", "gap")], { E: "", F: "", G: "", H: "" })
    ),
    step(
      r`Take one base point on each line, and make the arrow from one to the other.`,
      r`Base points are $(0, 1, 0)$ and $(-4, 3, -2)$. What is the arrow from the first to the second?`,
      r`$(-4, 2, -2)$`,
      [[r`$(-4, 4, -2)$`, r`You added the middle numbers. Subtract them.`], [r`$(-4, 3, -2)$`, r`That is only the second point.`]],
      r`Take the first point from the second.`
    ),
    step(
      r`Then it is the same as a point and a line: cross the join $@j$ with $@b$, take the length, divide by $|@b|$.`,
      r`$|@j\times@b| = \sqrt{84}$ and $|@b| = \sqrt{14}$. What is the gap?`,
      r`$\sqrt{6}$`,
      [[r`6`, r`$\frac{84}{14}$ is the square of the gap.`], [r`$\sqrt{70}$`, r`Divide the lengths, do not subtract.`]],
      r`Divide inside the root.`
    ),
    step(
      r`If two sides of a square lie on two parallel lines, the gap is the side of the square.`,
      r`The gap is 3. What is the perimeter of the square?`,
      r`12`,
      [[r`9`, r`That is the area. Perimeter goes round the edge.`], [r`6`, r`A square has four sides.`]],
      r`Add the four equal sides.`
    )
  ),

  "cetlp-dist-shortest-skew": teaching(
    r`Skew lines: join of base points dot the cross of directions, drop any minus, divide by the cross's length.`,
    step(
      r`Skew lines are not parallel and never meet. The shortest way between them is at right angles to both: along $@p\times@q$, where $@p, @q$ are the directions. To cross $(a, b, c)$ with $(d, e, f)$: $(bf - ce,\ cd - af,\ ae - bd)$.`,
      r`What is $(2, 3, 4)\times(3, 4, 5)$?`,
      r`$-#i + 2#j - #k$`,
      [[r`$-#i - 2#j - #k$`, r`The sign of the middle part was not changed.`], [r`$6#i + 12#j + 20#k$`, r`You multiplied column by column. Cross multiply.`]],
      r`Middle part: z of the first times x of the second, minus x of the first times z of the second.`
    ),
    step(
      r`Call that cross $@n$. Take the join $@j$ from one base point to the other. Its shadow on $@n$ is the distance: $\dfrac{|@j\cdot@n|}{|@n|}$.`,
      r`$@j = (1, 2, 2)$ and $@n = (-1, 2, -1)$. What is the distance?`,
      r`$\frac{1}{\sqrt{6}}$`,
      [[r`$\frac{1}{6}$`, r`Divide by the length of n, which is a root.`], [r`$\frac{7}{\sqrt{6}}$`, r`Two parts of n are minus. Keep their signs in the dot.`]],
      r`Dot: $-1 + 4 - 2$.`
    ),
    step(
      r`Questions may give the distance and ask for an unknown. Put it in the formula and solve both signs. Then use the condition given.`,
      r`$|4a - 2| = 10$ and $a > 0$. What is $a$?`,
      r`3`,
      [[r`$-2$`, r`That root is minus, but a must be positive.`], [r`2`, r`Move the 2 across with a plus.`]],
      r`Solve $4a - 2 = 10$ and $4a - 2 = -10$.`
    ),
    step(
      r`Read each line with care. A part like $z + 1$ with no bottom number means $\frac{z+1}{1}$. In $@r = @a + \mu@b$, $@a$ is a point and $@b$ the direction.`,
      r`What is the direction of $\frac{x+1}{7} = \frac{y+1}{-6} = z + 1$?`,
      r`$(7, -6, 1)$`,
      [[r`$(7, -6, 0)$`, r`z + 1 stands over 1, so its ratio is not zero.`], [r`$(-1, -1, -1)$`, r`That is a point on the line.`]],
      r`Write the last part as a fraction over 1.`
    )
  ),

  "cetlp-plane-from-conditions-distance": teaching(
    r`Cross two directions in the plane for the normal, fit the point, then use the distance formula.`,
    step(
      r`Some questions hide the plane. First find its normal by crossing two arrows that the normal must be at right angles to.`,
      r`A plane passes through the points A, B, C. Which gives its normal?`,
      r`$@{AB}\times@{AC}$`,
      [[r`$@{AB} + @{AC}$`, r`The sum lies in the plane. The normal must stand out of it.`], [r`$@{OA}\times@{OB}$`, r`Arrows from the origin need not lie in this plane.`]],
      r`Both arrows must run along the plane.`
    ),
    step(
      r`If a plane holds a line and a point Q, one arrow is the line's direction. The other joins a point of the line to Q.`,
      r`The line passes through $(1, -3, 1)$. What is the arrow from it to $Q(1, 0, -1)$?`,
      r`$(0, 3, -2)$`,
      [[r`$(2, -3, 0)$`, r`You added the two points. Subtract them.`], [r`$(1, 0, -1)$`, r`That is Q itself, measured from the origin.`]],
      r`Do Q minus the point on the line.`
    ),
    step(
      r`A plane at $90^\circ$ to two other planes has a normal at right angles to both their normals. So cross those two normals.`,
      r`A plane is at $90^\circ$ to the planes $x + z = 1$ and $y + z = 2$. Which is its normal?`,
      r`$(-1, -1, 1)$`,
      [[r`$(1, 1, 2)$`, r`You added the two normals. Cross them.`], [r`$(0, 0, 1)$`, r`You multiplied matching parts. That is not a cross.`]],
      r`Cross $(1, 0, 1)$ with $(0, 1, 1)$.`
    ),
    step(
      r`With the normal, fit the plane through a known point to get the constant.`,
      r`Normal $(1, 1, 0)$, through $(3, 1, 5)$. Which plane?`,
      r`$x + y = 4$`,
      [[r`$x + y = 0$`, r`That goes through the origin, not the point.`], [r`$x + y = 9$`, r`z has 0 in front, so the 5 adds nothing.`]],
      r`The left side is $x + y$. The right side must make the point fit.`
    )
  ),

  "cetlp-line-meets-plane": teaching(
    r`Write the point with t, put it in the plane, solve for t. Measure along the given direction.`,
    step(
      r`Every point of a line can be written with one letter $t$: start point plus $t$ times the direction.`,
      r`On $\frac{x-2}{3} = \frac{y+1}{4} = \frac{z-2}{12}$, which point has $t = 1$?`,
      r`$(5, 3, 14)$`,
      [[r`$(3, 4, 12)$`, r`That is only the direction. Add the start point.`], [r`$(-1, -5, -10)$`, r`That is $t = 1$ taken backwards.`]],
      r`Start at $(2, -1, 2)$ and take one step of the direction.`
    ),
    step(
      r`To meet a plane, put the three expressions with $t$ into its equation and solve.`,
      r`The point $(t, 2t, 1 + t)$ lies on $x + y + z = 9$. What is $t$?`,
      r`2`,
      [[r`$\frac{9}{4}$`, r`The 1 was left out. Move it across first.`], [r`$\frac{5}{2}$`, r`Move the 1 across with a minus.`]],
      r`Add the three: $t + 2t + (1 + t)$. Set that equal to 9.`
    ),
    step(
      r`Meeting a coordinate plane is quicker. On the XY plane $z = 0$. On the YZ plane $x = 0$.`,
      r`Where does $(1 + t, -1 + t, 2 - t)$ meet the XY plane?`,
      r`$(3, 1, 0)$`,
      [[r`$(0, -2, 3)$`, r`That has x = 0, which is the YZ plane.`], [r`$(1, -1, 0)$`, r`Find t from z first, then use it in x and y too.`]],
      r`Put $2 - t = 0$.`
    ),
    step(
      r`"Measured parallel to a line" means walk from the point in that line's direction until you hit the plane. The distance is the size of $t$ times the length of the direction.`,
      r`Direction $(2, 3, -6)$, and you hit the plane at $t = 2$. What is the distance?`,
      r`14`,
      [[r`2`, r`t counts steps. Each step is as long as the direction.`], [r`7`, r`That is one step. You took two.`]],
      r`One step is $\sqrt{4 + 9 + 36}$ long.`,
      draw("Slanted walk, not the shortest drop", { A: [-3, 0], B: [4, 0], P: [0, 3], F: [0, 0], Q: [3, 0] }, [side("A", "B", "plane", false), arrow("P", "Q", "along the line"), side("P", "F"), angle("F", "B", "P")], { P: "P" })
    )
  ),
};
