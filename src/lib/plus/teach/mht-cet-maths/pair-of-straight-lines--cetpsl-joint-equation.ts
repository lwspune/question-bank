import { step, teaching } from "../core";
import { draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Pair of Straight Lines: Joint Equation. */
export const TEACH: TeachSet = {
  "cetpsl-joint-equation-as-a-product": teaching(
    r`Write each line with 0 on the right, then multiply the two.`,
    step(
      r`Write two lines as $L_1 = 0$ and $L_2 = 0$. A product is 0 when either part is 0. So $L_1 \times L_2 = 0$ holds on both lines: it is their joint equation.`,
      r`What is the joint equation of $x - y = 0$ and $x + y = 0$?`,
      r`$x^2 - y^2 = 0$`,
      [[r`$2x = 0$`, r`You added the lines. Multiply them.`], [r`$x^2 + y^2 = 0$`, r`$(x - y)(x + y)$ has a minus in the middle.`]],
      r`Multiply $(x - y)$ by $(x + y)$.`,
      draw("Two lines as one equation", { A: [-3, -3], B: [3, 3], C: [-3, 3], D: [3, -3] }, [side("A", "B"), side("C", "D")], { A: "", B: "", C: "", D: "" })
    ),
    step(
      r`For lines through a point, first write each line and bring all to one side. A line parallel to the $x$ axis is $y =$ a number. One parallel to the $y$ axis is $x =$ a number.`,
      r`Joint equation of the two lines through $(2, 1)$ parallel to the axes?`,
      r`$(x - 2)(y - 1) = 0$`,
      [[r`$(x - 1)(y - 2) = 0$`, r`The two coordinates are swapped.`], [r`$(x - 2) + (y - 1) = 0$`, r`A sum gives one slanting line. Multiply.`]],
      r`The line parallel to the $x$ axis keeps the $y$ value of $(2, 1)$.`
    ),
    step(
      r`Through the origin, the lines are $y = m_1x$ and $y = m_2x$. The slope $m$ is $\tan$ of the angle with the $x$ axis, not with the $y$ axis.`,
      r`Two lines through the origin make $60^\circ$ with the $y$ axis. What is their joint equation?`,
      r`$x^2 - 3y^2 = 0$`,
      [[r`$3x^2 - y^2 = 0$`, r`That uses $60^\circ$ from the $x$ axis.`], [r`$x^2 + 3y^2 = 0$`, r`The slopes have opposite signs, so the middle sign is minus.`]],
      r`They make $30^\circ$ with the $x$ axis, so $y = \pm\frac{x}{\sqrt{3}}$.`
    ),
    step(
      r`Bisectors of $x = p$ and $y = q$ pass through $(p, q)$ with slopes 1 and $-1$. Write both, then multiply.`,
      r`Which gives the bisectors of the angles between $x = 2$ and $y = 3$?`,
      r`$(x - y + 1)(x + y - 5) = 0$`,
      [[r`$(x - 2)(y - 3) = 0$`, r`That is the two given lines themselves.`], [r`$(x - y - 1)(x + y - 5) = 0$`, r`Put $(2, 3)$ in the first bracket: it must give 0.`]],
      r`A line through $(p, q)$ with slope $m$ is $y - q = m(x - p)$.`
    )
  ),

  "cetpsl-factorising-a-pair": teaching(
    r`Factorise into two brackets: each bracket put to 0 is one line.`,
    step(
      r`To get the lines back, factorise. In $x^2 + 7xy + 12y^2$, find two numbers that add to 7 and multiply to 12: 3 and 4. So it is $(x + 3y)(x + 4y)$.`,
      r`Which lines are $x^2 + 5xy + 6y^2 = 0$?`,
      r`$x + 2y = 0$ and $x + 3y = 0$`,
      [[r`$x - 2y = 0$ and $x - 3y = 0$`, r`Those give $-5xy$ in the middle.`], [r`$x + y = 0$ and $x + 6y = 0$`, r`Those give $7xy$ in the middle.`]],
      r`List the pairs that multiply to 6, then pick the pair that adds to 5.`
    ),
    step(
      r`With $x$, $y$ and a number as well, take terms in pairs. Pull out what each pair shares.`,
      r`Which lines are $xy + 3x + 2y + 6 = 0$?`,
      r`$x = -2$ and $y = -3$`,
      [[r`$x = -3$ and $y = -2$`, r`Open $(x + 3)(y + 2)$: you get $2x + 3y$.`], [r`$x = 2$ and $y = 3$`, r`A bracket like $x + 2 = 0$ gives a minus value.`]],
      r`$x(y + 3) + 2(y + 3)$.`
    ),
    step(
      r`With $x^2$ and $y^2$ and no $xy$, make full squares like $(x - 3)^2$. Then use $A^2 - B^2 = (A - B)(A + B)$.`,
      r`How does $x^2 - 6x + 9 - y^2 = 0$ split?`,
      r`$(x - y - 3)(x + y - 3) = 0$`,
      [[r`$(x - y - 3)(x + y + 3) = 0$`, r`Both brackets come from $x - 3$.`], [r`$(x - y - 9)(x + y - 9) = 0$`, r`$x^2 - 6x + 9$ is $(x - 3)^2$.`]],
      r`It is $(x - 3)^2 - y^2$.`
    ),
    step(
      r`If one line of a pair is given, its points must fit the pair. Take $x$ or $y$ from the line and put it in.`,
      r`One line of $x^2 + kxy + 2y^2 = 0$ is $x + y = 0$. What is $k$?`,
      r`3`,
      [[r`$-3$`, r`Put $x = -y$: the middle term is $-ky^2$.`], [r`1`, r`$(-y)^2$ is plus $y^2$, not minus $y^2$.`]],
      r`Put $x = -y$.`
    )
  ),

  "cetpsl-triangle-formed-with-a-third-line": teaching(
    r`Split the pair, cut each line with the third line, then use the three corners.`,
    step(
      r`A pair through the origin and a third line make a triangle. One corner is the origin. The other two are where each line of the pair meets the third line.`,
      r`For $x^2 - y^2 = 0$ and $y = 2$, which are the other two corners?`,
      r`$(2, 2)$ and $(-2, 2)$`,
      [[r`$(2, 2)$ and $(2, -2)$`, r`Both must lie on $y = 2$.`], [r`$(4, 2)$ and $(-4, 2)$`, r`Put $y = 2$: $x^2 = 4$, so take the root.`]],
      r`The lines are $y = x$ and $y = -x$.`,
      draw("A pair and a third line", { O: [0, 0], A: [3, 3], B: [-3, 3] }, [side("O", "A"), side("O", "B"), side("A", "B")], { O: "O", A: "", B: "" })
    ),
    step(
      r`The centroid is the average of the three corners: add the $x$ values and divide by 3, then the same for $y$.`,
      r`What is the centroid of $(0, 0)$, $(6, 6)$ and $(6, -6)$?`,
      r`$(4, 0)$`,
      [[r`$(6, 0)$`, r`You averaged only two corners. Count the origin.`], [r`$(12, 0)$`, r`That is the sum. Divide by 3.`]],
      r`Divide both totals by 3.`
    ),
    step(
      r`A median from the origin goes to the midpoint of the other side. Put the third line into the pair. The two roots of $ax^2 + bx + c = 0$ add to $-\frac{b}{a}$. Half of that is the midpoint, with no solving.`,
      r`The corners' $x$ values come from $2x^2 - 12x + 5 = 0$. What is $x$ at the midpoint?`,
      r`3`,
      [[r`6`, r`That is the sum of the roots. Halve it.`], [r`$-3$`, r`The sum of the roots is $-\frac{b}{a}$, here plus 6.`]],
      r`The sum of the roots is $\dfrac{12}{2}$.`
    ),
    step(
      r`The circumcentre is the centre of the circle through all three corners. With a right angle, as between the two axes, it is the midpoint of the longest side.`,
      r`Where is the circumcentre of the triangle made by $xy = 0$ and $x + y = 4$?`,
      r`$(2, 2)$`,
      [[r`$(0, 0)$`, r`That is the right angle corner, not the centre.`], [r`$(\frac{4}{3}, \frac{4}{3})$`, r`That is the centroid.`]],
      r`The corners are $(0, 0)$, $(4, 0)$ and $(0, 4)$.`
    )
  ),
};
