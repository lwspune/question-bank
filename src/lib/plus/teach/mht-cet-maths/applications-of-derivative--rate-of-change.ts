import { step, teaching } from "../core";
import { angle, draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Applications of Derivative: Rate of Change and Related Rates. */
export const TEACH: TeachSet = {
  "cetaod-rate-chain-foundation": teaching(
    r`A rate is a derivative. One quantity against another is the ratio of their derivatives.`,
    step(
      r`When a side grows with time, everything built from it grows too: $\dfrac{dQ}{dt} = \dfrac{dQ}{ds}\times\dfrac{ds}{dt}$. For a square, $A = s^2$ gives $\dfrac{dA}{dt} = 2s\dfrac{ds}{dt}$.`,
      r`An equilateral triangle has $A = \dfrac{\sqrt{3}}{4}s^2$. $s$ grows at $\sqrt{3}$ cm/s. What is $\dfrac{dA}{dt}$ when $s = 4$?`,
      r`$6$ cm$^2$/s`,
      [[r`$12$ cm$^2$/s`, r`You used $s^2$ as it is. Differentiate: $s^2$ becomes $2s$.`], [r`$2\sqrt{3}$ cm$^2$/s`, r`That is $\dfrac{dA}{ds}$. Multiply by how fast $s$ grows.`]],
      r`$\dfrac{dA}{dt} = \dfrac{\sqrt{3}}{4} \times 2s \times \dfrac{ds}{dt}$.`
    ),
    step(
      r`"How fast is it being forgotten" is also a derivative. For $(1 - 0.1t)^2$ it is $2(1 - 0.1t)$ times the derivative of the inside. The magnitude drops the minus.`,
      r`Facts remembered after $t$ days: $50(1 - 0.1t)^2$. What is the magnitude of the rate of forgetting at $t = 4$?`,
      r`$6$`,
      [[r`$18$`, r`That is how many are still remembered, not how fast they go.`], [r`$60$`, r`You forgot the derivative of the inside, which is $-0.1$.`]],
      r`The derivative is $50 \times 2(1 - 0.1t) \times (-0.1)$.`
    ),
    step(
      r`The rate of $Q$ with respect to another quantity $P$ is not $Q$ divided by $P$. Differentiate both with the same letter, then divide: $\dfrac{dQ}{dP} = \dfrac{dQ/dr}{dP/dr}$.`,
      r`A circle has radius 5. What is the rate of change of its area with respect to its circumference?`,
      r`$5$`,
      [[r`$\dfrac{5}{2}$`, r`You divided area by circumference. Differentiate both first.`], [r`$10\pi$`, r`That is $\dfrac{dA}{dr}$. Now divide by $\dfrac{dC}{dr}$.`]],
      r`$A = \pi r^2$ and $C = 2\pi r$. Find both derivatives.`
    ),
    step(
      r`A sphere has $V = \frac{4}{3}\pi r^3$ and $S = 4\pi r^2$. The same two moves work for volume against surface area.`,
      r`What is $\dfrac{dV}{dS}$ for a sphere when $r = 6$?`,
      r`$3$`,
      [[r`$2$`, r`That is $V$ divided by $S$. Differentiate each first.`], [r`$6$`, r`$\dfrac{dS}{dr}$ is $8\pi r$, with a 2 from the power.`]],
      r`$\dfrac{dV}{dr} = 4\pi r^2$ and $\dfrac{dS}{dr} = 8\pi r$. Divide.`
    )
  ),

  "cetaod-related-rates-circle-sphere-square": teaching(
    r`Write the shape's formula, differentiate with respect to time, then put in the numbers. Shrinking is minus.`,
    step(
      r`A ripple is a circle, $A = \pi r^2$. Differentiate with respect to time: $\dfrac{dA}{dt} = 2\pi r\dfrac{dr}{dt}$. Then put in the moment you want.`,
      r`The radius grows at 3 cm/s. How fast is the area growing when $r = 7$ cm?`,
      r`$42\pi$ cm$^2$/s`,
      [[r`$14\pi$ cm$^2$/s`, r`You left out how fast the radius grows.`], [r`$147\pi$ cm$^2$/s`, r`You used the area itself. Differentiate it first.`]],
      r`$2\pi \times 7 \times 3$.`
    ),
    step(
      r`For a balloon, $S = 4\pi r^2$, so $\dfrac{dS}{dt} = 8\pi r\dfrac{dr}{dt}$. Use one unit all the way: 1 m is 100 cm.`,
      r`$r = 2$ m and the radius grows at 3 cm/s. What is $\dfrac{dS}{dt}$ in cm$^2$/s?`,
      r`$4800\pi$`,
      [[r`$48\pi$`, r`You mixed metres and cm. Change 2 m into cm first.`], [r`$480000\pi$`, r`That uses $4\pi r^2$, which belongs to the volume's rate. Surface has $8\pi r$.`]],
      r`Use $r = 200$ in $8\pi r \times 3$.`
    ),
    step(
      r`For volume, $\dfrac{dV}{dt} = 4\pi r^2\dfrac{dr}{dt}$. Melting makes $\dfrac{dV}{dt}$ minus, so the radius comes out minus too: it is shrinking.`,
      r`A snowball loses $72\pi$ cm$^3$/s. What happens to its radius when $r = 3$ cm?`,
      r`Decreases at 2 cm/s`,
      [[r`Increases at 2 cm/s`, r`The ball is melting, so the radius cannot grow.`], [r`Decreases at 3 cm/s`, r`That used $8\pi r$. Volume gives $4\pi r^2$.`]],
      r`$-72\pi = 4\pi \times 9 \times \dfrac{dr}{dt}$.`
    ),
    step(
      r`Sometimes one rate is given and another is wanted. Go through the side: from $A = a^2$ find $\dfrac{da}{dt}$, then use it in $P = 4a$.`,
      r`A square's area falls at 12 cm$^2$/s. When the side is 3 cm, how fast does the perimeter fall?`,
      r`$8$ cm/s`,
      [[r`$2$ cm/s`, r`That is how fast one side falls. The perimeter has four.`], [r`$48$ cm/s`, r`You multiplied the area's rate by 4. Find the side's rate first.`]],
      r`$12 = 2 \times 3 \times \dfrac{da}{dt}$.`
    )
  ),

  "cetaod-related-rates-cone-bowl-cylinder": teaching(
    r`Get $V$ with only one letter, then differentiate. A melting coat uses the outer radius.`,
    step(
      r`A cylinder's radius stays fixed, so $V = \pi R^2 h$ has only one thing changing: $h$. Then $\dfrac{dV}{dt} = \pi R^2\dfrac{dh}{dt}$.`,
      r`A tank has radius 5 m. The water level rises 2 m/s. How fast does the volume grow?`,
      r`$50\pi$ m$^3$/s`,
      [[r`$10\pi$ m$^3$/s`, r`The radius is squared.`], [r`$20\pi$ m$^3$/s`, r`$R$ does not change, so do not differentiate $R^2$.`]],
      r`$\pi \times 25 \times 2$.`
    ),
    step(
      r`A cone has two lengths, $r$ and $h$. Use how they are tied, and replace $r$ BEFORE you differentiate. With $r = \frac{h}{2}$, $V = \frac{1}{3}\pi r^2h$ becomes $\dfrac{\pi h^3}{12}$.`,
      r`A cone has $r = \frac{h}{3}$. What is $V$ using only $h$?`,
      r`$\dfrac{\pi h^3}{27}$`,
      [[r`$\dfrac{\pi h^3}{9}$`, r`You left out the $\frac{1}{3}$ of the cone formula.`], [r`$\dfrac{\pi h^2}{9}$`, r`$r$ must be squared before you multiply by $h$.`]],
      r`Put $r = \frac{h}{3}$ into $\frac{1}{3}\pi r^2 h$.`
    ),
    step(
      r`Now differentiate and solve for the rate you want. From $V = \dfrac{\pi h^3}{12}$ you get $\dfrac{dV}{dt} = \dfrac{\pi h^2}{4}\dfrac{dh}{dt}$.`,
      r`Water flows into that cone, with $r = \frac{h}{2}$, at $8\pi$ cm$^3$/s. How fast does the level rise when $h = 4$?`,
      r`$2$ cm/s`,
      [[r`$\dfrac{1}{2}$ cm/s`, r`You divided the wrong way round.`], [r`$\dfrac{3}{2}$ cm/s`, r`You divided by the volume. Use the derivative.`]],
      r`$8\pi = \dfrac{\pi \times 16}{4}\times\dfrac{dh}{dt}$.`,
      draw("The water inside the cone", { V: [0, 0], L: [-4, 8], R: [4, 8], A: [-2, 4], B: [2, 4], C: [0, 4] }, [side("V", "L", undefined, false), side("V", "R", undefined, false), side("L", "R", undefined, false), side("A", "C", undefined, false), side("C", "B", "r", false), side("V", "C", "h")])
    ),
    step(
      r`Ice coats a ball of radius $R$, with thickness $x$. The ice ends at radius $R + x$, so $\dfrac{dV}{dt} = 4\pi(R + x)^2\dfrac{dx}{dt}$.`,
      r`A ball of radius 8 cm has ice 2 cm thick, melting at $200\pi$ cm$^3$/s. How fast does the ice get thinner?`,
      r`$\dfrac{1}{2}$ cm/s`,
      [[r`$\dfrac{25}{32}$ cm/s`, r`You used the ball's radius. Use the outer one, with the ice.`], [r`$\dfrac{25}{2}$ cm/s`, r`You used only the thickness as the radius.`]],
      r`Outer radius is $8 + 2 = 10$. So $200\pi = 400\pi \times \dfrac{dx}{dt}$.`
    )
  ),

  "cetaod-ladder-sliding-rod": teaching(
    r`Write $x^2 + y^2 = L^2$ and differentiate it. Keep one unit.`,
    step(
      r`A ladder against a wall makes a right triangle. Its length never changes, so $x^2 + y^2 = L^2$ at every moment.`,
      r`A 10 m ladder has its foot 6 m from the wall. How high up is its top?`,
      r`$8$ m`,
      [[r`$4$ m`, r`Subtract the squares, not the lengths.`], [r`$\sqrt{136}$ m`, r`The ladder is the longest side, so take away.`]],
      r`$y^2 = 100 - 36$.`,
      draw("A ladder against a wall", { W: [0, 0], F: [6, 0], T: [0, 8] }, [side("W", "F", "6", false), side("W", "T", "y", false), side("F", "T", "10", false), angle("W", "F", "T")])
    ),
    step(
      r`Differentiate: $2x\dfrac{dx}{dt} + 2y\dfrac{dy}{dt} = 0$. So $\dfrac{dy}{dt} = -\dfrac{x}{y}\dfrac{dx}{dt}$. Minus means the top is coming down.`,
      r`Now $x = 6$, $y = 8$ and the foot moves out at 4 m/s. What does the top do?`,
      r`Comes down at 3 m/s`,
      [[r`Comes down at $\dfrac{16}{3}$ m/s`, r`The fraction is $\frac{x}{y}$, foot over height.`], [r`Goes up at 3 m/s`, r`The foot moves away, so the top cannot rise.`]],
      r`$\dfrac{dy}{dt} = -\dfrac{6}{8}\times 4$.`
    ),
    step(
      r`Before you put numbers in, use one unit. 1 m is 100 cm. Then answer in the unit the question asks for.`,
      r`A ladder has $x = 3$ m, $y = 4$ m. The foot moves out at $0.4$ m/s. How fast does the top fall, in cm/s?`,
      r`30`,
      [[r`$0.3$`, r`That is in metres per second. Change it to cm.`], [r`$\dfrac{160}{3}$`, r`You used $\frac{y}{x}$. It is $\frac{x}{y}$.`]],
      r`Fall speed is $\dfrac{3}{4} \times 0.4$ m/s. Then change to cm.`
    ),
    step(
      r`For a plane flying level at height $h$, the distance from you is $z$, with $z^2 = x^2 + h^2$. Since $h$ is fixed, $\dfrac{dz}{dt} = \dfrac{x}{z}\dfrac{dx}{dt}$.`,
      r`A plane 3 km high flies towards you at 500 km/h. How fast does the distance shrink when it is 5 km from you?`,
      r`$400$ km/h`,
      [[r`$500$ km/h`, r`Only part of the speed goes towards you.`], [r`$300$ km/h`, r`The top of the fraction is the ground distance, not the height.`]],
      r`First $x = \sqrt{25 - 9}$. Then use $\dfrac{x}{z}$.`,
      draw("A plane flying towards you", { O: [0, 0], F: [4, 0], P: [4, 3] }, [side("O", "F", "x", false), side("F", "P", "3"), side("O", "P", "z", false), angle("F", "P", "O")], { O: "you", P: "plane" })
    )
  ),

  "cetaod-point-moving-on-curve": teaching(
    r`On a curve, $\dfrac{dy}{dt} = f'(x)\dfrac{dx}{dt}$. Find it first, then use it.`,
    step(
      r`A point that stays on $y = f(x)$ cannot move $x$ and $y$ freely. Its rates are tied: $\dfrac{dy}{dt} = f'(x)\dfrac{dx}{dt}$.`,
      r`A point moves on $y = x^3$ with $\dfrac{dx}{dt} = 2$. What is $\dfrac{dy}{dt}$ at $x = 2$?`,
      r`24`,
      [[r`12`, r`That is only the slope. Multiply by $\dfrac{dx}{dt}$.`], [r`16`, r`You used $y$, not the slope of the curve.`]],
      r`The slope is $3x^2$. Then multiply by 2.`
    ),
    step(
      r`"$y$ increases 3 times as fast as $x$" means $\dfrac{dy}{dt} = 3\dfrac{dx}{dt}$. The $\dfrac{dx}{dt}$ cancels, and you solve for the point.`,
      r`On $y^2 = 18x$, where does $y$ increase 3 times as fast as $x$?`,
      r`$\left(\dfrac{1}{2},\ 3\right)$`,
      [[r`$\left(3,\ \dfrac{1}{2}\right)$`, r`You swapped them. $x$ is written first.`], [r`$(2,\ 6)$`, r`There $\dfrac{dy}{dt}$ is only $\frac{3}{2}$ times $\dfrac{dx}{dt}$.`]],
      r`$2y\dfrac{dy}{dt} = 18\dfrac{dx}{dt}$. Put $\dfrac{dy}{dt} = 3\dfrac{dx}{dt}$.`
    ),
    step(
      r`For distance from the origin, $D = \sqrt{x^2 + y^2}$, and $\dfrac{dD}{dt} = \dfrac{x\dot{x} + y\dot{y}}{D}$. The dot means rate with time.`,
      r`A point is at $(3, 4)$ with $\dot{x} = 1$ and $\dot{y} = 2$. How fast is $D$ growing?`,
      r`$\dfrac{11}{5}$`,
      [[r`11`, r`That is only the top. Divide by $D$.`], [r`$\sqrt{5}$`, r`That is the speed of the point, not how fast $D$ grows.`]],
      r`Top: $3 \times 1 + 4 \times 2$. $D = 5$.`
    ),
    step(
      r`A triangle with one moving corner: write its area in $x$ first. With $A(a, 0)$, $B(0, b)$ and $C(x, x)$ between $O$ and $AB$, the area is $\frac{1}{2}\left(ab - (a+b)x\right)$.`,
      r`$A(4, 0)$, $B(0, 2)$ and $C(x, x)$ is near $O$. What is $\dfrac{ds}{dx}$ for the area $s$?`,
      r`$-3$`,
      [[r`$3$`, r`As $C$ moves towards $AB$, the area gets smaller.`], [r`$-6$`, r`You lost the half in the area.`]],
      r`$s = \frac{1}{2}(8 - 6x)$. Differentiate.`,
      draw("The moving corner C", { O: [0, 0], A: [4, 0], B: [0, 2], C: [0.8, 0.8] }, [side("A", "B", undefined, false), side("A", "C", undefined, false), side("B", "C", undefined, false), side("O", "A"), side("O", "B")], { O: "O", A: "A", B: "B", C: "C" })
    )
  ),

  "cetaod-rectilinear-motion": teaching(
    r`$v = \dfrac{ds}{dt}$ and $a = \dfrac{dv}{dt}$. At rest means $v = 0$.`,
    step(
      r`$s$ tells where the particle is. How fast $s$ changes is the velocity, $v = \dfrac{ds}{dt}$. How fast $v$ changes is the acceleration, $a = \dfrac{dv}{dt}$.`,
      r`$s = t^3 + 2t^2$. What is the velocity at $t = 2$?`,
      r`20`,
      [[r`16`, r`That is the distance $s$. Differentiate first.`], [r`12`, r`You dropped the $2t^2$ part.`]],
      r`$v = 3t^2 + 4t$.`
    ),
    step(
      r`"Comes to rest" means $v = 0$. Solve that for $t$, then find whatever is asked at that time.`,
      r`$s = 24t - 3t^2$. How far has it gone when it comes to rest?`,
      r`48`,
      [[r`4`, r`That is the time when it stops. Put it into $s$.`], [r`24`, r`That is the speed at the start, not a distance.`]],
      r`$v = 24 - 6t = 0$, then find $s$ at that $t$.`
    ),
    step(
      r`For a ball thrown up, "hits the ground" means $s = 0$ again. Find that $t$, then $v$. Going down, $v$ is minus.`,
      r`$s = 64t - 16t^2$. What is the velocity when it hits the ground?`,
      r`$-64$`,
      [[r`0`, r`$v = 0$ is at the top of the flight.`], [r`64`, r`On the way down the velocity is minus.`]],
      r`$s = 0$ at $t = 4$. Put it in $v = 64 - 32t$.`
    ),
    step(
      r`If $s$ is given using $v$, differentiate both sides with respect to time. The left side becomes $v$, and the right side has $\dfrac{dv}{dt}$, which is $a$.`,
      r`$s = \dfrac{v^2}{8}$. What is the acceleration, with $v \neq 0$?`,
      r`$4$`,
      [[r`$\dfrac{v}{4}$`, r`That is $\dfrac{ds}{dv}$. You still need the $a$ that comes with it.`], [r`$\dfrac{1}{4}$`, r`It is upside down. Solve $\dfrac{v}{4}\,a = v$.`]],
      r`$v = \dfrac{2v}{8}\times a$.`
    )
  ),

  "cetaod-integrate-rate-back": teaching(
    r`Rate given, quantity wanted: integrate, and add the starting value.`,
    step(
      r`This is the reverse of differentiating. Acceleration is the rate of velocity, so integrate it to get velocity. From rest, $v = 0$ at $t = 0$.`,
      r`A particle starts from rest with $a = 3t^2$. What is $v$ at $t = 2$?`,
      r`8`,
      [[r`12`, r`That is the acceleration at that time. Integrate it.`], [r`24`, r`When you integrate, divide by the new power.`]],
      r`The integral of $3t^2$ is $t^3$.`
    ),
    step(
      r`Often the moment is hidden: "when the acceleration is zero". First solve $a = 0$ for $t$, then find $v$ at that $t$.`,
      r`A particle starts from rest with $a = 6 - t$. What is $v$ when the acceleration is zero?`,
      r`18`,
      [[r`6`, r`That is the time. Now find the velocity at it.`], [r`36`, r`The integral of $t$ is $\dfrac{t^2}{2}$.`]],
      r`$v = 6t - \dfrac{t^2}{2}$. Which $t$ makes $a = 0$?`
    ),
    step(
      r`For production, the integral gives only the extra made. Add what was made before: new level $= P_0 + \displaystyle\int_0^n \dfrac{dP}{dx}\,dx$.`,
      r`A firm makes 500 items. $\dfrac{dP}{dx} = 30 - 3\sqrt{x}$ for extra workers $x$. What is the level with 4 more workers?`,
      r`604`,
      [[r`104`, r`That is only the extra. Add the 500.`], [r`596`, r`The integral of $3\sqrt{x}$ is $2x^{3/2}$.`]],
      r`The integral is $30x - 2x^{3/2}$. Put $x = 4$.`
    )
  ),
};
