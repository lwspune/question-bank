import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Limits and Continuity: Continuity at a Point, Finding f(c) and the Parameter. */
export const TEACH: TeachSet = {
  "cetlim-three-part-continuity-test": teaching(
    r`Continuous at c: the left limit, the right limit and the value $f(c)$ are all the same number.`,
    step(
      r`A graph is continuous at a point if your pen need not lift there. As $x \to c$ ($x$ gets close to $c$), the graph heads to a height, called the limit. The dot at height $f(c)$ must sit there too.`,
      r`As $x \to 2$, $f(x) \to 4$, but $f(2) = 5$. Is $f$ continuous at 2?`,
      r`No, 4 and 5 differ`,
      [[r`Yes, the limit exists`, r`A limit alone is not enough. Look at where the dot is.`], [r`Yes, $f(2)$ exists`, r`Having a value is only one part. It must be the right value.`]],
      r`The graph heads to one height and the dot is at another. Can the pen go through without lifting?`
    ),
    step(
      r`The left side and the right side must head to the same height. When a function has two formulas, put the point into each one and compare.`,
      r`$f(x) = x + 1$ for $x < 1$, and $3x$ for $x \ge 1$. Is it continuous at 1?`,
      r`No, there is a jump`,
      [[r`Yes, as $f(1) = 3$`, r`You checked only one side. The left side heads elsewhere.`], [r`Yes, both are lines`, r`Each line is unbroken, but the two must also meet.`]],
      r`Put $x = 1$ into $x + 1$, then into $3x$. Compare the two.`
    ),
    step(
      r`If both sides agree but the dot is missing or in the wrong place, it is only a hole. Change that one value and the function becomes continuous.`,
      r`$f(x) = \frac{x^2 - 1}{x - 1}$ for $x \ne 1$, and $f(1) = 7$. What should $f(1)$ be?`,
      r`2`,
      [[r`0`, r`That is the top alone. Cancel the common factor first.`], [r`1`, r`That is the value of $x$. Find the height the graph heads to.`]],
      r`The top is $(x - 1)(x + 1)$. Cancel, then put $x = 1$.`,
      { title: "A dot away from the graph", axes: { ticks: false }, x: [-1, 4], y: [0, 8], points: { D: [1, 7] }, names: { D: "f(1)" }, items: [{ kind: "curve", f: "x + 1", x: [-1, 0.9] }, { kind: "curve", f: "x + 1", x: [1.1, 4] }] }
    ),
    step(
      r`Watch $e^{1/x}$ near 0. From the right it is huge, so $\frac{e^{1/x} - 1}{e^{1/x} + 1}$ is near 1. From the left, $e^{1/x}$ is near 0.`,
      r`What does $\frac{e^{1/x} - 1}{e^{1/x} + 1}$ head to from the left of 0?`,
      r`$-1$`,
      [[r`1`, r`That is the right side, where $e^{1/x}$ is huge.`], [r`0`, r`Only $e^{1/x}$ goes to 0. Put that 0 into the whole fraction.`]],
      r`Write 0 in place of $e^{1/x}$, on the top and on the bottom.`
    )
  ),

  "cetlim-define-f-c-as-the-limit": teaching(
    r`If the formula breaks at c, then $f(c)$ is the limit there. Finding $f(c)$ means finding the limit.`,
    step(
      r`Sometimes the formula gives $\frac{0}{0}$ at one point. For $f$ to be continuous, $f$ at that point must be the limit. So factor, cancel, then put the number in.`,
      r`$f(x) = \frac{x^2 - 25}{x - 5}$ is continuous at 5. What is $f(5)$?`,
      r`10`,
      [[r`0`, r`$\frac{0}{0}$ is not 0. Cancel the common factor first.`], [r`5`, r`That is the value of $x$. After cancelling, $x + 5$ is left.`]],
      r`$x^2 - 25 = (x - 5)(x + 5)$.`
    ),
    step(
      r`With a square root, multiply top and bottom by the same terms with the middle sign changed. The root goes from the top, and $x$ cancels.`,
      r`$f(x) = \frac{\sqrt{x + 9} - 3}{x}$ is continuous at 0. What is $f(0)$?`,
      r`$\frac{1}{6}$`,
      [[r`$\frac{1}{3}$`, r`The bottom is $\sqrt{x + 9} + 3$. Do not drop the $+3$.`], [r`0`, r`Both top and bottom are 0 at the start, so this is not settled yet.`]],
      r`After cancelling you have $\frac{1}{\sqrt{x + 9} + 3}$.`
    ),
    step(
      r`With $\frac{0}{0}$ you can also differentiate the top and the bottom separately, then put the number in. Use this for cube roots. Still $\frac{0}{0}$? Do it again. Remember the number in front of $x$ in a bracket.`,
      r`$f(x) = \frac{(8 + 3x)^{1/3} - 2}{x}$ is continuous at 0. What is $f(0)$?`,
      r`$\frac{1}{4}$`,
      [[r`$\frac{1}{12}$`, r`You left out the 3 that comes from $3x$.`], [r`$\frac{3}{4}$`, r`The power $\frac{1}{3}$ must come down in front as well.`]],
      r`The top becomes $\frac{1}{3}(8 + 3x)^{-2/3} \times 3$. The bottom becomes 1.`
    ),
    step(
      r`A long top like $x + x^2 - 2$ over $x - 1$ splits into $\frac{x - 1}{x - 1} + \frac{x^2 - 1}{x - 1}$. Near 1 these give 1 and 2.`,
      r`$f(x) = \frac{x + x^2 + x^3 + x^4 - 4}{x - 1}$ is continuous at 1. What is $f(1)$?`,
      r`10`,
      [[r`4`, r`That counts the pieces. Each piece gives its own power.`], [r`0`, r`The bottom is also 0, so split before putting 1.`]],
      r`Make four fractions like $\frac{x^n - 1}{x - 1}$. Near 1, the one with $x^3$ gives 3. Do the same for the others.`
    )
  ),

  "cetlim-standard-form-products-in-continuity": teaching(
    r`Swap each small factor for its simple form, then match the powers of x and multiply the numbers.`,
    step(
      r`When $u$ is near 0, $\sin u$, $\tan u$, $\log(1 + u)$ and $e^u - 1$ all behave like $u$. So $\sin 5x$ behaves like $5x$.`,
      r`Near $x = 0$, what does $e^{3x} - 1$ behave like?`,
      r`$3x$`,
      [[r`$x$`, r`Here $u$ is the whole power, not just $x$.`], [r`$e^{3x}$`, r`The minus 1 matters. Near 0 this is near 0, not 1.`]],
      r`It is $e^u - 1$. What is $u$ here?`
    ),
    step(
      r`One is different: $1 - \cos u$ behaves like $\frac{u^2}{2}$. The whole of $u$ is squared. If $u$ is itself $1 - \cos$, use this rule on the inside first, then again outside.`,
      r`Near $x = 0$, what does $1 - \cos 4x$ behave like?`,
      r`$8x^2$`,
      [[r`$2x^2$`, r`The 4 must be squared too.`], [r`$16x^2$`, r`You forgot to halve.`]],
      r`Put $u = 4x$ into $\frac{u^2}{2}$.`
    ),
    step(
      r`Now swap every factor, on the top and on the bottom. If the total power of $x$ is the same above and below, the $x$ cancels and a number is left.`,
      r`$f(x) = \frac{\sin 4x \tan x}{x(e^{2x} - 1)}$ is continuous at 0. What is $f(0)$?`,
      r`2`,
      [[r`4`, r`The bottom has a 2 as well, from $e^{2x} - 1$.`], [r`8`, r`The 2 from the bottom divides, it does not multiply.`]],
      r`The top behaves like $4x \times x$, the bottom like $x \times 2x$.`
    ),
    step(
      r`With powers of numbers, $a^x - 1$ behaves like $x \log a$. Four terms often factor: $15^x - 5^x - 3^x + 1 = (5^x - 1)(3^x - 1)$.`,
      r`What is $\lim_{x \to 0} \frac{10^x - 5^x - 2^x + 1}{x^2}$?`,
      r`$\log 5 \cdot \log 2$`,
      [[r`$\log 5 + \log 2$`, r`The two brackets multiply, so the logs multiply.`], [r`$\log 10 \cdot \log 5$`, r`Factor first. The 10 does not stay in a bracket of its own.`]],
      r`The top is $(5^x - 1)(2^x - 1)$. Give one $x$ to each bracket.`
    )
  ),

  "cetlim-continuity-at-a-non-zero-point": teaching(
    r`Away from 0, put x equal to the point plus or minus h, or differentiate top and bottom separately.`,
    step(
      r`Our short rules work only for things near 0. At $x = \frac{\pi}{2}$, write $x = \frac{\pi}{2} - h$. Now $h \to 0$, and $\cos x$ turns into $\sin h$.`,
      r`With $x = \frac{\pi}{2} - h$, what is $\pi - 2x$?`,
      r`$2h$`,
      [[r`$-2h$`, r`Minus 2 times minus $h$ is plus.`], [r`$h$`, r`The 2 multiplies $h$ as well.`]],
      r`Work out $\pi - 2(\frac{\pi}{2} - h)$.`
    ),
    step(
      r`So $\frac{\cos x}{\pi - 2x}$ becomes $\frac{\sin h}{2h}$, which heads to $\frac{1}{2}$. Also, $\sin x$ turns into $\cos h$.`,
      r`What is $\lim_{x \to \pi/2} \frac{1 - \sin x}{(\pi - 2x)^2}$?`,
      r`$\frac{1}{8}$`,
      [[r`$\frac{1}{2}$`, r`The bottom is $(2h)^2$, so there is a 4 below.`], [r`$\frac{1}{4}$`, r`$(2h)^2$ is $4h^2$, not $2h^2$.`]],
      r`It is $\frac{1 - \cos h}{(2h)^2}$. Now use the short rule for $1 - \cos h$.`
    ),
    step(
      r`If you have $\frac{0}{0}$ and the bottom is just a straight line in $x$, it is quicker to differentiate the top and the bottom, each on its own. Then put the point in.`,
      r`What is $\lim_{x \to \pi/4} \frac{\tan x - 1}{4x - \pi}$?`,
      r`$\frac{1}{2}$`,
      [[r`$\frac{1}{4}$`, r`$\sec^2 \frac{\pi}{4}$ is 2, not 1.`], [r`$-\frac{1}{2}$`, r`Both derivatives are plus here. Check the signs.`]],
      r`The top gives $\sec^2 x$ and the bottom gives 4.`
    ),
    step(
      r`The same shift works at $x = 1$. With $x = 1 - h$, $\cos \pi x$ turns into $-\cos \pi h$.`,
      r`What is $\lim_{x \to 1} \frac{1 + \cos \pi x}{(1 - x)^2}$?`,
      r`$\frac{\pi^2}{2}$`,
      [[r`$\frac{\pi}{2}$`, r`The $\pi$ inside cos gets squared too.`], [r`$\pi^2$`, r`$1 - \cos u$ behaves like half of $u^2$.`]],
      r`It becomes $\frac{1 - \cos \pi h}{h^2}$.`
    )
  ),

  "cetlim-one-to-infinity-in-continuity": teaching(
    r`Base near 1, power huge: the value is e raised to the limit of (base minus 1) times power.`,
    step(
      r`$1^\infty$ means the base heads to 1 while the power gets huge, plus or minus. The answer need not be 1. Both parts must be true to use the special rule.`,
      r`As $x \to 0$ from the right, which one is of the $1^\infty$ kind?`,
      r`$(1 + 3x)^{1/x}$`,
      [[r`$(\frac{4}{5})^{1/x}$`, r`The base stays $\frac{4}{5}$. It never heads to 1.`], [r`$(1 + x)^{x}$`, r`Here the power heads to 0, not to something huge.`]],
      r`Look for a base that heads to 1 and a power that blows up.`
    ),
    step(
      r`The rule: take the base minus 1, multiply by the power, find that limit, and raise $e$ to it. For $(1 + 2x)^{1/x}$ this gives $e^2$.`,
      r`What is $\lim_{x \to 0} (1 + 5x)^{2/x}$?`,
      r`$e^{10}$`,
      [[r`$e^{5}$`, r`The 2 in the power counts too.`], [r`$e^{7}$`, r`Multiply 5 and 2, do not add.`]],
      r`Work out $5x \times \frac{2}{x}$.`
    ),
    step(
      r`If the base is a fraction, first write base minus 1 as one fraction. Then multiply by the power.`,
      r`What is $\lim_{x \to 0} \left(\frac{1 + x}{1 - 2x}\right)^{1/x}$?`,
      r`$e^{3}$`,
      [[r`$e^{-1}$`, r`Taking away $1 - 2x$ makes the $2x$ plus.`], [r`$e$`, r`The bottom of the base also changes with $x$.`]],
      r`Base minus 1 is $\frac{(1 + x) - (1 - 2x)}{1 - 2x}$.`
    ),
    step(
      r`With tan, use $\tan(\frac{\pi}{4} + x) = \frac{1 + \tan x}{1 - \tan x}$. Then take 1 away as before.`,
      r`$f(x) = \left[\tan(\frac{\pi}{4} + x)\right]^{1/x}$ is continuous at 0. What is $f(0)$?`,
      r`$e^{2}$`,
      [[r`$e$`, r`Base minus 1 has $2 \tan x$ on top, not $\tan x$.`], [r`1`, r`A base near 1 with a huge power need not give 1.`]],
      r`Base minus 1 is $\frac{2 \tan x}{1 - \tan x}$.`
    )
  ),

  "cetlim-parameter-inside-the-function": teaching(
    r`Find the limit with the letter still inside, set it equal to $f(c)$, then solve.`,
    step(
      r`Sometimes the unknown sits inside the formula. Treat it like a number: $\frac{\sin kx}{x}$ heads to $k$. Then match it with the given value.`,
      r`$f(x) = \frac{\sin kx}{3x}$ is continuous at 0 and $f(0) = 2$. What is $k$?`,
      r`6`,
      [[r`$\frac{2}{3}$`, r`$k$ is divided by 3, so multiply 2 by 3.`], [r`2`, r`The 3 below is part of the limit.`]],
      r`The limit is $\frac{k}{3}$.`
    ),
    step(
      r`With cos, the letter gets squared: $1 - \cos kx$ behaves like $\frac{k^2 x^2}{2}$. A square can come from a plus or a minus number.`,
      r`$f(x) = \frac{1 - \cos kx}{x^2}$ is continuous at 0 and $f(0) = 8$. What is $k$?`,
      r`$\pm 4$`,
      [[r`$\pm 2\sqrt{2}$`, r`You forgot the half. It is $\frac{k^2}{2}$ that equals 8.`], [r`$\pm 16$`, r`16 is $k^2$. Take the square root.`]],
      r`Solve $\frac{k^2}{2} = 8$.`
    ),
    step(
      r`For a difference of two cosines, write $\cos ax - \cos bx$ as $(1 - \cos bx) - (1 - \cos ax)$. Then use the same rule on each.`,
      r`What is $\lim_{x \to 0} \frac{\cos x - \cos 3x}{x^2}$?`,
      r`4`,
      [[r`$-4$`, r`The order flips: it is $9 - 1$ over 2.`], [r`8`, r`Each part has a half in it.`]],
      r`Write the top as $(1 - \cos 3x) - (1 - \cos x)$. Use $\frac{u^2}{2}$ on each part.`
    ),
    step(
      r`To differentiate an integral from a fixed number up to $f(x)$, put $f(x)$ into the inside, then multiply by $f'(x)$. With $\frac{0}{0}$, do this on top and differentiate the bottom too.`,
      r`$g(x) = \frac{\int_2^{f(x)} 2t\,dt}{x - 2}$, $f(2) = 2$, $f'(2) = \frac{1}{8}$. What is $\lim_{x \to 2} g(x)$?`,
      r`$\frac{1}{2}$`,
      [[r`4`, r`You left out $f'(2)$.`], [r`$\frac{1}{8}$`, r`That is only $f'(2)$. Multiply by the inside value.`]],
      r`The top becomes $2 f(x) \cdot f'(x)$ and the bottom becomes 1.`
    )
  ),
};
