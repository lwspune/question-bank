import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Limits and Continuity: Continuity of Piecewise Functions. */
export const TEACH: TeachSet = {
  "cetlim-one-junction-condition": teaching(
    r`At each join, left piece = right piece = the value there. One join gives one equation.`,
    step(
      r`A simple formula has no break of its own. So look where the formula changes. At that join, put the point into both pieces and make them equal.`,
      r`$f(x) = 3x + k$ for $x \le 2$, and $x^2 + 5$ for $x > 2$. It is continuous. What is $k$?`,
      r`3`,
      [[r`9`, r`9 is the right piece at 2. The left piece is $6 + k$.`], [r`$-3$`, r`$6 + k = 9$, so the 6 changes sign when it crosses.`]],
      r`Put 2 into both: $6 + k$ and $4 + 5$.`,
      { title: "Two pieces that meet", axes: { ticks: false }, x: [-0.5, 5], y: [0, 5], points: { J: [2, 3] }, names: { J: "join" }, items: [{ kind: "curve", f: "x + 1", x: [0, 2] }, { kind: "curve", f: "4 - 0.5*x", x: [2, 5], tone: "brand" }] }
    ),
    step(
      r`The value at the join comes from the piece with $\le$ or $\ge$, the one that includes the point.`,
      r`$f(x) = x + 1$ for $x < 3$, and $2x$ for $x \ge 3$. What is $f(3)$?`,
      r`6`,
      [[r`4`, r`That piece is only for $x$ less than 3.`], [r`10`, r`Use one piece only. Do not add them.`]],
      r`Which condition allows $x = 3$ itself?`
    ),
    step(
      r`With two unknowns and one join, you can only find how they are related. Make the two pieces equal and rearrange.`,
      r`$ax + 1$ for $x \le 2$ and $bx + 5$ for $x > 2$ join without a break. What is $a - b$?`,
      r`2`,
      [[r`$-2$`, r`$2a + 1 = 2b + 5$, so $2a - 2b$ is $+4$.`], [r`4`, r`4 is $2a - 2b$. Halve it.`]],
      r`Start from $2a + 1 = 2b + 5$.`
    ),
    step(
      r`If the derivative must be continuous too, match two things at the join: the values and the slopes. Slope means derivative: for $x^2$ it is $2x$, for $kx$ it is $k$.`,
      r`$x^2 + b$ for $x < 1$, and $kx$ for $x \ge 1$. The derivative is continuous everywhere. What is $b$?`,
      r`1`,
      [[r`2`, r`2 is $k$, the common slope. Now match the values.`], [r`$-1$`, r`$1 + b = 2$. The 1 changes sign when it crosses.`]],
      r`Slopes: $2x$ and $k$ at 1. Values: $1 + b$ and $k$.`
    )
  ),

  "cetlim-each-side-its-own-tool": teaching(
    r`Work out the left limit and the right limit each in its own way. Both must equal the value.`,
    step(
      r`One piece may be trigonometric and the other may have a root. Treat them one at a time. On the trig side, $\frac{1 - \cos kx}{x^2}$ heads to $\frac{k^2}{2}$.`,
      r`What is $\lim_{x \to 0^-} \frac{1 - \cos 6x}{x^2}$?`,
      r`18`,
      [[r`36`, r`You forgot to halve.`], [r`3`, r`The 6 must be squared.`]],
      r`Here $k$ is 6. Square it first.`
    ),
    step(
      r`On the root side, multiply top and bottom by the same terms with the middle sign changed. The $\sqrt{x}$ then cancels.`,
      r`What is $\lim_{x \to 0^+} \frac{\sqrt{x}}{\sqrt{9 + \sqrt{x}} - 3}$?`,
      r`6`,
      [[r`0`, r`The bottom is also 0, so you cannot stop there.`], [r`3`, r`After cancelling, the $+3$ is added to the root.`]],
      r`You get $\sqrt{9 + \sqrt{x}} + 3$.`
    ),
    step(
      r`At $\frac{\pi}{2}$, try factoring first. $\cos^2 x = (1 - \sin x)(1 + \sin x)$, so a factor $1 - \sin x$ can cancel.`,
      r`What is $\lim_{x \to \pi/2} \frac{1 - \sin^3 x}{3\cos^2 x}$?`,
      r`$\frac{1}{2}$`,
      [[r`$\frac{3}{2}$`, r`The 3 in the bottom stays there.`], [r`1`, r`The $1 + \sin x$ left below is 2, not 1.`]],
      r`$1 - \sin^3 x = (1 - \sin x)(1 + \sin x + \sin^2 x)$. Cancel, then put $\sin x = 1$.`
    ),
    step(
      r`On the other side of $\frac{\pi}{2}$, put $x = \frac{\pi}{2} + h$. Then $1 - \sin x = 1 - \cos h$, which acts like $\frac{h^2}{2}$. Also $\pi - 2x = -2h$. Set the limit equal to the known value.`,
      r`$\lim_{x \to \pi/2^+} \frac{b(1 - \sin x)}{(\pi - 2x)^2} = \frac{1}{2}$. What is $b$?`,
      r`4`,
      [[r`1`, r`The whole of $-2h$ is squared, so the 2 becomes 4.`], [r`2`, r`$(-2h)^2$ is $4h^2$, not $2h^2$.`]],
      r`The bottom is $4h^2$. The top is like $\frac{bh^2}{2}$.`
    )
  ),

  "cetlim-exponential-junctions": teaching(
    r`A bottom like $a^x - 1$ gives $\log a$. Set the limit equal to the value, then use log rules to find the base.`,
    step(
      r`Near 0, $a^x - 1$ behaves like $x \log a$. On top, $\sin x$ and $\tan x$ both behave like $x$, so the $x$ cancels.`,
      r`What is $\lim_{x \to 0} \frac{3\sin x + 5\tan x}{a^x - 1}$?`,
      r`$\frac{8}{\log a}$`,
      [[r`$\frac{15}{\log a}$`, r`The two terms are added, so 3 and 5 add.`], [r`$8\log a$`, r`$\log a$ comes from the bottom, so it stays below.`]],
      r`It is like $\frac{3x + 5x}{x \log a}$.`
    ),
    step(
      r`Now set it equal to the value. From $\frac{8}{\log a} = \frac{2}{\log 2}$ we get $\log a = 4\log 2 = \log 2^4$, so $a = 16$.`,
      r`$\frac{6}{\log a} = \frac{2}{\log 2}$. What is $a$?`,
      r`8`,
      [[r`6`, r`$3 \log 2$ is $\log 2^3$, not $\log (2 \times 3)$.`], [r`3`, r`3 is how many times $\log 2$. Now turn it into one log.`]],
      r`First, $\log a = 3\log 2$.`
    ),
    step(
      r`The other side works the same way. Near 0, $\cos x$ is 1, so $2x\cos x$ behaves like $2x$.`,
      r`$\lim_{x \to 0} \frac{4x + 2x\cos x}{b^x - 1} = \frac{3}{\log 2}$. What is $b$?`,
      r`4`,
      [[r`2`, r`$\log b = 2\log 2$. The 2 becomes a power.`], [r`8`, r`The top gives 6, and $6 \div 3$ is 2, so the power is 2.`]],
      r`First, $\frac{6}{\log b} = \frac{3}{\log 2}$.`
    ),
    step(
      r`Sometimes one side factors: $8^x - 4^x - 2^x + 1 = (4^x - 1)(2^x - 1)$. Over $x^2$ it heads to $\log 4 \cdot \log 2$, which is $2(\log 2)^2$. Also remember that $e^{\log m} = m$.`,
      r`The other piece, $e^x \sin x + x + \lambda \log 4$, is $\lambda \log 4$ at $x = 0$. So $\lambda \log 4 = 2(\log 2)^2$. What is $e^\lambda$?`,
      r`2`,
      [[r`4`, r`$\log 4$ is $2\log 2$, and that 2 cancels the other 2.`], [r`$\log 2$`, r`That is $\lambda$. Now find $e^\lambda$.`]],
      r`Write $\log 4 = 2\log 2$ on the left, then find $\lambda$.`
    )
  ),

  "cetlim-two-junctions-linear-system": teaching(
    r`Count the joins first. Each one gives an equation. Solve them together.`,
    step(
      r`Three pieces have two joins, so there are two equations. Take the joins one at a time.`,
      r`$x + a$ for $x \le 0$, $2x + b$ for $0 < x \le 2$, and 7 for $x > 2$. Continuous. What is $b$?`,
      r`3`,
      [[r`5`, r`The middle piece is $2x + b$, so at 2 it is $4 + b$.`], [r`7`, r`7 is the value the middle piece must reach at 2.`]],
      r`At the join $x = 2$, set $2x + b$ equal to 7.`
    ),
    step(
      r`When both joins hold both unknowns, write both equations and subtract one from the other.`,
      r`$x^2$ for $x \le 1$, $ax + b$ for $1 < x < 3$, 7 for $x \ge 3$. Continuous. What are $a, b$?`,
      r`$a = 3, b = -2$`,
      [[r`$a = -2, b = 3$`, r`They are swapped. Check $3a + b = 7$.`], [r`$a = 4, b = -3$`, r`That fits the join at 1, but not the join at 3.`]],
      r`The two equations are $a + b = 1$ and $3a + b = 7$.`
    ),
    step(
      r`A join can hide inside a condition. $|x - c| \ge d$ means $x \le c - d$ or $x \ge c + d$. The joins are the two ends.`,
      r`One piece is for $|x - 4| \ge 1$, another for the rest. Where are the joins?`,
      r`$x = 3$ and $x = 5$`,
      [[r`$x = -1$ and $x = 1$`, r`The 4 inside shifts both ends.`], [r`Only at $x = 4$`, r`4 is the middle. The formula changes at the ends.`]],
      r`Solve $x - 4 = 1$ and $x - 4 = -1$.`
    ),
    step(
      r`With trig pieces, put the angle into both sides, then make them equal. Remember $\sin \frac{\pi}{4} = \frac{1}{\sqrt{2}}$ and $\cot \frac{\pi}{4} = 1$.`,
      r`$x + a\sqrt{2}\sin x$ for $x \le \frac{\pi}{4}$, and $4x\cot x + b$ after it. Continuous. What is $a - b$?`,
      r`$\frac{3\pi}{4}$`,
      [[r`$\pi$`, r`The left piece also has $x$, which is $\frac{\pi}{4}$ here.`], [r`$\frac{5\pi}{4}$`, r`$\frac{\pi}{4}$ changes sign when it crosses.`]],
      r`Left side: $\frac{\pi}{4} + a$. Right side: $\pi + b$.`
    )
  ),

  "cetlim-squeeze-x-squared-sin-one-over-x": teaching(
    r`A wild sine times something that goes to 0 still goes to 0, whatever number is in front.`,
    step(
      r`As $x$ nears 0, $\frac{1}{x}$ grows huge. So $\sin\frac{1}{x}$ keeps swinging between $-1$ and 1, faster and faster.`,
      r`What is the limit of $\sin\frac{1}{x}$ as $x \to 0$?`,
      r`There is no limit`,
      [[r`0`, r`It keeps coming back to 1 and $-1$, so it does not settle at 0.`], [r`1`, r`It does not stay at 1. It swings all the way down too.`]],
      r`Does it ever settle near one number?`
    ),
    step(
      r`Multiply by $x^2$ and the swing is trapped: it can never be bigger than $x^2$ either way. Since $x^2$ goes to 0, the product is squeezed to 0.`,
      r`What is $\lim_{x \to 0} 5x^2 \sin\frac{1}{x}$?`,
      r`0`,
      [[r`5`, r`The 5 multiplies something that shrinks to 0.`], [r`There is no limit`, r`The swing is now trapped in a space that closes up.`]],
      r`It always lies between $-5x^2$ and $5x^2$.`,
      { title: "x² sin(1/x), trapped between x² and -x²", axes: { ticks: false }, x: [-0.6, 0.6], y: [-0.36, 0.36], points: {}, items: [{ kind: "curve", f: "x^2", x: [-0.6, 0.6], tone: "muted" }, { kind: "curve", f: "-x^2", x: [-0.6, 0.6], tone: "muted" }, { kind: "curve", f: "x^2*sin(1/x)", x: [-0.6, -0.05] }, { kind: "curve", f: "x^2*sin(1/x)", x: [0.05, 0.6] }] }
    ),
    step(
      r`A number in front, like $b$, only makes the trap wider or narrower. Its two edges still close in at 0. For continuity, compare that limit with $f(0)$.`,
      r`$f(x) = kx^2\sin\frac{1}{x}$ for $x \ne 0$, $f(0) = 0$. For which $k$ is it continuous at 0?`,
      r`Every real $k$`,
      [[r`Only $k = 0$`, r`Try $k = 100$. $100x^2$ still goes to 0.`], [r`Only rational $k$`, r`The squeeze works for any real number.`]],
      r`Does the limit change when $k$ changes?`
    ),
    step(
      r`The other side may look like $a^2(x - |x|)$ for $x < 0$. For a minus $x$, $|x|$ is $-x$. What is left goes to 0 for any $a$, so $a$ is free too.`,
      r`For $x < 0$, what is $x - |x|$?`,
      r`$2x$`,
      [[r`0`, r`$|x|$ equals $x$ only when $x$ is not minus.`], [r`$-2x$`, r`Try $x = -3$: $-3 - 3$ is $-6$.`]],
      r`Try $x = -3$.`
    )
  ),
};
