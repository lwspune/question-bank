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
      r`To build a circle, find the centre. Two diameters cross there. Or, if it lies on a known line, write it with one letter and set its squared distances to two circle points equal.`,
      r`The centre is on the line $y = x + 1$. The circle passes through $(1, 3)$ and $(5, 1)$. Where is the centre?`,
      r`$(5, 6)$`,
      [[r`$(3, 4)$`, r`3 is only the middle of 1 and 5. Check its distance to both points.`], [r`$(-5, -4)$`, r`Check the signs when you open the brackets.`]],
      r`Call it $(a, a + 1)$. Then $(a - 1)^2 + (a - 2)^2 = (a - 5)^2 + a^2$.`
    )
  ),

  "cetcir-diameter-form": teaching(
    r`Ends of a diameter: $(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0$.`,
    step(
      r`Let $AB$ be a diameter and $P$ any other point on the circle. Join $P$ to $A$ and to $B$. The angle at $P$ is the same wherever $P$ sits.`,
      r`What is angle $APB$?`,
      r`$90^\circ$`,
      [[r`$180^\circ$`, r`That is the angle at the centre, on the straight line $AB$.`], [r`$60^\circ$`, r`$60^\circ$ belongs to a shorter chord. Here $AB$ is a diameter.`]],
      r`The angle at $P$ is half the angle that $AB$ makes at the centre.`,
      draw("A point P on the circle with diameter AB", { O: [0, 0], A: [-3, 0], B: [3, 0], P: [1.5, 2.598] }, [{ kind: "circle", center: "O", r: 3 }, side("A", "B", undefined, false), side("P", "A", undefined, false), side("P", "B", undefined, false)], { A: "A", B: "B", P: "P" })
    ),
    step(
      r`Take $A(x_1, y_1)$, $B(x_2, y_2)$, $P(x, y)$. Right angle at $P$, so $PA^2 + PB^2 = AB^2$. This simplifies to $(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0$.`,
      r`Which is the circle with diameter ends $(2, 3)$ and $(4, -1)$?`,
      r`$(x - 2)(x - 4) + (y - 3)(y + 1) = 0$`,
      [[r`$(x - 2)(x - 3) + (y - 4)(y + 1) = 0$`, r`Keep the two $x$ values in the $x$ brackets.`], [r`$(x + 2)(x + 4) + (y + 3)(y - 1) = 0$`, r`Each bracket is $x$ minus the value.`]],
      r`The $x$ values are 2 and 4. The $y$ values are 3 and $-1$.`
    ),
    step(
      r`Open the $x$ brackets: $x^2$, minus (sum) times $x$, plus the product. The $y$ brackets work the same way. So for roots of quadratics, you need not solve them.`,
      r`The $x$ values of A and B are roots of $x^2 - 4x + 1 = 0$. The $y$ values are roots of $y^2 - 6y + 2 = 0$. Circle on AB?`,
      r`$x^2 + y^2 - 4x - 6y + 3 = 0$`,
      [[r`$x^2 + y^2 + 4x + 6y + 3 = 0$`, r`The $x$ term is minus the sum of the roots, and the sum is 4.`], [r`$x^2 + y^2 - 4x - 6y + 2 = 0$`, r`The constant takes both products.`]],
      r`Sums are 4 and 6. Products are 1 and 2.`
    )
  ),

  "cetcir-parametric-form": teaching(
    r`A point on the circle: $x = h + r\cos\theta$, $y = k + r\sin\theta$.`,
    step(
      r`Start at the centre $(h, k)$. Walk a length $r$, at angle $\theta$ to the x direction. You go $r\cos\theta$ across and $r\sin\theta$ up, so you land on the circle.`,
      r`Centre $(2, 1)$, radius 3. Which point is at $\theta = 90^\circ$?`,
      r`$(2, 4)$`,
      [[r`$(5, 1)$`, r`That is $\theta = 0^\circ$. At $90^\circ$ you go straight up.`], [r`$(0, 3)$`, r`You left out the centre. Add it to both.`]],
      r`$x = 2 + 3\cos 90^\circ$ and $y = 1 + 3\sin 90^\circ$.`,
      draw("From the centre, a step of r at angle θ", { C: [0, 0], P: [2.4, 1.8], F: [2.4, 0] }, [{ kind: "circle", center: "C", r: 3 }, side("C", "P", "r", false), side("C", "F"), side("F", "P"), angle("C", "F", "P", "θ")], { C: "(h, k)", P: "P" })
    ),
    step(
      r`The parametric form is $x = h + r\cos\theta$, $y = k + r\sin\theta$. From a general equation, find the centre $(h, k)$ and radius $r$ first.`,
      r`Parametric form of $x^2 + y^2 - 2x + 6y - 6 = 0$?`,
      r`$x = 1 + 4\cos\theta$, $y = -3 + 4\sin\theta$`,
      [[r`$x = -1 + 4\cos\theta$, $y = 3 + 4\sin\theta$`, r`The centre is $(-g, -f)$. Both signs are wrong here.`], [r`$x = 1 + 16\cos\theta$, $y = -3 + 16\sin\theta$`, r`You used $r^2$. Take the square root.`]],
      r`Here $g = -1$, $f = 3$, and $r^2 = 1 + 9 + 6$.`
    ),
    step(
      r`$\pi$ means $180^\circ$. Past $90^\circ$, use $\cos(180^\circ - A) = -\cos A$ and $\sin(180^\circ - A) = \sin A$, then put the values in.`,
      r`Centre $(1, -2)$, radius 2. Which point is at $\theta = \frac{2\pi}{3}$?`,
      r`$(0, -2 + \sqrt{3})$`,
      [[r`$(2, -2 + \sqrt{3})$`, r`$\cos \frac{2\pi}{3}$ is minus a half.`], [r`$(-1, \sqrt{3})$`, r`You left out the centre.`]],
      r`It is $120^\circ$. $\cos 120^\circ = -\frac{1}{2}$ and $\sin 120^\circ = \frac{\sqrt{3}}{2}$.`
    )
  ),

  "cetcir-points-on-a-circle-as-roots": teaching(
    r`Put $(t, \frac{k}{t})$ into the circle. You get a degree 4 equation, and the product of its roots is $k^2$.`,
    step(
      r`Say some points of the shape $\left(t, \frac{1}{t}\right)$ lie on a circle. Put $x = t$ and $y = \frac{1}{t}$ into its equation. Then multiply every term by $t^2$.`,
      r`For the circle $x^2 + y^2 + 4x - 3 = 0$, what do you get?`,
      r`$t^4 + 4t^3 - 3t^2 + 1 = 0$`,
      [[r`$t^4 + 4t^3 - 3t^2 = 0$`, r`$\frac{1}{t^2}$ times $t^2$ leaves 1.`], [r`$t^4 + 4t - 2 = 0$`, r`Multiply $4t$ and $-3$ by $t^2$ too.`]],
      r`Start with $t^2 + \frac{1}{t^2} + 4t - 3 = 0$.`
    ),
    step(
      r`Each point on the circle gives one root, so four points give the four roots. For $t^4 + \ldots + d = 0$, the product of the four roots is $d$.`,
      r`In $m^4 + 2gm^3 + cm^2 + 2fm + 1 = 0$, what is the product of the roots?`,
      r`$1$`,
      [[r`$-1$`, r`For degree 4, the product keeps the sign of the last term.`], [r`$c$`, r`$c$ stands with $m^2$. Take the last term.`]],
      r`Look at the term with no $m$.`
    ),
    step(
      r`With another number on top, put the points in the same way. Multiply by $t^2$. Then look at the term with no $t$.`,
      r`Four points $\left(t, \frac{3}{t}\right)$ lie on a circle. What is the product of the four $t$?`,
      r`$9$`,
      [[r`$3$`, r`The 3 is squared when you put it in $y^2$.`], [r`$1$`, r`That is for $\left(t, \frac{1}{t}\right)$. Here the top is 3.`]],
      r`$y^2 = \frac{9}{t^2}$. Multiply by $t^2$.`
    )
  ),
};
