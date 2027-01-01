import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Differentiation: Logarithmic Differentiation. */
export const TEACH: TeachSet = {
  "cetdiff-log-diff-method": teaching(
    r`$x$ in the power: take $\log$, differentiate, then multiply by $y$.`,
    step(
      r`In $y = x^x$, the power itself changes, so $nx^{n-1}$ does not work. Take $\log$ (base $e$) first: a power comes down in front. $\log x^x = x\log x$.`,
      r`$y = x^{\sin x}$. What is $\log y$?`,
      r`$\sin x\,\log x$`,
      [[r`$\log(x\sin x)$`, r`The power comes outside the $\log$, in front of it.`], [r`$x\,\log(\sin x)$`, r`You swapped them. The power, not the base, comes to the front.`]],
      r`Use $\log a^p = p\log a$. Here $a$ is $x$. Which part is $p$?`
    ),
    step(
      r`Now differentiate both sides. The left side $\log y$ gives $\dfrac{1}{y}\dfrac{dy}{dx}$, since $y$ depends on $x$. The right side is often a product: $(uv)' = u'v + uv'$. Remember $\log x$ gives $\dfrac{1}{x}$.`,
      r`$\log y = x\log x$. What is $\dfrac{1}{y}\dfrac{dy}{dx}$?`,
      r`$\log x + 1$`,
      [[r`$\frac{1}{x}$`, r`You differentiated both factors at once. The product rule takes one at a time.`], [r`$\log x$`, r`That is half of the product rule. $\log x$ must be differentiated too.`]],
      r`First factor changed: $1 \times \log x$. Then add $x$ times the derivative of $\log x$.`
    ),
    step(
      r`The left side still has $\dfrac{1}{y}$. So multiply by $y$, and write $y$ as it was given. (If $y$ is a sum like $x^x + x^2$, differentiate each part on its own.)`,
      r`$y = x^{2x}$. What is $\dfrac{dy}{dx}$?`,
      r`$x^{2x}(2\log x + 2)$`,
      [[r`$2\log x + 2$`, r`That is $\frac{1}{y}\frac{dy}{dx}$. One more move is left.`], [r`$2x \cdot x^{2x-1}$`, r`That rule needs a fixed power. Here the power has $x$ in it.`]],
      r`$\log y = 2x\log x$. Differentiate, then multiply by $y$.`
    ),
    step(
      r`It works for equations too. From $x^y y^x = 1$ we get $y\log x + x\log y = 0$. Differentiate each term, and every time you differentiate something with $y$, attach $\dfrac{dy}{dx}$. Then gather those terms and solve. You may put $y\log x = -x\log y$ in to tidy.`,
      r`What is the derivative of $x\log y$ with respect to $x$?`,
      r`$\log y + \dfrac{x}{y}\dfrac{dy}{dx}$`,
      [[r`$\log y + \dfrac{x}{y}$`, r`The derivative of $\log y$ needs $\frac{dy}{dx}$ after it.`], [r`$\dfrac{x}{y}\dfrac{dy}{dx}$`, r`It is a product. The $x$ in front must be differentiated too.`]],
      r`Product rule: derivative of $x$ times $\log y$, plus $x$ times derivative of $\log y$.`
    )
  ),

  "cetdiff-products-quotients-powers": teaching(
    r`Take $\log$: times becomes plus, divide becomes minus, powers come in front. Then multiply by $y$.`,
    step(
      r`A long product is hard to differentiate. $\log$ breaks it up: times becomes plus, divide becomes minus, and each power comes in front.`,
      r`$y = \dfrac{(x+5)^4}{(x-1)^2}$. What is $\log y$?`,
      r`$4\log(x+5) - 2\log(x-1)$`,
      [[r`$4\log(x+5) + 2\log(x-1)$`, r`Dividing turns into minus, not plus.`], [r`$4(x+5) - 2(x-1)$`, r`The powers come in front, but the $\log$ must stay.`]],
      r`Use $\log\frac{a}{b} = \log a - \log b$, then bring each power down.`
    ),
    step(
      r`Each term is now easy. The derivative of $\log u$ is $\dfrac{u'}{u}$: the derivative of the inside over the inside.`,
      r`What is the derivative of $3\log(2x+1)$?`,
      r`$\dfrac{6}{2x+1}$`,
      [[r`$\dfrac{3}{2x+1}$`, r`The inside $2x+1$ has its own derivative. It goes on top.`], [r`$\dfrac{6}{x}$`, r`The whole inside stays at the bottom.`]],
      r`Here $u = 2x+1$ and $u' = 2$. Keep the 3 in front.`
    ),
    step(
      r`Add the terms to get $\dfrac{1}{y}\dfrac{dy}{dx}$. Then multiply by $y$. At a point, find the value of $y$ there too.`,
      r`$y = (x+1)^2(x+2)^3$. What is $\dfrac{dy}{dx}$ at $x = 0$?`,
      r`28`,
      [[r`$\dfrac{7}{2}$`, r`That is only the sum of the terms. You still have to multiply by $y$.`], [r`40`, r`The second term is $\frac{3}{x+2}$, and at 0 its bottom is not 1.`]],
      r`At 0, the terms are $\frac{2}{1}$ and $\frac{3}{2}$, and $y = 1^2 \times 2^3$.`
    ),
    step(
      r`If they ask for $\dfrac{dx}{dy}$, find $\dfrac{dy}{dx}$ first and turn it over. For $y = x\cdot 7^x$: $\log y = \log x + x\log 7$.`,
      r`$y = x\cdot 2^x$. What is $\dfrac{dx}{dy}$ at $x = 1$?`,
      r`$\dfrac{1}{2(1+\log 2)}$`,
      [[r`$2(1+\log 2)$`, r`That is $\frac{dy}{dx}$. The question asks the other way round.`], [r`$\dfrac{1}{1+\log 2}$`, r`You left out $y$ when you found $\frac{dy}{dx}$.`]],
      r`$\frac{1}{y}\frac{dy}{dx} = \frac{1}{x} + \log 2$. At $x=1$, $y = 2$.`
    )
  ),

  "cetdiff-product-chain-at-zero": teaching(
    r`At $x=0$ the product is 1, so the slope is the outer power times the sum of the numbers before $x$.`,
    step(
      r`Take $\log$ of $(x+1)(2x+1)(3x+1)$ and it becomes a sum. Each term $\log(kx+1)$ has derivative $\dfrac{k}{kx+1}$.`,
      r`What is the derivative of $\log(5x+1)$ at $x = 0$?`,
      r`5`,
      [[r`1`, r`The number before $x$ comes on top when you differentiate the inside.`], [r`0`, r`Differentiate first, and put $x = 0$ after that.`]],
      r`It is $\frac{5}{5x+1}$. Now put $x = 0$.`
    ),
    step(
      r`At $x = 0$ every bracket equals 1. So $y = 1$, and multiplying back changes nothing. The slope is just the numbers before $x$, added up.`,
      r`$y = (x+1)(4x+1)(6x+1)$. What is $\dfrac{dy}{dx}$ at $x = 0$?`,
      r`11`,
      [[r`24`, r`The $\log$ turned the product into a sum. Add the numbers.`], [r`0`, r`You put $x = 0$ too early. Differentiate first.`]],
      r`Add one term for each bracket. The first bracket has 1 before $x$.`
    ),
    step(
      r`If the whole product has a power $p$, then $\log y = p(\ldots)$. So the sum gets multiplied by $p$. At $x=0$, $y$ is still 1.`,
      r`$y = [(x+1)(2x+1)]^3$. What is $\dfrac{dy}{dx}$ at $x = 0$?`,
      r`9`,
      [[r`3`, r`That is the sum of the numbers. The power 3 is still waiting.`], [r`27`, r`The power does not go on the sum. It multiplies it.`]],
      r`The numbers before $x$ are 1 and 2. Then use the 3.`
    ),
    step(
      r`With $n$ brackets, the numbers are $1, 2, \ldots, n$. Their sum is $\dfrac{n(n+1)}{2}$. (If they are $1, 4, 9, \ldots$, add squares instead: $\dfrac{n(n+1)(2n+1)}{6}$.)`,
      r`$y = [(x+1)(2x+1)\cdots(nx+1)]^2$. What is $\dfrac{dy}{dx}$ at $x = 0$?`,
      r`$n(n+1)$`,
      [[r`$\dfrac{n(n+1)}{2}$`, r`This forgets the outer power.`], [r`$2n$`, r`The numbers before $x$ are not all 1.`]],
      r`Take the sum $1 + 2 + \ldots + n$ and multiply by the outer power.`
    )
  ),

  "cetdiff-change-of-base-log": teaching(
    r`Write $\log_a b$ as $\dfrac{\log b}{\log a}$ first, then differentiate.`,
    step(
      r`Our derivative rule is for plain $\log$, with base $e$. So change any other base: $\log_a b = \dfrac{\log b}{\log a}$. The base goes to the bottom.`,
      r`How do you write $\log_x 5$?`,
      r`$\dfrac{\log 5}{\log x}$`,
      [[r`$\dfrac{\log x}{\log 5}$`, r`This is upside down. The base goes to the bottom.`], [r`$\log 5 - \log x$`, r`That is $\log\frac{5}{x}$, not a change of base.`]],
      r`Here the base is $x$ and the number is 5.`
    ),
    step(
      r`If the base is a number, $\log a$ is just a constant at the bottom. So $\log_2 x = \dfrac{\log x}{\log 2}$, and its derivative is $\dfrac{1}{x\log 2}$.`,
      r`What is the derivative of $\log_5(x^2)$?`,
      r`$\dfrac{2}{x\log 5}$`,
      [[r`$\dfrac{2}{x}$`, r`You lost the $\log 5$ that sits at the bottom.`], [r`$\dfrac{2\log 5}{x}$`, r`The $\log 5$ stays at the bottom. It does not move up.`]],
      r`$\log_5 x^2 = \frac{2\log x}{\log 5}$.`
    ),
    step(
      r`A $\log$ of a $\log$ needs the chain rule: $\log(\log x)$ gives $\dfrac{1}{\log x}\cdot\dfrac{1}{x}$. An inner base adds only a constant: $\log(\log_5 x) = \log(\log x) - \log(\log 5)$.`,
      r`What is the derivative of $\log_7(\log_2 x)$?`,
      r`$\dfrac{1}{x\log x\,\log 7}$`,
      [[r`$\dfrac{1}{x\log x\,\log 7\,\log 2}$`, r`The part with $\log 2$ alone is a constant. Its derivative is 0.`], [r`$\dfrac{1}{x\log 2\,\log 7}$`, r`The outer $\log$ puts its whole inside, $\log_2 x$, at the bottom.`]],
      r`Write it as $\frac{\log(\log_2 x)}{\log 7}$. Then split $\log_2 x$ as $\frac{\log x}{\log 2}$.`
    ),
    step(
      r`If the base has $x$, write top over bottom and use $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$. Often the point makes $u = 0$, and then only $\dfrac{u'}{v}$ is left.`,
      r`$y = \log_x(\log x)$. What is $\dfrac{dy}{dx}$ at $x = e$?`,
      r`$\dfrac{1}{e}$`,
      [[r`0`, r`The value of $y$ is 0 there, but its slope need not be.`], [r`$e$`, r`The derivative of $\log x$ is $\frac{1}{x}$, not $x$.`]],
      r`$u = \log(\log x)$, $v = \log x$. At $e$: $v = 1$ and $u = 0$.`
    )
  ),

  "cetdiff-log-diff-sqrt-quotient": teaching(
    r`$\log$ gives $\frac12$ and a minus. Differentiate with $u'$ on top, then multiply by $y$.`,
    step(
      r`A root is the power $\frac12$, and dividing is minus. So for $y = \sqrt{\dfrac{1-u}{1+u}}$: $\log y = \frac12[\log(1-u) - \log(1+u)]$.`,
      r`$y = \sqrt{\dfrac{1+x}{1-x}}$. What is $\log y$?`,
      r`$\frac12[\log(1+x) - \log(1-x)]$`,
      [[r`$\frac12[\log(1-x) - \log(1+x)]$`, r`The order is flipped. The top of the fraction comes first.`], [r`$2[\log(1+x) - \log(1-x)]$`, r`A square root is power one half, not 2.`]],
      r`$\log y = \frac12\log\frac{\text{top}}{\text{bottom}}$. Check which is on top here.`
    ),
    step(
      r`Here $u$ can be something like $\sin^{-1}x$. So each term keeps $u'$ on top. In $\log(1-u)$, the inside has derivative $-u'$.`,
      r`What is the derivative of $\log(1 - \sin x)$?`,
      r`$\dfrac{-\cos x}{1-\sin x}$`,
      [[r`$\dfrac{\cos x}{1-\sin x}$`, r`The minus in front of $\sin x$ comes along.`], [r`$\dfrac{-1}{1-\sin x}$`, r`You treated $\sin x$ like $x$. Its own derivative is needed.`]],
      r`Derivative of the inside, over the inside. The inside is $1 - \sin x$.`
    ),
    step(
      r`Take $u = \sin^{-1}x$. At $x = 0$: $u = 0$, and $u' = \dfrac{1}{\sqrt{1-x^2}}$ is 1. So $y = 1$ too.`,
      r`$y = \sqrt{\dfrac{1+\sin^{-1}x}{1-\sin^{-1}x}}$. What is $\dfrac{dy}{dx}$ at $x = 0$?`,
      r`1`,
      [[r`$-1$`, r`That is for $1 - \sin^{-1}x$ on top. Check which is on top.`], [r`$\dfrac12$`, r`There are two terms inside the bracket. Both count.`]],
      r`$\frac1y\frac{dy}{dx} = \frac12\left[\frac{u'}{1+u} + \frac{u'}{1-u}\right]$.`
    )
  ),
};
