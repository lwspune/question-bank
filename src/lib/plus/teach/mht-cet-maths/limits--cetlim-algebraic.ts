import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Limits: Algebraic Limits, Factorisation, Rationalisation and the x^n - a^n Form. */
export const TEACH: TeachSet = {
  "cetlim-recognise-zero-by-zero": teaching(
    r`Put the number in first. $\frac{0}{0}$ means there is a factor to cancel.`,
    step(
      r`$\lim_{x\to3}$ asks what value the expression heads to as $x$ gets close to 3. First, put 3 into it. If the bottom is not 0, you get an ordinary number, and that is the limit.`,
      r`What is $\lim_{x\to3} \frac{x + 5}{x - 1}$?`,
      r`4`,
      [[r`8`, r`That is only the top.`], [r`$-5$`, r`You put $x = 0$. Use $x = 3$.`]],
      r`Put 3 on top and 3 below.`
    ),
    step(
      r`If you get $\frac{0}{0}$, that is not an answer. It tells you that $x - a$ is hidden in both the top and the bottom. Here $a$ is the number $x$ goes to.`,
      r`Which gives $\frac{0}{0}$ at $x = 2$?`,
      r`$\frac{x^2 - 4}{x - 2}$`,
      [[r`$\frac{x^2 - 4}{x + 2}$`, r`The top is 0, but the bottom is 4. That is just 0.`], [r`$\frac{x + 2}{x - 2}$`, r`The bottom is 0, but the top is 4.`]],
      r`Put 2 into each top and each bottom.`
    ),
    step(
      r`A number that is not 0, divided by 0, is different. Near there the fraction grows without end, so there is no finite limit. Nothing can be cancelled.`,
      r`What about $\lim_{x\to1} \frac{x + 4}{x - 1}$?`,
      r`No finite limit`,
      [[r`5`, r`5 is only the top. The bottom goes to 0.`], [r`0`, r`A fraction with a tiny bottom is huge, not 0.`]],
      r`Try $x = 1.001$. How big is the fraction?`
    ),
    step(
      r`For $\frac{0}{0}$, choose a tool. Polynomials: factor. Square roots: multiply by the same roots joined with the other sign.`,
      r`For $\lim_{x\to9} \frac{\sqrt{x} - 3}{x - 9}$, what do you do?`,
      r`Multiply top and bottom by $\sqrt{x} + 3$`,
      [[r`Write the answer as 0`, r`$\frac{0}{0}$ says nothing yet. The work is not done.`], [r`Multiply top and bottom by $\sqrt{x} - 3$`, r`The same sign keeps a root on top.`]],
      r`You want the top to lose its root: $(a - b)(a + b) = a^2 - b^2$.`
    )
  ),

  "cetlim-factor-and-cancel": teaching(
    r`Factor top and bottom, cancel $x - a$, then put $a$ in. Join two fractions first.`,
    step(
      r`Near $a$, $x$ is not equal to $a$, so $x - a$ may be cancelled. For example, $x^2 - 9 = (x - 3)(x + 3)$.`,
      r`What is $\lim_{x\to3} \frac{x^2 - x - 6}{x - 3}$?`,
      r`5`,
      [[r`0`, r`$\frac{0}{0}$ is not 0. Factor the top first.`], [r`1`, r`Check the sign: the top is $(x - 3)(x + 2)$.`]],
      r`Two numbers with product $-6$ and sum $-1$.`
    ),
    step(
      r`Cubes factor too: $x^3 - a^3 = (x - a)(x^2 + ax + a^2)$. So $x^3 - 1 = (x - 1)(x^2 + x + 1)$.`,
      r`What is $\lim_{x\to2} \frac{x^3 - 8}{x - 2}$?`,
      r`12`,
      [[r`4`, r`You kept only $x^2$. There are three terms.`], [r`8`, r`You missed the middle term $ax$.`]],
      r`Put $x = 2$ into $x^2 + 2x + 4$.`
    ),
    step(
      r`When top and bottom are both polynomials, factor both. The same $x - a$ goes from each.`,
      r`What is $\lim_{x\to2} \frac{x^2 - 4}{x^3 - 8}$?`,
      r`$\frac{1}{3}$`,
      [[r`$\frac{1}{2}$`, r`The cube bracket has three terms: $x^2 + 2x + 4$.`], [r`3`, r`You turned it over. The square is on top.`]],
      r`After cancelling: $\frac{x + 2}{x^2 + 2x + 4}$.`
    ),
    step(
      r`Two fractions that both blow up must be joined. Factor first: $x^3 - x = x(x - 1)(x + 1)$. So $\frac{1}{x - 1} - \frac{2}{x^3 - x} = \frac{x(x + 1) - 2}{x^3 - x}$. Now the top factors and $x - 1$ cancels.`,
      r`What is $\lim_{x\to3} \left(\frac{1}{x - 3} - \frac{6}{x^3 - 4x^2 + 3x}\right)$?`,
      r`$\frac{5}{6}$`,
      [[r`0`, r`Huge minus huge need not be 0. Join the fractions.`], [r`$\frac{6}{5}$`, r`You turned it over. The factor left from the top stays on top.`]],
      r`The bottom is $x(x - 1)(x - 3)$, so the joined top is $x(x - 1) - 6$.`
    )
  ),

  "cetlim-rationalise": teaching(
    r`Multiply by the partner with the other sign. Do it for every pair of roots, then cancel.`,
    step(
      r`$(a - b)(a + b) = a^2 - b^2$. So multiplying a root minus a number by the same with plus removes the root.`,
      r`What is $(\sqrt{x + 4} - 2)(\sqrt{x + 4} + 2)$?`,
      r`$x$`,
      [[r`$x + 8$`, r`The second square is taken away.`], [r`$x + 2$`, r`The square of 2 is 4, and it is taken away.`]],
      r`Square the root, then square the 2, and subtract.`
    ),
    step(
      r`Multiply top and bottom of $\frac{\sqrt{1 + x} - 1}{x}$ by $\sqrt{1 + x} + 1$, its partner. It becomes $\frac{x}{x(\sqrt{1 + x} + 1)}$. Cancel $x$ and put $x = 0$: the limit is $\frac{1}{2}$.`,
      r`What is $\lim_{x\to0} \frac{\sqrt{x + 9} - 3}{x}$?`,
      r`$\frac{1}{6}$`,
      [[r`$\frac{1}{3}$`, r`The bottom is $\sqrt{9} + 3$, two terms.`], [r`0`, r`Cancel the $x$ before you put 0 in.`]],
      r`After cancelling you have $\frac{1}{\sqrt{x + 9} + 3}$.`
    ),
    step(
      r`If both top and bottom have roots, do both. For $\sqrt{x + 3} - 2$ over $\sqrt{x} - 1$ at 1, use both partners. The top becomes $\frac{x - 1}{\sqrt{x + 3} + 2}$, the bottom $\frac{x - 1}{\sqrt{x} + 1}$. Cancel $x - 1$, put 1: $\frac{1 + 1}{2 + 2}$.`,
      r`What is $\lim_{x\to4} \frac{\sqrt{x} - 2}{\sqrt{x + 5} - 3}$?`,
      r`$\frac{3}{2}$`,
      [[r`$\frac{2}{3}$`, r`You turned it over. The partner of the bottom goes on top.`], [r`1`, r`The two roots do not cancel each other. Rationalise both.`]],
      r`Top gives $\frac{x - 4}{\sqrt{x} + 2}$, bottom gives $\frac{x - 4}{\sqrt{x + 5} + 3}$.`
    ),
    step(
      r`Watch the number in front of a root when you square. With letters, both products often give the same factor, like $a - x$, which cancels.`,
      r`What is $(\sqrt{3a + x} - 2\sqrt{x})(\sqrt{3a + x} + 2\sqrt{x})$?`,
      r`$3a - 3x$`,
      [[r`$3a - x$`, r`$(2\sqrt{x})^2$ is $4x$, not $2x$.`], [r`$3a + 5x$`, r`The second square is taken away, not added.`]],
      r`$(3a + x) - (2\sqrt{x})^2$.`
    )
  ),

  "cetlim-x-n-minus-a-n": teaching(
    r`$\frac{x^n - a^n}{x - a}$ heads to $na^{n-1}$, even for roots. Watch the sign if $x$ has a minus.`,
    step(
      r`Factoring shows that for squares you get $2a$, and for cubes $3a^2$. In general $\frac{x^n - a^n}{x - a}$ heads to $na^{n-1}$, the slope of $x^n$ at $a$.`,
      r`What is $\lim_{x\to2} \frac{x^5 - 32}{x - 2}$?`,
      r`80`,
      [[r`16`, r`You left out the $n = 5$ in front.`], [r`160`, r`The power drops by one: use $a^4$.`]],
      r`Use $n = 5$ and $a = 2$.`,
      { title: "Slope of x² at x = 1", axes: { ticks: false }, x: [-1, 3], y: [-1, 5], points: { P: [1, 1] }, names: { P: "" }, items: [{ kind: "curve", f: "x^2", x: [-1, 2.2] }, { kind: "line", through: ["P", [2, 3]], tone: "amber" }] }
    ),
    step(
      r`It works for roots too, as $n$ can be a fraction. For $\frac{x^{1/3} - 2}{x - 8}$: $n = \frac{1}{3}$, $a = 8$, giving $\frac{1}{3} \times 8^{-2/3} = \frac{1}{12}$.`,
      r`What is $\lim_{x\to9} \frac{\sqrt{x} - 3}{x - 9}$?`,
      r`$\frac{1}{6}$`,
      [[r`$\frac{3}{2}$`, r`$n - 1$ is $-\frac{1}{2}$, so the root goes below.`], [r`$\frac{1}{3}$`, r`You left out the $n = \frac{1}{2}$.`]],
      r`$n = \frac{1}{2}$, so it is $\frac{1}{2} \times 9^{-1/2}$.`
    ),
    step(
      r`For two such forms, divide top and bottom by $x - a$. You get $\frac{ma^{m-1}}{na^{n-1}}$.`,
      r`What is $\lim_{x\to2} \frac{x^5 - 32}{x^3 - 8}$?`,
      r`$\frac{20}{3}$`,
      [[r`$\frac{5}{3}$`, r`You left out the powers of 2.`], [r`$\frac{3}{20}$`, r`You turned it over. Check which form is on top.`]],
      r`Top heads to $5 \times 2^4$, bottom to $3 \times 2^2$.`
    ),
    step(
      r`If $x$ is inside with a minus, call it $u$. For $(28 - x)^{1/3} - 3$ over $x - 1$: $u = 28 - x$ heads to 27, and $x - 1 = -(u - 27)$. So the answer is minus.`,
      r`What is $\lim_{x\to3} \frac{\sqrt{12 - x} - 3}{x - 3}$?`,
      r`$-\frac{1}{6}$`,
      [[r`$\frac{1}{6}$`, r`$u$ goes down when $x$ goes up, so there is a minus.`], [r`$-\frac{1}{3}$`, r`You left out the $n = \frac{1}{2}$.`]],
      r`$u = 12 - x$ heads to 9, and $x - 3 = -(u - 9)$.`
    )
  ),

  "cetlim-derivative-in-disguise": teaching(
    r`$\frac{f(x) - f(a)}{x - a}$ is $f'(a)$. For $\frac{0}{0}$ only, differentiate top and bottom separately.`,
    step(
      r`$\frac{f(x) - f(a)}{x - a}$ is the slope of the line joining two points on a curve. As they meet, it becomes the tangent's slope, $f'(a)$. Finding it is called differentiating: $x^n$ gives $nx^{n-1}$, $x$ gives 1, a number gives 0.`,
      r`What is $\lim_{x\to2} \frac{x^3 + x - 10}{x - 2}$?`,
      r`13`,
      [[r`10`, r`That is the value $f(2)$. You want the slope.`], [r`12`, r`The slope of $x$ is 1. Add it.`]],
      r`Here $f(x) = x^3 + x$. Find $f'(2)$.`,
      { title: "Chord turns into tangent", axes: { ticks: false }, x: [-1, 3.5], y: [-1, 8], points: { A: [1, 1], B: [2.5, 6.25] }, names: { A: "", B: "" }, items: [{ kind: "curve", f: "x^2", x: [-0.5, 2.8] }, { kind: "line", through: ["A", "B"], tone: "muted" }, { kind: "line", through: ["A", [2, 3]], tone: "amber" }] }
    ),
    step(
      r`For any $\frac{0}{0}$, you can differentiate the top and the bottom, each on its own, then put in $a$. This is L'Hôpital's rule.`,
      r`What is $\lim_{x\to1} \frac{x^4 + x^2 - 2}{x^2 - 1}$?`,
      r`3`,
      [[r`6`, r`That is only the top. Divide by the bottom's slope.`], [r`2`, r`You left out the slope of $x^2$ on top.`]],
      r`Top slope: $4x^3 + 2x$. Bottom slope: $2x$.`
    ),
    step(
      r`The rule is only for $\frac{0}{0}$ or $\frac{\infty}{\infty}$. Check by putting the number in first. If you get a number, stop there.`,
      r`What is $\lim_{x\to1} \frac{x^3 + 1}{x + 1}$?`,
      r`1`,
      [[r`3`, r`You differentiated, but this is not $\frac{0}{0}$.`], [r`2`, r`That is only the top.`]],
      r`Put $x = 1$ into the top and the bottom.`
    ),
    step(
      r`When $f(a)$, $f'(a)$ are given as numbers, treat them as fixed and differentiate only in $x$. So $\frac{x f(a) - a f(x)}{x - a}$ heads to $f(a) - a f'(a)$.`,
      r`$f(a) = 3, f'(a) = 2, g(a) = -1, g'(a) = 4$. Find $\lim_{x\to a} \frac{g(x)f(a) - g(a)f(x)}{x - a}$.`,
      r`14`,
      [[r`10`, r`$g(a)$ is minus, so the two minus signs make plus.`], [r`12`, r`You left out the second term.`]],
      r`It is $g'(a)f(a) - g(a)f'(a)$.`
    )
  ),

  "cetlim-finite-limit-forces-numerator-zero": teaching(
    r`Bottom 0 and a finite limit: the top must be 0 too. Write that first.`,
    step(
      r`If the bottom goes to 0 and the top does not, the fraction blows up. So for a finite limit, the top must be 0 at that point too.`,
      r`$\lim_{x\to3} \frac{x^2 + k}{x - 3}$ is finite. What is $k$?`,
      r`$-9$`,
      [[r`9`, r`Then the top at 3 is 18, not 0.`], [r`$-3$`, r`Put 3 in: $3^2$ is 9, not 3.`]],
      r`Make $3^2 + k$ equal to 0.`
    ),
    step(
      r`With two unknown letters, that gives your first equation. Put the number that makes the bottom 0 into the top, and set the top to 0.`,
      r`$\lim_{x\to1} \frac{x^2 + ax + b}{x - 1}$ is finite. Which holds?`,
      r`$1 + a + b = 0$`,
      [[r`$a + b = 0$`, r`You left out $x^2$, which is 1 at $x = 1$.`], [r`$1 - a + b = 0$`, r`That puts $x = -1$. Here $x = 1$.`]],
      r`Put $x = 1$ in the top and set it to 0.`
    ),
    step(
      r`Now you have $\frac{0}{0}$. With $x - 2$ below, the limit is the slope of the top at 2. The slope of $x^2 + ax + b$ is $2x + a$, so at 2 it is $4 + a$.`,
      r`$\lim_{x\to1} \frac{x^2 + ax + b}{x - 1} = 5$. What is $a + b$?`,
      r`$-1$`,
      [[r`7`, r`$b$ is minus, from $1 + a + b = 0$.`], [r`1`, r`The signs are turned. Find $a$ from the slope, then $b$.`]],
      r`$2 + a = 5$, then $1 + a + b = 0$.`
    ),
    step(
      r`If the bottom is $(x - 1)^2$, the top has it too. A top $x^3 + ax^2 + bx + c$ is then $(x - 1)^2(x + k)$. The limit is $1 + k$. Multiply out to read $a$, $b$, $c$.`,
      r`$\lim_{x\to2} \frac{x^3 + ax^2 + bx + c}{(x - 2)^2} = 7$. What is $c$?`,
      r`20`,
      [[r`5`, r`5 is $k$. The number term of $(x - 2)^2(x + k)$ is $4k$.`], [r`$-20$`, r`$(x - 2)^2$ ends in $+4$, not $-4$.`]],
      r`$2 + k = 7$. Then multiply the number terms of $(x - 2)^2$ and $x + k$.`
    )
  ),
};
