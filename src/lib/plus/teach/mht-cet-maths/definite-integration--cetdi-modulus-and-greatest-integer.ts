import { step, teaching } from "../core";
import { draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Definite Integration: Modulus and Greatest Integer. */
export const TEACH: TeachSet = {
  "cetdi-modulus-split-at-the-zero": teaching(
    r`Find where the inside is 0, split there, and make each piece plus.`,
    step(
      r`$|u|$ is the size of $u$, never minus. So $|u| = u$ when $u$ is plus, and $-u$ when $u$ is minus. The change happens where the inside is 0.`,
      r`For $x < 1$, what is $|x - 1|$?`,
      r`$1 - x$`,
      [[r`$x - 1$`, r`Below 1, $x - 1$ is minus. A size cannot be minus.`], [r`$x + 1$`, r`Change the sign of the whole inside, both parts.`]],
      r`Try $x = 0$. Which form gives a plus answer?`,
      { title: "y = |x − 1|", axes: true, points: {}, names: {}, items: [{ kind: "curve", f: "1-x", x: [-1, 1] }, { kind: "curve", f: "x-1", x: [1, 3] }] }
    ),
    step(
      r`So split the integral at that point and add the two areas. For $\int_0^2|x - 1|\,dx$ there are two triangles, each $\dfrac12$, total 1.`,
      r`What is $\int_0^{3}|x - 2|\,dx$?`,
      r`$\dfrac52$`,
      [[r`$\dfrac32$`, r`You did not split. The part below the axis was taken away.`], [r`$2$`, r`That is only the piece from 0 to 2. Add the piece from 2 to 3.`]],
      r`Split at $x = 2$. Find each triangle.`
    ),
    step(
      r`With a square inside, factor it. $x^2 - x - 2 = (x - 2)(x + 1)$ is minus between $-1$ and 2. Split only at the zeros that lie inside the limits.`,
      r`Where do you split $\int_0^{3}|x^2 - 4|\,dx$?`,
      r`At $x = 2$ only`,
      [[r`At $x = -2$ and $x = 2$`, r`$-2$ is outside the limits 0 to 3.`], [r`At $x = 4$ only`, r`Solve $x^2 - 4 = 0$. 4 is the value of $x^2$.`]],
      r`Solve $x^2 = 4$, then keep what lies from 0 to 3.`
    ),
    step(
      r`With sin and cos, find where they are equal. $\sin x - \cos x$ changes sign at $\dfrac{\pi}{4}$. Before it, cos is bigger. After it, sin is bigger.`,
      r`What is $\int_0^{\pi/2}|\sin x - \cos x|\,dx$?`,
      r`$2\sqrt2 - 2$`,
      [[r`0`, r`You did not split, so the two sides cancelled.`], [r`$\sqrt2 - 1$`, r`That is one piece. The other is the same size.`]],
      r`From 0 to $\frac{\pi}{4}$ integrate $\cos x - \sin x$. Then double it.`
    )
  ),

  "cetdi-greatest-integer-piecewise-constant": teaching(
    r`Split where $[\,\cdot\,]$ jumps. On each piece it is a fixed number: number times the integral.`,
    step(
      r`$[x]$ is the greatest whole number not above $x$, so $[2.7] = 2$. Between two whole numbers it stays fixed. Its area is a row of rectangles.`,
      r`What is $\int_0^{3}[x]\,dx$?`,
      r`3`,
      [[r`$\dfrac92$`, r`That is the integral of $x$. $[x]$ stays flat on each piece.`], [r`6`, r`The heights are 0, 1, 2, not 1, 2, 3.`]],
      r`Each piece is 1 wide. Add the three heights.`,
      { title: "Steps of y = [x]", axes: true, points: {}, names: {}, items: [{ kind: "curve", f: "0", x: [0, 1] }, { kind: "curve", f: "1", x: [1, 2] }, { kind: "curve", f: "2", x: [2, 3] }] }
    ),
    step(
      r`If the limits are not whole numbers, the end pieces are shorter. Take the real width of each piece. The height is still $[x]$ on that piece.`,
      r`What is $\int_{0.5}^{2.5}[x]\,dx$?`,
      r`2`,
      [[r`3`, r`The first and last pieces are only half a unit wide.`], [r`$\dfrac94$`, r`On 2 to 2.5 the height is 2, not 2.5.`]],
      r`Pieces: 0.5 to 1, 1 to 2, 2 to 2.5. Heights 0, 1, 2.`
    ),
    step(
      r`With another function beside it, the fixed number comes out: $\int [x]\,g(x)\,dx$ is that number times $\int g(x)\,dx$ on the piece.`,
      r`What is $\int_2^{3} x[x]\,dx$?`,
      r`5`,
      [[r`$\dfrac52$`, r`You left out the $[x]$ on this piece.`], [r`$\dfrac{19}{3}$`, r`$[x]$ is not $x$. It is a fixed number here.`]],
      r`On 2 to 3, $[x] = 2$. So find $2\int_2^3 x\,dx$.`
    ),
    step(
      r`For $[\tan x]$ or $[x^2]$, split where the inside reaches a whole number. $x^2$ reaches 1 at $x = 1$ and 2 at $x = \sqrt2$.`,
      r`What is $\int_0^{\pi/3}[\tan x]\,dx$?`,
      r`$\dfrac{\pi}{12}$`,
      [[r`$\dfrac{\pi}{3}$`, r`$[\tan x]$ is 0 until $\tan x$ reaches 1.`], [r`$\dfrac{\pi}{4}$`, r`That is where the value is 0. Use the piece after it.`]],
      r`$\tan x$ reaches 1 at $\frac{\pi}{4}$, and $\tan\frac{\pi}{3}$ is below 2.`
    )
  ),

  "cetdi-piecewise-constant-by-inverse-trig-identity": teaching(
    r`$\tan^{-1}u + \tan^{-1}\frac1u$ is $\frac{\pi}{2}$ for plus $u$, $-\frac{\pi}{2}$ for minus $u$. Check the sign first.`,
    step(
      r`$\tan^{-1}u$ is the angle whose tan is $u$. For a plus $u$, $\tan^{-1}u$ and $\tan^{-1}\frac1u$ are the two small angles of a right triangle. So they add to $\dfrac{\pi}{2}$. For a minus $u$, both angles turn minus.`,
      r`What is $\tan^{-1}(-3) + \tan^{-1}\left(-\frac13\right)$?`,
      r`$-\dfrac{\pi}{2}$`,
      [[r`$\dfrac{\pi}{2}$`, r`That is for a plus $u$. Here both angles are minus.`], [r`0`, r`Both angles are minus, so they cannot cancel.`]],
      r`First add the angles for $3$ and $\frac13$. Then think about the signs.`,
      draw("The two small angles", { A: [0, 0], B: [1, 0], C: [1, 0.7] }, [side("A", "B", "1", false), side("B", "C", "u", false), side("A", "C", undefined, false), { kind: "angle", at: "B", from: "A", to: "C" }, { kind: "angle", at: "A", from: "B", to: "C", label: "tan⁻¹ u" }, { kind: "angle", at: "C", from: "A", to: "B", label: "tan⁻¹ 1/u" }])
    ),
    step(
      r`Now $u = \dfrac{x}{x^2 + 1}$, so $\dfrac1u = \dfrac{x^2 + 1}{x}$. The bottom is always plus, so $u$ has the sign of $x$. When $x$ is plus, the whole bracket is just the number $\dfrac{\pi}{2}$.`,
      r`What is $\int_1^{5}\left(\tan^{-1}\dfrac{x}{x^2+1} + \tan^{-1}\dfrac{x^2+1}{x}\right)dx$?`,
      r`$2\pi$`,
      [[r`$\dfrac{\pi}{2}$`, r`That is the height. Multiply by the width.`], [r`$\dfrac{5\pi}{2}$`, r`The width is top limit minus bottom limit.`]],
      r`Height $\dfrac{\pi}{2}$, width $5 - 1$.`
    ),
    step(
      r`If the limits cross 0, split at 0. On the minus side the height is $-\dfrac{\pi}{2}$, on the plus side $\dfrac{\pi}{2}$.`,
      r`The same bracket from $-2$ to 5. What is the integral?`,
      r`$\dfrac{3\pi}{2}$`,
      [[r`$\dfrac{7\pi}{2}$`, r`The piece left of 0 counts as minus.`], [r`$\dfrac{5\pi}{2}$`, r`That is only 0 to 5. Add the piece from $-2$ to 0.`]],
      r`$2$ wide at $-\dfrac{\pi}{2}$, then $5$ wide at $\dfrac{\pi}{2}$.`
    ),
    step(
      r`With $\cot^{-1}$ the angles lie from 0 to $\pi$, so a minus number gives an angle above $\frac{\pi}{2}$: $\cot^{-1}(-\sqrt3) = \pi - \frac{\pi}{6}$, that is, $\pi$ minus the angle for $+\sqrt3$. For plus $u$ the pair $\cot^{-1}u + \cot^{-1}\frac1u$ still adds to $\frac{\pi}{2}$. For minus $u$ the total is different, but the same for every minus $u$.`,
      r`What is $\int_{-1}^{3}\left(\cot^{-1}\dfrac{x}{x^2+1} + \cot^{-1}\dfrac{x^2+1}{x}\right)dx$?`,
      r`$3\pi$`,
      [[r`$\pi$`, r`You used a minus height left of 0. $\cot^{-1}$ never gives a minus angle.`], [r`$2\pi$`, r`You used $\frac{\pi}{2}$ on both sides. Left of 0 both angles are bigger.`]],
      r`For the height left of 0, try $u = -1$: find $\cot^{-1}(-1)$ and double it.`
    )
  ),
};
