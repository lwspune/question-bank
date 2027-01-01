import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Trigonometric Functions: Inverse Trigonometric Equations. */
export const TEACH: TeachSet = {
  "cettf-inverse-equations-complementary": teaching(
    r`Swap $\cos^{-1}x$ for $\frac{\pi}{2} - \sin^{-1}x$, solve, and keep only values in range.`,
    step(
      r`$\sin^{-1}x$ and $\cos^{-1}x$ add to $\frac{\pi}{2}$, so replace one. Then only one unknown angle is left. For $2\sin^{-1}x + 3\cos^{-1}x$ it is $\frac{3\pi}{2} - \sin^{-1}x$.`,
      r`$4\sin^{-1}x + \cos^{-1}x = \pi$. What is $x$?`,
      r`$\frac{1}{2}$`,
      [[r`$\frac{\pi}{6}$`, r`That is $\sin^{-1}x$. The question asks for $x$.`], [r`$\frac{\sqrt{3}}{2}$`, r`That is a cosine. Here $x$ is the sine of the angle.`]],
      r`It becomes $3\sin^{-1}x + \frac{\pi}{2} = \pi$.`
    ),
    step(
      r`With squares, let $t = \tan^{-1}x$, so $x = \tan t$ and $\cot^{-1}x = \frac{\pi}{2} - t$. Then $t^2 + (\frac{\pi}{2} - t)^2$ gives a quadratic in $t$, and $t$ must lie between $-\frac{\pi}{2}$ and $\frac{\pi}{2}$.`,
      r`A quadratic gives $t = \frac{\pi}{3}$ or $\frac{3\pi}{4}$. What is $x$?`,
      r`$\sqrt{3}$`,
      [[r`$\sqrt{3}$ and $-1$`, r`$\frac{3\pi}{4}$ is past $\frac{\pi}{2}$, so $\tan^{-1}$ never gives it.`], [r`$-1$`, r`That comes from an angle outside the range of $\tan^{-1}$.`]],
      r`First see which $t$ lies between $-\frac{\pi}{2}$ and $\frac{\pi}{2}$.`
    ),
    step(
      r`If two $\tan^{-1}$ terms of plus numbers add to $\frac{\pi}{2}$, they are complementary. As $\tan(\frac{\pi}{2} - A) = \dfrac{1}{\tan A}$, the two numbers multiply to 1.`,
      r`For $x > 0$, $\tan^{-1}2x + \tan^{-1}8x = \frac{\pi}{2}$. What is $x$?`,
      r`$\frac{1}{4}$`,
      [[r`$\frac{1}{10}$`, r`The two numbers multiply to 1. You added them.`], [r`$\frac{1}{16}$`, r`$x^2 = \frac{1}{16}$. Take the root.`]],
      r`$2x \times 8x = 1$.`
    )
  ),

  "cettf-inverse-equations-addition": teaching(
    r`Join the terms, take tan of both sides, then put every root back.`,
    step(
      r`Join the $\tan^{-1}$ terms into one with $\dfrac{u+v}{1-uv}$. Then take the tan of both sides.`,
      r`$\tan^{-1}2x + \tan^{-1}3x = \frac{\pi}{4}$ gives which equation?`,
      r`$6x^2 + 5x - 1 = 0$`,
      [[r`$5x = 1$`, r`You left out the bottom, $1 - uv$.`], [r`$6x^2 - 5x - 1 = 0$`, r`A sign slipped when you moved the terms across.`]],
      r`$\dfrac{5x}{1 - 6x^2} = \tan\frac{\pi}{4}$.`
    ),
    step(
      r`The joining rule needs $uv < 1$, so some roots may not fit. Two minus angles never add to a plus angle. Test each root in the first equation.`,
      r`The roots are $\frac{1}{6}$ and $-1$. Which solve $\tan^{-1}2x + \tan^{-1}3x = \frac{\pi}{4}$?`,
      r`Only $\frac{1}{6}$`,
      [[r`Both`, r`At $x = -1$ both angles are minus. Their sum cannot be $\frac{\pi}{4}$.`], [r`Only $-1$`, r`At $x = -1$ the left side is minus.`]],
      r`Look at the sign of the left side for each root.`
    ),
    step(
      r`A minus of two $\tan^{-1}$ joins with $\dfrac{u-v}{1+uv}$. If you then reach $\frac{P}{Q} = P$, do not cancel $P$. Roots come from $P = 0$ and also from $Q = 1$.`,
      r`$\tan^{-1}(x+\frac{2}{x}) - \tan^{-1}(x-\frac{2}{x}) = \tan^{-1}\frac{4}{x}$ becomes $\frac{P}{Q} = P$, with $P = \frac{4}{x}$ and $Q = 1 + x^2 - \frac{4}{x^2}$. How many real roots?`,
      r`2`,
      [[r`4`, r`$x^2 = -2$ has no real root.`], [r`1`, r`$x^2 = 2$ has two roots, plus and minus.`]],
      r`$P$ is never 0. So solve $x^4 = 4$.`
    ),
    step(
      r`A handy swap: for $x > -1$, $\tan^{-1}\dfrac{1-x}{1+x} = \frac{\pi}{4} - \tan^{-1}x$.`,
      r`$\tan^{-1}\dfrac{1-x}{1+x} = \frac{1}{2}\tan^{-1}x$. What is $x$?`,
      r`$\frac{1}{\sqrt{3}}$`,
      [[r`$\sqrt{3}$`, r`That is $\tan 60^\circ$. Find $\tan^{-1}x$ again.`], [r`$\frac{\pi}{6}$`, r`That is $\tan^{-1}x$, not $x$.`]],
      r`$\frac{\pi}{4} = \frac{3}{2}\tan^{-1}x$.`
    )
  ),

  "cettf-inverse-equations-conversion": teaching(
    r`Change both sides to algebra or to $\theta$, then check the domain and each root.`,
    step(
      r`Different functions on the two sides? Change both: $\sin(\cot^{-1}u) = \cos(\tan^{-1}u) = \dfrac{1}{\sqrt{1+u^2}}$. Then match what is under the roots.`,
      r`Solve $\sin(\cot^{-1}x) = \cos(\tan^{-1}(1+x))$.`,
      r`$x = -\frac{1}{2}$`,
      [[r`$x = \frac{1}{2}$`, r`$x^2 = (1+x)^2$ leads to $2x + 1 = 0$.`], [r`$x = -1$`, r`Then the two sides are $\frac{1}{\sqrt{2}}$ and 1.`]],
      r`$1 + x^2 = 1 + (1+x)^2$.`
    ),
    step(
      r`For fractions like $\frac{2x}{1+x^2}$, put $x = \tan\theta$. For $0 < x < 1$, $\sin^{-1}\dfrac{2x}{1+x^2}$ and $\cos^{-1}\dfrac{1-x^2}{1+x^2}$ are both $2\theta$.`,
      r`For $0 < x < 1$, those two add to $\frac{\pi}{3}$. What is $\theta$?`,
      r`$\frac{\pi}{12}$`,
      [[r`$\frac{\pi}{6}$`, r`Both terms are $2\theta$, so together they are more than $2\theta$.`], [r`$\frac{\pi}{3}$`, r`That is the whole sum, not $\theta$.`]],
      r`Write the sum in $\theta$ first.`
    ),
    step(
      r`Check the domain first. In $\tan^{-1}\sqrt{x(x+1)} + \sin^{-1}\sqrt{x^2+x+1} = \frac{\pi}{2}$, the first square root needs $x(x+1) \ge 0$. And $\sin^{-1}$ takes at most 1, so $x^2+x+1 \le 1$.`,
      r`Which values of $x$ meet both?`,
      r`$0$ and $-1$`,
      [[r`Only $0$`, r`There is another value that makes $x(x+1)$ equal to 0.`], [r`All from $-1$ to $0$`, r`Between them $x(x+1)$ is minus.`]],
      r`One says $x(x+1) \ge 0$, the other says $x(x+1) \le 0$.`
    ),
    step(
      r`With $2\sin^{-1}x$, let $\theta = \sin^{-1}x$, move $2\theta$ to the right and take the sine of both sides. Use $\sin(\frac{\pi}{2} + 2\theta) = \cos 2\theta = 1 - 2x^2$. A false root can slip in, so put each root back.`,
      r`$\sin^{-1}(1-x) - 2\sin^{-1}x = \frac{\pi}{2}$. What is $x$?`,
      r`$0$`,
      [[r`$\frac{1}{2}$`, r`Put it back. The left side comes out minus.`], [r`$0$ and $\frac{1}{2}$`, r`One of these fails in the first equation.`]],
      r`$1 - x = \sin(\frac{\pi}{2} + 2\theta) = \cos 2\theta$. Solve, then test.`
    )
  ),
};
