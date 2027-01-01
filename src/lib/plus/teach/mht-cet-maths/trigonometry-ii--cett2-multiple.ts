import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Trigonometry II: Double, Triple and Half Angles. */
export const TEACH: TeachSet = {
  "cett2-double-half": teaching(
    r`Pick the form of $\cos 2A$ that fits what you know. For a half angle, halve the range first, then choose the sign.`,
    step(
      r`Put $B = A$ in the sum formulas. Then $\cos 2A = \cos^2 A - \sin^2 A$. Using $\sin^2 A + \cos^2 A = 1$, it is also $2\cos^2 A - 1$ or $1 - 2\sin^2 A$.`,
      r`$\sin A = \frac{3}{5}$. What is $\cos 2A$?`,
      r`$\dfrac{7}{25}$`,
      [[r`$-\dfrac{7}{25}$`, r`With sin, it is 1 minus $2\sin^2 A$, not the other way round.`], [r`$\dfrac{6}{5}$`, r`You doubled $\sin A$. The angle doubles, not the value.`]],
      r`Use $1 - 2\sin^2 A$.`
    ),
    step(
      r`Also $\sin 2A = 2\sin A\cos A$. If only $\tan A$ is known, use $\sin 2A = \dfrac{2\tan A}{1 + \tan^2 A}$. For $\tan 2A$ the bottom takes a minus: $\dfrac{2\tan A}{1 - \tan^2 A}$.`,
      r`$\tan A = 2$. What is $\sin 2A$?`,
      r`$\dfrac{4}{5}$`,
      [[r`$-\dfrac{4}{3}$`, r`That has a minus in the bottom. That formula is for $\tan 2A$.`], [r`$4$`, r`You doubled the value of tan. The bottom is missing.`]],
      r`Top: $2 \times 2$. Bottom: $1 + 4$.`
    ),
    step(
      r`Read $\cos x = 2\cos^2\frac{x}{2} - 1$ backwards: $\cos^2\frac{x}{2} = \dfrac{1 + \cos x}{2}$. For sin use a minus: $\sin^2\frac{x}{2} = \dfrac{1 - \cos x}{2}$.`,
      r`x is acute and $\cos x = \frac{7}{25}$. What is $\cos\frac{x}{2}$?`,
      r`$\dfrac{4}{5}$`,
      [[r`$\dfrac{3}{5}$`, r`You used 1 minus. Cos takes 1 plus.`], [r`$\dfrac{16}{25}$`, r`That is the square. Take the root.`]],
      r`$\dfrac{1 + \frac{7}{25}}{2}$, then take the root.`
    ),
    step(
      r`A square root can be plus or minus. Between $90^\circ$ and $180^\circ$ cos is minus and sin is plus. Halve the range of x to find where $\frac{x}{2}$ lies. If x is between $270^\circ$ and $360^\circ$, then $\frac{x}{2}$ is between $135^\circ$ and $180^\circ$.`,
      r`$\cos x = -\frac{7}{25}$ and $180^\circ < x < 270^\circ$. What is $\cos\frac{x}{2}$?`,
      r`$-\dfrac{3}{5}$`,
      [[r`$\dfrac{3}{5}$`, r`Check which quadrant $\frac{x}{2}$ is in before you pick the sign.`], [r`$-\dfrac{4}{5}$`, r`You used 1 minus. That gives sin, not cos.`]],
      r`$\cos^2\frac{x}{2} = \dfrac{1 - \frac{7}{25}}{2}$. Then halve the range of x and choose the sign.`
    )
  ),

  "cett2-triple-standard": teaching(
    r`Look for a triple angle or a pair of angles before you open any bracket.`,
    step(
      r`For three times an angle: $\sin 3A = 3\sin A - 4\sin^3 A$ and $\cos 3A = 4\cos^3 A - 3\cos A$. Read them backwards when you see the right side.`,
      r`What is $4\cos^3 20^\circ - 3\cos 20^\circ$?`,
      r`$\frac{1}{2}$`,
      [[r`$\frac{\sqrt{3}}{2}$`, r`Three times $20^\circ$ is $60^\circ$. You took the value of $\cos 30^\circ$.`], [r`$-\frac{1}{2}$`, r`$\cos 60^\circ$ is plus. Check the order of the two terms.`]],
      r`It is $\cos$ of 3 times $20^\circ$.`
    ),
    step(
      r`A handy set: $\tan\theta\tan(60^\circ - \theta)\tan(60^\circ + \theta) = \tan 3\theta$. With $\theta = 20^\circ$, it gives $\tan 20^\circ\tan 40^\circ\tan 80^\circ = \tan 60^\circ$.`,
      r`What is $\tan 10^\circ\tan 50^\circ\tan 70^\circ$?`,
      r`$\dfrac{1}{\sqrt{3}}$`,
      [[r`$\sqrt{3}$`, r`That is $\tan 60^\circ$, the value for $\theta = 20^\circ$. Find your own $\theta$.`], [r`1`, r`These three angles do not pair to 1. Use the triple rule.`]],
      r`Here $\theta = 10^\circ$, since $60^\circ - 10^\circ = 50^\circ$.`
    ),
    step(
      r`Angles that add to $90^\circ$ swap sin and cos. So $\sin 70^\circ = \cos 20^\circ$. Pair them and use $\sin^2 + \cos^2 = 1$.`,
      r`What is $\sin^2\frac{\pi}{8} + \sin^2\frac{3\pi}{8}$?`,
      r`1`,
      [[r`$\frac{1}{2}$`, r`$\frac{\pi}{8}$ and $\frac{3\pi}{8}$ add to $90^\circ$. Turn one into cos.`], [r`2`, r`Each square is less than 1, and together they do not reach 2.`]],
      r`$\sin\frac{3\pi}{8} = \cos\frac{\pi}{8}$.`
    ),
    step(
      r`Two values to keep: $\sin 18^\circ = \dfrac{\sqrt{5} - 1}{4}$ and $\cos 36^\circ = \dfrac{\sqrt{5} + 1}{4}$. They differ by one sign.`,
      r`What is $\cos 36^\circ - \cos 72^\circ$?`,
      r`$\dfrac{1}{2}$`,
      [[r`$\dfrac{\sqrt{5}}{2}$`, r`You added the two values. The question takes one away.`], [r`$-\dfrac{1}{2}$`, r`You took the bigger value from the smaller one.`]],
      r`First turn $\cos 72^\circ$ into a sine. The two angles must add to $90^\circ$.`
    )
  ),
};
