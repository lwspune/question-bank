import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Applications of Derivative: Increasing and Decreasing Functions. */
export const TEACH: TeachSet = {
  "cetaod-sign-chart-monotonicity": teaching(
    r`$f'(x) > 0$: rising. $f'(x) < 0$: falling. Mark where $f'$ is 0 or not defined, then test each piece.`,
    step(
      r`Where the tangent slopes up, the curve rises. Where it slopes down, the curve falls. So only the sign of $f'(x)$ decides this.`,
      r`On an interval, $f(x) > 0$ and $f'(x) < 0$. What is $f$ there?`,
      r`Decreasing`,
      [[r`Increasing`, r`A plus value of $f$ only says the curve is above the axis.`], [r`Neither`, r`A slope of one sign is enough to tell.`]],
      r`Look at the sign of the slope, not of $f$.`,
      { title: "Up, down, up", axes: { ticks: false }, y: [-2, 2], items: [{ kind: "curve", f: "x^3/3-x", x: [-2.3, 2.3] }] }
    ),
    step(
      r`The slope can change sign only where $f'(x)$ is 0 or not defined. Those points cut the line into pieces. Test one number in each piece.`,
      r`$f'(x) = (x - 1)(x - 4)$. What does $f$ do for $1 < x < 4$?`,
      r`It decreases`,
      [[r`It increases`, r`Try $x = 2$: one bracket is plus and the other is minus.`], [r`It rises, then falls`, r`The sign cannot change between two roots that are next to each other.`]],
      r`Put $x = 2$ into $(x - 1)(x - 4)$.`
    ),
    step(
      r`Now do it from $f$ itself: differentiate, factor, then test. For $x^3 - 12x$, $f'(x) = 3(x - 2)(x + 2)$. In answers, $(a, b)$ means all $x$ between $a$ and $b$, and $\cup$ joins two pieces.`,
      r`Where is $f(x) = x^3 - 27x$ increasing?`,
      r`$(-\infty, -3) \cup (3, \infty)$`,
      [[r`$(-3, 3)$`, r`There $f'(x)$ is minus. Try $x = 0$.`], [r`$(3, \infty)$ only`, r`Test a number far on the left too, like $x = -5$.`]],
      r`$f'(x) = 3(x - 3)(x + 3)$. When is it plus?`
    ),
    step(
      r`If $f$ is given as $\displaystyle\int g(x)\,dx$, then $f'(x) = g(x)$. No need to integrate. Points where the bottom is 0 cut the line too.`,
      r`$f(x) = \displaystyle\int \dfrac{x - 1}{x - 3}\,dx$. Where is $f$ decreasing?`,
      r`$(1, 3)$`,
      [[r`$(-\infty, 1)$`, r`There top and bottom are both minus, so the fraction is plus.`], [r`$(3, \infty)$`, r`There top and bottom are both plus.`]],
      r`A fraction is minus when top and bottom have opposite signs.`
    )
  ),

  "cetaod-polynomial-factored-derivative": teaching(
    r`Factor $f'(x)$. The sign flips at a single root, not at a squared one.`,
    step(
      r`First write $f'(x)$ as factors. Its roots are the only places where the sign can change.`,
      r`$f(x) = x^3 - 6x^2 + 9x$. Which is $f'(x)$ in factors?`,
      r`$3(x - 1)(x - 3)$`,
      [[r`$3(x + 1)(x + 3)$`, r`Open it: the middle term comes out plus, but you need minus.`], [r`$3(x - 3)(x + 1)$`, r`Open it: you get $-6x$ in the middle, but you need $-12x$.`]],
      r`$f'(x) = 3x^2 - 12x + 9$. Take out 3, then factor.`
    ),
    step(
      r`With a plus number in front, $f'$ is plus to the right of the biggest root. Each single root you cross going left flips the sign.`,
      r`$f'(x) = x(x - 1)(x - 2)$. Where is $f$ increasing?`,
      r`$(0, 1) \cup (2, \infty)$`,
      [[r`$(-\infty, 0) \cup (1, 2)$`, r`In these two pieces the product is minus.`], [r`$(2, \infty)$ only`, r`Keep going left. The sign flips twice more.`]],
      r`Start with plus after 2, then flip at 2, at 1 and at 0.`
    ),
    step(
      r`A squared factor is never minus. So the sign does not flip at its root, it stays the same on both sides.`,
      r`$f'(x) = (x - 2)^2(x - 5)$. What is the largest interval on which $f$ is decreasing?`,
      r`$(-\infty, 5)$`,
      [[r`$(2, 5)$`, r`Test $x = 0$ too. The sign did not change at 2.`], [r`$(5, \infty)$`, r`There $x - 5$ is plus, so $f$ rises.`]],
      r`$(x - 2)^2$ is never minus. Which sign does $x - 5$ have?`
    ),
    step(
      r`An option need not be the whole set. It only has to lie fully inside it. So check each option: is all of it inside?`,
      r`$f'(x) = (x + 3)(x + 1)(x - 1)(x - 3)$. On which of these is $f$ decreasing?`,
      r`$(1, 2)$`,
      [[r`$(-2, 2)$`, r`Test $x = 0$. The slope is plus there.`], [r`$(2, 4)$`, r`Test a number past 3, like $x = 3.5$.`]],
      r`Find the pieces where $f'$ is minus. Then look for an option inside one piece.`
    )
  ),

  "cetaod-discriminant-strictly-monotonic": teaching(
    r`If $f'$ has no real root and starts with a plus number, $f$ rises everywhere.`,
    step(
      r`If $f'(x)$ is never 0, it can never change sign. Then $f$ goes one way on the whole line.`,
      r`$f'(x) = x^2 + 4$. What can you say about $f$?`,
      r`It increases everywhere`,
      [[r`It decreases for $x < 0$`, r`$x^2$ is never minus, so $f'$ is plus there too.`], [r`It turns at $x = -2$`, r`$x^2 + 4 = 0$ has no real root.`]],
      r`What sign is $x^2 + 4$ for any $x$?`
    ),
    step(
      r`For a quadratic $Ax^2 + Bx + C$, the discriminant $B^2 - 4AC$ tells about roots. Below 0 means no real root.`,
      r`What is the discriminant of $3x^2 - 4x + 5$?`,
      r`$-44$`,
      [[r`$76$`, r`You added $4AC$. It is taken away.`], [r`$-14$`, r`It is $4AC$, not $2AC$.`]],
      r`$(-4)^2 - 4 \times 3 \times 5$.`,
      { title: "A curve that never meets the axis", axes: { ticks: false }, y: [-1, 7], items: [{ kind: "curve", f: "x^2-2*x+3", x: [-1, 3], label: "x² − 2x + 3" }] }
    ),
    step(
      r`So for a cubic, check $f'$. Plus number in front and discriminant below 0 means $f'$ is always plus.`,
      r`$f(x) = x^3 - 3x^2 + 6x$. How does $f$ behave?`,
      r`Increasing everywhere`,
      [[r`Decreasing everywhere`, r`The number in front of $x^2$ in $f'$ is plus.`], [r`Up, then down, then up`, r`That needs $f'$ to have two real roots.`]],
      r`$f'(x) = 3x^2 - 6x + 6$. Find $B^2 - 4AC$.`
    ),
    step(
      r`With an unknown letter, write that the discriminant is below 0. For $3x^2 + 2bx + c$ it is $4b^2 - 12c$.`,
      r`$f(x) = x^3 + kx^2 + 3x$. For which $k$ is $f'(x)$ never 0?`,
      r`$-3 < k < 3$`,
      [[r`$k < 3$`, r`Try $k = -10$: then $f'$ has two roots.`], [r`$k < -3$ or $k > 3$`, r`There the discriminant is plus, so there are roots.`]],
      r`$f'(x) = 3x^2 + 2kx + 3$. Put $4k^2 - 36 < 0$.`
    )
  ),

  "cetaod-rational-quotient-adbc": teaching(
    r`For these quotients the sign of $f'$ is the sign of $ad - bc$.`,
    step(
      r`For $f(x) = \dfrac{ax + b}{cx + d}$ you get $f'(x) = \dfrac{ad - bc}{(cx + d)^2}$. The bottom is a square, so only $ad - bc$ decides the sign.`,
      r`What is $ad - bc$ for $\dfrac{2x + 1}{x + 3}$?`,
      r`$5$`,
      [[r`$-5$`, r`The order is turned round. Start with $a \times d$.`], [r`$7$`, r`$bc$ is taken away, not added.`]],
      r`$a = 2$, $b = 1$, $c = 1$, $d = 3$.`
    ),
    step(
      r`The same happens for $\dfrac{a\sin x + b\cos x}{c\sin x + d\cos x}$. Its derivative is $\dfrac{ad - bc}{(\text{bottom})^2}$.`,
      r`What does $\dfrac{3\sin x + 4\cos x}{\sin x + 2\cos x}$ do where it is defined?`,
      r`It increases`,
      [[r`It decreases`, r`Find $3 \times 2 - 4 \times 1$ and look at its sign.`], [r`It rises and falls`, r`The bottom is a square and $ad - bc$ is one fixed number.`]],
      r`$a = 3$, $b = 4$, $c = 1$, $d = 2$.`
    ),
    step(
      r`With an unknown, "strictly increasing" means $ad - bc > 0$. "Decreasing" means $ad - bc < 0$.`,
      r`$f(x) = \dfrac{k\sin x + 3\cos x}{\sin x + \cos x}$ is strictly increasing. Then`,
      r`$k > 3$`,
      [[r`$k < 3$`, r`That makes it decreasing.`], [r`$k > -3$`, r`$ad - bc$ is $k - 3$, with a minus.`]],
      r`$a = k$, $b = 3$, $c = 1$, $d = 1$. Put $ad - bc > 0$.`
    ),
    step(
      r`Another one sign case: $\dfrac{x}{\sqrt{a^2 + x^2}}$ has slope $\dfrac{a^2}{(a^2 + x^2)^{3/2}}$, so it rises. With $d - x$ in place of $x$, the chain rule brings a minus sign. So count every minus: this one, and any minus in front of the term.`,
      r`What does $\dfrac{x}{\sqrt{4 + x^2}} - \dfrac{5 - x}{\sqrt{9 + (5 - x)^2}}$ do?`,
      r`Increases everywhere`,
      [[r`Decreases everywhere`, r`Check the first part alone: it rises.`], [r`Rises, then falls`, r`To turn, the total slope must change sign. Check each part's sign.`]],
      r`Find the sign of the slope of each part.`
    )
  ),

  "cetaod-exp-log-sign-analysis": teaching(
    r`$e^{\text{anything}}$ is always plus. Log needs a positive inside. Test only what is left.`,
    step(
      r`$e$ raised to any power is always plus. So in $f'(x)$ it cannot change the sign. Look only at the other factor.`,
      r`$f'(x) = e^{-x}(x - 2)$. What is its sign when $x < 2$?`,
      r`Minus`,
      [[r`Plus`, r`$e^{-x}$ stays plus even with a minus power. Now check $x - 2$.`], [r`It depends on $e^{-x}$`, r`$e^{-x}$ never changes sign.`]],
      r`Check the sign of $x - 2$ alone.`
    ),
    step(
      r`For a product, use the product rule, then take the $e$ part out. The derivative of $e^{-x}$ is $-e^{-x}$. For $x^2e^{-x}$, $f'(x) = e^{-x}\,x(2 - x)$.`,
      r`Where is $(x + 3)e^{-x}$ increasing?`,
      r`$x < -2$`,
      [[r`$x > -2$`, r`There $f'(x)$ is minus.`], [r`$x < -3$`, r`That is where $f$ is minus. Use $f'$, not $f$.`]],
      r`$f'(x) = e^{-x}(1 - (x + 3))$.`
    ),
    step(
      r`With a log, first note where it exists: $\log x$ needs $x > 0$. Then test $f'$ only inside that part.`,
      r`Where is $f(x) = \log x - x$ increasing?`,
      r`$(0, 1)$`,
      [[r`$(-\infty, 1)$`, r`$\log x$ does not exist for $x \le 0$.`], [r`$(1, \infty)$`, r`There $\dfrac{1}{x} - 1$ is minus.`]],
      r`$f'(x) = \dfrac{1}{x} - 1 = \dfrac{1 - x}{x}$, with $x > 0$.`
    ),
    step(
      r`With two parts, make one fraction. For $\log(1 + x) - \dfrac{x}{1 + x}$ it is $f'(x) = \dfrac{x}{(1 + x)^2}$.`,
      r`Where is that $f$ decreasing?`,
      r`$(-1, 0)$`,
      [[r`$(-\infty, 0)$`, r`$\log(1 + x)$ needs $x > -1$.`], [r`$(0, \infty)$`, r`There $x$ is plus, so $f$ rises.`]],
      r`The bottom is a square. Where is $x$ minus, inside $x > -1$?`
    )
  ),

  "cetaod-trig-monotonicity-single-sinusoid": teaching(
    r`Make it one sin or cos first. Then differentiate.`,
    step(
      r`Use an identity to get one angle. $3\sin x - 4\sin^3 x$ is just $\sin 3x$.`,
      r`So what is $f'(x)$ for $f(x) = 3\sin x - 4\sin^3 x$?`,
      r`$3\cos 3x$`,
      [[r`$\cos 3x$`, r`Multiply by the derivative of $3x$.`], [r`$-3\cos 3x$`, r`The derivative of sin is plus cos.`]],
      r`Differentiate $\sin 3x$ with the chain rule.`
    ),
    step(
      r`$\sin kx$ rises while $kx$ goes from $-\frac{\pi}{2}$ to $\frac{\pi}{2}$. Divide by $k$ to get the interval in $x$.`,
      r`What is the length of the longest interval where $\sin 3x$ increases?`,
      r`$\dfrac{\pi}{3}$`,
      [[r`$\pi$`, r`That is the width for $3x$. Divide by 3.`], [r`$\dfrac{\pi}{6}$`, r`That is only the side above 0.`]],
      r`$-\frac{\pi}{2} \le 3x \le \frac{\pi}{2}$.`
    ),
    step(
      r`$\sin^4 x + \cos^4 x = 1 - \frac{1}{2}\sin^2 2x$, and its derivative is $-\sin 4x$. So it rises where $\sin 4x < 0$. Sine is minus for angles between $\pi$ and $2\pi$.`,
      r`On which interval is $\sin^4 x + \cos^4 x$ increasing?`,
      r`$\left(\dfrac{\pi}{4}, \dfrac{\pi}{2}\right)$`,
      [[r`$\left(0, \dfrac{\pi}{4}\right)$`, r`There $\sin 4x$ is plus, so the slope is minus.`], [r`$\left(\dfrac{\pi}{2}, \dfrac{5\pi}{8}\right)$`, r`There $4x$ is just past $2\pi$, so $\sin 4x$ is plus.`]],
      r`Multiply both ends of each interval by 4. Which one lands between $\pi$ and $2\pi$?`
    ),
    step(
      r`For $\sin x - \cos x - kx$, $f'(x) = \cos x + \sin x - k$. Now $\cos x + \sin x$ is at most $\sqrt{2}$, so $f$ always falls when $k > \sqrt{2}$. In the same way, $a\cos x + b\sin x$ is at most $\sqrt{a^2 + b^2}$.`,
      r`$f'(x) = \cos x + \sqrt{3}\sin x - k$. For which $k$ is $f'(x) < 0$ for all $x$?`,
      r`$k > 2$`,
      [[r`$k < 2$`, r`Then $f'$ is plus at some points.`], [r`$k > 1 + \sqrt{3}$ only`, r`The two parts are not largest at the same $x$, so the top is lower.`]],
      r`Here $a = 1$ and $b = \sqrt{3}$. Find the most, then $k$ must be above it.`
    )
  ),
};
