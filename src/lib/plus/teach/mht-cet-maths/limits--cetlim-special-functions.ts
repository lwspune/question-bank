import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Limits and Continuity: Discontinuities of [x], |x| and sgn x. */
export const TEACH: TeachSet = {
  "cetlim-gif-discontinuous-at-integers": teaching(
    r`$[x]$ jumps at every integer. To count jumps, count the integers, and check the ends.`,
    step(
      r`$[x]$ is the greatest integer not above $x$, so $[2.7] = 2$. Its graph is a staircase. It steps up by 1 at each integer.`,
      r`What is $[x]$ when $x$ is just a little less than $-2$?`,
      r`$-3$`,
      [[r`$-2$`, r`$-2$ is above a number like $-2.1$. Go down.`], [r`$-1$`, r`$-1$ is above $x$. Go down, not up.`]],
      r`Take $x = -2.1$. Which integer sits just below it?`,
      { title: "The staircase [x]", axes: true, x: [0, 4], y: [-0.5, 3.5], points: { A: [0, 0], B: [1, 1], C: [2, 2], D: [3, 3] }, names: { A: "", B: "", C: "", D: "" }, items: [{ kind: "segment", from: "A", to: [1, 0] }, { kind: "segment", from: "B", to: [2, 1] }, { kind: "segment", from: "C", to: [3, 2] }, { kind: "segment", from: "D", to: [4, 3] }] }
    ),
    step(
      r`So the jumps are exactly at the integers. For an open interval, count the integers strictly inside it. Remember 0.`,
      r`How many jumps does $[x]$ have in $(-2.5, 4)$?`,
      r`6`,
      [[r`5`, r`Count again, and do not miss 0.`], [r`7`, r`4 is the open end, so it is not inside.`]],
      r`List them: start at $-2$ and stop before 4.`
    ),
    step(
      r`At the ends of a closed interval, check only the side inside. At an integer left end, $[x]$ agrees with its right side. At an integer right end, the left side is 1 less than the value there.`,
      r`How many points of discontinuity (jumps) does $[x]$ have on $[0, 3]$?`,
      r`3`,
      [[r`4`, r`At 0 there is only the right side, and it agrees with $[0]$.`], [r`2`, r`Check 3: just before it $[x] = 2$, but $[3] = 3$.`]],
      r`Test 0, 1, 2 and 3 one at a time.`
    ),
    step(
      r`$[kx]$ jumps when $kx$ is an integer. So $[2x]$ jumps at every half.`,
      r`How many jumps does $[3x]$ have in $(0, 1)$?`,
      r`2`,
      [[r`0`, r`There is no integer $x$ inside, but $3x$ does pass integers.`], [r`3`, r`$x = 1$ is not inside the open interval.`]],
      r`Solve $3x = 1$, $3x = 2$, and so on.`
    )
  ),

  "cetlim-sign-jumps-modulus-over-itself": teaching(
    r`$\frac{x - a}{|x - a|}$ is 1 on the right and $-1$ on the left: a jump no value can fix.`,
    step(
      r`$|x - a|$ drops the minus sign. So $\frac{x - a}{|x - a|}$ is just the sign: 1 when $x$ is above $a$, and $-1$ when below.`,
      r`What is $\frac{x - 4}{|x - 4|}$ at $x = 1$?`,
      r`$-1$`,
      [[r`1`, r`The top is $-3$, but only the bottom loses the minus.`], [r`$-3$`, r`Divide by the bottom, which is 3.`]],
      r`Work out the top and the bottom separately.`
    ),
    step(
      r`So the function jumps at $a$, and no value of $f(a)$ can join the two sides. Do not cancel $|x - 1|$ against $x - 1$.`,
      r`For $f(x) = \frac{x^2 - 1}{|x - 1|}$, what is the left limit at 1?`,
      r`$-2$`,
      [[r`2`, r`That is the right side. On the left the sign is $-1$.`], [r`0`, r`The top and bottom are both 0 at 1. Split off the sign first.`]],
      r`$f(x) = (x + 1) \times \frac{x - 1}{|x - 1|}$.`
    ),
    step(
      r`If two pieces each have such a sign plus a number, they can still join. Put $-1$ or 1 for each sign, then equate.`,
      r`$\frac{x - 3}{|x - 3|} + a$ for $x < 3$, and $\frac{|x - 3|}{x - 3} + b$ for $x > 3$, join. What is $a - b$?`,
      r`2`,
      [[r`0`, r`The signs differ on the two sides, so $a$ and $b$ differ.`], [r`$-2$`, r`$-1 + a = 1 + b$. Move the $-1$ across.`]],
      r`On the left the sign is $-1$. On the right it is 1.`
    ),
    step(
      r`When the top holds the factors of the bottom, do not just cancel. Each such pair leaves a sign. If what is left over is not 0 there, that point is a jump.`,
      r`Where is $\frac{x^2 - 5x + 6}{|(x - 2)(x - 3)|}$ discontinuous?`,
      r`At 2 and 3`,
      [[r`Nowhere`, r`The factors do not simply cancel. A sign is left over.`], [r`Only at 2`, r`Check 3 too. The sign also changes there.`]],
      r`The top is $(x - 2)(x - 3)$, so the fraction is a sign.`
    )
  ),

  "cetlim-piecewise-gif-modulus-every-join": teaching(
    r`Check every join, every integer inside a $[x]$ piece, and both ends. Then count the failures.`,
    step(
      r`With several pieces, first list the suspects: where pieces meet, integers inside a piece with $[x]$, and the ends of the domain.`,
      r`$f = x$ on $[0, 1.5)$ and $x + [x]$ on $[1.5, 3]$. Besides 0, which points need a check?`,
      r`1.5, 2 and 3`,
      [[r`Only 1.5`, r`The piece with $[x]$ has integers of its own.`], [r`1, 1.5 and 2`, r`At 1 the formula is just $x$. Also look at the end.`]],
      r`Where does the formula change, where can $[x]$ step, and where does the domain stop?`
    ),
    step(
      r`At each suspect find three numbers: left limit, right limit and value. Use the piece that belongs to each side.`,
      r`What is the left limit of $|x| + [x]$ at 1?`,
      r`1`,
      [[r`2`, r`That is the value at 1. Just below 1, $[x]$ is 0.`], [r`0`, r`$|x|$ is near 1 there, so add it.`]],
      r`Try $x = 0.99$.`
    ),
    step(
      r`At a closed end only one side exists. At the right end, the left limit must equal the value.`,
      r`$f(x) = x + [x]$ on $[0, 2]$. Is it continuous at 2?`,
      r`No, 3 and 4 differ`,
      [[r`Yes, $f(2) = 4$ exists`, r`A value alone is not enough. Compare it with the left side.`], [r`No, it has no right side`, r`An end needs only the side inside the interval.`]],
      r`Find the limit from below 2, then $f(2)$.`
    ),
    step(
      r`At a join, two different formulas may still give the same number. So test it, do not guess.`,
      r`$|x| + [x]$ for $x < 1$, and $x + |x|$ for $x \ge 1$. Is it continuous at 1?`,
      r`No, 1 and 2 differ`,
      [[r`Yes, both give 2`, r`Just below 1, $[x]$ is 0, not 1.`], [r`Yes, $|x|$ is in both`, r`The other parts also matter.`]],
      r`Put 0.99 in the first and 1 in the second.`
    )
  ),

  "cetlim-composite-greatest-integer": teaching(
    r`$[g(x)]$ jumps where $g(x)$ crosses an integer. Find both side limits. If they differ, no value works.`,
    step(
      r`For $[g(x)]$, watch the inside, not $x$. It jumps when $g(x)$ goes through an integer. So $[x^2]$ jumps where $x^2 = 1, 2, 3$ and so on.`,
      r`How many jumps does $[x^2]$ have on $(0, 1.5)$?`,
      r`2`,
      [[r`1`, r`$x^2$ goes past 1 and also past another integer.`], [r`3`, r`$1.5^2 = 2.25$, so $x^2$ never reaches 3.`]],
      r`Here $x^2$ runs from 0 to 2.25.`
    ),
    step(
      r`If the inside only touches an integer and does not cross it, check what happens near there. Near 0, $x^2$ is a tiny plus number.`,
      r`What is $\lim_{x \to 0} [x^2]$?`,
      r`0`,
      [[r`$-1$`, r`$x^2$ is never below 0, on either side.`], [r`It does not exist`, r`Both sides give the same value here.`]],
      r`Try $x = 0.1$ and $x = -0.1$.`
    ),
    step(
      r`With a minus inside: for a number $u$ that is not an integer, $[-u] = -[u] - 1$. For example $[-2.5] = -3$.`,
      r`What is $[-8.3]$?`,
      r`$-9$`,
      [[r`$-8$`, r`$-8$ is above $-8.3$. Go down.`], [r`8`, r`Keep the minus sign inside.`]],
      r`Which integer sits just below $-8.3$?`
    ),
    step(
      r`Now take $[x^2] - [-x^2]$ at 3. Just below 3, $x^2$ is a bit under 9, so it is $8 - (-9) = 17$.`,
      r`What is it just above 3?`,
      r`19`,
      [[r`18`, r`That is the value exactly at 3. Just above, $[-x^2]$ is $-10$.`], [r`17`, r`$x^2$ has now passed 9, so both brackets have moved.`]],
      r`Here $x^2$ is a bit over 9. Find $[x^2]$ and $[-x^2]$.`
    )
  ),

  "cetlim-vanishing-factor-swallows-the-jump": teaching(
    r`A jump times a factor that is 0 there disappears. Check the other factor at each integer.`,
    step(
      r`$[x]$ jumps at integers. But multiply it by a smooth factor that is 0 right there, and both sides come down to 0.`,
      r`What is $\lim_{x \to 2} (x - 2)[x]$?`,
      r`0`,
      [[r`1`, r`That is $[x]$ just below 2. Multiply by $x - 2$.`], [r`2`, r`That is $[x]$ just above 2. Multiply by $x - 2$.`]],
      r`$x - 2$ goes to 0, while $[x]$ stays small.`
    ),
    step(
      r`To remove every jump of $[x]$, the other factor must be 0 at every integer.`,
      r`Which factor is 0 at every integer?`,
      r`$\sin \pi x$`,
      [[r`$\cos \pi x$`, r`At integers it is 1 or $-1$.`], [r`$x$`, r`It is 0 only at one integer.`]],
      r`Try each one at $x = 1$ and $x = 2$.`
    ),
    step(
      r`Where the other factor is not 0, the jump stays. So test each integer.`,
      r`Of 1, 2 and 3, where is $[x](x - 1)(x - 2)$ discontinuous?`,
      r`Only at 3`,
      [[r`At 1, 2 and 3`, r`Some of these make a bracket 0.`], [r`At 1 and 2`, r`Those are where the factor is 0, so the jump goes.`]],
      r`Find where $(x - 1)(x - 2)$ is not 0.`
    ),
    step(
      r`Cos can also vanish at integers. In $\cos\frac{(2x - 1)\pi}{2}$, an integer $x$ gives an odd number of $\frac{\pi}{2}$.`,
      r`Where is $[x]\cos\frac{(2x - 1)\pi}{2}$ discontinuous?`,
      r`Nowhere`,
      [[r`At all integers`, r`$[x]$ jumps there, but look at the cos there too.`], [r`At all non-integers`, r`Between integers both factors are smooth.`]],
      r`Find the cos when $x = 1$, then when $x = 2$.`
    )
  ),
};
