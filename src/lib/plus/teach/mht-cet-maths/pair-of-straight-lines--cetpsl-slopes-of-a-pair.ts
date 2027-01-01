import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Pair of Straight Lines: Slopes of a Homogeneous Pair. */
export const TEACH: TeachSet = {
  "cetpsl-sum-and-product-of-slopes": teaching(
    r`Slopes: sum $-\frac{2h}{b}$, product $\frac{a}{b}$. Divide by the number with $y^2$. Build other things from these two.`,
    step(
      r`$3x^2 + 4xy + y^2 = 0$ is two lines through the origin, each $y = mx$. Put $mx$ for $y$ and cancel $x^2$: $3 + 4m + m^2 = 0$. Its two roots are the two slopes.`,
      r`Put $y = mx$ in $x^2 - 5xy + 6y^2 = 0$. What do you get?`,
      r`$6m^2 - 5m + 1 = 0$`,
      [[r`$m^2 - 5m + 6 = 0$`, r`The $m$ goes where $y$ is, so $m^2$ sits with the 6.`], [r`$6m^2 - 5m = 0$`, r`The $x^2$ term leaves a 1 behind after you cancel.`]],
      r`$x^2$ stays, $xy$ turns into $mx^2$, and $y^2$ turns into $m^2x^2$.`
    ),
    step(
      r`So for $ax^2 + 2hxy + by^2 = 0$ you need no solving. The slopes add to $-\frac{2h}{b}$ and multiply to $\frac{a}{b}$. Here $2h$ is the whole number with $xy$.`,
      r`What is the product of the slopes of $2x^2 + 7xy + 4y^2 = 0$?`,
      r`$\frac{1}{2}$`,
      [[r`$2$`, r`You divided by the number with $x^2$. Divide by the one with $y^2$.`], [r`$-\frac{7}{4}$`, r`That is the sum of the slopes.`]],
      r`Number with $x^2$ over number with $y^2$.`
    ),
    step(
      r`If one slope is given, the product gives the other one. Then the sum gives the missing number.`,
      r`One line of $3x^2 + kxy + y^2 = 0$ has slope $-1$. What is $k$?`,
      r`$4$`,
      [[r`$-4$`, r`The sum of the slopes is $-k$, not $k$.`], [r`$-2$`, r`The product is plus 3, so the other slope is minus too.`]],
      r`$(-1) \times m = 3$. Find $m$, add the two, and set that equal to $-k$.`
    ),
    step(
      r`Let the sum be $S$ and the product $P$. Then $m_1^2 + m_2^2 = S^2 - 2P$ and $m_1^3 + m_2^3 = S^3 - 3PS$. A slope is $\tan$ of the angle with the x-axis, so $\tan(\alpha + \beta) = \dfrac{S}{1 - P}$.`,
      r`The lines $x^2 - 4xy + 2y^2 = 0$ make angles $\alpha$ and $\beta$ with the x-axis. What is $\tan(\alpha + \beta)$?`,
      r`$4$`,
      [[r`$\frac{4}{3}$`, r`The bottom is $1 - P$, not $1 + P$.`], [r`$2$`, r`That is only $S$. Now divide it by $1 - P$.`]],
      r`Here $S = 2$ and $P = \frac{1}{2}$. Put them into $\dfrac{S}{1 - P}$.`
    )
  ),

  "cetpsl-slope-ratio-identity": teaching(
    r`Slopes as $m : n$ means $\dfrac{(m + n)^2}{mn} = \dfrac{4h^2}{ab}$.`,
    step(
      r`"Slopes in the ratio $2 : 3$" means they are $2t$ and $3t$ for some number $t$.`,
      r`Two slopes are in the ratio $1 : 2$ and add to 6. What are they?`,
      r`$2$ and $4$`,
      [[r`$3$ and $6$`, r`These are in the ratio, but they add to 9.`], [r`$1$ and $2$`, r`These add to 3. The number $t$ is not 1 here.`]],
      r`Call them $t$ and $2t$. Then $3t = 6$.`
    ),
    step(
      r`We can get rid of $t$. Square the sum and divide by the product. For $2t$ and $3t$ that is $\dfrac{25t^2}{6t^2} = \dfrac{25}{6}$.`,
      r`For slopes in the ratio $1 : 3$, what is $\dfrac{(m_1 + m_2)^2}{m_1 m_2}$?`,
      r`$\frac{16}{3}$`,
      [[r`$\frac{4}{3}$`, r`Square the sum on top.`], [r`$16$`, r`Divide by the product too.`]],
      r`Use $t$ and $3t$. The sum is $4t$ and the product is $3t^2$.`
    ),
    step(
      r`From the equation, the sum is $-\frac{2h}{b}$ and the product $\frac{a}{b}$. So the same fraction is $\dfrac{4h^2}{ab}$. For ratio $1 : 4$ this gives $\frac{25}{4} = \frac{4h^2}{ab}$.`,
      r`The slopes are in the ratio $1 : 2$. What is $ab : h^2$?`,
      r`$8 : 9$`,
      [[r`$9 : 8$`, r`This is turned over. Keep $ab$ first, as the question asks.`], [r`$2 : 9$`, r`You lost the 4 in $4h^2$.`]],
      r`Start from $\dfrac{9}{2} = \dfrac{4h^2}{ab}$ and cross multiply.`
    ),
    step(
      r`It works backwards too. Given a link between $h^2$ and $ab$, find $\frac{4h^2}{ab}$. Then see which ratio gives that number.`,
      r`If $5h^2 = 9ab$, what is the ratio of the slopes?`,
      r`$1 : 5$`,
      [[r`$5 : 9$`, r`These are the numbers in the link, not the slopes.`], [r`$1 : 3$`, r`That ratio gives $\frac{16}{3}$. Check what $\frac{4h^2}{ab}$ is here.`]],
      r`$\dfrac{h^2}{ab} = \dfrac{9}{5}$. Take 4 times that, then test each ratio.`
    )
  ),

  "cetpsl-common-line-and-perpendicular-to-a-given-line": teaching(
    r`A line is in the pair if putting it in gives 0 for every $x$. Perpendicular: use the turned over slope with the sign changed.`,
    step(
      r`To test if a line is one of the pair, put it into the equation. If everything cancels to 0, it belongs.`,
      r`Which line belongs to $x^2 - 5xy + 6y^2 = 0$?`,
      r`$x = 2y$`,
      [[r`$y = 2x$`, r`This gives $15x^2$, not 0.`], [r`$y = x$`, r`This gives $2x^2$, not 0.`]],
      r`Put each one in and add up the three terms.`
    ),
    step(
      r`"The two pairs have a common line": split the easy pair into its lines. Then put a line into the other pair.`,
      r`$y = x$ is one line of $2x^2 + 3xy + py^2 = 0$. What is $p$?`,
      r`$-5$`,
      [[r`$5$`, r`$2 + 3 + p = 0$. Move the numbers across with care.`], [r`$1$`, r`That is for $y = -x$.`]],
      r`Put $x$ for $y$. Every term then has $x^2$.`
    ),
    step(
      r`The shared line can be either of the two. So try both, and you may get two values of $p$.`,
      r`$px^2 + 5xy + 3y^2 = 0$ shares a line with $x^2 - y^2 = 0$. What can $p$ be?`,
      r`$-8$ or $2$`,
      [[r`$8$ or $-2$`, r`Both signs are turned. $p$ must cancel the other numbers.`], [r`Only $-8$`, r`That uses $y = x$ alone. $y = -x$ is a line too.`]],
      r`Put $y = x$, then put $y = -x$.`
    ),
    step(
      r`"One line is perpendicular to $y = mx$": that line has slope $-\frac{1}{m}$. Put this slope into the pair and make it 0.`,
      r`One line of $x^2 + kxy + 2y^2 = 0$ is perpendicular to $y = 2x$. What is $k$?`,
      r`$3$`,
      [[r`$-\frac{9}{2}$`, r`You put in $y = 2x$ itself. We need the line at right angles.`], [r`$\frac{9}{2}$`, r`The slope must be turned over, not only given a minus.`]],
      r`The slope needed is $-\frac{1}{2}$. Put $y = -\frac{x}{2}$ in the pair.`
    )
  ),
};
