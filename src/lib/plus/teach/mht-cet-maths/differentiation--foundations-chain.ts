import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Differentiation: Foundations, the Chain Rule, and Differentiability. */
export const TEACH: TeachSet = {
  "cetdiff-standard-derivatives-rules": teaching(
    r`Learn the basic derivatives, then $(uv)' = u'v + uv'$ and $\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$.`,
    step(
      r`The derivative of $x^n$ is $nx^{n-1}$: bring the power down, and take 1 from it. This works for roots and for $\frac{1}{x} = x^{-1}$ too, which gives $-\frac{1}{x^2}$. In a sum, do each term: $3x + 1$ gives just 3.`,
      r`What is the derivative of $\frac{1}{x^2}$?`,
      r`$-\frac{2}{x^3}$`,
      [[r`$\frac{2}{x^3}$`, r`The power you bring down is minus.`], [r`$-\frac{2}{x}$`, r`Taking 1 from minus 2 gives minus 3.`]],
      r`Write it as $x^{-2}$ first.`
    ),
    step(
      r`$e^x$ stays $e^x$. For another base, $a^x$ gives $a^x\log a$, and $\log x$ gives $\frac{1}{x}$. The power rule is only for a fixed power, not for $x$ up in the power.`,
      r`What is the derivative of $2^x$?`,
      r`$2^x\log 2$`,
      [[r`$x\,2^{x-1}$`, r`That is the power rule, and here $x$ is in the power.`], [r`$2^x$`, r`Only $e^x$ stays the same.`]],
      r`It is like $a^x$ with $a = 2$.`
    ),
    step(
      r`$\sin x$ gives $\cos x$, $\cos x$ gives $-\sin x$, $\tan x$ gives $\sec^2 x$. For a product, $(uv)' = u'v + uv'$. Where one part is 0, its term drops out, even with many brackets.`,
      r`What is the derivative of $(x - 2)\sin x$ at $x = 2$?`,
      r`$\sin 2$`,
      [[r`$\cos 2$`, r`You multiplied the two derivatives. Use the product rule.`], [r`0`, r`$y$ is 0 there, but one term of its derivative is not.`]],
      r`$u = x - 2$ and $v = \sin x$. Write $u'v + uv'$, then put $x = 2$.`
    ),
    step(
      r`For a fraction, $\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$. Top derivative comes first, and the bottom is squared.`,
      r`What is the derivative of $\frac{x}{x + 1}$?`,
      r`$\frac{1}{(x + 1)^2}$`,
      [[r`$-\frac{1}{(x + 1)^2}$`, r`The order is wrong: start with $u'v$.`], [r`1`, r`You divided one derivative by the other. Use the rule.`]],
      r`$u' = 1$, $v' = 1$. Work out $u'v - uv'$.`
    )
  ),

  "cetdiff-chain-rule": teaching(
    r`Differentiate the outside, keep the inside, then multiply by the derivative of the inside. Repeat for each layer.`,
    step(
      r`In $(3x + 1)^5$ there is a block inside a power. Differentiate the power, keep the block, then multiply by the block's derivative: $5(3x + 1)^4 \times 3$. The block changes 3 times as fast as $x$.`,
      r`What is the derivative of $(2x + 3)^4$?`,
      r`$8(2x + 3)^3$`,
      [[r`$4(2x + 3)^3$`, r`The inside has its own derivative. Multiply by it.`], [r`$4(2)^3$`, r`The inside stays as it is. Only its derivative goes outside.`]],
      r`Power rule first, then times the derivative of $2x + 3$.`
    ),
    step(
      r`The same for any outer function. $\sin(3x^2 + 1)$ gives $\cos(3x^2 + 1) \times 6x$.`,
      r`What is the derivative of $\cos(x^3)$?`,
      r`$-3x^2\sin(x^3)$`,
      [[r`$-\sin(x^3)$`, r`The derivative of the inside $x^3$ is missing.`], [r`$3x^2\sin(x^3)$`, r`The derivative of cos has a minus.`]],
      r`Derivative of cos, then times the derivative of $x^3$.`
    ),
    step(
      r`With more layers, peel from outside in and multiply every derivative. $\log(\sin x^2)$ gives $\frac{1}{\sin x^2} \times \cos x^2 \times 2x$.`,
      r`What is the derivative of $e^{\sin 2x}$?`,
      r`$2\cos 2x\,e^{\sin 2x}$`,
      [[r`$\cos 2x\,e^{\sin 2x}$`, r`The last layer $2x$ gives a 2.`], [r`$e^{2\cos 2x}$`, r`Keep $e$ to the same power, and multiply outside.`]],
      r`Three layers: $e$, then sin, then $2x$.`
    ),
    step(
      r`If $f$ is not given, only $f'$, use the same rule ($f'$ means the derivative of $f$): $\frac{d}{dx}f(u) = f'(u) \times u'$. Take $f'$ at the inside value.`,
      r`$f'(t) = t^2$ and $y = f(3x + 1)$. What is $\frac{dy}{dx}$ at $x = 1$?`,
      r`48`,
      [[r`16`, r`The derivative of $3x + 1$ is missing.`], [r`3`, r`$f'$ is taken at the inside value, not at $x = 1$.`]],
      r`At $x = 1$ the inside is 4.`
    )
  ),

  "cetdiff-iterated-function-chain": teaching(
    r`One slope for each layer, each taken at that layer's input. Multiply them.`,
    step(
      r`$f(f(x))$ is a function inside itself. The chain rule gives $f'(f(x)) \times f'(x)$. You do not need a formula for $f$.`,
      r`$f(1) = 1$ and $f'(1) = 4$. What is the derivative of $f(f(x))$ at $x = 1$?`,
      r`16`,
      [[r`4`, r`There are two layers, so two factors.`], [r`8`, r`The factors are multiplied, not added.`]],
      r`Put $x = 1$. Both slopes are taken at 1.`
    ),
    step(
      r`If $f(1)$ is not 1, the outer slope is taken at $f(1)$.`,
      r`$f(1) = 2$, $f'(1) = 3$, $f'(2) = 5$. What is the derivative of $f(f(x))$ at $x = 1$?`,
      r`15`,
      [[r`9`, r`The outer slope is not at 1. Look at what goes into the outer $f$.`], [r`8`, r`Multiply the two slopes.`]],
      r`Inner slope at 1. Outer slope at $f(1)$.`
    ),
    step(
      r`Three layers give three factors. And $(f(x))^2$ gives $2f(x)f'(x)$. Do each part, then add.`,
      r`$f(1) = 1$, $f'(1) = 2$. What is the derivative of $f(f(f(x))) + (f(x))^2$ at $x = 1$?`,
      r`12`,
      [[r`8`, r`The $(f(x))^2$ part is missing.`], [r`10`, r`Three layers multiply. They do not add.`]],
      r`The first part is $2 \times 2 \times 2$. Then add $2 \times f(1) \times f'(1)$.`
    ),
    step(
      r`A number inside, like $f(2f(x) + 2)$, gives its own factor: the inner derivative is $2f'(x)$.`,
      r`$f(0) = -1$, $f'(0) = 1$ and $g(x) = \left[f(2f(x) + 2)\right]^2$. What is $g'(0)$?`,
      r`$-4$`,
      [[r`$-2$`, r`The 2 inside gives another 2.`], [r`4`, r`The first factor uses $f(0)$, which is minus.`]],
      r`At $x = 0$ the inside is $2(-1) + 2 = 0$. Then multiply all the factors.`
    )
  ),

  "cetdiff-simplify-before-differentiating": teaching(
    r`Clean up first: cancel, factor or sum. Then differentiate.`,
    step(
      r`A messy fraction may be simple underneath. In $\frac{x^{1/2} + x^{-1/2}}{x^{1/2} - x^{-1/2}}$, multiply top and bottom by $x^{1/2}$ to get $\frac{x + 1}{x - 1}$.`,
      r`Simplify $\frac{x^{2/3} - x^{-1/3}}{x^{2/3} + x^{-1/3}}$.`,
      r`$\frac{x - 1}{x + 1}$`,
      [[r`$1$`, r`$x^{-1/3}$ times $x^{1/3}$ is 1, not 0.`], [r`$\frac{x + 1}{x - 1}$`, r`The top has the minus.`]],
      r`Multiply top and bottom by $x^{1/3}$.`
    ),
    step(
      r`Now the quotient rule is short.`,
      r`What is the derivative of $\frac{x - 1}{x + 1}$?`,
      r`$\frac{2}{(x + 1)^2}$`,
      [[r`$-\frac{2}{(x + 1)^2}$`, r`Start with the derivative of the top times the bottom.`], [r`1`, r`You divided one derivative by the other.`]],
      r`Both derivatives are 1. Work out $(x + 1) - (x - 1)$.`
    ),
    step(
      r`Also factor. $1 + x^4 + x^8 = (1 + x^2 + x^4)(1 - x^2 + x^4)$, so the big fraction $\frac{1 + x^4 + x^8}{1 + x^2 + x^4}$ is a simple polynomial.`,
      r`What is the derivative of that fraction?`,
      r`$4x^3 - 2x$`,
      [[r`$4x^3 + 2x$`, r`After cancelling, the $x^2$ term is minus.`], [r`$\frac{8x^7 + 4x^3}{4x^3 + 2x}$`, r`A fraction's derivative is not top derivative over bottom derivative.`]],
      r`Cancel $1 + x^2 + x^4$ first.`
    ),
    step(
      r`For $0 < x < 2$ put $u = x - 1$. Then $f = \frac{u}{4} + \frac{u^3}{12} + \frac{u^5}{20} + \ldots$ gives $f' = \frac{1}{4}(1 + u^2 + u^4 + \ldots)$. Each term is $u^2$ times the one before, and $u^2 < 1$. So the endless sum $1 + u^2 + u^4 + \ldots$ is $\frac{1}{1 - u^2}$.`,
      r`So what is $f'(x)$ in terms of $x$?`,
      r`$\frac{1}{4x(2 - x)}$`,
      [[r`$\frac{1}{4x(x - 2)}$`, r`The sign is turned round. Here $f'$ must be plus.`], [r`$\frac{1}{4x(2 + x)}$`, r`Open $(x - 1)^2$ with care.`]],
      r`Work out $1 - (x - 1)^2$.`
    )
  ),

  "cetdiff-linear-approximation": teaching(
    r`$f(a + h) \approx f(a) + h\,f'(a)$. Choose an easy $a$, and $h$ can be minus.`,
    step(
      r`Close to a point, a curve looks like its tangent line. So to find $\sqrt{25.3}$, start at the easy $\sqrt{25} = 5$, and move by a small step $h = 0.3$.`,
      r`To find $\sqrt{36.6}$, what are the easy point $a$ and the step $h$?`,
      r`$a = 36$, $h = 0.6$`,
      [[r`$a = 6$, $h = 0.6$`, r`$a$ is the number under the root, not its root.`], [r`$a = 36.6$, $h = 0$`, r`$a$ must be a number with an easy root.`]],
      r`Pick the nearby perfect square, and find the gap.`,
      {
        title: "The line stays close to the curve near A",
        axes: { ticks: false },
        points: { A: [4, 2] },
        names: { A: "A" },
        items: [
          { kind: "curve", f: "sqrt(x)", x: [0, 9] },
          { kind: "line", through: ["A", [8, 3]] },
        ],
      }
    ),
    step(
      r`The rise of the line is $h$ times the slope: $f(a + h) \approx f(a) + h f'(a)$. For $\sqrt{x}$ the slope is $\frac{1}{2\sqrt{x}}$.`,
      r`What is $\sqrt{36.6}$, about?`,
      r`6.05`,
      [[r`6.1`, r`The slope has a 2 below: $\frac{1}{2\sqrt{36}}$.`], [r`6.3`, r`The slope is not $\frac{1}{2}$. It has $\sqrt{36}$ below too.`]],
      r`$f(36) = 6$, and the slope there is $\frac{1}{12}$.`
    ),
    step(
      r`If the number is below the easy point, $h$ is minus, and you come down.`,
      r`What is $\sqrt{24.9}$, about?`,
      r`4.99`,
      [[r`5.01`, r`24.9 is below 25, so the step is minus.`], [r`4.9`, r`Multiply the step by the slope $\frac{1}{10}$.`]],
      r`$a = 25$ and $h = -0.1$.`
    ),
    step(
      r`For $\log_{10}x$, the slope is $\frac{\log_{10}e}{x} = \frac{0.4343}{x}$. Start at $\log_{10}1000 = 3$.`,
      r`What is $\log_{10}1002$, about?`,
      r`3.0008686`,
      [[r`3.8686`, r`Divide the slope by 1000.`], [r`2.9991314`, r`1002 is above 1000, so you go up.`]],
      r`The step is $h = 2$. Find the slope at 1000 first.`
    )
  ),

  "cetdiff-tangent-slope-geometric-meaning": teaching(
    r`Slope of tangent $= f'(a)$. For the smallest slope, put $f''(x) = 0$ and compare slopes.`,
    step(
      r`The derivative at a point is the slope of the tangent there. For $y = x^3 - 3x$, $y' = 3x^2 - 3$, so at $x = 2$ the slope is 9.`,
      r`What is the slope of the tangent to $y = x^2 + x$ at $x = 3$?`,
      r`7`,
      [[r`12`, r`That is the height $y$. The slope needs the derivative.`], [r`6`, r`The derivative of $x$ gives one more.`]],
      r`Differentiate first, then put $x = 3$.`,
      {
        title: "The tangent touches the curve at one point",
        axes: { ticks: false },
        points: { P: [1, 1] },
        names: { P: "P" },
        items: [
          { kind: "curve", f: "x^2", x: [-1, 2.5] },
          { kind: "line", through: ["P", [2, 3]] },
        ],
      }
    ),
    step(
      r`To find where the slope is smallest, treat the slope $y'$ as a new function. Differentiate it again and put that to 0.`,
      r`For $y = x^3 - 6x^2$, at which $x$ is the slope smallest?`,
      r`2`,
      [[r`4`, r`That is where the slope is 0. You want the smallest slope.`], [r`0`, r`That also makes the slope 0. Differentiate a second time.`]],
      r`$y' = 3x^2 - 12x$. Now differentiate $y'$.`
    ),
    step(
      r`Sometimes the curve needs an identity first: $2\sin A\cos A = \sin 2A$.`,
      r`So what is $y = 2e^x\sin\left(\frac{\pi}{4} - \frac{x}{2}\right)\cos\left(\frac{\pi}{4} - \frac{x}{2}\right)$?`,
      r`$e^x\cos x$`,
      [[r`$e^x\sin x$`, r`Twice the angle is $\frac{\pi}{2} - x$. Change that sine to cos.`], [r`$e^x\sin\left(\frac{\pi}{4} - \frac{x}{2}\right)$`, r`The angle doubles in $\sin 2A$.`]],
      r`Take $A = \frac{\pi}{4} - \frac{x}{2}$ and find $2A$.`
    ),
    step(
      r`For $y = e^x\cos x$, $y' = e^x(\cos x - \sin x)$ and differentiating again, $y'' = -2e^x\sin x$. So $y'' = 0$ at $0$, $\pi$ and $2\pi$.`,
      r`For $0 \le x \le 2\pi$, where is the slope smallest?`,
      r`$\pi$`,
      [[r`0`, r`The slope there is 1. Another point goes lower.`], [r`$2\pi$`, r`The slope there is plus and very big.`]],
      r`Put each of the three into $y'$ and compare.`
    )
  ),

  "cetdiff-differentiability": teaching(
    r`Differentiable means it is continuous and the left slope equals the right slope.`,
    step(
      r`$|x|$ is the size of $x$ without its sign. A derivative needs one slope from both sides. At the tip of $|x|$ the slope is $-1$ on the left and $1$ on the right. So there is no derivative at that corner: $|x|$ is not differentiable there.`,
      r`Where does $|x - 3|$ have no derivative?`,
      r`At $x = 3$`,
      [[r`At $x = 0$`, r`The corner is where the inside is 0.`], [r`At $x = -3$`, r`Put the inside equal to 0 and check the sign.`]],
      r`Find where the inside of the modulus changes sign.`,
      {
        title: "A sharp corner at the tip",
        axes: { ticks: false },
        items: [{ kind: "curve", f: "abs(x)", x: [-3, 3] }],
      }
    ),
    step(
      r`A modulus does not always make a corner. $x|x|$ is $x^2$ on the right and $-x^2$ on the left, both flat at 0. So it is differentiable.`,
      r`Is $\frac{x}{1 + |x|}$ differentiable at 0?`,
      r`Yes, both slopes are 1`,
      [[r`No, any modulus gives a corner`, r`Check both sides: a modulus can be smoothed out.`], [r`No, the slopes are 1 and $-1$`, r`Here $x$ is on top and changes sign too.`]],
      r`Find $\frac{f(h)}{h}$ for a very small $h$ of each sign.`
    ),
    step(
      r`For a function in two pieces, check two things. If the values meet, it is continuous. If the slopes match too, it is differentiable. No meeting means no derivative.`,
      r`$f = x^2$ for $x \le 1$ and $3x - 2$ for $x > 1$. At $x = 1$ it is`,
      r`Continuous, not differentiable`,
      [[r`Continuous and differentiable`, r`Compare the two slopes at 1.`], [r`Not continuous`, r`Put $x = 1$ in both pieces and compare.`]],
      r`Values: $1$ and $3 - 2$. Slopes: $2x$ and 3.`
    ),
    step(
      r`If a piece is an integral $\int_0^x g(t)\,dt$, its slope is just $g(x)$. Here both pieces give 16 at 4, so the values meet.`,
      r`$f = 2x + 8$ for $x \le 4$, and $\int_0^x(|t - 2| + 3)\,dt$ for $x > 4$. What is the right slope at 4?`,
      r`5`,
      [[r`2`, r`That is the left piece. The right piece is the integral.`], [r`16`, r`That is the value of $f$, not its slope.`]],
      r`Put $x = 4$ in $|x - 2| + 3$.`
    )
  ),

  "cetdiff-trig-simplification-toolkit": teaching(
    r`Use half angle and double angle forms first, and keep the sign when a root is taken.`,
    step(
      r`$1 + \cos x = 2\cos^2\frac{x}{2}$ and $1 - \cos x = 2\sin^2\frac{x}{2}$. The angle halves.`,
      r`What is $\frac{1 - \cos x}{1 + \cos x}$?`,
      r`$\tan^2\frac{x}{2}$`,
      [[r`$\tan^2 x$`, r`The angle halves in these forms.`], [r`$\cot^2\frac{x}{2}$`, r`The minus one gives sin, and it is on top.`]],
      r`Write the top and the bottom with half angles.`
    ),
    step(
      r`$1 \pm \sin 2x = (\sin x \pm \cos x)^2$. The root of a square is its size without sign, so check which of sin or cos is bigger.`,
      r`For $\frac{\pi}{4} < x < \frac{\pi}{2}$, what is $\sqrt{1 - \sin 2x}$?`,
      r`$\sin x - \cos x$`,
      [[r`$\cos x - \sin x$`, r`In this range that is minus, and a root is never minus.`], [r`$\sin x + \cos x$`, r`That is for $1 + \sin 2x$.`]],
      r`In this range $\sin x$ is the bigger one.`
    ),
    step(
      r`$\sec x + \tan x = \tan\left(\frac{\pi}{4} + \frac{x}{2}\right)$. $\tan^{-1}$ means the angle whose tan it is. So for $-\frac{\pi}{2} < x < \frac{\pi}{2}$, $\tan^{-1}$ of it is just $\frac{\pi}{4} + \frac{x}{2}$.`,
      r`What is the derivative of $\tan^{-1}(\sec x + \tan x)$?`,
      r`$\frac{1}{2}$`,
      [[r`1`, r`The angle has only half of $x$.`], [r`$-\frac{1}{2}$`, r`The minus comes for $\sec x - \tan x$.`]],
      r`Differentiate $\frac{\pi}{4} + \frac{x}{2}$.`
    ),
    step(
      r`For $\cos x\cos 2x\cos 4x\cos 8x\cos 16x$, multiply and divide by $\sin x$. Using $2\sin\theta\cos\theta = \sin 2\theta$ again and again gives $\frac{\sin 32x}{32\sin x}$.`,
      r`If $f(x) = \frac{\sin 32x}{32\sin x}$, what is $f'\left(\frac{\pi}{4}\right)$?`,
      r`$\sqrt{2}$`,
      [[r`$\frac{1}{\sqrt{2}}$`, r`$\sin x$ is squared below, so check the division.`], [r`0`, r`$\sin 32x$ is 0, but its derivative $32\cos 32x$ is not.`]],
      r`In the quotient rule, the part with $\sin 8\pi$ is 0.`
    )
  ),
};
