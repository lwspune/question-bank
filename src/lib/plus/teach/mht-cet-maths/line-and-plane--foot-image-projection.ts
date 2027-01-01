import { step, teaching } from "../core";
import { angle, arrow, draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Line and Plane: Foot of Perpendicular, Image, and Projection. */
export const TEACH: TeachSet = {
  "cetlp-foot-perpendicular-line": teaching(
    r`Foot on a line: take the general point F, put $@{PF}\cdot@d = 0$, then put $\lambda$ back.`,
    step(
      r`One number $\lambda$ can name every point of a line. From $\frac{x-1}{5} = \lambda$ we get $x = 5\lambda + 1$. Do this for $x$, $y$ and $z$.`,
      r`What is a general point on $\frac{x-2}{3} = \frac{y+1}{2} = \frac{z}{4} = \lambda$?`,
      r`$(3\lambda+2, 2\lambda-1, 4\lambda)$`,
      [[r`$(3\lambda-2, 2\lambda+1, 4\lambda)$`, r`The signs flipped. $x - 2 = 3\lambda$ gives $x = 3\lambda + 2$.`], [r`$(2\lambda+3, 2-\lambda, 4)$`, r`You swapped the two kinds of number. The bottom numbers go with $\lambda$.`]],
      r`Start with $x - 2 = 3\lambda$ and move the 2 across. Do the same for $y$ and $z$.`
    ),
    step(
      r`From a point P, the foot F is where PF meets the line at a right angle. To use that, first write $@{PF}$: the point F take away the point P.`,
      r`$F = (\lambda, 2\lambda, \lambda+1)$ and $P(1, 0, 3)$. What is $@{PF}$?`,
      r`$(\lambda-1, 2\lambda, \lambda-2)$`,
      [[r`$(\lambda+1, 2\lambda, \lambda+4)$`, r`You added P. PF is F take away P.`], [r`$(\lambda-1, 2\lambda, \lambda+1)$`, r`The 3 of P must also be taken from the last part.`]],
      r`Take 1, 0 and 3 from the three parts of F, one by one.`,
      draw("PF meets the line at a right angle", { A: [0, 0], B: [6, 0], P: [2, 3], F: [2, 0] }, [{ kind: "line", through: ["A", "B"] }, side("P", "F", undefined, false), angle("F", "B", "P")], { P: "P", F: "F" })
    ),
    step(
      r`Right angle means dot product 0. So $@{PF}\cdot@d = 0$, where $@d$ is the direction of the line: the bottom numbers of the fractions. Multiply matching parts and add. This gives $\lambda$.`,
      r`$@{PF} = (\lambda-1, 2\lambda, \lambda-2)$ and $@d = (1, 2, 1)$. What is $\lambda$?`,
      r`$\frac{1}{2}$`,
      [[r`$\frac{3}{4}$`, r`You added the parts of PF. First multiply each by the matching part of $@d$.`], [r`$-\frac{1}{2}$`, r`The sign is wrong. $6\lambda - 3 = 0$ gives a plus value.`]],
      r`$1(\lambda - 1) + 2(2\lambda) + 1(\lambda - 2) = 0$.`
    ),
    step(
      r`Last, put $\lambda$ back into F. The question wants the point, not $\lambda$. If the line joins B and C, its direction is C take away B, and F is $B + \lambda@d$.`,
      r`Find the foot from $P(3, 2, 5)$ to the line joining $B(1, 0, 1)$ and $C(2, 1, 1)$.`,
      r`$(3, 2, 1)$`,
      [[r`$(0, 0, -4)$`, r`That is the arrow PF. The foot is the point F on the line.`], [r`$(2, 2, 0)$`, r`That is only $\lambda@d$. The walk starts at B, so add B.`]],
      r`$@d = (1, 1, 0)$ and $F = (1+\lambda, \lambda, 1)$. Now use $@{PF}\cdot@d = 0$.`
    )
  ),

  "cetlp-foot-perpendicular-plane": teaching(
    r`Foot on a plane: go from P along the normal, find $t$ from the plane, put $t$ back.`,
    step(
      r`The shortest way from a point to a plane is straight along the normal. For $ax + by + cz + d = 0$ the normal is $(a, b, c)$.`,
      r`What is the normal of $3x - y + 2z = 7$?`,
      r`$(3, -1, 2)$`,
      [[r`$(3, 1, 2)$`, r`The number in front of $y$ is minus 1. Keep the sign.`], [r`$(3, -1, -7)$`, r`The normal takes only the numbers in front of $x$, $y$ and $z$.`]],
      r`Read the numbers in front of $x$, $y$ and $z$, with their signs.`
    ),
    step(
      r`Start at P and walk along the normal. After $t$ steps you are at P plus $t$ times the normal.`,
      r`From $P(1, 2, 0)$ with normal $(2, -1, 2)$, which point do you reach?`,
      r`$(1+2t, 2-t, 2t)$`,
      [[r`$(2+t, 2t-1, 2)$`, r`You swapped them. $t$ multiplies the normal, not the point.`], [r`$(1+2t, 2+t, 2t)$`, r`The middle part of the normal is minus 1.`]],
      r`Each part is: part of P, plus $t$ times part of the normal.`,
      draw("Straight from P to the plane", { A: [0, 0], B: [6, 0], P: [2.5, 3], F: [2.5, 0] }, [{ kind: "line", through: ["A", "B"], label: "plane" }, arrow("P", "F"), angle("F", "B", "P")], { P: "P", F: "F" })
    ),
    step(
      r`You stop when you reach the plane. So the point you reached must fit the plane's equation. Put it in and solve for $t$.`,
      r`Put $(1+2t, 2-t, 2t)$ into $2x - y + 2z = 9$. What is $t$?`,
      r`1`,
      [[r`$\frac{9}{7}$`, r`The minus before the bracket changes both signs: $-(2 - t) = -2 + t$.`], [r`$-1$`, r`The 9 is on the right side and stays plus.`]],
      r`$2(1+2t) - (2-t) + 2(2t) = 9$.`
    ),
    step(
      r`Now put $t$ back. That point is the foot. Do all of it: walk along the normal, put the point in the plane, find $t$, put $t$ back.`,
      r`What is the foot of the perpendicular from the origin to $x + 2y + 2z = 18$?`,
      r`$(2, 4, 4)$`,
      [[r`$(1, 2, 2)$`, r`That is only the normal. Find $t$ and multiply by it.`], [r`$(6, 12, 12)$`, r`You divided 18 by the length 3. Put the point in the plane to find $t$.`]],
      r`The point is $(t, 2t, 2t)$. Put it into the plane.`
    )
  ),

  "cetlp-mirror-image-plane": teaching(
    r`Image in a plane: go twice as far as the foot. $Q = 2F - P$, which is $P + 2t@n$.`,
    step(
      r`A plane can act like a mirror. The image Q is straight behind it, just as far from the mirror as P is in front.`,
      r`P is 3 units from a mirror. How far is P from its image Q?`,
      r`6`,
      [[r`3`, r`3 is only the way up to the mirror. Q is the same way again behind it.`], [r`0`, r`Only a point on the mirror is its own image.`]],
      r`Go from P to the mirror, then the same distance once more.`
    ),
    step(
      r`So the foot F is the middle of P and Q. The middle is $\frac{P+Q}{2} = F$. Turn it round: $Q = 2F - P$.`,
      r`$P = (0, 1, 1)$ and the foot is $F = (2, 1, 3)$. What is the image Q?`,
      r`$(4, 1, 5)$`,
      [[r`$(1, 1, 2)$`, r`That is the middle of P and F. The image is beyond F.`], [r`$(-2, 1, -1)$`, r`You turned it round. Double F, then take away P.`]],
      r`Double each part of F, then take away the part of P.`,
      draw("F is halfway from P to Q", { A: [0, 0], B: [6, 0], P: [2, 2], F: [2, 0], Q: [2, -2] }, [{ kind: "line", through: ["A", "B"], label: "mirror" }, side("P", "F", undefined, false), side("F", "Q"), angle("F", "B", "P")], { P: "P", F: "F", Q: "Q" })
    ),
    step(
      r`If the walk to the foot is $t$ times the normal, the walk to the image is $2t$ times it. So $Q = P + 2t@n$.`,
      r`$P = (1, 0, 2)$, $@n = (1, 2, 2)$ and $t = -1$. What is the image?`,
      r`$(-1, -4, -2)$`,
      [[r`$(0, -2, 0)$`, r`That is the foot, only half the walk.`], [r`$(3, 4, 6)$`, r`$t$ is minus, so you take away.`]],
      r`$2t$ is minus 2. Take 2 times $(1, 2, 2)$ from P.`
    ),
    step(
      r`To get $t$: put P into the left side of $ax+by+cz+d = 0$, divide by $a^2+b^2+c^2$, and change the sign.`,
      r`What is the image of $(1, 2, 3)$ in the plane $x + y + z - 3 = 0$?`,
      r`$(-1, 0, 1)$`,
      [[r`$(0, 1, 2)$`, r`That is the foot. Go the same distance again.`], [r`$(3, 4, 5)$`, r`The sign of $t$ was not changed, so you walked away from the plane.`]],
      r`P gives $1+2+3-3 = 3$, and $a^2+b^2+c^2 = 3$. So $t = -1$.`
    )
  ),

  "cetlp-mirror-image-line": teaching(
    r`Mirror in a line: foot first, then $2F - P$. Backward: the middle is on the line, and PQ is at right angles to it.`,
    step(
      r`A line can be the mirror too. Find the foot F on the line, with a right angle. Then the image is again $Q = 2F - P$.`,
      r`$P = (1, 3, 2)$ and its foot on the line is $F = (2, 1, 0)$. What is the image?`,
      r`$(3, -1, -2)$`,
      [[r`$(0, 5, 4)$`, r`That is $2P - F$. Double the foot, not P.`], [r`$(\frac{3}{2}, 2, 1)$`, r`That is the middle of P and F. Go past F.`]],
      r`$Q = (2 \times 2 - 1, 2 \times 1 - 3, 2 \times 0 - 2)$.`,
      draw("The line is the mirror", { A: [0, 0], B: [6, 0], P: [2, 2], F: [2, 0], Q: [2, -2] }, [{ kind: "line", through: ["A", "B"], label: "line" }, side("P", "F", undefined, false), side("F", "Q"), angle("F", "B", "P")], { P: "P", F: "F", Q: "Q" })
    ),
    step(
      r`The mirror is the whole line, so reflect through the foot, not through any other point of the line. The foot comes from $@{PF}\cdot@d = 0$.`,
      r`What is the image of $(1, 2, 6)$ in the line $@r = \lambda(#i + #j + #k)$?`,
      r`$(5, 4, 0)$`,
      [[r`$(3, 3, 3)$`, r`That is the foot. The image is the same distance beyond it.`], [r`$(-1, -2, -6)$`, r`You reflected through the origin. Use the foot of P on the line.`]],
      r`The foot is $(\lambda, \lambda, \lambda)$ with $(\lambda-1) + (\lambda-2) + (\lambda-6) = 0$.`
    ),
    step(
      r`Backward questions give the image and hide a number. Then use this: the middle of P and Q lies on the line.`,
      r`The middle of $(a, 2, 1)$ and $(4, 4, 3)$ lies on $\frac{x-1}{2} = \frac{y-1}{2} = \frac{z-1}{1}$. What is $a$?`,
      r`2`,
      [[r`3`, r`3 is the $x$ of the middle point. Now solve $\frac{a+4}{2} = 3$.`], [r`$-1$`, r`Halve the sum to get the middle.`]],
      r`The middle is $(\frac{a+4}{2}, 3, 2)$. Its $y$ shows that each fraction equals 1.`
    ),
    step(
      r`With two unknowns, one fact may not be enough. Also use this: PQ is at right angles to the line, so $@{PQ}\cdot@d = 0$.`,
      r`$@{PQ} = (2, b-1, 4)$ and $@d = (1, 2, -2)$. What is $b$?`,
      r`4`,
      [[r`$-5$`, r`You added the parts. Multiply each by the matching part of $@d$ first.`], [r`$-4$`, r`The last product is $4 \times (-2)$, which is minus 8.`]],
      r`$2 + 2(b-1) - 8 = 0$.`
    )
  ),

  "cetlp-image-of-line-in-plane": teaching(
    r`Line parallel to the mirror plane: reflect one point, keep the same direction.`,
    step(
      r`A line is a point and a direction. It is parallel to a plane when its direction $@d$ is at right angles to the normal: $@d\cdot@n = 0$.`,
      r`Which direction is parallel to the plane $x + y - z = 4$?`,
      r`$(1, 1, 2)$`,
      [[r`$(1, 1, -1)$`, r`That is the normal. It stands straight out of the plane.`], [r`$(1, 1, 1)$`, r`Its dot product with the normal is 1, not 0.`]],
      r`Dot each choice with $(1, 1, -1)$ and look for 0.`
    ),
    step(
      r`Think of a level rod above a flat mirror. Its image is a level rod below, pointing the same way.`,
      r`A line with direction $(2, -1, 3)$ is parallel to the mirror plane. What is the direction of its image?`,
      r`$(2, -1, 3)$`,
      [[r`$(2, -1, -3)$`, r`Changing one sign tilts the line. Only its place changes.`], [r`The plane's normal`, r`The image stays parallel to the plane. It does not stand up.`]],
      r`The rod and its image never meet and never tilt.`,
      draw("A line and its image", { A: [0, 0], B: [7, 0], C: [1, 1.8], D: [5, 1.8], E: [1, -1.8], G: [5, -1.8] }, [{ kind: "line", through: ["A", "B"], label: "mirror" }, arrow("C", "D", "line"), { kind: "segment", from: "E", to: "G", label: "image", dash: true }])
    ),
    step(
      r`So only one point needs the mirror. Take a point of the line, find its image, and write a line there with the old direction.`,
      r`A parallel line has direction $(1, 1, -2)$ and the point $(2, 2, 2)$, whose image is $(0, 0, 0)$. What is the image line?`,
      r`$\frac{x}{1} = \frac{y}{1} = \frac{z}{-2}$`,
      [[r`$\frac{x-2}{1} = \frac{y-2}{1} = \frac{z-2}{-2}$`, r`That is the first line again. Use the image point.`], [r`$\frac{x-1}{1} = \frac{y-1}{1} = \frac{z-1}{-2}$`, r`That goes through the middle point, which lies on the plane.`]],
      r`Pick the point that lies on the new line. A parallel line keeps its direction after the mirror.`
    ),
    step(
      r`Some questions then want a plane that holds the image point Q and a given line. Both the line's direction and an arrow from the line to Q lie in that plane.`,
      r`The line goes through the origin O with direction $@d$. What is a normal of the plane holding it and Q?`,
      r`$@d \times @{OQ}$`,
      [[r`$@d\cdot@{OQ}$`, r`That is only a number. A normal needs a direction.`], [r`$@d$`, r`$@d$ lies inside the plane, so it cannot stand straight out of it.`]],
      r`You need an arrow at right angles to both $@d$ and $@{OQ}$.`
    )
  ),

  "cetlp-projection-onto-line": teaching(
    r`Shadow on a line: $\dfrac{|@{AB}\cdot@d|}{|@d|}$.`,
    step(
      r`Shine light straight down on a line. The shadow of the segment AB is its projection. Its length is AB times cos of the angle AB makes with the line.`,
      r`AB is 10 long and makes $60^\circ$ with the line. How long is the shadow?`,
      r`5`,
      [[r`10`, r`The shadow is 10 only when AB lies along the line.`], [r`$5\sqrt{3}$`, r`That uses sin, which gives the height. The shadow uses cos.`]],
      r`$10 \times \cos 60^\circ$.`,
      draw("The shadow of AB", { A: [0, 0], B: [5, 8.66], F: [5, 0], X: [9, 0] }, [{ kind: "line", through: ["A", "X"], label: "line" }, arrow("A", "B"), side("B", "F"), angle("A", "X", "B", "60°"), angle("F", "X", "B")], { A: "A", B: "B" })
    ),
    step(
      r`With points, there is no angle to read. Start with the arrow $@{AB}$: the point B take away the point A.`,
      r`$A(1, 0, 2)$ and $B(4, 2, 1)$. What is $@{AB}$?`,
      r`$(3, 2, -1)$`,
      [[r`$(5, 2, 3)$`, r`You added the points. Take A away from B.`], [r`$(-3, -2, 1)$`, r`That is BA. The end point comes first.`]],
      r`Take each part of A from the same part of B.`
    ),
    step(
      r`Then dot it with the line's direction $@d$, and divide by the length of $@d$: square its parts, add, take the root. That is AB times cos of the angle again.`,
      r`$@{AB} = (3, 2, -1)$ and $@d = (2, 1, 2)$. How long is the projection?`,
      r`2`,
      [[r`6`, r`6 is the dot product. Divide by $|@d|$.`], [r`$\frac{2}{3}$`, r`You divided by $|@d|^2 = 9$. Divide by $|@d| = 3$.`]],
      r`The dot product is $6 + 2 - 2 = 6$, and $|@d| = \sqrt{4+1+4}$.`
    ),
    step(
      r`A length is never minus. If the dot product comes out minus, drop the sign. The direction of a line is also called its direction ratios.`,
      r`$A(2, 1, 0)$, $B(1, 0, 2)$. How long is the projection of AB on a line with direction ratios $(2, 2, 1)$?`,
      r`$\frac{2}{3}$`,
      [[r`$\frac{10}{3}$`, r`You added the points. $@{AB}$ is B take away A.`], [r`$\frac{2}{9}$`, r`You divided by $|@d|^2 = 9$. Divide by $|@d|$.`]],
      r`Find $@{AB}$ first. Then dot it with $(2, 2, 1)$ and divide by the length of $(2, 2, 1)$.`
    )
  ),

  "cetlp-projection-onto-plane": teaching(
    r`Shadow on a plane: take the square of the normal part from $|@{AB}|^2$, then take the root.`,
    step(
      r`On a flat floor with light straight down, AB splits into two parts at right angles: the shadow, and the rise along the normal. Pythagoras joins them.`,
      r`AB is 5 long and its part along the normal is 3. How long is the shadow?`,
      r`4`,
      [[r`2`, r`Parts at a right angle do not subtract as lengths. Use their squares.`], [r`3`, r`3 is the rise. The shadow is the other part.`]],
      r`Shadow squared is $5^2 - 3^2$.`,
      draw("Shadow and rise", { A: [0, 0], B: [4, 3], F: [4, 0], X: [6, 0] }, [{ kind: "line", through: ["A", "X"], label: "plane" }, arrow("A", "B", "AB"), side("B", "F"), angle("F", "A", "B")], { A: "A", B: "B" })
    ),
    step(
      r`The part along the normal $@n$ is the same kind of shadow as on a line: $\dfrac{|@{AB}\cdot@n|}{|@n|}$.`,
      r`$@{AB} = (1, 2, 3)$ and $@n = (1, 1, 1)$. What is the part along the normal?`,
      r`$\dfrac{6}{\sqrt{3}}$`,
      [[r`6`, r`6 is only the dot product. Divide by $|@n|$.`], [r`2`, r`You divided by 3. The length of $@n$ is $\sqrt{3}$.`]],
      r`The dot product is 6, and $|@n| = \sqrt{1+1+1}$.`
    ),
    step(
      r`Now take that square away from the square of AB. The root of what is left is the shadow on the plane.`,
      r`$|@{AB}|^2 = 14$ and the square of the normal part is 12. How long is the projection on the plane?`,
      r`$\sqrt{2}$`,
      [[r`2`, r`That is the square of the shadow. Take the root.`], [r`$\sqrt{14} - \sqrt{12}$`, r`Subtract the squares first, then take one root.`]],
      r`$14 - 12$ is the shadow squared.`
    ),
    step(
      r`Do it all in order: $@{AB}$, its square, the normal part, its square, subtract, root.`,
      r`$A(1, 2, 3)$, $B(3, 2, 3)$. How long is the projection of AB on $x + y + z = 5$?`,
      r`$\sqrt{\dfrac{8}{3}}$`,
      [[r`$\dfrac{2}{\sqrt{3}}$`, r`That is the part along the normal. Take its square from $|@{AB}|^2$.`], [r`$\dfrac{8}{3}$`, r`That is the square of the shadow. Take the root.`]],
      r`$@{AB} = (2, 0, 0)$. Find its part along $(1, 1, 1)$, then use the two squares.`
    )
  ),
};
