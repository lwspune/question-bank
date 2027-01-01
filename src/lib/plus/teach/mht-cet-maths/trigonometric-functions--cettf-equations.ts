import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Trigonometric Functions: Trigonometric Equations. */
export const TEACH: TeachSet = {
  "cettf-general-solutions": teaching(
    r`Sine: $n\pi + (-1)^n\alpha$. Cosine: $2n\pi \pm \alpha$. Tangent: $n\pi + \alpha$.`,
    step(
      r`A sine wave goes up and down for ever, so it meets the same height again and again. A height like $0.7$ is met twice in the first half turn: at $\alpha$ and at $180^\circ - \alpha$.`,
      r`$\sin 30^\circ = \frac{1}{2}$. Which other angle from $0^\circ$ to $180^\circ$ has sine $\frac{1}{2}$?`,
      r`$150^\circ$`,
      [[r`$210^\circ$`, r`Past $180^\circ$ the sine is minus.`], [r`$60^\circ$`, r`$\sin 60^\circ$ is $\frac{\sqrt{3}}{2}$.`]],
      r`Take $30^\circ$ back from $180^\circ$.`,
      { title: "One height, met again and again", axes: { ticks: false }, y: [-1.4, 1.4], items: [{ kind: "curve", f: "sin(x)", x: [-3.14, 9.42] }, { kind: "line", through: [[0, 0.7], [1, 0.7]] }] }
    ),
    step(
      r`All the answers of $\sin\theta = \sin\alpha$ fit one line: $\theta = n\pi + (-1)^n\alpha$. Here $n$ is any whole number, plus, minus or 0.`,
      r`Take $\alpha = \frac{\pi}{6}$ and $n = 1$. What is $\theta$?`,
      r`$\frac{5\pi}{6}$`,
      [[r`$\frac{7\pi}{6}$`, r`When $n = 1$, $(-1)^n$ is minus.`], [r`$-\frac{\pi}{6}$`, r`You left out the $n\pi$ part.`]],
      r`Put $n = 1$ in both places: $1\pi + (-1)^1 \times \frac{\pi}{6}$.`
    ),
    step(
      r`Cosine is the same for $\alpha$ and $-\alpha$, and comes back after a full turn: $\theta = 2n\pi \pm \alpha$. Tangent comes back after a half turn: $\theta = n\pi + \alpha$. For a minus value, use $\cos(180^\circ - \alpha) = -\cos\alpha$.`,
      r`What is the general solution of $\cos\theta = -\frac{1}{2}$?`,
      r`$2n\pi \pm \frac{2\pi}{3}$`,
      [[r`$2n\pi \pm \frac{\pi}{3}$`, r`That angle has cosine plus a half. Here it is minus.`], [r`$n\pi + (-1)^n\frac{2\pi}{3}$`, r`That is the pattern for sine.`]],
      r`$\cos 60^\circ = \frac{1}{2}$, so take $60^\circ$ from $180^\circ$. Then use the cosine pattern.`
    ),
    step(
      r`Two different ratios? Change one first: $\cot\theta = \tan(\frac{\pi}{2} - \theta)$. Then both sides are tangents.`,
      r`Solve $\tan 3\theta = \cot\theta$. What is $\theta$?`,
      r`$\frac{(2n+1)\pi}{8}$`,
      [[r`$\frac{n\pi}{2}$`, r`That solves $\tan 3\theta = \tan\theta$. Change the cot first.`], [r`$\frac{(2n+1)\pi}{4}$`, r`The $-\theta$ crosses over as $+\theta$.`]],
      r`$3\theta = n\pi + \frac{\pi}{2} - \theta$. Now collect $\theta$.`
    )
  ),

  "cettf-quadratic-in-one-ratio": teaching(
    r`Keep one ratio, solve, then throw out impossible values and places where $\tan$ or $\sec$ do not exist.`,
    step(
      r`An equation with both $\sin x$ and $\cos x$ is hard to factor. Swap a square using $\sin^2 x + \cos^2 x = 1$, so only one ratio is left.`,
      r`Write $\cos^2 x + \sin x$ using sine only.`,
      r`$1 - \sin^2 x + \sin x$`,
      [[r`$\sin^2 x - 1 + \sin x$`, r`The signs are turned around. Start from 1 and take the sine square away.`], [r`$1 - \sin x + \sin x$`, r`The square must stay on the sine.`]],
      r`From the rule, $\cos^2 x = 1 - \sin^2 x$. Put that in.`
    ),
    step(
      r`Now it is a quadratic. Factor it. Sine and cosine only live from $-1$ to $1$, so drop any value outside.`,
      r`$(2\sin x - 1)(\sin x - 3) = 0$. Which values of $\sin x$ are possible?`,
      r`Only $\frac{1}{2}$`,
      [[r`$\frac{1}{2}$ and 3`, r`A sine never goes above 1.`], [r`Only $-\frac{1}{2}$`, r`$2\sin x - 1 = 0$ gives a plus value.`]],
      r`Find both values, then ask which one a sine can reach.`
    ),
    step(
      r`$\tan x$ and $\sec x$ have $\cos x$ at the bottom. From $\tan x + \sec x = 2\cos x$ we get $\sin x = \frac{1}{2}$ or $\sin x = -1$.`,
      r`Which value must be thrown away?`,
      r`$\sin x = -1$`,
      [[r`$\sin x = \frac{1}{2}$`, r`Here $\cos x$ is not 0, so the equation works.`], [r`Neither`, r`Check each one: can $\cos x$ be 0 there?`]],
      r`Find $\cos x$ for each value. It must not be 0.`
    ),
    step(
      r`To count roots, note that $\sin x = \frac{1}{3}$ has two roots in each half turn where sine is plus. In $(0, 3\pi)$ those are $(0, \pi)$ and $(2\pi, 3\pi)$, so 4 roots.`,
      r`How many roots does $\sin x = \frac{1}{2}$ have in $(0, 5\pi)$?`,
      r`6`,
      [[r`4`, r`There is one more plus half turn, from $4\pi$ to $5\pi$.`], [r`5`, r`Each plus half turn gives two roots, not one.`]],
      r`List the half turns up to $5\pi$ where sine is plus.`
    )
  ),

  "cettf-a-cos-plus-b-sin": teaching(
    r`$a\cos x + b\sin x$ is one wave of height $R = \sqrt{a^2 + b^2}$. A solution exists only if $|c| \le R$.`,
    step(
      r`$a\cos x + b\sin x$ looks like two waves, but together they make one wave. Its highest value is $R = \sqrt{a^2 + b^2}$ and its lowest is $-R$.`,
      r`What is the largest value of $3\cos x + 4\sin x$?`,
      r`5`,
      [[r`7`, r`$\cos x$ and $\sin x$ cannot both be 1 at the same angle.`], [r`25`, r`That is $a^2 + b^2$. Take the root.`]],
      r`Find $\sqrt{3^2 + 4^2}$.`
    ),
    step(
      r`So $a\cos x + b\sin x = c$ has a solution only if $c$ lies from $-R$ to $R$. For example, $3\cos x + 4\sin x = 6$ has none.`,
      r`For how many whole numbers $k$ does $\cos x + \sin x = k$ have a solution?`,
      r`3`,
      [[r`2`, r`Count minus values and 0 as well.`], [r`5`, r`$R = \sqrt{2}$, about 1.41, so 2 is too big.`]],
      r`Here $R = \sqrt{2}$. List the whole numbers from $-R$ to $R$.`,
      { title: "The wave stays between -R and R", axes: { ticks: false }, y: [-2.2, 2.2], items: [{ kind: "curve", f: "1.41*cos(x-0.785)", x: [-3.14, 6.28] }, { kind: "line", through: [[0, 1.41], [1, 1.41]] }, { kind: "line", through: [[0, -1.41], [1, -1.41]] }] }
    ),
    step(
      r`To solve, write it as one cosine, using $\cos(A - B) = \cos A\cos B + \sin A\sin B$. So $\cos(x - \frac{\pi}{4})$ opens to $\frac{1}{\sqrt{2}}(\cos x + \sin x)$. So $\cos x + \sin x = \sqrt{2}\cos(x - \frac{\pi}{4})$.`,
      r`Which one equals $\cos x - \sin x$?`,
      r`$\sqrt{2}\cos(x + \frac{\pi}{4})$`,
      [[r`$\sqrt{2}\cos(x - \frac{\pi}{4})$`, r`That opens to a plus $\sin x$.`], [r`$2\cos(x + \frac{\pi}{4})$`, r`The number in front is $\sqrt{1 + 1}$.`]],
      r`Open $\cos(x + \phi)$: it is $\cos x\cos\phi - \sin x\sin\phi$.`
    ),
    step(
      r`Now use the cosine pattern. $\cos x + \sin x = 1$ gives $\cos(x - \frac{\pi}{4}) = \frac{1}{\sqrt{2}}$. So $x - \frac{\pi}{4} = 2n\pi \pm \frac{\pi}{4}$, and $x = 2n\pi$ or $2n\pi + \frac{\pi}{2}$.`,
      r`Solve $\cos x - \sin x = -1$ for $x$ from 0 to $2\pi$.`,
      r`$\frac{\pi}{2}$ and $\pi$`,
      [[r`$\frac{3\pi}{4}$ and $\frac{5\pi}{4}$`, r`Those are $x + \frac{\pi}{4}$. Take $\frac{\pi}{4}$ away.`], [r`0 and $\frac{3\pi}{2}$`, r`At these the left side is plus 1.`]],
      r`$\cos(x + \frac{\pi}{4}) = -\frac{1}{\sqrt{2}}$. Find the two angles first.`
    )
  ),

  "cettf-factorising-equations": teaching(
    r`Bring all to one side, pair terms into a product, and set each factor to 0. Never cancel.`,
    step(
      r`If a product is 0, one of its factors is 0. So bring everything to one side and take out the common part. Do not cancel it, as that loses roots.`,
      r`What does $\sin x\cos x = \sin x$ give?`,
      r`$\sin x = 0$ or $\cos x = 1$`,
      [[r`Only $\cos x = 1$`, r`You cancelled $\sin x$ and lost the roots where it is 0.`], [r`$\sin x = 0$ or $\cos x = 0$`, r`The bracket left is $\cos x - 1$.`]],
      r`$\sin x\,(\cos x - 1) = 0$.`
    ),
    step(
      r`To make a product from a sum, use $\sin A + \sin B = 2\sin\frac{A+B}{2}\cos\frac{A-B}{2}$. It is half the total with sin, half the gap with cos. Also $\cos A + \cos B = 2\cos\frac{A+B}{2}\cos\frac{A-B}{2}$.`,
      r`What is $\sin 5\theta + \sin\theta$ as a product?`,
      r`$2\sin 3\theta\cos 2\theta$`,
      [[r`$2\sin 2\theta\cos 3\theta$`, r`Half the total goes with sin, half the gap with cos.`], [r`$\sin 6\theta$`, r`You cannot add angles across two sines.`]],
      r`Half of $5\theta + \theta$, then half of $5\theta - \theta$.`
    ),
    step(
      r`With three terms, pair the two whose average is the third angle. In $\sin x - \sin 2x + \sin 3x$, pair $\sin x$ with $\sin 3x$. Then $\sin 2x$ comes out common.`,
      r`So $\sin x - \sin 2x + \sin 3x$ is`,
      r`$\sin 2x\,(2\cos x - 1)$`,
      [[r`$\sin 2x\,(2\cos x + 1)$`, r`The middle term is minus.`], [r`$2\sin 2x\cos x$`, r`You dropped the middle term.`]],
      r`$\sin x + \sin 3x = 2\sin 2x\cos x$. Then take $\sin 2x$ away.`
    ),
    step(
      r`Now solve each factor on its own, and count the roots inside the given range. Ends count if the bracket is square.`,
      r`How many roots has $\sin 2x\,(2\cos x - 1) = 0$ in $[0, \frac{\pi}{2}]$?`,
      r`3`,
      [[r`1`, r`$\sin 2x = 0$ gives roots too.`], [r`2`, r`Check both ends of the range for $\sin 2x = 0$.`]],
      r`First solve $\sin 2x = 0$ in this range, then $\cos x = \frac{1}{2}$.`
    )
  ),

  "cettf-range-arguments": teaching(
    r`Check the range first. In $a^{\sin^2 x} + a^{\cos^2 x}$, put $y = a^{\sin^2 x}$.`,
    step(
      r`$\sin x$ never leaves $-1$ to $1$. So $e^{\sin x}$ is at most $e$, about 2.72, and $e^{\sin x} = 3$ can never happen.`,
      r`How many solutions has $2^{\sin x} = 3$?`,
      r`None`,
      [[r`Two`, r`Find the biggest value that $2^{\sin x}$ can take.`], [r`Endless`, r`A wave repeats, but here it never gets high enough.`]],
      r`The biggest $\sin x$ is 1. Put it in the left side.`
    ),
    step(
      r`In $9^{\sin^2 x} + 9^{\cos^2 x}$, put $y = 9^{\sin^2 x}$. Since $\cos^2 x = 1 - \sin^2 x$, the other term is $\frac{9}{y}$.`,
      r`$9^{\sin^2 x} + 9^{\cos^2 x} = 10$. What can $y$ be?`,
      r`1 or 9`,
      [[r`$-1$ or $-9$`, r`A power of 9 is always plus. Check the signs of the factors.`], [r`2 or 8`, r`They add to 10, but they must also multiply to 9.`]],
      r`$y + \frac{9}{y} = 10$, so $y^2 - 10y + 9 = 0$.`
    ),
    step(
      r`Go back from $y$ to $\sin x$. Match the powers to get $\sin^2 x$, then take both square roots.`,
      r`$16^{\sin^2 x} = 4$. What is $\sin x$?`,
      r`$\pm\frac{1}{\sqrt{2}}$`,
      [[r`$\frac{1}{\sqrt{2}}$ only`, r`A square root comes with both signs.`], [r`$\frac{1}{2}$`, r`$\frac{1}{2}$ is $\sin^2 x$, not $\sin x$.`]],
      r`$4 = 16^{1/2}$, so find $\sin^2 x$ first.`
    ),
    step(
      r`In $[0, 2\pi]$, $\sin x = \frac{1}{2}$ has two roots and $\sin x = -\frac{1}{2}$ has two more. So one value of $\sin^2 x$ between 0 and 1 gives four roots.`,
      r`If $\sin^2 x = \frac{1}{4}$ or $\frac{3}{4}$, how many roots are there in $[0, 2\pi]$?`,
      r`8`,
      [[r`4`, r`Each of the two values of $\sin^2 x$ gives its own four.`], [r`2`, r`Those are only the values of $\sin^2 x$, not the angles.`]],
      r`Count the angles for $\frac{1}{4}$, then for $\frac{3}{4}$.`
    )
  ),
};
