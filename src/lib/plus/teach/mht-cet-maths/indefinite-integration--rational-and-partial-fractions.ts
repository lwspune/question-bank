import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Indefinite Integration: Rational Functions and Partial Fractions. */
export const TEACH: TeachSet = {
  "standard-quadratic-forms": teaching(
    r`Look at the bottom: $x^2 + a^2$ gives $\tan^{-1}$, $x^2 - a^2$ a log, a root gives $\sin^{-1}$ or a log.`,
    step(
      r`You know $\int \frac{dx}{x^2 + 1} = \tan^{-1}x$. With $a^2$ in place of 1, it is $\int \frac{dx}{x^2 + a^2} = \frac{1}{a}\tan^{-1}\frac{x}{a}$.`,
      r`What is $\int \frac{dx}{x^2 + 16}$?`,
      r`$\frac{1}{4}\tan^{-1}\frac{x}{4} + c$`,
      [[r`$\tan^{-1}\frac{x}{4} + c$`, r`The $\frac{1}{a}$ in front is missing.`], [r`$\frac{1}{16}\tan^{-1}\frac{x}{16} + c$`, r`16 is $a^2$. Use $a$ itself.`]],
      r`First find $a$ from $a^2 = 16$.`
    ),
    step(
      r`A minus changes it to a log: $\int \frac{dx}{x^2 - a^2} = \frac{1}{2a}\log\left|\frac{x - a}{x + a}\right|$. It comes from splitting into two simple fractions.`,
      r`What is $\int \frac{dx}{x^2 - 25}$?`,
      r`$\frac{1}{10}\log\left|\frac{x - 5}{x + 5}\right| + c$`,
      [[r`$\frac{1}{5}\log\left|\frac{x - 5}{x + 5}\right| + c$`, r`The number in front is $\frac{1}{2a}$, with a 2.`], [r`$\frac{1}{10}\log\left|\frac{x + 5}{x - 5}\right| + c$`, r`With $x^2$ first, $x - a$ goes on top.`]],
      r`Here $a = 5$. Put it in the result.`
    ),
    step(
      r`With a root below: $\frac{1}{\sqrt{a^2 - x^2}}$ gives $\sin^{-1}\frac{x}{a}$. And $\frac{1}{\sqrt{x^2 \pm a^2}}$ gives $\log|x + \sqrt{x^2 \pm a^2}|$.`,
      r`What is $\int \frac{dx}{\sqrt{x^2 + 9}}$?`,
      r`$\log|x + \sqrt{x^2 + 9}| + c$`,
      [[r`$\sin^{-1}\frac{x}{3} + c$`, r`$\sin^{-1}$ needs $a^2 - x^2$ inside. Here it is plus.`], [r`$\frac{1}{3}\tan^{-1}\frac{x}{3} + c$`, r`That is for no root.`]],
      r`There is a root, and $x^2$ has a plus.`
    ),
    step(
      r`For $\frac{x^2 + 1}{x^4 - x^2 + 1}$, divide top and bottom by $x^2$. The new top is the derivative of $t = x - \frac{1}{x}$. And $t^2 = x^2 - 2 + \frac{1}{x^2}$, so the new bottom is $t^2 + 1$. The answer is $\tan^{-1}t + c$.`,
      r`If $t = x + \frac{1}{x}$, what is $x^2 + 1 + \frac{1}{x^2}$?`,
      r`$t^2 - 1$`,
      [[r`$t^2 + 1$`, r`$t^2$ already has a 2 in it. Count that.`], [r`$t^2 + 3$`, r`The 2 in $t^2$ must be taken away, not added.`]],
      r`First open $t^2 = \left(x + \frac{1}{x}\right)^2$.`
    )
  ),

  "completing-the-square": teaching(
    r`Write the quadratic as a square plus or minus a number. Then use the standard result.`,
    step(
      r`$x^2 + 6x + 13$ is not a standard form yet. Take half of 6, which is 3. $(x + 3)^2$ gives $x^2 + 6x + 9$, and 4 more makes 13. So $x^2 + 6x + 13 = (x + 3)^2 + 4$.`,
      r`Write $x^2 + 4x + 7$ the same way.`,
      r`$(x + 2)^2 + 3$`,
      [[r`$(x + 2)^2 + 7$`, r`The square already gives a 4. Take it from the 7.`], [r`$(x + 4)^2 - 9$`, r`Take half of the number with $x$.`]],
      r`Open $(x + 2)^2$ and see what is still needed to reach 7.`
    ),
    step(
      r`Now $x + 3$ plays the part of $x$. So $\int \frac{dx}{(x + 3)^2 + 4} = \frac{1}{2}\tan^{-1}\frac{x + 3}{2}$.`,
      r`What is $\int \frac{dx}{x^2 + 4x + 13}$?`,
      r`$\frac{1}{3}\tan^{-1}\frac{x + 2}{3} + c$`,
      [[r`$\tan^{-1}\frac{x + 2}{3} + c$`, r`The $\frac{1}{a}$ in front is missing.`], [r`$\frac{1}{9}\tan^{-1}\frac{x + 2}{9} + c$`, r`9 is $a^2$. Use $a$.`]],
      r`First write the bottom as a square plus a number.`
    ),
    step(
      r`If $x^2$ has a minus, take the minus out first: $5 - 4x - x^2 = -(x^2 + 4x - 5)$. Inside, $x^2 + 4x - 5 = (x + 2)^2 - 9$. So we get $9 - (x + 2)^2$.`,
      r`Write $7 + 6x - x^2$ this way.`,
      r`$16 - (x - 3)^2$`,
      [[r`$16 - (x + 3)^2$`, r`Open it: it gives $-6x$, but we need $+6x$.`], [r`$(x - 3)^2 - 16$`, r`This has $+x^2$. The minus was lost.`]],
      r`Take out the minus: $-(x^2 - 6x - 7)$.`
    ),
    step(
      r`With $a^2 - u^2$ below and no root, $\int \frac{du}{a^2 - u^2} = \frac{1}{2a}\log\left|\frac{a + u}{a - u}\right|$. Here $u$ is the part in the square.`,
      r`What is $\int \frac{dx}{7 + 6x - x^2}$?`,
      r`$\frac{1}{8}\log\left|\frac{1 + x}{7 - x}\right| + c$`,
      [[r`$\frac{1}{4}\log\left|\frac{1 + x}{7 - x}\right| + c$`, r`The number in front is $\frac{1}{2a}$, not $\frac{1}{a}$.`], [r`$\frac{1}{8}\log\left|\frac{7 - x}{1 + x}\right| + c$`, r`$a + u$ goes on top.`]],
      r`Here $a = 4$ and $u = x - 3$.`
    )
  ),

  "linear-numerator-over-quadratic": teaching(
    r`Top $= A \times$ derivative of the bottom quadratic $+ B$. Then do the two parts one by one.`,
    step(
      r`For $\frac{px + q}{x^2 + 4x + 5}$, the derivative of the bottom is $2x + 4$. Write top $= A(2x + 4) + B$ and match.`,
      r`For $4x + 1 = A(2x + 6) + B$, what are $A$ and $B$?`,
      r`$A = 2$, $B = -11$`,
      [[r`$A = 2$, $B = 1$`, r`$A$ also multiplies the 6. Take that away.`], [r`$A = 4$, $B = -23$`, r`$A$ times $2x$ must give $4x$.`]],
      r`First match the $x$ terms, then the numbers.`
    ),
    step(
      r`Call the quadratic $D$ and its derivative $D'$. The integral of $\frac{D'}{D}$ is $\log|D|$. The integral of $\frac{D'}{\sqrt{D}}$ is $2\sqrt{D}$.`,
      r`What is $\int \frac{2x + 4}{\sqrt{x^2 + 4x + 5}}\,dx$?`,
      r`$2\sqrt{x^2 + 4x + 5} + c$`,
      [[r`$\sqrt{x^2 + 4x + 5} + c$`, r`Differentiating a root brings a $\frac{1}{2}$, so a 2 is needed.`], [r`$\log|x^2 + 4x + 5| + c$`, r`The bottom is under a root here.`]],
      r`It is $\int \frac{dt}{\sqrt{t}}$ with $t = x^2 + 4x + 5$.`
    ),
    step(
      r`The left over number $B$ stays on top of the quadratic. For that part, complete the square. Here $x^2 + 4x + 5 = (x + 2)^2 + 1$.`,
      r`What is $\int \frac{2x + 5}{x^2 + 4x + 5}\,dx$?`,
      r`$\log|x^2 + 4x + 5| + \tan^{-1}(x + 2) + c$`,
      [[r`$\log|x^2 + 4x + 5| + 5\tan^{-1}(x + 2) + c$`, r`$2x + 4$ is already used in the log. Only the rest of 5 is left.`], [r`$\log|x^2 + 4x + 5| + c$`, r`$2x + 5$ is more than the derivative. Do the rest too.`]],
      r`$2x + 5 = (2x + 4) + 1$.`
    ),
    step(
      r`If the top power is not smaller than the bottom power, divide first. Then only a short top is left for the split.`,
      r`$\frac{x^2 + 3x + 5}{x^2 + x + 1}$ is equal to`,
      r`$1 + \frac{2x + 4}{x^2 + x + 1}$`,
      [[r`$1 + \frac{3x + 5}{x^2 + x + 1}$`, r`One whole bottom comes out, so take all of it from the top.`], [r`$1 + \frac{4x + 6}{x^2 + x + 1}$`, r`You added the bottom. Take it away.`]],
      r`Take $x^2 + x + 1$ from $x^2 + 3x + 5$.`
    )
  ),

  "partial-fraction-decomposition": teaching(
    r`Divide first if needed. Then split by the factors below and integrate each piece.`,
    step(
      r`When the top is as big as the bottom, divide first: $\frac{x}{x + 2} = \frac{(x + 2) - 2}{x + 2} = 1 - \frac{2}{x + 2}$.`,
      r`What is $\int \frac{x}{x + 3}\,dx$?`,
      r`$x - 3\log|x + 3| + c$`,
      [[r`$x + 3\log|x + 3| + c$`, r`You add and take away 3, so the 3 in the fraction is minus.`], [r`$x - \log|x + 3| + c$`, r`The number on top of the fraction is not 1.`]],
      r`Write $x = (x + 3) - 3$.`
    ),
    step(
      r`For two different factors, write $\frac{A}{x - a} + \frac{B}{x - b}$. To get $A$, hide the factor $x - a$ in the given fraction and put $x = a$ in what is left.`,
      r`$\frac{3x + 5}{(x + 1)(x + 3)} = \frac{A}{x + 1} + \frac{B}{x + 3}$. What are $A$ and $B$?`,
      r`$A = 1$, $B = 2$`,
      [[r`$A = 2$, $B = 1$`, r`These are swapped. Cover $x + 1$ and put $x = -1$.`], [r`$A = 1$, $B = -2$`, r`For $B$, both the top and the bottom are minus.`]],
      r`For $A$, put $x = -1$ in $\frac{3x + 5}{x + 3}$.`
    ),
    step(
      r`Then each piece is a log. Watch a factor like $1 - x$: it gives $-\log|1 - x|$, because its derivative is $-1$.`,
      r`What is $\int \left(\frac{1}{x + 4} + \frac{2}{1 - x}\right)dx$?`,
      r`$\log|x + 4| - 2\log|1 - x| + c$`,
      [[r`$\log|x + 4| + 2\log|1 - x| + c$`, r`The derivative of $1 - x$ is minus 1.`], [r`$\log|x + 4| - \frac{2}{(1 - x)^2} + c$`, r`A simple bottom gives a log, not a power.`]],
      r`Do the two pieces one at a time.`
    ),
    step(
      r`A repeated factor $(x - a)^2$ needs both $\frac{A}{x - a}$ and $\frac{B}{(x - a)^2}$. A factor like $x^2 + 4$ needs $\frac{Ax + B}{x^2 + 4}$.`,
      r`How do you split $\frac{1}{(x - 1)^2(x + 2)}$?`,
      r`$\frac{A}{x - 1} + \frac{B}{(x - 1)^2} + \frac{C}{x + 2}$`,
      [[r`$\frac{A}{(x - 1)^2} + \frac{C}{x + 2}$`, r`The first power of $x - 1$ is missing.`], [r`$\frac{A}{x - 1} + \frac{B}{x - 1} + \frac{C}{x + 2}$`, r`The second piece needs the square below.`]],
      r`A squared factor needs one piece for each power.`
    )
  ),
};
