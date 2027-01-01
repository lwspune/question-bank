import { step, teaching } from "../core";
import { angle, draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Straight Line: Forms, Intersections and Concurrency. */
export const TEACH: TeachSet = {
  "cetsl-intercept-form-and-area-with-axes": teaching(
    r`$\frac{x}{a} + \frac{y}{b} = 1$. Area $\frac{|ab|}{2}$, and $\frac{1}{p^2} = \frac{1}{a^2} + \frac{1}{b^2}$.`,
    step(
      r`If a line cuts the $x$ axis at $a$ and the $y$ axis at $b$, its equation is $\dfrac{x}{a} + \dfrac{y}{b} = 1$. The numbers $a$ and $b$ are called its intercepts. Any extra fact in the question helps you find them.`,
      r`Both intercepts are equal and not zero. The line passes through $(2, 5)$. What is it?`,
      r`$x + y = 7$`,
      [[r`$x - y = -3$`, r`Its intercepts are $-3$ and 3: opposite, not equal.`], [r`$2x + 5y = 7$`, r`The point goes in place of $x$ and $y$, not in front of them.`]],
      r`With $a = b$, the equation becomes $x + y = a$.`,
      draw("A line cutting both axes", { O: [0, 0], A: [4, 0], B: [0, 3] }, [side("O", "A", "a", false), side("O", "B", "b", false), side("A", "B")], { O: "", A: "", B: "" })
    ),
    step(
      r`The point halfway along the part between the axes is $\left(\dfrac{a}{2}, \dfrac{b}{2}\right)$. So a given midpoint hands you $a$ and $b$ at once: double it.`,
      r`$(3, 2)$ is the midpoint of the part of a line between the axes. What is the line?`,
      r`$\frac{x}{6} + \frac{y}{4} = 1$`,
      [[r`$\frac{x}{3} + \frac{y}{2} = 1$`, r`Those intercepts are the midpoint itself. Double them.`], [r`$3x + 2y = 1$`, r`Put $(3, 2)$ into it: you get 13, not 1.`]],
      r`Here $a = 6$ and $b = 4$.`
    ),
    step(
      r`With the axes, the line makes a right triangle of area $\dfrac{|ab|}{2}$. The bars mean: drop the minus sign, because a side is a length. The intercept itself can be minus.`,
      r`A line has $a = 4$ and makes area 6 with the axes. What can $b$ be?`,
      r`3 or $-3$`,
      [[r`3 only`, r`A minus intercept also makes a triangle of the same size.`], [r`$\frac{3}{2}$ or $-\frac{3}{2}$`, r`You forgot to halve. The area is $\frac{|ab|}{2}$.`]],
      r`First find $|b|$ from $\frac{4 \times |b|}{2} = 6$.`
    ),
    step(
      r`The distance $p$ from the origin to the line obeys $\dfrac{1}{p^2} = \dfrac{1}{a^2} + \dfrac{1}{b^2}$. It comes from finding the same triangle's area in two ways.`,
      r`A line has intercepts 3 and 4. How far is it from the origin?`,
      r`$\frac{12}{5}$`,
      [[r`$\frac{144}{25}$`, r`That is $p^2$. Take the root.`], [r`5`, r`5 is the length of the slant side, not the distance to it.`]],
      r`$\frac{1}{p^2} = \frac{1}{9} + \frac{1}{16}$.`
    )
  ),

  "cetsl-normal-form": teaching(
    r`$x\cos\alpha + y\sin\alpha = p$ with $p > 0$. The signs of cos and sin show the direction.`,
    step(
      r`Drop a perpendicular from the origin to the line. If its length is $p$ and it makes angle $\alpha$ with the positive $x$ axis, the line is $x\cos\alpha + y\sin\alpha = p$.`,
      r`$p = 3$ and $\alpha = 30^\circ$. What is the line?`,
      r`$\sqrt{3}x + y = 6$`,
      [[r`$x + \sqrt{3}y = 6$`, r`cos goes with $x$ and sin with $y$.`], [r`$\sqrt{3}x + y = 3$`, r`cos and sin bring a half. Clear it on both sides.`]],
      r`$\cos 30^\circ = \frac{\sqrt{3}}{2}$ and $\sin 30^\circ = \frac{1}{2}$.`,
      draw("The perpendicular from the origin", { O: [0, 0], N: [2, 3.464], A: [8, 0], B: [0, 4.619] }, [side("A", "B"), side("O", "N", "p", false), side("O", "A", undefined, false), angle("O", "A", "N", "α")], { O: "O", N: "", A: "", B: "" })
    ),
    step(
      r`$\alpha$ can be any angle up to a full turn, so it says which side the line is on. $p$ is a length, so it is never minus. Between $90^\circ$ and $180^\circ$, $\cos\theta$ becomes $-\cos(180^\circ - \theta)$, while $\sin\theta$ stays $\sin(180^\circ - \theta)$.`,
      r`$p = 2$ and $\alpha = 150^\circ$. What is the line?`,
      r`$-\sqrt{3}x + y = 4$`,
      [[r`$\sqrt{3}x + y = 4$`, r`$\cos 150^\circ$ is minus. That line is on the other side.`], [r`$-x + \sqrt{3}y = 4$`, r`cos and sin are swapped.`]],
      r`$\cos 150^\circ = -\frac{\sqrt{3}}{2}$ and $\sin 150^\circ = \frac{1}{2}$.`
    ),
    step(
      r`To change $ax + by + c = 0$ into this form, take $c$ to the right. Make the right side plus, then divide by $\sqrt{a^2 + b^2}$. Now the number with $x$ is $\cos\alpha$, and the number with $y$ is $\sin\alpha$.`,
      r`What is $\alpha$ for the line $x - \sqrt{3}y + 8 = 0$?`,
      r`$120^\circ$`,
      [[r`$60^\circ$`, r`Here $\cos\alpha$ is $-\frac{1}{2}$. It is minus, so $\alpha$ is past $90^\circ$.`], [r`$300^\circ$`, r`The right side must be plus. Multiply the whole line by $-1$ first.`]],
      r`First write $-x + \sqrt{3}y = 8$, then divide by 2.`
    ),
    step(
      r`At $\alpha = 45^\circ$ the line is $x + y = p\sqrt{2}$. Both intercepts are $p\sqrt{2}$, so the triangle with the axes has area $p^2$.`,
      r`$\alpha = 45^\circ$ and the area with the axes is 25. What is the line?`,
      r`$x + y = 5\sqrt{2}$`,
      [[r`$x + y = 5$`, r`5 is $p$. The right side is $p\sqrt{2}$.`], [r`$x + y = 25\sqrt{2}$`, r`25 is $p^2$. Take the root first.`]],
      r`$p^2 = 25$.`
    )
  ),

  "cetsl-point-slope-medians-and-parallels": teaching(
    r`$y - y_1 = m(x - x_1)$. A median goes to the midpoint, a parallel copies the slope.`,
    step(
      r`One point and a slope fix a line: $y - y_1 = m(x - x_1)$. With two points, find the slope first, then use either point.`,
      r`Which line has slope 2 and passes through $(1, -3)$?`,
      r`$y = 2x - 5$`,
      [[r`$y = 2x + 1$`, r`$y - (-3)$ is $y + 3$.`], [r`$y = 2x + 7$`, r`You swapped 1 and $-3$.`]],
      r`$y + 3 = 2(x - 1)$.`
    ),
    step(
      r`A median joins a corner to the midpoint of the opposite side. The midpoint is the average of the two ends.`,
      r`What is the midpoint of $(3, -2)$ and $(7, 6)$?`,
      r`$(5, 2)$`,
      [[r`$(10, 4)$`, r`That is the sum. Halve it.`], [r`$(2, 4)$`, r`You took half the difference. Add, then halve.`]],
      r`Average the $x$ values, then the $y$ values.`,
      draw("A median", { A: [1, 5], B: [0, 0], C: [6, 2], M: [3, 1] }, [side("A", "B", undefined, false), side("B", "C", undefined, false), side("C", "A", undefined, false), side("A", "M")])
    ),
    step(
      r`So for a median: find the midpoint, then the slope from the corner to it, then write the line.`,
      r`$A$ is $(1, 5)$ and the midpoint of $BC$ is $(3, 1)$. What is the median from $A$?`,
      r`$2x + y = 7$`,
      [[r`$2x - y = -3$`, r`The slope is $\frac{1 - 5}{3 - 1}$, which is minus.`], [r`$x + 2y = 11$`, r`The slope is upside down. Change in $y$ goes on top.`]],
      r`The slope is $-2$. Use the point $(1, 5)$.`
    ),
    step(
      r`A parallel line takes the same slope. After writing it, put $x = 0$ to read the $y$ intercept, or $y = 0$ for the $x$ intercept. Keep the sign.`,
      r`A line through $(2, 1)$ is parallel to $3x + y = 4$. What is its $y$ intercept?`,
      r`7`,
      [[r`4`, r`That is the old line. The new one goes through $(2, 1)$.`], [r`$\frac{7}{3}$`, r`That is the $x$ intercept. Put $x = 0$.`]],
      r`The new line is $3x + y =$ a number. Find it with $(2, 1)$.`
    )
  ),

  "cetsl-intersection-and-a-line-through-it": teaching(
    r`Solve the two lines, then use the condition. Or write $L_1 + \lambda L_2 = 0$.`,
    step(
      r`Two lines meet at the one point that fits both equations. So solve them together.`,
      r`Where do $x + y = 7$ and $x - y = 1$ meet?`,
      r`$(4, 3)$`,
      [[r`$(3, 4)$`, r`Check $x - y$: it gives $-1$.`], [r`$(6, 1)$`, r`It fits the first line but not the second.`]],
      r`Add the two equations to remove $y$.`,
      { title: "Two lines meet at one point", axes: { ticks: false }, x: [-1, 6], y: [-1, 5], items: [{ kind: "line", through: [[0, 4], [4, 0]] }, { kind: "line", through: [[0, 0], [4, 4]] }] }
    ),
    step(
      r`Then use the other condition at that point. A line with equal intercepts, not zero, is $x + y = c$.`,
      r`A line with equal, non-zero intercepts passes through $(4, -1)$. What is it?`,
      r`$x + y = 3$`,
      [[r`$x - y = 5$`, r`Its intercepts are 5 and $-5$: they differ in sign.`], [r`$x + y = 5$`, r`$4 + (-1)$ is 3.`]],
      r`Put the point into $x + y = c$.`
    ),
    step(
      r`A shortcut. Let $L_1$ and $L_2$ stand for the left sides of two line equations, and $\lambda$ (lambda) for a number. If $L_1 = 0$ and $L_2 = 0$ meet, then $L_1 + \lambda L_2 = 0$ is a line through that point. It gives every such line except $L_2 = 0$. One more fact gives $\lambda$.`,
      r`$(x + y - 3) + \lambda(x - y - 1) = 0$ passes through the origin. What is $\lambda$?`,
      r`$-3$`,
      [[r`3`, r`At the origin you get $-3 - \lambda = 0$.`], [r`$-\frac{1}{3}$`, r`$-3 - \lambda = 0$. No division is needed.`]],
      r`Put $x = 0$ and $y = 0$.`
    ),
    step(
      r`A line may have a letter $k$ in it. Put the terms with $k$ on one side of your work and the rest on the other. Make each group true by itself, then solve the two equations. That point is on the line for every $k$.`,
      r`Which point lies on $(1 + k)x + (2 + k)y = 4 + 5k$ for every $k$?`,
      r`$(6, -1)$`,
      [[r`$(4, 5)$`, r`Those are the right-side numbers, not a point on the line.`], [r`$(-1, 6)$`, r`$x$ and $y$ are swapped. Check with $k = 0$.`]],
      r`Solve $x + 2y = 4$ and $x + y = 5$.`
    )
  ),

  "cetsl-concurrency-determinant": teaching(
    r`Three lines through one point: the determinant is 0. With $a + b + c = 0$, match each term to find the point.`,
    step(
      r`Three lines are concurrent when all pass through one point. With small numbers, solve two of them and put that point into the third.`,
      r`$x + y = 3$, $x - y = 1$ and $2x + 3y = k$ meet in one point. What is $k$?`,
      r`7`,
      [[r`8`, r`The point is $(2, 1)$, not $(1, 2)$.`], [r`3`, r`3 belongs to the first line. Put the point into the third.`]],
      r`The first two give $x = 2$, $y = 1$.`,
      { title: "Three lines, one point", axes: { ticks: false }, x: [-1, 5], y: [-1, 5], items: [{ kind: "line", through: [[0, 4], [2, 2]] }, { kind: "line", through: [[0, 1], [2, 2]] }, { kind: "line", through: [[2, 2], [4, 1]] }] }
    ),
    step(
      r`With an unknown inside, use a determinant. Write each line as $ax + by + c = 0$; its row is $a, b, c$. With rows $a_1 b_1 c_1$, $a_2 b_2 c_2$, $a_3 b_3 c_3$, it is $a_1(b_2c_3 - c_2b_3) - b_1(a_2c_3 - c_2a_3) + c_1(a_2b_3 - b_2a_3)$. Put it equal to 0.`,
      r`The rows are $1, 0, 2$, then $0, 1, 3$, then $1, 1, k$. For which $k$ are the lines concurrent?`,
      r`5`,
      [[r`3`, r`You stopped after the first part. The third part, $c_1(\ldots)$, is not zero.`], [r`1`, r`Check the third part: $0 \times 1 - 1 \times 1$ is $-1$, so it gives $-2$.`]],
      r`The first part is $1(k - 3)$, and the middle part is zero.`
    ),
    step(
      r`Open the determinant and you get an equation in the unknown. For the sum of its roots, you need not solve: in $k^3 + pk^2 + qk + s = 0$ the sum is $-p$.`,
      r`The determinant gives $k^3 - 7k + 6 = 0$. What is the sum of the three values of $k$?`,
      r`0`,
      [[r`7`, r`7 goes with $k$. The sum comes from the $k^2$ term.`], [r`$-6$`, r`That is the product of the three values.`]],
      r`There is no $k^2$ term here.`
    ),
    step(
      r`Sometimes no determinant is needed. If $a + b + c = 0$, then $a(1) + b(1) + c = 0$. So every such line $ax + by + c = 0$ passes through $(1, 1)$.`,
      r`If $a + b + c = 0$, which point lies on every line $2ax + 5by + c = 0$?`,
      r`$\left(\frac{1}{2}, \frac{1}{5}\right)$`,
      [[r`$(1, 1)$`, r`That gives $2a + 5b + c$, which need not be 0.`], [r`$(2, 5)$`, r`That gives $4a + 25b + c$. You need just $a + b + c$.`]],
      r`You want $2ax$ to become $a$, and $5by$ to become $b$.`
    )
  ),
};
