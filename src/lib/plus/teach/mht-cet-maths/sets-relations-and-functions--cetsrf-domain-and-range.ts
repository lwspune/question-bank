import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Sets, Relations and Functions: Domain and Range. */
export const TEACH: TeachSet = {
  "cetsrf-domain-from-each-piece": teaching(
    r`One condition for each part, then keep only the $x$ that pass all of them.`,
    step(
      r`The domain is all the $x$ a formula accepts. A square root needs $0$ or more inside. Under a fraction line, 0 is also out, so the inside must be more than 0. $|x|$ drops the sign: $|-2| = 2$.`,
      r`What is the domain of $\dfrac{1}{\sqrt{|x| + x}}$?`,
      r`$x > 0$`,
      [[r`$x \geq 0$`, r`At $x = 0$ the bottom is 0, and you cannot divide by 0.`], [r`All real $x$ except 0`, r`Try $x = -3$: $|x| + x$ becomes $3 - 3$.`]],
      r`Try a plus number, 0 and a minus number in $|x| + x$.`
    ),
    step(
      r`A log needs more than 0 inside. $\sin^{-1}$ accepts only values from $-1$ to 1, both ends included. We write that $[-1, 1]$. A round bracket, as in $(0, 1)$, leaves the ends out.`,
      r`What is the domain of $\sin^{-1}(x - 5)$?`,
      r`$[4, 6]$`,
      [[r`$[-1, 1]$`, r`That range is for $x - 5$, not for $x$.`], [r`$(4, 6)$`, r`$\sin^{-1}$ accepts $-1$ and 1 too.`]],
      r`Write $-1 \leq x - 5 \leq 1$ and add 5.`
    ),
    step(
      r`With several parts, find each condition. The domain is where all of them hold, so take the overlap and check every end. Note $4 - x^2 > 0$ means $x^2 < 4$, so $-2 < x < 2$.`,
      r`Find the domain of $\dfrac{\sin^{-1}(x - 2)}{\sqrt{9 - x^2}}$.`,
      r`$[1, 3)$`,
      [[r`$[1, 3]$`, r`At $x = 3$ the root on the bottom is 0.`], [r`$(-3, 3)$`, r`That is only the root. $\sin^{-1}$ must also accept $x - 2$.`]],
      r`Find the $x$ each part allows, then keep the $x$ in both.`
    ),
    step(
      r`When $x$ and $y$ are tied, as in $2^x + 2^y = 2$, make $y$'s term the subject: $2^y = 2 - 2^x$. A power is always plus, so $2 - 2^x > 0$.`,
      r`If $3^x + 3^y = 9$, what is the domain?`,
      r`$x < 2$`,
      [[r`$x \leq 2$`, r`At $x = 2$, $3^y$ would be 0. A power is never 0.`], [r`$x < 9$`, r`Compare the powers: $3^x < 9$, and 9 is a power of 3.`]],
      r`You need $9 - 3^x > 0$.`
    )
  ),

  "cetsrf-domain-with-modulus-and-quadratic-inequality": teaching(
    r`Multiply by a bottom that is surely plus, put $t = |x|$, solve, then mirror to both sides.`,
    step(
      r`$\sin^{-1}$ needs its inside from $-1$ to 1. If the top and bottom are both plus, only "$\leq 1$" matters, and you may multiply by the bottom.`,
      r`What does $\dfrac{2|x| + 3}{x^2 + 2} \leq 1$ become?`,
      r`$x^2 - 2|x| - 1 \geq 0$`,
      [[r`$x^2 - 2|x| - 1 \leq 0$`, r`The sign is turned. The bottom must be the bigger side.`], [r`$x^2 - 2|x| + 5 \geq 0$`, r`The 3 changes sign when it moves across: $2 - 3$.`]],
      r`Write $2|x| + 3 \leq x^2 + 2$ and take everything to the right.`
    ),
    step(
      r`Put $t = |x|$, which is never minus, and $x^2 = t^2$. $t^2 - t - 4 \geq 0$ holds outside its two roots. One root is minus, so only $t \geq$ the bigger root is left.`,
      r`For $t \geq 0$, solve $t^2 - t - 1 \geq 0$.`,
      r`$t \geq \dfrac{1 + \sqrt{5}}{2}$`,
      [[r`$t \geq \dfrac{\sqrt{5} - 1}{2}$`, r`The formula starts with $-b$, and here $-b$ is $+1$.`], [r`$0 \leq t \leq \dfrac{1 + \sqrt{5}}{2}$`, r`Between the roots the expression is minus. Try $t = 0$.`]],
      r`The roots are $t = \dfrac{1 \pm \sqrt{5}}{2}$.`
    ),
    step(
      r`Now go back to $x$. $|x|$ is the distance from 0, so a large $|x|$ means $x$ far out on the right or far out on the left. $\infty$ means no end, and $\cup$ joins two parts.`,
      r`Which $x$ give $|x| \geq 3$?`,
      r`$(-\infty, -3] \cup [3, \infty)$`,
      [[r`$[3, \infty)$`, r`$x = -5$ also has $|x| = 5$. You lost the left side.`], [r`$[-3, 3]$`, r`Those are the points within 3 of zero.`]],
      r`Which numbers are 3 or more away from 0?`
    ),
    step(
      r`A square root needs 0 or more inside. If the inside has a minus in front of $x^2$, its curve opens down. So it is plus between the two points where it is 0.`,
      r`What is the domain of $\sqrt{4x - 3 - x^2}$?`,
      r`$[1, 3]$`,
      [[r`$(1, 3)$`, r`At the ends the root is $\sqrt{0}$, which is allowed.`], [r`$(-\infty, 1] \cup [3, \infty)$`, r`Try $x = 0$: inside you get $-3$.`]],
      r`$4x - 3 - x^2 = -(x - 1)(x - 3)$.`,
      { title: "A curve that opens down", axes: { ticks: false }, y: [-3, 2.5], items: [{ kind: "curve", f: "-(x+1)*(x-2)*0.8", x: [-2, 3], tone: "brand" }] }
    )
  ),

  "cetsrf-range-by-discriminant": teaching(
    r`Put $y = f(x)$, make a quadratic in $x$, ask for $B^2 - 4AC \geq 0$. Then test the ends.`,
    step(
      r`The range is all the values $y$ can take. A value $y$ is taken if some real $x$ gives it. So write $y = f(x)$ and clear the fraction to get a quadratic in $x$.`,
      r`For $y = \dfrac{2x}{x^2 + 4}$, which quadratic do you get?`,
      r`$yx^2 - 2x + 4y = 0$`,
      [[r`$yx^2 - 2x + 4 = 0$`, r`$y$ multiplies the whole bottom, the 4 too.`], [r`$x^2 - 2x + 4y = 0$`, r`$y$ multiplies the $x^2$ as well.`]],
      r`Start with $y(x^2 + 4) = 2x$.`
    ),
    step(
      r`A quadratic has a real root only if $B^2 - 4AC \geq 0$. Here $A$, $B$, $C$ carry $y$, so this gives the allowed $y$. Also check $y = 0$ alone, as then it is not a quadratic.`,
      r`So what is the range of $\dfrac{2x}{x^2 + 4}$?`,
      r`$[-\frac{1}{2}, \frac{1}{2}]$`,
      [[r`$[-2, 2]$`, r`In $4 - 16y^2 \geq 0$ you get $y^2 \leq \frac{1}{4}$, not 4.`], [r`$[0, \frac{1}{2}]$`, r`A minus $x$ gives a minus $y$.`]],
      r`$(-2)^2 - 4 \times y \times 4y \geq 0$.`
    ),
    step(
      r`Quicker when the same $x^2$ is on top and bottom: split it. $\dfrac{x^2}{x^2 + 1} = 1 - \dfrac{1}{x^2 + 1}$. It starts at 0 and gets near 1 but never reaches it.`,
      r`What is the range of $\dfrac{3x^2 + 5}{x^2 + 1}$?`,
      r`$(3, 5]$`,
      [[r`$[3, 5]$`, r`3 needs the extra part to be 0, and a fraction with 2 on top is never 0.`], [r`$[5, \infty)$`, r`A bigger $x$ makes the bottom bigger, so the value falls.`]],
      r`It is $3 + \dfrac{2}{x^2 + 1}$. How big and how small can that fraction be?`,
      { title: "Near 1, never touching it", axes: true, y: [-0.5, 1.6], items: [{ kind: "curve", f: "x^2/(x^2+1)", x: [-5, 5], tone: "brand" }, { kind: "segment", from: [-5, 1], to: [5, 1], dash: true, tone: "muted" }] }
    ),
    step(
      r`With $x$ terms top and bottom, collect them to read $A$, $B$, $C$: $y(x^2+1) = x^2 + x$ gives $A = y - 1$, $B = -1$, $C = y$. Then $B^2 - 4AC \geq 0$ is about $y$. If the range is $[a, b]$, these are its two roots: add them with "sum of roots".`,
      r`The range of $\dfrac{x^2 + 4x + 1}{x^2 + 1}$ is $[a, b]$. What is $a + b$?`,
      r`2`,
      [[r`$-2$`, r`The sum of roots has a minus in front: minus the $y$ number over the $y^2$ number.`], [r`$-3$`, r`That is the product of the two ends, not their sum.`]],
      r`$A = y - 1$, $B = -4$, $C = y - 1$. So $16 - 4(y-1)^2 \geq 0$.`
    )
  ),
};
