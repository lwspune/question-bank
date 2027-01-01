import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Sets, Relations and Functions: Sets, Relations and Types of Functions. */
export const TEACH: TeachSet = {
  "cetsrf-sets-cartesian-product-and-subset-counts": teaching(
    r`$A \times B$ has $n(A) \times n(B)$ pairs. A set of $m$ things has $2^m$ subsets. For "at least", take away the small ones.`,
    step(
      r`$n(A)$ is how many members A has. $A \times B$ is every pair (one from A, one from B), so it has $n(A) \times n(B)$ members. A set with $m$ members has $2^m$ subsets, as each member is either in or out.`,
      r`$n(A) = 3$, $n(B) = 2$. How many subsets does $A \times B$ have?`,
      r`64`,
      [[r`32`, r`That is $2^{3+2}$. The pairs are 3 times 2, not 3 plus 2.`], [r`6`, r`6 counts the pairs. The question asks for subsets of those pairs.`]],
      r`First count the pairs. Then raise 2 to that number.`
    ),
    step(
      r`"At least 3 members" means all subsets except those with 0, 1 or 2. With $m$ members there is 1 empty subset, $m$ subsets with one member, and $\dfrac{m(m-1)}{2}$ with two.`,
      r`A set has 5 members. How many subsets have at least 3?`,
      r`16`,
      [[r`31`, r`You removed only the empty set. Those with 1 or 2 members must go too.`], [r`26`, r`You kept the subsets with 2 members. "At least 3" leaves them out.`]],
      r`There are 32 subsets. Remove the ones with 0, 1 and 2 members.`
    ),
    step(
      r`Students and clubs: count the (student, club) links in two ways. Students times clubs each, and clubs times students each. Both give the same number.`,
      r`40 students each join 3 clubs. Each club has 8 students. How many clubs are there?`,
      r`15`,
      [[r`120`, r`120 is the number of links. Each club takes 8 of them.`], [r`5`, r`Each student counts 3 times, once in every club joined.`]],
      r`$40 \times 3 = 8 \times N$.`
    ),
    step(
      r`Two sets of angles $\theta$, each with a rule: turn each rule into $\tan\theta = \dfrac{\sin\theta}{\cos\theta}$. Same value means same set. To clear a root below, multiply top and bottom by $\sqrt{2}+1$: $\dfrac{1}{\sqrt{2}-1} = \dfrac{\sqrt{2}+1}{2-1}$.`,
      r`If $\sin\theta + \cos\theta = \sqrt{3}\sin\theta$, what is $\tan\theta$?`,
      r`$\dfrac{\sqrt{3}+1}{2}$`,
      [[r`$\sqrt{3}-1$`, r`That is $\cot\theta$. Turn it over.`], [r`$\sqrt{3}+1$`, r`$(\sqrt{3}-1)(\sqrt{3}+1)$ is 2, not 1.`]],
      r`Move $\sin\theta$ across: $\cos\theta = (\sqrt{3}-1)\sin\theta$.`
    )
  ),

  "cetsrf-one-one-and-onto": teaching(
    r`One-one: no two inputs share an output. Onto: every value in the target set is reached.`,
    step(
      r`A function is one-one if different inputs always give different outputs. One pair of inputs with the same output is enough to break it.`,
      r`Which is not one-one on all real numbers?`,
      r`$x^2$`,
      [[r`$2x + 1$`, r`Two different inputs always give two different values here.`], [r`$x^3$`, r`A bigger input always gives a bigger cube, so no value repeats.`]],
      r`Try the inputs 2 and $-2$ in each.`
    ),
    step(
      r`Onto asks if every $y$ is reached. Put $y = f(x)$ and solve for $x$. For $y = \frac{x+2}{x-1}$ we get $x = \frac{y+2}{y-1}$, so $y = 1$ is never reached.`,
      r`Which value does $f(x) = \dfrac{3x+1}{x-2}$ never take?`,
      r`3`,
      [[r`2`, r`2 is the input that is not allowed. The question is about outputs.`], [r`$-\frac{1}{3}$`, r`$x = -\frac{1}{3}$ is only the input that makes the top 0. The question is about outputs.`]],
      r`Solve $y(x-2) = 3x+1$ for $x$. Which $y$ makes the bottom 0?`
    ),
    step(
      r`A cubic runs from far below 0 to far above it, so it crosses at least once. If it only goes up, it cannot cross twice. It only goes up when its slope (derivative) $f'(x)$ is always plus: for $x^3 + x$ that is $3x^2 + 1$.`,
      r`How many real roots has $x^3 + 2x - 5 = 0$?`,
      r`Exactly one`,
      [[r`Three`, r`The degree gives the most possible. This curve never turns back.`], [r`None`, r`It goes from far below 0 to far above 0, so it must cross.`]],
      r`The slope is $3x^2 + 2$. Can that be minus?`
    ),
    step(
      r`A parabola is not one-one on all real numbers. Keep only one side of its turning point and it becomes one-one. $(x+1)^2 - 1$ turns where the bracket is 0, so keep $x \geq -1$.`,
      r`On which set is $(x-3)^2$ one-one?`,
      r`$x \geq 3$`,
      [[r`$x \geq 0$`, r`Here 2 and 4 are both allowed, and they give the same value.`], [r`All real $x$`, r`Both sides of the turning point give the same values.`]],
      r`Find where the curve turns. Keep one side of it.`,
      { title: "Keep one side of the turn", axes: true, y: [-2, 5], items: [{ kind: "curve", f: "(x+1)^2 - 1", x: [-1, 1.4], tone: "brand" }, { kind: "curve", f: "(x+1)^2 - 1", x: [-3.4, -1], tone: "muted" }] }
    )
  ),

  "cetsrf-greatest-integer-equations": teaching(
    r`$[x] = k$ means $k \leq x < k+1$. Solve for $[x]$ first, then turn each answer into its interval.`,
    step(
      r`$[x]$ is the greatest whole number that is not more than $x$. On a number line, step left to the first whole number. So $[3.7] = 3$.`,
      r`What is $[-1.4]$?`,
      r`$-2$`,
      [[r`$-1$`, r`$-1$ is to the right of $-1.4$, so it is bigger than it.`], [r`1`, r`The sign stays. Look on the left of $-1.4$.`]],
      r`Find the whole number just to the left of $-1.4$.`
    ),
    step(
      r`So $[x] = 2$ is true for 2, 2.5 and 2.99, but not for 3. We write this as $[2, 3)$: a square bracket keeps the end, a round one leaves it out.`,
      r`Which $x$ give $[x] = 5$?`,
      r`$[5, 6)$`,
      [[r`$[5, 6]$`, r`At the right end, $[x]$ has already moved up by one.`], [r`$(4, 5]$`, r`4.5 gives $[x] = 4$, so this is one step too low.`]],
      r`It starts at 5 and stops just before the next whole number.`
    ),
    step(
      r`For a quadratic in $[x]$, treat $[x]$ as one unknown $t$. Solve for $t$, turn each value into its interval, and join them.`,
      r`Solve $[x]^2 - 7[x] + 12 = 0$.`,
      r`$[3, 5)$`,
      [[r`$\{3, 4\}$`, r`Those are the values of $[x]$. Many $x$ share each one.`], [r`$[3, 5]$`, r`Test 5: $25 - 35 + 12$ is not 0.`]],
      r`$t = 3$ or $4$. Write the interval for each.`
    ),
    step(
      r`If the bracket holds something like $2x - 5$, write the interval for the whole of it, then solve for $x$.`,
      r`Which $x$ give $[2x - 1] = 3$?`,
      r`$2 \leq x < \frac{5}{2}$`,
      [[r`$3 \leq x < 4$`, r`That range is for $2x - 1$. Now solve for $x$.`], [r`$2 \leq x < 3$`, r`The 4 must also have 1 added and be halved.`]],
      r`Start with $3 \leq 2x - 1 < 4$.`
    )
  ),

  "cetsrf-polynomial-identities-compare-coefficients": teaching(
    r`True for every x means the $x$ terms match and the plain numbers match.`,
    step(
      r`An identity is true for every $x$. So the number in front of $x$ must be the same on both sides, and the plain numbers too. That gives two equations.`,
      r`$2ax + (a+b) = 10x + 7$ for all $x$. Find $a$ and $b$.`,
      r`$a = 5$, $b = 2$`,
      [[r`$a = 10$, $b = -3$`, r`The number in front of $x$ is $2a$, not $a$.`], [r`$a = 5$, $b = 7$`, r`The plain number on the left is $a + b$, not $b$.`]],
      r`Match $2a$ with 10, then $a + b$ with 7.`
    ),
    step(
      r`$f(x+1)$ means put $x+1$ wherever $x$ stood. Then take away $f(x)$. The top power cancels, so a quadratic leaves only a linear result.`,
      r`$f(x) = x^2$. What is $f(x+1) - f(x)$?`,
      r`$2x + 1$`,
      [[r`1`, r`$(x+1)^2$ is not $x^2 + 1$. It has a middle term.`], [r`$2x$`, r`Open $(x+1)^2$ fully. There is a number at the end.`]],
      r`$(x+1)^2 = x^2 + 2x + 1$.`
    ),
    step(
      r`For $f(x) = bx^2 + cx + d$, the same work gives $f(x+1) - f(x) = 2bx + b + c$. The $d$ cancels, so it can be anything. Now match the two sides.`,
      r`If $f(x+1) - f(x) = 6x + 1$, what are $b$ and $c$?`,
      r`$b = 3$, $c = -2$`,
      [[r`$b = 3$, $c = 1$`, r`The plain number is $b + c$, not just $c$.`], [r`$b = 6$, $c = -5$`, r`The number in front of $x$ is $2b$, not $b$.`]],
      r`$2b = 6$ and $b + c = 1$.`
    )
  ),
};
