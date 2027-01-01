import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Applications of Definite Integral: Area Between Two Curves. */
export const TEACH: TeachSet = {
  "cetadi-intersections-then-top-minus-bottom": teaching(
    r`Find where the curves meet. Then integrate the upper one minus the lower one.`,
    step(
      r`Fill the space between two curves with thin upright strips. Each strip starts on the lower curve and ends on the upper one. So its height is upper $y$ minus lower $y$.`,
      r`At $x = 2$, how tall is the strip between $y = 3x$ and $y = x^2$?`,
      r`2`,
      [[r`10`, r`You added the two heights. A strip is the gap between them.`], [r`$-2$`, r`A height is never minus. Start from the upper curve.`]],
      r`Find both $y$ values at $x = 2$, then take the gap.`,
      { title: "One strip between the curves", axes: true, x: [-2, 3], y: [-1, 5], items: [{ kind: "curve", f: "x^2", x: [-1.7, 2.2], label: "y = x²" }, { kind: "line", through: [[-1, 1], [2, 4]], label: "y = x + 2" }, { kind: "segment", from: [1, 1], to: [1, 3], tone: "amber" }] }
    ),
    step(
      r`The strips begin and end where the curves cross. There both have the same $y$. So put them equal and solve: those $x$ values are your limits.`,
      r`What are the limits for the area between $y = x^2$ and $y = 3x$?`,
      r`0 and 3`,
      [[r`0 and 9`, r`9 is the height of the crossing point. The limits are $x$ values.`], [r`$-3$ and 0`, r`Check $-3$: the square is $9$ but $3x$ is $-9$.`]],
      r`Solve $x^2 = 3x$. Do not cancel $x$, take it out as a factor.`
    ),
    step(
      r`Now add up the strips: $\int (\text{upper} - \text{lower})\,dx$. To see which is upper, put one $x$ from between the limits into both.`,
      r`What is the area between $y = x$ and $y = x^2$?`,
      r`$\frac{1}{6}$`,
      [[r`$-\frac{1}{6}$`, r`You took the lower curve first. At $x = \frac{1}{2}$, see which is higher.`], [r`$\frac{5}{6}$`, r`You added the two integrals. Take one from the other.`]],
      r`They meet at 0 and 1. Try $x = \frac{1}{2}$ to see which is on top.`
    ),
    step(
      r`Sometimes a line like $x = 2$ closes the region. Then that line gives one limit, and the crossing gives the other.`,
      r`What is the area between $y = 3x$, $y = x$ and $x = 2$?`,
      r`4`,
      [[r`6`, r`That is all the area under $y = 3x$. Take away the part under $y = x$.`], [r`8`, r`You added the two lines. The strip is the gap between them.`]],
      r`The lines meet at $x = 0$. Between 0 and 2, see which line is on top.`
    )
  ),

  "cetadi-two-parabolas-and-symmetric-regions": teaching(
    r`$y^2 = 4ax$ and $x^2 = 4ay$ hold an area of $\frac{16a^2}{3}$. Double a half only if both halves are there.`,
    step(
      r`$y^2 = 4x$ opens to the right and $x^2 = 4y$ opens up. They meet at $(0, 0)$ and $(4, 4)$, with a leaf shape between. In $y^2 = 4ax$ and $x^2 = 4ay$, they meet at $(4a, 4a)$.`,
      r`Apart from $(0, 0)$, where do $y^2 = 8x$ and $x^2 = 8y$ meet?`,
      r`$(8, 8)$`,
      [[r`$(2, 2)$`, r`2 is $a$. The crossing is at $4a$.`], [r`$(32, 32)$`, r`8 is already $4a$. Do not multiply it by 4 again.`]],
      r`At the crossing $y = x$. Put that into $y^2 = 8x$.`,
      { title: "Two parabolas through the origin", axes: true, x: [-1, 6], y: [-1, 6], points: { P: [4, 4] }, names: { P: "(4, 4)" }, items: [{ kind: "curve", f: "2*sqrt(x)", x: [0, 6], label: "y² = 4x" }, { kind: "curve", f: "x^2/4", x: [0, 4.8], label: "x² = 4y" }] }
    ),
    step(
      r`Integrating upper minus lower for this pair always gives $\dfrac{16a^2}{3}$. So read $a$ and put it in.`,
      r`What is the area between $y^2 = 8x$ and $x^2 = 8y$?`,
      r`$\frac{64}{3}$`,
      [[r`$\frac{1024}{3}$`, r`You used 8 as $a$. Here $4a = 8$.`], [r`$\frac{32}{3}$`, r`Square $a$ before multiplying by 16.`]],
      r`$4a = 8$, so $a = 2$.`
    ),
    step(
      r`Some regions are the same on both sides of the $y$ axis. For $y = |x|$ and $y = x^2$, find the right side, where $|x| = x$. Then double it.`,
      r`What is the whole area between $y = |x|$ and $y = \frac{x^2}{2}$?`,
      r`$\frac{4}{3}$`,
      [[r`$\frac{2}{3}$`, r`That is only the right side. There is one on the left too.`], [r`4`, r`You found only the area under the line. Take away the part under the curve.`]],
      r`On the right, solve $x = \frac{x^2}{2}$ to get the limit. Remember the left side too.`,
      { title: "The same shape on both sides", axes: true, x: [-1.6, 1.6], y: [-0.4, 1.6], items: [{ kind: "curve", f: "x^2", x: [-1.25, 1.25], label: "y = x²" }, { kind: "segment", from: [0, 0], to: [1.4, 1.4] }, { kind: "segment", from: [0, 0], to: [-1.4, 1.4] }] }
    ),
    step(
      r`Do not double without looking. $y^2 = 4x$ has no points left of the $y$ axis. So its region with $y = |x|$ is on the right only.`,
      r`What is the area between $y^2 = x$ and $y = |x|$?`,
      r`$\frac{1}{6}$`,
      [[r`$\frac{1}{3}$`, r`You doubled. There is no curve on the left side.`], [r`$\frac{2}{3}$`, r`That is the area under the curve only. Take away the part under the line.`]],
      r`They meet at $x = 0$ and $x = 1$. The curve is on top.`
    )
  ),

  "cetadi-horizontal-strips-right-minus-left": teaching(
    r`Sideways parabola: use flat strips. Integrate right $x$ minus left $x$ in $y$.`,
    step(
      r`For a sideways parabola like $y^2 = 2x$, lay the strips flat. Each one runs from the curve on the left to the line on the right. Its length is right $x$ minus left $x$.`,
      r`At $y = 1$, how long is the strip from $x = y^2$ to $x = y + 2$?`,
      r`2`,
      [[r`4`, r`You added the two $x$ values. The strip is the gap between them.`], [r`3`, r`3 is where it ends. It starts at $x = 1$, not at 0.`]],
      r`Find both $x$ values at $y = 1$.`,
      { title: "A flat strip", axes: true, x: [-1, 9], y: [-3, 5], items: [{ kind: "curve", f: "sqrt(2*x)", x: [0, 9], label: "y² = 2x" }, { kind: "curve", f: "-sqrt(2*x)", x: [0, 4] }, { kind: "line", through: [[2, -2], [8, 4]], label: "x = y + 4" }, { kind: "segment", from: [0.5, 1], to: [5, 1], tone: "amber" }] }
    ),
    step(
      r`Flat strips are stacked from bottom to top. So the limits are the $y$ values where the curves meet. Put the two $x$ expressions equal and solve for $y$.`,
      r`What are the limits for $x = y^2$ and $x = y + 6$?`,
      r`$-2$ and 3`,
      [[r`4 and 9`, r`Those are the $x$ values of the meeting points. You need $y$.`], [r`$-3$ and 2`, r`The signs are swapped. Check $y = 3$ in both.`]],
      r`Solve $y^2 - y - 6 = 0$.`
    ),
    step(
      r`If a line is given as $y = \ldots$, first turn it round to get $x$ in terms of $y$. Do the same for the curve.`,
      r`For $y = 2x - 6$, what is $x$?`,
      r`$\dfrac{y + 6}{2}$`,
      [[r`$\dfrac{y - 6}{2}$`, r`Moving $-6$ across makes it plus.`], [r`$\dfrac{y}{2} + 6$`, r`The 6 must be halved too.`]],
      r`First add 6 to both sides.`
    ),
    step(
      r`Now integrate $\int (\text{right} - \text{left})\,dy$ from the lower $y$ to the upper $y$. One integral covers the whole region.`,
      r`What is the area between $x = y^2$ and the line $x = y + 2$?`,
      r`$\frac{9}{2}$`,
      [[r`$\frac{15}{2}$`, r`You integrated only $y + 2$. Take away the $y^2$ part.`], [r`$\frac{10}{3}$`, r`That is the value at the top limit only. Take away the value at the bottom one.`]],
      r`They meet at $y = -1$ and $y = 2$. The line is the right end.`
    )
  ),

  "cetadi-regions-with-several-boundaries": teaching(
    r`Read each inequality, find where the top curve changes, and use one integral for each part.`,
    step(
      r`Each inequality picks one side of a curve. $y \ge$ a curve means on or above it. $y \le$ means on or below it. So $x^2 \le 4y$ is above the parabola.`,
      r`Where is the region $x + y \le 3$?`,
      r`On or below the line $y = 3 - x$`,
      [[r`On or above the line $y = 3 - x$`, r`Move $x$ across: $y$ is on the smaller side.`], [r`Right of the line $x = 3$`, r`$x$ and $y$ change together. It is a slanting line.`]],
      r`Write it with $y$ alone on the left.`
    ),
    step(
      r`Two inequalities may both say "below". A point must obey both, so the ceiling, the top edge, is the lower of the two curves.`,
      r`$y \le 1 + \sqrt{x}$ and $y \le 3 - x$. How high is the ceiling at $x = 0$?`,
      r`1`,
      [[r`3`, r`A height of 3 breaks the first rule. Take the lower one.`], [r`4`, r`Do not add them. Each is a limit on its own.`]],
      r`Put $x = 0$ into both and keep the smaller.`
    ),
    step(
      r`The ceiling can change on the way. It changes where the two top curves cross, so put them equal there.`,
      r`For $x \ge 0$, where do the ceilings $y = x^2$ and $y = 2 - x$ swap?`,
      r`$x = 1$`,
      [[r`$x = 2$`, r`There the line meets the $x$ axis. Put the two curves equal.`], [r`$x = -2$`, r`That is the other root. Here $x$ is 0 or more.`]],
      r`Solve $x^2 + x - 2 = 0$.`,
      { title: "The top changes curve", axes: { ticks: false }, x: [-0.5, 2.5], y: [-0.5, 2.5], items: [{ kind: "curve", f: "x^2", x: [0, 1.5], label: "y = x²" }, { kind: "line", through: [[0, 2], [2, 0]], label: "y = 2 - x" }] }
    ),
    step(
      r`Use one integral for each part: ceiling minus floor. Then add. The floor is the bottom edge, and it is not always the $x$ axis.`,
      r`Area for $x \ge 0$, $y \ge 1$, $y \le 1 + \sqrt{x}$ and $y \le 3 - x$?`,
      r`$\frac{7}{6}$`,
      [[r`$\frac{19}{6}$`, r`You went down to the $x$ axis. The floor here is $y = 1$.`], [r`$\frac{2}{3}$`, r`That is only the part up to $x = 1$. Add the part under the line.`]],
      r`The ceilings cross at $x = 1$. The line meets the floor at $x = 2$.`
    )
  ),
};
