import { step, teaching } from "../core";
import { angle, draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Definite Integration: Standard Forms, Substitution and By Parts. */
export const TEACH: TeachSet = {
  "cetdi-fundamental-theorem": teaching(
    r`Value at the top limit minus value at the bottom limit. No $+c$.`,
    step(
      r`A definite integral is one number, like the area under a graph between two points. Find the antiderivative $F$. Then take $F$ at the top minus $F$ at the bottom.`,
      r`What is $\int_1^3 2x\,dx$?`,
      r`8`,
      [[r`10`, r`You added the two values. Take the bottom one away.`], [r`4`, r`Integrate first. Then put in the limits.`]],
      r`$F(x) = x^2$. Find $F(3)$ and $F(1)$.`,
      { title: "The area under y = 2x from 1 to 3", axes: true, x: [0, 4], y: [0, 8], points: { A: [1, 0], B: [3, 0], C: [3, 6], D: [1, 2] }, names: { A: "", B: "", C: "", D: "" }, items: [{ kind: "polygon", points: ["A", "B", "C", "D"] }, { kind: "curve", f: "2*x", x: [0, 4], label: "y = 2x" }] }
    ),
    step(
      r`Watch a minus at the bottom. Taking away a minus number adds it. For $\int_{-2}^{1} 3x^2\,dx$ this is $1 - (-8) = 9$.`,
      r`What is $\int_{-1}^{1} x^2\,dx$?`,
      r`$\frac{2}{3}$`,
      [[r`0`, r`$F(-1)$ is $-\frac{1}{3}$. Taking it away adds.`], [r`$\frac{1}{3}$`, r`That is only $F(1)$. The bottom limit counts too.`]],
      r`$F(x) = \frac{x^3}{3}$.`
    ),
    step(
      r`Swapping the limits changes the sign. And you may cut an integral at any point: from 0 to 5 is 0 to 2, plus 2 to 5.`,
      r`$\int_0^5 f(x)\,dx = 8$ and $\int_0^2 f(x)\,dx = 3$. What is $\int_5^2 f(x)\,dx$?`,
      r`$-5$`,
      [[r`5`, r`The limits go from 5 back to 2, so the sign flips.`], [r`$-11$`, r`Take the 0 to 2 part away from the whole.`]],
      r`First find $\int_2^5 f$, then turn it round.`
    ),
    step(
      r`If $x$ is a limit, differentiate both sides. Differentiating $\int_0^x f(t)\,dt$ gives $f(x)$. With $x$ at the bottom, $\int_x^0 t f(t)\,dt$ gives $-x f(x)$.`,
      r`$\int_0^x f(t)\,dt = 3x + \int_x^0 t f(t)\,dt$. What is $f(1)$?`,
      r`$\frac{3}{2}$`,
      [[r`3`, r`The second integral also has a derivative.`], [r`$-\frac{3}{2}$`, r`Check the sign when you move $x f(x)$ to the left side.`]],
      r`Differentiate: $f(x) = 3 - x f(x)$.`
    )
  ),

  "cetdi-standard-forms-with-limits": teaching(
    r`Split into pieces you know: a log piece, a $\tan^{-1}$ piece, or simple fractions.`,
    step(
      r`If the top is the derivative of the bottom, the answer is the log of the bottom. So $\frac{3x}{x^2 + 4}$ needs $\frac{3}{2}$ in front of the log, as the derivative of the bottom is $2x$.`,
      r`What is $\int_0^2 \frac{x}{x^2 + 4}\,dx$?`,
      r`$\frac{1}{2}\log 2$`,
      [[r`$\log 2$`, r`The derivative of $x^2 + 4$ is $2x$, so halve it.`], [r`$\frac{1}{2}\log 8$`, r`Take away the log at $x = 0$ too.`]],
      r`$\frac{1}{2}(\log 8 - \log 4)$.`
    ),
    step(
      r`Also learn $\int \frac{dx}{x^2 + a^2} = \frac{1}{a}\tan^{-1}\frac{x}{a}$.`,
      r`What is $\int_0^2 \frac{dx}{x^2 + 4}$?`,
      r`$\frac{\pi}{8}$`,
      [[r`$\frac{\pi}{4}$`, r`Do not drop the $\frac{1}{a}$ in front.`], [r`$\frac{\pi}{16}$`, r`The number in front is $\frac{1}{a}$, and $a$ is 2, not 4.`]],
      r`$a = 2$, and $\tan^{-1} 1 = \frac{\pi}{4}$.`
    ),
    step(
      r`A top like $px + q$ splits into two integrals: the $x$ part gives a log and the number part gives $\tan^{-1}$.`,
      r`What is $\int_0^1 \frac{4x + 1}{x^2 + 1}\,dx$?`,
      r`$2\log 2 + \frac{\pi}{4}$`,
      [[r`$4\log 2 + \frac{\pi}{4}$`, r`$4x$ is only 2 times $2x$.`], [r`$2\log 2 + 1$`, r`$\tan^{-1} 1$ is an angle in radians, not 1.`]],
      r`Write $4x = 2 \times 2x$.`
    ),
    step(
      r`A product at the bottom can be cut into two fractions: $\frac{1}{(x + 1)(x + 2)} = \frac{1}{x + 1} - \frac{1}{x + 2}$.`,
      r`What is $\int_0^1 \frac{dx}{(x + 1)(x + 2)}$?`,
      r`$\log\frac{4}{3}$`,
      [[r`$\log\frac{2}{3}$`, r`The second log also has a bottom value, $\log 2$.`], [r`$\log 3$`, r`The second fraction is taken away, not added.`]],
      r`$(\log 2 - \log 1) - (\log 3 - \log 2)$.`
    )
  ),

  "cetdi-substitution-change-the-limits": teaching(
    r`When you change the variable, change the limits too. Then never go back to x.`,
    step(
      r`Putting a new letter $t$ for part of the integral makes it easier. The limits are values of $x$, so turn them into values of $t$.`,
      r`With $t = 2 + \sqrt{x}$, what do the limits 0 to 9 become?`,
      r`2 to 5`,
      [[r`0 to 9`, r`Those are the $x$ values. Put each one into $t$.`], [r`0 to 3`, r`You took only $\sqrt{x}$. The 2 is part of $t$.`]],
      r`Find $t$ at $x = 0$ and at $x = 9$.`
    ),
    step(
      r`Also change $dx$. Here $t = 1 + \log x$ gives $dt = \frac{dx}{x}$. So $\frac{dx}{x(1 + \log x)^2}$ becomes $\frac{dt}{t^2}$.`,
      r`What is $\int_1^e \frac{dx}{x(1 + \log x)^2}$?`,
      r`$\frac{1}{2}$`,
      [[r`$-\frac{1}{2}$`, r`The antiderivative of $\frac{1}{t^2}$ is $-\frac{1}{t}$. Do top minus bottom.`], [r`$\frac{1}{4}$`, r`That is $\frac{1}{t^2}$ at the top. Integrate first.`]],
      r`Find $t$ at $x = 1$ and at $x = e$, then integrate $t^{-2}$.`
    ),
    step(
      r`For $\sqrt{1 - x^2}$ put $x = \sin\theta$. The root becomes $\cos\theta$, $dx$ becomes $\cos\theta\,d\theta$, and the limits become angles.`,
      r`With $x = \sin\theta$, what do the limits 0 to $\frac{1}{2}$ become?`,
      r`0 to $\frac{\pi}{6}$`,
      [[r`0 to $\frac{\pi}{3}$`, r`$\sin\frac{\pi}{3}$ is $\frac{\sqrt{3}}{2}$.`], [r`0 to $\frac{1}{2}$`, r`Those are still $x$ values. Find the angle.`]],
      r`Which angle has sine $\frac{1}{2}$?`,
      draw("x = sin θ in a right triangle", { O: [0, 0], A: [4, 0], B: [4, 3] }, [side("O", "A", "√(1 − x²)", false), side("A", "B", "x", false), side("O", "B", "1", false), angle("A", "O", "B"), angle("O", "A", "B", "θ")])
    ),
    step(
      r`For $\sqrt{\frac{a - x}{a + x}}$, multiply inside the root by $a - x$, top and bottom. You get $\frac{a - x}{\sqrt{a^2 - x^2}}$. Split it at the minus. The two parts integrate to $a\sin^{-1}\frac{x}{a} + \sqrt{a^2 - x^2}$.`,
      r`What is $\int_0^2 \sqrt{\frac{2 - x}{2 + x}}\,dx$?`,
      r`$\pi - 2$`,
      [[r`$\pi + 2$`, r`The root is 0 at the top limit and 2 at the bottom. Check that sign.`], [r`$\pi$`, r`That is only the $\sin^{-1}$ part. The root part counts too.`]],
      r`Put $a = 2$ and find $2\sin^{-1}\frac{x}{2} + \sqrt{4 - x^2}$ at 2 and at 0.`
    )
  ),

  "cetdi-by-parts-inverse-trig-and-ex-f-plus-f-prime": teaching(
    r`By parts: $[uv]$ minus $\int v\,du$. And $e^x(f + f')$ integrates to $e^x f$.`,
    step(
      r`By parts with limits: $\int u\,dv = [uv] - \int v\,du$. Put the limits into $[uv]$ straight away.`,
      r`What is $\int_0^1 x e^x\,dx$?`,
      r`1`,
      [[r`$e$`, r`That is only $[x e^x]$. Take away the other integral.`], [r`$e - 1$`, r`That is $\int_0^1 e^x\,dx$. Take it from $[x e^x]$.`]],
      r`Take $u = x$ and $dv = e^x dx$.`
    ),
    step(
      r`For $\tan^{-1}x$ alone, take $u = \tan^{-1}x$ and $dv = dx$. Then $[x\tan^{-1}x]_0^1 = \frac{\pi}{4}$, and you subtract $\int_0^1 v\,du$.`,
      r`What is $\int_0^1 \frac{x}{1 + x^2}\,dx$?`,
      r`$\frac{1}{2}\log 2$`,
      [[r`$\log 2$`, r`The derivative of the bottom is $2x$, so halve.`], [r`$\frac{\pi}{4}$`, r`That has $x$ on top, so it gives a log.`]],
      r`Use the log of $1 + x^2$.`
    ),
    step(
      r`If $e^x$ multiplies $f + f'$, the answer is $e^x f$. It can hide as a fraction, so split it first.`,
      r`What is $\int_1^e \frac{e^x}{x}(1 + x\log x)\,dx$?`,
      r`$e^e$`,
      [[r`$e^e - e$`, r`$\log 1$ is 0, so the bottom gives nothing.`], [r`$e$`, r`At the top, $e^x$ means $e$ to the power $e$.`]],
      r`It is $e^x(\log x + \frac{1}{x})$.`
    ),
    step(
      r`Some questions link two integrals. With $I_n = \int_1^e (\log x)^n dx$, by parts gives $I_n = e - n I_{n-1}$.`,
      r`$I_m + m I_8 = e$. What is $m$?`,
      r`9`,
      [[r`8`, r`You used the same number as $I_8$. The two indexes in the rule differ.`], [r`7`, r`The index goes up by one from $I_{n-1}$ to $I_n$, not down.`]],
      r`Compare with $I_n + n I_{n-1} = e$.`
    )
  ),

  "cetdi-reduction-tan-n-plus-tan-n-minus-2": teaching(
    r`On $0$ to $\frac{\pi}{4}$: $I_n + I_{n-2} = \frac{1}{n - 1}$.`,
    step(
      r`One tan power alone is hard. But two powers, 2 apart, share a factor: $\tan^8 x + \tan^6 x = \tan^6 x(\tan^2 x + 1)$, and $\tan^2 x + 1 = \sec^2 x$.`,
      r`What is $\tan^5 x + \tan^3 x$?`,
      r`$\tan^3 x \sec^2 x$`,
      [[r`$\tan^8 x$`, r`Powers add when you multiply, not when you add terms.`], [r`$\tan^5 x \sec^2 x$`, r`Take out the smaller power.`]],
      r`Take out $\tan^3 x$.`
    ),
    step(
      r`Now put $t = \tan x$. Then $dt = \sec^2 x\,dx$, and the limits 0 to $\frac{\pi}{4}$ become 0 to 1.`,
      r`What is $\int_0^{\pi/4} \tan^4 x \sec^2 x\,dx$?`,
      r`$\frac{1}{5}$`,
      [[r`$\frac{1}{4}$`, r`Raise the power by one before dividing.`], [r`$\frac{1}{3}$`, r`The power goes up when you integrate, not down.`]],
      r`It is $\int_0^1 t^4\,dt$.`
    ),
    step(
      r`So with $I_n = \int_0^{\pi/4} \tan^n x\,dx$, $I_n + I_{n-2} = \frac{1}{n - 1}$, where $n$ is the bigger index.`,
      r`What is $I_9 + I_7$?`,
      r`$\frac{1}{8}$`,
      [[r`$\frac{1}{10}$`, r`Take 1 from the bigger index, do not add it.`], [r`$\frac{1}{9}$`, r`You used 9 itself. The rule has $n - 1$ at the bottom.`]],
      r`The bigger index is 9.`
    ),
    step(
      r`For one $I_n$ alone, step down. $I_0 = \int_0^{\pi/4} 1\,dx = \frac{\pi}{4}$.`,
      r`What is $I_2$?`,
      r`$1 - \frac{\pi}{4}$`,
      [[r`$1 + \frac{\pi}{4}$`, r`$I_0$ sits beside $I_2$ in the rule. Check the sign when you move it.`], [r`$\frac{1}{3}$`, r`The rule links $I_2$ with $I_0$, so find $I_0$ and take it away.`]],
      r`$I_2 + I_0 = \frac{1}{2 - 1}$.`
    )
  ),
};
