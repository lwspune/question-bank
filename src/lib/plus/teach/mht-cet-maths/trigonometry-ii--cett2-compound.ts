import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Trigonometry II: Compound Angles and Conditional Identities. */
export const TEACH: TeachSet = {
  "cett2-compound-formulas": teaching(
    r`Sine keeps the sign, cosine flips it. The largest value of $a\sin x + b\cos x$ is $\sqrt{a^2 + b^2}$.`,
    step(
      r`$\sin(A + B)$ is not $\sin A + \sin B$. It is $\sin A\cos B + \cos A\sin B$. For $A - B$, the middle sign becomes minus.`,
      r`Write $75^\circ$ as $45^\circ + 30^\circ$. What is $\sin 75^\circ$?`,
      r`$\dfrac{\sqrt{6} + \sqrt{2}}{4}$`,
      [[r`$\dfrac{\sqrt{6} - \sqrt{2}}{4}$`, r`You used the minus sign. Sine of a sum keeps the plus.`], [r`$\dfrac{\sqrt{2} + 1}{2}$`, r`You added $\sin 45^\circ$ and $\sin 30^\circ$. That is not allowed.`]],
      r`$\sin 45^\circ\cos 30^\circ + \cos 45^\circ\sin 30^\circ$.`
    ),
    step(
      r`Cosine pairs cos with cos and sin with sin, and it flips the sign: $\cos(A + B) = \cos A\cos B - \sin A\sin B$. So $A - B$ takes a plus.`,
      r`$\sin A = \frac{3}{5}$, $\cos A = \frac{4}{5}$, $\sin B = \frac{5}{13}$, $\cos B = \frac{12}{13}$. What is $\cos(A - B)$?`,
      r`$\dfrac{63}{65}$`,
      [[r`$\dfrac{33}{65}$`, r`You used the minus sign. Cosine flips it for $A - B$.`], [r`$\dfrac{56}{65}$`, r`You paired sin with cos. Cosine pairs cos with cos and sin with sin.`]],
      r`$\cos A\cos B + \sin A\sin B$.`
    ),
    step(
      r`$3\sin x + 4\cos x$ can be written as one sine: $5\sin(x + \theta)$, because $5 = \sqrt{3^2 + 4^2}$. A sine is at most 1, so the largest value is 5.`,
      r`What is the largest value of $5\sin x + 12\cos x$?`,
      r`13`,
      [[r`17`, r`Sin and cos are not both 1 at the same x. You cannot just add.`], [r`169`, r`That is the sum of the squares. One more step is left.`]],
      r`Square 5 and 12, add them, then take the root.`
    ),
    step(
      r`With $\tan\theta$ given, divide the top and bottom of the ratio by $\cos\theta$. Every $\sin\theta$ turns into $\tan\theta$, and every $\cos\theta$ into 1.`,
      r`$\tan\theta = 3$. What is $\dfrac{2\sin\theta + \cos\theta}{\sin\theta - \cos\theta}$?`,
      r`$\dfrac{7}{2}$`,
      [[r`$2$`, r`$\cos\theta$ divided by $\cos\theta$ is 1. Do not drop it.`], [r`$\dfrac{2}{7}$`, r`You turned the fraction upside down. Keep top on top.`]],
      r`It becomes $\frac{2\tan\theta + 1}{\tan\theta - 1}$.`
    )
  ),

  "cett2-tan-sums": teaching(
    r`A fixed sum of angles: write the tan formula for it and clear the fraction.`,
    step(
      r`For a sum of two angles, $\tan(A + B) = \dfrac{\tan A + \tan B}{1 - \tan A\tan B}$. Note the minus in the bottom. For $A - B$, both signs flip.`,
      r`$\tan A = 2$ and $\tan B = \frac{1}{3}$. What is $\tan(A + B)$?`,
      r`7`,
      [[r`$\frac{7}{5}$`, r`The bottom takes a minus: 1 take away the product.`], [r`$\frac{7}{3}$`, r`You found only the top. Divide by the bottom too.`]],
      r`Top: $2 + \frac{1}{3}$. Bottom: $1 - \frac{2}{3}$.`
    ),
    step(
      r`If $A + B = 45^\circ$, then $\tan(A + B) = 1$. Clear the fraction: $\tan A + \tan B = 1 - \tan A\tan B$.`,
      r`$A + B = 45^\circ$ and $\tan A = \frac{1}{3}$. What is $\tan B$?`,
      r`$\frac{1}{2}$`,
      [[r`$\frac{2}{3}$`, r`You made the two tans add to 1. The product term is missing.`], [r`2`, r`That is upside down. Keep the terms with $\tan B$ on one side, then divide.`]],
      r`$\frac{1}{3} + t = 1 - \frac{t}{3}$.`
    ),
    step(
      r`Now $(1 + \tan A)(1 + \tan B)$ opens to $1 + \tan A + \tan B + \tan A\tan B$. Tan repeats every $180^\circ$, so $\tan(180^\circ + x) = \tan x$. The fraction rule tells what the last three add up to.`,
      r`$A + B = 225^\circ$. What is $(1 + \tan A)(1 + \tan B)$?`,
      r`2`,
      [[r`0`, r`$\tan 225^\circ$ is plus 1, not minus 1.`], [r`1`, r`Do not lose the first 1 from the opened bracket.`]],
      r`$\tan 225^\circ = \tan 45^\circ$. So the same rule works.`
    ),
    step(
      r`Since $3A = 2A + A$, write $\tan 3A$ with the sum formula, using $2A$ and $A$. Clear the fraction and you get $\tan 3A - \tan 2A - \tan A = \tan A\tan 2A\tan 3A$. It works for any two angles and their sum.`,
      r`Since $70^\circ = 50^\circ + 20^\circ$, what is $\tan 70^\circ - \tan 50^\circ - \tan 20^\circ$?`,
      r`$\tan 20^\circ\tan 50^\circ\tan 70^\circ$`,
      [[r`$-\tan 20^\circ\tan 50^\circ\tan 70^\circ$`, r`The sign is lost. Move the terms across one at a time.`], [r`0`, r`Tan of a sum is not the sum of tans.`]],
      r`$\tan 70^\circ(1 - \tan 50^\circ\tan 20^\circ) = \tan 50^\circ + \tan 20^\circ$.`
    )
  ),
};
