import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Definite Integration: Odd and Even Integrands. */
export const TEACH: TeachSet = {
  "cetdi-odd-even-test": teaching(
    r`From $-a$ to $a$: an odd function gives 0, an even one gives twice the part from 0 to $a$.`,
    step(
      r`Look at $y = x$. Left of 0 it is below the axis, right of 0 it is above, and the two pieces have the same size. From $-2$ to 2 they cancel. This happens when $f(-x) = -f(x)$: the function is odd.`,
      r`What is $\int_{-3}^{3} x^3\,dx$?`,
      r`0`,
      [[r`$\dfrac{81}{2}$`, r`You added both sides as plus. The left piece is below the axis.`], [r`$\dfrac{81}{4}$`, r`That is only the piece from 0 to 3. The left piece counts too.`]],
      r`Put $-x$ in place of $x$. $(-x)^3 = -x^3$. What do two opposite pieces add to?`,
      { title: "The two pieces of y = x", axes: true, points: {}, names: {}, items: [{ kind: "curve", f: "x", x: [-2, 2] }] }
    ),
    step(
      r`If $f(-x) = f(x)$, the function is even. The left side is a mirror copy of the right side. So work from 0 to $a$ and double it. $|x|$, the size of $x$ without its sign, is even.`,
      r`What is $\int_{-1}^{1} 3x^2\,dx$?`,
      r`2`,
      [[r`0`, r`0 is for odd functions. $x^2$ stays plus on both sides.`], [r`1`, r`That is from 0 to 1 only. Double it.`]],
      r`First find $\int_0^1 3x^2\,dx$. The left side gives the same again.`
    ),
    step(
      r`To test a product, put $-x$ everywhere. $\sin x$ and $x^3$ are odd, $\cos x$ and $x^2$ are even. The minus signs multiply: odd times even is odd, odd times odd is even.`,
      r`Which of these is odd?`,
      r`$x^2\sin x$`,
      [[r`$x\sin x$`, r`Both parts change sign, and two minuses make a plus. It is even.`], [r`$x^2\cos x$`, r`Neither part changes sign, so it is even.`]],
      r`Look for the one where exactly one part changes sign.`
    ),
    step(
      r`With a sum, test each term. In $\int_{-2}^{2}(x^3\cos x + x^2)\,dx$, the first term is odd and goes away. Only $2\int_0^2 x^2\,dx$ is left.`,
      r`$f$ is even. What is $\int_{-3}^{3}(2 + f(x)\sin x)\,dx$?`,
      r`12`,
      [[r`6`, r`That is from 0 to 3. The 2 is even, so double it.`], [r`0`, r`Only the odd term goes. The 2 stays.`]],
      r`$f(x)\sin x$ is even times odd. So only the 2 is left.`
    )
  ),

  "cetdi-split-into-odd-and-even-parts": teaching(
    r`On $-a$ to $a$, cross out the odd terms and double the even ones from 0 to $a$. Do not lose the constant.`,
    step(
      r`A long integrand is often a mix. Split it into terms. From $-a$ to $a$, odd powers like $x^5$ and $x$ give 0. Even powers and plain numbers stay.`,
      r`What is $\int_{-1}^{1}(x^7 - x^3 + 4)\,dx$?`,
      r`8`,
      [[r`0`, r`The 4 is even. It does not go with the odd terms.`], [r`4`, r`From $-1$ to $1$ the width is 2, not 1.`]],
      r`Only the 4 is left. Integrate it from $-1$ to $1$.`
    ),
    step(
      r`A fraction works the same way. If the bottom is even, like $x^2 + 1$, split the top. Odd powers on top make odd pieces. Put the even powers together and cancel if you can.`,
      r`$\int_{-2}^{2}\dfrac{x^5 + x^2 + 1}{x^2 + 1}\,dx = \,?$`,
      r`4`,
      [[r`0`, r`Only the $x^5$ piece is odd. The rest stays.`], [r`2`, r`You went from 0 to 2 only. Double it.`]],
      r`Drop $x^5$. Then the top and the bottom are equal.`
    ),
    step(
      r`Open brackets before you test. $x(1 + \cos x)$ is $x + x\cos x$, and both are odd. But an $x$ times $\sin x$ is even. Also, $\tan^{-1}x$ and $\log\frac{1+x}{1-x}$ are odd.`,
      r`On $-\pi$ to $\pi$, which part of $\dfrac{x(1 + \sin x)}{1 + \cos^2 x}$ does not give 0?`,
      r`$\dfrac{x\sin x}{1 + \cos^2 x}$`,
      [[r`$\dfrac{x}{1 + \cos^2 x}$`, r`The bottom is even and $x$ is odd, so this piece cancels.`], [r`No part, both give 0`, r`One piece has odd times odd, which is even.`]],
      r`Open the top: $x + x\sin x$. Put $-x$ in each.`
    ),
    step(
      r`If the limits are not $-a$ and $a$, move the middle to 0. For $-2$ to 0, put $t = x + 1$. Then $t$ runs from $-1$ to 1 and you can cross out odd terms in $t$.`,
      r`What is $\int_0^2\left((x - 1)^3 + 3\right)dx$?`,
      r`6`,
      [[r`0`, r`The cube goes, but the 3 stays.`], [r`3`, r`The width from 0 to 2 is 2. Multiply the 3 by it.`]],
      r`Put $t = x - 1$. It becomes $\int_{-1}^{1}(t^3 + 3)\,dt$.`
    )
  ),

  "cetdi-symmetry-under-x-to-one-over-x": teaching(
    r`Limits $\frac1a$ to $a$, a $\frac1x$ in front, and an odd function of $x - \frac1x$: the answer is 0.`,
    step(
      r`Some limits are like $\frac12$ and 2: one is 1 over the other. Here, try $x = \dfrac1t$. It changes $x$ into 1 over $x$.`,
      r`With $x = \dfrac1t$, what is $x - \dfrac1x$?`,
      r`$-\left(t - \dfrac1t\right)$`,
      [[r`$t - \dfrac1t$`, r`The two parts swap places. Look at which one now has the minus.`], [r`$\dfrac{1}{t - 1/t}$`, r`Put $\frac1t$ for each $x$. Do not turn the whole thing over.`]],
      r`$x$ is $\frac1t$, and $\frac1x$ is $t$. Subtract.`
    ),
    step(
      r`Now the rest. $\dfrac{dx}{x}$ becomes $-\dfrac{dt}{t}$. The limits change too: when $x$ is $\frac12$, $t$ is 2.`,
      r`$x$ goes from $\frac13$ to 3. How does $t = \dfrac1x$ go?`,
      r`From 3 to $\frac13$`,
      [[r`From $\frac13$ to 3`, r`Put each $x$ limit into $t = \frac1x$, in the same order.`], [r`From $-\frac13$ to $-3$`, r`Turning a number over does not change its sign.`]],
      r`Find $t$ at the lower limit first.`
    ),
    step(
      r`You now have two minus signs: one from $\frac{dx}{x}$, one inside the function. Swapping the limits back removes the first. An odd function lets the other come out in front. So you get the first integral again with a minus. The letter $t$ or $x$ makes no difference.`,
      r`$\int_{1/3}^{3}\dfrac1x\sin^3\left(x - \dfrac1x\right)dx = \,?$`,
      r`0`,
      [[r`$2\int_{1}^{3}\dfrac1x\sin^3\left(x - \dfrac1x\right)dx$`, r`That is for an even function. $\sin^3$ is odd.`], [r`$\dfrac83$`, r`That is only the gap between the limits. The function has not been integrated.`]],
      r`Call the integral $I$. After the change, is it $I$ again or $-I$?`
    ),
    step(
      r`All three must be there: limits $\frac1a$ and $a$, a $\frac1x$ in front, and an odd function of $x - \frac1x$.`,
      r`Which one is surely 0?`,
      r`$\int_{1/4}^{4}\dfrac1x\left(x - \dfrac1x\right)^5 dx$`,
      [[r`$\int_{1/4}^{4}\left(x - \dfrac1x\right)^5 dx$`, r`The $\frac1x$ in front is missing, so the trick fails.`], [r`$\int_{1}^{4}\dfrac1x\left(x - \dfrac1x\right)^5 dx$`, r`1 and 4 are not one over the other.`]],
      r`Check the limits first, then look for $\frac1x$ in front.`
    )
  ),

  "cetdi-even-does-not-mean-convergent": teaching(
    r`First look for a blow-up between the limits. Never put limits into a formula across it.`,
    step(
      r`Before using any rule, check that the function has a value at every point between the limits. $\dfrac1x$ has none at $x = 0$: near 0 it grows without end.`,
      r`Which one blows up between $-1$ and 1?`,
      r`$\dfrac{1}{x^2}$`,
      [[r`$x^2$`, r`$x^2$ is just 0 at $x = 0$. That is a normal value.`], [r`$\dfrac{1}{x^2 + 1}$`, r`$x^2 + 1$ is never 0, so this stays finite.`]],
      r`Look for a bottom that can become 0.`
    ),
    step(
      r`$\dfrac1{x^2}$ is even and always plus. But near 0 the area under it grows without end. So $\int_{-1}^{1}\dfrac{dx}{x^2}$ has no value, and putting limits into a formula gives nonsense.`,
      r`The formula gives $-\dfrac23$ for $\int_{-1}^{1}\dfrac{dx}{x^4}$. Why is that impossible?`,
      r`The function is plus everywhere and blows up at 0`,
      [[r`The area lies below the axis`, r`$\frac{1}{x^4}$ is never below the axis.`], [r`The limits are in the wrong order`, r`$-1$ to 1 is the right order.`]],
      r`A plus function cannot have a minus area. Look at $x = 0$.`,
      { title: "y = 1/x² near 0", axes: true, points: {}, names: {}, items: [{ kind: "curve", f: "1/x^2", x: [-2, -0.55] }, { kind: "curve", f: "1/x^2", x: [0.55, 2] }] }
    ),
    step(
      r`Trig can blow up too. $\sin^{-4}x$ is 1 over $\sin^4 x$, and $\sin 0 = 0$. So $\int_{-\pi/4}^{\pi/4}\sin^{-4}x\,dx$ has no value, even though $\sin^{-4}x$ is even.`,
      r`Which of these has no value?`,
      r`$\int_{-\pi/4}^{\pi/4}\cot^2 x\,dx$`,
      [[r`$\int_{-\pi/4}^{\pi/4}\tan^2 x\,dx$`, r`$\tan x$ has a value at every point from $-\frac{\pi}{4}$ to $\frac{\pi}{4}$.`], [r`$\int_{\pi/4}^{\pi/2}\cot^2 x\,dx$`, r`$\sin x$ is never 0 between these limits.`]],
      r`$\cot x$ has $\sin x$ at the bottom. Which limits have 0 between them or at an end?`
    )
  ),
};
