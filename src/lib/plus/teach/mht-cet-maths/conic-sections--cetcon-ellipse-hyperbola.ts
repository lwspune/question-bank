import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Conic Sections: Ellipse and Hyperbola. */
export const TEACH: TeachSet = {
  "cetcon-eccentricity": teaching(
    r`Ellipse: $e = \sqrt{1 - \frac{\text{small}}{\text{big}}}$. Hyperbola: $e = \sqrt{1 + \frac{b^2}{a^2}}$.`,
    step(
      r`Eccentricity $e$ tells how stretched an ellipse is. It is 0 for a circle and below 1 for an ellipse. For $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ with $a > b$, $e = \sqrt{1 - \frac{b^2}{a^2}}$.`,
      r`What is $e$ of $\frac{x^2}{25} + \frac{y^2}{16} = 1$?`,
      r`$\dfrac{3}{5}$`,
      [[r`$\dfrac{9}{25}$`, r`That is $e^2$. Take the root.`], [r`$\dfrac{4}{5}$`, r`That is $\frac{b}{a}$. Put it in the formula first.`]],
      r`$e^2 = 1 - \frac{16}{25}$.`
    ),
    step(
      r`In an ellipse, $a^2$ is always the bigger number. If the bigger one sits under $y^2$, the ellipse is tall. Still put the smaller over the bigger.`,
      r`What is $e$ of $\frac{x^2}{5} + \frac{y^2}{9} = 1$?`,
      r`$\dfrac{2}{3}$`,
      [[r`$\dfrac{2}{\sqrt{5}}$`, r`You divided by the smaller number. Use the bigger one at the bottom.`], [r`$\dfrac{4}{9}$`, r`That is $e^2$. Take the root.`]],
      r`$e^2 = 1 - \frac{5}{9}$.`
    ),
    step(
      r`A hyperbola has a minus: $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$. Here $e = \sqrt{1 + \frac{b^2}{a^2}}$, which is more than 1. The foci are $(\pm ae, 0)$.`,
      r`What is $e$ of $\frac{x^2}{9} - \frac{y^2}{16} = 1$?`,
      r`$\dfrac{5}{3}$`,
      [[r`$\dfrac{5}{4}$`, r`$a^2$ is the number under the plus term, here $x^2$.`], [r`$\dfrac{25}{9}$`, r`That is $e^2$. Take the root.`]],
      r`$e^2 = 1 + \frac{16}{9}$.`
    ),
    step(
      r`If the curve is not in this shape, complete the square first, then divide so the right side is 1. For example $4x^2 + 3y^2 - 8x = 8$: add 4 to both sides to get $4(x-1)^2 + 3y^2 = 12$, that is $\frac{(x-1)^2}{3} + \frac{y^2}{4} = 1$.`,
      r`What is $e$ of $9x^2 + 4y^2 - 18x = 27$?`,
      r`$\dfrac{\sqrt{5}}{3}$`,
      [[r`$\dfrac{\sqrt{5}}{2}$`, r`Put the bigger number at the bottom. Check which one is bigger.`], [r`$\dfrac{5}{9}$`, r`That is $e^2$. Take the root.`]],
      r`$9(x-1)^2 + 4y^2 = 36$. Now divide by 36.`
    )
  ),

  "cetcon-tangents-orthogonal": teaching(
    r`Ellipse: $c^2 = a^2m^2 + b^2$. Hyperbola: $c^2 = a^2m^2 - b^2$. Same foci means right angle crossing.`,
    step(
      r`The line $y = mx + c$ touches the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ when $c^2 = a^2m^2 + b^2$. There are two such lines, one on each side.`,
      r`What is $c$ for tangents of slope 1 to $\frac{x^2}{16} + \frac{y^2}{9} = 1$?`,
      r`$\pm 5$`,
      [[r`$\pm\sqrt{7}$`, r`You used the minus. An ellipse adds $b^2$.`], [r`$\pm 7$`, r`Do not add $a$ and $b$. Add the squares, then take the root.`]],
      r`$c^2 = 16 \times 1 + 9$.`,
      { title: "Two tangents with the same slope", axes: { ticks: false }, items: [{ kind: "curve", f: "3*sqrt(1-x^2/16)", x: [-4, 4] }, { kind: "curve", f: "-3*sqrt(1-x^2/16)", x: [-4, 4] }, { kind: "line", through: [[0, 5], [1, 6]] }, { kind: "line", through: [[0, -5], [1, -4]] }] }
    ),
    step(
      r`A hyperbola subtracts: $c^2 = a^2m^2 - b^2$. First make the equation equal to 1, so you read $a^2$ and $b^2$ correctly.`,
      r`What is $c$ for tangents of slope 1 to $9x^2 - 25y^2 = 225$?`,
      r`$\pm 4$`,
      [[r`$\pm\sqrt{34}$`, r`That adds $b^2$. A hyperbola subtracts it.`], [r`$\pm 16$`, r`That is $c^2$. Take the root.`]],
      r`It is $\frac{x^2}{25} - \frac{y^2}{9} = 1$.`
    ),
    step(
      r`A line meeting the x axis at $p$ and the y axis at $q$ makes a triangle of area $\frac{1}{2}|pq|$ with the axes. For a tangent $y = mx + c$, $q = c$ and $p = -\frac{c}{m}$.`,
      r`A tangent of slope $-1$ to $\frac{x^2}{16} + \frac{y^2}{9} = 1$ is $y = -x + 5$. What area does it cut off with the axes?`,
      r`$\dfrac{25}{2}$`,
      [[r`$25$`, r`A right triangle is half of the product.`], [r`$\dfrac{5}{2}$`, r`You halved only one cut. Take half of the two cuts multiplied.`]],
      r`Find where $y = 0$ and where $x = 0$.`
    ),
    step(
      r`Curves cross at right angles when their tangents there are perpendicular. For an ellipse and a hyperbola with centre at 0, this happens when they have the same foci. The distance from centre to focus is $\sqrt{a^2 - b^2}$ for an ellipse and $\sqrt{a^2 + b^2}$ for a hyperbola.`,
      r`Which hyperbola crosses $\frac{x^2}{25} + \frac{y^2}{9} = 1$ at right angles?`,
      r`$\frac{x^2}{9} - \frac{y^2}{7} = 1$`,
      [[r`$\frac{x^2}{16} - \frac{y^2}{9} = 1$`, r`Its foci are $\sqrt{16+9} = 5$ from the centre. Find that distance for the ellipse.`], [r`$\frac{x^2}{25} - \frac{y^2}{9} = 1$`, r`Changing the sign moves the foci. Find each focus distance.`]],
      r`The ellipse gives $\sqrt{25 - 9} = 4$. So the hyperbola needs $a^2 + b^2 = 16$.`
    )
  ),
};
