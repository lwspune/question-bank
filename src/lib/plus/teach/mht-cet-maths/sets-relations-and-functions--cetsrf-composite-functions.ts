import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Sets, Relations and Functions: Composite Functions. */
export const TEACH: TeachSet = {
  "cetsrf-evaluate-a-composite-at-a-point": teaching(
    r`Work from the inside out, one function at a time, with numbers.`,
    step(
      r`$f(g(2))$, also written $(f \circ g)(2)$, is a chain. Work out the inside, $g(2)$, first. Then give that number to $f$.`,
      r`$f(x) = x^2 + 1$ and $g(x) = 3x$. What is $f(g(2))$?`,
      r`37`,
      [[r`15`, r`You ran $f$ first. The inner function goes first.`], [r`30`, r`You multiplied $f(2)$ by $g(2)$. A chain is not a product.`]],
      r`Find $g(2)$, then put it into $x^2 + 1$.`
    ),
    step(
      r`The order matters: $f(g(x))$ and $g(f(x))$ are usually different. $[x]$ means the greatest integer not more than $x$.`,
      r`$f(x) = x^2$, $g(x) = [x]$. What is $g(f(\frac{5}{2}))$?`,
      r`6`,
      [[r`4`, r`That is $f(g(\frac{5}{2}))$. Here the square comes first.`], [r`$\frac{25}{4}$`, r`Now apply $[\,]$ to the result.`]],
      r`Square $\frac{5}{2}$ first, then drop the part after the point.`
    ),
    step(
      r`For a long chain, carry just one number forward at each step. Do not build the full formula.`,
      r`$f(x) = x - 3$, $g(x) = x^2$. What is $f(g(f(1)))$?`,
      r`1`,
      [[r`4`, r`That is where you are after two functions. One more $f$ is left.`], [r`$-2$`, r`That is only $f(1)$. Now square it and apply $f$.`]],
      r`$f(1) = -2$. Square it, then take away 3.`
    ),
    step(
      r`Sometimes the inner function is the same number for every $x$, like $\sin^2 x + \cos^2 x$. Then the chain is just the outer function at that number.`,
      r`$f(x) = \sin^2 x + \cos^2 x$, $g(x) = 3x + 2$. What is $g(f(x))$?`,
      r`5`,
      [[r`$3x + 2$`, r`$g$ is fed $f(x)$, not $x$.`], [r`2`, r`$f(x)$ is 1, not 0.`]],
      r`What number is $\sin^2 x + \cos^2 x$ always?`
    )
  ),

  "cetsrf-composite-as-a-formula": teaching(
    r`Put the whole inner formula wherever the outer one has $x$, then tidy. Check if $f(f(x)) = x$.`,
    step(
      r`To get a formula for $f(g(x))$, write $f$ and put the whole of $g(x)$, in brackets, where $x$ stood.`,
      r`$f(x) = 3x + 1$, $g(x) = x^2 - 2$. What is $f(g(x))$?`,
      r`$3x^2 - 5$`,
      [[r`$(3x+1)^2 - 2$`, r`That is $g(f(x))$. The inside here is $g$.`], [r`$3x^2 - 1$`, r`The 3 multiplies the whole bracket, the $-2$ too.`]],
      r`$3(x^2 - 2) + 1$.`
    ),
    step(
      r`With fractions, put the inner fraction in, then multiply top and bottom by its denominator. It becomes one clean fraction.`,
      r`$g(u) = \dfrac{u}{u+1}$. What is $g(g(u))$?`,
      r`$\dfrac{u}{2u+1}$`,
      [[r`$\dfrac{u^2}{(u+1)^2}$`, r`That is $g(u)$ times $g(u)$. Put it inside instead.`], [r`$\dfrac{u}{u+2}$`, r`On the bottom, 1 becomes $u+1$ too. Then $u + u + 1$.`]],
      r`Top $\frac{u}{u+1}$, bottom $\frac{u}{u+1} + 1$. Multiply both by $u+1$.`
    ),
    step(
      r`Some functions undo themselves: $f(f(x)) = x$. For $f(x) = \dfrac{1-x}{1+x}$ this is true. Then any two $f$'s in a row cancel.`,
      r`For this $f$, what is $f(f(f(2)))$?`,
      r`$-\frac{1}{3}$`,
      [[r`2`, r`Two of the three cancel. One $f$ is still left.`], [r`$\frac{1}{3}$`, r`$1 - 2$ is $-1$. Keep the sign.`]],
      r`Pair up two of the $f$'s. How many are left over?`
    ),
    step(
      r`If $f(f(x)) = x$ for all $x$, compare both sides. With $f(x) = \dfrac{ax}{x+1}$ we get $f(f(x)) = \dfrac{a^2x}{(a+1)x + 1}$.`,
      r`Which $a$ makes this equal to $x$ for all $x$?`,
      r`$a = -1$`,
      [[r`$a = 1$`, r`Then the bottom is $2x + 1$, not 1.`], [r`$a = 1$ or $-1$`, r`$a^2 = 1$ is not enough. The $x$ on the bottom must also vanish.`]],
      r`The bottom must be 1 and the top must be $x$.`
    )
  ),

  "cetsrf-recover-f-from-a-composite": teaching(
    r`Write $f(g(x))$ using $g(x)$ only, or pick the $x$ that gives the number you need.`,
    step(
      r`You know $f(g(x))$ and $g$. Rewrite the result using only $g(x)$. Then call $g(x)$ just $x$. If $f(2x) = 4x^2 = (2x)^2$, then $f(x) = x^2$.`,
      r`$f(x+3) = x^2 + 6x + 10$. What is $f(x)$?`,
      r`$x^2 + 1$`,
      [[r`$x^2 + 6x + 10$`, r`That is $f(x+3)$. The input must be named $x$ alone.`], [r`$x^2 + 10$`, r`$(x+3)^2$ already has 9 inside it.`]],
      r`$x^2 + 6x + 10 = (x+3)^2 + 1$.`
    ),
    step(
      r`If only one value is asked, find the $x$ that makes the inside equal to it. Then put that $x$ on the right side.`,
      r`$f(1 + \sqrt{x}) = x + 2\sqrt{x} + 3$. What is $f(4)$?`,
      r`18`,
      [[r`11`, r`You put $x = 4$. The inside $1 + \sqrt{x}$ must be 4.`], [r`9`, r`9 is the $x$ you need. Now put it into the right side.`]],
      r`Solve $1 + \sqrt{x} = 4$ first.`
    ),
    step(
      r`If $g(f(x))$ is given and $f(2)$ is asked, put $x = 2$ at once. Then $f(2)$ is one unknown number $k$ in $g(k)$.`,
      r`$g(x) = x^2 + x$, $g(f(x)) = 4x^2 + 2x$ and $f(1) > 0$. What is $f(1)$?`,
      r`2`,
      [[r`6`, r`6 is $g(f(1))$, not $f(1)$. Call $f(1)$ by $k$.`], [r`3`, r`Check it: $3^2 + 3$ is 12, not 6.`]],
      r`Put $x = 1$ on the right side. Then $k^2 + k$ equals that number.`
    ),
    step(
      r`If $g(f(x))$ is a quadratic and $g$ is one too, $f$ is often linear. Try the choices, or find the $f$ that fits by completing the square.`,
      r`$g(x) = x^2 + 2x$ and $g(f(x)) = x^2 + 6x + 8$. Which $f(x)$ fits?`,
      r`$x + 2$`,
      [[r`$x + 3$`, r`It gives $x^2 + 8x + 15$. Check the middle term.`], [r`$x + 4$`, r`It gives $x^2 + 10x + 24$. That is too big.`]],
      r`Add 1 to both: $(f+1)^2 = x^2 + 6x + 9$.`
    )
  ),

  "cetsrf-log-functional-identities": teaching(
    r`Work out $1-u$ and $1+u$ apart. A power comes out of a log. In other rules, put in a clever value. $f(-x) = f(x)$ means even.`,
    step(
      r`Take $f(x) = \log\dfrac{1-x}{1+x}$ and $u = \dfrac{2x}{1+x^2}$. To find $f(u)$, work out $1-u$ and $1+u$ one at a time, over $1+x^2$.`,
      r`What is $1 - u$?`,
      r`$\dfrac{(1-x)^2}{1+x^2}$`,
      [[r`$\dfrac{1-2x}{1+x^2}$`, r`The 1 must become $\frac{1+x^2}{1+x^2}$, so $x^2$ stays on top.`], [r`$\dfrac{(1+x)^2}{1+x^2}$`, r`That is $1 + u$. Here you take $u$ away.`]],
      r`The top is $1 + x^2 - 2x$.`
    ),
    step(
      r`Also $1+u = \dfrac{(1+x)^2}{1+x^2}$. Dividing, the bottoms cancel and leave $\left(\dfrac{1-x}{1+x}\right)^2$. A power comes out in front of a log.`,
      r`So what is $f(u)$?`,
      r`$2f(x)$`,
      [[r`$(f(x))^2$`, r`The square is inside the log, so it comes out as a multiplier.`], [r`$-2f(x)$`, r`That is the ratio turned upside down. $1-x$ is still on top.`]],
      r`$f(u)$ is the log of that square. Where does a power go in a log?`
    ),
    step(
      r`If a rule has $f(x)$ and $f(1-x)$, write it again with $1-x$ in place of $x$. Now you have two equations. Solve them for $f(x)$.`,
      r`$f(x) + 2f(1-x) = 3x$. What is $f(x)$?`,
      r`$2 - 3x$`,
      [[r`$x$`, r`$f(1-x)$ is not the same as $f(x)$.`], [r`$3x - 1$`, r`That is $f(1-x)$. Solve for the other one.`]],
      r`The second one is $f(1-x) + 2f(x) = 3 - 3x$. Double it and take away the first.`
    ),
    step(
      r`For a rule like $f(x-y) + f(x+y) = 2f(x)f(y)$, put $x = 0$. It links $f(-y)$ with $f(y)$.`,
      r`If $f(0) = 1$, what is $f(-y)$?`,
      r`$f(y)$`,
      [[r`$-f(y)$`, r`The left side is $f(-y) + f(y)$, and the right is $2f(y)$.`], [r`$2f(y)$`, r`Take the $f(y)$ on the left across.`]],
      r`$f(-y) + f(y) = 2 \times 1 \times f(y)$.`
    )
  ),
};
