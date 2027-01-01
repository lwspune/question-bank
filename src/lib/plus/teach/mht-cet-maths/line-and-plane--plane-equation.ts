import { step, teaching } from "../core";
import { angle, arrow, draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Line and Plane: Plane, equation, normal, and construction. */
export const TEACH: TeachSet = {
  "cetlp-plane-forms-overview": teaching(
    r`The numbers in front of x, y, z give the normal. A point of the plane gives the number on the right.`,
    step(
      r`A normal is an arrow sticking straight out of a plane, at right angles to it. It tells how the plane is tilted. In $ax + by + cz = d$ the normal is $a#i + b#j + c#k$: the numbers in front.`,
      r`What is a normal of $2x - y + 4z = 7$?`,
      r`$2#i - #j + 4#k$`,
      [[r`$2#i + #j + 4#k$`, r`The y has a minus in front. Keep the sign.`], [r`$2#i - #j + 7#k$`, r`7 is not in front of any letter. Look at the number with z.`]],
      r`Read the three numbers in front of x, y and z, with their signs.`,
      draw("The normal stands straight up from the plane", { P: [-3, 0], Q: [3, 0], O: [0, 0], N: [0, 2.5] }, [side("P", "Q", "plane", false), arrow("O", "N", "normal"), angle("O", "Q", "N")])
    ),
    step(
      r`The number $d$ on the right says where the plane sits. Every point of the plane fits the equation, so put a known point into the left side.`,
      r`$x + 2y - z = d$ passes through $(3, 1, 2)$. What is $d$?`,
      r`3`,
      [[r`7`, r`z has a minus in front, so the 2 is taken away.`], [r`6`, r`You added the three numbers of the point. Multiply by the numbers in front first.`]],
      r`Work out $3 + 2 \times 1 - 2$.`
    ),
    step(
      r`So a normal and one point fix the plane. The vector form $@r\cdot@n = d$ says the same thing, with $@n$ the normal.`,
      r`Which plane has normal $#i + #j + #k$ and passes through $(1, 0, 2)$?`,
      r`$x + y + z = 3$`,
      [[r`$x + y + z = 0$`, r`Put the point in: the left side does not give 0.`], [r`$x + 2z = 5$`, r`$(1, 0, 2)$ is the point, not the normal.`]],
      r`The left side is $x + y + z$. Put $(1, 0, 2)$ into it.`
    ),
    step(
      r`Two planes are parallel when one normal is a number times the other. They are perpendicular when the dot product of the normals is 0: multiply the matching numbers, then add.`,
      r`Which plane is perpendicular to $x + y + z = 1$?`,
      r`$x - y = 2$`,
      [[r`$2x + 2y + 2z = 5$`, r`Its normal is 2 times the old one. That plane is parallel.`], [r`$x + y - z = 1$`, r`The dot product of the normals is $1 + 1 - 1 = 1$, not 0.`]],
      r`Dot each normal with $(1, 1, 1)$ and look for 0.`
    )
  ),

  "cetlp-normal-direction-cosines": teaching(
    r`The squares of the three cosines add to 1. Acute picks the plus root.`,
    step(
      r`A normal makes an angle with each axis. We call them $\alpha$ (x), $\beta$ (y) and $\gamma$ (z). The cosines of these three angles are its direction cosines. Their squares always add to 1.`,
      r`A normal is at $60^\circ$ to the x axis and $60^\circ$ to the y axis. What is $\cos^2\gamma$ for the z axis?`,
      r`$\frac{1}{2}$`,
      [[r`0`, r`You added the cosines themselves. Square each one first.`], [r`$\frac{3}{4}$`, r`You took away only one square. There are two known angles.`]],
      r`$\cos 60^\circ = \frac{1}{2}$, so each known square is $\frac{1}{4}$.`
    ),
    step(
      r`A square gives two roots, plus and minus. An acute angle has a plus cosine. An obtuse angle has a minus cosine.`,
      r`$\cos^2\gamma = \frac{1}{4}$ and $\gamma$ is obtuse. What is $\cos\gamma$?`,
      r`$-\frac{1}{2}$`,
      [[r`$\frac{1}{2}$`, r`A plus cosine belongs to an angle below $90^\circ$.`], [r`$\frac{1}{4}$`, r`That is the square. Take the root.`]],
      r`Take the root of $\frac{1}{4}$, then choose the sign for a wide angle.`
    ),
    step(
      r`You may multiply all three cosines by the same number. This gives direction ratios: simpler numbers that point the same way.`,
      r`Cosines are $\frac{1}{\sqrt{2}}, \frac{1}{2}, \frac{1}{2}$. Which ratios match?`,
      r`$\sqrt{2}, 1, 1$`,
      [[r`$2, 1, 1$`, r`Twice $\frac{1}{\sqrt{2}}$ is $\sqrt{2}$, not 2.`], [r`$1, 1, 1$`, r`That needs three equal cosines. The first one here is bigger.`]],
      r`Multiply every one of the three by 2.`
    ),
    step(
      r`Going the other way: if you have a normal, divide each part by its length to get the direction cosines. Length: square the parts, add, take the root.`,
      r`A normal is $2#i - 3#j + 6#k$. What are its direction cosines?`,
      r`$\frac{2}{7}, -\frac{3}{7}, \frac{6}{7}$`,
      [[r`$\frac{2}{49}, -\frac{3}{49}, \frac{6}{49}$`, r`49 is the sum of squares. The length is its root.`], [r`$\frac{2}{5}, -\frac{3}{5}, \frac{6}{5}$`, r`You added the parts. Square them, add, then take the root.`]],
      r`The length is $\sqrt{4 + 9 + 36}$.`
    )
  ),

  "cetlp-plane-parallel-axis-and-plane": teaching(
    r`A parallel plane keeps the same left side. Parallel to an axis means that letter is missing.`,
    step(
      r`Think of the XY plane as the floor, and z as height. A flat ceiling parallel to the floor has the same height everywhere. So its equation is $z = k$.`,
      r`Which plane through $(7, 8, 6)$ is parallel to the XY plane?`,
      r`$z = 6$`,
      [[r`$z = 7$`, r`7 is the x value of the point. Height is the z value.`], [r`$x + y = 15$`, r`That is a standing wall, not a level plane.`]],
      r`All points of the plane have the same z as the given point.`,
      { title: "Level with the floor: height stays the same", axes: { x: "x", y: "z" }, x: [-1, 5], y: [-1, 4], items: [{ kind: "segment", from: [-1, 2], to: [5, 2], label: "same height", tone: "brand" }] }
    ),
    step(
      r`The same idea works on the other sides. Parallel to the YZ plane: x stays fixed. Parallel to the ZX plane: y stays fixed.`,
      r`Which plane through $(2, -5, 4)$ is parallel to the ZX plane?`,
      r`$y = -5$`,
      [[r`$x = 2$`, r`That is parallel to the YZ plane.`], [r`$z = 4$`, r`That is parallel to the XY plane.`]],
      r`On the ZX plane one letter is always zero. Find that letter first.`
    ),
    step(
      r`Parallel to a given plane means the same normal. Keep the left side, and find the new right side from the point.`,
      r`Which plane through $(1, 1, 1)$ is parallel to $2x - y + z = 5$?`,
      r`$2x - y + z = 2$`,
      [[r`$2x - y + z = 5$`, r`That is the old plane. The point does not fit it.`], [r`$x + y + z = 3$`, r`That normal came from the point. Keep 2, $-1$, 1.`]],
      r`Put $(1, 1, 1)$ into $2x - y + z$.`
    ),
    step(
      r`Parallel to the z axis means you can go up or down and stay on the plane. So the equation has no z in it.`,
      r`Which plane through $(1, -1, 2)$ is parallel to the z axis?`,
      r`$3x - 2y = 5$`,
      [[r`$3x - 2y = 1$`, r`$-2$ times $-1$ is plus 2, so the point does not fit.`], [r`$3x - 2z = -1$`, r`The point fits, but y is the missing letter here. That is parallel to the y axis.`]],
      r`First see which letter must be missing. Then put the point in.`
    )
  ),

  "cetlp-plane-normal-foot-perpendicular": teaching(
    r`Foot M from the origin: OM is the normal, and the right side is the square of OM.`,
    step(
      r`Drop a line from the origin O straight onto a plane. It lands at M, the foot. The line OM stands straight up from the plane, so it is a normal.`,
      r`The foot is $M(2, 1, -2)$. Which is a normal of the plane?`,
      r`$2#i + #j - 2#k$`,
      [[r`$2#i + #j + 2#k$`, r`The z value of M is minus 2. Keep the sign.`], [r`$#i + #j + #k$`, r`That does not come from M. Use the arrow from O to M.`]],
      r`O is the origin, so look at where the arrow ends.`,
      draw("OM stands straight up from the plane", { P: [-3, 2.5], Q: [3, 2.5], O: [0, 0], M: [0, 2.5] }, [side("P", "M", "plane", false), side("M", "Q", undefined, false), arrow("O", "M"), angle("M", "Q", "O")], { O: "O", M: "M" })
    ),
    step(
      r`For $M(2, 1, -2)$ the left side is $2x + y - 2z$. M is on the plane, so put it in: $4 + 1 + 4 = 9$. That is OM squared.`,
      r`For $M(1, 2, 3)$, what is the right side of $x + 2y + 3z = d$?`,
      r`14`,
      [[r`$\sqrt{14}$`, r`That is the length OM. The right side is its square.`], [r`6`, r`You added the numbers of M. Square each before adding.`]],
      r`Work out $1^2 + 2^2 + 3^2$.`
    ),
    step(
      r`So write the plane as: numbers of M in front of x, y, z, equal to the sum of their squares.`,
      r`The foot is $(-1, -1, 2)$. Which is the plane?`,
      r`$x + y - 2z + 6 = 0$`,
      [[r`$x + y - 2z - 6 = 0$`, r`Put the foot in: the left side gives $-12$, not 0.`], [r`$x + y - 2z + \sqrt{6} = 0$`, r`No root is needed. The constant is the squared length.`]],
      r`Start with $-x - y + 2z = d$, and find $d$ from the squares.`
    ),
    step(
      r`Sometimes one number of the foot is unknown but the length OM is given. Then the squares must add to that length squared.`,
      r`The foot is $(2, 3, a)$ with $a > 0$ and $OM = 7$. What is $a$?`,
      r`6`,
      [[r`36`, r`That is $a^2$. Take the root.`], [r`2`, r`You took 2 and 3 away from 7. Square everything first.`]],
      r`$4 + 9 + a^2 = 49$.`
    )
  ),

  "cetlp-plane-normal-from-angles": teaching(
    r`Angles give the normal, through the squares adding to 1. The point gives the constant.`,
    step(
      r`A normal makes equal acute angles with all three axes. Then its three cosines are equal and plus. So the three parts of the normal are equal too.`,
      r`What form does such a plane have?`,
      r`$x + y + z = k$`,
      [[r`$x + y = k$`, r`This leaves z out. All three angles are the same.`], [r`$x - y + z = k$`, r`All three cosines are plus, so no sign can be minus.`]],
      r`Equal cosines say something about the three numbers of the normal.`
    ),
    step(
      r`The angles only give the tilt. The point tells where the plane sits, so put it in to find $k$.`,
      r`A plane $x + y + z = k$ passes through $(2, 1, 3)$. What is $k$?`,
      r`6`,
      [[r`3`, r`That is only one number of the point. Use all three.`], [r`$\sqrt{14}$`, r`That is the distance of the point from the origin.`]],
      r`Add the three numbers of the point.`
    ),
    step(
      r`With unequal angles, find the three cosines first. Then multiply them all by the same number to make the normal neat.`,
      r`Cosines are $\frac{1}{2}, \frac{1}{2}, \frac{1}{\sqrt{2}}$. Which normal is it?`,
      r`$#i + #j + \sqrt{2}#k$`,
      [[r`$#i + #j + #k$`, r`That needs three equal cosines.`], [r`$#i + #j + 2#k$`, r`Twice $\frac{1}{\sqrt{2}}$ is $\sqrt{2}$, not 2.`]],
      r`Multiply all three by 2.`
    ),
    step(
      r`Now use the normal with the point. Each part of the normal multiplies its own coordinate.`,
      r`$x + y + \sqrt{2}z = d$ passes through $(1, 1, \sqrt{2})$. What is $d$?`,
      r`4`,
      [[r`$2 + \sqrt{2}$`, r`You added the point. Multiply the last number by $\sqrt{2}$ first.`], [r`3`, r`$\sqrt{2}$ times $\sqrt{2}$ is 2, not 1.`]],
      r`Multiply each number of the point by the number in front of its letter, then add.`
    )
  ),

  "cetlp-plane-perp-two-planes": teaching(
    r`Perpendicular to two planes: cross their normals, then put the point in.`,
    step(
      r`The plane you want stands at right angles to two planes. So its normal must be at right angles to both of their normals, $@p$ and $@q$.`,
      r`Which gives that normal?`,
      r`$@p\times@q$`,
      [[r`$@p\cdot@q$`, r`A dot product is only a number, with no direction.`], [r`$@p + @q$`, r`The sum lies between the two normals, not at right angles to them.`]],
      r`You need a vector that is perpendicular to two vectors.`
    ),
    step(
      r`To cross two vectors, write one under the other. Cover one column, and from the other two take top left times bottom right, minus the other slant. For the middle part $#j$, change the sign.`,
      r`What is $(1, 2, 0)\times(0, 1, 1)$?`,
      r`$2#i - #j + #k$`,
      [[r`$2#i + #j + #k$`, r`The middle part needs its sign changed.`], [r`$2#j$`, r`You multiplied column by column. A cross product multiplies across.`]],
      r`First part: $2\times1 - 0\times1$. Then do the other two.`
    ),
    step(
      r`Now you have the normal and a point. Write the left side from the normal and put the point in for the right side.`,
      r`Normal $#i - #j + 2#k$, through $(2, 1, 1)$. Which plane?`,
      r`$x - y + 2z = 3$`,
      [[r`$x - y + 2z = 0$`, r`That passes through the origin, not through the point.`], [r`$2x + y + z = 6$`, r`You used the point as the normal.`]],
      r`Put $(2, 1, 1)$ into $x - y + 2z$.`
    ),
    step(
      r`A plane may hold a line and be perpendicular to another plane. Then cross the direction of the line with the normal of that plane. A point of the line goes in.`,
      r`A line starts at $(2, 0, -1)$ with direction $(1, 1, 2)$. The other plane has normal $(3, -1, 1)$. Which two do you cross?`,
      r`$(1, 1, 2)$ and $(3, -1, 1)$`,
      [[r`$(2, 0, -1)$ and $(3, -1, 1)$`, r`$(2, 0, -1)$ is a point of the line, not its direction.`], [r`$(2, 0, -1)$ and $(1, 1, 2)$`, r`This never uses the other plane.`]],
      r`Only directions and normals are crossed. Points are put in later.`
    )
  ),

  "cetlp-plane-parallel-two-lines": teaching(
    r`Parallel to two lines: cross their directions to get the normal, then put the point in.`,
    step(
      r`A line written as fractions shows its direction in the bottom numbers. The top numbers show a point. First make x, y, z stand alone on top: $2y + 1$ over 2 is $y + \frac{1}{2}$ over 1.`,
      r`What is the direction of $\frac{x-2}{1} = \frac{y+1}{2} = \frac{z}{-4}$?`,
      r`$(1, 2, -4)$`,
      [[r`$(2, -1, 0)$`, r`Those come from the top. They give a point.`], [r`$(1, 2, 4)$`, r`The last bottom number is minus 4. Keep the sign.`]],
      r`Read the three bottom numbers.`
    ),
    step(
      r`If a plane is parallel to two lines, both directions run along it. So the normal is at right angles to both. That is their cross product.`,
      r`What is $(1, 0, 1)\times(0, 1, 1)$?`,
      r`$-#i - #j + #k$`,
      [[r`$-#i + #j + #k$`, r`The sign of the middle part was not changed.`], [r`$#i + #j + 2#k$`, r`You added the two vectors. Cross them.`]],
      r`First part: $0\times1 - 1\times1$. Change the sign of the middle one.`
    ),
    step(
      r`Then put the point into the plane with that normal.`,
      r`Normal $#i + #j - #k$, through $(1, 0, 2)$. Which plane?`,
      r`$x + y - z = -1$`,
      [[r`$x + y - z = 1$`, r`$1 + 0 - 2$ is minus, not plus.`], [r`$x + 2z = 5$`, r`You used the point as the normal.`]],
      r`Work out $1 + 0 - 2$.`
    ),
    step(
      r`The plane can also be written as a point plus $\lambda$ times one vector plus $\mu$ times another. Both vectors run along the plane. Two points give one: take one from the other.`,
      r`A plane passes through $(1, 2, 0)$ and $(3, 2, -1)$, parallel to $#i + #j + #k$. Which two vectors go with $\lambda$ and $\mu$?`,
      r`$2#i - #k$ and $#i + #j + #k$`,
      [[r`$#i + 2#j$ and $3#i + 2#j - #k$`, r`These are the points themselves. They need not run along the plane.`], [r`$4#i + 4#j - #k$ and $#i + #j + #k$`, r`You added the two points. Subtract them.`]],
      r`Take the first point from the second. The other vector is given.`
    )
  ),

  "cetlp-plane-through-three-points": teaching(
    r`Two arrows from one point, cross them, then put that point in.`,
    step(
      r`Three points fix a plane. Stand at A and draw arrows to B and to C. An arrow is end take away start.`,
      r`$A(1, 1, 2)$, $B(2, 3, 1)$. What is $@{AB}$?`,
      r`$(1, 2, -1)$`,
      [[r`$(-1, -2, 1)$`, r`That is the arrow from B to A.`], [r`$(3, 4, 3)$`, r`You added. Subtract A from B.`]],
      r`Do $B - A$, one number at a time.`,
      draw("Two arrows from A", { A: [0, 0], B: [5, 0.5], C: [2, 3] }, [arrow("A", "B"), arrow("A", "C"), side("B", "C")], { A: "A", B: "B", C: "C" })
    ),
    step(
      r`Both arrows lie in the plane. So their cross product stands straight up from it: that is the normal.`,
      r`$@{AB} = #i$ and $@{AC} = #j + #k$. What is the normal $@{AB}\times@{AC}$?`,
      r`$-#j + #k$`,
      [[r`$#j + #k$`, r`The sign of the middle part must be changed.`], [r`$#i + #j + #k$`, r`That is the sum. The normal is the cross product.`]],
      r`Cross $(1, 0, 0)$ with $(0, 1, 1)$.`
    ),
    step(
      r`Now put A, or B, or C, into the left side to get the right side.`,
      r`Normal $#i + 2#j - #k$, through $A(3, 0, 1)$. What is $d$ in $x + 2y - z = d$?`,
      r`2`,
      [[r`4`, r`z has a minus in front, so the 1 is taken away.`], [r`0`, r`0 would mean the plane passes through the origin.`]],
      r`Work out $3 + 0 - 1$.`
    ),
    step(
      r`Some questions give the points as feet of perpendiculars. The foot on the YZ plane has $x = 0$, and the other numbers stay. On the ZX plane it is $y = 0$. A plane through the origin has 0 on the right.`,
      r`What is the foot of the perpendicular from $(1, 2, 3)$ to the YZ plane?`,
      r`$(0, 2, 3)$`,
      [[r`$(1, 0, 0)$`, r`That is the foot on the x axis.`], [r`$(1, 2, 0)$`, r`That is the foot on the XY plane.`]],
      r`On the YZ plane, only the x value becomes zero.`
    )
  ),

  "cetlp-plane-perp-bisector-segment": teaching(
    r`Through the middle of PQ, with PQ as the normal.`,
    step(
      r`The plane cuts PQ into two equal halves at right angles. So it passes through the middle point: add P and Q, then halve.`,
      r`What is the middle of $(2, -1, 4)$ and $(4, 3, -2)$?`,
      r`$(3, 1, 1)$`,
      [[r`$(6, 2, 2)$`, r`You added but did not halve.`], [r`$(2, 4, -6)$`, r`That is one point take away the other, not the middle.`]],
      r`Halve each sum: $2 + 4$, then the others.`
    ),
    step(
      r`PQ itself stands straight up from the plane. So the arrow from P to Q is the normal. You may divide it by a common number.`,
      r`$P(1, 0, 2)$, $Q(3, 4, 0)$. Which is the normal?`,
      r`$#i + 2#j - #k$`,
      [[r`$2#i + 2#j + #k$`, r`That is the middle point, not the direction of PQ.`], [r`$#i + 2#j + #k$`, r`z goes from 2 down to 0, so that part is minus.`]],
      r`Do $Q - P$, then halve.`,
      draw("The plane cuts PQ in the middle", { P: [-3, 0], Q: [3, 0], M: [0, 0], A: [0, -2], B: [0, 2] }, [side("P", "Q", undefined, false), side("A", "B", "plane", false), angle("M", "Q", "B")], { P: "P", Q: "Q", M: "M" })
    ),
    step(
      r`Put the middle point, not P or Q, into the left side.`,
      r`Normal $#i + 2#j - #k$, middle point $(2, 2, 1)$. Which plane?`,
      r`$x + 2y - z = 5$`,
      [[r`$x + 2y - z = -1$`, r`That puts P in. The plane does not pass through P.`], [r`$x + 2y - z = 11$`, r`That puts Q in. The plane does not pass through Q.`]],
      r`Work out $2 + 2\times2 - 1$.`
    ),
    step(
      r`Now do it all: find the middle, take PQ as the normal, then put the middle in. Every point of this plane is equally far from P and Q.`,
      r`$P(1, 2, 0)$, $Q(3, 0, 2)$. Which plane cuts PQ in half at right angles?`,
      r`$x - y + z = 2$`,
      [[r`$x - y + z = -1$`, r`That puts P in. Use the middle point.`], [r`$2x + y + z = 6$`, r`You used the middle point as the normal. The normal comes from PQ.`]],
      r`Do $Q - P$ for the normal. Add P and Q and halve for the point.`
    )
  ),

  "cetlp-plane-family-intersection": teaching(
    r`A plane through the common line is $P_1 + \lambda P_2 = 0$. One more condition fixes $\lambda$.`,
    step(
      r`Two planes meet in a line. Many planes turn around that line. We write them as $P_1 + \lambda P_2 = 0$, where $P_1 = 0$ and $P_2 = 0$ are the two planes.`,
      r`A point is on the common line. What is the value of $P_1 + \lambda P_2$ there?`,
      r`0`,
      [[r`$\lambda$`, r`$\lambda$ multiplies the value of $P_2$ there. Find that value first.`], [r`1`, r`A point on a plane makes its left side zero, not one.`]],
      r`The point is on both planes, so each left side has the same easy value.`,
      draw("Seen end on, the line is one point", { O: [0, 0], A: [-3, 0], B: [3, 0], C: [-2.4, -1.8], D: [2.4, 1.8], E: [-1, 2.6], F: [1, -2.6] }, [side("A", "B", undefined, false), side("C", "D", undefined, false), side("E", "F")], { O: "line" })
    ),
    step(
      r`One extra condition picks the plane. If it passes through a point, put that point in and solve for $\lambda$. Each plane's numbers all go on the left: $x + y = 1$ gives $x + y - 1$.`,
      r`$(x + y - 1) + \lambda(z - 2) = 0$ passes through $(2, 1, 3)$. What is $\lambda$?`,
      r`$-2$`,
      [[r`2`, r`The first bracket gives 2, so $\lambda$ must cancel it.`], [r`$-\frac{1}{2}$`, r`You divided the wrong way round.`]],
      r`First bracket: $2 + 1 - 1$. Second bracket: $3 - 2$.`
    ),
    step(
      r`Parallel to an axis means that letter is missing. Set its number in front to 0.`,
      r`The plane $(1 + 2\lambda)x + (\lambda - 2)y + (3 - 3\lambda)z = 4 + 7\lambda$ is parallel to the y axis. What is $\lambda$?`,
      r`2`,
      [[r`$-\frac{1}{2}$`, r`That removes x, which suits the x axis.`], [r`1`, r`That removes z, which suits the z axis.`]],
      r`Make the number in front of y equal to zero.`
    ),
    step(
      r`Perpendicular to another plane: dot the two normals and put 0. Parallel to a line: dot the normal with the line's direction and put 0.`,
      r`The normal $(1 + \lambda, 1 - \lambda, 2)$ is for a plane parallel to a line of direction $(1, 2, 1)$. What is $\lambda$?`,
      r`5`,
      [[r`$-5$`, r`The dot product is $5 - \lambda$. Move $\lambda$ across.`], [r`3`, r`The third parts also multiply: $2 \times 1$.`]],
      r`$(1 + \lambda) + 2(1 - \lambda) + 2 = 0$.`
    )
  ),

  "cetlp-plane-intercept-triangle": teaching(
    r`Cut points a, b, c. Centroid is each divided by 3. Area uses the squares of ab, bc, ca.`,
    step(
      r`A plane cuts the x axis where y and z are 0. In the form $\frac{x}{a} + \frac{y}{b} + \frac{z}{c} = 1$, the cut points are $a$, $b$, $c$.`,
      r`Where does $2x + 3y + 4z = 12$ cut the x axis?`,
      r`$x = 6$`,
      [[r`$x = 2$`, r`2 is the number in front. Put y and z equal to 0 and solve.`], [r`$x = 12$`, r`x still has a 2 in front. Divide by it.`]],
      r`With y and z zero, only $2x = 12$ is left.`
    ),
    step(
      r`The three cut points make a triangle. Its centroid, the middle point, is $\left(\frac{a}{3}, \frac{b}{3}, \frac{c}{3}\right)$.`,
      r`The centroid is $(1, 2, 3)$. What is the plane?`,
      r`$\frac{x}{3} + \frac{y}{6} + \frac{z}{9} = 1$`,
      [[r`$x + \frac{y}{2} + \frac{z}{3} = 1$`, r`This uses the centroid as the cut points. The cut points are 3 times as far.`], [r`$3x + 6y + 9z = 1$`, r`The cut points go under x, y and z, not in front.`]],
      r`Multiply each centroid number by 3 to get $a$, $b$, $c$.`
    ),
    step(
      r`The area of the triangle is $\frac{1}{2}\sqrt{a^2b^2 + b^2c^2 + c^2a^2}$.`,
      r`The cut points are $1, 2, 2$. What is the area?`,
      r`$\sqrt{6}$`,
      [[r`$\sqrt{24}$`, r`The half in front is missing.`], [r`4`, r`You added $ab$, $bc$, $ca$ without squaring them.`]],
      r`The squares of the products are 4, 16 and 4.`
    ),
    step(
      r`A cut point can be minus. Keep the sign when you read it. In the area it is squared, so the sign goes.`,
      r`Where does $\frac{x}{2} - \frac{y}{3} + \frac{z}{6} = 1$ cut the y axis?`,
      r`$y = -3$`,
      [[r`$y = 3$`, r`There is a minus in front of the y part.`], [r`$y = -\frac{1}{3}$`, r`The number under y is the cut point. Do not turn it over.`]],
      r`Set x and z to zero and solve $-\frac{y}{3} = 1$.`
    )
  ),

  "cetlp-plane-mirror-image": teaching(
    r`A mirror plane goes through the middle of P and its image, with the join as normal.`,
    step(
      r`A plane acts as a mirror. P and its image are on opposite sides, and the line joining them meets the plane at right angles. So that line gives the normal.`,
      r`P is $(1, 2, 3)$ and its image is $(3, 4, 5)$. Which is a normal of the mirror?`,
      r`$#i + #j + #k$`,
      [[r`$2#i + 3#j + 4#k$`, r`That is the middle point. The normal is the direction of the join.`], [r`$#i + 2#j + 3#k$`, r`That is P itself, not the join.`]],
      r`Take P from its image, then divide by a common number.`,
      draw("P and its image in a mirror", { P: [-2.5, 0], Q: [2.5, 0], M: [0, 0], A: [0, -2], B: [0, 2] }, [side("P", "Q"), side("A", "B", "mirror", false), angle("M", "Q", "B")], { P: "P", Q: "image", M: "M" })
    ),
    step(
      r`P and the image are equally far from the mirror. So the middle point of the two lies on it.`,
      r`P is $(2, 1, 0)$ and the image is $(0, 3, 4)$. Which point is on the mirror?`,
      r`$(1, 2, 2)$`,
      [[r`$(-2, 2, 4)$`, r`That is the join, not the middle point.`], [r`$(2, 4, 4)$`, r`You added but did not halve.`]],
      r`Add the two points and halve.`
    ),
    step(
      r`Now use the join as normal and the middle point to finish the equation.`,
      r`Normal $-#i + #j + 2#k$, middle point $(1, 2, 2)$. Which plane?`,
      r`$-x + y + 2z = 5$`,
      [[r`$-x + y + 2z = -1$`, r`That passes through P itself, not the middle.`], [r`$-x + y + 2z = 0$`, r`That passes through the origin.`]],
      r`Work out $-1 + 2 + 4$.`
    ),
    step(
      r`To test points, first build the mirror plane. Then put each point in. Both sides must match.`,
      r`P is $(4, 1, 1)$ and its image is $(0, 1, -1)$. Which point is on the mirror?`,
      r`$(1, 5, 2)$`,
      [[r`$(2, 0, 1)$`, r`These are the numbers of the normal. Put them into the plane: they do not fit.`], [r`$(1, 1, 1)$`, r`Put it into your plane: the two sides do not match.`]],
      r`The middle is $(2, 1, 0)$. The join gives the normal. Now write the plane.`
    )
  ),
};
