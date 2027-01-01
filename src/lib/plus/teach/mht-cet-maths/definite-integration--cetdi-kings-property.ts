import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Definite Integration: King's Property. */
export const TEACH: TeachSet = {
  "cetdi-kings-property-statement": teaching(
    r`Add the limits, put that sum minus $x$ for $x$, add the two forms of $I$, then halve.`,
    step(
      r`Read a graph from right to left. The area under it does not change. In maths: put $a + b - x$ in place of $x$, keep the limits, and the integral stays the same.`,
      r`For $\int_{1}^{4} f(x)\,dx$, what goes in place of $x$?`,
      r`$5 - x$`,
      [[r`$3 - x$`, r`You took the width of the limits. Add them instead.`], [r`$4 - x$`, r`Only the top limit was used. Both limits count.`]],
      r`At $x = 1$ the new thing must give 4, and at $x = 4$ it must give 1.`,
      { title: "One curve and its mirror on 0 to 2", axes: true, points: {}, names: {}, items: [{ kind: "curve", f: "x^2", x: [0, 2], label: "x²" }, { kind: "curve", f: "(2-x)^2", x: [0, 2], tone: "amber", label: "(2 − x)²" }] }
    ),
    step(
      r`On 0 to $\frac{\pi}{2}$ the new thing is $\frac{\pi}{2} - x$. It changes sin into cos and tan into cot. On 0 to $\pi$, sin stays the same and cos changes sign.`,
      r`On 0 to $\pi$, what does $\sin x + \cos x$ become?`,
      r`$\sin x - \cos x$`,
      [[r`$\sin x + \cos x$`, r`One of the two does change under $\pi - x$.`], [r`$-\sin x - \cos x$`, r`You turned both signs. Only one of them turns.`]],
      r`Do the two terms one at a time. Try $x = 0$ in $\cos(\pi - x)$.`
    ),
    step(
      r`Now call the first form $I$ and the new form also $I$. Add them to get $2I$. The sum is often very simple. Halve at the end.`,
      r`After adding, $2I = \int_0^{4} 6\,dx$. What is $I$?`,
      r`12`,
      [[r`24`, r`24 is $2I$. Halve it.`], [r`3`, r`You halved the 6 but did not integrate from 0 to 4.`]],
      r`Integrate 6 from 0 to 4 first. Then halve.`
    ),
    step(
      r`One known case: on 0 to $\frac{\pi}{4}$, $1 + \tan\left(\frac{\pi}{4} - x\right) = \dfrac{2}{1 + \tan x}$. So with $\log(1 + \tan x)$, adding the two forms leaves only $\log 2$. Also remember $\int_0^{\pi}\log(\sin x)\,dx = -\pi\log 2$.`,
      r`What is $\int_0^{\pi/4}\log(1 + \tan x)\,dx$?`,
      r`$\dfrac{\pi}{8}\log 2$`,
      [[r`$\dfrac{\pi}{4}\log 2$`, r`That is $2I$. Halve it.`], [r`$\dfrac12\log 2$`, r`The integral of $\log 2$ also takes the width of the limits.`]],
      r`$2I = \int_0^{\pi/4}\log 2\,dx$. Work that out, then halve.`
    )
  ),

  "cetdi-f-over-f-plus-g-family": teaching(
    r`Top over top plus its mirror: the answer is half the width, $\dfrac{b - a}{2}$.`,
    step(
      r`Look at $\dfrac{\sqrt{x}}{\sqrt{x} + \sqrt{5 - x}}$ on 1 to 4. The limits add to 5. The mirror has $\sqrt{5 - x}$ on top, with the same bottom.`,
      r`What do the fraction and its mirror add to?`,
      r`1`,
      [[r`2`, r`The bottoms are the same, so add the tops only, over one bottom.`], [r`$\sqrt{5}$`, r`The roots stay apart. Add the two fractions over their one bottom.`]],
      r`Top: $\sqrt{x} + \sqrt{5 - x}$. Bottom: the same.`
    ),
    step(
      r`So $2I$ is the integral of 1, which is the width $b - a$. Then $I$ is half of it. No other integration is needed.`,
      r`$\int_2^{6}\dfrac{\sqrt{x}}{\sqrt{x} + \sqrt{8 - x}}\,dx = \,?$`,
      r`2`,
      [[r`4`, r`4 is $2I$. Halve it.`], [r`3`, r`Take top limit minus bottom limit before you halve.`]],
      r`The width is $6 - 2$.`
    ),
    step(
      r`It often hides in trig. $\dfrac{1}{1 + \tan x}$ is $\dfrac{\cos x}{\cos x + \sin x}$. With limits that add to $\frac{\pi}{2}$, sin and cos swap. Any power or root of them works too.`,
      r`$\int_{\pi/6}^{\pi/3}\dfrac{1}{1 + \sqrt{\tan x}}\,dx = \,?$`,
      r`$\dfrac{\pi}{12}$`,
      [[r`$\dfrac{\pi}{6}$`, r`That is the full width. Take half.`], [r`$\dfrac{\pi}{4}$`, r`$\frac{\pi}{4}$ is for 0 to $\frac{\pi}{2}$. Use these limits.`]],
      r`Write $\tan x$ as $\frac{\sin x}{\cos x}$. You get a top over itself plus its mirror.`
    ),
    step(
      r`With numbers on top, $\dfrac{a\sin x + b\cos x}{\sin x + \cos x}$ plus its mirror gives $a + b$. This is on 0 to $\frac{\pi}{2}$.`,
      r`$\int_0^{\pi/2}\dfrac{5\sin x + 3\cos x}{\sin x + \cos x}\,dx = \,?$`,
      r`$2\pi$`,
      [[r`$4\pi$`, r`That is $2I$. Halve it.`], [r`$\dfrac{\pi}{4}$`, r`That is only when the top is one of the two terms. Use the 5 and the 3.`]],
      r`$2I = \int_0^{\pi/2} 8\,dx$.`
    )
  ),

  "cetdi-x-times-f-of-sin-x": teaching(
    r`If the rest does not change under $\pi - x$, the $x$ comes out as $\dfrac{\pi}{2}$.`,
    step(
      r`Take $I = \int_0^{\pi} x\sin x\,dx$. Put $\pi - x$ for $x$. sin stays the same, so $I = \int_0^{\pi}(\pi - x)\sin x\,dx$.`,
      r`Add the two forms. What is $2I$?`,
      r`$\pi\int_0^{\pi}\sin x\,dx$`,
      [[r`$2\int_0^{\pi} x\sin x\,dx$`, r`The second form has $\pi - x$, not $x$. Add $x$ and $\pi - x$.`], [r`$\int_0^{\pi}\sin x\,dx$`, r`$x + (\pi - x)$ leaves $\pi$, which must stay.`]],
      r`Inside you get $(x + \pi - x)\sin x$.`
    ),
    step(
      r`Halve it: $\int_0^{\pi} x f(\sin x)\,dx = \dfrac{\pi}{2}\int_0^{\pi} f(\sin x)\,dx$. The $x$ is gone. Now only the sin part has to be integrated.`,
      r`What is $\int_0^{\pi} x\sin^2 x\,dx$, if $\int_0^{\pi}\sin^2 x\,dx = \dfrac{\pi}{2}$?`,
      r`$\dfrac{\pi^2}{4}$`,
      [[r`$\dfrac{\pi^2}{2}$`, r`The $x$ comes out as half of $\pi$, not all of $\pi$.`], [r`$\dfrac{\pi}{4}$`, r`You halved only. Multiply by $\frac{\pi}{2}$.`]],
      r`Multiply $\frac{\pi}{2}$ by the integral given.`
    ),
    step(
      r`The limits need not be 0 and $\pi$. They only have to add to $\pi$. Then the number in front is half of that sum. To integrate $\dfrac{1}{1 + \sin x}$, multiply top and bottom by $1 - \sin x$. You get $\sec^2 x - \sec x\tan x$.`,
      r`$\int_{\pi/3}^{2\pi/3}\dfrac{dx}{1 + \sin x} = k$. What is $\int_{\pi/3}^{2\pi/3}\dfrac{x\,dx}{1 + \sin x}$?`,
      r`$\dfrac{\pi}{2}k$`,
      [[r`$\dfrac{\pi}{6}k$`, r`That uses half the width. Use half the sum of the limits.`], [r`$\pi k$`, r`That is $2I$. Halve it.`]],
      r`Add the limits, then halve.`
    ),
    step(
      r`For the part left, turn everything into sin and cos. $\dfrac{x\tan x}{\sec x + \cos x}$ becomes $\dfrac{x\sin x}{1 + \cos^2 x}$. Also $\int_0^{\pi}\dfrac{\sin x}{1 + \cos^2 x}\,dx = \dfrac{\pi}{2}$.`,
      r`What is $\int_0^{\pi}\dfrac{x\tan x}{\sec x + \cos x}\,dx$?`,
      r`$\dfrac{\pi^2}{4}$`,
      [[r`$\dfrac{\pi^2}{2}$`, r`The $x$ becomes $\frac{\pi}{2}$, not $\pi$.`], [r`$\dfrac{\pi}{2}$`, r`That is the part without $x$. Now bring in what the $x$ gives.`]],
      r`Take the $x$ out as half of $\pi$. Then use the value given.`
    )
  ),

  "cetdi-functional-symmetry-f-x-equals-f-1-minus-x": teaching(
    r`A given rule like $f(x) = f(a + b - x)$ makes the mirror free: then $x$ comes out as $\dfrac{a + b}{2}$.`,
    step(
      r`$f(x) = f(4 - x)$ says $f$ is the same on both sides of 2. So in $\int_0^4 x f(x)\,dx$, the mirror changes only the $x$, into $4 - x$.`,
      r`$\int_0^4 f(x)\,dx = 6$. What is $\int_0^4 x f(x)\,dx$?`,
      r`12`,
      [[r`24`, r`24 is $2I$. Halve it.`], [r`6`, r`The $x$ is still there. It comes out as a number.`]],
      r`$2I = \int_0^4 (x + 4 - x) f(x)\,dx$.`
    ),
    step(
      r`Check which sum you need. For limits $-1$ and 2, the sum is 1. If $f(x) = f(1 - x)$, then $R_1 = \int_{-1}^{2} x f(x)\,dx$ equals $\int_{-1}^{2}(1 - x) f(x)\,dx$.`,
      r`$R_2 = \int_{-1}^{2} f(x)\,dx$. Which is true?`,
      r`$R_2 = 2R_1$`,
      [[r`$R_2 = \frac12 R_1$`, r`This is the wrong way round. Add the two forms of $R_1$ again.`], [r`$R_2 = 3R_1$`, r`3 is the width of the limits. Use the sum of the limits.`]],
      r`Add: the $x$ and $-x$ cancel.`
    ),
    step(
      r`The given rule may be about a whole bracket. $x(1 - x)$ stays the same when $x$ becomes $1 - x$. So any $f(x(1 - x))$ stays the same too, and the sum of the limits here is 1.`,
      r`$I_2 = \int_{1/4}^{3/4} f(x(1 - x))\,dx$ and $I_1$ has an extra $x$ in front. What is $\dfrac{I_1}{I_2}$?`,
      r`$\dfrac12$`,
      [[r`2`, r`You turned the ratio over. Check which integral is on top.`], [r`1`, r`The $x$ does change things. Find the number it comes out as.`]],
      r`In $I_1$ the $x$ comes out as a number. Find it from the limits.`
    ),
    step(
      r`Another rule: $g(x) + g(a - x) = 4$, with $f(x) = f(a - x)$. The mirror turns $g$ into $4 - g$.`,
      r`$\int_0^a f(x)\,dx = 5$. What is $\int_0^a f(x) g(x)\,dx$?`,
      r`10`,
      [[r`20`, r`20 is $2I$. Halve it.`], [r`5`, r`$g$ is not 1. Add the two forms and see what number is left.`]],
      r`$2I = \int_0^a f\,(g + 4 - g)\,dx$.`
    )
  ),

  "cetdi-one-over-one-plus-a-to-the-x": teaching(
    r`$f$ even: $\int_{-a}^{a}\dfrac{f(x)}{1 + e^x}\,dx = \int_0^a f(x)\,dx$. The bottom with $e^x$ just drops out.`,
    step(
      r`$\dfrac{1}{1 + e^x}$ and its mirror $\dfrac{1}{1 + e^{-x}}$ share a secret. The second is the same as $\dfrac{e^x}{1 + e^x}$.`,
      r`What is $\dfrac{1}{1 + 2^x} + \dfrac{1}{1 + 2^{-x}}$?`,
      r`1`,
      [[r`$\dfrac{1}{2}$`, r`Write both pieces over one bottom, then add the tops.`], [r`2`, r`Each piece is less than 1, and one shrinks as the other grows. Write both over one bottom.`]],
      r`The second one is $\dfrac{2^x}{2^x + 1}$.`
    ),
    step(
      r`Let $I = \int_{-a}^{a}\dfrac{f(x)}{1 + e^x}\,dx$, with $f$ even. Add $I$ and its mirror: $2I$ is the integral of $f$ alone. $f$ is even, so $I$ is just $\int_0^a f(x)\,dx$.`,
      r`$\int_{-1}^{1}\dfrac{x^2}{1 + e^x}\,dx = \,?$`,
      r`$\dfrac13$`,
      [[r`$\dfrac23$`, r`That is $2I$. Halve it.`], [r`0`, r`The whole thing is not odd, because $1 + e^x$ is not even.`]],
      r`Find $\int_0^1 x^2\,dx$.`
    ),
    step(
      r`With $\dfrac{1}{1 + x^2}$ next to it, the same happens, since it is even. Remember $\int_0^1\dfrac{dx}{1 + x^2} = \tan^{-1}1$.`,
      r`$\int_{-1}^{1}\dfrac{dx}{(1 + e^x)(1 + x^2)} = \,?$`,
      r`$\dfrac{\pi}{4}$`,
      [[r`$\dfrac{\pi}{2}$`, r`That is $2I$. Halve it.`], [r`0`, r`The function is plus everywhere, so it cannot be 0.`]],
      r`Drop the $e^x$ part and go from 0 to 1.`
    ),
    step(
      r`The same trick works on 0 to $\pi$ with $2^{\cos x}$. The mirror $\pi - x$ turns $\cos x$ into $-\cos x$, so the two pieces again add to 1.`,
      r`$\int_0^{\pi}\dfrac{dx}{1 + 2^{\cos x}} = \,?$`,
      r`$\dfrac{\pi}{2}$`,
      [[r`$\pi$`, r`That is $2I$. Halve it.`], [r`$\dfrac{\pi}{4}$`, r`You halved once too often. Look at $2I$ again.`]],
      r`$2I = \int_0^{\pi} 1\,dx$.`
    )
  ),

  "cetdi-inverse-trig-identity-before-reflecting": teaching(
    r`$\cot^{-1}(1 - x + x^2) = \tan^{-1}x + \tan^{-1}(1 - x)$, and both parts have the same integral on 0 to 1.`,
    step(
      r`Use $\tan^{-1}A + \tan^{-1}B = \tan^{-1}\dfrac{A + B}{1 - AB}$, here with $A = x$ and $B = 1 - x$, for $x$ from 0 to 1.`,
      r`What is $\tan^{-1}x + \tan^{-1}(1 - x)$?`,
      r`$\tan^{-1}\dfrac{1}{1 - x + x^2}$`,
      [[r`$\tan^{-1}(1 - x + x^2)$`, r`The top is $A + B$ and the bottom is $1 - AB$. You turned it over.`], [r`$\tan^{-1}1$`, r`You added $A$ and $B$ but did not divide by $1 - AB$.`]],
      r`$A + B = 1$ and $1 - AB = 1 - x(1 - x)$.`
    ),
    step(
      r`$\tan^{-1}\frac1u$ is $\cot^{-1}u$ for a plus $u$. So $\cot^{-1}(1 - x + x^2)$ splits into those two. On 0 to 1, the mirror turns $1 - x$ into $x$.`,
      r`What is $\int_0^1\cot^{-1}(1 - x + x^2)\,dx$?`,
      r`$2\int_0^1\tan^{-1}x\,dx$`,
      [[r`$\int_0^1\tan^{-1}x\,dx$`, r`There are two parts, and each gives this much.`], [r`0`, r`The two parts have equal integrals and they are added, not taken away.`]],
      r`The integral of $\tan^{-1}(1 - x)$ equals that of $\tan^{-1}x$.`
    ),
    step(
      r`By parts, $\int_0^1\tan^{-1}x\,dx = \dfrac{\pi}{4} - \dfrac12\log 2$. The cot form may also be written as $\tan^{-1}$ of 1 over the bracket. It is the same function.`,
      r`What is $\int_0^1\tan^{-1}\dfrac{1}{1 - x + x^2}\,dx$?`,
      r`$\dfrac{\pi}{2} - \log 2$`,
      [[r`$\dfrac{\pi}{4} - \dfrac12\log 2$`, r`That is one part. There are two.`], [r`$\log 2$`, r`That goes with $\tan^{-1}$ of the bracket itself. Here it is 1 over the bracket.`]],
      r`Multiply both terms by 2.`
    ),
    step(
      r`If the question has $\tan^{-1}(1 - x + x^2)$, turn it round first: $\tan^{-1}u = \dfrac{\pi}{2} - \cot^{-1}u$.`,
      r`What is $\int_0^1\tan^{-1}(1 - x + x^2)\,dx$?`,
      r`$\log 2$`,
      [[r`$\dfrac{\pi}{2} - \log 2$`, r`That is the cot integral. Take it away from $\frac{\pi}{2}$.`], [r`$\pi - \log 2$`, r`You added the cot integral. Subtract it.`]],
      r`$\dfrac{\pi}{2}$ minus the cot integral.`
    )
  ),
};
