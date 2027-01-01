import { step, teaching } from "../core";
import { angle, draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Trigonometric Functions: Principal Values and Evaluating Inverse Expressions. */
export const TEACH: TeachSet = {
  "cettf-principal-values": teaching(
    r`$\sin^{-1}$, $\tan^{-1}$ answer around 0. $\cos^{-1}$, $\cot^{-1}$ answer from 0 to $\pi$.`,
    step(
      r`$\sin^{-1}x$ asks which angle has sine $x$. Many do, so only one is allowed: from $-\frac{\pi}{2}$ to $\frac{\pi}{2}$. $\tan^{-1}$ also stays between these.`,
      r`What is $\sin^{-1}(-\frac{1}{2})$?`,
      r`$-\frac{\pi}{6}$`,
      [[r`$\frac{7\pi}{6}$`, r`Its sine is right, but it is outside the allowed range.`], [r`$\frac{\pi}{6}$`, r`Its sine is plus a half.`]],
      r`Pick the angle near 0 whose sine is minus a half.`
    ),
    step(
      r`$\cos^{-1}$ and $\cot^{-1}$ answer from 0 to $\pi$, so never a minus angle. For a minus input, take $\pi$ minus the answer for the plus input. $\sec^{-1}$ works like $\cos^{-1}$, and $\mathrm{cosec}^{-1}$ like $\sin^{-1}$.`,
      r`What is $\cos^{-1}(-\frac{1}{2})$?`,
      r`$\frac{2\pi}{3}$`,
      [[r`$-\frac{\pi}{3}$`, r`$\cos^{-1}$ never gives a minus angle.`], [r`$\frac{5\pi}{6}$`, r`That takes away $\frac{\pi}{6}$. Find which angle has cosine a half.`]],
      r`First find $\cos^{-1}\frac{1}{2}$. Then take it from $\pi$.`
    ),
    step(
      r`$\sin^{-1}(\sin\theta)$ is not always $\theta$. Find the angle inside the range that has the same sine. For $\cos^{-1}$, keep the same cosine, from 0 to $\pi$. For $\tan^{-1}$, keep the same tan.`,
      r`What is $\sin^{-1}(\sin\frac{2\pi}{3})$?`,
      r`$\frac{\pi}{3}$`,
      [[r`$\frac{2\pi}{3}$`, r`This is bigger than $\frac{\pi}{2}$, so it cannot be the answer.`], [r`$-\frac{\pi}{3}$`, r`$\sin\frac{2\pi}{3}$ is plus, so the angle is plus.`]],
      r`Which angle up to $\frac{\pi}{2}$ has the same sine?`
    ),
    step(
      r`Ranges also give largest and smallest values. Since $\sin^{-1}x + \cos^{-1}x = \frac{\pi}{2}$, we get $\sin^{-1}x + 2\cos^{-1}x = \frac{\pi}{2} + \cos^{-1}x$.`,
      r`What is the largest value of $\sin^{-1}x + 2\cos^{-1}x$?`,
      r`$\frac{3\pi}{2}$`,
      [[r`$\frac{5\pi}{2}$`, r`$\sin^{-1}$ and $\cos^{-1}$ are not both largest at the same $x$.`], [r`$2\pi$`, r`At $x = -1$, $\sin^{-1}x$ is minus. Add it too.`]],
      r`Use the short form. How big can $\cos^{-1}x$ be?`
    )
  ),

  "cettf-ratio-of-inverse": teaching(
    r`Draw a right triangle for the angle, read the other ratios, then use the angle formulas.`,
    step(
      r`$\sin^{-1}\frac{3}{5}$ is just an angle with sine $\frac{3}{5}$. Draw a right triangle with opposite side 3 and long side 5. Every ratio can be read from it.`,
      r`What is $\tan(\sin^{-1}\frac{3}{5})$?`,
      r`$\frac{3}{4}$`,
      [[r`$\frac{4}{5}$`, r`That is the cosine of the angle.`], [r`$\frac{3}{5}$`, r`That is the sine. Tan is opposite over the next side.`]],
      r`First find the third side. Then tan is opposite over next to.`,
      draw("The angle with sine 3/5", { A: [0, 0], B: [4, 0], C: [4, 3] }, [side("A", "B", "?", false), side("B", "C", "3", false), side("A", "C", "5", false), angle("B", "A", "C"), angle("A", "B", "C", "θ")])
    ),
    step(
      r`For a sum, call the two angles $\alpha$ and $\beta$. Make a triangle for each, then use $\sin(\alpha+\beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta$.`,
      r`What is $\sin(\sin^{-1}\frac{3}{5} + \cos^{-1}\frac{5}{13})$?`,
      r`$\frac{63}{65}$`,
      [[r`$\frac{99}{65}$`, r`You added the two sines. A sine is never above 1.`], [r`$\frac{33}{65}$`, r`In the sine of a sum the two parts are added.`]],
      r`$\sin\alpha = \frac{3}{5}$, $\cos\alpha = \frac{4}{5}$, $\cos\beta = \frac{5}{13}$, $\sin\beta = \frac{12}{13}$.`
    ),
    step(
      r`Doubling needs the cosine too: $\sin 2\alpha = 2\sin\alpha\cos\alpha$. With $\cos^{-1}$ of a minus number, the cosine is minus and the sine stays plus. Three times an angle needs only the sine: $\sin 3\alpha = 3\sin\alpha - 4\sin^3\alpha$.`,
      r`What is $\sin(2\cos^{-1}(-\frac{3}{5}))$?`,
      r`$-\frac{24}{25}$`,
      [[r`$\frac{24}{25}$`, r`The cosine here is minus, so the product is minus.`], [r`$-\frac{6}{5}$`, r`That doubles the ratio, not the angle.`]],
      r`Here $\cos\alpha = -\frac{3}{5}$ and $\sin\alpha = \frac{4}{5}$.`
    ),
    step(
      r`For squares, use $\sec^2\theta = 1 + \tan^2\theta$ and $\mathrm{cosec}^2\theta = 1 + \cot^2\theta$. So $\sec^2(\tan^{-1}x) = 1 + x^2$, with no triangle.`,
      r`What is $\sec^2(\tan^{-1}3) - \tan^2(\sec^{-1}3)$?`,
      r`2`,
      [[r`0`, r`The two parts start from different things: in one the tan is 3, in the other the sec is 3.`], [r`18`, r`The second part is $\tan^2 = \sec^2 - 1$, and you take it away.`]],
      r`Do each part: one is $1 + 3^2$, the other is $3^2 - 1$.`
    )
  ),
};
