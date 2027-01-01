import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Differential Equations: Linear Equations and the Integrating Factor. */
export const TEACH: TeachSet = {
  "cetde-standard-form": teaching(
    r`Make $\frac{dy}{dx}$ stand alone and bring the $y$ term left: $\frac{dy}{dx} + Py = Q$. Then read $P$ and $Q$.`,
    step(
      r`Look at $\frac{dy}{dx} + 3y = x$. Here $y$ has power 1, and it does not multiply itself or $\frac{dy}{dx}$. Such an equation is called linear in $y$. The $x$ parts can be anything.`,
      r`Which of these is linear in $y$?`,
      r`$\frac{dy}{dx} + x^2y = 1$`,
      [[r`$\frac{dy}{dx} + y^2 = x$`, r`Here $y$ is squared. Only the $x$ parts may have other powers.`], [r`$y\frac{dy}{dx} + x = 1$`, r`Here $y$ multiplies $\frac{dy}{dx}$.`]],
      r`Look only at $y$. It must have power 1 and stand away from $\frac{dy}{dx}$.`
    ),
    step(
      r`Name the parts of $\frac{dy}{dx} + Py = Q$. $P$ is what multiplies $y$, with its sign. $Q$ is the part with no $y$.`,
      r`In $\frac{dy}{dx} - 5y = x^2$, what is $P$?`,
      r`$-5$`,
      [[r`$5$`, r`The sign in front of $y$ belongs to $P$.`], [r`$x^2$`, r`That part has no $y$, so it is $Q$.`]],
      r`Find the number sitting with $y$, and keep its sign.`
    ),
    step(
      r`If something multiplies $\frac{dy}{dx}$, divide every term by it first. So $x\frac{dy}{dx} + 3y = x^2$ becomes $\frac{dy}{dx} + \frac{3}{x}y = x$.`,
      r`For $x\frac{dy}{dx} - 2y = x^3$, what are $P$ and $Q$?`,
      r`$P = -\frac{2}{x}$, $Q = x^2$`,
      [[r`$P = -2$, $Q = x^3$`, r`You read them too early. The number in front of $\frac{dy}{dx}$ must be 1.`], [r`$P = -\frac{2}{x}$, $Q = x^3$`, r`The right side must be divided by $x$ too.`]],
      r`Divide all three terms by $x$, then read.`
    ),
    step(
      r`The $y$ term must sit on the left. If it starts on the right, move it across, and its sign changes.`,
      r`Put $\cos x\,\frac{dy}{dx} = y\sin x + 6x$ in this shape. What is $P$?`,
      r`$-\tan x$`,
      [[r`$\tan x$`, r`Moving the $y$ term to the left changes its sign.`], [r`$-\sin x$`, r`First divide by $\cos x$, so that $\frac{dy}{dx}$ stands alone.`]],
      r`Take $y\sin x$ to the left. Then divide every term by $\cos x$.`
    )
  ),

  "cetde-integrating-factor-solution": teaching(
    r`IF $= e^{\int P\,dx}$, then $y \cdot$ IF $= \int Q \cdot$ IF $dx + c$.`,
    step(
      r`The product rule gives $\frac{d}{dx}(x^2y) = x^2\frac{dy}{dx} + 2xy$. Read it backwards: that long side is the derivative of one product, so it is easy to integrate.`,
      r`$x\frac{dy}{dx} + y$ is the derivative of what?`,
      r`$xy$`,
      [[r`$x + y$`, r`The derivative of $x + y$ is $1 + \frac{dy}{dx}$.`], [r`$\frac{y}{x}$`, r`A quotient gives a minus sign and a bottom. There is none here.`]],
      r`Which product, by the product rule, gives these two terms?`
    ),
    step(
      r`We make the left side such a derivative by multiplying with a helper. It is called the integrating factor: IF $= e^{\int P\,dx}$.`,
      r`For $\frac{dy}{dx} + 2y = x$, what is the IF?`,
      r`$e^{2x}$`,
      [[r`$e^{2}$`, r`Integrate $P$ before you put it in the power.`], [r`$2x$`, r`That is $\int P\,dx$. It still has to go in the power of $e$.`]],
      r`Here $P = 2$. Find $\int 2\,dx$, then raise $e$ to it.`
    ),
    step(
      r`The derivative of the IF is $P \times$ IF. So after multiplying, the left side is the derivative of $y \times$ IF. Integrate once: $y \times$ IF $= \int Q \times$ IF $dx + c$.`,
      r`$\frac{dy}{dx} + 2y = e^{-2x}$ has IF $e^{2x}$. What is $ye^{2x}$?`,
      r`$x + c$`,
      [[r`$-\frac12 e^{-2x} + c$`, r`You integrated $Q$ alone. Multiply it by the IF first.`], [r`$\frac12 e^{2x} + c$`, r`You integrated the IF alone. Multiply it by $Q$ first.`]],
      r`First work out $e^{-2x} \times e^{2x}$. Then integrate.`
    ),
    step(
      r`Last, divide by the IF to get $y$. If a point is given, put it in to find $c$.`,
      r`$ye^{x} = e^{x} + c$, and $y = 3$ at $x = 0$. What is $c$?`,
      r`$2$`,
      [[r`$3$`, r`The term $e^{x}$ on the right is not 0 at $x = 0$.`], [r`$4$`, r`$c$ is left after taking $e^0$ away from 3, not adding it.`]],
      r`Put $x = 0$ and $y = 3$ on both sides. Remember $e^0 = 1$.`
    )
  ),

  "cetde-simple-integrating-factors": teaching(
    r`IF: $P = \frac{n}{x}$ gives $x^n$, $P = k$ gives $e^{kx}$, $P = \cot x$ gives $\sin x$, $P = -\tan x$ gives $\cos x$.`,
    step(
      r`When $\int P\,dx$ is a log, $e$ and $\log$ undo each other: $e^{\log x} = x$. So for $P = \frac{1}{x}$ the IF is just $x$.`,
      r`What is the IF when $P = \frac{2}{x}$?`,
      r`$x^2$`,
      [[r`$2x$`, r`The 2 in $2\log x$ moves up as a power, not in front.`], [r`$e^{2/x}$`, r`You did not integrate $P$.`]],
      r`First find $\int \frac{2}{x}\,dx$. Then write it as a single log, with no number in front.`
    ),
    step(
      r`If $P$ is just a number $k$, there is no log. $\int k\,dx = kx$, so the IF is $e^{kx}$.`,
      r`What is the IF of $\frac{dy}{dx} - y = 2x$?`,
      r`$e^{-x}$`,
      [[r`$e^{x}$`, r`The sign in front of $y$ is part of $P$.`], [r`$e^{x^2}$`, r`You used the right side. $P$ is the number with $y$.`]],
      r`$P$ is the number in front of $y$, sign included.`
    ),
    step(
      r`With trig, $\int \cot x\,dx = \log\sin x$, so the IF for $\cot x$ is $\sin x$. Also $\int \tan x\,dx = -\log\cos x$.`,
      r`What is the IF when $P = -\tan x$?`,
      r`$\cos x$`,
      [[r`$\sec x$`, r`$P$ has a minus, and it cancels the minus in the integral of $\tan x$.`], [r`$\tan x$`, r`Integrate $P$ first, then raise $e$ to it.`]],
      r`Find $\int(-\tan x)\,dx$, then drop the $e$ and the $\log$.`
    ),
    step(
      r`If the top of $P$ is the derivative of its bottom, $\int P\,dx$ is the log of the bottom. So $P = \frac{2x}{1 + x^2}$ gives IF $= 1 + x^2$.`,
      r`What is the IF of $(1 + x^3)\frac{dy}{dx} + 6x^2y = 1$?`,
      r`$(1 + x^3)^2$`,
      [[r`$1 + x^3$`, r`The top, $6x^2$, is twice the derivative of the bottom.`], [r`$e^{2x^3}$`, r`Divide by $1 + x^3$ before you read $P$.`]],
      r`$P = 2 \times \frac{3x^2}{1 + x^3}$, so $\int P\,dx = 2\log(1 + x^3)$.`
    )
  ),

  "cetde-tricky-integrating-factors": teaching(
    r`Break $P$ into easy pieces, integrate each, then raise $e$ to the whole sum.`,
    step(
      r`Some integrals need a substitution. For $P = \frac{1}{x\log x}$, put $u = \log x$. Then $\int P\,dx = \int \frac{du}{u} = \log(\log x)$.`,
      r`So what is the IF for $P = \frac{1}{x\log x}$?`,
      r`$\log x$`,
      [[r`$\log(\log x)$`, r`That is $\int P\,dx$. You still have to raise $e$ to it.`], [r`$x$`, r`$x$ is the IF for $\frac1x$. Here there is a $\log x$ below too.`]],
      r`Write $e^{\log(\text{something})}$ and keep only the something.`
    ),
    step(
      r`If $P$ has two pieces, integrate each. A sum in the power of $e$ becomes a product: $e^{x + \log x} = xe^{x}$.`,
      r`What is the IF when $P = 1 - \frac{1}{x}$?`,
      r`$\frac{e^x}{x}$`,
      [[r`$xe^{x}$`, r`You lost the minus in front of $\frac1x$.`], [r`$e^{x} - x$`, r`A minus in the power of $e$ means divide, not subtract.`]],
      r`$\int P\,dx = x - \log x$. Now raise $e$ to it.`
    ),
    step(
      r`With $x$ both above and below, split first. Write the top as the bottom minus 1: $\frac{x}{1 + x} = 1 - \frac{1}{1 + x}$.`,
      r`What is the IF when $P = -\frac{x}{1 + x}$?`,
      r`$(1 + x)e^{-x}$`,
      [[r`$(1 + x)e^{x}$`, r`The minus in front of $P$ also reaches the 1.`], [r`$\frac{e^{-x}}{1 + x}$`, r`After the outer minus, the $\frac{1}{1 + x}$ piece is plus.`]],
      r`$P = -1 + \frac{1}{1 + x}$. Integrate both pieces.`
    ),
    step(
      r`If the bottom is a product, like $x(x - 1)$, split it into partial fractions, like $\frac{1}{x(x - 1)} = \frac{1}{x - 1} - \frac1x$. Then each piece integrates to a log.`,
      r`What is the IF when $P = -\frac{2}{x} + \frac{1}{x - 1}$?`,
      r`$\frac{x - 1}{x^2}$`,
      [[r`$\frac{x^2}{x - 1}$`, r`The two pieces have the other signs.`], [r`$x - 1 - x^2$`, r`Logs that subtract become a division, not a subtraction.`]],
      r`$\int P\,dx = \log(x - 1) - 2\log x$. Make it one log.`
    )
  ),

  "cetde-linear-in-x": teaching(
    r`If $x$ has power 1, use $\frac{dx}{dy} + Px = Q$, with $P$ and $Q$ in $y$.`,
    step(
      r`Some equations are not linear in $y$, but are linear in $x$. Turn the derivative over and use $\frac{dx}{dy}$. Now $x$ is the unknown, and it must have power 1.`,
      r`Which of these is linear in $x$?`,
      r`$\frac{dx}{dy} + \frac{x}{y} = y^2$`,
      [[r`$\frac{dx}{dy} + x^2 = y$`, r`Here $x$ is squared.`], [r`$x\frac{dx}{dy} + y = 1$`, r`Here $x$ multiplies $\frac{dx}{dy}$.`]],
      r`Look only at $x$. Powers of $y$ are allowed.`
    ),
    step(
      r`Take $y\,dx - (x + 3y^2)\,dy = 0$. Divide by $y\,dy$ to get $\frac{dx}{dy} - \frac{x}{y} = 3y$.`,
      r`What is the IF of $\frac{dx}{dy} - \frac{x}{y} = 3y$?`,
      r`$\frac{1}{y}$`,
      [[r`$y$`, r`The minus in front is part of $P$.`], [r`$e^{-x/y}$`, r`$P$ is what multiplies $x$, and you integrate it in $y$.`]],
      r`$P = -\frac1y$. Find $\int P\,dy$, then raise $e$ to it.`
    ),
    step(
      r`The same rule works with the letters swapped: $x \times$ IF $= \int Q \times$ IF $dy + c$.`,
      r`With $Q = 3y$ and IF $= \frac1y$, what is $\frac{x}{y}$?`,
      r`$3y + c$`,
      [[r`$\frac{3y^2}{2} + c$`, r`Multiply $Q$ by the IF before you integrate.`], [r`$3x + c$`, r`Integrate with respect to $y$, not $x$.`]],
      r`$3y \times \frac1y = 3$. Integrate that in $y$.`
    ),
    step(
      r`The other letter may be $t$. If you see $\frac{dt}{dx}$ and $x$ has power 1, turn it into $\frac{dx}{dt}$. Then $P$ and $Q$ are in $t$.`,
      r`$(1 + t^2)\frac{dx}{dt} + x = 1$. What is the IF?`,
      r`$e^{\tan^{-1}t}$`,
      [[r`$1 + t^2$`, r`$P$ is $\frac{1}{1 + t^2}$. Its integral is not a log.`], [r`$e^{t}$`, r`Divide by $1 + t^2$ before you read $P$.`]],
      r`Here $P = \frac{1}{1 + t^2}$. Which function has this derivative?`
    )
  ),

  "cetde-bernoulli": teaching(
    r`Divide by $y^n$, put $v = y^{1-n}$, solve the linear equation in $v$, then go back to $y$.`,
    step(
      r`$\frac{dy}{dx} + \frac{y}{x} = y^2$ is not linear, because $y^2$ is on the right. The first move is to divide every term by $y^2$.`,
      r`What do you get after dividing by $y^2$?`,
      r`$y^{-2}\frac{dy}{dx} + \frac{y^{-1}}{x} = 1$`,
      [[r`$y^{-2}\frac{dy}{dx} + \frac{y}{x} = 1$`, r`The middle term must be divided too.`], [r`$\frac{dy}{dx} + \frac{y^{-1}}{x} = 1$`, r`The $\frac{dy}{dx}$ term must be divided too.`]],
      r`Take the three terms one by one and divide each by $y^2$.`
    ),
    step(
      r`Now put $v = \frac1y$. Then $\frac{dv}{dx} = -y^{-2}\frac{dy}{dx}$. So the first term is $-\frac{dv}{dx}$.`,
      r`What does $y^{-2}\frac{dy}{dx} + \frac{y^{-1}}{x} = 1$ become?`,
      r`$\frac{dv}{dx} - \frac{v}{x} = -1$`,
      [[r`$\frac{dv}{dx} + \frac{v}{x} = 1$`, r`The first term is minus $\frac{dv}{dx}$, not plus.`], [r`$\frac{dv}{dx} - \frac{v}{x} = 1$`, r`When you change all the signs, the right side changes too.`]],
      r`Write $-\frac{dv}{dx} + \frac{v}{x} = 1$, then multiply by $-1$.`
    ),
    step(
      r`This new equation is linear in $v$. From here use the integrating factor as before.`,
      r`What is the IF of $\frac{dv}{dx} - \frac{v}{x} = -1$?`,
      r`$\frac1x$`,
      [[r`$x$`, r`The minus in front is part of $P$.`], [r`$e^{-x}$`, r`$P$ is what multiplies $v$, not the right side.`]],
      r`$P = -\frac1x$. Integrate it and raise $e$ to it.`
    ),
    step(
      r`For $y^n$ on the right ($n$ not 0 or 1), put $v = y^{1-n}$. With $n = 2$ that gave $y^{-1}$. Starting from $\frac{dy}{dx} + Py = Qy^n$, the new equation is $\frac{dv}{dx} + (1-n)Pv = (1-n)Q$.`,
      r`For $x\frac{dy}{dx} + y = x^3y^6$, what is $v$?`,
      r`$y^{-5}$`,
      [[r`$y^{-6}$`, r`The power is $1 - n$, not $-n$.`], [r`$y^{5}$`, r`Check the sign of $1 - 6$.`]],
      r`Here $n = 6$. Work out $1 - n$.`
    )
  ),

  "cetde-exact-grouping": teaching(
    r`$x\,dy + y\,dx = d(xy)$ and $x\,dy - y\,dx = x^2\,d\left(\frac{y}{x}\right)$. Group, then integrate.`,
    step(
      r`The product rule gives $d(xy) = x\,dy + y\,dx$. When you see these two terms together, treat them as one piece. If $d$ of something is 0, that something never changes, so it equals a constant $c$.`,
      r`What is the solution of $x\,dy + y\,dx = 0$?`,
      r`$xy = c$`,
      [[r`$x + y = c$`, r`That comes from $dx + dy = 0$.`], [r`$\frac{y}{x} = c$`, r`A quotient needs a minus between the two terms.`]],
      r`The whole left side is $d$ of one product. $d$ of something is 0.`
    ),
    step(
      r`With a minus, think of a quotient: $d\left(\frac{y}{x}\right) = \frac{x\,dy - y\,dx}{x^2}$. The bottom letter, $x$, goes first and is squared below.`,
      r`What is $d\left(\frac{x}{y}\right)$?`,
      r`$\frac{y\,dx - x\,dy}{y^2}$`,
      [[r`$\frac{x\,dy - y\,dx}{y^2}$`, r`$x$ is on top now, so the first term must differentiate $x$.`], [r`$\frac{y\,dx - x\,dy}{x^2}$`, r`Square the bottom of the fraction, and that is $y$ here.`]],
      r`Use the quotient rule: bottom times $d$ of top, minus top times $d$ of bottom.`
    ),
    step(
      r`Group, then integrate each side. Take $x\,dy - y\,dx = y^2\,dy$. Divide by $y^2$, and the left side is $-d\left(\frac{x}{y}\right)$.`,
      r`So what is the solution of $x\,dy - y\,dx = y^2\,dy$?`,
      r`$-\frac{x}{y} = y + c$`,
      [[r`$\frac{x}{y} = y + c$`, r`The left side has a minus sign.`], [r`$-\frac{x}{y} = \frac{y^3}{3} + c$`, r`Divide the right side by $y^2$ too.`]],
      r`After dividing, you have $-d\left(\frac{x}{y}\right) = dy$.`
    ),
    step(
      r`Sometimes the whole left side is one product. Check if what multiplies $y$ is the derivative of what multiplies $\frac{dy}{dx}$. If so, take that second one, times $y$. The left side is its derivative.`,
      r`Solve $x\sin x\,\frac{dy}{dx} + (\sin x + x\cos x)y = \sin x$.`,
      r`$xy\sin x + \cos x = c$`,
      [[r`$xy\sin x - \cos x = c$`, r`$\int \sin x\,dx = -\cos x$. Watch the sign as it crosses.`], [r`$xy\sin x = \sin x + c$`, r`The right side was not integrated.`]],
      r`The left side is $\frac{d}{dx}(xy\sin x)$. Integrate both sides.`
    )
  ),

  "cetde-direct-integration": teaching(
    r`Make the derivative stand alone, integrate, and use each condition as soon as you can.`,
    step(
      r`If $\frac{dy}{dx}$ equals something with only $x$, just integrate. So $\frac{dy}{dx} = 4x$ gives $y = 2x^2 + c$.`,
      r`Solve $\frac{dy}{dx} = 6x^2$.`,
      r`$y = 2x^3 + c$`,
      [[r`$y = 12x + c$`, r`You differentiated. Integrate instead.`], [r`$y = 6x^3 + c$`, r`Divide by the new power.`]],
      r`Raise the power by 1, then divide by the new power.`
    ),
    step(
      r`If something multiplies $\frac{dy}{dx}$, divide first. So $x\frac{dy}{dx} = x^2 + 1$ means $\frac{dy}{dx} = x + \frac1x$.`,
      r`Solve $x\frac{dy}{dx} = 2x^2 + 3$.`,
      r`$y = x^2 + 3\log x + c$`,
      [[r`$y = \frac{2x^3}{3} + 3x + c$`, r`You integrated before dividing by $x$.`], [r`$y = x^2 + 3 + c$`, r`The integral of $\frac{3}{x}$ is a log.`]],
      r`First write $\frac{dy}{dx} = 2x + \frac{3}{x}$.`
    ),
    step(
      r`For $\frac{d^2y}{dx^2}$, integrate twice. After the first time, use the given slope to find that constant.`,
      r`$\frac{d^2y}{dx^2} = 2$, and $\frac{dy}{dx} = 3$ at $x = 0$. What is $\frac{dy}{dx}$?`,
      r`$2x + 3$`,
      [[r`$2x$`, r`You left out the constant. Use the slope at $x = 0$.`], [r`$x^2 + 3x$`, r`That is one integration too many. It is $y$ without its constant.`]],
      r`Integrate once: $\frac{dy}{dx} = 2x + c$. Put in $x = 0$.`
    ),
    step(
      r`Then integrate again and use the point. A useful one: $\int \log x\,dx = x\log x - x$.`,
      r`$\frac{dy}{dx} = \log x$, and $y = 1$ at $x = 1$. What is $y$?`,
      r`$x\log x - x + 2$`,
      [[r`$x\log x - x + 1$`, r`Put $x = 1$ in this: it does not give 1.`], [r`$\frac1x$`, r`That is the derivative of $\log x$, not its integral.`]],
      r`$y = x\log x - x + c$. Now put $x = 1$, where $\log 1 = 0$.`
    )
  ),
};
