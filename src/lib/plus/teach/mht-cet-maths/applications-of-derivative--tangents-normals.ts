import { step, teaching } from "../core";
import { angle, draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Applications of Derivative: Tangents, Normals, and the Slope of a Curve. */
export const TEACH: TeachSet = {
  "cetaod-slope-of-curve": teaching(
    r`Tangent slope is $\frac{dy}{dx}$ at the point. Normal slope is minus 1 divided by it.`,
    step(
      r`The tangent is the line that just follows the curve at a point. Its slope is $\frac{dy}{dx}$ there. For $y = x^2$, that is $2x$, so 2 at $x = 1$.`,
      r`What is the slope of the tangent to $y = x^3 - 3x$ at $x = 2$?`,
      r`9`,
      [[r`2`, r`2 is the height $y$ there. The slope comes from $\frac{dy}{dx}$.`], [r`12`, r`The $-3x$ gives $-3$ in the derivative too.`]],
      r`Differentiate to get $3x^2 - 3$, then put $x = 2$.`
    ),
    step(
      r`The normal goes through the same point, at right angles to the tangent. So turn the slope over and change its sign: $-\frac{1}{m}$.`,
      r`The tangent has slope 4. What is the slope of the normal?`,
      r`$-\frac{1}{4}$`,
      [[r`$\frac{1}{4}$`, r`You turned it over but kept the sign.`], [r`$-4$`, r`You changed the sign but did not turn it over.`]],
      r`The two slopes must multiply to minus 1.`,
      { title: "Tangent and normal at P", points: { P: [1, 1], T: [2, 3], N: [3, 0] }, names: { T: "", N: "" }, items: [{ kind: "curve", f: "x^2", x: [-0.8, 1.9] }, { kind: "segment", from: [0.2, -0.6], to: "T", label: "tangent" }, { kind: "segment", from: "P", to: "N", label: "normal" }, { kind: "angle", at: "P", from: "N", to: "T" }] }
    ),
    step(
      r`A slope is also $\tan$ of the angle with the positive $x$ axis (the inclination). If the angle of the normal is given, first get the normal's slope, then turn to the tangent.`,
      r`The normal makes $60^\circ$ with the positive $x$ axis. What is the slope of the tangent?`,
      r`$-\frac{1}{\sqrt{3}}$`,
      [[r`$\sqrt{3}$`, r`That is the slope of the normal itself.`], [r`$\frac{1}{\sqrt{3}}$`, r`The two slopes multiply to minus 1, so the sign changes.`]],
      r`The normal's slope is $\tan 60^\circ = \sqrt{3}$.`
    ),
    step(
      r`Parallel lines have the same slope. At right angles, the slopes multiply to minus 1. First read the slope of the given line.`,
      r`A tangent is perpendicular to $2x + y = 5$. What is its slope?`,
      r`$\frac{1}{2}$`,
      [[r`$-2$`, r`That is the slope of a parallel line.`], [r`$-\frac{1}{2}$`, r`The line's slope is minus 2, so the answer must be plus.`]],
      r`The line is $y = -2x + 5$.`
    )
  ),

  "cetaod-tangent-normal-line": teaching(
    r`Find the point, find the slope there, then $y - y_1 = m(x - x_1)$.`,
    step(
      r`A line needs a point and a slope: $y - y_1 = m(x - x_1)$.`,
      r`Which line goes through $(2, 3)$ with slope 4?`,
      r`$y = 4x - 5$`,
      [[r`$y = 4x + 1$`, r`4 must multiply the 2 as well as $x$.`], [r`$y = 4x - 11$`, r`The 3 moves across as plus 3.`]],
      r`Write $y - 3 = 4(x - 2)$ and open it.`
    ),
    step(
      r`For a tangent, the slope is $\frac{dy}{dx}$ at that very point. Work it out, then write the line.`,
      r`What is the tangent to $y = x^2 + x$ at $(1, 2)$?`,
      r`$y = 3x - 1$`,
      [[r`$y = 2x$`, r`The $x$ term also has a derivative, which is 1.`], [r`$y = 3x + 2$`, r`At $x = 1$ this gives 5, so it misses the point.`]],
      r`$\frac{dy}{dx} = 2x + 1$, so the slope is 3.`
    ),
    step(
      r`For the normal, use the same point with slope $-\frac{1}{m}$.`,
      r`What is the normal to $y = x^2$ at $(1, 1)$?`,
      r`$x + 2y = 3$`,
      [[r`$2x - y = 1$`, r`That is the tangent.`], [r`$x - 2y = -1$`, r`The normal's slope is minus a half, not plus.`]],
      r`The tangent slope is 2, so use slope $-\frac{1}{2}$.`
    ),
    step(
      r`If $x$ and $y$ are mixed, differentiate both sides. For $xy$ use the product rule: $x\frac{dy}{dx} + y$.`,
      r`What is the tangent to $xy = 6$ at $(2, 3)$?`,
      r`$3x + 2y = 12$`,
      [[r`$3x - 2y = 0$`, r`The slope is minus. The minus sign was lost.`], [r`$2x + 3y = 13$`, r`The slope is $-\frac{y}{x}$, not $-\frac{x}{y}$.`]],
      r`$x\frac{dy}{dx} + y = 0$, so the slope is $-\frac{3}{2}$.`
    )
  ),

  "cetaod-tangent-parallel-to-axes": teaching(
    r`Flat tangent: $\frac{dy}{dx} = 0$. Upright tangent: $\frac{dx}{dy} = 0$.`,
    step(
      r`A tangent parallel to the $x$ axis is flat, like at the bottom of a cup. Flat means $\frac{dy}{dx} = 0$.`,
      r`At which $x$ is the tangent to $y = x^2 - 6x + 5$ flat?`,
      r`3`,
      [[r`1`, r`That is where $y = 0$. Flat is about the slope.`], [r`6`, r`$2x = 6$, so halve it.`]],
      r`Put $2x - 6 = 0$.`,
      { title: "A flat tangent at the bottom", axes: { ticks: false }, items: [{ kind: "curve", f: "0.5*x^2 - 2*x + 3", x: [-0.5, 4.5] }, { kind: "segment", from: [0.5, 1], to: [3.5, 1], dash: true }] }
    ),
    step(
      r`The question usually wants the point. So put your $x$ back into the curve to get $y$.`,
      r`Where is the tangent to $y = 2x^2 - 8x + 11$ parallel to the $x$ axis?`,
      r`$(2, 3)$`,
      [[r`$(2, 0)$`, r`Get $y$ from the curve. The 0 is the slope.`], [r`$(4, 11)$`, r`The derivative is $4x - 8$, so $x = 2$.`]],
      r`Solve $4x - 8 = 0$, then find $y$.`
    ),
    step(
      r`Parallel to the $y$ axis means upright, and the slope has no value. So turn it round: differentiate $x$ by $y$ and put $\frac{dx}{dy} = 0$.`,
      r`Where is the tangent to $x = y^2 - 4y + 7$ upright?`,
      r`$(3, 2)$`,
      [[r`$(2, 3)$`, r`$y$ is 2 and $x$ is 3. Write $x$ first.`], [r`$(7, 0)$`, r`That just puts $y = 0$. Make $2y - 4$ zero.`]],
      r`$\frac{dx}{dy} = 2y - 4$. Find $y$, then $x$.`
    ),
    step(
      r`"The normal is parallel to the $y$ axis" means the normal is upright. Then the tangent is flat.`,
      r`At which point of $y = \sin x$ is the normal parallel to the $y$ axis?`,
      r`$(\frac{\pi}{2}, 1)$`,
      [[r`$(0, 0)$`, r`There the slope is $\cos 0 = 1$, not flat.`], [r`$(\pi, 0)$`, r`There the slope is minus 1, not flat.`]],
      r`You need $\cos x = 0$.`
    )
  ),

  "cetaod-tangent-at-special-point": teaching(
    r`Turn the words into a point first: $x = 0$, $y = 0$ or $y = x$. Then do the tangent.`,
    step(
      r`Some questions describe the point in words. On the $y$ axis $x = 0$. On the $x$ axis $y = 0$.`,
      r`Where does $y = x^2 + 3x + 2$ cross the $y$ axis?`,
      r`$(0, 2)$`,
      [[r`$(-1, 0)$`, r`That is on the $x$ axis. On the $y$ axis $x = 0$.`], [r`$(2, 0)$`, r`The numbers are swapped. $x$ is 0.`]],
      r`Put $x = 0$ and find $y$.`
    ),
    step(
      r`With the point found, take the slope there and write the line.`,
      r`What is the tangent to $y = e^{3x}$ where it crosses the $y$ axis?`,
      r`$y = 3x + 1$`,
      [[r`$y = 3x$`, r`The point is $(0, 1)$, as $e^0 = 1$.`], [r`$y = x + 1$`, r`The derivative is $3e^{3x}$, so the slope is 3.`]],
      r`At $x = 0$ the height is 1 and the slope is 3.`
    ),
    step(
      r`Ordinate means $y$, abscissa means $x$. "Ordinate equals abscissa" means put $y = x$ in the curve.`,
      r`On $y = \sqrt{8 - x^2}$, where are ordinate and abscissa equal?`,
      r`$(2, 2)$`,
      [[r`$(-2, -2)$`, r`A square root is never minus, so $y$ cannot be minus 2.`], [r`$(\sqrt{8}, \sqrt{8})$`, r`Solve $x^2 = 8 - x^2$. There are two $x^2$.`]],
      r`$x = \sqrt{8 - x^2}$. Square both sides.`
    ),
    step(
      r`For a tangent drawn from the origin, the point is unknown. The line from O to the point has slope $\frac{y}{x}$, and this equals $\frac{dy}{dx}$.`,
      r`A tangent from O touches $y = x^2 + 9$ at a point with $x > 0$. What is $x$?`,
      r`3`,
      [[r`9`, r`You get $x^2 = 9$. Take the root.`], [r`0`, r`At $x = 0$ the tangent is $y = 9$, which misses O.`]],
      r`$\frac{x^2+9}{x} = 2x$.`
    )
  ),

  "cetaod-parametric-tangent-normal": teaching(
    r`Slope is $\frac{dy/dt}{dx/dt}$. For the second derivative, differentiate the slope in $t$, then divide by $\frac{dx}{dt}$ again.`,
    step(
      r`When $x$ and $y$ both depend on $t$, differentiate each by $t$. Then divide: the $y$ one over the $x$ one.`,
      r`If $x = t^2$ and $y = t^3$, what is $\frac{dy}{dx}$?`,
      r`$\frac{3t}{2}$`,
      [[r`$\frac{2}{3t}$`, r`It is upside down. The $y$ one goes on top.`], [r`$6t^3$`, r`Divide the two derivatives, do not multiply.`]],
      r`Divide $3t^2$ by $2t$.`
    ),
    step(
      r`For a tangent you need the point and the slope. Both come from the same $t$.`,
      r`$x = 2t + 1$, $y = t^2$. What are the point and slope at $t = 3$?`,
      r`$(7, 9)$, slope 3`,
      [[r`$(7, 9)$, slope 6`, r`6 is only $\frac{dy}{dt}$. Divide by $\frac{dx}{dt} = 2$.`], [r`$(3, 9)$, slope 3`, r`3 is $t$. The $x$ is $2t + 1$.`]],
      r`Put $t = 3$ in $x$, in $y$ and in $\frac{2t}{2}$.`
    ),
    step(
      r`If the point is given and not $t$, find $t$ first. It must fit both $x$ and $y$.`,
      r`On $x = t^2$, $y = 2t$, which $t$ gives the point $(4, -4)$?`,
      r`$-2$`,
      [[r`2`, r`It fits $x$, but then $y$ is plus 4.`], [r`4`, r`4 is the $x$. Here $t^2 = 4$.`]],
      r`$y = 2t$ must be minus 4. Find $t$ from that.`
    ),
    step(
      r`For $\frac{d^2y}{dx^2}$: differentiate the slope by $t$, and then divide by $\frac{dx}{dt}$ once more.`,
      r`$x = t^2$, $y = t^3$ and $\frac{dy}{dx} = \frac{3t}{2}$. What is $\frac{d^2y}{dx^2}$?`,
      r`$\frac{3}{4t}$`,
      [[r`$\frac{3}{2}$`, r`That is only the step in $t$. Now divide by $\frac{dx}{dt}$.`], [r`$3t$`, r`You multiplied by $\frac{dx}{dt}$. Divide by it.`]],
      r`Divide $\frac{3}{2}$ by $2t$.`
    )
  ),

  "cetaod-normal-parallel-to-line": teaching(
    r`Normal parallel to a line of slope $s$: put $\frac{dy}{dx} = -\frac{1}{s}$ and solve.`,
    step(
      r`If the normal is parallel to a line of slope $s$, the normal has slope $s$. The derivative gives the tangent, so it must equal $-\frac{1}{s}$.`,
      r`A normal is parallel to $y = 2x + 7$. What must $\frac{dy}{dx}$ be?`,
      r`$-\frac{1}{2}$`,
      [[r`2`, r`That is the normal's slope. The derivative is the tangent's.`], [r`$\frac{1}{2}$`, r`Turn it over and also change the sign.`]],
      r`The tangent is at right angles to a slope of 2.`
    ),
    step(
      r`Now put the derivative equal to that slope to get the point. The line may be hidden: equal intercepts on both axes, as in $x+y=5$, means slope $-1$.`,
      r`On $y = x^2$, where does the normal make equal intercepts on the axes?`,
      r`$(\frac{1}{2}, \frac{1}{4})$`,
      [[r`$(-\frac{1}{2}, \frac{1}{4})$`, r`There the tangent has slope $-1$. It is the normal that has slope $-1$.`], [r`$(1, 1)$`, r`There the tangent slope is 2. You need $2x = 1$.`]],
      r`The normal has slope $-1$, so the tangent slope is 1.`
    ),
    step(
      r`A common curve is $y = x\log x$. By the product rule its derivative is $1 + \log x$.`,
      r`At which $x$ is the normal to $y = x\log x$ parallel to $y = x$?`,
      r`$e^{-2}$`,
      [[r`1`, r`That makes the tangent parallel to the line. Here it is the normal.`], [r`$e^{2}$`, r`$\log x = -2$, so the power is minus.`]],
      r`Put $1 + \log x = -1$.`
    ),
    step(
      r`There may be two such points, and the question may ask for the sum of their $x$ values. Solve the equation and add.`,
      r`Normals to $y = x^3 - 3x^2 + 2$ are parallel to $x + 9y = 1$. What is the sum of the $x$ values?`,
      r`2`,
      [[r`3`, r`That is one root only. There is also $x = -1$.`], [r`$-2$`, r`The sum of roots of $x^2 - 2x - 3$ is plus 2.`]],
      r`The tangent slope is 9: $3x^2 - 6x = 9$.`
    )
  ),

  "cetaod-curve-fitting": teaching(
    r`Each fact is one equation. "Touches the $x$ axis" gives two: $y = 0$ and $y' = 0$.`,
    step(
      r`The curve has unknown letters, and each fact gives an equation. "Passes through a point" means the point fits the curve.`,
      r`$y = ax^2 + 3x + b$ passes through $(0, 4)$. What is $b$?`,
      r`4`,
      [[r`0`, r`0 is the $x$. Put $x = 0$ and $y = 4$.`], [r`$-4$`, r`$4 = 0 + 0 + b$, so $b$ is plus.`]],
      r`With $x = 0$, only $b$ is left on the right.`
    ),
    step(
      r`A fact about the tangent is a fact about $y'$. A flat tangent at $x = 2$ means $y'(2) = 0$.`,
      r`$y = ax^2 - 8x + 1$ has a flat tangent at $x = 2$. What is $a$?`,
      r`2`,
      [[r`4`, r`$2ax$ at $x = 2$ is $4a$, not $2a$.`], [r`$\frac{15}{4}$`, r`You made $y = 0$. Flat means the slope is 0.`]],
      r`$y' = 2ax - 8$.`
    ),
    step(
      r`"Touches the $x$ axis at $x = p$" gives two facts. The point is on the axis, so $y(p) = 0$. The curve is flat there, so $y'(p) = 0$.`,
      r`$y = x^2 + bx + c$ touches the $x$ axis at $x = 3$. What are $b$ and $c$?`,
      r`$b=-6, c=9$`,
      [[r`$b=6, c=9$`, r`$6 + b = 0$, so $b$ is minus.`], [r`$b=-3, c=0$`, r`This only crosses at 3. The slope there is not 0.`]],
      r`Use $y' = 2x + b$ first.`,
      { title: "Touching the x axis", axes: { ticks: false }, y: [-1, 5], items: [{ kind: "curve", f: "(x-2)^2", x: [-0.2, 4.2] }] }
    ),
    step(
      r`"Gradient at the $y$ axis" means the slope at $x = 0$. Every term with $x$ left in $y'$ then vanishes.`,
      r`$y = x^3 + ax^2 + cx + 5$ has gradient 3 where it meets the $y$ axis. What do you get?`,
      r`$c = 3$`,
      [[r`$c = 5$`, r`5 is the height $y$ there. The gradient is $y'(0)$.`], [r`$a = 3$`, r`$a$ comes as $2ax$, which is 0 at $x = 0$.`]],
      r`Differentiate, then put $x = 0$.`
    )
  ),

  "cetaod-tangent-given-solve-params": teaching(
    r`Two facts: the point is on the curve, and the curve's slope there is the line's slope.`,
    step(
      r`A line touches a curve at a point. Read two things from it: the line's slope, and the height of the point.`,
      r`$y = 3x - 1$ touches a curve at $x = 1$. What are the point and the slope there?`,
      r`$(1, 2)$, slope 3`,
      [[r`$(1, -1)$, slope 3`, r`$-1$ is the height at $x = 0$. Put $x = 1$.`], [r`$(1, 2)$, slope $-1$`, r`The slope is the number in front of $x$.`]],
      r`Put $x = 1$ in the line, and read the number in front of $x$.`
    ),
    step(
      r`Now differentiate the curve, with its letters. The derivative of $y^2$ is $2y\frac{dy}{dx}$.`,
      r`For $y^2 = ax^2 + b$, what is $\frac{dy}{dx}$?`,
      r`$\dfrac{ax}{y}$`,
      [[r`$2ax$`, r`The left side gives $2y\frac{dy}{dx}$. Divide by $2y$.`], [r`$\dfrac{ax}{2y}$`, r`The right side gives $2ax$, and the 2s cancel.`]],
      r`$2y\frac{dy}{dx} = 2ax$.`
    ),
    step(
      r`Put the point into the derivative and make it equal to the line's slope.`,
      r`On $y^2 = ax^3 + b$, the slope at $(2, 3)$ is 4. What is $a$?`,
      r`2`,
      [[r`$\frac{1}{3}$`, r`You left out $2y$ under the fraction.`], [r`1`, r`The bottom is $2y = 6$, not 3.`]],
      r`$\frac{3a \times 4}{2 \times 3} = 4$.`
    ),
    step(
      r`The second fact: the point itself fits the curve. This gives the other letter.`,
      r`$(2, 3)$ lies on $y^2 = ax^3 + b$ and $a = 2$. What is $b$?`,
      r`$-7$`,
      [[r`$-13$`, r`The left side is $y^2 = 9$, not 3.`], [r`25`, r`16 moves across as minus.`]],
      r`$9 = 2 \times 8 + b$.`
    )
  ),

  "cetaod-lengths-intercepts-fixed-point": teaching(
    r`Normal length $|y|\sqrt{1+m^2}$. Tangent length is that divided by $|m|$.`,
    step(
      r`The length of the normal is the piece of it from the point P down to the $x$ axis. With slope $m$ of the tangent, it is $|y|\sqrt{1+m^2}$.`,
      r`At P, $y = 3$ and $m = \frac{4}{3}$. What is the length of the normal?`,
      r`5`,
      [[r`$\frac{15}{4}$`, r`That is the length of the tangent, with an extra division by $m$.`], [r`4`, r`That is $y$ times $m$. The root is missing.`]],
      r`$3\sqrt{1 + \frac{16}{9}}$.`,
      draw("Tangent PT and normal PN", { T: [1.75, 0], N: [8, 0], P: [4, 3], M: [4, 0] }, [side("T", "N", undefined, false), side("P", "T", undefined, false), side("P", "N", undefined, false), side("P", "M"), angle("P", "T", "N")], { P: "P", T: "T", N: "N" })
    ),
    step(
      r`The length of the tangent runs from P to the $x$ axis along the tangent. It is $\left|\dfrac{y\sqrt{1+m^2}}{m}\right|$.`,
      r`At P, $y = 4$ and $m = \frac{4}{3}$. What is the length of the tangent?`,
      r`5`,
      [[r`$\frac{20}{3}$`, r`That is the length of the normal. Divide by $m$.`], [r`3`, r`That is $y$ divided by $m$. The root is missing.`]],
      r`First find $4\sqrt{1 + \frac{16}{9}}$, then divide by $\frac{4}{3}$.`
    ),
    step(
      r`For intercepts, put $y = 0$ to find A and $x = 0$ to find B. With the origin they make a right triangle.`,
      r`A tangent is $2x + 3y = 12$. What is the area of triangle OAB?`,
      r`12`,
      [[r`24`, r`A triangle is half of base times height.`], [r`10`, r`You added the two intercepts. Multiply and halve.`]],
      r`The intercepts are 6 and 4.`
    ),
    step(
      r`The distance of a line $Ax+By+C = 0$ from the origin is $\dfrac{|C|}{\sqrt{A^2+B^2}}$. For normals with $\theta$ in them, use $\sin^2\theta + \cos^2\theta = 1$.`,
      r`A normal is $3x\cos\theta + 3y\sin\theta = 12$. How far is it from the origin?`,
      r`4`,
      [[r`12`, r`You did not divide by the root of the sum of squares.`], [r`$\dfrac{4}{\cos\theta+\sin\theta}$`, r`The bottom is the root of the sum of squares, not the sum.`]],
      r`Here $A = 3\cos\theta$, $B = 3\sin\theta$ and $C = -12$.`
    )
  ),
};
