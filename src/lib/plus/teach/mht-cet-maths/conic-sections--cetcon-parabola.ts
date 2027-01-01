import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Conic Sections: The Parabola. */
export const TEACH: TeachSet = {
  "cetcon-parabola-forms": teaching(
    r`In $y^2 = 4ax$: focus $(a, 0)$, directrix $x = -a$, latus rectum $4a$. Complete the square if it is shifted.`,
    step(
      r`Every point of a parabola is as far from a point (focus F) as from a line (directrix). In $y^2 = 4ax$, F is $(a, 0)$ and the line is $x = -a$. So they are $2a$ apart.`,
      r`For $y^2 = 16x$, how far is the focus from the directrix?`,
      r`8`,
      [[r`4`, r`That is $a$ itself. The line is $a$ on the other side of the vertex.`], [r`16`, r`That is $4a$. Find $a$ first.`]],
      r`First find $a$ from $4a = 16$.`,
      { title: "Same distance from the point F and from the line", axes: { ticks: false }, points: { F: [2, 0], P: [2, 4], D: [-2, 4] }, names: { F: "F", P: "P", D: "" }, items: [{ kind: "curve", f: "sqrt(8*x)", x: [0, 6] }, { kind: "curve", f: "-sqrt(8*x)", x: [0, 6] }, { kind: "line", through: [[-2, 0], [-2, 1]], label: "directrix", tone: "muted" }, { kind: "segment", from: "P", to: "F", dash: true }, { kind: "segment", from: "P", to: "D", dash: true }] }
    ),
    step(
      r`$x^2 = 4ay$ opens up with focus $(0, a)$. A minus sign turns it round: $y^2 = -4ax$ opens left, $x^2 = -4ay$ opens down.`,
      r`Where is the focus of $x^2 = -20y$?`,
      r`$(0, -5)$`,
      [[r`$(0, 5)$`, r`The minus sign means it opens down.`], [r`$(-5, 0)$`, r`x is squared, so the focus is on the y axis.`]],
      r`$4a = 20$. It opens downward.`
    ),
    step(
      r`The latus rectum is the chord through F at right angles to the axis. Its length is $4a$. In $y^2 = 4ax$ its ends are $(a, \pm 2a)$. With the vertex they make a triangle.`,
      r`For $y^2 = 12x$, what is the area of the triangle made by the vertex and the ends of the latus rectum?`,
      r`18`,
      [[r`36`, r`You forgot the half in the area of a triangle.`], [r`9`, r`The base is the whole latus rectum, from top end to bottom end.`]],
      r`$a = 3$. The base is $4a$ and the height is $a$.`
    ),
    step(
      r`If the vertex moves to $(h, k)$: $(y-k)^2 = 4a(x-h)$. Then the focus is $(h+a, k)$. Complete the square first if you need to.`,
      r`What is the focus of $(y-2)^2 = 12(x+1)$?`,
      r`$(2, 2)$`,
      [[r`$(3, 2)$`, r`You did not shift by $h$. The vertex is not on the y axis.`], [r`$(-4, 2)$`, r`It opens to the right, so you add $a$.`]],
      r`The vertex is $(-1, 2)$ and $a = 3$.`
    )
  ),

  "cetcon-parabola-tangents": teaching(
    r`$y = mx + c$ touches $y^2 = 4ax$ when $c = \frac{a}{m}$, and touches $x^2 = 4ay$ when $c = -am^2$.`,
    step(
      r`A tangent is a line that just touches the curve and does not cut across it. For $y^2 = 4ax$ the line $y = mx + c$ is a tangent when $c = \dfrac{a}{m}$.`,
      r`Which line of slope 3 touches $y^2 = 12x$?`,
      r`$y = 3x + 1$`,
      [[r`$y = 3x + 3$`, r`You used $c = a$. Divide $a$ by the slope.`], [r`$y = 3x + 9$`, r`You multiplied $a$ by $m$. It is $a$ divided by $m$.`]],
      r`$4a = 12$ gives $a = 3$, and $m = 3$.`
    ),
    step(
      r`From a point $(h, k)$ outside, two tangents go out. Put the point in $y = mx + \frac{a}{m}$. This gives $hm^2 - km + a = 0$, and its two roots are the slopes.`,
      r`What are the slopes of the tangents from $(1, 3)$ to $y^2 = 8x$?`,
      r`1 and 2`,
      [[r`$-1$ and $-2$`, r`The middle term is minus $km$, so the sum of the slopes is plus.`], [r`2 and 3`, r`Write the quadratic and solve it. The numbers in it are not the slopes.`]],
      r`$a = 2$, so $m^2 - 3m + 2 = 0$.`
    ),
    step(
      r`The angle between the two tangents comes from their slopes: $\tan\theta = \left|\dfrac{m_1 - m_2}{1 + m_1 m_2}\right|$. The modulus keeps the angle acute.`,
      r`Two tangents have slopes 2 and 3. What is $\tan\theta$?`,
      r`$\dfrac{1}{7}$`,
      [[r`$\dfrac{1}{5}$`, r`The bottom is 1 plus the product, not 1 minus.`], [r`$1$`, r`Do not stop at the top. Divide by the bottom.`]],
      r`Top: $2 - 3$. Bottom: $1 + 6$.`
    ),
    step(
      r`For $x^2 = 4ay$ the rule changes: $y = mx + c$ touches it when $c = -am^2$. A common tangent must pass both rules at once.`,
      r`A line with slope 2 touches $x^2 = 4y$. What is its $c$?`,
      r`$-4$`,
      [[r`$\frac{1}{2}$`, r`That is the rule for $y^2 = 4ax$. Here x is squared.`], [r`4`, r`There is a minus in this rule.`]],
      r`Here $a = 1$ and $m = 2$. Use $-am^2$.`
    )
  ),
};
