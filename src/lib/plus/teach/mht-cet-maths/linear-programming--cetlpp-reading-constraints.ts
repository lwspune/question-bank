import { step, teaching } from "../core";
import { draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Linear Programming: Reading Constraints Off a Shaded Region. */
export const TEACH: TeachSet = {
  "cetlpp-line-from-intercepts": teaching(
    r`Meets the axes at $a$ and $b$: $\frac{x}{a} + \frac{y}{b} = 1$. Keep the signs of $a$ and $b$.`,
    step(
      r`Take a line that meets the x axis at $(a, 0)$ and the y axis at $(0, b)$. Its equation is $\frac{x}{a} + \frac{y}{b} = 1$. Put either point in and you get 1.`,
      r`A line meets the axes at $(4, 0)$ and $(0, 3)$. Which is its equation?`,
      r`$3x + 4y = 12$`,
      [[r`$4x + 3y = 12$`, r`The two numbers got swapped. At $(4, 0)$ this gives 16, not 12.`], [r`$3x + 4y = 1$`, r`When you clear the fractions, multiply the 1 on the right too.`]],
      r`Write $\frac{x}{4} + \frac{y}{3} = 1$, then multiply every term by 12.`,
      draw("Where a line meets the axes", { O: [0, 0], A: [6, 0], B: [0, 4] }, [side("O", "A", undefined, false), side("O", "B", undefined, false), side("A", "B")], { O: "O", A: "(a, 0)", B: "(0, b)" })
    ),
    step(
      r`A meeting point can be on the minus side. Keep the minus. Through $(-1, 0)$ and $(0, 1)$: $\frac{x}{-1} + \frac{y}{1} = 1$, which is $y - x = 1$.`,
      r`Which line passes through $(-2, 0)$ and $(0, 4)$?`,
      r`$y - 2x = 4$`,
      [[r`$y + 2x = 4$`, r`This line meets the x axis at plus 2. Your point is at minus 2.`], [r`$y - 2x = -4$`, r`At $x = 0$ this gives $y = -4$, but the line is at plus 4.`]],
      r`Start with $\frac{x}{-2} + \frac{y}{4} = 1$ and multiply by 4.`
    ),
    step(
      r`Three kinds need no fractions. Through $(0, 0)$ a slanting line is $y = mx$. A flat line is $y =$ a number. An upright line is $x =$ a number.`,
      r`Which line passes through $(0, 0)$ and $(2, 2)$?`,
      r`$x - y = 0$`,
      [[r`$x + y = 0$`, r`Put in $(2, 2)$: you get 4, not 0.`], [r`$x = 2$`, r`That is an upright line. It does not pass through $(0, 0)$.`]],
      r`At both points, compare $x$ with $y$.`
    )
  ),

  "cetlpp-direction-from-a-test-point": teaching(
    r`Put one point from inside the shading into the line. Smaller than the number: $\le$. Bigger: $\ge$.`,
    step(
      r`A line cuts the page into two sides. On one side $x + 2y$ is less than the line's number, on the other it is more. So test one point inside the shading.`,
      r`$(1, 1)$ is inside the shading and the line is $x + 2y = 8$. Which is true of the shading?`,
      r`$x + 2y \le 8$`,
      [[r`$x + 2y \ge 8$`, r`Work out $x + 2y$ at $(1, 1)$ and compare it with 8.`], [r`$x + 2y = 8$`, r`That is only the line itself, not the shaded side.`]],
      r`At $(1, 1)$ the left side is $1 + 2$.`,
      draw("The shaded side of x + 2y = 8", { O: [0, 0], A: [8, 0], B: [0, 4], P: [1, 1] }, [{ kind: "polygon", points: ["O", "A", "B"] }, side("A", "B")], { O: "O", A: "", B: "", P: "(1, 1)" })
    ),
    step(
      r`The test point must not sit on any line. On a line the two sides are equal, so it tells you nothing. Pick a point well inside.`,
      r`The lines are $x + y = 6$ and $x - y = 2$. Which point can test both?`,
      r`$(3, 2)$`,
      [[r`$(4, 2)$`, r`$4 + 2$ is 6, so this point is on the first line.`], [r`$(3, 1)$`, r`$3 - 1$ is 2, so this point is on the second line.`]],
      r`Put each point into both lines. Reject it if it gives exactly 6 or exactly 2.`
    ),
    step(
      r`With a minus in the line, do not go by above or below. Just put the point in and look at the value you get.`,
      r`$(1, 4)$ is in the shading and the line is $x - 3y = 3$. Which is true?`,
      r`$x - 3y \le 3$`,
      [[r`$x - 3y \ge 3$`, r`Work out $1 - 3 \times 4$ first. Is it more than 3?`], [r`$x + 3y \le 3$`, r`Keep the minus. The line is $x - 3y$, not $x + 3y$.`]],
      r`$1 - 12 = -11$. Compare $-11$ with 3.`
    ),
    step(
      r`Last, look at the axes. Right of the y axis means $x$ is not minus. Above the x axis means $y$ is not minus.`,
      r`The shading is right of the y axis and above the x axis. What must the answer have?`,
      r`$x \ge 0,\ y \ge 0$`,
      [[r`$x \le 0,\ y \ge 0$`, r`$x \le 0$ is the left side of the y axis.`], [r`$xy \ge 0$`, r`This also allows both $x$ and $y$ to be minus.`]],
      r`Think of the signs of $x$ and $y$ at the point $(2, 3)$.`
    )
  ),

  "cetlpp-multi-constraint-figures": teaching(
    r`Take one line at a time and strike out the choices that disagree. With a minus, test a point.`,
    step(
      r`With many lines, do not build the whole region. Take one line, find its sign with a point in the shading, and strike out every choice that disagrees.

| Choice | First | Second |
|---|---|---|
| P | $x+y \le 5$ | $x-y \le 1$ |
| Q | $x+y \ge 5$ | $x-y \le 1$ |
| R | $x+y \le 5$ | $x-y \ge 1$ |`,
      r`$(1, 2)$ is in the shading. After the first line only, which choices are left?`,
      r`P and R`,
      [[r`Only Q`, r`At $(1, 2)$, $x + y$ is 3. Is that 5 or more?`], [r`Only P`, r`R has the same first sign as P. The second line is not tested yet.`]],
      r`Work out $1 + 2$ and see which first signs it obeys.`
    ),
    step(
      r`Now use the second line, only on the choices still left. Often two lines are enough, and you can stop.`,
      r`P has $x - y \le 1$ and R has $x - y \ge 1$. At $(1, 2)$, which one stays?`,
      r`P`,
      [[r`R`, r`$1 - 2$ is $-1$. Is that 1 or more?`], [r`Both`, r`One value cannot obey both signs unless it is exactly 1.`]],
      r`At $(1, 2)$, $x - y = -1$.`
    ),
    step(
      r`No clear point to test? Then move up or down from the line. In $2x - y$, going down makes $y$ smaller, so $2x - y$ gets bigger.`,
      r`The shading is below the line $2x - y = 4$. Which is true of it?`,
      r`$2x - y \ge 4$`,
      [[r`$2x - y \le 4$`, r`Below does not always mean less. The $y$ has a minus in front.`], [r`$2x - y = 4$`, r`That is only the line. The shading is one side of it.`]],
      r`On the line $2x - y$ is 4. Go down: take $y$ smaller and see what happens.`
    ),
    step(
      r`When both numbers in front are plus, it is direct: shading above the line is $\ge$, shading below it is $\le$.`,
      r`In this picture, which pair fits the shading?`,
      r`$2x + y \ge 2,\ x + 2y \le 8$`,
      [[r`$2x + y \le 2,\ x + 2y \le 8$`, r`The shading is above the lower line, away from $(0, 0)$.`], [r`$2x + y \ge 2,\ x + 2y \ge 8$`, r`The shading is under the upper line, not beyond it.`]],
      r`The lower line is $2x + y = 2$. Ask: is the shading above it or below it? Then do the same for the other.`,
      draw("A region between two lines", { A: [1, 0], B: [8, 0], C: [0, 4], D: [0, 2] }, [{ kind: "polygon", points: ["A", "B", "C", "D"] }, side("A", "D", "2x+y=2"), side("B", "C", "x+2y=8")], { A: "(1, 0)", B: "(8, 0)", C: "(0, 4)", D: "(0, 2)" })
    )
  ),
};
