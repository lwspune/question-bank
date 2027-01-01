import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Limits: Existence, One-Sided Limits and Limits at Infinity. */
export const TEACH: TeachSet = {
  "cetlim-what-a-limit-says": teaching(
    r`A limit is where the values head as $x$ gets close to $a$. The value at $a$ itself does not count.`,
    step(
      r`Watch $x + 4$ as $x$ creeps towards 1. At $0.9$ it is $4.9$, at $0.99$ it is $4.99$. The values head to 5. That is the limit, written $\lim_{x\to1} (x + 4) = 5$.`,
      r`$x$ is $2.9, 2.99, 3.01$. Where does $2x + 1$ head?`,
      r`7`,
      [[r`$6.98$`, r`That is its value at one point near 3. Move closer and it keeps changing.`], [r`6`, r`You left out the plus 1.`]],
      r`Put $x = 2.99$, then $x = 2.999$. Which number do you keep nearing?`
    ),
    step(
      r`The limit looks only at points near $a$, never at $a$ itself. So the value at $a$ can be odd, or missing, and the limit stays the same.`,
      r`$f(x) = x + 5$ when $x \neq 2$, and $f(2) = 100$. What is $\lim_{x\to2} f(x)$?`,
      r`7`,
      [[r`100`, r`That is the value at 2. The limit looks only near 2.`], [r`It does not exist`, r`A jump at one point does not matter. Both sides still head to one number.`]],
      r`Try $x = 1.99$ and $x = 2.01$. Which rule do they use?`
    ),
    step(
      r`For a sum, a product or a fraction with a bottom that is not 0, there is no trouble. Just put the number in.`,
      r`What is $\lim_{x\to2} \frac{x^2 + 2}{x + 1}$?`,
      r`2`,
      [[r`6`, r`That is only the top. Divide by the bottom.`], [r`$\frac{4}{3}$`, r`You left out the plus 2 on top.`]],
      r`Work out the top at 2, then the bottom at 2.`
    ),
    step(
      r`If you get $\frac{0}{0}$, the work is not finished. Factor and cancel. Near 2, $\frac{x^2 - 4}{x - 2}$ is the same as $x + 2$, so it heads to 4.`,
      r`What is $\lim_{x\to3} \frac{x^2 - 9}{x - 3}$?`,
      r`6`,
      [[r`0`, r`$\frac{0}{0}$ is not 0. Cancel first.`], [r`It does not exist`, r`There is no value at 3, but the values near 3 still head to one number.`]],
      r`$x^2 - 9 = (x - 3)(x + 3)$.`
    )
  ),

  "cetlim-one-sided-limits": teaching(
    r`Work the left side and the right side. Same number: that is the limit. Different: no limit.`,
    step(
      r`Walk along this graph towards $x = 2$. From the left you are at height 1: the left-hand limit. From the right you are at height 3: the right-hand limit. In short, $x \to 2^-$ means from the left and $x \to 2^+$ from the right.`,
      r`$f(x) = 2x$ for $x < 1$, and $x + 4$ for $x > 1$. What is the right-hand limit at 1?`,
      r`5`,
      [[r`2`, r`That is from the left piece. Right means $x$ is bigger than 1.`], [r`4`, r`You left out the $x$ in $x + 4$.`]],
      r`Just to the right of 1, which rule holds? Use that one.`,
      { title: "Two sides of x = 2", axes: true, x: [0, 4], y: [0, 4], items: [{ kind: "segment", from: [0, 1], to: [2, 1], tone: "brand" }, { kind: "segment", from: [2, 3], to: [4, 3], tone: "amber" }, { kind: "segment", from: [2, 0], to: [2, 3], dash: true, tone: "muted" }] }
    ),
    step(
      r`The limit exists only when both sides head to the same number. Then that number is the limit.`,
      r`$f(x) = x + 1$ for $x < 2$, and $5 - x$ for $x > 2$. What is $\lim_{x\to2} f(x)$?`,
      r`3`,
      [[r`It does not exist`, r`Two rules do not mean two answers. Work out both sides.`], [r`6`, r`Do not add the two sides. Compare them.`]],
      r`Put 2 into the left rule, then into the right rule.`
    ),
    step(
      r`A modulus changes its rule at 0. $|x|$ is $x$ when $x$ is plus, and $-x$ when $x$ is minus. In $|x - a|$ the change is at $a$.`,
      r`What is the left-hand limit of $\frac{|x - 4|}{x - 4}$ at 4?`,
      r`$-1$`,
      [[r`1`, r`Left of 4, $x - 4$ is minus, but $|x - 4|$ is plus.`], [r`0`, r`The top and bottom have the same size, so it cannot be 0.`]],
      r`Try $x = 3.9$: what are the top and the bottom?`
    ),
    step(
      r`Do not decide just by seeing a modulus. Work both sides. For $\frac{x}{|x| + x^2}$, the right side is $\frac{x}{x + x^2} = \frac{1}{1 + x}$, heading to 1. The left is $\frac{x}{-x + x^2} = \frac{1}{x - 1}$, heading to $-1$. So it has no limit.`,
      r`What is $\lim_{x\to0} \frac{|x|}{|x| + x^2}$?`,
      r`1`,
      [[r`It does not exist`, r`The top is plus on both sides now. Work both sides.`], [r`0`, r`Top and bottom both go to 0. Divide by $|x|$ first.`]],
      r`$x^2 = |x|^2$. Divide top and bottom by $|x|$.`
    )
  ),

  "cetlim-greatest-integer-and-sign-near-a-point": teaching(
    r`$[x]$ rounds $x$ down to a whole number. At a whole number $n$: left gives $n - 1$, right gives $n$.`,
    step(
      r`$[x]$ is the biggest whole number that is not more than $x$. So $[2.7] = 2$ and $[5] = 5$. Its graph is a staircase.`,
      r`What is $[-0.4]$?`,
      r`$-1$`,
      [[r`0`, r`0 is more than $-0.4$. Go down, not up.`], [r`$-0.4$`, r`$[x]$ is always a whole number.`]],
      r`On a number line, go left from $-0.4$ to the first whole number.`,
      { title: "The staircase [x]", axes: true, x: [0, 4], y: [0, 4], items: [{ kind: "segment", from: [0, 0], to: [1, 0], tone: "brand" }, { kind: "segment", from: [1, 1], to: [2, 1], tone: "brand" }, { kind: "segment", from: [2, 2], to: [3, 2], tone: "brand" }, { kind: "segment", from: [3, 3], to: [4, 3], tone: "brand" }] }
    ),
    step(
      r`At a whole number there is a jump. Just left of 2, say $1.99$, $[x]$ is 1. Just right, $2.01$, it is 2. The sides differ, so $[x]$ has no limit there.`,
      r`What is $\lim_{x\to5^-}[x]$?`,
      r`4`,
      [[r`5`, r`5 is what you get from the right side. Here $x$ is below 5.`], [r`$4.99$`, r`$[x]$ is a whole number. It drops the part after the point.`]],
      r`Take $x = 4.99$ and find $[x]$.`
    ),
    step(
      r`On one side of a point, $[x]$ stays fixed. So put that number in its place, then find the limit as usual.`,
      r`What is $\lim_{x\to3^-} \frac{[x] + x}{x}$?`,
      r`$\frac{5}{3}$`,
      [[r`2`, r`Left of 3, $[x]$ is not 3.`], [r`$\frac{2}{3}$`, r`You left out the $x$ on top.`]],
      r`Just left of 3, $[x] = 2$. The expression is $\frac{2 + x}{x}$.`
    ),
    step(
      r`Just left of 0 there are two things to swap: $[x]$ becomes $-1$, and $|x|$ becomes $-x$.`,
      r`What is $\lim_{x\to0^-} \frac{x[x]}{|x|}$?`,
      r`1`,
      [[r`$-1$`, r`$\frac{x}{|x|}$ is $-1$ here, and $[x]$ is minus too.`], [r`0`, r`Left of 0, $[x]$ is not 0. Even $[-0.001]$ is below 0.`]],
      r`Write $\frac{x}{-x} \times (-1)$.`
    )
  ),

  "cetlim-limits-at-infinity": teaching(
    r`As $x$ grows huge, only the highest powers matter. Divide by the highest power.`,
    step(
      r`Let $x$ grow very big, written $x \to \infty$. Then $\frac{3}{x}$ gets tiny: at $x = 1000$ it is $0.003$. So a number divided by a huge $x$ heads to 0.`,
      r`As $x \to \infty$, what does $5 + \frac{3}{x}$ head to?`,
      r`5`,
      [[r`8`, r`That puts $x = 1$. Here $x$ is huge.`], [r`0`, r`Only the fraction goes to 0. The 5 stays.`]],
      r`What happens to the fraction? What stays?`
    ),
    step(
      r`For a fraction of two polynomials, divide every term by the highest power of $x$. The small pieces die. With equal powers, the front numbers are left. The graph shows one such curve levelling off.`,
      r`What is $\lim_{x\to\infty} \frac{4x^2 + x}{2x^2 + 9}$?`,
      r`2`,
      [[r`4`, r`Divide by the front number below too.`], [r`$\frac{1}{2}$`, r`You turned it over. Top front number over bottom front number.`]],
      r`Divide all by $x^2$: $\frac{4 + 1/x}{2 + 9/x^2}$.`,
      { title: "The curve settles down", axes: { ticks: false }, x: [0, 10], y: [0, 4], items: [{ kind: "curve", f: "3*x^2/(x^2+4)", x: [0, 10] }, { kind: "segment", from: [0, 3], to: [10, 3], dash: true, tone: "muted" }] }
    ),
    step(
      r`If the bottom has the higher power, it wins and the limit is 0. If the top has the higher power, the value grows without end.`,
      r`What is $\lim_{x\to\infty} \frac{7x + 2}{x^2 + 1}$?`,
      r`0`,
      [[r`7`, r`The powers are not equal: $x$ on top, $x^2$ below.`], [r`$\infty$`, r`The bigger power is below, so the bottom grows faster.`]],
      r`Compare the highest power on top and below.`
    ),
    step(
      r`A sum with $n$ terms must first become one formula. For squares it is $\frac{n(n+1)(2n+1)}{6}$, which grows like $\frac{n^3}{3}$.`,
      r`What is $\lim_{n\to\infty} \frac{1 + 2 + \dots + n}{n^2}$?`,
      r`$\frac{1}{2}$`,
      [[r`0`, r`Each part is small, but there are $n$ of them. Add first.`], [r`1`, r`The terms are not all $n$. Use the formula for the sum.`]],
      r`$1 + 2 + \dots + n = \frac{n(n+1)}{2}$.`
    )
  ),

  "cetlim-finite-limit-forces-vanishing": teaching(
    r`Divide first. Make the $x$ term zero to get $a$. Then the constant gives $b$.`,
    step(
      r`A finite limit means the limit is a number. For that, nothing may keep growing. A leftover like $2x$ grows without end, so the $x$ terms must cancel.`,
      r`For which $a$ does $3x + 5 - ax$ have a finite limit as $x \to \infty$?`,
      r`3`,
      [[r`5`, r`5 is a constant. It does no harm.`], [r`0`, r`Then $3x$ stays and grows.`]],
      r`Collect the $x$ terms: $(3 - a)x + 5$.`
    ),
    step(
      r`With a fraction, divide first: $\frac{x^2 + 2x + 3}{x + 1} = x + 1 + \frac{2}{x + 1}$, because $(x + 1)(x + 1) = x^2 + 2x + 1$ and 2 is left over. The last piece heads to 0.`,
      r`$\frac{x^2 + 5x + 7}{x + 2}$ equals`,
      r`$x + 3 + \frac{1}{x + 2}$`,
      [[r`$x + 3 + \frac{7}{x + 2}$`, r`$(x + 2)(x + 3)$ already uses 6 of the 7.`], [r`$x + 5 + \frac{7}{x + 2}$`, r`That divides by $x$ only. The bottom is $x + 2$.`]],
      r`$(x + 2)(x + 3) = x^2 + 5x + 6$. What is left over?`
    ),
    step(
      r`Now take away $ax + b$. Put the $x$ terms together. Their number must be 0, and that fixes $a$.`,
      r`$\frac{2x^2 + x}{x + 1} = 2x - 1 + \frac{1}{x + 1}$. Which $a$ gives $\lim_{x\to\infty}$ of this minus $ax + b$ a finite value?`,
      r`2`,
      [[r`$-1$`, r`That is the constant. It matters for $b$, not for $a$.`], [r`1`, r`The front number of $x$ in the quotient is not 1.`]],
      r`The $x$ terms are $2x - ax$.`
    ),
    step(
      r`Once $a$ is fixed, the leftover fraction goes to 0. What stays is the constant. So for $x + 1 - ax - b$ with $a = 1$, the limit is $1 - b$.`,
      r`$\frac{x^3 + 1}{x^2 + 1} = x + \frac{1 - x}{x^2 + 1}$. The limit of this minus $(ax + b)$ is 3. Find $a, b$.`,
      r`$a = 1, b = -3$`,
      [[r`$a = 1, b = 3$`, r`Check the sign in front of $b$ before you set it to 3.`], [r`$a = 1, b = -2$`, r`The 1 sits inside the fraction, which goes to 0.`]],
      r`The quotient is $x$, with no constant. So the limit is $0 - b$.`
    )
  ),

  "cetlim-infinity-minus-infinity": teaching(
    r`Huge minus huge: multiply by the partner with plus, then divide by the highest power.`,
    step(
      r`Huge minus huge is not always 0. Take $(x + 5) - x$: both parts grow without end, yet the difference stays 5.`,
      r`What does $(2x + 7) - (2x + 3)$ head to as $x \to \infty$?`,
      r`4`,
      [[r`0`, r`The $2x$ parts cancel, but other terms stay.`], [r`$\infty$`, r`The growing parts cancel each other.`]],
      r`Open the brackets and cancel.`
    ),
    step(
      r`With a root, multiply and divide by the same two terms joined by plus. Then $(\sqrt{A} - \sqrt{B})(\sqrt{A} + \sqrt{B}) = A - B$, and the root goes from the top.`,
      r`$\sqrt{x^2 + 6x} - x$ becomes`,
      r`$\frac{6x}{\sqrt{x^2 + 6x} + x}$`,
      [[r`$\frac{6x}{\sqrt{x^2 + 6x} - x}$`, r`The partner below has a plus.`], [r`$\sqrt{6x}$`, r`You cannot take the root of one term at a time.`]],
      r`The top is $(x^2 + 6x) - x^2$. What goes below?`
    ),
    step(
      r`Now divide top and bottom by $x$. For $\sqrt{x^2 + 4x} - x$ you get $\frac{4}{\sqrt{1 + 4/x} + 1}$, which heads to $\frac{4}{2} = 2$.`,
      r`What is $\lim_{x\to\infty} (\sqrt{x^2 + 6x} - x)$?`,
      r`3`,
      [[r`6`, r`The bottom has two terms that each head to 1.`], [r`0`, r`You cannot drop the $6x$ and then take $x - x$.`]],
      r`The fraction becomes $\frac{6}{\sqrt{1 + 6/x} + 1}$.`
    ),
    step(
      r`For a cube root, call it $a$ and call $x$ $b$. Use $a - b = \frac{a^3 - b^3}{a^2 + ab + b^2}$. For $\sqrt[3]{x^3 + 6x^2} - x$ the top is $6x^2$. Below are three terms, each close to $x^2$. So it heads to $\frac{6}{3} = 2$.`,
      r`What is $\lim_{x\to\infty} (\sqrt[3]{x^3 + 9x^2} - x)$?`,
      r`3`,
      [[r`9`, r`Divide by the three terms below.`], [r`$\frac{9}{2}$`, r`A square root gives two terms below. A cube root gives three.`]],
      r`First find the top, $a^3 - b^3$. Then see what each term below is close to.`
    )
  ),
};
