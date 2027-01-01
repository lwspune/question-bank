import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Differential Equations: Homogeneous and Reducible Differential Equations. */
export const TEACH: TeachSet = {
  "cetde-recognizing-homogeneous": teaching(
    r`Homogeneous: every term has the same degree, so $\frac{dy}{dx}$ depends only on $\frac{y}{x}$.`,
    step(
      r`Add up the powers in a term: $x^2$, $xy$ and $y^2$ all have degree 2. An expression is homogeneous when every term has the same degree.`,
      r`Which is homogeneous?`,
      r`$x^2 + 3xy$`,
      [[r`$x^2 + y$`, r`$x^2$ has degree 2 but $y$ has degree 1.`], [r`$xy + 1$`, r`The 1 has degree 0, and $xy$ has degree 2.`]],
      r`Find the degree of each term, then compare.`
    ),
    step(
      r`For $\frac{dy}{dx} = \frac{P}{Q}$, check that $P$ and $Q$ are homogeneous with the same degree. Then the powers of $x$ cancel.`,
      r`Which equation is homogeneous?`,
      r`$\dfrac{dy}{dx} = \dfrac{x^2 + y^2}{2xy}$`,
      [[r`$\dfrac{dy}{dx} = \dfrac{x^2 + y}{x}$`, r`The top mixes degree 2 and degree 1.`], [r`$\dfrac{dy}{dx} = \dfrac{x + y + 1}{x - y}$`, r`The lone 1 spoils the top.`]],
      r`Look for the one where every term on the top has one degree, and the bottom has it too.`
    ),
    step(
      r`Another test: double both $x$ and $y$. A homogeneous expression comes out as a number times what it was. $\sin\frac{y}{x}$ does not change at all, so the number is 1.`,
      r`Which is not homogeneous?`,
      r`$x + \sin y$`,
      [[r`$e^{y/x}$`, r`This depends only on $\frac{y}{x}$.`], [r`$\sqrt{x^2 + y^2}$`, r`Doubling $x$ and $y$ just doubles this, so it has degree 1.`]],
      r`Double both $x$ and $y$. Which one does not come out as a number times itself?`
    ),
    step(
      r`To see it in terms of $v = \frac{y}{x}$, divide top and bottom by the same power of $x$. $\frac{x^2 + y^2}{xy}$ becomes $\frac{1 + v^2}{v}$.`,
      r`What is $\dfrac{x + 2y}{x}$ in terms of $v$?`,
      r`$1 + 2v$`,
      [[r`$x + 2v$`, r`The first $x$ must also be divided by $x$.`], [r`$3v$`, r`$x$ divided by $x$ is 1, not $v$.`]],
      r`Divide each term of the top by $x$.`
    )
  ),

  "cetde-homogeneous-vx": teaching(
    r`Put $y = vx$, so $\frac{dy}{dx} = v + x\frac{dv}{dx}$. Separate, integrate, then put back $\frac{y}{x}$.`,
    step(
      r`For a homogeneous equation put $y = vx$. Here $v$ changes with $x$, so $vx$ is a product and needs the product rule.`,
      r`So $\dfrac{dy}{dx}$ is`,
      r`$v + x\,\dfrac{dv}{dx}$`,
      [[r`$\dfrac{dv}{dx}$`, r`$y$ is $v$ times $x$, not just $v$.`], [r`$x\,\dfrac{dv}{dx}$`, r`You also need $v$ times the derivative of $x$.`]],
      r`Differentiate $v$ times $x$: one at a time, then add.`
    ),
    step(
      r`Put it in: $v + x\frac{dv}{dx} = g(v)$, where $g(v)$ is the right side. So $x\frac{dv}{dx} = g(v) - v$.`,
      r`If $g(v) = \dfrac{v^2}{1 + v}$, what is $g(v) - v$?`,
      r`$-\dfrac{v}{1 + v}$`,
      [[r`$\dfrac{v}{1 + v}$`, r`Check the sign: $v^2 - v - v^2$ is minus.`], [r`$\dfrac{v^2 - v}{1 + v}$`, r`$v$ must be multiplied by $1 + v$ before you subtract.`]],
      r`Write $v$ as $\dfrac{v(1 + v)}{1 + v}$.`
    ),
    step(
      r`Now separate: $v$ goes with $dv$, $x$ with $dx$. With $x\frac{dv}{dx} = \frac{1}{v}$, $v\,dv = \frac{dx}{x}$. If the $v$ side is a fraction with two terms on top, split it in two. Useful: $\int\frac{dv}{1 + v^2} = \tan^{-1}v$, and a top that is the derivative of the bottom gives $\log$ of the bottom.`,
      r`$x\,\dfrac{dv}{dx} = \dfrac{1 + v^2}{1 - v}$. What is the integral on the $v$ side?`,
      r`$\tan^{-1}v - \frac{1}{2}\log(1 + v^2)$`,
      [[r`$\tan^{-1}v - \log(1 + v^2)$`, r`The derivative of $\log(1 + v^2)$ has a 2 on top, so you need a half.`], [r`$\tan^{-1}v + \frac{1}{2}\log(1 + v^2)$`, r`The second part is $-\frac{v}{1 + v^2}$, so its integral stays minus.`]],
      r`Turn the fraction over to get $\dfrac{1 - v}{1 + v^2}\,dv$. Then split the top.`
    ),
    step(
      r`Last, put $v = \frac{y}{x}$ back. The answer must be in $x$ and $y$.`,
      r`$v^2 = 2\log x + c$ becomes`,
      r`$y^2 = x^2(2\log x + c)$`,
      [[r`$y^2 = 2\log x + c$`, r`$v$ is $\frac{y}{x}$, not $y$.`], [r`$y = x(2\log x + c)$`, r`The left side was $v^2$, so $y$ stays squared.`]],
      r`Write $\frac{y^2}{x^2}$ and multiply by $x^2$.`
    )
  ),

  "cetde-worked-homogeneous": teaching(
    r`Solve with $v$, go back to $x$ and $y$, then put in the point.`,
    step(
      r`For $(y^2 - x^2)\,dx = xy\,dy$ put $y = vx$. It becomes $x\frac{dv}{dx} = -\frac{1}{v}$, so $v\,dv = -\frac{dx}{x}$.`,
      r`Which is the solution in $x$ and $y$?`,
      r`$y^2 + 2x^2\log x = kx^2$`,
      [[r`$y^2 - 2x^2\log x = kx^2$`, r`The minus in $-\frac{dx}{x}$ has to stay.`], [r`$y^2 + 2\log x = k$`, r`$v^2$ is $\frac{y^2}{x^2}$. Multiply by $x^2$.`]],
      r`First get $v^2 = -2\log x + k$.`
    ),
    step(
      r`Now use the point, after going back to $x$ and $y$. For $y^2 = 2x^2(\log x + c)$ with $y = 2$ at $x = 1$: $4 = 2c$.`,
      r`Same curves, but $y(1) = 4$. What is $c$?`,
      r`8`,
      [[r`16`, r`Do not forget the 2 in front of the bracket.`], [r`2`, r`$y^2$ is 16, not 4.`]],
      r`Put $x = 1$ and $y = 4$ in the equation. $\log 1$ is 0.`
    ),
    step(
      r`$(x^2 + y^2)\,dy = xy\,dx$ gives, after $y = vx$, the answer $\log y - \frac{x^2}{2y^2} = c$.`,
      r`Given $y(1) = 1$, what is $c$?`,
      r`$-\frac{1}{2}$`,
      [[r`$\frac{1}{2}$`, r`The term $\frac{x^2}{2y^2}$ is taken away.`], [r`0`, r`$\log 1$ is 0, but the second term is not.`]],
      r`Put $x = 1$ and $y = 1$ in the left side.`
    ),
    step(
      r`Then use that $c$ to find another point. Put the given value of $y$ in and solve for $x$.`,
      r`$\log y - \dfrac{x^2}{2y^2} = -\dfrac{1}{2}$. When $y = e^2$, what is positive $x$?`,
      r`$\sqrt{5}\,e^2$`,
      [[r`$\sqrt{3}\,e^2$`, r`$\log e^2$ is 2, not 1.`], [r`$5e^4$`, r`That is $x^2$. Take the root.`]],
      r`$2 - \frac{x^2}{2e^4} = -\frac{1}{2}$.`
    )
  ),

  "cetde-homogeneous-curve-through-point": teaching(
    r`Slope $\frac{y}{x}$ plus $h\left(\frac{y}{x}\right)$: the $v$ cancels, and $\frac{dv}{h(v)} = \frac{dx}{x}$.`,
    step(
      r`Slope $\frac{y}{x} + h\left(\frac{y}{x}\right)$ with $y = vx$ gives $v + x\frac{dv}{dx} = v + h(v)$. The $v$ cancels on both sides.`,
      r`Slope is $\dfrac{y}{x} + \tan\dfrac{y}{x}$. What is $x\,\dfrac{dv}{dx}$?`,
      r`$\tan v$`,
      [[r`$v + \tan v$`, r`The $v$ on the left takes away the $v$ on the right.`], [r`$\cot v$`, r`Nothing is turned over here.`]],
      r`Start with $v + x\frac{dv}{dx}$ on the left, then cancel.`
    ),
    step(
      r`If the slope is $\frac{y}{x} + \sec\frac{y}{x}$, then $x\frac{dv}{dx} = \sec v$, so $\cos v\,dv = \frac{dx}{x}$. Then $\sin v = \log x + c$.`,
      r`The curve passes through $\left(1, \dfrac{\pi}{6}\right)$. What is $c$?`,
      r`$\frac{1}{2}$`,
      [[r`$\frac{\pi}{6}$`, r`Take the sin of $\frac{\pi}{6}$ first.`], [r`$\frac{\sqrt{3}}{2}$`, r`That is cos of $\frac{\pi}{6}$. We need sin.`]],
      r`At $x = 1$, $v = \frac{\pi}{6}$ and $\log 1 = 0$.`
    ),
    step(
      r`With slope $\frac{y}{x} - \cos^2\frac{y}{x}$, you get $x\frac{dv}{dx} = -\cos^2 v$. So $-\sec^2 v\,dv = \frac{dx}{x}$.`,
      r`Integrate $-\sec^2 v\,dv = \dfrac{dx}{x}$.`,
      r`$\tan v = c - \log x$`,
      [[r`$\tan v = \log x + c$`, r`The minus sign in front of $\sec^2 v$ was lost.`], [r`$\sec v = c - \log x$`, r`$\sec^2 v$ is the derivative of $\tan v$.`]],
      r`$\tan v$ has derivative $\sec^2 v$. Keep the minus in front.`
    ),
    step(
      r`Use the point $\left(1, \frac{\pi}{4}\right)$ to get $c = 1$, so $\tan\frac{y}{x} = 1 - \log x$, also written $\log\frac{e}{x}$. Then make $y$ the subject.`,
      r`Which is the curve?`,
      r`$y = x\tan^{-1}(1 - \log x)$`,
      [[r`$y = \tan^{-1}(1 - \log x)$`, r`$v$ is $\frac{y}{x}$, so multiply by $x$.`], [r`$y = \dfrac{1}{x}\tan^{-1}(1 - \log x)$`, r`$\frac{y}{x}$ needs $x$ to multiply, not divide.`]],
      r`First take $\tan^{-1}$ of both sides.`
    )
  ),

  "cetde-reducible-log-form": teaching(
    r`$\frac{dv}{v\log v} = \frac{dx}{x}$ gives $\log v = cx$, with $v = \frac{y}{x}$.`,
    step(
      r`$\log y - \log x$ is $\log\frac{y}{x}$. So $x\frac{dy}{dx} = y(\log y - \log x + 1)$ is homogeneous after dividing by $x$.`,
      r`What is $\dfrac{dy}{dx}$ with $v = \dfrac{y}{x}$?`,
      r`$v(\log v + 1)$`,
      [[r`$\log v + 1$`, r`The $y$ in front divides by $x$ to give $v$.`], [r`$v\log v$`, r`Keep the $+1$ inside the bracket.`]],
      r`Divide by $x$, then write $v$ wherever you see $\frac{y}{x}$.`
    ),
    step(
      r`Now $v + x\frac{dv}{dx} = v\log v + v$. The lone $v$ is on both sides.`,
      r`So $x\,\dfrac{dv}{dx}$ is`,
      r`$v\log v$`,
      [[r`$\log v$`, r`$v$ multiplies $\log v$. Only the lone $v$ cancels.`], [r`$v\log v + v$`, r`Take the $v$ on the left across.`]],
      r`Take $v$ from both sides.`
    ),
    step(
      r`So $\frac{dv}{v\log v} = \frac{dx}{x}$. Put $t = \log v$, and then $dt = \frac{dv}{v}$.`,
      r`What is $\displaystyle\int \frac{dv}{v\log v}$?`,
      r`$\log(\log v)$`,
      [[r`$\log v$`, r`That is only $\int \frac{dv}{v}$. There is a $\log v$ below too.`], [r`$\dfrac{(\log v)^2}{2}$`, r`That is for $\log v$ on top, not below.`]],
      r`It is $\int \frac{dt}{t}$.`
    ),
    step(
      r`Write the constant as $\log c$: $\log(\log v) = \log x + \log c$. Join the right side, then remove the outer log.`,
      r`What is the solution in $x$ and $y$?`,
      r`$\log\dfrac{y}{x} = cx$`,
      [[r`$\dfrac{y}{x} = cx$`, r`Only the outer log comes off. One log stays.`], [r`$\log\dfrac{y}{x} = cy$`, r`The right side came from $\int \frac{dx}{x}$, so it has $x$.`]],
      r`$\log(\log v) = \log(cx)$.`
    )
  ),

  "cetde-reducible-linear-substitution": teaching(
    r`When $x + y$ stays together, call it $v$. Then $\frac{dv}{dx} = 1 + \frac{dy}{dx}$.`,
    step(
      r`If $x$ and $y$ only come as $x + y$, put $v = x + y$. Then $\frac{dv}{dx} = 1 + \frac{dy}{dx}$. So $\frac{dy}{dx} = (x + y)^2$ becomes $\frac{dv}{dx} = 1 + v^2$.`,
      r`For $\dfrac{dy}{dx} = x + y - 3$, what is $\dfrac{dv}{dx}$?`,
      r`$v - 2$`,
      [[r`$v - 3$`, r`That is only $\frac{dy}{dx}$. Add 1 for the $x$.`], [r`$v - 4$`, r`The 1 is added, not taken away.`]],
      r`$\frac{dv}{dx} = 1 + (v - 3)$.`
    ),
    step(
      r`For $\frac{dy}{dx} = \cos(x + y)$: $\frac{dv}{dx} = 1 + \cos v$. Use $1 + \cos v = 2\cos^2\frac{v}{2}$.`,
      r`$\dfrac{dv}{2\cos^2(v/2)} = dx$ gives`,
      r`$\tan\dfrac{x + y}{2} = x + c$`,
      [[r`$\cot\dfrac{x + y}{2} = x + c$`, r`$\sec^2$ integrates to tan, not cot.`], [r`$\tan(x + y) = x + c$`, r`The angle is half, from $\frac{v}{2}$.`]],
      r`The left side is $\frac{1}{2}\sec^2\frac{v}{2}\,dv$.`
    ),
    step(
      r`For $\frac{dy}{dx} + 1 = e^{x + y}$, the left side is already $\frac{dv}{dx}$. So $e^{-v}\,dv = dx$.`,
      r`What is the solution?`,
      r`$(x + c)e^{x + y} + 1 = 0$`,
      [[r`$(x + c)e^{x + y} - 1 = 0$`, r`$\int e^{-v}\,dv$ is $-e^{-v}$. Keep the minus.`], [r`$e^{x + y} = x + c$`, r`The left side has $e^{-v}$, not $e^{v}$.`]],
      r`$-e^{-v} = x + c$. Multiply by $e^{v}$.`
    ),
    step(
      r`The number in front goes along. For $u = x + 9y$, $\frac{du}{dx} = 1 + 9\frac{dy}{dx}$.`,
      r`$\dfrac{dy}{dx} = (x + 4y)^2$ and $u = x + 4y$. What is $\dfrac{du}{dx}$?`,
      r`$1 + 4u^2$`,
      [[r`$1 + u^2$`, r`The derivative of $4y$ brings a 4.`], [r`$4 + u^2$`, r`The 4 multiplies $\frac{dy}{dx}$, and the 1 comes from $x$.`]],
      r`$\frac{du}{dx} = 1 + 4\frac{dy}{dx}$.`
    )
  ),
};
