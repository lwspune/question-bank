import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

const mirror = {
  title: "A function and its inverse, mirrored in y = x",
  axes: true,
  ticks: false,
  points: { P: [1.5, 2.25], Q: [2.25, 1.5] },
  names: { P: "", Q: "" },
  items: [
    { kind: "curve", f: "x^2", x: [0, 1.8], label: "f", tone: "brand" },
    { kind: "curve", f: "sqrt(x)", x: [0, 3.2], label: "inverse", tone: "amber" },
    { kind: "segment", from: [0, 0], to: [3, 3], dash: true, label: "y = x", tone: "muted" },
    { kind: "segment", from: "P", to: "Q", dash: true },
  ],
};

/** MHT-CET Maths, Differentiation: Inverse Functions and Inverse Trigonometric Differentiation. */
export const TEACH: TeachSet = {
  "cetdiff-derivative-of-inverse-function": teaching(
    r`If $g$ is the inverse of $f$, then $g'(a) = \dfrac{1}{f'(g(a))}$.`,
    step(
      r`The graph of an inverse is the mirror image in the line $y = x$. The mirror swaps across and up. So a slope of $m$ becomes $\dfrac1m$.`,
      r`$f$ has slope 5 at $(1, 2)$. What is the slope of its inverse at $(2, 1)$?`,
      r`$\dfrac15$`,
      [[r`5`, r`The mirror swaps across and up, so the slope changes too.`], [r`$-\dfrac15$`, r`A mirror in $y = x$ does not turn a rising curve into a falling one.`]],
      r`Rise and run change places.`,
      mirror
    ),
    step(
      r`To use this at $x = a$, first find $g(a)$. That is the number $b$ with $f(b) = a$. Just try small numbers.`,
      r`$f(x) = x^3 + 2x + 1$ and $g$ is its inverse. What is $g(4)$?`,
      r`1`,
      [[r`73`, r`That is $f(4)$. The inverse goes backwards.`], [r`$\dfrac14$`, r`The inverse is not $1$ over the number.`]],
      r`Which $x$ makes $f(x) = 4$? Try $0$, $1$, $2$.`
    ),
    step(
      r`Then $g'(a) = \dfrac{1}{f'(b)}$. The slope of $f$ is taken at $b = g(a)$, not at $a$.`,
      r`$f(x) = x + e^x$ and $g$ is its inverse. What is $g'(1)$?`,
      r`$\dfrac12$`,
      [[r`$\dfrac{1}{1+e}$`, r`You used $f'(1)$. Find $g(1)$ first.`], [r`2`, r`That is the slope of $f$. The inverse has it turned over.`]],
      r`$f(0) = 1$. Now find $f'$ at that input.`
    ),
    step(
      r`With no point given, the same rule holds: $g'(x) = \dfrac{1}{f'(g(x))}$. Write $f'$ and put $g(x)$ in place of $x$.`,
      r`$f(x) = x^3 + x$ and $g$ is its inverse. What is $g'(x)$?`,
      r`$\dfrac{1}{3[g(x)]^2+1}$`,
      [[r`$\dfrac{1}{3x^2+1}$`, r`$f'$ must be taken at $g(x)$, not at $x$.`], [r`$3[g(x)]^2+1$`, r`That is $f'$. The inverse needs it turned over.`]],
      r`$f'(x) = 3x^2+1$. Replace $x$.`
    )
  ),

  "cetdiff-inverse-trig-derivatives": teaching(
    r`$\sin^{-1}$, $\tan^{-1}$, $\sec^{-1}$ are plus. The co ones are minus. Then multiply by the inside's derivative.`,
    step(
      r`If $y = \sin^{-1}x$, then $\sin y = x$, which gives $y' = \dfrac{1}{\sqrt{1-x^2}}$. Also $\tan^{-1}x$ gives $\dfrac{1}{1+x^2}$. Each co one (like $\cos^{-1}$ for $\sin^{-1}$) has the same derivative with a minus.`,
      r`What is the derivative of $\cot^{-1}x$?`,
      r`$-\dfrac{1}{1+x^2}$`,
      [[r`$\dfrac{1}{1+x^2}$`, r`That is $\tan^{-1}x$. The co one has a minus.`], [r`$-\dfrac{1}{\sqrt{1-x^2}}$`, r`That belongs to the co partner of $\sin^{-1}$.`]],
      r`$\cot^{-1}$ is the partner of $\tan^{-1}$.`
    ),
    step(
      r`When the inside is not just $x$, use the same form with the inside, then multiply by its derivative.`,
      r`What is the derivative of $\sin^{-1}(3x)$?`,
      r`$\dfrac{3}{\sqrt{1-9x^2}}$`,
      [[r`$\dfrac{1}{\sqrt{1-9x^2}}$`, r`The inside $3x$ has its own derivative. Multiply by it.`], [r`$\dfrac{3}{\sqrt{1-3x^2}}$`, r`The whole of $3x$ is squared.`]],
      r`Inside $u = 3x$: use $\frac{u'}{\sqrt{1-u^2}}$.`
    ),
    step(
      r`$\sec^{-1}x$ gives $\dfrac{1}{|x|\sqrt{x^2-1}}$, and $\text{cosec}^{-1}x$ gives the same with a minus. Here $|x|$ means $x$ without its sign.`,
      r`What is the slope of $\text{cosec}^{-1}x$ at $x = -2$?`,
      r`$-\dfrac{1}{2\sqrt3}$`,
      [[r`$\dfrac{1}{2\sqrt3}$`, r`$|x|$ is $+2$. The minus in front stays.`], [r`$-\dfrac{1}{\sqrt3}$`, r`The $|x|$ in front is missing.`]],
      r`$|x| = 2$ and $x^2 - 1 = 3$.`
    ),
    step(
      r`If the inverse is inside another function, work from outside. For $\sin(2\sin^{-1}x)$, the $\sin$ turns into $\cos(2\sin^{-1}x)$, then times $\dfrac{2}{\sqrt{1-x^2}}$. By $\cos 2A = 1-2\sin^2A$, that $\cos$ is $1-2x^2$.`,
      r`$y = \sin(3\tan^{-1}x)$. What is $\dfrac{dy}{dx}$ at $x = 0$?`,
      r`3`,
      [[r`1`, r`The inside $3\tan^{-1}x$ has a 3 in it.`], [r`0`, r`The outside gives $\cos$, and $\cos 0$ is not 0.`]],
      r`$\cos(3\tan^{-1}x)\cdot\frac{3}{1+x^2}$. Put $x = 0$.`
    )
  ),

  "cetdiff-inverse-trig-substitution": teaching(
    r`Spot the trig formula, substitute, cancel the inverse, then differentiate.`,
    step(
      r`Put $x = \tan\theta$. Then $\dfrac{2x}{1-x^2} = \tan 2\theta$. So $\tan^{-1}$ of it is just $2\theta = 2\tan^{-1}x$. (This is for small $x$.)`,
      r`$\dfrac{3x-x^3}{1-3x^2}$ is $\tan 3\theta$. What is $\tan^{-1}$ of it, for small $x$?`,
      r`$3\tan^{-1}x$`,
      [[r`$\tan^{-1}3x$`, r`The 3 goes in front of the angle, not inside with $x$.`], [r`$3x$`, r`The angle is $\theta$, and $\theta$ is not $x$.`]],
      r`$\tan^{-1}(\tan 3\theta) = 3\theta$. Now write $\theta$ in $x$.`
    ),
    step(
      r`The shape tells you what to put.` + "\n" + r`| Shape | Put | It is |` + "\n" + r`|---|---|---|` + "\n" + r`| $\frac{2x}{1+x^2}$ | $x=\tan\theta$ | $\sin 2\theta$ |` + "\n" + r`| $\frac{1-x^2}{1+x^2}$ | $x=\tan\theta$ | $\cos 2\theta$ |` + "\n" + r`| $2x\sqrt{1-x^2}$ | $x=\sin\theta$ | $\sin 2\theta$ |` + "\n" + r`| $3x-4x^3$ | $x=\sin\theta$ | $\sin 3\theta$ |` + "\n" + r`| $4x^3-3x$ | $x=\cos\theta$ | $\cos 3\theta$ |`,
      r`For small $x$, what is the derivative of $\sin^{-1}(3x-4x^3)$?`,
      r`$\dfrac{3}{\sqrt{1-x^2}}$`,
      [[r`$\dfrac{3}{1+x^2}$`, r`That is the derivative of $3\tan^{-1}x$. Put $x = \sin\theta$.`], [r`$\dfrac{1}{\sqrt{1-x^2}}$`, r`The angle is $3\theta$. The 3 stays.`]],
      r`It becomes $\sin^{-1}(\sin 3\theta)$.`
    ),
    step(
      r`The inside may be $e^x$ or $\log x$ in place of $x$. Use the same shortcut on the whole inside, then multiply by its derivative.`,
      r`For $x < 0$, what is the derivative of $\tan^{-1}\dfrac{2e^x}{1-e^{2x}}$?`,
      r`$\dfrac{2e^x}{1+e^{2x}}$`,
      [[r`$\dfrac{2}{1+e^{2x}}$`, r`The derivative of the inside $e^x$ is missing.`], [r`$\dfrac{e^x}{1+e^{2x}}$`, r`The shortcut gives two times $\tan^{-1}$. Keep the 2.`]],
      r`It is $2\tan^{-1}(e^x)$.`
    ),
    step(
      r`With $\sqrt{1-x^2}$, put $x = \sin\theta$, so the root is $\cos\theta$. Divide top and bottom by $\cos\theta$. A form like $\dfrac{\tan\theta - 1}{1+\tan\theta}$ is $\tan(\theta - 45^\circ)$.`,
      r`For small $x$: $y = \tan^{-1}\dfrac{\sqrt{1-x^2}-x}{\sqrt{1-x^2}+x}$. What is $\dfrac{dy}{dx}$?`,
      r`$\dfrac{-1}{\sqrt{1-x^2}}$`,
      [[r`$\dfrac{1}{\sqrt{1-x^2}}$`, r`Here $x$ is taken away on top. The angle is $45^\circ - \theta$.`], [r`$-1$`, r`That is the slope against $\theta$. Come back to $x$.`]],
      r`You get $\tan(45^\circ - \theta)$. Then write $\theta$ as $\sin^{-1}x$.`
    )
  ),

  "cetdiff-inverse-trig-addition-identities": teaching(
    r`Look for a sum of angles first. Constants drop out.`,
    step(
      r`$\sin^{-1}x + \cos^{-1}x = \dfrac\pi2$, and the same for $\tan^{-1}$ with $\cot^{-1}$. A sum that is always the same number has slope 0.`,
      r`What is the derivative of $\tan^{-1}(x^2) + \cot^{-1}(x^2)$?`,
      r`0`,
      [[r`$\dfrac{4x}{1+x^4}$`, r`The $\cot^{-1}$ part has a minus.`], [r`$\dfrac\pi2$`, r`That is the value of the sum. The slope of a fixed value is something else.`]],
      r`The two add to a fixed number for any inside.`
    ),
    step(
      r`Run the $\tan$ addition rule backwards: $\tan^{-1}\dfrac{a+b}{1-ab}$ splits into $\tan^{-1}a + \tan^{-1}b$. So $\tan^{-1}\dfrac{5x}{1-6x^2}$ is $\tan^{-1}3x + \tan^{-1}2x$.`,
      r`For small $x$, what is the derivative of $\tan^{-1}\dfrac{4x}{1-3x^2}$?`,
      r`$\dfrac{3}{1+9x^2} + \dfrac{1}{1+x^2}$`,
      [[r`$\dfrac{4}{1+16x^2}$`, r`The bottom $1 - 3x^2$ cannot be thrown away.`], [r`$\dfrac{1}{1+9x^2} + \dfrac{1}{1+x^2}$`, r`The part $\tan^{-1}3x$ needs the chain rule.`]],
      r`Find two terms that add to $4x$ and multiply to $3x^2$.`
    ),
    step(
      r`With minus: $\tan^{-1}\dfrac{a-b}{1+ab}$ gives $\tan^{-1}a - \tan^{-1}b$. So $\dfrac{1}{x^2+x+1}$, written as $\dfrac{(x+1)-x}{1+x(x+1)}$, gives $\tan^{-1}(x+1) - \tan^{-1}x$.`,
      r`How does $\tan^{-1}\dfrac{1}{x^2+3x+3}$ split?`,
      r`$\tan^{-1}(x+2) - \tan^{-1}(x+1)$`,
      [[r`$\tan^{-1}(x+2) + \tan^{-1}(x+1)$`, r`A plus in the bottom $1 + ab$ means a difference.`], [r`$\tan^{-1}(x+3) - \tan^{-1}x$`, r`Then $ab$ would be $x^2+3x$, and $1+ab$ would not match.`]],
      r`You need $1 + ab = x^2+3x+3$ with $a - b = 1$.`
    ),
    step(
      r`Terms can come in a chain: $\tan^{-1}$ of $\frac{1}{x^2+x+1}$, then of $\frac{1}{x^2+3x+3}$, and so on. Split each one and add. The middle parts cancel: with $n$ terms, only $\tan^{-1}(x+n) - \tan^{-1}x$ is left.`,
      r`Add the first 2 terms of this chain. What is the slope of the sum at $x = 0$?`,
      r`$-\dfrac45$`,
      [[r`$\dfrac15$`, r`The second part, $\tan^{-1}x$, also has a slope.`], [r`$\dfrac45$`, r`You took the two slopes in the wrong order.`]],
      r`Only $\tan^{-1}(x+2) - \tan^{-1}x$ is left. Find its slope.`
    )
  ),

  "cetdiff-inverse-wrt-inverse": teaching(
    r`Turn both into multiples of one angle. The answer is the ratio of the numbers in front.`,
    step(
      r`To find $\dfrac{du}{dv}$, write both with the same angle. If $u = a\theta$ and $v = b\theta$, then $\dfrac{du}{dv} = \dfrac ab$.`,
      r`$u = 2\tan^{-1}x$ and $v = 3\tan^{-1}x$. What is $\dfrac{du}{dv}$?`,
      r`$\dfrac23$`,
      [[r`$\dfrac32$`, r`The $u$ number goes on top.`], [r`6`, r`You multiplied. Divide the two rates.`]],
      r`Here $\theta = \tan^{-1}x$ in both.`
    ),
    step(
      r`First turn each one into an angle with a substitution. With $x = \tan\theta$, the angle $\tan^{-1}x$ is $\theta$ itself.`,
      r`For small $x$, find the derivative of $\sin^{-1}\dfrac{2x}{1+x^2}$ with respect to $\tan^{-1}x$.`,
      r`2`,
      [[r`$\dfrac12$`, r`The first function goes on top.`], [r`$\dfrac{2}{1+x^2}$`, r`That is the rate against $x$. It asks against $\tan^{-1}x$.`]],
      r`$\frac{2x}{1+x^2} = \sin 2\theta$.`
    ),
    step(
      r`If one uses $\cos^{-1}x$ and one uses $\sin^{-1}x$, change one: $\cos^{-1}x = \dfrac\pi2 - \sin^{-1}x$. Also $\cot^{-1}x = \dfrac\pi2 - \tan^{-1}x$. The minus matters.`,
      r`For small $x$, find the derivative of $\sin^{-1}(3x-4x^3)$ with respect to $\cos^{-1}x$.`,
      r`$-3$`,
      [[r`3`, r`$\cos^{-1}x$ goes down when $\sin^{-1}x$ goes up.`], [r`$-\dfrac13$`, r`The first function's number goes on top.`]],
      r`Top is $3\theta$, bottom is $\frac\pi2 - \theta$.`
    ),
    step(
      r`Some hide half an angle. With $x = \tan\theta$, $\tan^{-1}\dfrac{\sqrt{1+x^2}-1}{x}$ is $\dfrac\theta2$, as the inside equals $\tan\dfrac\theta2$.`,
      r`Find the derivative of that with respect to $\tan^{-1}\dfrac{2x}{1-x^2}$, for small $x$.`,
      r`$\dfrac14$`,
      [[r`$\dfrac12$`, r`The second function is not $\theta$. Simplify it too.`], [r`4`, r`It is turned over. The first one is on top.`]],
      r`The second one is $\tan^{-1}(\tan 2\theta)$.`
    )
  ),

  "cetdiff-exp-of-inverse-trig": teaching(
    r`For $h = e^{g(x)}$: $\dfrac{h'}{h} = g'(x)$.`,
    step(
      r`The derivative of $e^u$ is $e^u$ times $u'$. The $e$ part stays the same, and the inside gives the extra factor.`,
      r`What is the derivative of $e^{\tan^{-1}x}$?`,
      r`$\dfrac{e^{\tan^{-1}x}}{1+x^2}$`,
      [[r`$e^{\tan^{-1}x}$`, r`The inside changes too. Multiply by its derivative.`], [r`$e^{\frac{1}{1+x^2}}$`, r`The power stays as it was. The new factor goes outside.`]],
      r`$u = \tan^{-1}x$. Find $e^u u'$.`
    ),
    step(
      r`So for $h = e^{g(x)}$, $h' = h\,g'$. Divide by $h$ and the $e$ part goes. Only $g'$ is left.`,
      r`$h(x) = e^{\cos^{-1}x}$. What is $\dfrac{h'(x)}{h(x)}$?`,
      r`$-\dfrac{1}{\sqrt{1-x^2}}$`,
      [[r`$\dfrac{1}{\sqrt{1-x^2}}$`, r`$\cos^{-1}$ carries a minus.`], [r`$-\dfrac{e^{\cos^{-1}x}}{\sqrt{1-x^2}}$`, r`That is $h'$. Divide it by $h$.`]],
      r`Only the derivative of the power is left.`
    ),
    step(
      r`Questions may hide it: $f(x) = e^x$, $g(x)$ an inverse function, $h(x) = f(g(x))$. Write $h$ out first: $h = e^{g(x)}$.`,
      r`$f(x) = e^x$, $g(x) = \cot^{-1}x$, $h = f(g(x))$. What is $\dfrac{h'}{h}$?`,
      r`$-\dfrac{1}{1+x^2}$`,
      [[r`$\dfrac{1}{1+x^2}$`, r`The co function has a minus.`], [r`$\cot^{-1}x$`, r`That is the power itself. Differentiate it.`]],
      r`$h = e^{\cot^{-1}x}$.`
    ),
    step(
      r`To see if a function rises, check the sign of its slope: plus means it rises, minus means it falls. For $g(u) = 2\tan^{-1}(e^u) - \dfrac\pi2$, the slope is $\dfrac{2e^u}{1+e^{2u}}$.`,
      r`What does this say about $g$?`,
      r`It rises for all $u$`,
      [[r`It falls for all $u$`, r`$e^u$ is positive, so look at the sign of the slope.`], [r`It rises only for $u > 0$`, r`$e^u$ is positive even when $u$ is negative.`]],
      r`Is the top ever zero or negative? Is the bottom?`
    )
  ),
};
