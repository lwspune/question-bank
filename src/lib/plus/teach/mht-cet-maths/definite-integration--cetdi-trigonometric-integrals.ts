import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Definite Integration: Trigonometric Definite Integrals. */
export const TEACH: TeachSet = {
  "cetdi-tan-x-equals-t-with-sec-squared": teaching(
    r`Divide top and bottom by a power of cos. Put $t = \tan x$, so $dt = \sec^2 x\,dx$.`,
    step(
      r`If every term has the same total power of sin and cos, divide top and bottom by that power of cos. Everything turns into $\tan x$ and $\sec x$.`,
      r`Divide top and bottom of $\frac{1}{\cos^2 x + 4\sin^2 x}$ by $\cos^2 x$. What do you get?`,
      r`$\frac{\sec^2 x}{1 + 4\tan^2 x}$`,
      [[r`$\frac{1}{1 + 4\tan^2 x}$`, r`The top is divided too.`], [r`$\frac{\sec^2 x}{1 + 4\sin^2 x}$`, r`The $\sin^2 x$ must also be divided by $\cos^2 x$.`]],
      r`$\frac{1}{\cos^2 x}$ is $\sec^2 x$.`
    ),
    step(
      r`Now put $t = \tan x$. Then $\sec^2 x\,dx$ is $dt$. Change the limits: $0$ gives 0, $\frac{\pi}{4}$ gives 1, $\frac{\pi}{3}$ gives $\sqrt{3}$.`,
      r`What is $\int_0^{\pi/4} \frac{\sec^2 x}{(1 + \tan x)^2}\,dx$?`,
      r`$\frac{1}{2}$`,
      [[r`$-\frac{1}{2}$`, r`The antiderivative has a minus. Take bottom from top.`], [r`$\frac{1}{4}$`, r`That is the value at $t = 1$ before integrating.`]],
      r`It is $\int_0^1 \frac{dt}{(1 + t)^2}$.`
    ),
    step(
      r`Sometimes a second letter helps. Dividing $\frac{\cos^2 x \sin^2 x}{(\cos^3 x + \sin^3 x)^2}$ by $\cos^6 x$ gives $\frac{\tan^2 x\sec^2 x}{(1 + \tan^3 x)^2}$. Then put $u = 1 + \tan^3 x$, so $du = 3\tan^2 x\sec^2 x\,dx$.`,
      r`What is this integral from 0 to $\frac{\pi}{4}$?`,
      r`$\frac{1}{6}$`,
      [[r`$\frac{1}{2}$`, r`$du$ has a 3 in it, so there is a $\frac{1}{3}$ in front.`], [r`$-\frac{1}{6}$`, r`The function is never minus, so the answer is not.`]],
      r`It is $\frac{1}{3}\int_1^2 \frac{du}{u^2}$.`
    ),
    step(
      r`Fraction powers work too. Here $\frac{2}{3} + \frac{4}{3} = 2$, so $\sec^{2/3}x\,\csc^{4/3}x = \frac{\sec^2 x}{\tan^{4/3}x}$. With $t = \tan x$ you need $\int t^{-4/3}\,dt$.`,
      r`What is $\int t^{-4/3}\,dt$?`,
      r`$-3t^{-1/3}$`,
      [[r`$-\frac{1}{3}t^{-1/3}$`, r`Divide by the new power, which is $-\frac{1}{3}$.`], [r`$3t^{-1/3}$`, r`The new power is minus, so the sign is minus.`]],
      r`Add 1 to $-\frac{4}{3}$, then divide by that.`
    )
  ),

  "cetdi-half-angle-and-weierstrass-forms": teaching(
    r`$1 + \cos x = 2\cos^2\frac{x}{2}$. For $0$ to $\pi$, with $a > |b|$: $\int \frac{dx}{a + b\cos x} = \frac{\pi}{\sqrt{a^2 - b^2}}$.`,
    step(
      r`$\frac{1}{1 + \cos x}$ is hard to integrate as it is. But $1 + \cos x$ equals $2\cos^2\frac{x}{2}$. Then you get a sec square.`,
      r`What is $\frac{1}{1 + \cos x}$?`,
      r`$\frac{1}{2}\sec^2\frac{x}{2}$`,
      [[r`$\sec^2\frac{x}{2}$`, r`The 2 stays in the bottom.`], [r`$\frac{1}{2}\csc^2\frac{x}{2}$`, r`That comes from $1 - \cos x$, which has sin.`]],
      r`Put $2\cos^2\frac{x}{2}$ in place of the bottom.`
    ),
    step(
      r`So $\int \frac{dx}{1 + \cos x} = \tan\frac{x}{2}$, because $\tan\frac{x}{2}$ differentiates to $\frac{1}{2}\sec^2\frac{x}{2}$.`,
      r`What is $\int_0^{\pi/2} \frac{dx}{1 + \cos x}$?`,
      r`1`,
      [[r`$\frac{1}{2}$`, r`The $\frac{1}{2}$ is already used up by the derivative of $\frac{x}{2}$.`], [r`It is not defined`, r`Halve the top limit first: $\frac{x}{2} = \frac{\pi}{4}$.`]],
      r`Work out $\tan\frac{\pi}{4} - \tan 0$.`
    ),
    step(
      r`For $a + b\cos x$, put $t = \tan\frac{x}{2}$. Then $dx = \frac{2\,dt}{1 + t^2}$ and $\cos x = \frac{1 - t^2}{1 + t^2}$.`,
      r`With $t = \tan\frac{x}{2}$, what is $t$ when $x$ goes to $\pi$?`,
      r`It grows without end`,
      [[r`1`, r`$\tan\frac{x}{2} = 1$ when $x = \frac{\pi}{2}$.`], [r`0`, r`$t = 0$ is at the start, $x = 0$.`]],
      r`Here $\frac{x}{2}$ goes to $\frac{\pi}{2}$. What does tan do there?`
    ),
    step(
      r`Doing this gives a handy result when $a > |b|$: $\int_0^{\pi} \frac{dx}{a + b\cos x} = \frac{\pi}{\sqrt{a^2 - b^2}}$.`,
      r`What is $\int_0^{\pi} \frac{dx}{5 + 3\cos x}$?`,
      r`$\frac{\pi}{4}$`,
      [[r`$\frac{\pi}{16}$`, r`The bottom has a square root.`], [r`$\frac{\pi}{\sqrt{34}}$`, r`Take the squares away, do not add them.`]],
      r`$\sqrt{25 - 9}$.`
    )
  ),

  "cetdi-derivative-pairs-csc-cot-and-one-minus-cos": teaching(
    r`Find a part whose derivative is also there. Make it $t$, and change the limits.`,
    step(
      r`Some pairs sit side by side: $\csc x$ with $-\csc x\cot x$. When you see the second, let $t$ be the first.`,
      r`If $t = 1 - \cos x$, what is $dt$?`,
      r`$\sin x\,dx$`,
      [[r`$-\sin x\,dx$`, r`The minus in front of cos and its derivative cancel.`], [r`$\cos x\,dx$`, r`Differentiate cos, and the 1 goes.`]],
      r`The derivative of $\cos x$ is $-\sin x$.`
    ),
    step(
      r`For $\int_{\pi/6}^{\pi/2} \frac{\csc x\cot x}{1 + \csc^2 x}\,dx$, take $t = \csc x$. Put each limit into $\csc x$.`,
      r`What do the limits become?`,
      r`2 to 1`,
      [[r`1 to 2`, r`Keep the order: the lower limit of $x$ comes first.`], [r`$\frac{1}{2}$ to 1`, r`Those are values of sin. Turn them over.`]],
      r`$\csc x = \frac{1}{\sin x}$.`
    ),
    step(
      r`Here $dt = -\csc x\cot x\,dx$, so you get $\int_2^1 \frac{-dt}{1 + t^2}$. The minus turns the limits round: $\int_1^2 \frac{dt}{1 + t^2}$, a $\tan^{-1}$ form. For plus numbers $A$ and $B$, $\tan^{-1}A - \tan^{-1}B = \tan^{-1}\frac{A - B}{1 + AB}$.`,
      r`What is $\tan^{-1}3 - \tan^{-1}1$?`,
      r`$\tan^{-1}\frac{1}{2}$`,
      [[r`$\tan^{-1}2$`, r`You cannot just take the numbers away.`], [r`$\tan^{-1}\left(-\frac{1}{2}\right)$`, r`3 is bigger than 1, so the result is plus.`]],
      r`$\frac{3 - 1}{1 + 3 \times 1}$.`
    ),
    step(
      r`For $\int_{\pi/3}^{\pi/2} \frac{\sqrt{1 + \cos x}}{(1 - \cos x)^{5/2}}\,dx$, multiply top and bottom by $\sqrt{1 - \cos x}$. As $\sqrt{1 - \cos^2 x} = \sin x$, you get $\frac{\sin x}{(1 - \cos x)^3}$. Put $t = 1 - \cos x$, from $\frac{1}{2}$ to 1.`,
      r`What is $\int_{1/2}^{1} t^{-3}\,dt$?`,
      r`$\frac{3}{2}$`,
      [[r`$-\frac{3}{2}$`, r`The function is plus, so the answer is plus.`], [r`3`, r`You left out the $\frac{1}{2}$ that comes from dividing by $-2$.`]],
      r`The antiderivative is $-\frac{1}{2t^2}$.`
    )
  ),

  "cetdi-sin-plus-cos-and-sin-minus-cos": teaching(
    r`Top $\sin x + \cos x$: put $t = \sin x - \cos x$. Top $\sin x - \cos x$: put $t = \sin x + \cos x$.`,
    step(
      r`$\sqrt{\tan x} + \sqrt{\cot x}$ is hard one at a time. Write them with sin and cos and add them over one bottom.`,
      r`What is the sum?`,
      r`$\frac{\sin x + \cos x}{\sqrt{\sin x\cos x}}$`,
      [[r`$\frac{\sin x + \cos x}{\sin x\cos x}$`, r`The bottom keeps its square root.`], [r`$\frac{1}{\sqrt{\sin x\cos x}}$`, r`The two tops are $\sin x$ and $\cos x$, not 1.`]],
      r`$\sqrt{\frac{\sin x}{\cos x}} = \frac{\sin x}{\sqrt{\sin x\cos x}}$.`
    ),
    step(
      r`Now look for a $t$ whose derivative is the top, or minus the top. The derivative of $\sin x - \cos x$ is $\cos x + \sin x$.`,
      r`If the top were $\sin x - \cos x$, what would you take as $t$?`,
      r`$\sin x + \cos x$`,
      [[r`$\sin x - \cos x$`, r`Its derivative is the other one, with a plus.`], [r`$\sin x\cos x$`, r`Its derivative has squares in it.`]],
      r`Which one differentiates to $\cos x - \sin x$, that is, minus the top?`
    ),
    step(
      r`The bottom also needs $t$. Square $t = \sin x - \cos x$: $(\sin x - \cos x)^2 = 1 - 2\sin x\cos x$.`,
      r`With $t = \sin x - \cos x$, what is $\sin x\cos x$?`,
      r`$\frac{1 - t^2}{2}$`,
      [[r`$\frac{t^2 - 1}{2}$`, r`Rearrange $t^2 = 1 - 2\sin x\cos x$ carefully.`], [r`$1 - t^2$`, r`There is a 2 in front, so divide.`]],
      r`Move $2\sin x\cos x$ to one side and $t^2$ to the other.`
    ),
    step(
      r`From 0 to $\frac{\pi}{4}$, $t$ runs from $-1$ to 0. The top times $dx$ is $dt$, and $\sin x\cos x = \frac{1 - t^2}{2}$. So the integral becomes $\sqrt{2}\int_{-1}^{0} \frac{dt}{\sqrt{1 - t^2}}$, a $\sin^{-1}$ form.`,
      r`What is $\int_0^{\pi/4} (\sqrt{\tan x} + \sqrt{\cot x})\,dx$?`,
      r`$\frac{\pi}{\sqrt{2}}$`,
      [[r`$\frac{\pi}{2}$`, r`Keep the $\sqrt{2}$ in front.`], [r`$\sqrt{2}\,\pi$`, r`$t$ runs only from $-1$ to 0, half of the full way.`]],
      r`Find $\sin^{-1}0 - \sin^{-1}(-1)$, then multiply by $\sqrt{2}$.`
    )
  ),
};
