import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Sets, Relations and Functions: Inverse Functions. */
export const TEACH: TeachSet = {
  "cetsrf-inverse-of-a-linear-fractional-function": teaching(
    r`Solve $y = f(x)$ for $x$. Shortcut: swap $a$ and $d$, change the signs of $b$ and $c$.`,
    step(
      r`The inverse undoes $f$. If $f$ takes 2 to 7, then $f^{-1}$ takes 7 back to 2. So to find $f^{-1}(7)$, solve $f(x) = 7$.`,
      r`$f(x) = \dfrac{x+6}{x+1}$. What is $f^{-1}(2)$?`,
      r`4`,
      [[r`$\frac{3}{8}$`, r`That is 1 divided by $f(2)$. The inverse is not 1 divided by $f$.`], [r`$\frac{8}{3}$`, r`That is $f(2)$. Here 2 is the output, so solve $f(x) = 2$.`]],
      r`Solve $\dfrac{x+6}{x+1} = 2$.`
    ),
    step(
      r`For a formula, do the same with $y$. Write $y = f(x)$, multiply across, bring all the $x$ terms to one side, take $x$ out and divide.`,
      r`$f(x) = \dfrac{x+1}{x-2}$. What is $f^{-1}(x)$?`,
      r`$\dfrac{2x+1}{x-1}$`,
      [[r`$\dfrac{x-2}{x+1}$`, r`That is 1 divided by $f$, not the inverse.`], [r`$\dfrac{2x+1}{x+1}$`, r`$xy - x = x(y-1)$. Check the sign on the bottom.`]],
      r`Start with $y(x - 2) = x + 1$. Open the bracket and collect the $x$ terms.`
    ),
    step(
      r`The same work for any $\dfrac{ax+b}{cx+d}$ gives a shortcut: $f^{-1}(x) = \dfrac{dx-b}{-cx+a}$. So $a$ and $d$ change places, and $b$ and $c$ change sign.`,
      r`What is the inverse of $\dfrac{3x+2}{x-5}$?`,
      r`$\dfrac{5x+2}{x-3}$`,
      [[r`$\dfrac{-5x-2}{x+3}$`, r`$c$ changes sign too, so the bottom is $-x + 3$.`], [r`$\dfrac{x-5}{3x+2}$`, r`That turns the fraction over. Swap only $a$ and $d$.`]],
      r`Here $a = 3$, $b = 2$, $c = 1$, $d = -5$.`
    ),
    step(
      r`The inverse is not defined where its bottom $-cx + a$ is 0, that is at $x = \dfrac{a}{c}$. It is the one value $f$ never gives.`,
      r`Where is the inverse of $\dfrac{4x+1}{2x-3}$ not defined?`,
      r`$x = 2$`,
      [[r`$x = \frac{3}{2}$`, r`That is where $f$ itself is not defined.`], [r`$x = -\frac{1}{4}$`, r`That is where $f$ gives 0. It is not the gap in the inverse.`]],
      r`Read $a$ and $c$, the numbers in front of $x$. Then solve $-cx + a = 0$.`
    )
  ),

  "cetsrf-self-inverse-condition": teaching(
    r`Own inverse means $f(f(x)) = x$. For $\dfrac{ax+b}{cx+d}$, use $a + d = 0$.`,
    step(
      r`A function is its own inverse if doing it twice brings you back: $f(f(x)) = x$. For example $\dfrac{1}{x}$: turn over twice and you are back.`,
      r`Which of these is its own inverse?`,
      r`$5 - x$`,
      [[r`$x - 5$`, r`Doing it twice gives $x - 10$.`], [r`$5x$`, r`Doing it twice gives $25x$.`]],
      r`Apply each one twice to the number 1.`
    ),
    step(
      r`For $\dfrac{ax+b}{cx+d}$ the inverse is $\dfrac{dx-b}{-cx+a}$. The two are the same when $d = -a$, that is $a + d = 0$.`,
      r`For which $k$ is $\dfrac{4x+1}{2x+k}$ its own inverse?`,
      r`$k = -4$`,
      [[r`$k = 4$`, r`The sum of the two numbers must be 0, not equal numbers.`], [r`$k = -2$`, r`$a$ is the number in front of $x$ on top, and $d$ is the last number below.`]],
      r`Here $d$ is $k$. Find $a$, then make $a + d$ equal 0.`
    ),
    step(
      r`If the terms are in another order, first put the $x$ term before the number, on top and bottom. Then read $a$ and $d$.`,
      r`For which $k$ is $\dfrac{k-2x}{x+k}$ its own inverse?`,
      r`$k = 2$`,
      [[r`$k = -2$`, r`Check $a + d$: $-2$ and $-2$ make $-4$, not 0.`], [r`$k = 0$`, r`Then $a + d$ would be $-2$, not 0.`]],
      r`Write the top as $-2x + k$. Then $a = -2$ and $d = k$.`
    )
  ),

  "cetsrf-inverse-with-a-root-choose-the-branch": teaching(
    r`Solve for $x$, then keep the sign of the root that lands in the domain of $f$.`,
    step(
      r`Solving $y = x^2 + 3$ gives $x = \pm\sqrt{y-3}$. A function can give only one answer. The domain of $f$ (the $x$ it allows) tells you which sign: for $x \geq 0$ take plus.`,
      r`$f(x) = x^2 - 4$ with $x \leq 0$. What is $f^{-1}(x)$?`,
      r`$-\sqrt{x+4}$`,
      [[r`$\sqrt{x+4}$`, r`The inverse must give back an $x$ that is 0 or less.`], [r`$-\sqrt{x-4}$`, r`Solve $y = x^2 - 4$ again: the 4 moves with a plus.`]],
      r`$x^2 = y + 4$. Which sign fits $x \leq 0$?`
    ),
    step(
      r`$f \circ g$ means $f(g(x))$. For $(f \circ g)^{-1}$, first build $f(g(x))$ as one formula. Then invert that formula. This avoids mixing up the order.`,
      r`$f(x) = 2x+5$, $g(x) = x^2+1$, $x \geq 0$. What is $(f \circ g)^{-1}(x)$?`,
      r`$\sqrt{\dfrac{x-7}{2}}$`,
      [[r`$\dfrac{x-7}{2}$`, r`That gives $x^2$. Take the root too.`], [r`$\sqrt{\dfrac{x}{2}-7}$`, r`Take the 7 away first. Then divide all that is left by 2.`]],
      r`$f(g(x)) = 2x^2 + 7$.`
    ),
    step(
      r`If only a number is asked, do not find the formula. To get $h^{-1}(23)$, solve $h(x) = 23$.`,
      r`$h(x) = 2x^3 + 7$. What is $h^{-1}(23)$?`,
      r`2`,
      [[r`8`, r`8 is $x^3$. Take the cube root.`], [r`$\sqrt[3]{15}$`, r`Take 7 away from 23. Do not add it.`]],
      r`$2x^3 = 16$.`
    ),
    step(
      r`$y = x + \dfrac{1}{x}$ becomes $x^2 - yx + 1 = 0$, with two roots. For $x \geq 1$ keep the bigger root, the one with plus.`,
      r`For $x \geq 1$, $f(x) = x + \dfrac{1}{x}$. What is $f^{-1}(\frac{5}{2})$?`,
      r`2`,
      [[r`$\frac{1}{2}$`, r`It solves the equation, but it is less than 1.`], [r`$\frac{29}{10}$`, r`That is $f(\frac{5}{2})$. The inverse goes the other way.`]],
      r`Solve $x + \frac{1}{x} = \frac{5}{2}$ and keep the root that is 1 or more.`
    )
  ),

  "cetsrf-solve-f-equals-f-inverse": teaching(
    r`If $f$ only goes up, solve $f(x) = x$, then keep the $x$ in the domain.`,
    step(
      r`The graph of $f^{-1}$ is the mirror image of $f$ in the line $y = x$, as the two swap input and output.`,
      r`The point $(2, 7)$ is on $f$. Which point is on $f^{-1}$?`,
      r`$(7, 2)$`,
      [[r`$(-2, -7)$`, r`The signs do not change. Input and output change places.`], [r`$(2, \frac{1}{7})$`, r`The inverse is not 1 divided by $f$.`]],
      r`$f$ takes 2 to 7. What does $f^{-1}$ take to 2?`
    ),
    step(
      r`$f$ goes up means a bigger $x$ gives a bigger $f(x)$. Then the curve and its mirror image can meet only on the line $y = x$. So you need not find $f^{-1}$ at all.`,
      r`$f(x) = 3x - 4$ goes up. Where is $f(x) = f^{-1}(x)$?`,
      r`$x = 2$`,
      [[r`$x = \frac{4}{3}$`, r`That is where $f(x) = 0$. The meeting is on $y = x$.`], [r`$x = 1$`, r`That solves $f(x) = -x$. Check the line you need.`]],
      r`On the line $y = x$, the output equals the input.`,
      { title: "A curve and its mirror image", axes: true, y: [-0.3, 2], items: [{ kind: "curve", f: "x^2", x: [0, 1.4], tone: "brand" }, { kind: "curve", f: "sqrt(x)", x: [0, 1.8], tone: "amber" }, { kind: "segment", from: [0, 0], to: [1.8, 1.8], label: "y = x", dash: true, tone: "muted" }] }
    ),
    step(
      r`After solving $f(x) = x$, throw away any root outside the domain.`,
      r`$f(x) = x^2 - 2$ with $x \geq 0$. Where is $f(x) = f^{-1}(x)$?`,
      r`$x = 2$`,
      [[r`$x = 2$ and $x = -1$`, r`$-1$ is not allowed, since $x \geq 0$.`], [r`$x = \sqrt{2}$`, r`That solves $f(x) = 0$. Solve $f(x) = x$.`]],
      r`Solve $x^2 - x - 2 = 0$ and look at the signs.`
    ),
    step(
      r`This shortcut needs $f$ to go up. If $f$ goes down, check it directly: find $f^{-1}$ and compare.`,
      r`$f(x) = 5 - x$. For how many real $x$ is $f(x) = f^{-1}(x)$?`,
      r`Every real $x$`,
      [[r`Only one`, r`That is what $f(x) = x$ gives. Here $f$ goes down.`], [r`None`, r`Find $f^{-1}$ first and compare it with $f$.`]],
      r`Solve $y = 5 - x$ for $x$.`
    )
  ),
};
