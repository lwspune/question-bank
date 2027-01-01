import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Differential Equations: Variable-Separable Differential Equations. */
export const TEACH: TeachSet = {
  "cetde-separate-integrate": teaching(
    r`Put $y$ with $dy$ and $x$ with $dx$, integrate both sides, add one $c$.`,
    step(
      r`If the right side is an $x$ part times a $y$ part, move each to its own side. $\frac{dy}{dx} = \frac{x}{y}$ becomes $y\,dy = x\,dx$.`,
      r`Separate $\dfrac{dy}{dx} = x^2y$.`,
      r`$\dfrac{dy}{y} = x^2\,dx$`,
      [[r`$y\,dy = x^2\,dx$`, r`$y$ is multiplying on the right, so you must divide by it.`], [r`$dy = x^2y\,dx$`, r`$y$ is still on the $x$ side. It is not separated yet.`]],
      r`Divide both sides by $y$, then multiply by $dx$.`
    ),
    step(
      r`Now integrate each side on its own. Write just one constant for the whole equation. $y\,dy = x\,dx$ gives $y^2 = x^2 + c$.`,
      r`What does $y\,dy = 3x^2\,dx$ give?`,
      r`$y^2 = 2x^3 + c$`,
      [[r`$y^2 = x^3 + c$`, r`The left side is $\frac{y^2}{2}$. Multiply the whole equation by 2.`], [r`$y = x^3 + c$`, r`$y\,dy$ integrates to $\frac{y^2}{2}$, not to $y$.`]],
      r`First get $\frac{y^2}{2} = x^3 + c_1$.`
    ),
    step(
      r`A sum of $x$ and $y$ cannot be split like this. Look for a product, sometimes after taking out a common factor.`,
      r`Which one can be separated?`,
      r`$\dfrac{dy}{dx} = xy + x$`,
      [[r`$\dfrac{dy}{dx} = x + y$`, r`This is a sum with nothing common to take out.`], [r`$\dfrac{dy}{dx} = xy + 1$`, r`The 1 has no $x$ or $y$, so it does not factor.`]],
      r`Which right side can be written as $(\ldots x) \times (\ldots y)$?`
    ),
    step(
      r`One shape comes again and again: $\frac{dy}{dx} = ky$. Here $\frac{dy}{y} = k\,dx$, so $\log y = kx + c_1$, that is $y = ce^{kx}$ (here $c$ is $e^{c_1}$). So $y$ changes at $k$ times its own size.`,
      r`$f'(x) = 2f(x)$ and $f(0) = 5$. What is $f(x)$?`,
      r`$5e^{2x}$`,
      [[r`$e^{2x} + 4$`, r`The constant multiplies $e^{2x}$. It is not added.`], [r`$2e^{5x}$`, r`Check the start: at $x = 0$ this gives 2, not 5.`]],
      r`Start with $f(x) = ce^{2x}$ and put $x = 0$.`
    )
  ),

  "cetde-separable-basic": teaching(
    r`Factor, separate, integrate. With logs, write the constant as $\log c$.`,
    step(
      r`Three integrals do most of the work: $\int \frac{dy}{y} = \log y$, $\int y\,dy = \frac{y^2}{2}$ and $\int \frac{dx}{x^2} = -\frac{1}{x}$.`,
      r`What does $y\,dy = \dfrac{dx}{x^2}$ give?`,
      r`$\dfrac{y^2}{2} = -\dfrac{1}{x} + c$`,
      [[r`$\dfrac{y^2}{2} = \dfrac{1}{x} + c$`, r`The integral of $\frac{1}{x^2}$ has a minus sign.`], [r`$\dfrac{y^2}{2} = \log x^2 + c$`, r`Only $\frac{1}{x}$ integrates to a log, not $\frac{1}{x^2}$.`]],
      r`Write $\frac{1}{x^2}$ as $x^{-2}$ and integrate.`
    ),
    step(
      r`When both sides give logs, write the constant as $\log c$. From $\log y = 2\log x + \log c$ you get $y = cx^2$, because $2\log x = \log x^2$ and adding logs multiplies.`,
      r`Solve $x\,\dfrac{dy}{dx} = 3y$.`,
      r`$y = cx^3$`,
      [[r`$y = x^3 + c$`, r`$\log c$ joins by multiplying, not by adding.`], [r`$y = 3cx$`, r`$3\log x$ is $\log x^3$, not $\log 3x$.`]],
      r`Separate: $\frac{dy}{y} = 3\,\frac{dx}{x}$.`,
      { title: "The family y = cx²", axes: { ticks: false }, y: [-6, 6], items: [{ kind: "curve", f: "0.5*x^2", x: [-3, 3] }, { kind: "curve", f: "1.2*x^2", x: [-2.2, 2.2] }, { kind: "curve", f: "-0.5*x^2", x: [-3, 3] }] }
    ),
    step(
      r`A bracket can stay together. For $2x\,\frac{dy}{dx} = y + 3$, write $\frac{2\,dy}{y + 3} = \frac{dx}{x}$. So $2\log(y + 3) = \log x + \log c$, that is $(y + 3)^2 = cx$.`,
      r`$2x\,\dfrac{dy}{dx} = y - 5$ gives what kind of curves?`,
      r`Parabolas`,
      [[r`Straight lines`, r`One side has a square, so the curve bends.`], [r`Circles`, r`A circle needs both $x$ and $y$ squared.`]],
      r`Only $y$ is squared, and $x$ is to the first power.`
    ),
    step(
      r`If $x$ and $y$ are mixed, factor first. $\frac{dy}{dx} = \frac{xy + y}{xy + x}$ is $\frac{y(x + 1)}{x(y + 1)}$, which becomes $\frac{y + 1}{y}\,dy = \frac{x + 1}{x}\,dx$.`,
      r`What is $\displaystyle\int \frac{y + 1}{y}\,dy$?`,
      r`$y + \log y$`,
      [[r`$\log y$`, r`Split the fraction first: there is a 1 as well.`], [r`$(y + 1)\log y$`, r`The $y + 1$ is not a constant, so it cannot stay outside.`]],
      r`$\frac{y + 1}{y} = 1 + \frac{1}{y}$.`
    )
  ),

  "cetde-particular-ic": teaching(
    r`Integrate first with $c$. Then put in the point, find $c$, and use it.`,
    step(
      r`A given point picks one curve from the family. First solve with $c$, then put the point in. $y = x^2 + c$ through $(1, 5)$ gives $c = 4$.`,
      r`$y = x^3 + c$ passes through $(2, 10)$. What is $c$?`,
      r`2`,
      [[r`18`, r`$10 = 8 + c$, so take 8 away.`], [r`10`, r`That is $y$. Put $x = 2$ in too.`]],
      r`$10 = 2^3 + c$.`
    ),
    step(
      r`With logs: $\frac{dy}{dx} = y + 3$ gives $\log(y + 3) = x + c$, so $y + 3 = Ae^x$. If $y = 2$ at $x = 0$, then $A = 5$. Note that $e^{\log 2} = 2$.`,
      r`$\frac{dy}{dx} = y + 1$ and $y(0) = 1$. What is $y(\log 3)$?`,
      r`5`,
      [[r`6`, r`That is $y + 1$, not $y$.`], [r`3`, r`3 is only $e^{\log 3}$. Find $A$ from the start and use it.`]],
      r`$y + 1 = Ae^x$, and $e^{\log 3} = 3$.`
    ),
    step(
      r`Let the slope $\frac{dy}{dx}$ be $\frac{y - 1}{x(x + 1)}$. Split $\frac{1}{x(x + 1)}$ as $\frac{1}{x} - \frac{1}{x + 1}$. So $\log(y - 1) = \log x - \log(x + 1) + \log k$, that is $y - 1 = \frac{kx}{x + 1}$.`,
      r`The curve passes through $(1, 0)$. What is $k$?`,
      r`$-2$`,
      [[r`2`, r`The left side is $0 - 1$, which is minus.`], [r`$-\frac{1}{2}$`, r`You divided by 2. Here $k$ is already divided by 2.`]],
      r`Put $x = 1$, $y = 0$ into the equation.`
    ),
    step(
      r`$(2 + \sin x)\,\frac{dy}{dx} + (y + 1)\cos x = 0$ separates to $\frac{dy}{y + 1} = -\frac{\cos x}{2 + \sin x}\,dx$. The top $\cos x$ is the derivative of $2 + \sin x$, so $\log(y + 1) = -\log(2 + \sin x) + \log k$. So $(y + 1)(2 + \sin x) = k$.`,
      r`If $y(0) = 2$, what is $y\left(\frac{\pi}{2}\right)$?`,
      r`1`,
      [[r`2`, r`That is $y + 1$, not $y$.`], [r`3`, r`At $\frac{\pi}{2}$, $\sin x$ is 1, not 0. And $y$ is asked, not $y + 1$.`]],
      r`At $x = 0$: $k = 3 \times 2$.`
    )
  ),

  "cetde-exponential-disguise": teaching(
    r`Split $e^{x + y}$ into $e^x e^y$, or take log or $e$ to free $\frac{dy}{dx}$.`,
    step(
      r`$e^{x + y}$ is $e^x e^y$, a product. So $\frac{dy}{dx} = e^{x + y}$ separates as $e^{-y}\,dy = e^x\,dx$.`,
      r`Separate $\dfrac{dy}{dx} = e^{x - y}$.`,
      r`$e^{y}\,dy = e^{x}\,dx$`,
      [[r`$e^{-y}\,dy = e^{x}\,dx$`, r`You moved $e^{-y}$ across without turning it over.`], [r`$dy = (e^x - e^y)\,dx$`, r`$e^{x - y}$ is a division, not a subtraction.`]],
      r`$e^{x - y} = \dfrac{e^x}{e^y}$.`
    ),
    step(
      r`Take out a common $e$ power first. Here $\frac{dy}{dx} = e^{-y}(e^x + 2x)$ gives $e^y\,dy = (e^x + 2x)\,dx$.`,
      r`Solve $\dfrac{dy}{dx} = e^{-y}(2x + 1)$.`,
      r`$e^y = x^2 + x + c$`,
      [[r`$e^{-y} = x^2 + x + c$`, r`$e^{-y}$ must turn over when it crosses to the left.`], [r`$y = x^2 + x + c$`, r`The left side is $\int e^y\,dy$, not $\int dy$.`]],
      r`First write $e^y\,dy = (2x + 1)\,dx$.`
    ),
    step(
      r`If $\frac{dy}{dx}$ is trapped, free it: log and $e$ undo each other, so $\log\left(\frac{dy}{dx}\right) = 2x$ means $\frac{dy}{dx} = e^{2x}$. Keep ready: $\int \log x\,dx = x\log x - x$.`,
      r`$e^{\,dy/dx} = x$ gives which $y$?`,
      r`$y = x\log x - x + c$`,
      [[r`$y = e^{x} + c$`, r`Undo a power of $e$ with log, not with another $e$.`], [r`$y = x\log x + c$`, r`A part of the integral of $\log x$ is missing.`]],
      r`First take log of both sides. Then integrate.`
    ),
    step(
      r`$\frac{dy}{dx} = 2xy\,e^{x^2}$ gives $\frac{dy}{y} = 2x\,e^{x^2}\,dx$. Since $2x$ is the derivative of $x^2$, the right side integrates to $e^{x^2}$. So $\log y = e^{x^2} + c$.`,
      r`Solve $\dfrac{dy}{dx} = 3x^2y\,e^{x^3}$.`,
      r`$\log y = e^{x^3} + c$`,
      [[r`$y = e^{x^3} + c$`, r`You integrated $dy$. The left side is $\frac{dy}{y}$.`], [r`$\log y = x^3e^{x^3} + c$`, r`$3x^2$ is used up as the derivative of $x^3$.`]],
      r`Put $u = x^3$ on the right side.`
    )
  ),

  "cetde-trig-product": teaching(
    r`Trig products separate. A derivative over its function gives a log. Change a difference of cos or sin into a product first.`,
    step(
      r`If the right side is an $x$ trig part times a $y$ trig part, separate it. $\frac{dy}{dx} = \cot x \cot y$ becomes $\tan y\,dy = \cot x\,dx$.`,
      r`Separate $\dfrac{dy}{dx} = \tan x \tan y$.`,
      r`$\cot y\,dy = \tan x\,dx$`,
      [[r`$\tan y\,dy = \tan x\,dx$`, r`$\tan y$ is on the right. You must divide by it, not copy it across.`], [r`$\cot x\,dy = \tan y\,dx$`, r`Each side must have only one letter.`]],
      r`Divide both sides by $\tan y$.`
    ),
    step(
      r`$\int \frac{\cos x}{1 + \sin x}\,dx = \log(1 + \sin x)$, because the top is the derivative of the bottom. Watch the sign when the derivative is minus.`,
      r`What is $\displaystyle\int \frac{\sin y}{1 + \cos y}\,dy$?`,
      r`$-\log(1 + \cos y)$`,
      [[r`$\log(1 + \cos y)$`, r`The derivative of $1 + \cos y$ is $-\sin y$, so a minus comes.`], [r`$\log(1 + \sin y)$`, r`The log takes the bottom of the fraction.`]],
      r`Differentiate the bottom and compare with the top.`
    ),
    step(
      r`A difference like $\cos(x - y) - \cos(x + y)$ will not separate as it stands. Use $\cos(A - B) - \cos(A + B) = 2\sin A \sin B$. For sines, $\sin(A - B) - \sin(A + B) = -2\cos A \sin B$.`,
      r`Separate $\dfrac{dy}{dx} = \cos(x - y) - \cos(x + y)$.`,
      r`$\operatorname{cosec} y\,dy = 2\sin x\,dx$`,
      [[r`$\sin y\,dy = 2\sin x\,dx$`, r`$\sin y$ multiplies on the right, so divide by it.`], [r`$\sec y\,dy = 2\cos x\,dx$`, r`A difference of two cos gives two sines, with no cos.`]],
      r`First write the right side as $2\sin x \sin y$.`
    ),
    step(
      r`To finish you need $\int \operatorname{cosec} u\,du = \log\left|\tan\frac{u}{2}\right|$. If $u$ is $ky$, divide by $k$ too.`,
      r`What is $\displaystyle\int \operatorname{cosec} 3y\,dy$?`,
      r`$\frac{1}{3}\log\left|\tan\frac{3y}{2}\right|$`,
      [[r`$\log\left|\tan\frac{3y}{2}\right|$`, r`You must also divide by the 3 in $3y$.`], [r`$\frac{1}{3}\log\left|\tan 3y\right|$`, r`The angle inside tan is halved.`]],
      r`Use $u = 3y$, so $du = 3\,dy$.`
    )
  ),

  "cetde-rational-arctan-arcsin": teaching(
    r`$\frac{dy}{1 + y^2}$ gives $\tan^{-1}y$. A $y\,dy$ with a root often gives circles.`,
    step(
      r`$\int \frac{dy}{1 + y^2} = \tan^{-1}y$. So $\frac{dy}{dx} = \frac{1 + y^2}{1 + x^2}$ gives $\tan^{-1}y = \tan^{-1}x + c$.`,
      r`Solve $\dfrac{dy}{dx} = 1 + y^2$.`,
      r`$y = \tan(x + c)$`,
      [[r`$y = \tan x + c$`, r`Add $c$ before taking tan, so it goes inside.`], [r`$\log(1 + y^2) = x + c$`, r`A log needs $2y$ on top. Here the top is 1.`]],
      r`First get $\tan^{-1}y = x + c$.`
    ),
    step(
      r`To remove the inverses, write the constant as $\tan^{-1}c$. Use $\tan^{-1}y - \tan^{-1}x = \tan^{-1}\frac{y - x}{1 + xy}$. So $\tan^{-1}y - \tan^{-1}x = \tan^{-1}c$ gives $y - x = c(1 + xy)$.`,
      r`What does $\tan^{-1}x + \tan^{-1}y = \tan^{-1}c$ give?`,
      r`$x + y = c(1 - xy)$`,
      [[r`$x + y = c(1 + xy)$`, r`That sign in the bracket belongs to a difference, not a sum.`], [r`$x + y = c$`, r`Inverse tans do not add like that. Use the formula.`]],
      r`Join the left side into one $\tan^{-1}$. For a sum, both signs in the formula turn round.`
    ),
    step(
      r`$\frac{dy}{dx} = \frac{\sqrt{1 - y^2}}{y}$ gives $\frac{y\,dy}{\sqrt{1 - y^2}} = dx$, so $-\sqrt{1 - y^2} = x + c$. Square it: $(x + c)^2 + y^2 = 1$. A circle with centre $(h, 0)$ and radius $a$ is $(x - h)^2 + y^2 = a^2$.`,
      r`$\frac{dy}{dx} = \frac{\sqrt{9 - y^2}}{y}$ gives which circles?`,
      r`Radius 3, centres on the x axis`,
      [[r`Radius 3, centres on the y axis`, r`The constant sits with $x$, so the centre moves along $x$.`], [r`Any radius, centre at the origin`, r`The radius is fixed by the 9. The constant moves the centre.`]],
      r`Do the same as above: integrate to get a root, then square.`
    ),
    step(
      r`$y\,\frac{dy}{dx} = 2 - x$ gives $x^2 + y^2 - 4x = 2c$, that is $(x - 2)^2 + y^2 = 2c + 4$. These circles share the centre $(2, 0)$, and the radius changes with $c$.`,
      r`What is the centre for $y\,\dfrac{dy}{dx} = 5 - x$?`,
      r`$(5, 0)$`,
      [[r`$(-5, 0)$`, r`Check the sign: $x^2 - 10x$ does not come from $(x + 5)^2$.`], [r`$(0, 5)$`, r`The 5 goes with $x$, not with $y$.`]],
      r`Integrate $y\,dy = (5 - x)\,dx$ and complete the square.`,
      { title: "One centre, many radii", axes: { ticks: false }, items: [{ kind: "circle", center: [2, 0], r: 1 }, { kind: "circle", center: [2, 0], r: 2 }, { kind: "circle", center: [2, 0], r: 3 }] }
    )
  ),

  "cetde-direct-integration": teaching(
    r`If the slope has only $x$, integrate it. Simplify or divide first, then use the point.`,
    step(
      r`If $\frac{dy}{dx}$ has only $x$, just integrate. The constant slides the curve up or down, and a point picks one of them.`,
      r`Slope is $2x + 3$ and the curve passes through $(0, 1)$. What is $y$?`,
      r`$x^2 + 3x + 1$`,
      [[r`$x^2 + 3x$`, r`At $x = 0$ this gives 0, not 1. Keep the constant.`], [r`$2x^2 + 3x + 1$`, r`$\int 2x\,dx$ is $x^2$.`]],
      r`Integrate first: $y = x^2 + 3x + c$.`,
      { title: "Same slope, different c", axes: { ticks: false }, y: [-3, 6], items: [{ kind: "curve", f: "0.5*x^2", x: [-3, 3] }, { kind: "curve", f: "0.5*x^2 + 1.5", x: [-2.8, 2.8] }, { kind: "curve", f: "0.5*x^2 - 2", x: [-3, 3] }] }
    ),
    step(
      r`Make the right side short before integrating. Factor the top and bottom and cancel what is common.`,
      r`Solve $\dfrac{dy}{dx} = \dfrac{x^2 + 4x + 3}{x + 1}$.`,
      r`$y = \dfrac{x^2}{2} + 3x + c$`,
      [[r`$y = \dfrac{x^2}{2} + x + c$`, r`You kept the factor that cancels.`], [r`$y = x^2 + 3x + c$`, r`$\int x\,dx$ is $\frac{x^2}{2}$.`]],
      r`The top is $(x + 1)(x + 3)$.`
    ),
    step(
      r`If it does not cancel, divide. $x^2 + 4x - 9 = (x + 2)^2 - 13$, so $\frac{x^2 + 4x - 9}{x + 2} = x + 2 - \frac{13}{x + 2}$. The last part integrates to a log.`,
      r`Which is $\dfrac{x^2 + 5}{x + 1}$?`,
      r`$x - 1 + \dfrac{6}{x + 1}$`,
      [[r`$x + 1 + \dfrac{4}{x + 1}$`, r`$(x + 1)^2$ has a $2x$, which the top does not have.`], [r`$x + \dfrac{5}{x + 1}$`, r`$x(x + 1)$ has an extra $x$ that you did not take away.`]],
      r`Write the top as $x^2 - 1$ plus a number.`
    ),
    step(
      r`Sometimes $\frac{dy}{dx}$ solves an equation, like $p^2 + p = 6$ with $p = \frac{dy}{dx}$. It is then a number, so $y = px + c$. An increasing function takes the plus value of $p$. In the same way $\cos\left(\frac{dy}{dx}\right) = a$ gives $p = \cos^{-1}a$, so $\cos\left(\frac{y - c}{x}\right) = a$.`,
      r`Here $y'$ means $\dfrac{dy}{dx}$. If $(y')^2 = 12 - y'$, $y$ is increasing and $y(0) = 1$, what is $y(2)$?`,
      r`7`,
      [[r`$-7$`, r`An increasing function cannot have slope $-4$.`], [r`6`, r`Add the starting value $y(0) = 1$.`]],
      r`Solve $p^2 + p - 12 = 0$, then $y = px + c$.`
    )
  ),
};
