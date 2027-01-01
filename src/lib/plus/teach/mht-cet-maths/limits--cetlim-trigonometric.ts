import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Limits: Trigonometric Limits, sin x/x and the 1 - cos x Family. */
export const TEACH: TeachSet = {
  "cetlim-sin-x-over-x": teaching(
    r`For a tiny angle, $\sin x$ and $\tan x$ act like $x$. So $\sin kx$ acts like $kx$.`,
    step(
      r`For a tiny angle in radians, $\sin x$ is almost equal to $x$, and so is $\tan x$. So $\frac{\sin x}{x}$ and $\frac{\tan x}{x}$ both head to 1.`,
      r`What is $\lim_{x\to0} \frac{\tan x}{\sin x}$?`,
      r`1`,
      [[r`0`, r`Both go to 0, but compare how fast they do.`], [r`2`, r`Each acts like $x$, not like $2x$.`]],
      r`Swap each one for what it is almost equal to.`,
      { title: "Near 0, sin x hugs x", axes: { ticks: false }, x: [-2, 2], y: [-2, 2], items: [{ kind: "curve", f: "sin(x)", x: [-2, 2], label: "sin x" }, { kind: "segment", from: [-1.8, -1.8], to: [1.8, 1.8], tone: "amber", label: "x" }] }
    ),
    step(
      r`The same holds for any tiny angle. $3x$ is tiny too, so $\sin 3x$ acts like $3x$, and $\frac{\sin 3x}{x}$ heads to 3.`,
      r`What is $\lim_{x\to0} \frac{\sin 7x}{x}$?`,
      r`7`,
      [[r`1`, r`The angle is $7x$, but the bottom is only $x$.`], [r`$\frac{1}{7}$`, r`You turned it over. The 7 is on top.`]],
      r`Replace $\sin 7x$ by $7x$, then cancel.`
    ),
    step(
      r`In a product or a fraction, swap each sine and tan for its angle. For $\frac{\sin 5x}{\tan 3x}$ this gives $\frac{5x}{3x}$.`,
      r`What is $\lim_{x\to0} \frac{\tan 2x}{\sin 7x}$?`,
      r`$\frac{2}{7}$`,
      [[r`$\frac{7}{2}$`, r`Keep the top on top.`], [r`1`, r`The angles are different, so they do not cancel.`]],
      r`Write the angles in place of $\tan$ and $\sin$.`
    ),
    step(
      r`$\cot$ is 1 over $\tan$. So $x \cot 4x = \frac{x}{\tan 4x}$ heads to $\frac{1}{4}$. If $\cot$ is squared, its angle gets squared too.`,
      r`What is $\lim_{x\to0} x^2 \cot^2 3x$?`,
      r`$\frac{1}{9}$`,
      [[r`$\frac{1}{3}$`, r`The 3 is squared too.`], [r`9`, r`$\cot$ is 1 over $\tan$. Check where the 3 ends up.`]],
      r`It is $\frac{x^2}{\tan^2 3x}$.`
    )
  ),

  "cetlim-one-minus-cos-family": teaching(
    r`$1 - \cos kx$ acts like $\frac{(kx)^2}{2}$. It is a square, so put $x^2$ with it.`,
    step(
      r`$1 - \cos x = 2\sin^2\frac{x}{2}$, and $\sin\frac{x}{2}$ acts like $\frac{x}{2}$. So $1 - \cos x$ acts like $2 \times \left(\frac{x}{2}\right)^2 = \frac{x^2}{2}$.`,
      r`What is $\lim_{x\to0} \frac{1 - \cos x}{x}$?`,
      r`0`,
      [[r`$\frac{1}{2}$`, r`$\frac{1}{2}$ comes with $x^2$ below, not $x$.`], [r`1`, r`$1 - \cos x$ does not act like $x$.`]],
      r`Write $\frac{x^2/2}{x}$ and simplify.`,
      { title: "Near 0, 1 - cos x hugs x²/2", axes: { ticks: false }, x: [-2.5, 2.5], y: [-0.5, 3], items: [{ kind: "curve", f: "1-cos(x)", x: [-2.5, 2.5], label: "1 - cos x" }, { kind: "curve", f: "x^2/2", x: [-2.2, 2.2], tone: "muted", label: "x²/2" }] }
    ),
    step(
      r`With $kx$, the whole angle is squared: $1 - \cos kx$ acts like $\frac{k^2x^2}{2}$. For $k = 3$ it is $\frac{9x^2}{2}$.`,
      r`What is $\lim_{x\to0} \frac{1 - \cos 4x}{x^2}$?`,
      r`8`,
      [[r`2`, r`Square the 4 before you halve it.`], [r`16`, r`You left out the half.`]],
      r`It is $\frac{k^2}{2}$ with $k = 4$.`
    ),
    step(
      r`A long line can hide two brackets: $1 - p - q + pq = (1 - p)(1 - q)$. Swap each bracket for its small form and multiply.`,
      r`What is $\lim_{x\to0} \frac{1 - \cos x - \cos 2x + \cos x \cos 2x}{x^4}$?`,
      r`1`,
      [[r`4`, r`Each bracket has its own half.`], [r`$\frac{5}{2}$`, r`The two brackets are multiplied, not added.`]],
      r`Here $p = \cos x$ and $q = \cos 2x$. Do one bracket at a time.`
    ),
    step(
      r`If $1 - \cos$ is inside another one, work inside first. $1 - \cos x$ is about $\frac{x^2}{2}$, and $1 - \cos$ of that is half its square: $\frac{x^4}{8}$.`,
      r`What is $\lim_{x\to0} \frac{1 - \cos(1 - \cos 2x)}{x^4}$?`,
      r`2`,
      [[r`4`, r`That squares the inside but leaves out the half outside.`], [r`1`, r`Square all of the inside: $(2x^2)^2$.`]],
      r`Inside is about $2x^2$. Now halve its square.`
    )
  ),

  "cetlim-identity-before-limit": teaching(
    r`First use an identity to get a small angle. Then use the small forms.`,
    step(
      r`$\pi\cos^2 x$ is not tiny. But it is $\pi - \pi\sin^2 x$, and $\sin(\pi - \theta) = \sin\theta$. So $\sin(\pi\cos^2 x) = \sin(\pi\sin^2 x)$, with a tiny angle.`,
      r`What is $\lim_{x\to0} \frac{\sin(\pi\cos^2 x)}{x^2}$?`,
      r`$\pi$`,
      [[r`0`, r`The angle $\pi\sin^2 x$ is tiny, but so is $x^2$.`], [r`1`, r`$\pi$ stays with the angle.`]],
      r`Swap $\sin(\pi\sin^2 x)$ for $\pi\sin^2 x$.`
    ),
    step(
      r`For a difference of cosines: $\cos A - \cos B = -2\sin\frac{A+B}{2}\sin\frac{A-B}{2}$. Since $\sin(-x) = -\sin x$, this gives $\cos 3x - \cos 5x = 2\sin 4x \sin x$.`,
      r`What is $\lim_{x\to0} \frac{\cos x - \cos 3x}{x^2}$?`,
      r`4`,
      [[r`$-4$`, r`$\sin(-x)$ is minus, and it meets the $-2$.`], [r`2`, r`Keep the 2 in front.`]],
      r`It becomes $\frac{2\sin 2x \sin x}{x^2}$.`
    ),
    step(
      r`$\sqrt{2 - 2\cos\theta} = 2\left|\sin\frac{\theta}{2}\right|$. A square root is never minus, so keep the bars: they drop any minus sign. $x\to0^-$ means $x$ comes from below 0.`,
      r`What is $\lim_{x\to0^-} \frac{\sqrt{2 - 2\cos 3x}}{x}$?`,
      r`$-3$`,
      [[r`3`, r`Left of 0, the bottom is minus and the top is plus.`], [r`$-6$`, r`The angle is halved: $\frac{3x}{2}$.`]],
      r`The top acts like $2 \times \left|\frac{3x}{2}\right|$.`
    ),
    step(
      r`Let $x$ head to 4. The angle $x^2 - 6x + 8 = (x - 2)(x - 4)$ is tiny, so $\frac{\sin(x^2 - 6x + 8)}{x - 4}$ acts like $x - 2$, which heads to 2.`,
      r`What is $\lim_{x\to2} \frac{\sin(x^2 - 7x + 10)}{x - 2}$?`,
      r`$-3$`,
      [[r`1`, r`The bottom is not the whole angle.`], [r`3`, r`Check the sign of $2 - 5$.`]],
      r`$x^2 - 7x + 10 = (x - 2)(x - 5)$.`
    )
  ),

  "cetlim-shift-the-point-to-zero": teaching(
    r`Put $x = \frac{\pi}{2} - h$ so that $h$ goes to 0. Raise the 2 in $2h$ to the power too.`,
    step(
      r`Small forms work only near 0. If $x$ heads to $\frac{\pi}{2}$, write $x = \frac{\pi}{2} - h$. Now $h$ heads to 0, and $\sin x = \cos h$.`,
      r`Then $\cos x$ is`,
      r`$\sin h$`,
      [[r`$\cos h$`, r`Cos of $\frac{\pi}{2} - h$ turns into the other function.`], [r`$-\sin h$`, r`That is for $\frac{\pi}{2} + h$.`]],
      r`Take a tiny $h$, so $x$ is just below $90^\circ$. Is $\cos x$ near 1 or near 0? Is it plus or minus?`
    ),
    step(
      r`Also $\pi - 2x = \pi - 2(\frac{\pi}{2} - h) = 2h$. In a power, the 2 is raised too: $(\pi - 2x)^2 = 4h^2$.`,
      r`$(\pi - 2x)^3$ is`,
      r`$8h^3$`,
      [[r`$2h^3$`, r`The 2 is cubed as well.`], [r`$h^3$`, r`You lost the 2 in $2h$.`]],
      r`Cube $2h$.`
    ),
    step(
      r`Now use small forms in $h$. For $\frac{1 - \sin x}{(\pi - 2x)^2}$: top is $1 - \cos h$, about $\frac{h^2}{2}$, and bottom is $4h^2$. So it is $\frac{1}{8}$.`,
      r`What is $\lim_{x\to\pi/2} \frac{\cos x}{\pi - 2x}$?`,
      r`$\frac{1}{2}$`,
      [[r`2`, r`The 2 is on the bottom.`], [r`1`, r`Use $\pi - 2x = 2h$, not $h$.`]],
      r`It becomes $\frac{\sin h}{2h}$.`
    ),
    step(
      r`Also $\cot x = \tan h$. When two things nearly cancel, take out a factor: $\tan h - \sin h = \tan h(1 - \cos h)$.`,
      r`What is $\lim_{x\to\pi/2} \frac{\cot x - \cos x}{(\pi - 2x)^3}$?`,
      r`$\frac{1}{16}$`,
      [[r`$\frac{1}{2}$`, r`You forgot the 8 from $(2h)^3$.`], [r`0`, r`The $h$ terms cancel, but the $h^3$ terms stay.`]],
      r`Top is about $h \times \frac{h^2}{2}$, bottom is $8h^3$.`
    )
  ),

  "cetlim-degrees-not-radians": teaching(
    r`$x^\circ = \frac{\pi x}{180}$ radians. Convert first, then use small forms.`,
    step(
      r`The small forms need radians. Since $180^\circ$ is $\pi$ radians, $x^\circ = \frac{\pi x}{180}$.`,
      r`What is $45^\circ$ in radians?`,
      r`$\frac{\pi}{4}$`,
      [[r`$45\pi$`, r`Divide by 180 too.`], [r`$\frac{4}{\pi}$`, r`You turned it over.`]],
      r`Multiply 45 by $\frac{\pi}{180}$.`
    ),
    step(
      r`So $\sin x^\circ$ acts like $\frac{\pi x}{180}$. That makes $\frac{\sin x^\circ}{x}$ head to $\frac{\pi}{180}$, not to 1.`,
      r`What is $\lim_{x\to0} \frac{\sin 3x^\circ}{x}$?`,
      r`$\frac{\pi}{60}$`,
      [[r`3`, r`The degree sign is still there. Convert first.`], [r`$\frac{\pi}{180}$`, r`You lost the 3.`]],
      r`It is $\frac{3\pi x}{180}$ over $x$.`
    ),
    step(
      r`In a fraction of one sine over another, both get the same $\frac{\pi}{180}$, and it cancels.`,
      r`What is $\lim_{x\to0} \frac{\tan 2x^\circ}{\sin 5x^\circ}$?`,
      r`$\frac{2}{5}$`,
      [[r`$\frac{\pi}{450}$`, r`The bottom has $\frac{\pi}{180}$ as well.`], [r`$\frac{5}{2}$`, r`Keep the top on top.`]],
      r`Write both angles in radians.`
    ),
    step(
      r`With cosines, $1 - \cos kx^\circ$ acts like $\frac{1}{2}\left(\frac{\pi kx}{180}\right)^2$. Write $\cos mx^\circ - \cos nx^\circ$ as $(1 - \cos nx^\circ) - (1 - \cos mx^\circ)$.`,
      r`What is $\lim_{x\to0} \frac{\cos x^\circ - \cos 3x^\circ}{x^2}$?`,
      r`$\frac{\pi^2}{8100}$`,
      [[r`4`, r`That is the answer with radians. These are degrees.`], [r`$-\frac{\pi^2}{8100}$`, r`$\cos 3x^\circ$ is smaller than $\cos x^\circ$ here, so it is plus.`]],
      r`Find the small form of $1 - \cos 3x^\circ$ and of $1 - \cos x^\circ$. Then take one from the other.`
    )
  ),

  "cetlim-expand-to-the-needed-order": teaching(
    r`If the first terms cancel, go on to $x^3$ or $x^4$, as far as the bottom needs.`,
    step(
      r`Sometimes the $x$ parts cancel, so we need the next term. Near 0, $\sin x$ is about $x - \frac{x^3}{6}$ and $\tan x$ is about $x + \frac{x^3}{3}$. Such a sum of powers is called a series.`,
      r`What is $\lim_{x\to0} \frac{x - \sin x}{x^3}$?`,
      r`$\frac{1}{6}$`,
      [[r`0`, r`$\sin x$ is not exactly $x$. Keep the $x^3$ part.`], [r`$-\frac{1}{6}$`, r`You take away $\sin x$, so the minus turns to plus.`]],
      r`$x - (x - \frac{x^3}{6})$.`
    ),
    step(
      r`Keep the signs when you take one series from another. Then divide by the power below.`,
      r`What is $\lim_{x\to0} \frac{\tan x - \sin x}{x^3}$?`,
      r`$\frac{1}{2}$`,
      [[r`$\frac{1}{6}$`, r`Taking away $-\frac{x^3}{6}$ adds it.`], [r`0`, r`Only the $x$ terms cancel.`]],
      r`Write both series, then take the sine one from the tan one.`
    ),
    step(
      r`With $kx$, put the whole $kx$ into the series. For example $\tan 2x = 2x + \frac{8x^3}{3}$.`,
      r`$\sin 3x$ up to $x^3$ is`,
      r`$3x - \frac{9x^3}{2}$`,
      [[r`$3x - \frac{x^3}{2}$`, r`Cube the 3 as well.`], [r`$3x - 27x^3$`, r`Divide by 6.`]],
      r`It is $3x - \frac{(3x)^3}{6}$.`
    ),
    step(
      r`Expand top and bottom to the same power. $(1 - \cos 2x)^2$ is about $4x^4$, so the top needs $x^4$ terms.`,
      r`What is $\lim_{x\to0} \frac{x\tan 2x - 2x\tan x}{(1 - \cos 2x)^2}$?`,
      r`$\frac{1}{2}$`,
      [[r`0`, r`First terms cancel. Take the $x^3$ term of each tan.`], [r`2`, r`That is only the top. Divide by 4 too.`]],
      r`Top: $x(2x + \frac{8x^3}{3}) - 2x(x + \frac{x^3}{3})$.`
    )
  ),
};
