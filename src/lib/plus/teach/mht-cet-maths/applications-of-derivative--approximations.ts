import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Applications of Derivative: Approximations Using Differentials. */
export const TEACH: TeachSet = {
  "cetaod-linear-approximation": teaching(
    r`Start at an easy point $a$: $f(a + h) \approx f(a) + h\,f'(a)$. Below $a$ means $h$ is minus.`,
    step(
      r`Zoom in close on a curve and it looks like its tangent. So for a small change $dx$ in $x$, the change in $y$ is about $dy = f'(x)\,dx$: slope times step.`,
      r`$y = x^2$ and $x$ goes from $3$ to $3.1$. What is $dy$?`,
      r`$0.6$`,
      [[r`$0.61$`, r`That is the exact change. $dy$ follows the straight tangent only.`], [r`$0.1$`, r`That is $dx$. Multiply it by the slope at 3.`]],
      r`The slope is $2x$. Use $x = 3$, then multiply by $0.1$.`,
      { title: "A curve and its tangent", points: { P: [1, 1] }, names: { P: "P" }, axes: { ticks: false }, items: [{ kind: "curve", f: "x^2", x: [-0.3, 2], label: "curve" }, { kind: "curve", f: "2*x-1", x: [0.4, 2.2], label: "tangent", tone: "amber" }] }
    ),
    step(
      r`So to find a hard value, start at an easy point $a$ close by, and add the small rise: $f(a + h) \approx f(a) + h\,f'(a)$. Here $h$ is the small step from $a$, and the slope is taken at $a$.`,
      r`$f(5) = 10$ and $f'(5) = 4$. What is $f(5.02)$, about?`,
      r`$10.08$`,
      [[r`$10.02$`, r`You added only the gap. Multiply it by the slope.`], [r`$14$`, r`The slope 4 is for a step of 1. The step here is only $0.02$.`]],
      r`Here $h = 0.02$. Find $h \times 4$ and add it to 10.`
    ),
    step(
      r`$h$ is the target minus the easy point. If the target is below the easy point, $h$ is minus.`,
      r`For $\sqrt{24.7}$ with easy point $25$, what is $h$?`,
      r`$-0.3$`,
      [[r`$0.3$`, r`24.7 is below 25, so the step goes down.`], [r`$24.7$`, r`$h$ is only the gap from 25, not the whole number.`]],
      r`Take 25 away from 24.7.`
    ),
    step(
      r`Shapes work the same way. A sphere has surface $S = 4\pi r^2$, and its slope is $8\pi r$. Take the easy radius, then add $h$ times the slope.`,
      r`What is the surface area of a sphere of radius $3.01$, about?`,
      r`$36.24\pi$`,
      [[r`$36.01\pi$`, r`You added the gap to the area. Multiply it by the slope first.`], [r`$36.06\pi$`, r`The slope of $4\pi r^2$ is $8\pi r$, not $2\pi r$.`]],
      r`At $r = 3$: $S = 36\pi$ and the slope is $24\pi$. Here $h = 0.01$.`
    )
  ),

  "cetaod-roots-and-powers": teaching(
    r`Pick the nearest perfect square or cube. Then add $h$ times the slope there.`,
    step(
      r`For a root, start at a number near it whose root is exact: 64 for $\sqrt[3]{64.04}$, or 9 for $\sqrt{9.1}$.`,
      r`Which is the best easy point for $\sqrt[3]{0.026}$?`,
      r`$0.027$`,
      [[r`$0.025$`, r`Its cube root is not a clean number.`], [r`$0$`, r`The tangent of $\sqrt[3]{x}$ stands straight up at 0, so there is no slope to use.`]],
      r`Look for a decimal that is something cubed, close to $0.026$.`
    ),
    step(
      r`A cube root is $f(x) = x^{1/3}$, and $f'(x) = \dfrac{1}{3x^{2/3}}$. Here $x^{2/3}$ means: take the cube root, then square it. Decimals work too: $\sqrt[3]{0.008} = 0.2$, and $0.2^2 = 0.04$.`,
      r`What is $f'(8)$ for $f(x) = x^{1/3}$?`,
      r`$\dfrac{1}{12}$`,
      [[r`$\dfrac{1}{6}$`, r`You stopped at the cube root of 8. It still has to be squared.`], [r`$\dfrac{4}{3}$`, r`$x^{2/3}$ sits at the bottom, not on top.`]],
      r`$\sqrt[3]{8} = 2$, and $2^2 = 4$. Now use $\dfrac{1}{3 \times 4}$.`
    ),
    step(
      r`Now join the two: $f(a + h) \approx f(a) + h\,f'(a)$. Below the easy point the step is minus, so the root comes out a little smaller.`,
      r`What is $\sqrt[3]{7.88}$, about?`,
      r`$1.99$`,
      [[r`$2.01$`, r`7.88 is below 8, so its cube root is below 2.`], [r`$1.88$`, r`You took the whole gap away. Multiply it by the slope first.`]],
      r`$a = 8$, $h = -0.12$, and the slope at 8 is $\dfrac{1}{12}$.`
    ),
    step(
      r`Other powers work the same way. For $f(x) = x^{3/2}$ the slope is $\dfrac{3}{2}\sqrt{x}$. Here $x^{3/2}$ means: square root, then cube. A perfect square is the easy point.`,
      r`What is $(4.02)^{3/2}$, about?`,
      r`$8.06$`,
      [[r`$8.02$`, r`Multiply the gap by the slope before you add it.`], [r`$8.12$`, r`The slope uses $\sqrt{4}$, not $4$.`]],
      r`$f(4) = 8$ and $f'(4) = \dfrac{3}{2} \times 2$.`
    )
  ),

  "cetaod-trig-approximation": teaching(
    r`Angles: turn $h$ into radians. $\sin$ has slope $\cos$, $\cos$ has slope $-\sin$.`,
    step(
      r`For a sine or cosine near a standard angle, start at that angle. The slope of $\sin x$ is $\cos x$, and the slope of $\cos x$ is $-\sin x$.`,
      r`$f(x) = \cos x$. What is $f'(60^\circ)$?`,
      r`$-\dfrac{\sqrt{3}}{2}$`,
      [[r`$\dfrac{\sqrt{3}}{2}$`, r`Cosine goes down here, so its slope has a minus.`], [r`$-\dfrac{1}{2}$`, r`The slope of cos uses sin, not cos.`]],
      r`The slope is $-\sin x$. Put in $60^\circ$.`
    ),
    step(
      r`These slopes are true only in radians. So change the gap first: $1^\circ = 0.0175$ radian. A dash, as in $60'$, means minutes, and $60'$ make $1^\circ$.`,
      r`What is the gap $30'$ in radians?`,
      r`$0.00875$`,
      [[r`$0.5$`, r`That is the gap in degrees. It still has to be changed to radians.`], [r`$0.525$`, r`$30'$ is 30 minutes, not $30^\circ$.`]],
      r`$30'$ is half a degree. Take half of $0.0175$.`
    ),
    step(
      r`Now use $f(a + h) \approx f(a) + h\,f'(a)$ with $h$ in radians. For cos, the minus in the slope makes the value fall as the angle grows.`,
      r`$\sin 60^\circ = 0.866$, $\cos 60^\circ = 0.5$, $1^\circ = 0.0175$. What is $\cos 61^\circ$, about?`,
      r`$0.4848$`,
      [[r`$0.5152$`, r`Cosine falls as the angle grows. Check the sign of the slope.`], [r`$-0.366$`, r`You used 1 as the gap. It must be in radians.`]],
      r`$0.5 - 0.0175 \times 0.866$.`
    ),
    step(
      r`For inverse functions the gap is in $x$, so leave it as it is. The value is an angle in radians, like $\sin^{-1}0.5 = \dfrac{\pi}{6}$. Slopes: $\tan^{-1}x$ has $\dfrac{1}{1 + x^2}$, and $\sin^{-1}x$ has $\dfrac{1}{\sqrt{1 - x^2}}$.`,
      r`$\tan^{-1}1 = 0.7854$. What is $\tan^{-1}(1.02)$, about?`,
      r`$0.7954$`,
      [[r`$0.8054$`, r`You added the whole gap. Multiply it by the slope at 1.`], [r`$0.7754$`, r`$1.02$ is above 1, and $\tan^{-1}$ goes up.`]],
      r`The slope at 1 is $\dfrac{1}{1 + 1}$. The gap is $0.02$.`
    )
  ),

  "cetaod-log-exp-approximation": teaching(
    r`Slope of $\log_{10}x$ is $\dfrac{0.4343}{x}$. Slope of $a^x$ is $a^x \log a$.`,
    step(
      r`The slope of the natural log $\log x$ is $\dfrac{1}{x}$. A base 10 log grows more slowly. Its slope is $\dfrac{0.4343}{x}$.`,
      r`What is the slope of $\log_{10}x$ at $x = 100$?`,
      r`$0.004343$`,
      [[r`$0.01$`, r`That is the slope of the natural log. Base 10 needs its factor.`], [r`$0.4343$`, r`The number still has to be divided by $x$.`]],
      r`Put $x = 100$ in $\dfrac{0.4343}{x}$.`
    ),
    step(
      r`Then start at a power of 10, where the log is a whole number, and add $h$ times the slope.`,
      r`What is $\log_{10}101$, about?`,
      r`$2.0043$`,
      [[r`$2.01$`, r`You left out $0.4343$.`], [r`$2.4343$`, r`The $0.4343$ must be divided by 100 as well.`]],
      r`$\log_{10}100 = 2$, $h = 1$ and the slope is $\dfrac{0.4343}{100}$.`
    ),
    step(
      r`For $a^x$ the power is what changes, so the slope is $a^x \log a$. Start at a whole number power.`,
      r`$\log 2 = 0.6931$. What is the slope of $2^x$ at $x = 3$?`,
      r`$5.5448$`,
      [[r`$12$`, r`That is $x \cdot a^{x-1}$. Here the base is fixed and the power moves.`], [r`$0.6931$`, r`$\log 2$ must be multiplied by $2^3$.`]],
      r`$2^3 \times 0.6931$.`
    ),
    step(
      r`Now put it in $f(a + h) \approx f(a) + h\,f'(a)$. The value at the whole power is the main part.`,
      r`$\log 2 = 0.6931$. What is $2^{3.01}$, about?`,
      r`$8.0554$`,
      [[r`$8.01$`, r`You added the gap alone. Multiply it by the slope.`], [r`$8.0069$`, r`The slope has $2^3$ in it as well as $\log 2$.`]],
      r`$f(3) = 8$, $f'(3) = 8 \times 0.6931$, $h = 0.01$.`
    )
  ),

  "cetaod-polynomial-approximation": teaching(
    r`Start at the whole number nearest the target. If only $P$, $P'$, $P''$ are given, build $P$ first.`,
    step(
      r`For a polynomial, start at the nearest whole number $a$. Find the value there and the slope there, then add $h$ times the slope.`,
      r`What is $x^2 + 3x$ at $x = 2.01$, about?`,
      r`$10.07$`,
      [[r`$10.01$`, r`Multiply the gap by the slope before adding.`], [r`$10.04$`, r`The slope of $3x$ is 3. Add it to $2x$.`]],
      r`$f(2) = 10$ and $f'(x) = 2x + 3$.`
    ),
    step(
      r`If the target is just below the whole number, $h$ is minus and you take the small part away.`,
      r`What is $x^3$ at $x = 1.99$, about?`,
      r`$7.88$`,
      [[r`$8.12$`, r`1.99 is below 2, so the value is below 8.`], [r`$7.99$`, r`You took away only the gap. Multiply it by the slope.`]],
      r`$a = 2$, $h = -0.01$, and the slope is $3x^2$.`
    ),
    step(
      r`Sometimes you get only $P(a)$, $P'(a)$ and $P''(a)$, where the highest power in $P$ is $x^2$. $P'$ is the slope, and $P''$ is the slope of $P'$. Build it: $P(x) = P(a) + P'(a)(x - a) + \frac{1}{2}P''(a)(x - a)^2$.`,
      r`$P(1) = 3$, $P'(1) = 0$, $P''(1) = 4$. What is $P(x)$?`,
      r`$3 + 2(x - 1)^2$`,
      [[r`$3 + 4(x - 1)^2$`, r`The last term has a half in front.`], [r`$3 + 2x^2$`, r`The square is of $x - a$, not of $x$.`]],
      r`The middle term is 0. The last is half of 4, times $(x - 1)^2$.`
    ),
    step(
      r`The target may be near a different whole number than the one in the data. So build $P$ first, then start near the target. A square like $(x - 5)^2$ has slope $2(x - 5)$.`,
      r`$P(x) = (x - 3)^2 - 4$. What is $P(1.001)$, about?`,
      r`$-0.004$`,
      [[r`$0.004$`, r`The slope at 1 is $2(1 - 3)$, which is minus.`], [r`$-4$`, r`That is the value at 3. The target is near 1.`]],
      r`Start at 1: find $P(1)$ and $P'(1) = 2(1 - 3)$.`
    )
  ),
};
