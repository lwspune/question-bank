import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

const tangent = {
  title: "A circle and the line that touches it",
  axes: true,
  ticks: false,
  points: { O: [0, 0], P: [3, 4], Q: [-0.2, 6.4], R: [6.2, 1.6] },
  names: { O: "", Q: "", R: "" },
  items: [
    { kind: "circle", center: "O", r: 5 },
    { kind: "segment", from: "Q", to: "R", label: "tangent", tone: "brand" },
    { kind: "segment", from: "O", to: "P", dash: true },
    { kind: "angle", at: "P", from: "O", to: "R" },
  ],
  check: ["OP = 5", "angle OPR = 90"],
};

/** MHT-CET Maths, Differentiation: Implicit Differentiation and Special Forms. */
export const TEACH: TeachSet = {
  "cetdiff-implicit-method": teaching(
    r`Differentiate both sides, give every $y$ term a $\frac{dy}{dx}$, then collect and solve.`,
    step(
      r`In an equation like $x^2 + y^2 = 25$, $y$ changes when $x$ changes. So by the chain rule, the derivative of $y^2$ is $2y\dfrac{dy}{dx}$.`,
      r`What is the derivative of $y^3$ with respect to $x$?`,
      r`$3y^2\dfrac{dy}{dx}$`,
      [[r`$3y^2$`, r`$y$ depends on $x$, so the chain rule adds one more factor.`], [r`$3x^2$`, r`$y$ is not the same as $x$. Keep it as $y$.`]],
      r`Do it like $x^3$, then multiply by the derivative of $y$.`
    ),
    step(
      r`For the circle, $2x + 2y\dfrac{dy}{dx} = 0$. Solving, $\dfrac{dy}{dx} = -\dfrac{x}{y}$. This is the slope of the tangent at the point $(x, y)$.`,
      r`What is the slope of the tangent to $x^2 + y^2 = 169$ at $(5, 12)$?`,
      r`$-\dfrac{5}{12}$`,
      [[r`$-\dfrac{12}{5}$`, r`You put $y$ on top. Solve the line with $\frac{dy}{dx}$ again.`], [r`$\dfrac{5}{12}$`, r`The $2x$ changes sign when it crosses to the other side.`]],
      r`Put $x = 5$ and $y = 12$ into the formula for $\frac{dy}{dx}$.`,
      tangent
    ),
    step(
      r`A term like $xy$ is a product: two things that both change. So its derivative has two parts, $y + x\dfrac{dy}{dx}$.`,
      r`What is the derivative of $x^2y$ with respect to $x$?`,
      r`$2xy + x^2\dfrac{dy}{dx}$`,
      [[r`$2x\dfrac{dy}{dx}$`, r`A product is not differentiated factor by factor at once.`], [r`$2xy + x^2$`, r`The part where you differentiate $y$ needs $\frac{dy}{dx}$.`]],
      r`Derivative of $x^2$ times $y$, plus $x^2$ times derivative of $y$.`
    ),
    step(
      r`Now put it together. Differentiate every term, including the number on the right (a number gives 0), then put in the point, then solve for $\dfrac{dy}{dx}$.`,
      r`$x^2 + xy + y^2 = 7$. What is $\dfrac{dy}{dx}$ at $(1, 2)$?`,
      r`$-\dfrac{4}{5}$`,
      [[r`$-\dfrac{2}{5}$`, r`The $xy$ term gives two parts. The part with $y$ alone is missing.`], [r`$\dfrac{4}{5}$`, r`Move the number to the other side and its sign changes.`]],
      r`$2x + y + x\frac{dy}{dx} + 2y\frac{dy}{dx} = 0$.`
    )
  ),

  "cetdiff-implicit-log-xy-relations": teaching(
    r`First find $y$ at the point. Then differentiate and put in both $x$ and $y$.`,
    step(
      r`When they ask for the slope at $x = 0$, you also need $y$. Get it from the equation itself. For $\log(x+y) = 2xy$: $\log y = 0$, so $y = 1$.`,
      r`$\log(x+y-2) = xy$. What is $y$ when $x = 0$?`,
      r`3`,
      [[r`2`, r`$\log$ of what gives 0? Not 0 itself.`], [r`1`, r`The inside is $y - 2$, not just $y$.`]],
      r`At $x=0$ you have $\log(y-2) = 0$.`
    ),
    step(
      r`Now differentiate. The derivative of $\log(x+y)$ is the derivative of the inside over the inside: $\dfrac{1 + \frac{dy}{dx}}{x+y}$.`,
      r`What is the derivative of $\log(x^2 + y)$?`,
      r`$\dfrac{2x + \frac{dy}{dx}}{x^2+y}$`,
      [[r`$\dfrac{1}{x^2+y}$`, r`The derivative of the inside is missing on top.`], [r`$\dfrac{2x + 1}{x^2+y}$`, r`The derivative of $y$ with respect to $x$ is not 1.`]],
      r`Differentiate $x^2$ and $y$ one by one.`
    ),
    step(
      r`Now put the point in. For $\log(x+y) = 2xy$ at $(0,1)$ the bottom $x+y$ is 1. The right side gives $2\left(y + x\dfrac{dy}{dx}\right)$. So $1 + \dfrac{dy}{dx} = 2(1 + 0)$, and the slope is 1.`,
      r`$\log(x+y) = 3xy$. What is $\dfrac{dy}{dx}$ at $x = 0$?`,
      r`2`,
      [[r`3`, r`The left side is $1 + \frac{dy}{dx}$ there. Do not forget the 1.`], [r`$-1$`, r`The right side is not 0. The product rule leaves $3y$.`]],
      r`First $y = 1$. Then $\frac{1}{1}\left(1+\frac{dy}{dx}\right) = 3\left(y + x\frac{dy}{dx}\right)$.`
    ),
    step(
      r`A shortcut. In $\log(x+y) = \sin(x+y)$, both sides depend only on $x+y$. Both derivatives carry $1 + \dfrac{dy}{dx}$, with different numbers in front. So $1 + \dfrac{dy}{dx}$ must be 0.`,
      r`$e^{x+y} = 5(x+y)$. What is $\dfrac{dy}{dx}$?`,
      r`$-1$`,
      [[r`1`, r`Set $1 + \frac{dy}{dx}$ to 0 and look at the sign.`], [r`0`, r`It is the whole of $x+y$ that stays fixed, not $y$.`]],
      r`Both sides give a number times $1 + \frac{dy}{dx}$.`
    )
  ),

  "cetdiff-implicit-exponential-relations": teaching(
    r`$y$ in a power: take $\log$ of both sides, then differentiate.`,
    step(
      r`When $y$ sits in a power, take $\log$ of both sides. The power comes down in front. From $x^y = e^{x-y}$ we get $y\log x = x - y$, as $\log e = 1$.`,
      r`$(2x)^y = e^x$. What do you get after taking $\log$?`,
      r`$y\log(2x) = x$`,
      [[r`$\log(2xy) = x$`, r`The power comes in front of the $\log$, not inside it.`], [r`$y\log(2x) = \log x$`, r`$\log e^x$ is just $x$.`]],
      r`Bring each power down in front of its $\log$.`
    ),
    step(
      r`Now $y\log x$ is a product of two changing things. Its derivative is $\dfrac{dy}{dx}\log x + \dfrac{y}{x}$. A $\log y$ changes too: its derivative is $\dfrac{1}{y}\dfrac{dy}{dx}$.`,
      r`What is the derivative of $x\log y$?`,
      r`$\log y + \dfrac{x}{y}\dfrac{dy}{dx}$`,
      [[r`$\log y + \dfrac{x}{y}$`, r`$y$ changes with $x$, so $\log y$ also brings a $\frac{dy}{dx}$.`], [r`$\dfrac{1}{y}\dfrac{dy}{dx}$`, r`A product needs the product rule: one factor at a time.`]],
      r`Derivative of $x$ times $\log y$, plus $x$ times derivative of $\log y$.`
    ),
    step(
      r`Often you can get $y$ alone from the logged line. Then the answer comes out clean. Take all the $y$ terms to one side and take $y$ out.`,
      r`$y\log x = 3x - y$. What is $y$?`,
      r`$\dfrac{3x}{1+\log x}$`,
      [[r`$\dfrac{3x}{\log x}$`, r`There are two $y$ terms. Bring both to the left.`], [r`$\dfrac{3x}{\log x - 1}$`, r`The $-y$ changes sign when it crosses over.`]],
      r`$y\log x + y = 3x$.`
    ),
    step(
      r`At a point, do not tidy up. Find $y$, differentiate, and put the numbers in. The derivative of $e^{xy}$ is $e^{xy}\left(y + x\dfrac{dy}{dx}\right)$.`,
      r`$y = e^{xy}$. What is $\dfrac{dy}{dx}$ at $x = 0$?`,
      r`1`,
      [[r`0`, r`At $x = 0$ the bracket still has $y$ in it.`], [r`$e$`, r`At $x = 0$ the power $xy$ is 0, not 1.`]],
      r`At $x = 0$: $y = e^0$. Then put both into the derivative.`
    )
  ),

  "cetdiff-tan-y-rational": teaching(
    r`Use $\sec^2 y = 1 + \tan^2 y$, or spot a $\tan$ formula and get $y$ directly.`,
    step(
      r`$y$ is inside $\tan$, so differentiate as it stands. The left side $\tan y$ gives $\sec^2 y\,\dfrac{dy}{dx}$.`,
      r`$\tan y = x^2$. What is $\dfrac{dy}{dx}$?`,
      r`$\dfrac{2x}{\sec^2 y}$`,
      [[r`$2x\sec^2 y$`, r`$\sec^2 y$ multiplies the slope, so to remove it you divide.`], [r`$2x$`, r`The left side is not just $\frac{dy}{dx}$. $\tan y$ has its own derivative.`]],
      r`$\sec^2 y\,\frac{dy}{dx} = 2x$.`
    ),
    step(
      r`To get rid of $y$, use $\sec^2 y = 1 + \tan^2 y$. Then put in what $\tan y$ is. For $\tan y = x^2$, this gives $1 + x^4$ at the bottom.`,
      r`$\tan y = 3x$. What is $\dfrac{dy}{dx}$?`,
      r`$\dfrac{3}{1+9x^2}$`,
      [[r`$\dfrac{3}{1+3x^2}$`, r`$\tan^2 y$ is the square of the whole of $3x$.`], [r`$\dfrac{3}{1+x^2}$`, r`$\tan y$ here is $3x$, not $x$.`]],
      r`$\frac{dy}{dx} = \frac{3}{1 + \tan^2 y}$.`
    ),
    step(
      r`Look for $\tan(A+B) = \dfrac{\tan A + \tan B}{1 - \tan A\tan B}$. If $\tan y = \dfrac{2x}{1-x^2}$, both tans are $x$. So $y = 2\tan^{-1}x$, where $\tan^{-1}x$ is the angle whose tan is $x$. Its derivative is $\dfrac{1}{1+x^2}$, so the slope is $\dfrac{2}{1+x^2}$.`,
      r`$\tan y = \dfrac{x+5}{1-5x}$. What is $\dfrac{dy}{dx}$?`,
      r`$\dfrac{1}{1+x^2}$`,
      [[r`$\dfrac{1}{1+(x+5)^2}$`, r`The bottom $1 - 5x$ is part of it. This is a sum of two angles.`], [r`$\dfrac{5}{1+25x^2}$`, r`5 is a fixed number here. Only one angle changes with $x$.`]],
      r`It matches $\tan(A+B)$ with $\tan A = x$ and $\tan B = 5$.`
    ),
    step(
      r`Another one is $\tan y = \dfrac{x\sin\alpha}{1 - x\cos\alpha}$. Differentiate, then use $1 + \tan^2 y$ as before. This gives $\dfrac{dy}{dx} = \dfrac{\sin\alpha}{x^2 - 2x\cos\alpha + 1}$.`,
      r`This slope is written as $\dfrac{m}{x^2 + 2nx + 1}$. What is $m^2 + n^2$?`,
      r`$1$`,
      [[r`$1 + 3\cos^2\alpha$`, r`You kept the 2 inside $n$. The form already has it in $2nx$.`], [r`$\sin\alpha + \cos^2\alpha$`, r`$m$ must be squared too.`]],
      r`Read $m$ from the top. Find $n$ by matching $2nx$ with the middle term.`
    )
  ),

  "cetdiff-prove-the-relation": teaching(
    r`Get $y$ alone first, differentiate, then square to remove the root.`,
    step(
      r`For $y^{1/m} + y^{-1/m} = 2x$, call $y^{1/m} = t$. Then $t + \dfrac1t = 2x$, so $t^2 - 2xt + 1 = 0$, with $t = x + \sqrt{x^2-1}$. Last, $y = t^m$.`,
      r`$y^{1/4} + y^{-1/4} = 2x$. What can $y$ be?`,
      r`$(x+\sqrt{x^2-1})^4$`,
      [[r`$(x+\sqrt{x^2-1})^{1/4}$`, r`Here $t$ is the fourth root of $y$. Go from $t$ back to $y$.`], [r`$(2x)^4$`, r`$2x$ is $t + \frac1t$, not $t$ alone.`]],
      r`$t = y^{1/4}$, so raise $t$ to a power to get $y$.`
    ),
    step(
      r`Differentiate $y = (x+\sqrt{x^2+1})^n$. Here $y'$ means $\dfrac{dy}{dx}$. The inside has derivative $1 + \dfrac{x}{\sqrt{x^2+1}} = \dfrac{x+\sqrt{x^2+1}}{\sqrt{x^2+1}}$, so the inside comes back and $y' = \dfrac{ny}{\sqrt{x^2+1}}$.`,
      r`$y = (x+\sqrt{x^2-1})^3$. What is $y'$?`,
      r`$\dfrac{3y}{\sqrt{x^2-1}}$`,
      [[r`$3y$`, r`The inside does come back, but with a root left at the bottom.`], [r`$3(x+\sqrt{x^2-1})^2$`, r`The chain rule still needs the derivative of the inside.`]],
      r`Do the same steps with a minus inside the root.`
    ),
    step(
      r`The thing to prove has no root. So square $y'$ and take the bottom across.`,
      r`$y' = \dfrac{5y}{\sqrt{x^2+4}}$. Which is true?`,
      r`$(x^2+4)(y')^2 = 25y^2$`,
      [[r`$(x^2+4)(y')^2 = 5y^2$`, r`The 5 must be squared too.`], [r`$(x^2+4)^2(y')^2 = 25y^2$`, r`Squaring the root removes it once. It does not square $x^2+4$.`]],
      r`Square both sides, then multiply by $x^2+4$.`
    ),
    step(
      r`Another kind: $x^2+y^2 = t + \frac1t$ and $x^4+y^4 = t^2 + \frac1{t^2}$. Square the first and take away the second. All $t$ goes, and $x^2y^2 = 1$. So an answer $-\dfrac{y}{x}$ can also be written $-\dfrac{1}{x^3y}$.`,
      r`$x^2y^2 = 1$. What is $\dfrac{dy}{dx}$?`,
      r`$-\dfrac{y}{x}$`,
      [[r`$\dfrac{y}{x}$`, r`The two terms add to 0, so one must cross over.`], [r`$-\dfrac{x}{y}$`, r`Solve for $y'$ again. You turned it over.`]],
      r`$2xy^2 + 2x^2y\,y' = 0$.`
    )
  ),

  "cetdiff-self-referential-infinite": teaching(
    r`The endless inside is $y$ again. Write the short equation, then differentiate.`,
    step(
      r`In $y = \sqrt{x + \sqrt{x + \sqrt{x + \cdots}}}$, look under the first root. After the first $x$ comes the same endless thing again. That is $y$. So $y = \sqrt{x+y}$.`,
      r`$y = \sqrt{\sin x + \sqrt{\sin x + \cdots}}$. What is it in short?`,
      r`$y = \sqrt{\sin x + y}$`,
      [[r`$y = \sqrt{\sin x} + y$`, r`The repeated part sits inside the first root.`], [r`$y = \sqrt{\sin x + 1}$`, r`The repeated part is the whole expression, not 1.`]],
      r`Cover the first $\sin x$ and its root sign. What is left?`
    ),
    step(
      r`Square first: $y^2 = x + y$. Then differentiate, writing $y'$ for $\dfrac{dy}{dx}$: $2y\,y' = 1 + y'$. So $y' = \dfrac{1}{2y-1}$.`,
      r`$y^2 = x^2 + y$. What is $y'$?`,
      r`$\dfrac{2x}{2y-1}$`,
      [[r`$\dfrac{2x}{2y}$`, r`The $y$ on the right also has a derivative.`], [r`$\dfrac{2x}{2y+1}$`, r`The $y'$ changes sign when you move it left.`]],
      r`$2y\,y' = 2x + y'$.`
    ),
    step(
      r`At a point, find $y$ from the short equation first. The root sign means $y$ is not negative.`,
      r`$y = \sqrt{6x + \sqrt{6x + \cdots}}$. What is $y'$ at $x = 1$?`,
      r`$\dfrac{6}{5}$`,
      [[r`$-\dfrac{6}{5}$`, r`You took the negative value of $y$. A root is not negative.`], [r`1`, r`The $y'$ on the right was left out.`]],
      r`$y^2 - y - 6 = 0$ gives $y$. Then use $2y\,y' = 6 + y'$.`
    ),
    step(
      r`A tower of powers works the same. In $y = x^{x^{x\cdots}}$ the power is $y$ itself: $y = x^y$. Take $\log$: $\log y = y\log x$. The derivative of $\log y$ is $\dfrac{y'}{y}$.`,
      r`Differentiate this. What is $y'$?`,
      r`$\dfrac{y^2}{x(1-y\log x)}$`,
      [[r`$\dfrac{y}{x(1-y\log x)}$`, r`The left side is $\frac{y'}{y}$. That $y$ must be cleared too.`], [r`$\dfrac{y^2}{x(1+y\log x)}$`, r`The $y'\log x$ changes sign when it moves left.`]],
      r`$\frac{y'}{y} = y'\log x + \frac{y}{x}$.`
    )
  ),

  "cetdiff-functional-equations": teaching(
    r`Find $f$ first: name the fixed numbers, or swap $x$ with $\frac1x$. Then differentiate.`,
    step(
      r`In $f(x) = x^3 + x^2 f'(1)$, the part $f'(1)$ looks strange, but it is just one fixed number. Differentiate it like any number in front.`,
      r`What is $f'(x)$ here?`,
      r`$3x^2 + 2x f'(1)$`,
      [[r`$3x^2$`, r`$f'(1)$ multiplies $x^2$, so that term does not vanish.`], [r`$3x^2 + 2x f''(1)$`, r`$f'(1)$ is a fixed number. Do not differentiate it.`]],
      r`Call $f'(1) = a$ and differentiate $x^3 + ax^2$.`
    ),
    step(
      r`Then put in the point and solve. Above, $f'(1) = 3 + 2f'(1)$, so $f'(1) = -3$. A number like $f''(2)$ is fixed too ($f''$ means differentiate twice). With two such numbers, make two equations.`,
      r`$f(x) = x^3 + x^2 f'(1) + x f''(2)$. Call these numbers $a$ and $b$. Which two equations are right?`,
      r`$a = 3+2a+b,\ b = 12+2a$`,
      [[r`$a = 3+2a,\ b = 12+2a$`, r`The term $bx$ still gives $b$ when you differentiate once.`], [r`$a = 3+2a+b,\ b = 12+2a+b$`, r`Differentiate twice: the term $bx$ becomes 0.`]],
      r`Write $f'(x)$ and $f''(x)$. Then put $x = 1$ in the first and $x = 2$ in the second.`
    ),
    step(
      r`Another kind has $f(x)$ and $f\left(\frac1x\right)$: two unknowns, one equation. Write $\frac1x$ in place of $x$ everywhere to get a second one.`,
      r`$2f(x) + f\left(\frac1x\right) = 3x$. What is the second equation?`,
      r`$2f\left(\frac1x\right) + f(x) = \dfrac{3}{x}$`,
      [[r`$2f(x) + f\left(\frac1x\right) = \dfrac{3}{x}$`, r`The left side must swap too.`], [r`$2f\left(\frac1x\right) + f(x) = 3x$`, r`The right side also has an $x$ to replace.`]],
      r`Every $x$ becomes $\frac1x$, and $\frac1x$ becomes $x$.`
    ),
    step(
      r`Now solve the pair for $f(x)$, like two equations in two unknowns. Then differentiate.`,
      r`$f(x) + 2f\left(\frac1x\right) = 3x$. What is $f'(1)$?`,
      r`$-3$`,
      [[r`1`, r`The derivative of $\frac1x$ has a minus.`], [r`3`, r`Check which equation you doubled. The sign of $f$ is flipped.`]],
      r`The second one is $f(\frac1x) + 2f(x) = \frac3x$. Double it and take away the first.`
    )
  ),
};
