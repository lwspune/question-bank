import { step, teaching } from "../core";
import { angle, draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Trigonometric Functions: Inverse Trigonometric Identities. */
export const TEACH: TeachSet = {
  "cettf-complementary-pairs": teaching(
    r`$\sin^{-1}x + \cos^{-1}x = \frac{\pi}{2}$, and the same for the $\tan$, $\cot$ and $\sec$, $\mathrm{cosec}$ pairs.`,
    step(
      r`In a right triangle, the two sharp angles add to $\frac{\pi}{2}$. If α has sine $x$, then β has cosine $x$. So $\sin^{-1}x + \cos^{-1}x = \frac{\pi}{2}$, for every $x$ from $-1$ to $1$. The same holds for $\tan^{-1}x + \cot^{-1}x$.`,
      r`$\sin^{-1}x = \frac{\pi}{5}$. What is $\cos^{-1}x$?`,
      r`$\frac{3\pi}{10}$`,
      [[r`$\frac{4\pi}{5}$`, r`The two add to half of $\pi$, not to $\pi$.`], [r`$\frac{\pi}{5}$`, r`The two angles are equal only at $\frac{\pi}{4}$.`]],
      r`Take $\frac{\pi}{5}$ away from $\frac{\pi}{2}$.`,
      draw("Two angles for one x", { A: [0, 0], B: [4, 0], C: [4, 3] }, [side("A", "B", undefined, false), side("B", "C", "x", false), side("A", "C", "1", false), angle("B", "A", "C"), angle("A", "B", "C", "α"), angle("C", "A", "B", "β")])
    ),
    step(
      r`With two numbers, add the two complementary pairs: one for $x$ and one for $y$. Together they make $\pi$.`,
      r`$\sin^{-1}x + \cos^{-1}y = \frac{2\pi}{5}$. What is $\cos^{-1}x + \sin^{-1}y$?`,
      r`$\frac{3\pi}{5}$`,
      [[r`$\frac{\pi}{10}$`, r`You took it from $\frac{\pi}{2}$. There are two pairs here.`], [r`$\frac{2\pi}{5}$`, r`The second sum uses the other partner of each.`]],
      r`All four terms add to $\pi$.`
    ),
    step(
      r`Pairs can hide inside. $\cos(\sin^{-1}x)$ and $\sin(\cos^{-1}x)$ are both $\sqrt{1-x^2}$.`,
      r`What is $\sin^{-1}(\cos(\sin^{-1}x)) + \cos^{-1}(\sin(\cos^{-1}x))$?`,
      r`$\frac{\pi}{2}$`,
      [[r`$\pi$`, r`This is one pair only, and a pair makes half of $\pi$.`], [r`$0$`, r`The two parts are not opposites. They add.`]],
      r`Put $u = \sqrt{1-x^2}$. Now see what you have.`
    ),
    step(
      r`For three, if $\cos^{-1}x + \cos^{-1}y + \cos^{-1}z = \pi$, then $x^2 + y^2 + z^2 + 2xyz = 1$.`,
      r`Here $x = 0$ and $y = \frac{3}{5}$. What is $z$?`,
      r`$\frac{4}{5}$`,
      [[r`$-\frac{4}{5}$`, r`Then $\cos^{-1}z$ is a wide angle and the total goes past $\pi$.`], [r`$\frac{2}{5}$`, r`Use squares, not the numbers themselves.`]],
      r`With $x = 0$ the rule becomes $y^2 + z^2 = 1$.`
    )
  ),

  "cettf-arctan-addition": teaching(
    r`$\tan^{-1}x + \tan^{-1}y = \tan^{-1}\frac{x+y}{1-xy}$ if $xy < 1$. Add $\pi$ if $xy > 1$ and both are plus.`,
    step(
      r`$\tan^{-1}x$ and $\tan^{-1}y$ are two angles. The tan of their sum gives $\tan^{-1}x + \tan^{-1}y = \tan^{-1}\dfrac{x+y}{1-xy}$, when $xy < 1$.`,
      r`What is $\tan^{-1}\frac{1}{2} + \tan^{-1}\frac{1}{3}$?`,
      r`$\frac{\pi}{4}$`,
      [[r`$\tan^{-1}\frac{5}{6}$`, r`You added the numbers but did not divide by $1 - xy$.`], [r`$\tan^{-1}\frac{5}{7}$`, r`The bottom is $1 - xy$ for a sum.`]],
      r`Top is $\frac{5}{6}$. Bottom is $1 - \frac{1}{6}$.`
    ),
    step(
      r`If $xy > 1$ and both are plus, the sum is bigger than $\frac{\pi}{2}$. The formula alone gives a minus angle, so add $\pi$ to it.`,
      r`What is $\tan^{-1}2 + \tan^{-1}3$?`,
      r`$\frac{3\pi}{4}$`,
      [[r`$-\frac{\pi}{4}$`, r`Two plus angles cannot give a minus sum. Here $xy > 1$.`], [r`$\frac{\pi}{4}$`, r`Each angle is over $\frac{\pi}{4}$, so the sum is over $\frac{\pi}{2}$.`]],
      r`The fraction is $\dfrac{5}{-5}$. Then fix the angle.`
    ),
    step(
      r`Put $y = x$ to double. For $0 \le x < 1$: $2\tan^{-1}x = \tan^{-1}\dfrac{2x}{1-x^2}$. It also equals $\sin^{-1}\dfrac{2x}{1+x^2}$.`,
      r`$2\tan^{-1}\frac{1}{3}$ is`,
      r`$\tan^{-1}\frac{3}{4}$`,
      [[r`$\tan^{-1}\frac{2}{3}$`, r`You doubled the number, not the angle.`], [r`$\tan^{-1}\frac{3}{5}$`, r`That has $1 + x^2$ at the bottom, which belongs with $\sin^{-1}$.`]],
      r`Use $\dfrac{2x}{1-x^2}$ with $x = \frac{1}{3}$.`
    ),
    step(
      r`For three terms, join two, then add the third. Change a $\sin^{-1}$ to $\tan^{-1}$ first, as in $\sin^{-1}\frac{3}{5} = \tan^{-1}\frac{3}{4}$ (a 3, 4, 5 triangle).`,
      r`What is $\tan^{-1}1 + \tan^{-1}\frac{1}{2} + \tan^{-1}\frac{1}{3}$?`,
      r`$\frac{\pi}{2}$`,
      [[r`$\frac{\pi}{4}$`, r`That is only the last two. Add the first one too.`], [r`$\pi$`, r`$\tan^{-1}1$ is $\frac{\pi}{4}$, and the other two do not make $\frac{3\pi}{4}$.`]],
      r`Join the last two first, then add $\tan^{-1}1$.`
    )
  ),

  "cettf-inverse-substitution": teaching(
    r`Pick $x = \tan\theta$, $\sin\theta$ or $\cos 2\theta$, then check the angle is in range before cancelling.`,
    step(
      r`Put $x = \tan\theta$, so $\theta = \tan^{-1}x$. Then $\dfrac{1-x^2}{1+x^2} = \cos 2\theta$, one simple ratio. And $\cos^{-1}$ undoes $\cos$.`,
      r`For $0 < x < 1$, what is $\cos^{-1}\dfrac{1-x^2}{1+x^2}$?`,
      r`$2\tan^{-1}x$`,
      [[r`$\tan^{-1}x$`, r`The fraction is the cosine of $2\theta$, not of $\theta$.`], [r`$\frac{\pi}{2} - 2\tan^{-1}x$`, r`That is the angle whose sine is this fraction.`]],
      r`Write the fraction as $\cos 2\theta$, then cancel.`
    ),
    step(
      r`For $1 - x^2$, try $x = \sin\theta$, because $1 - \sin^2\theta = \cos^2\theta$. Also $2\sin\theta\cos\theta = \sin 2\theta$. For $\sqrt{1 \pm x}$, try $x = \cos 2\theta$, as $1 + \cos 2\theta = 2\cos^2\theta$.`,
      r`For $0 < x < \frac{1}{2}$, what is $\sin^{-1}(2x\sqrt{1-x^2})$?`,
      r`$2\sin^{-1}x$`,
      [[r`$\sin^{-1}x$`, r`$2\sin\theta\cos\theta$ is the sine of twice the angle.`], [r`$2\cos^{-1}x$`, r`For small $x$ this is near $\pi$, far from a small angle.`]],
      r`With $x = \sin\theta$ it is $\sin^{-1}(2\sin\theta\cos\theta)$.`
    ),
    step(
      r`$\sin^{-1}(\sin A) = A$ only for $A$ from $-\frac{\pi}{2}$ to $\frac{\pi}{2}$. Outside that, find the angle in range with the same sine.`,
      r`$\theta = \frac{5\pi}{6}$. What is $\sin^{-1}(\sin 2\theta)$?`,
      r`$-\frac{\pi}{3}$`,
      [[r`$\frac{5\pi}{3}$`, r`This is outside the range, so it cannot be cancelled.`], [r`$\frac{\pi}{3}$`, r`$\sin\frac{5\pi}{3}$ is minus.`]],
      r`$2\theta = \frac{5\pi}{3}$. Its sine is minus. Which angle in range has that sine?`
    ),
    step(
      r`Let $c = \cos\frac{x}{2}$, $s = \sin\frac{x}{2}$. Then $1 \pm \sin x = (c \pm s)^2$. For $0 < x < \frac{\pi}{2}$, $c > s$, so $\dfrac{\sqrt{1-\sin x} + \sqrt{1+\sin x}}{\sqrt{1-\sin x} - \sqrt{1+\sin x}} = \dfrac{2c}{-2s} = -\cot\frac{x}{2}$. To undo it: $\cot^{-1}$ gives angles from $0$ to $\pi$, and $\cot^{-1}(-u) = \pi - \cot^{-1}u$.`,
      r`For $0 < x < \frac{\pi}{2}$, what is $\cot^{-1}(-\cot\frac{x}{2})$?`,
      r`$\pi - \frac{x}{2}$`,
      [[r`$-\frac{x}{2}$`, r`$\cot^{-1}$ never gives a minus angle.`], [r`$\frac{x}{2}$`, r`The minus sign inside has been lost.`]],
      r`Here $u = \cot\frac{x}{2}$, and $\cot^{-1}u = \frac{x}{2}$.`
    )
  ),

  "cettf-telescoping": teaching(
    r`Write each term as $\tan^{-1}A - \tan^{-1}B$. The middle ones cancel.`,
    step(
      r`There is a minus rule too. For plus $A$ and $B$, read it like this: $\tan^{-1}\dfrac{A-B}{1+AB} = \tan^{-1}A - \tan^{-1}B$. The top is the gap, the bottom is 1 plus the product.`,
      r`$\tan^{-1}\dfrac{1}{1 + 2 \times 3}$ is`,
      r`$\tan^{-1}3 - \tan^{-1}2$`,
      [[r`$\tan^{-1}3 + \tan^{-1}2$`, r`A top that is a gap gives a difference.`], [r`$\tan^{-1}6 - \tan^{-1}1$`, r`Here the gap is 5, but the top is 1.`]],
      r`Find two numbers with gap 1 and product 6.`
    ),
    step(
      r`$n^2 + n + 1$ is $1 + n(n+1)$. Also $\cot^{-1}m = \tan^{-1}\frac{1}{m}$ for plus $m$.`,
      r`$\cot^{-1}13$ is`,
      r`$\tan^{-1}4 - \tan^{-1}3$`,
      [[r`$\tan^{-1}13 - \tan^{-1}12$`, r`The product must be 12, not $13 \times 12$.`], [r`$\tan^{-1}3 - \tan^{-1}4$`, r`That is a minus angle. Put the bigger number first.`]],
      r`$13 = 1 + 12$, and 12 is $3 \times 4$.`
    ),
    step(
      r`$\sum_{n=1}^{10}$ means: add the terms for $n = 1, 2, \ldots, 10$. Write them one under the other. Each one cancels the next, and only a first and a last are left.`,
      r`What is $\sum_{n=1}^{10}\left(\tan^{-1}(n+1) - \tan^{-1}n\right)$?`,
      r`$\tan^{-1}11 - \tan^{-1}1$`,
      [[r`$\tan^{-1}10 - \tan^{-1}1$`, r`At $n = 10$ the first part is $\tan^{-1}11$.`], [r`$\tan^{-1}11 - \tan^{-1}2$`, r`At $n = 1$ the part taken away is $\tan^{-1}1$.`]],
      r`Write the first two terms and the last one. See what cancels.`
    ),
    step(
      r`To finish, take the tan: $\tan(\tan^{-1}P - \tan^{-1}Q) = \dfrac{P-Q}{1+PQ}$.`,
      r`What is $\tan(\tan^{-1}11 - \tan^{-1}1)$?`,
      r`$\frac{5}{6}$`,
      [[r`10`, r`The tan of a gap is not the gap of the tans.`], [r`$\frac{6}{5}$`, r`The gap goes on top.`]],
      r`$P = 11$ and $Q = 1$.`
    )
  ),
};
