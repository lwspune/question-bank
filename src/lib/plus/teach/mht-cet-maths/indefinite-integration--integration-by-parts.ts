import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Indefinite Integration: Integration by Parts. */
export const TEACH: TeachSet = {
  "liate-rule": teaching(
    r`$\int u\,dv = uv - \int v\,du$. Pick $u$ in the order Log, Inverse trig, Algebra, Trig, Exponential.`,
    step(
      r`For a product, call one part $u$ (we differentiate it) and the other $dv$ (we integrate it). Take as $u$ what comes first in: Log, Inverse trig, Algebra (like $x$), Trig, Exponential.`,
      r`In $\int x\log x\,dx$, which is $u$?`,
      r`$\log x$`,
      [[r`$x$`, r`$x$ is Algebra, which comes after Log in the list.`], [r`$x\log x$`, r`$u$ is just one of the two parts.`]],
      r`Find the two parts in the list and see which comes first.`
    ),
    step(
      r`Then $\int u\,dv = uv - \int v\,du$, where $du$ is the derivative of $u$ times $dx$, and $v$ is the integral of the $dv$ part. For $\int x e^x\,dx$: $u = x$, so $du = dx$, and $dv = e^x\,dx$, so $v = e^x$. So it is $xe^x - \int e^x\,dx = xe^x - e^x + c$.`,
      r`What is $\int x\cos x\,dx$?`,
      r`$x\sin x + \cos x + c$`,
      [[r`$x\sin x - \cos x + c$`, r`$\int \sin x\,dx$ is $-\cos x$, and it is taken away.`], [r`$\frac{x^2}{2}\sin x + c$`, r`You cannot integrate the two parts one by one in a product.`]],
      r`$u = x$ and $v = \sin x$. Then take away $\int \sin x\,dx$.`
    ),
    step(
      r`One function alone, like $\log x$, also works: take $dv = dx$, so $v = x$. Then $\int \log x\,dx = x\log x - \int x \cdot \frac{1}{x}\,dx = x\log x - x + c$.`,
      r`What is $\int \tan^{-1}x\,dx$?`,
      r`$x\tan^{-1}x - \frac{1}{2}\log(1 + x^2) + c$`,
      [[r`$x\tan^{-1}x + \frac{1}{2}\log(1 + x^2) + c$`, r`The second integral is taken away.`], [r`$x\tan^{-1}x - \log(1 + x^2) + c$`, r`The top $x$ is only half of the derivative of $1 + x^2$.`]],
      r`It is $x\tan^{-1}x - \int \frac{x}{1 + x^2}\,dx$.`
    ),
    step(
      r`Do not forget to integrate the second part, $\int v\,du$, fully. First multiply $v$ and $du$ and make it simple.`,
      r`What is $\int x\log x\,dx$?`,
      r`$\frac{x^2}{2}\log x - \frac{x^2}{4} + c$`,
      [[r`$\frac{x^2}{2}\log x - \frac{x^2}{2} + c$`, r`$\int \frac{x}{2}\,dx$ has one more 2 below.`], [r`$\frac{x^2}{2}\log x - x + c$`, r`$v\,du$ is $\frac{x^2}{2} \cdot \frac{1}{x}$, which still has an $x$.`]],
      r`$v = \frac{x^2}{2}$ and $du = \frac{dx}{x}$.`
    )
  ),

  "cyclic-by-parts": teaching(
    r`Do parts twice, see the same integral again, call it $I$ and solve for $I$.`,
    step(
      r`Take $I = \int e^x\sin x\,dx$. By parts with $u = \sin x$: $I = e^x\sin x - \int e^x\cos x\,dx$. Use parts once more on the new one.`,
      r`What is $\int e^x\cos x\,dx$ by parts, with $u = \cos x$?`,
      r`$e^x\cos x + \int e^x\sin x\,dx$`,
      [[r`$e^x\cos x - \int e^x\sin x\,dx$`, r`The derivative of $\cos x$ is minus, so two minuses meet.`], [r`$e^x\sin x - \int e^x\cos x\,dx$`, r`That keeps $\sin$ in the first part. Here $u = \cos x$.`]],
      r`$v = e^x$ and $du = -\sin x\,dx$.`
    ),
    step(
      r`Put that in: $I = e^x\sin x - (e^x\cos x + I)$. So $I = e^x\sin x - e^x\cos x - I$. The same $I$ came back. Do not do parts again. Move $I$ to the left.`,
      r`What is $I$?`,
      r`$\frac{e^x(\sin x - \cos x)}{2} + c$`,
      [[r`$e^x(\sin x - \cos x) + c$`, r`On the left you have $2I$. Halve it.`], [r`$\frac{e^x(\sin x + \cos x)}{2} + c$`, r`The $\cos x$ term keeps its minus.`]],
      r`$I + I = e^x(\sin x - \cos x)$.`
    ),
    step(
      r`The same work for any numbers gives $\int e^{ax}\sin bx\,dx = \frac{e^{ax}(a\sin bx - b\cos bx)}{a^2 + b^2}$.`,
      r`What is $\int e^{3x}\sin 4x\,dx$?`,
      r`$\frac{e^{3x}(3\sin 4x - 4\cos 4x)}{25} + c$`,
      [[r`$\frac{e^{3x}(4\sin 4x - 3\cos 4x)}{25} + c$`, r`$a$ goes with sin, and $b$ with cos.`], [r`$\frac{e^{3x}(3\sin 4x - 4\cos 4x)}{7} + c$`, r`Below is $a^2 + b^2$, with squares.`]],
      r`$a = 3$ and $b = 4$.`
    ),
    step(
      r`$\int \sin(\log x)\,dx$ is the same thing hidden. Put $x = e^t$, so $dx = e^t\,dt$, and it becomes $\int e^t\sin t\,dt$.`,
      r`So what is $\int \sin(\log x)\,dx$?`,
      r`$\frac{x}{2}\left[\sin(\log x) - \cos(\log x)\right] + c$`,
      [[r`$\frac{x}{2}\left[\sin(\log x) + \cos(\log x)\right] + c$`, r`The cos term has a minus.`], [r`$\frac{1}{2}\left[\sin(\log x) - \cos(\log x)\right] + c$`, r`$e^t$ does not vanish. Put it back in terms of $x$.`]],
      r`Use the result for $e^t\sin t$, then put back $t = \log x$.`
    )
  ),

  "ex-f-plus-fprime": teaching(
    r`$\int e^x\left[f(x) + f'(x)\right]dx = e^x f(x) + c$. Find the part whose derivative is the other part.`,
    step(
      r`Differentiate $e^x f(x)$ by the product rule. You get $e^x f(x) + e^x f'(x)$.`,
      r`So what is the derivative of $e^x\sin x$?`,
      r`$e^x(\sin x + \cos x)$`,
      [[r`$e^x\cos x$`, r`$e^x$ and $\sin x$ are a product. Both get differentiated.`], [r`$e^x(\sin x - \cos x)$`, r`The derivative of $\sin x$ is plus $\cos x$.`]],
      r`Keep $e^x$ outside and add $f$ and $f'$.`
    ),
    step(
      r`Going back: if the bracket is a function plus its derivative, the answer is just $e^x$ times that function. So $\int e^x\left(\log x + \frac{1}{x}\right)dx = e^x\log x + c$.`,
      r`What is $\int e^x(\tan x + \sec^2 x)\,dx$?`,
      r`$e^x\tan x + c$`,
      [[r`$e^x\sec^2 x + c$`, r`$\sec^2 x$ is the derivative part. Take the other one.`], [r`$e^x(\tan x + \sec^2 x) + c$`, r`Only $f$ is multiplied by $e^x$, not the whole bracket.`]],
      r`Which part has the other part as its derivative?`
    ),
    step(
      r`Watch the signs. $f'$ must be exactly the derivative of $f$, with its minus if it has one.`,
      r`What is $\int e^x\left(\frac{1}{x} - \frac{1}{x^2}\right)dx$?`,
      r`$\frac{e^x}{x} + c$`,
      [[r`$-\frac{e^x}{x^2} + c$`, r`That takes the derivative part as $f$.`], [r`$e^x\log x + c$`, r`$\log x$ is the integral of $\frac{1}{x}$. Find the $f$ inside.`]],
      r`What is the derivative of $\frac{1}{x}$?`
    ),
    step(
      r`Often an identity is needed first. Use $1 + \cos x = 2\cos^2\frac{x}{2}$ and $\sin x = 2\sin\frac{x}{2}\cos\frac{x}{2}$. They turn $\frac{1 + \sin x}{1 + \cos x}$ into $\frac{1}{2}\sec^2\frac{x}{2} + \tan\frac{x}{2}$.`,
      r`What is $\int e^x\,\frac{1 + \sin x}{1 + \cos x}\,dx$?`,
      r`$e^x\tan\frac{x}{2} + c$`,
      [[r`$\frac{e^x}{2}\sec^2\frac{x}{2} + c$`, r`That is the derivative part, not $f$.`], [r`$e^x\tan x + c$`, r`The angle is half here.`]],
      r`Find $f$ with $f'$ equal to the other term.`
    )
  ),

  "root-quadratic-standard-results": teaching(
    r`$\frac{x}{2} \times$ the root, then $\pm\frac{a^2}{2} \times$ ($\sin^{-1}\frac{x}{a}$ or the log). Minus only for $\sqrt{x^2 - a^2}$.`,
    step(
      r`In the picture, the area under the circle from 0 to $x$ is a triangle plus a slice. So $\int\sqrt{a^2 - x^2}\,dx = \frac{x}{2}\sqrt{a^2 - x^2} + \frac{a^2}{2}\sin^{-1}\frac{x}{a}$.`,
      r`What is $\int\sqrt{16 - x^2}\,dx$?`,
      r`$\frac{x}{2}\sqrt{16 - x^2} + 8\sin^{-1}\frac{x}{4} + c$`,
      [[r`$\frac{x}{2}\sqrt{16 - x^2} + 16\sin^{-1}\frac{x}{4} + c$`, r`The number is $a^2$ halved.`], [r`$\frac{x}{2}\sqrt{16 - x^2} + 8\sin^{-1}\frac{x}{16} + c$`, r`Inside, divide by $a$, not $a^2$.`]],
      r`$a^2 = 16$, so $a = 4$.`,
      {
        title: "Area = triangle + slice",
        points: { O: [0, 0], F: [2, 0], P: [2, 3.464], T: [0, 4], E: [4, 0] },
        names: { O: "", F: "x", P: "", T: "", E: "a" },
        items: [
          { kind: "polygon", points: ["O", "F", "P"] },
          { kind: "segment", from: "O", to: "E" },
          { kind: "segment", from: "O", to: "T" },
          { kind: "segment", from: "O", to: "P" },
          { kind: "segment", from: "F", to: "P" },
          { kind: "arc", center: "O", r: 4, from: 0, to: 90 },
          { kind: "label", at: [0.7, 2.6], text: "slice" },
        ],
      }
    ),
    step(
      r`With $\sqrt{x^2 + a^2}$, the second part is a log: $\frac{x}{2}\sqrt{x^2 + a^2} + \frac{a^2}{2}\log|x + \sqrt{x^2 + a^2}|$.`,
      r`What is $\int\sqrt{x^2 + 4}\,dx$?`,
      r`$\frac{x}{2}\sqrt{x^2 + 4} + 2\log|x + \sqrt{x^2 + 4}| + c$`,
      [[r`$\frac{x}{2}\sqrt{x^2 + 4} - 2\log|x + \sqrt{x^2 + 4}| + c$`, r`The minus belongs to $x^2 - a^2$.`], [r`$\frac{x}{2}\sqrt{x^2 + 4} + 4\log|x + \sqrt{x^2 + 4}| + c$`, r`Halve $a^2$.`]],
      r`$a^2 = 4$.`
    ),
    step(
      r`With $\sqrt{x^2 - a^2}$, the only change is a minus before the log.`,
      r`What is $\int\sqrt{x^2 - 9}\,dx$?`,
      r`$\frac{x}{2}\sqrt{x^2 - 9} - \frac{9}{2}\log|x + \sqrt{x^2 - 9}| + c$`,
      [[r`$\frac{x}{2}\sqrt{x^2 - 9} + \frac{9}{2}\log|x + \sqrt{x^2 - 9}| + c$`, r`Check the sign for $x^2 - a^2$.`], [r`$\frac{x}{2}\sqrt{x^2 - 9} - 9\log|x + \sqrt{x^2 - 9}| + c$`, r`The number is $a^2$ halved.`]],
      r`$a = 3$, and the sign is minus.`
    ),
    step(
      r`If there is an $x$ term, complete the square first. Here $x^2 + 2x + 5 = (x + 1)^2 + 4$, so $x + 1$ plays the part of $x$.`,
      r`What is $\int\sqrt{x^2 + 2x + 5}\,dx$? Write $R = \sqrt{x^2 + 2x + 5}$.`,
      r`$\frac{x + 1}{2}R + 2\log|x + 1 + R| + c$`,
      [[r`$\frac{x}{2}R + 2\log|x + R| + c$`, r`Use $x + 1$ everywhere, not $x$.`], [r`$\frac{x + 1}{2}R + 4\log|x + 1 + R| + c$`, r`Halve the 4.`]],
      r`Use the $x^2 + a^2$ result with $a = 2$.`
    )
  ),

  "tabular-by-parts": teaching(
    r`Polynomial times easy function: differentiate down, integrate across, and alternate $+, -, +, -$.`,
    step(
      r`If one part is a power of $x$, call it $u$ and the other part $v$. Differentiate $u$ until you get 0, and integrate $v$ again and again. Then $\int uv\,dx = uv_1 - u'v_2 + u''v_3 - \dots$, where $v_1, v_2, v_3$ are those integrals of $v$.`,
      r`$\int x^2 e^x\,dx = e^x f(x) + c$. What is $f(x)$?`,
      r`$x^2 - 2x + 2$`,
      [[r`$x^2 + 2x + 2$`, r`The signs take turns, plus and minus.`], [r`$x^2 - 2x$`, r`The derivatives go on to 2 before they reach 0.`]],
      r`The derivatives are $x^2$, $2x$, $2$. Each integral of $e^x$ is $e^x$.`
    ),
    step(
      r`For cos or sin, integrate step by step, and keep each sign. $\int \cos x = \sin x$, and integrating again gives $-\cos x$.`,
      r`What is the third integral, $v_3$, of $\cos x$?`,
      r`$-\sin x$`,
      [[r`$\sin x$`, r`Integrate $-\cos x$: the minus stays.`], [r`$\cos x$`, r`That is the fourth one.`]],
      r`Integrate $-\cos x$ once.`
    ),
    step(
      r`Now put them together for $\int x^3\cos x\,dx$: $u = x^3$, $u' = 3x^2$, $u'' = 6x$, $u''' = 6$. The signs are $+, -, +, -$.`,
      r`What is $\int x^3\cos x\,dx$?`,
      r`$x^3\sin x + 3x^2\cos x - 6x\sin x - 6\cos x + c$`,
      [[r`$x^3\sin x + 3x^2\cos x - 6x\sin x + 6\cos x + c$`, r`Check the last sign. It is $-u'''v_4$, and $v_4 = \cos x$.`], [r`$x^3\sin x - 3x^2\cos x - 6x\sin x + 6\cos x + c$`, r`$-u'v_2$ has $v_2 = -\cos x$, so it turns plus.`]],
      r`Use $v_1 = \sin x$, $v_2 = -\cos x$, $v_3 = -\sin x$, $v_4 = \cos x$.`
    ),
    step(
      r`Sometimes you need the smallest value of this $f(x)$. Complete the square: a square is never below 0.`,
      r`What is the smallest value of $f(x) = x^2 - 2x + 2$?`,
      r`1`,
      [[r`2`, r`That is $f(0)$. The curve goes lower.`], [r`0`, r`The square is never below 0, but something is left beside it.`]],
      r`Write it as $(x - 1)^2$ plus a number.`
    )
  ),
};
