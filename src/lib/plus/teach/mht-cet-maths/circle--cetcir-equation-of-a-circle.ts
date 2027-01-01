import { step, teaching } from "../core";
import { angle, draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Circle: Equation of a Circle. */
export const TEACH: TeachSet = {
  "cetcir-centre-radius-and-general-form": teaching(
    r`$x^2 + y^2 + 2gx + 2fy + c = 0$: centre $(-g, -f)$, radius $\sqrt{g^2 + f^2 - c}$.`,
    step(
      r`A circle is every point at one distance $r$ from a centre $(h, k)$. The distance formula, squared, gives $(x - h)^2 + (y - k)^2 = r^2$.`,
      r`What are the centre and radius of $(x - 2)^2 + (y + 3)^2 = 16$?`,
      r`$(2, -3)$ and $4$`,
      [[r`$(-2, 3)$ and $4$`, r`The centre makes each bracket zero. The signs flip.`], [r`$(2, -3)$ and $16$`, r`16 is $r^2$, not $r$.`]],
      r`Which $x$ and $y$ make the two brackets zero?`,
      draw("A circle with centre (h, k) and radius r", { C: [2, 2], P: [4.4, 3.8] }, [{ kind: "circle", center: "C", r: 3 }, side("C", "P", "r", false)], { C: "(h, k)" })
    ),
    step(
      r`Opened out it is $x^2 + y^2 + 2gx + 2fy + c = 0$. Halve the numbers with $x$ and $y$ and flip their signs to get the centre. Then $r = \sqrt{g^2 + f^2 - c}$.`,
      r`Centre and radius of $x^2 + y^2 - 6x + 4y - 12 = 0$?`,
      r`$(3, -2)$ and $5$`,
      [[r`$(-3, 2)$ and $5$`, r`The centre is $(-g, -f)$. Flip both signs.`], [r`$(3, -2)$ and $1$`, r`$c$ is minus 12, so $-c$ adds 12.`]],
      r`$g = -3$, $f = 2$, $c = -12$.`
    ),
    step(
      r`This works only when $x^2$ and $y^2$ have the number 1. If both carry another number, divide the whole equation by it first.`,
      r`What is the radius of $3x^2 + 3y^2 - 12x + 6y - 12 = 0$?`,
      r`$3$`,
      [[r`$\sqrt{57}$`, r`You did not divide by 3 first.`], [r`$1$`, r`$c$ is minus 4 after dividing, so add 4 under the root.`]],
      r`Divide by 3: $x^2 + y^2 - 4x + 2y - 4 = 0$.`
    ),
    step(
      r`To build a circle, find the centre first. All points on the circle are equally far from it. Set two such distances, squared, equal.`,
      r`The centre is on the x axis. The circle passes through $(1, 3)$ and $(5, 1)$. Where is the centre?`,
      r`$(2, 0)$`,
      [[r`$(3, 0)$`, r`3 is only the middle of 1 and 5. The heights differ, so check both distances.`], [r`$(-2, 0)$`, r`Open the brackets again. The $-2a$ and $-10a$ signs matter.`]],
      r`Call it $(a, 0)$. Then $(a - 1)^2 + 9 = (a - 5)^2 + 1$.`
    )
  ),

  "cetcir-diameter-form": teaching(
    r`Ends of a diameter: $(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0$.`,
    step(
      r`Let $AB$ be a diameter and $P$ any other point on the circle. Then the arrows from $P$ to $A$ and to $B$ have a fixed angle between them.`,
      r`What is angle $APB$?`,
      r`$90^\circ$`,
      [[r`$180^\circ$`, r`That is the angle at the centre, on the straight line $AB$.`], [r`$60^\circ$`, r`It would then change the triangle's shape. Think of the half circle rule.`]],
      r`An angle in a half circle always has the same size.`,
      draw("A point P on the circle with diameter AB", { O: [0, 0], A: [-3, 0], B: [3, 0], P: [1.5, 2.598] }, [{ kind: "circle", center: "O", r: 3 }, side("A", "B", undefined, false), side("P", "A", undefined, false), side("P", "B", undefined, false)], { A: "A", B: "B", P: "P" })
    ),
    step(
      r`Right angle means dot product 0. For $P(x, y)$ this gives $(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0$. You need no centre and no radius.`,
      r`Which is the circle with diameter ends $(2, 3)$ and $(4, -1)$?`,
      r`$(x - 2)(x - 4) + (y - 3)(y + 1) = 0$`,
      [[r`$(x - 2)(x - 3) + (y - 4)(y + 1) = 0$`, r`Keep the two $x$ values in the $x$ brackets.`], [r`$(x + 2)(x + 4) + (y + 3)(y - 1) = 0$`, r`Each bracket is $x$ minus the value.`]],
      r`The $x$ values are 2 and 4. The $y$ values are 3 and $-1$.`
    ),
    step(
      r`Opened out, it needs only the sum and product of the $x$ values, and of the $y$ values. So if they are roots of quadratics, you need not solve them.`,
      r`The $x$ values of A and B are roots of $x^2 - 4x + 1 = 0$. The $y$ values are roots of $y^2 - 6y + 2 = 0$. Circle on AB?`,
      r`$x^2 + y^2 - 4x - 6y + 3 = 0$`,
      [[r`$x^2 + y^2 + 4x + 6y + 3 = 0$`, r`The $x$ term is minus the sum of the roots, and the sum is 4.`], [r`$x^2 + y^2 - 4x - 6y + 2 = 0$`, r`The constant takes both products.`]],
      r`Sums are 4 and 6. Products are 1 and 2.`
    )
  ),

  "cetcir-parametric-form": teaching(
    r`A point on the circle: $x = h + r\cos\theta$, $y = k + r\sin\theta$.`,
    step(
      r`Start at the centre $(h, k)$. Walk a length $r$ at angle $\theta$. You go $r\cos\theta$ across and $r\sin\theta$ up, so you land on the circle.`,
      r`Centre $(2, 1)$, radius 3. Which point is at $\theta = 90^\circ$?`,
      r`$(2, 4)$`,
      [[r`$(5, 1)$`, r`That is $\theta = 0^\circ$. At $90^\circ$ you go straight up.`], [r`$(0, 3)$`, r`You left out the centre. Add it to both.`]],
      r`$x = 2 + 3\cos 90^\circ$ and $y = 1 + 3\sin 90^\circ$.`,
      draw("From the centre, a step of r at angle θ", { C: [0, 0], P: [2.4, 1.8], F: [2.4, 0] }, [{ kind: "circle", center: "C", r: 3 }, side("C", "P", "r", false), side("C", "F"), side("F", "P"), angle("C", "F", "P", "θ")], { C: "(h, k)", P: "P" })
    ),
    step(
      r`From a general equation, find the centre and radius first. Then write both lines: cos goes with $x$, sin goes with $y$.`,
      r`Parametric form of $x^2 + y^2 - 2x + 6y - 6 = 0$?`,
      r`$x = 1 + 4\cos\theta$, $y = -3 + 4\sin\theta$`,
      [[r`$x = -1 + 4\cos\theta$, $y = 3 + 4\sin\theta$`, r`The centre is $(-g, -f)$. Both signs are wrong here.`], [r`$x = 1 + 16\cos\theta$, $y = -3 + 16\sin\theta$`, r`You used $r^2$. Take the square root.`]],
      r`Here $g = -1$, $f = 3$, and $r^2 = 1 + 9 + 6$.`
    ),
    step(
      r`To find the point for a given $\theta$, put it in. Watch the signs: past $90^\circ$, cos is minus.`,
      r`Centre $(1, -2)$, radius 2. Which point is at $\theta = 120^\circ$?`,
      r`$(0, -2 + \sqrt{3})$`,
      [[r`$(2, -2 + \sqrt{3})$`, r`$\cos 120^\circ$ is minus a half.`], [r`$(-1, \sqrt{3})$`, r`You left out the centre.`]],
      r`$\cos 120^\circ = -\frac{1}{2}$ and $\sin 120^\circ = \frac{\sqrt{3}}{2}$.`
    )
  ),

  "cetcir-points-on-a-circle-as-roots": teaching(
    r`Put $(t, \frac{k}{t})$ into the circle. You get a degree 4 equation, and the product of its roots is $k^2$.`,
    step(
      r`Points of the shape $\left(t, \frac{1}{t}\right)$ lie on a circle. Put $x = t$ and $y = \frac{1}{t}$ into its equation. Then multiply every term by $t^2$.`,
      r`For the circle $x^2 + y^2 + 4x - 3 = 0$, what do you get?`,
      r`$t^4 + 4t^3 - 3t^2 + 1 = 0$`,
      [[r`$t^4 + 4t^3 - 3t^2 = 0$`, r`$\frac{1}{t^2}$ times $t^2$ leaves 1.`], [r`$t^4 + 4t - 2 = 0$`, r`Multiply $4t$ and $-3$ by $t^2$ too.`]],
      r`Start with $t^2 + \frac{1}{t^2} + 4t - 3 = 0$.`
    ),
    step(
      r`Each point on the circle gives one root, so four points give the four roots. For $t^4 + \ldots + d = 0$, the product of the four roots is $d$.`,
      r`In $m^4 + 2gm^3 + cm^2 + 2fm + 1 = 0$, what is the product of the roots?`,
      r`$1$`,
      [[r`$-1$`, r`That sign rule is for degree 3. For degree 4 the sign stays.`], [r`$c$`, r`$c$ stands with $m^2$. Take the last term.`]],
      r`Look at the term with no $m$.`
    ),
    step(
      r`If the points have another number on top, only the last term changes. Put them in and see what is left at the end.`,
      r`Four points $\left(t, \frac{3}{t}\right)$ lie on a circle. What is the product of the four $t$?`,
      r`$9$`,
      [[r`$3$`, r`The 3 is squared when you put it in $y^2$.`], [r`$1$`, r`That is for $\left(t, \frac{1}{t}\right)$. Here the top is 3.`]],
      r`$y^2 = \frac{9}{t^2}$. Multiply by $t^2$.`
    )
  ),
};
