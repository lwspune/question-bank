import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

const parabola = {
  title: "A curve drawn by a moving point, with its tangent",
  axes: true,
  ticks: false,
  points: { P: [1, 2], Q: [-0.5, 0.5], R: [2.8, 3.8] },
  names: { P: "point at t", Q: "", R: "" },
  items: [
    { kind: "curve", f: "2*sqrt(x)", x: [0, 3.5], tone: "brand" },
    { kind: "curve", f: "-2*sqrt(x)", x: [0, 3.5], tone: "brand" },
    { kind: "segment", from: "Q", to: "R", label: "tangent", tone: "amber" },
  ],
};

const flat = {
  title: "Slope 0 everywhere: the graph stays level",
  axes: true,
  ticks: false,
  points: { A: [1, 2], B: [4, 2] },
  names: { A: "", B: "" },
  items: [{ kind: "line", through: ["A", "B"], label: "y = E(x)", tone: "brand" }],
};

/** MHT-CET Maths, Differentiation: Parametric Differentiation, Second Derivatives and Proving Relations. */
export const TEACH: TeachSet = {
  "cetdiff-parametric-first-derivative": teaching(
    r`$\dfrac{dy}{dx} = \dfrac{dy/dt}{dx/dt}$. $y$ on top.`,
    step(
      r`Here $x$ and $y$ both depend on a third letter $t$. $y$ changes at the rate $\dfrac{dy}{dt}$ and $x$ at the rate $\dfrac{dx}{dt}$. The slope is the first over the second.`,
      r`$x = t^3$ and $y = t^2$. What is $\dfrac{dy}{dx}$?`,
      r`$\dfrac{2}{3t}$`,
      [[r`$\dfrac{3t}{2}$`, r`That is $x$ over $y$. The $y$ rate goes on top.`], [r`$6t^3$`, r`You multiplied the two rates. Divide them.`]],
      r`Find $\frac{dx}{dt}$ and $\frac{dy}{dt}$ first.`,
      parabola
    ),
    step(
      r`The answer may keep $t$ or $\theta$. If a value is given, put it in at the end.`,
      r`$x = 3\cos\theta$, $y = 2\sin\theta$. What is $\dfrac{dy}{dx}$ at $\theta = 45^\circ$?`,
      r`$-\dfrac23$`,
      [[r`$\dfrac23$`, r`The derivative of $\cos\theta$ has a minus.`], [r`$-\dfrac32$`, r`The $y$ rate goes on top.`]],
      r`$\frac{dx}{d\theta} = -3\sin\theta$ and $\frac{dy}{d\theta} = 2\cos\theta$.`
    ),
    step(
      r`With powers like $x = e^{t^2}$, the rate is $\dfrac{dx}{dt} = 2t\,x$. The same $x$ comes back, so the answer can be written with $x$ and $y$.`,
      r`$x = e^{2t}$, $y = e^{-5t}$. What is $\dfrac{dy}{dx}$?`,
      r`$-\dfrac{5y}{2x}$`,
      [[r`$\dfrac{5y}{2x}$`, r`The power $-5t$ gives a minus.`], [r`$-\dfrac{2x}{5y}$`, r`That is upside down.`]],
      r`$\frac{dy}{dt} = -5y$ and $\frac{dx}{dt} = 2x$.`
    )
  ),

  "cetdiff-parametric-second-derivative": teaching(
    r`Differentiate $\dfrac{dy}{dx}$ by $t$, then divide by $\dfrac{dx}{dt}$ again.`,
    step(
      r`For the second derivative, take $\dfrac{dy}{dx}$ (it has $t$ in it), differentiate by $t$, and divide by $\dfrac{dx}{dt}$ once more.`,
      r`$x = t^2$, $y = t^4$. What is $\dfrac{d^2y}{dx^2}$?`,
      r`2`,
      [[r`$4t$`, r`That is the rate against $t$. Still divide by $\frac{dx}{dt}$.`], [r`$6t^2$`, r`Do not divide the two second derivatives. Start with $\frac{dy}{dx}$.`]],
      r`$\frac{dy}{dx} = \frac{4t^3}{2t}$. Simplify first.`
    ),
    step(
      r`Simplify $\dfrac{dy}{dx}$ before you differentiate it. If $t$ is at the bottom, differentiating brings a minus.`,
      r`$x = t^2$, $y = 2t$. What is $\dfrac{d^2y}{dx^2}$?`,
      r`$-\dfrac{1}{2t^3}$`,
      [[r`$-\dfrac{1}{t^2}$`, r`That is the rate against $t$. Divide by $\frac{dx}{dt}$ too.`], [r`$0$`, r`$\frac{d^2y}{dt^2} = 0$ does not decide it. Use $\frac{dy}{dx}$.`]],
      r`$\frac{dy}{dx} = \frac1t$. Now go on.`
    ),
    step(
      r`When $y$ is given in $x$: $\dfrac{dx}{dy} = \dfrac{1}{y'}$. To differentiate this by $y$, differentiate by $x$, then divide by $y'$. So $\dfrac{d^2x}{dy^2} = -\dfrac{y''}{(y')^3}$.`,
      r`$y = x^3$. What is $\dfrac{d^2x}{dy^2}$?`,
      r`$-\dfrac{2}{9x^5}$`,
      [[r`$\dfrac{1}{6x}$`, r`It is not just $\frac{d^2y}{dx^2}$ turned over.`], [r`$-\dfrac{2}{3x^3}$`, r`The bottom has the cube of $y'$, not the square.`]],
      r`$y' = 3x^2$ and $y'' = 6x$.`
    ),
    step(
      r`Some questions say $\dfrac{d^2x/dy^2}{(dx/dy)^n}$ is a fixed number. Find both in $t$, then match the powers of $t$.`,
      r`$x = 2t$, $y = t^2$. This ratio is a fixed number. What is $n$?`,
      r`3`,
      [[r`2`, r`To differentiate by $y$, you must also divide by $\frac{dy}{dt}$.`], [r`1`, r`The rate $\frac{dy}{dt}$ divides. It does not multiply.`]],
      r`$\frac{dx}{dy} = \frac1t$. Differentiate by $t$, then divide by $2t$.`
    )
  ),

  "cetdiff-higher-order-relations": teaching(
    r`Differentiate twice, then look for $y$ again.`,
    step(
      r`For $y = A\cos nx + B\sin nx$, each derivative brings out $n$. After two, you get $y'' = -n^2y$.`,
      r`$y = 3\cos4x + \sin4x$. What is $y''$?`,
      r`$-16y$`,
      [[r`$16y$`, r`Two derivatives of $\cos$ or $\sin$ bring a minus.`], [r`$-4y$`, r`The 4 comes out once for each derivative.`]],
      r`Here $n = 4$.`
    ),
    step(
      r`For $y = ax^{n+1} + bx^{-n}$, both parts give the same number after two derivatives: $x^2y'' = n(n+1)y$.`,
      r`$y = 5x^3 + 2x^{-2}$. What is $x^2y''$?`,
      r`$6y$`,
      [[r`$12y$`, r`Here $n+1 = 3$. Find $n$ first.`], [r`$3y$`, r`Check the number for the first part: differentiate $x^3$ twice.`]],
      r`$x^{3}$ is $x^{n+1}$, so find $n$.`
    ),
    step(
      r`In a determinant, if $x$ is in only one row, differentiate just that row. The other rows stay as they are.`,
      r`The row with $x$ is $x^2, \sin x, e^x$. What is this row in $f''(x)$?`,
      r`$2,\ -\sin x,\ e^x$`,
      [[r`$2x,\ \cos x,\ e^x$`, r`That is only the first derivative.`], [r`$2,\ \sin x,\ e^x$`, r`$\sin$ turns into $\cos$, then $\cos$ turns into a minus.`]],
      r`Differentiate each entry twice.`
    ),
    step(
      r`To test a relation, try the easiest function of that family. For $\dfrac{ax+b}{cx+d}$, try $y = \dfrac1x$.`,
      r`$y = \dfrac1x$. What is $\dfrac{2y'\,y'''}{(y'')^2}$?`,
      r`3`,
      [[r`6`, r`Square the whole of $y''$.`], [r`$-3$`, r`Two minus signs multiply to plus.`]],
      r`$y' = -x^{-2}$, $y'' = 2x^{-3}$, $y''' = -6x^{-4}$.`
    )
  ),

  "cetdiff-show-expression-constant": teaching(
    r`Derivative 0 means the value never changes.`,
    step(
      r`A slope of 0 everywhere means the graph is level. So the value at one point is the value at every point.`,
      r`$E'(x) = 0$ for all $x$ and $E(3) = 5$. What is $E(10)$?`,
      r`5`,
      [[r`0`, r`The slope is 0, not the value.`], [r`12`, r`The value does not go up when the slope is 0.`]],
      r`The graph does not go up or down.`,
      flat
    ),
    step(
      r`To show that $h = f^2 + g^2$ stays fixed, differentiate and use what is given. Say $g = f'$ and $f'' = -f$. Then $g'$ is $f''$.`,
      r`What does $h' = 2ff' + 2gg'$ become?`,
      r`$2fg - 2gf$`,
      [[r`$2fg + 2gf$`, r`The sign of $f'' = -f$ is missing.`], [r`$2f^2 - 2g^2$`, r`$f'$ is $g$, not $f$.`]],
      r`Put $f' = g$ and $g' = -f$.`
    ),
    step(
      r`So $h' = 2fg - 2gf = 0$ and $h$ stays fixed. In the same way, if $f'' = g''$, then $f' - g'$ has slope 0. So $f' - g'$ is fixed, and $f - g$ changes at that steady rate.`,
      r`$f'' = g''$, $f'(1) = 5$, $g'(1) = 2$. What is $f'(7) - g'(7)$?`,
      r`3`,
      [[r`0`, r`The two slopes differ by a fixed amount, not by zero.`], [r`18`, r`The slope difference itself does not grow with $x$.`]],
      r`Find $f' - g'$ at $x = 1$.`
    ),
    step(
      r`Then for $f - g$, start from the known value and add the rate times the gap in $x$.`,
      r`$f' - g' = 3$ and $f(2) - g(2) = 5$. What is $f(6) - g(6)$?`,
      r`17`,
      [[r`5`, r`$f - g$ stays fixed only if its slope is 0.`], [r`23`, r`Use the gap from 2 to 6, not 6 itself.`]],
      r`From 2 to 6 is 4 steps, each adding 3.`
    )
  ),

  "cetdiff-nth-derivative-standard-results": teaching(
    r`Differentiate a few times, see the pattern, then jump to $n$.`,
    step(
      r`For $y = \dfrac{1}{3x+5}$: $y' = \dfrac{-3}{(3x+5)^2}$ and $y'' = \dfrac{2\cdot 9}{(3x+5)^3}$. Each time the power goes up and a new number comes out.`,
      r`What is $y'''$?`,
      r`$\dfrac{-162}{(3x+5)^4}$`,
      [[r`$\dfrac{-27}{(3x+5)^4}$`, r`The power that came down, 2 then 3, also multiplies.`], [r`$\dfrac{162}{(3x+5)^4}$`, r`The sign flips each time.`]],
      r`Multiply $y''$ by $-3$ and by $3$.`
    ),
    step(
      r`So for $\dfrac{1}{ax+b}$, the $n$th derivative is $\dfrac{(-1)^n\,n!\,a^n}{(ax+b)^{n+1}}$. Here $n!$ means $1\times2\times3\times\dots\times n$.`,
      r`What is the 9th derivative of $\dfrac{1}{2x+1}$?`,
      r`$\dfrac{-9!\,2^9}{(2x+1)^{10}}$`,
      [[r`$\dfrac{9!\,2^9}{(2x+1)^{10}}$`, r`$(-1)^9$ is not $+1$.`], [r`$\dfrac{-9!\,2^9}{(2x+1)^{9}}$`, r`The bottom power is one more than $n$.`]],
      r`Put $n = 9$ and $a = 2$.`
    ),
    step(
      r`$\sin(ax+b)$ moves ahead by $\dfrac\pi2$ each time and gains an $a$: $a^n\sin\left(ax+b+\dfrac{n\pi}{2}\right)$. Four steps bring $\sin$ back.`,
      r`What is the 4th derivative of $\sin 3x$?`,
      r`$81\sin 3x$`,
      [[r`$12\sin 3x$`, r`3 multiplies itself each time. It is not added.`], [r`$\sin 3x$`, r`Each derivative also brings out a 3.`]],
      r`$a = 3$, $n = 4$.`
    ),
    step(
      r`For $x^m$, the power drops by one each time and comes in front. Also $e^{ax}$ just gains $a^n$.`,
      r`What is the 3rd derivative of $x^5$?`,
      r`$60x^2$`,
      [[r`$20x^3$`, r`That is only two derivatives.`], [r`$60x^3$`, r`The power drops three times.`]],
      r`$5x^4$, then $20x^3$, then once more.`
    )
  ),
};
