import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Applications of Derivative: Angle Between Curves, Orthogonality, and Nearest Distance. */
export const TEACH: TeachSet = {
  "cetaod-slopes-at-intersection": teaching(
    r`Solve the two curves together for the point. Then put that point into each $\dfrac{dy}{dx}$.`,
    step(
      r`Two curves cross at a point, and each one heads its own way there. To compare the two directions, first find the point: solve the equations together.`,
      r`$y = x^2$ and $y = 4x$ meet at $(0, 0)$ and at one more point. Which one?`,
      r`$(4, 16)$`,
      [[r`$(4, 4)$`, r`4 is the value of $x$. Put it in a curve to get $y$.`], [r`$(16, 4)$`, r`You swapped them. $x$ is written first.`]],
      r`At the meeting point $x^2 = 4x$. Take $x$ not zero, then find $y$.`
    ),
    step(
      r`The direction of a curve at a point is its tangent slope, $\dfrac{dy}{dx}$. Differentiate, then put the point in. For $y = x^3$ at $(1, 1)$, $3x^2$ becomes 3.`,
      r`What is the slope of $y = x^2 + x$ at $(2, 6)$?`,
      r`5`,
      [[r`$2x + 1$`, r`That is the slope at a general point. Put in the $x$ of this point.`], [r`6`, r`6 is the height $y$ there, not the slope.`]],
      r`$\dfrac{dy}{dx} = 2x + 1$. Now use $x = 2$.`
    ),
    step(
      r`When $y$ is squared, differentiate both sides as they stand: $y^2$ gives $2y\dfrac{dy}{dx}$. Do not drop that $\dfrac{dy}{dx}$. Then solve for it.`,
      r`For $x^2 + y^2 = 25$, what is the slope at $(3, 4)$?`,
      r`$-\dfrac{3}{4}$`,
      [[r`$\dfrac{3}{4}$`, r`The $2x$ changes sign when it moves to the other side.`], [r`$-\dfrac{4}{3}$`, r`You turned it over. Divide by the number with $\dfrac{dy}{dx}$.`]],
      r`$2x + 2y\dfrac{dy}{dx} = 0$. Put $x = 3$, $y = 4$.`
    ),
    step(
      r`Now do this for both curves at the same point. The two slopes, $m_1$ and $m_2$, are all you need for the angle.`,
      r`$y = x^2$ and $x = y^2$ meet at $(1, 1)$. What are the two slopes there?`,
      r`$2$ and $\dfrac{1}{2}$`,
      [[r`$2$ and $2$`, r`For $x = y^2$ you get $1 = 2y\dfrac{dy}{dx}$. Solve for $\dfrac{dy}{dx}$.`], [r`$2$ and $1$`, r`For the second curve $1 = 2y\dfrac{dy}{dx}$. Do not lose the 2.`]],
      r`First curve: $\dfrac{dy}{dx} = 2x$. Second curve: $1 = 2y\dfrac{dy}{dx}$.`,
      { title: "Two curves meeting at P", points: { P: [1, 1] }, names: { P: "P(1, 1)" }, axes: true, items: [{ kind: "curve", f: "x^2", x: [0, 1.5], label: "y = x²" }, { kind: "curve", f: "sqrt(x)", x: [0, 2.2], label: "x = y²" }] }
    )
  ),

  "cetaod-angle-between-curves": teaching(
    r`Meet, two slopes, then $\tan\theta = \left|\dfrac{m_1 - m_2}{1 + m_1 m_2}\right|$.`,
    step(
      r`The angle between two curves is the angle between their tangents where they meet. With slopes $m_1$ and $m_2$: $\tan\theta = \left|\dfrac{m_1 - m_2}{1 + m_1 m_2}\right|$.`,
      r`The slopes are $3$ and $\dfrac{1}{2}$. What is $\tan\theta$?`,
      r`1`,
      [[r`$\dfrac{7}{5}$`, r`The top takes one slope away from the other. It does not add them.`], [r`5`, r`The bottom is 1 plus the product, not 1 minus.`]],
      r`Top: $3 - \dfrac{1}{2}$. Bottom: $1 + 3 \times \dfrac{1}{2}$.`
    ),
    step(
      r`Keep each slope's sign inside the formula. The bars then remove any minus from the answer, so you get the sharp angle.`,
      r`The slopes are $-2$ and $2$. What is $\tan\theta$?`,
      r`$\dfrac{4}{3}$`,
      [[r`0`, r`$-2 - 2$ is $-4$. Taking away 2 from $-2$ does not give 0.`], [r`$\dfrac{4}{5}$`, r`The product of $-2$ and $2$ is minus, so the bottom is $1 - 4$.`]],
      r`Top: $-2 - 2$. Bottom: $1 + (-2)(2)$.`
    ),
    step(
      r`In a full question, find the slopes first. A curve like $xy = 6$ is $y = \dfrac{6}{x}$, so its slope is $-\dfrac{6}{x^2}$. In the same way, $y = \dfrac{6}{x^2}$ has slope $-\dfrac{12}{x^3}$.`,
      r`$xy = 2$ and $x^2 y = 4$ meet at $(2, 1)$. What is $\tan\theta$?`,
      r`$\dfrac{1}{3}$`,
      [[r`1`, r`Two minus slopes have a plus product. The bottom is 1 plus it.`], [r`3`, r`The fraction is upside down. The difference of the slopes goes on top.`]],
      r`The curves are $y = \dfrac{2}{x}$ and $y = \dfrac{4}{x^2}$. Find both slopes at $x = 2$.`
    ),
    step(
      r`For $y = a^x$ the slope is $a^x \log a$. Every such curve passes through $(0, 1)$, and there the slope is just $\log a$.`,
      r`$y = 2^x$ and $y = 5^x$ meet at $(0, 1)$. What is $\tan\theta$?`,
      r`$\dfrac{\log\frac{5}{2}}{1 + \log 2\,\log 5}$`,
      [[r`$\dfrac{\log\frac{5}{2}}{1 - \log 2\,\log 5}$`, r`The bottom of the formula has a plus.`], [r`$\dfrac{3}{11}$`, r`You took the slopes as 2 and 5. Differentiate $a^x$ first.`]],
      r`The slopes are $\log 2$ and $\log 5$. Put them in the formula.`
    )
  ),

  "cetaod-curve-meets-axis-angle": teaching(
    r`With the X-axis, $\tan\theta = |m|$. With the Y-axis, $\tan\theta = \dfrac{1}{|m|}$.`,
    step(
      r`The X-axis is flat, with slope 0. So the angle a curve makes with it is just how steep its tangent is there: $\tan\theta = |m|$.`,
      r`The tangent has slope $\sqrt{3}$. What angle does it make with the X-axis?`,
      r`$60^\circ$`,
      [[r`$30^\circ$`, r`$\tan 30^\circ$ is $\dfrac{1}{\sqrt{3}}$, not $\sqrt{3}$.`], [r`$90^\circ$`, r`$90^\circ$ is for a tangent that stands straight up.`]],
      r`Which angle has $\tan$ equal to $\sqrt{3}$?`,
      { title: "Angle of the tangent with the X-axis", points: { O: [0, 0], A: [1.6, 0], B: [1, 1.5] }, names: { O: "O" }, axes: { ticks: false }, items: [{ kind: "curve", f: "1.5*x+0.4*x^2", x: [-1, 1.3] }, { kind: "line", through: ["O", "B"] }, { kind: "angle", at: "O", from: "A", to: "B", label: "θ" }] }
    ),
    step(
      r`For a mixed equation, differentiate every term, then put in the point. At $(0, 0)$, any part that still has an $x$ or a $y$ in it becomes 0.`,
      r`For $x^2 + y^2 + 2x - y = 0$, what is the slope at $(0, 0)$?`,
      r`2`,
      [[r`$-2$`, r`You have $2 - \dfrac{dy}{dx} = 0$. Check the sign when you move it.`], [r`$\dfrac{1}{2}$`, r`It is upside down. The number without $\dfrac{dy}{dx}$ moves across.`]],
      r`$2x + 2y\dfrac{dy}{dx} + 2 - \dfrac{dy}{dx} = 0$. Put $x = 0$, $y = 0$.`
    ),
    step(
      r`A minus slope only means the tangent goes down. Take its size, $|m|$, to get the sharp angle.`,
      r`$x^3 + y^2 + 2x + 2y = 0$ passes through $(0, 0)$. What sharp angle does it make there with the X-axis?`,
      r`$\dfrac{\pi}{4}$`,
      [[r`$\dfrac{\pi}{2}$`, r`That needs an upright tangent. Here $\dfrac{dy}{dx}$ comes out as a plain number.`], [r`0`, r`0 needs a flat tangent. The $2x$ gives it a slope.`]],
      r`At $(0, 0)$ only $2 + 2\dfrac{dy}{dx} = 0$ is left.`
    ),
    step(
      r`The Y-axis stands at $90^\circ$ to the X-axis. So against the Y-axis you get what is left of $90^\circ$, and $\tan\theta = \dfrac{1}{|m|}$.`,
      r`A curve has slope $\sqrt{3}$ where it meets the Y-axis. What angle does it make with the Y-axis?`,
      r`$30^\circ$`,
      [[r`$60^\circ$`, r`That is the angle with the X-axis.`], [r`$45^\circ$`, r`$45^\circ$ comes only when the slope is 1 or $-1$.`]],
      r`Here $\tan\theta = \dfrac{1}{\sqrt{3}}$.`
    )
  ),

  "cetaod-orthogonal-intersection": teaching(
    r`Right angle: $m_1 m_2 = -1$. Then use the simple curve to cancel $x$ and $y$.`,
    step(
      r`Two curves cross at right angles when their tangents there are perpendicular. Then $m_1 m_2 = -1$.`,
      r`One slope is $\dfrac{2}{3}$. For a right angle, what is the other?`,
      r`$-\dfrac{3}{2}$`,
      [[r`$\dfrac{3}{2}$`, r`Then the product is plus 1. A sign is missing.`], [r`$-\dfrac{2}{3}$`, r`The product is then $-\dfrac{4}{9}$. It must be $-1$.`]],
      r`$\dfrac{2}{3} \times m = -1$. Find $m$.`,
      { title: "Crossing at right angles", points: { O: [0, 0], P: [1.414, 1.414], T: [0, 2.828] }, names: { P: "P" }, items: [{ kind: "circle", center: "O", r: 2, label: "circle" }, { kind: "line", through: ["O", "P"] }, { kind: "line", through: ["P", "T"], label: "tangent" }, { kind: "angle", at: "P", from: "O", to: "T" }] }
    ),
    step(
      r`One curve often has an unknown letter in it. Differentiate as usual and let the letter stay, like any other number.`,
      r`For $x^2 + ky^2 = 5$, what is $\dfrac{dy}{dx}$?`,
      r`$-\dfrac{x}{ky}$`,
      [[r`$\dfrac{x}{ky}$`, r`The $2x$ changes sign when it moves across.`], [r`$-\dfrac{kx}{y}$`, r`$k$ multiplies $\dfrac{dy}{dx}$, so it goes to the bottom.`]],
      r`$2x + 2ky\dfrac{dy}{dx} = 0$.`
    ),
    step(
      r`Now multiply the two slopes and put $-1$. Some $x$ and $y$ are left. Replace $y^2$ using the simpler curve, and $x$ cancels.`,
      r`$y^2 = 4x$ has slope $\dfrac{2}{y}$, and $x^2 + ky^2 = 5$ has slope $-\dfrac{x}{ky}$. They cross at right angles. What is $k$?`,
      r`$\dfrac{1}{2}$`,
      [[r`$-\dfrac{1}{2}$`, r`Both sides are minus, so the minus signs cancel.`], [r`2`, r`You reach $4k = 2$. Divide 2 by 4.`]],
      r`$-\dfrac{2x}{ky^2} = -1$, so $ky^2 = 2x$. Now put $y^2 = 4x$.`
    ),
    step(
      r`The plan never changes: two slopes, product $-1$, then swap $y^2$. You do not need to find the meeting point itself.`,
      r`$y^2 = 8x$ and $4x^2 + by^2 = 12$ cross at right angles. What is $b$?`,
      r`2`,
      [[r`$\dfrac{1}{2}$`, r`You reach $8b = 16$. Divide 16 by 8.`], [r`$-2$`, r`The two minus signs cancel, so $b$ is plus.`]],
      r`The slopes are $\dfrac{4}{y}$ and $-\dfrac{4x}{by}$. Multiply and put $-1$.`
    )
  ),

  "cetaod-shortest-distance-parallel-tangent": teaching(
    r`Nearest point: tangent parallel to the line. Find it, then use the distance formula.`,
    step(
      r`Slide a line parallel to itself until it just touches the curve. That touching point is the nearest one. So there the tangent is parallel to the line.`,
      r`The line is $y = 3x - 5$. At the nearest point of a curve, what is $\dfrac{dy}{dx}$?`,
      r`3`,
      [[r`$-\dfrac{1}{3}$`, r`That slope is perpendicular to the line. The tangent runs alongside it.`], [r`$-5$`, r`$-5$ is where the line cuts the Y-axis. It is not the slope.`]],
      r`Parallel lines have equal slopes. Read the slope of the line.`,
      { title: "The tangent at the nearest point", points: { P: [1, 1] }, names: { P: "P" }, axes: { ticks: false }, y: [-3, 5], items: [{ kind: "curve", f: "x^2", x: [-1.5, 2.2] }, { kind: "curve", f: "2*x-4", x: [0, 3], label: "line" }, { kind: "curve", f: "2*x-1", x: [-0.5, 2.5], label: "tangent", tone: "amber" }] }
    ),
    step(
      r`So put $\dfrac{dy}{dx}$ of the curve equal to the slope of the line, and solve. That gives the nearest point.`,
      r`Which point of $y = x^2$ is nearest to $y = 4x - 9$?`,
      r`$(2, 4)$`,
      [[r`$(4, 16)$`, r`The slope of the curve is $2x$. Put $2x = 4$, not $x = 4$.`], [r`$(0, 0)$`, r`The tangent there is flat. The line is not flat.`]],
      r`$2x = 4$. Then find $y$ on the curve.`
    ),
    step(
      r`Now measure from that point, called $(x_0, y_0)$, to the line. First bring every term of the line to one side: $ax + by + c = 0$. The distance is $\dfrac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}$.`,
      r`How far is $(1, 2)$ from the line $3x + 4y - 1 = 0$?`,
      r`2`,
      [[r`10`, r`That is only the top. Divide by $\sqrt{a^2 + b^2}$.`], [r`$\dfrac{10}{7}$`, r`The bottom is the root of $3^2 + 4^2$, not $3 + 4$.`]],
      r`Top: $3 + 8 - 1$. Bottom: $\sqrt{9 + 16}$.`
    ),
    step(
      r`If the curve is $x = y^2$, differentiate both sides: $1 = 2y\dfrac{dy}{dx}$. So its slope is $\dfrac{1}{2y}$. Then do the same two moves.`,
      r`What is the shortest distance from $x = y^2$ to the line $x - 2y + 4 = 0$?`,
      r`$\dfrac{3}{\sqrt{5}}$`,
      [[r`$\dfrac{4}{\sqrt{5}}$`, r`That is measured from $(0, 0)$. The tangent there is not parallel to the line.`], [r`3`, r`That is only the top. Divide by $\sqrt{1 + 4}$.`]],
      r`The line has slope $\dfrac{1}{2}$. Put $\dfrac{1}{2y} = \dfrac{1}{2}$ to find the point.`
    )
  ),
};
