import { step, teaching } from "../core";
import { draw } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Complex Numbers: Locus in the Argand Plane. */
export const TEACH: TeachSet = {
  "cetcn-circle-from-modulus-condition": teaching(
    r`$|z - a| = r$ is a circle with centre $a$ and radius $r$. Read the centre with a minus in the formula.`,
    step(
      r`$|z - a|$ is the distance from $z$ to the point $a$. If that distance stays $r$, then $z$ goes round a circle: centre $a$, radius $r$.`,
      r`$|z - 3i| = 2$. What are the centre and radius?`,
      r`$(0, 3)$, radius 2`,
      [[r`$(3, 0)$, radius 2`, r`$3i$ is 3 steps up, not 3 steps to the side.`], [r`$(0, -3)$, radius 2`, r`The minus is already in $z - a$. Do not change the sign again.`]],
      r`Compare with $|z - a|$. What is taken away from $z$?`,
      draw("z keeps a fixed distance from a", { A: [3, 2], Z: [5, 2] }, [{ kind: "circle", center: "A", r: 2 }, { kind: "segment", from: "A", to: "Z", label: "r" }], { A: "a", Z: "z" })
    ),
    step(
      r`With a plus, turn it into a minus first: $|z + 1| = |z - (-1)|$. So the centre is at $-1$.`,
      r`What is the centre of $|z + 2 - i| = 4$?`,
      r`$(-2, 1)$`,
      [[r`$(2, -1)$`, r`Those are the signs as written. Each one turns over.`], [r`$(-2, -1)$`, r`Check the sign of the $i$ part too.`]],
      r`Write $z + 2 - i$ as $z$ minus a bracket. What goes in the bracket?`
    ),
    step(
      r`A number in front of $z$ must be removed first. Divide the whole equation by it.`,
      r`$|2z - 6| = 8$. What is the circle?`,
      r`$(3, 0)$, radius 4`,
      [[r`$(6, 0)$, radius 8`, r`Divide by 2 first, so that $z$ stands alone.`], [r`$(3, 0)$, radius 8`, r`The right side is divided by 2 as well.`]],
      r`$|2z - 6| = 2|z - 3|$.`
    ),
    step(
      r`$\left|\frac{z - a}{z - b}\right| = k$, with $k$ not 1, is also a circle. Put $z = x + iy$ and square. For $k = \sqrt{3}$ with $i$ and $-i$: $x^2 + (y + 1)^2 = 3[x^2 + (y - 1)^2]$. Then complete the square.`,
      r`$\left|\frac{z + i}{z - i}\right| = \sqrt{3}$ becomes $x^2 + y^2 - 4y + 1 = 0$. What is the circle?`,
      r`$(0, 2)$, radius $\sqrt{3}$`,
      [[r`$(0, -2)$, radius $\sqrt{3}$`, r`Check the sign. The equation has $-4y$, not $+4y$.`], [r`$(0, 2)$, radius 3`, r`3 is the radius squared.`]],
      r`Write $y^2 - 4y$ as a square minus 4. Then move the numbers right.`
    )
  ),

  "cetcn-perpendicular-bisector-and-lines": teaching(
    r`Equal distances from $a$ and $b$: the line that cuts $ab$ in half at a right angle.`,
    step(
      r`$|z - a| = |z - b|$ says $z$ is equally far from $a$ and $b$. All such points lie on a straight line: it halves the join of $a$ and $b$ at $90^\circ$.`,
      r`What is $|z - 2| = |z - 6|$?`,
      r`The line $x = 4$`,
      [[r`The line $y = 4$`, r`Try the point $(0, 4)$. It is much nearer to 2 than to 6.`], [r`A circle with centre 4`, r`$4 + 100i$ also works, very far from 4. So it is no circle about 4.`]],
      r`Which points are as far from 2 as from 6? Start on the x axis.`,
      draw("Equally far from a and b", { A: [0, 0], B: [4, 2], M: [2, 1], P: [1, 3] }, [{ kind: "segment", from: "A", to: "B", dash: true }, { kind: "line", through: ["M", "P"] }, { kind: "segment", from: "P", to: "A" }, { kind: "segment", from: "P", to: "B" }], { A: "a", B: "b", M: "", P: "z" })
    ),
    step(
      r`In algebra, put $z = x + iy$ and square both sides. $x^2$ and $y^2$ cancel, so a line is left.`,
      r`What is $|z - 2| = |z + 2i|$?`,
      r`The line $y = -x$`,
      [[r`The line $y = x$`, r`Try $1 + i$. It is $\sqrt{2}$ from 2 but $\sqrt{10}$ from $-2i$.`], [r`A circle`, r`$x^2$ and $y^2$ appear on both sides and cancel.`]],
      r`$(x - 2)^2 + y^2 = x^2 + (y + 2)^2$.`
    ),
    step(
      r`A fraction equal to 1 says the same thing: top length $=$ bottom length. So it is a line. With any other number it is a circle.`,
      r`What is $\left|\dfrac{z - 4i}{z + 4i}\right| = 1$?`,
      r`The x axis`,
      [[r`The y axis`, r`That line joins $4i$ and $-4i$. You need the line that cuts it in half.`], [r`A circle with radius 1`, r`The 1 is not a radius. It says two distances are equal.`]],
      r`Write top length $=$ bottom length. Which two points are these from?`
    ),
    step(
      r`$|z - a| - |z - b|$ is a difference of distances. If it equals the whole gap from $a$ to $b$, then $z$ is on their line, outside the gap.`,
      r`Where is $z$ if $|z + 2| - |z - 2| = 4$?`,
      r`On the x axis, $x \ge 2$`,
      [[r`On the x axis, $x \le -2$`, r`Try $z = -5$: $3 - 7$ is minus 4.`], [r`On the y axis`, r`There both distances are equal, so the difference is 0.`]],
      r`Try $z = 5$ and $z = -5$.`
    )
  ),

  "cetcn-real-part-of-a-quotient-is-zero": teaching(
    r`Purely imaginary: rationalise, put the real part $= 0$, then complete the square.`,
    step(
      r`A fraction is purely imaginary when its real part is 0. Multiply top and bottom by the conjugate of the bottom (change the sign of its $i$ part). The bottom is then a positive number, so only the top matters.`,
      r`What is the real part of $(x - 1 + iy)(x + 1 - iy)$?`,
      r`$x^2 - 1 + y^2$`,
      [[r`$x^2 - 1 - y^2$`, r`$iy \times (-iy)$ is plus $y^2$.`], [r`$x^2 + 1 + y^2$`, r`$-1 \times 1$ is minus 1.`]],
      r`Keep only the products that have no $i$, or have $i$ twice.`
    ),
    step(
      r`With a number in front of $z$ at the bottom, its conjugate keeps that number: the conjugate of $2z + 1$ is $(2x + 1) - 2iy$.`,
      r`In $\dfrac{z - 3}{2z + 1}$, multiply top and bottom by this conjugate. What is the real part of the new top?`,
      r`$(x - 3)(2x + 1) + 2y^2$`,
      [[r`$(x - 3)(2x + 1) - 2y^2$`, r`$iy \times (-2iy)$ is plus $2y^2$.`], [r`$(x - 3)(2x + 1) + y^2$`, r`The conjugate has $-2iy$, not $-iy$.`]],
      r`Multiply $(x - 3) + iy$ by $(2x + 1) - 2iy$.`
    ),
    step(
      r`Set it to 0. This gives a circle. Make the numbers in front of $x^2$ and $y^2$ equal to 1, then complete the square for the radius.`,
      r`What is the radius of $2x^2 + 2y^2 - 4x - 6 = 0$?`,
      r`2`,
      [[r`4`, r`4 is the radius squared.`], [r`$\sqrt{3}$`, r`Completing $(x - 1)^2$ adds 1 to the right side too.`]],
      r`Divide by 2: $x^2 - 2x + y^2 = 3$.`
    )
  ),

  "cetcn-greatest-and-least-modulus-on-a-disc": teaching(
    r`Greatest $= |a| + r$, least $= |a| - r$ when 0 is outside. The gap is $2r$.`,
    step(
      r`$|z - a| \le r$ is a filled circle. $|z|$ is the distance from 0. Go along the line from 0 through the centre: the far edge is $r$ past the centre, the near edge is $r$ before it.`,
      r`$|z - 5| \le 2$. What is the greatest $|z|$?`,
      r`7`,
      [[r`5`, r`That is the distance to the centre. You can go further.`], [r`3`, r`3 is the nearest point, not the farthest.`]],
      r`Start at 0, go to the centre, then go on by the radius.`,
      draw("Nearest and farthest points from 0", { O: [0, 0], A: [5, 0], N: [3, 0], F: [7, 0] }, [{ kind: "circle", center: "A", r: 2 }, { kind: "segment", from: "O", to: "F" }], { O: "0", A: "a", N: "near", F: "far" })
    ),
    step(
      r`When the centre is off the axes, first find its distance from 0, $|a|$. Then add or take away $r$.`,
      r`$|z - 3 - 4i| \le 2$. What is the least $|z|$?`,
      r`3`,
      [[r`7`, r`That is the greatest. Take the radius away.`], [r`1`, r`The distance to $(3, 4)$ is 5, not 3.`]],
      r`$|3 + 4i| = 5$.`
    ),
    step(
      r`Greatest minus least is $2r$, the width of the circle, when 0 is outside it. You need not find $|a|$ at all.`,
      r`$|z - 3 + i| \le 1$. What is greatest $|z|$ minus least $|z|$?`,
      r`2`,
      [[r`$2\sqrt{10}$`, r`That is twice the distance to the centre. The gap is twice the radius.`], [r`1`, r`That is one radius. Go from the near edge to the far edge.`]],
      r`How wide is the circle?`
    ),
    step(
      r`For $|z - b|$, measure from $b$ in place of 0: distance from $b$ to the centre, plus or minus $r$.`,
      r`$|z - 4 - 5i| \le 2$. What is the greatest $|z - 1 - i|$?`,
      r`7`,
      [[r`5`, r`That is only the distance to the centre.`], [r`9`, r`You added 3, 4 and 2. Find the straight distance first.`]],
      r`From $(1, 1)$ to $(4, 5)$ is 3 across and 4 up.`
    )
  ),
};
