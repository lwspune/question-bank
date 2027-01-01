import { step, teaching } from "../core";
import { side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Applications of Derivative: Rolle's Theorem and the Mean Value Theorem. */
export const TEACH: TeachSet = {
  "cetaod-rolle-theorem": teaching(
    r`No break, no sharp corner, and $f(a) = f(b)$: then $f'(c) = 0$ for some $c$ between $a$ and $b$.`,
    step(
      r`Draw a smooth line that starts and ends at the same height. If it goes up, it must come down again. Somewhere in between it is flat, at a point we call $c$. We write the slope at $x$ as $f'(x)$, and a flat point has slope 0. This is Rolle's theorem.`,
      r`A smooth $f$ has $f(1) = 5$ and $f(4) = 5$. What must there be between 1 and 4?`,
      r`A point where $f'(x) = 0$`,
      [[r`A point where $f(x) = 0$`, r`The curve can stay high all the way. It need not come down to 0.`], [r`A point where $f'(x) = 5$`, r`5 is a height, not a slope.`]],
      r`Same start and end height: what happens to the slope somewhere?`,
      { title: "Same height at both ends", points: { A: [0, 1], B: [4, 1] }, names: { A: "a", B: "b" }, items: [{ kind: "curve", f: "1+x*(4-x)/2", x: [0, 4] }, side("A", "B")] }
    ),
    step(
      r`It needs three things: no break from $a$ to $b$, no sharp corner inside, and the same value at both ends.`,
      r`Why can't we use Rolle for $|x|$ on $[-1, 1]$?`,
      r`It has a sharp corner at 0`,
      [[r`The end values differ`, r`$|-1|$ and $|1|$ are both 1.`], [r`It has a break at 0`, r`You can draw its V without lifting the pen.`]],
      r`Picture the V shape and check each of the three things.`
    ),
    step(
      r`A corner can hide in a power. $(x - k)^{2/3}$ comes to a sharp point where $x = k$, so it has no slope there.`,
      r`On $[1, 3]$, for which one can Rolle not be used?`,
      r`$(x - 2)^{2/3}$`,
      [[r`$(x - 1)(x - 3)$`, r`It is a smooth polynomial, and it is 0 at both ends.`], [r`$(x - 2)^2$`, r`A whole power 2 is smooth, and both ends give 1.`]],
      r`All three have equal ends. Look for a sharp point inside.`
    ),
    step(
      r`Adding up the slope from $a$ to $b$ gives the total change: $\int_a^b f'(x)\,dx = f(b) - f(a)$.`,
      r`$f$ meets Rolle's conditions on $[2, 5]$. What is $\int_2^5 f'(x)\,dx$?`,
      r`0`,
      [[r`3`, r`3 is the width of the interval, not the change in $f$.`], [r`$f'(5) - f'(2)$`, r`Integrating $f'$ gives back $f$, not $f'$.`]],
      r`Rolle's conditions say something about $f(2)$ and $f(5)$.`
    )
  ),

  "cetaod-rolle-find-c": teaching(
    r`Solve $f'(x) = 0$, then keep only the roots strictly inside $(a, b)$.`,
    step(
      r`To find $c$, differentiate and put $f'(c) = 0$. That is all.`,
      r`Rolle holds for $x^2 - 6x + 5$ on $[1, 5]$. What is $c$?`,
      r`3`,
      [[r`1`, r`There $f$ is 0. You need the slope to be 0.`], [r`5`, r`5 is an end. $c$ is a flat point between the ends.`]],
      r`Solve $2c - 6 = 0$.`
    ),
    step(
      r`$f'(x) = 0$ may give two or more roots. Keep only those strictly between $a$ and $b$.`,
      r`$f'(x) = 0$ gives $x = -1$ or $x = 4$. The interval is $[0, 6]$. What is $c$?`,
      r`4`,
      [[r`$-1$`, r`$-1$ is to the left of 0.`], [r`$-1$ and $4$`, r`One of these two is outside the interval.`]],
      r`Check each root: is it between 0 and 6?`
    ),
    step(
      r`With $g(x)\,e^{kx}$, the product rule gives $e^{kx}(g' + kg)$. $e^{kx}$ is never 0, so only solve $g' + kg = 0$.`,
      r`Where is $f'(x) = 0$ for $f(x) = (x^2 - 3)e^x$?`,
      r`$x = -3$ and $x = 1$`,
      [[r`$x = \pm\sqrt{3}$`, r`That is where $f$ is 0, not $f'$.`], [r`$x = 0$`, r`You differentiated only $x^2 - 3$. Use the product rule.`]],
      r`Here $g = x^2 - 3$ and $k = 1$. Solve $2x + x^2 - 3 = 0$.`
    ),
    step(
      r`For a product, use the product rule, then take out the common bracket. For $x(x - 3)^2$ the slope is $(x - 3)^2 + 2x(x - 3) = (x - 3)(3x - 3)$. It is 0 at 1 and 3. A root on an end does not count, so on $[0, 3]$, $c = 1$.`,
      r`Rolle holds for $x(x - 6)^2$ on $[0, 6]$. What is $c$?`,
      r`2`,
      [[r`6`, r`The slope is 0 at 6, but 6 is an end. $c$ must be strictly inside.`], [r`3`, r`3 is the middle, but the slope there is not 0. Differentiate and solve.`]],
      r`Write the slope as $(x - 6)^2 + 2x(x - 6)$ and take out $(x - 6)$.`
    )
  ),

  "cetaod-count-c": teaching(
    r`Write every root of $f'(x) = 0$, on both sides of 0, and count those strictly inside.`,
    step(
      r`Sometimes the question asks how many values of $c$ there are. Then count every flat point strictly inside the interval.`,
      r`$f'(x) = 0$ at $-2, 1, 3, 7$. The interval is $[0, 5]$. How many $c$?`,
      r`2`,
      [[r`4`, r`Two of these are outside 0 to 5.`], [r`3`, r`Check each one again: $-2$ is left of 0 and 7 is right of 5.`]],
      r`Cross out the roots that are not between 0 and 5.`
    ),
    step(
      r`For $\sin k\pi x$, the slope is 0 where $\cos k\pi x = 0$. That is where $k\pi x = \frac{\pi}{2}, \frac{3\pi}{2}, \frac{5\pi}{2}$ and so on.`,
      r`How many $c$ for $\sin \pi x$ on $[0, 3]$?`,
      r`3`,
      [[r`1`, r`Do not stop at the first one. Keep going up to 3.`], [r`4`, r`That counts where $\sin$ is 0. Count where the slope is 0.`]],
      r`Solve $\pi x = \frac{\pi}{2}, \frac{3\pi}{2}$ and so on, while $x$ is below 3.`
    ),
    step(
      r`If the interval starts below 0, take the minus angles too: $-\frac{\pi}{2}, -\frac{3\pi}{2}$ and so on.`,
      r`How many $x$ between $-1$ and 1 give $\cos 2\pi x = 0$?`,
      r`4`,
      [[r`2`, r`The $x$ values on the minus side count too.`], [r`8`, r`$2\pi x$ only runs from $-2\pi$ to $2\pi$. List the angles there.`]],
      r`List every angle from $-2\pi$ to $2\pi$ where cos is 0.`
    )
  ),

  "cetaod-lmvt": teaching(
    r`Some $c$ inside has $f'(c) = \frac{f(b) - f(a)}{b - a}$: tangent parallel to the chord.`,
    step(
      r`Now the ends may differ in height. Join them with a straight line, the chord. Its slope is $\dfrac{f(b) - f(a)}{b - a}$.`,
      r`$f(1) = 2$ and $f(5) = 14$. What is the slope of the chord?`,
      r`3`,
      [[r`12`, r`That is only the rise. Divide by the width, 4.`], [r`4`, r`Subtract the two values, do not add them.`]],
      r`Rise is $14 - 2$. Width is $5 - 1$.`
    ),
    step(
      r`Lagrange's theorem: for a smooth curve, some $c$ inside has a tangent parallel to the chord. So $f'(c) =$ chord slope.`,
      r`What is $c$ for $f(x) = x^2$ on $[1, 5]$?`,
      r`3`,
      [[r`6`, r`6 is the chord slope, not $c$. Put $f'(x) = 2x$ equal to it at $c$.`], [r`12`, r`You doubled the slope. It is $f'(c) = 2c$ that must equal the slope.`]],
      r`First find $\frac{25 - 1}{4}$, then put $f'(c)$ equal to it.`,
      { title: "Tangent parallel to the chord", points: { A: [0, 0], B: [4, 4] }, names: { A: "a", B: "b" }, items: [{ kind: "curve", f: "x^2/4", x: [0, 4] }, side("A", "B"), { kind: "segment", from: [0.8, -0.2], to: [3.2, 2.2], tone: "brand" }] }
    ),
    step(
      r`With a square root the steps are the same. The slope of $\sqrt{x^2 - 9}$ is $\frac{x}{\sqrt{x^2 - 9}}$. Put it equal to the chord slope and square.`,
      r`For $f(x) = \sqrt{x^2 - 9}$ on $[3, 5]$, what is $c$?`,
      r`$\sqrt{12}$`,
      [[r`$\sqrt{18}$`, r`When you square, the 2 becomes 4.`], [r`$\sqrt{3}$`, r`The 4 multiplies both $c^2$ and 9.`]],
      r`First find the chord slope from $f(3)$ and $f(5)$. Then solve $f'(c) =$ that number.`
    ),
    step(
      r`Turn it round: $f(b) - f(a) = f'(c)(b - a)$. Here $c$ is some point inside. If the slope is never more than $M$, the rise is at most $M(b - a)$.`,
      r`$f(2) = 3$ and $f'(x) \le 4$. What is the greatest $f(6)$ can be?`,
      r`19`,
      [[r`16`, r`16 is only the rise. Add the starting value 3.`], [r`27`, r`The width is $6 - 2$, not 6.`]],
      r`Start at 3 and climb at slope 4 from $x = 2$ to $x = 6$.`
    )
  ),

  "cetaod-verify-parameters": teaching(
    r`Two facts, two equations: $f(a) = f(b)$, and $f'(c) = 0$ (or $f'(c) =$ chord slope).`,
    step(
      r`If a question says Rolle holds, then $f(a) = f(b)$. That is one equation for the unknown.`,
      r`Rolle holds for $x^2 + kx$ on $[1, 3]$. What is $k$?`,
      r`$-4$`,
      [[r`$4$`, r`Put it back: $f(1)$ is 5 but $f(3)$ is 21.`], [r`$-2$`, r`That makes the slope 0 at the end 1. Use $f(1) = f(3)$.`]],
      r`Write $f(1)$ and $f(3)$ and put them equal.`
    ),
    step(
      r`If $c$ is given too, then $f'(c) = 0$. That is a second equation.`,
      r`For $x^2 - px + 3$, Rolle's point is $c = 5$. What is $p$?`,
      r`10`,
      [[r`5`, r`The slope is $2x - p$, not $x - p$.`], [r`$-10$`, r`Put it back: the slope at 5 would be 20, not 0.`]],
      r`Put $x = 5$ into the slope and set it to 0.`
    ),
    step(
      r`With two unknowns use both. For $x^3 + ax^2 + bx$ on $[0, 3]$ with $c = 1$: the ends give $3a + b = -9$, $f'(1) = 0$ gives $2a + b = -3$. So $a = -6$, $b = 9$.`,
      r`Rolle holds for $x^3 + ax^2 + bx$ on $[-3, 0]$ with $c = -1$. What are $a$ and $b$?`,
      r`$a = 6$, $b = 9$`,
      [[r`$a = -6$, $b = 9$`, r`These belong to the example. Here they make $f(-3)$ equal to $-108$, not 0.`], [r`$a = 0$, $b = -9$`, r`These fit the two ends only. The slope at $-1$ is not 0.`]],
      r`Write $f(-3) = f(0)$. Then put $x = -1$ into $3x^2 + 2ax + b$ and set it to 0.`
    ),
    step(
      r`"The tangent is parallel to the chord" is the same idea. Find the chord slope, then solve $f'(x) =$ that slope.`,
      r`For $y = x^3$ from $x = 0$ to $x = 3$, where is the tangent parallel to the chord?`,
      r`$x = \sqrt{3}$`,
      [[r`$x = 3$`, r`You solved $x^2 = 9$. The slope of $x^3$ is $3x^2$.`], [r`$x = \frac{3}{2}$`, r`The middle point works for squares, not for cubes.`]],
      r`The chord slope is $\frac{27}{3}$. Put $3x^2$ equal to it.`
    )
  ),
};
