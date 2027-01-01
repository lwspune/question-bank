import { step, teaching } from "../core";
import { draw } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Differential Equations: Order, Degree, Formation, and Verification. */
export const TEACH: TeachSet = {
  "cetde-de-terminology": teaching(
    r`General solution: as many free constants as the order. Particular solution: the constants are fixed by given values.`,
    step(
      r`A differential equation is an equation that has a derivative in it, like $\frac{dy}{dx}$. The derivative tells how fast $y$ changes as $x$ changes.`,
      r`Which one is a differential equation?`,
      r`$\dfrac{dy}{dx} = 4x$`,
      [[r`$y = x^2 + 3$`, r`There is no derivative in it. It only links $x$ and $y$.`], [r`$x^2 + y^2 = 4$`, r`This is a circle. No derivative appears.`]],
      r`Look for $\frac{dy}{dx}$.`
    ),
    step(
      r`To solve it is to find $y$. If $\frac{dy}{dx} = 2x$, then $y = x^2 + c$. The letter $c$ can be any number, so this is the general solution.`,
      r`$y = x^2 + c$, and $y = 7$ when $x = 2$. What is $c$?`,
      r`3`,
      [[r`7`, r`You left out $x^2$. Put $x = 2$ in too.`], [r`11`, r`$7 = 4 + c$, so take 4 away from 7.`]],
      r`Put both numbers in: $7 = 2^2 + c$.`
    ),
    step(
      r`Once the constant gets a number, you have one single curve. That is a particular solution.`,
      r`$\frac{dy}{dx} = 3$ gives $y = 3x + c$. Which is a particular solution?`,
      r`$y = 3x + 8$`,
      [[r`$y = 3x + c$`, r`$c$ is still free here, so this is the whole family.`], [r`$\dfrac{dy}{dx} = 3$`, r`That is the equation we started from, not a solution.`]],
      r`Pick the one where no free letter is left.`
    ),
    step(
      r`The order tells how many times $y$ is differentiated in the highest derivative. The general solution has exactly that many independent constants. So count the constants to get the order.`,
      r`The general solution is $y = c_1x^5 + c_2$. What is the order?`,
      r`2`,
      [[r`5`, r`5 is a power of $x$. Count the constants.`], [r`1`, r`$c_2$ is a constant too.`]],
      r`How many free letters $c$ can you see?`
    )
  ),

  "cetde-order": teaching(
    r`Order is the highest derivative present. Powers do not change it.`,
    step(
      r`$\frac{dy}{dx}$ is the first derivative. Differentiate again and you get $\frac{d^2y}{dx^2}$, the second. The order of an equation is the highest one you see in it.`,
      r`What is the order of $\dfrac{d^2y}{dx^2} + \dfrac{dy}{dx} = x^3$?`,
      r`2`,
      [[r`1`, r`There is a second derivative too. Take the highest.`], [r`3`, r`3 is a power of $x$. Look only at the derivatives.`]],
      r`Which derivative here is differentiated the most times?`
    ),
    step(
      r`A power on a derivative does not change the order. $\left(\frac{dy}{dx}\right)^4$ is still a first derivative, only raised to a power.`,
      r`What is the order of $\dfrac{d^3y}{dx^3} + \left(\dfrac{dy}{dx}\right)^5 = 0$?`,
      r`3`,
      [[r`5`, r`5 is a power. It does not say how many times you differentiate.`], [r`1`, r`$\frac{d^3y}{dx^3}$ is higher than $\frac{dy}{dx}$.`]],
      r`Ignore the powers and compare the derivatives only.`
    ),
    step(
      r`Roots, fraction powers, sin or a fraction line do not change the order either. Just find the highest derivative anywhere. A dash is a short way to write: $y'$ is $\frac{dy}{dx}$, $y''$ is the second derivative, $y'''$ the third.`,
      r`What is the order of $\sqrt{y'''} + \sin(y') = (y'')^4$?`,
      r`3`,
      [[r`4`, r`4 is a power on $y''$.`], [r`2`, r`There is a $y'''$ under the root. It still counts.`]],
      r`$y'''$ means differentiated three times.`
    )
  ),

  "cetde-degree-clear-radicals": teaching(
    r`Remove roots, fraction powers and denominators first. Then degree is the power of the highest derivative.`,
    step(
      r`Here $y'$ means the first derivative and $y''$ the second. The degree is the biggest power of the highest derivative. In $(y'')^3 + y' = x$ the highest is $y''$, so the degree is 3. Powers of lower ones do not matter.`,
      r`What is the degree of $(y'')^2 + (y')^7 = 0$?`,
      r`2`,
      [[r`7`, r`7 sits on $y'$, which is not the highest derivative.`], [r`9`, r`Powers are not added. Read one power only.`]],
      r`First find the highest derivative, then its power.`
    ),
    step(
      r`If a derivative is under a root, remove the root first. For $\sqrt{y''} = y'$, square both sides: $y'' = (y')^2$. The degree is 1.`,
      r`What is the degree of $\sqrt{1 + (y')^2} = y''$?`,
      r`2`,
      [[r`1`, r`Remove the root first. Then read the power of $y''$.`], [r`$\frac{1}{2}$`, r`A degree is read only after the root is gone.`]],
      r`Square both sides. What happens to $y''$ on the right?`
    ),
    step(
      r`With two fraction powers, raise both sides to the LCM of the bottom numbers. For $(y'')^{1/2} = (y')^{1/3}$, take power 6: $(y'')^3 = (y')^2$.`,
      r`What is the degree of $(y'')^{2/3} = (y')^{1/2}$?`,
      r`4`,
      [[r`$\frac{2}{3}$`, r`Clear the fraction powers first.`], [r`3`, r`That is the power on $y'$ after raising. $y''$ is the higher derivative.`]],
      r`Raise both sides to the power 6. What happens to $\frac{2}{3}$?`
    ),
    step(
      r`A derivative below a fraction line must also be cleared. Multiply every term by it, then read the highest power.`,
      r`What is the degree of $y'' + \dfrac{4}{y''} = x$?`,
      r`2`,
      [[r`1`, r`Multiply by $y''$ first. The first term changes.`], [r`Not defined`, r`A fraction can be cleared by multiplying.`]],
      r`Multiply all three terms by $y''$. Then find its biggest power.`
    )
  ),

  "cetde-degree-undefined": teaching(
    r`A derivative inside sin, cos, log or $e$ to a power: degree not defined. The order is still there.`,
    step(
      r`Degree needs a plain polynomial in the derivatives. If a derivative sits inside sin, cos, log or a power of $e$, no squaring can free it. So there is no degree.`,
      r`Which equation has no degree?`,
      r`$y'' + \sin(y') = 0$`,
      [[r`$(y')^2 + \sin x = 0$`, r`The sin is on $x$, not on a derivative.`], [r`$y'' + \sqrt{y'} = 0$`, r`A root can be removed by squaring.`]],
      r`Look for a derivative trapped inside sin, cos, log or $e$.`
    ),
    step(
      r`The order does not care about this. In $e^{y'} + y' = x$ the order is 1, and the degree is not defined.`,
      r`For $y''' + \cos(y'') = 0$, what are order and degree?`,
      r`Order 3, degree not defined`,
      [[r`Order 3, degree 1`, r`$y''$ is inside a cos, so there is no degree at all.`], [r`Order 2, degree not defined`, r`$y'''$ is the highest derivative.`]],
      r`Find the highest derivative. Then check if any derivative is inside cos.`
    ),
    step(
      r`Only a derivative inside does harm. $\log x$, $\sin y$ or $e^x$ are fine, because no derivative is trapped there.`,
      r`What is the degree of $y'' = e^x + (y')^3$?`,
      r`1`,
      [[r`Not defined`, r`The power of $e$ has only $x$ in it.`], [r`3`, r`3 is on $y'$. The highest derivative is $y''$.`]],
      r`Check what is inside $e$. Then read the power of $y''$.`
    )
  ),

  "cetde-collapse-constants": teaching(
    r`Merge constants first. The order is the number of constants that are left.`,
    step(
      r`The order of a family equals the number of independent constants. But $c_1 + c_2$ is just some number, so call it $A$. That is one constant, not two.`,
      r`How many constants are really in $y = (c_1 + c_2)x + c_3$?`,
      r`2`,
      [[r`3`, r`$c_1$ and $c_2$ only come as a sum. Count the sum once.`], [r`1`, r`$c_3$ stands alone, not with $x$. It stays separate.`]],
      r`Write it as $y = Ax + c_3$.`
    ),
    step(
      r`An added constant in a power of $e$ comes out as a factor: $e^{x + c} = e^c e^x$. And $e^c$ is only a number.`,
      r`How many constants are really in $y = c_1e^{x + c_2}$?`,
      r`1`,
      [[r`2`, r`$c_1e^{c_2}$ is one number in front of $e^x$.`], [r`0`, r`One free number is still there in front of $e^x$.`]],
      r`Write it as $(c_1e^{c_2})\,e^x$.`
    ),
    step(
      r`Then join terms of the same shape: $Ae^x + Be^x = (A + B)e^x$. That is again one constant.`,
      r`What is the order for $y = c_1 + c_2e^x + c_3e^{x + c_4}$?`,
      r`2`,
      [[r`4`, r`$c_3$ and $c_4$ merge, and then that term joins $c_2e^x$.`], [r`3`, r`The two $e^x$ terms can be added into one.`]],
      r`The last term is some number times $e^x$.`
    ),
    step(
      r`A constant added inside sin or cos does not come out. So $A\sin(x + c)$ keeps two constants, $A$ and $c$.`,
      r`What is the order for $y = (c_1 - c_2)e^{2x} + c_3\cos(x + c_4)$?`,
      r`3`,
      [[r`4`, r`$c_1 - c_2$ is just one number.`], [r`2`, r`$c_4$ is inside the cos, so it stays on its own.`]],
      r`First write $c_1 - c_2$ as one letter. Then count every free letter that is left.`
    )
  ),

  "cetde-formation-rule": teaching(
    r`n independent constants: differentiate n times, and the order is n.`,
    step(
      r`To form the equation, all constants must go. Each time you differentiate you get one more equation, which removes one constant. So $y = mx$, with one constant, gives order 1.`,
      r`What order comes from all lines $y = mx + c$?`,
      r`2`,
      [[r`1`, r`$m$ and $c$ are both free.`], [r`0`, r`The constants must be removed, so you have to differentiate.`]],
      r`Count the free letters. Lines through one point are only a part of this family.`,
      { title: "Lines through one point: only the slope is free", axes: { ticks: false }, x: [-3, 3], y: [-3, 3], items: [{ kind: "line", through: [[0, 0], [2, 1]] }, { kind: "line", through: [[0, 0], [1, 2]] }, { kind: "line", through: [[0, 0], [2, -1]] }] }
    ),
    step(
      r`Anything that is fixed is not a constant to remove. All lines through $(1, 2)$ are $y - 2 = m(x - 1)$. Only $m$ is free, so the order is 1.`,
      r`$(y - k)^2 = 8(x - h)$, is a parabola with a fixed latus rectum of 8, and $h$, $k$ are free. What is the order?`,
      r`2`,
      [[r`3`, r`The 8 is fixed. It is not an arbitrary constant.`], [r`1`, r`Both $h$ and $k$ are free.`]],
      r`Count only the free letters.`
    ),
    step(
      r`Parabolas with axis parallel to the y axis are $y = ax^2 + bx + c$. Three free letters, so three derivatives: $\frac{d^3y}{dx^3} = 0$. In the same way, all straight lines give $\frac{d^2y}{dx^2} = 0$.`,
      r`All circles $(x - h)^2 + (y - k)^2 = p^2$, with $h, k, p$ free. What is the order?`,
      r`3`,
      [[r`2`, r`The radius $p$ is free too.`], [r`1`, r`The squares are not the order. Count the free letters.`]],
      r`Which letters can change from circle to circle? Count each one.`
    ),
    step(
      r`Read the degree from the final equation. For $y = mx + \frac{1}{m}$, one derivative gives $m = y'$. So $y = xy' + \frac{1}{y'}$, then $yy' = x(y')^2 + 1$: degree 2.`,
      r`For $y = mx + m^3$, what is the degree?`,
      r`3`,
      [[r`1`, r`1 is the order. Put $y'$ in place of $m$ and read its power.`], [r`2`, r`Here $m$ is cubed, not turned over.`]],
      r`Differentiate once to find what $m$ is. Then put that in place of $m$.`
    )
  ),

  "cetde-form-curve-family": teaching(
    r`Differentiate once for each constant. Remove the constants, but keep known functions.`,
    step(
      r`Take $y = cx^2$. Differentiate: $y' = 2cx$. From the start, $c = \frac{y}{x^2}$. Put it in: $y' = \frac{2y}{x}$, so $xy' = 2y$. No $c$ is left.`,
      r`What is the equation for $y = cx^3$?`,
      r`$xy' = 3y$`,
      [[r`$y' = 3cx^2$`, r`The $c$ is still there. Replace it using $y = cx^3$.`], [r`$xy' = y$`, r`That is for the lines $y = cx$.`]],
      r`$y' = 3cx^2$ and $c = \frac{y}{x^3}$.`
    ),
    step(
      r`Only the free letter must go. A known function like $e^x$ stays. For $xy = e^x + c$, differentiating gives $xy' + y = e^x$.`,
      r`What is the equation for $x^2y = e^x + c$?`,
      r`$x^2y' + 2xy = e^x$`,
      [[r`$x^2y' + 2xy = 0$`, r`$e^x$ is not a constant. Its derivative is $e^x$.`], [r`$x^2y' = e^x$`, r`$x^2y$ is a product. Both parts must be differentiated.`]],
      r`Differentiate both sides. Use the product rule on the left.`
    ),
    step(
      r`Two constants need two derivatives. For $y = a\cos(x + b)$, the second derivative is $-a\cos(x + b)$, which is $-y$. So $y'' + y = 0$.`,
      r`What is the equation for $y = ae^{2x} + be^{-2x}$?`,
      r`$y'' = 4y$`,
      [[r`$y'' = -4y$`, r`$(-2)^2$ is plus 4.`], [r`$y'' = 2y$`, r`Each derivative brings down 2, and you do it twice.`]],
      r`Differentiate twice and compare with $y$.`
    ),
    step(
      r`Sometimes one derivative leaves a constant still there. Then differentiate again. For $(x - a)^2 = 2(y - b)$, once gives $x - a = y'$, and again gives $1 = y''$. If a constant is still left, replace it using the first result.`,
      r`What is the equation for $(y - a)^2 = 4(x - b)$?`,
      r`$2y'' + (y')^3 = 0$`,
      [[r`$(y - a)y'' + (y')^2 = 0$`, r`$a$ is still there. The first derivative tells you what $y - a$ equals.`], [r`$y'' = 0$`, r`Here $y$ is squared, so after one derivative $y - a$ still multiplies $y'$.`]],
      r`Once gives $(y - a)y' = 2$. Use the product rule, then put $\frac{2}{y'}$ for $y - a$.`
    )
  ),

  "cetde-geometric-families": teaching(
    r`Write the standard equation with only the free constants. Then differentiate and remove them.`,
    step(
      r`First turn the words into an equation. A circle through the origin with centre $(a, 0)$ is $(x - a)^2 + y^2 = a^2$, or $x^2 + y^2 = 2ax$. Only $a$ is free.`,
      r`Circles through the origin with centres on the y axis are`,
      r`$x^2 + y^2 = 2ky$`,
      [[r`$x^2 + y^2 = 2kx$`, r`That has its centre on the x axis.`], [r`$x^2 + y^2 = k^2$`, r`That circle has its centre at the origin and does not pass through it.`]],
      r`The centre is $(0, k)$ and the radius is $k$.`,
      { title: "Circles through the origin, centres on the x axis", axes: { ticks: false }, items: [{ kind: "circle", center: [1, 0], r: 1 }, { kind: "circle", center: [2, 0], r: 2 }, { kind: "circle", center: [-1.5, 0], r: 1.5 }] }
    ),
    step(
      r`Now remove $a$. Since $y$ changes with $x$, the derivative of $y^2$ is $2yy'$. So differentiate $x^2 + y^2 = 2ax$ to get $2x + 2yy' = 2a$. This gives $a = x + yy'$. Put it back into the circle.`,
      r`What do you get?`,
      r`$y^2 = x^2 + 2xyy'$`,
      [[r`$y^2 = x^2 - 2xyy'$`, r`$2ax$ is $2x^2 + 2xyy'$. Both are plus.`], [r`$x^2 + y^2 = x + yy'$`, r`$x + yy'$ is $a$ only. The circle has $2ax$.`]],
      r`Write $x^2 + y^2 = 2x(x + yy')$ and collect.`
    ),
    step(
      r`A parabola with vertex at the origin and axis along the y axis is $x^2 = 4ay$. One constant, so one derivative is enough.`,
      r`What is its equation without $a$?`,
      r`$xy' = 2y$`,
      [[r`$2x = 4ay'$`, r`$a$ is still there. Take $4a$ from $x^2 = 4ay$.`], [r`$2xy' = y$`, r`That comes from $y^2 = 4ax$, the parabola along the x axis.`]],
      r`Put $4a = \frac{x^2}{y}$ into $2x = 4ay'$.`
    ),
    step(
      r`Circles with the same centre $(1, 2)$: $(x - 1)^2 + (y - 2)^2 = p^2$. Only $p$ is free. One derivative removes it: $(x - 1) + (y - 2)y' = 0$.`,
      r`Centre $(3, -1)$, any radius. What is $y'$?`,
      r`$\dfrac{3 - x}{y + 1}$`,
      [[r`$\dfrac{x - 3}{y + 1}$`, r`The term $x - 3$ changes sign when it crosses.`], [r`$\dfrac{3 - x}{y - 1}$`, r`The centre has $y = -1$, so the bracket is $y - (-1)$.`]],
      r`Write the circle with centre $(3, -1)$ first. Then differentiate it.`
    )
  ),

  "cetde-verify-solution": teaching(
    r`To check a solution, differentiate it and put it into the equation.`,
    step(
      r`To check a solution, find its derivatives and put them into the equation. For $y = e^{3x}$, $y' = 3e^{3x}$, so $y' = 3y$ holds.`,
      r`Which one satisfies $y'' + y = 0$?`,
      r`$y = \sin x$`,
      [[r`$y = e^x$`, r`Here $y''$ is $e^x$, so the sum is $2e^x$.`], [r`$y = x^2$`, r`Here $y''$ is 2, so you get $2 + x^2$.`]],
      r`You need $y''$ to be the minus of $y$.`
    ),
    step(
      r`With an unknown $m$, do the same. $y = e^{mx}$ in $y'' - 5y' + 6y = 0$ gives $m^2 - 5m + 6 = 0$. With $e^{-mx}$, each derivative brings down $-m$.`,
      r`$y = e^{-mx}$ solves $y'' + 5y' + 4y = 0$. What is $m$?`,
      r`1 or 4`,
      [[r`$-1$ or $-4$`, r`That is for $e^{mx}$. Here $y'$ brings down $-m$.`], [r`2 or 3`, r`Their product must be 4, from the last number.`]],
      r`Here $y' = -me^{-mx}$. Find $y''$ too, put both in, and cancel $e^{-mx}$.`
    ),
    step(
      r`If $x$ and $y$ are both given through $t$, then $\frac{dy}{dx}$ is $\frac{dy}{dt}$ divided by $\frac{dx}{dt}$.`,
      r`$x = t^2$, $y = t^3$. What is $\frac{dy}{dx}$?`,
      r`$\dfrac{3t}{2}$`,
      [[r`$3t^2$`, r`That is only $\frac{dy}{dt}$. Divide by $\frac{dx}{dt}$.`], [r`$\dfrac{2}{3t}$`, r`You divided the wrong way round.`]],
      r`Differentiate $x$ and $y$ with respect to $t$. Then divide.`
    ),
    step(
      r`To name the family, solve the equation. $y\,\frac{dy}{dx} = x$ gives $y\,dy = x\,dx$, so $y^2 - x^2 = c$. When $c$ is not 0, these are hyperbolas.`,
      r`What does $x + y\,\dfrac{dy}{dx} = 0$ give?`,
      r`Circles`,
      [[r`Hyperbolas`, r`Here the two squares come with a plus sign.`], [r`Straight lines`, r`Both $x$ and $y$ become squared when you integrate.`]],
      r`Write $y\,dy = -x\,dx$ and integrate.`
    )
  ),
};
