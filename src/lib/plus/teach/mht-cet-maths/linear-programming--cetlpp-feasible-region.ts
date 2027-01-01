import { step, teaching } from "../core";
import { draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Linear Programming: Feasible Region. */
export const TEACH: TeachSet = {
  "cetlpp-half-plane-test": teaching(
    r`Draw the line, test a point not on it, usually $(0, 0)$, and keep the side that works.`,
    step(
      r`An inequality like $2x + y \le 10$ is one whole side of the line $2x + y = 10$. Draw the line first. Put $y = 0$ for one point, then $x = 0$ for another.`,
      r`Where does $3x + 2y = 12$ cut the axes?`,
      r`$(4, 0)$ and $(0, 6)$`,
      [[r`$(6, 0)$ and $(0, 4)$`, r`These are swapped. With $y = 0$, divide 12 by 3.`], [r`$(3, 0)$ and $(0, 2)$`, r`These are the numbers in front, not the cuts.`]],
      r`Put $y = 0$ and solve for $x$. Then do it the other way.`
    ),
    step(
      r`Which side? Put $(0, 0)$ into the inequality. If it is true, keep the side with $(0, 0)$, and if false, the other side.`,
      r`Which side of the line does $3x + 4y \ge 12$ keep?`,
      r`The side away from $(0, 0)$`,
      [[r`The side with $(0, 0)$`, r`Put 0 and 0 in. Is 0 at least 12?`], [r`Only the line itself`, r`The sign is $\ge$, so one full side is kept too.`]],
      r`Check if $0 \ge 12$ is true.`,
      draw("The line 3x + 4y = 12 and the point O", { O: [0, 0], A: [4, 0], B: [0, 3] }, [{ kind: "line", through: ["A", "B"], label: "3x + 4y = 12", tone: "brand" }], { O: "O", A: "", B: "" })
    ),
    step(
      r`If the line passes through $(0, 0)$, this test says nothing. Use another point. For $y \le x$, try $(1, 0)$: it is true, so keep that side.`,
      r`Which point lies in the region $y \ge 2x$?`,
      r`$(0, 3)$`,
      [[r`$(1, 0)$`, r`$0 \ge 2$ is false.`], [r`$(3, 1)$`, r`$1 \ge 6$ is false.`]],
      r`Check $y \ge 2x$ for each point.`
    ),
    step(
      r`With several inequalities, the region is what passes all of them at once. A point is inside only if not one of them fails.`,
      r`Which point fits $2x + y \le 10$, $y \le x$, $y \le 2$, $x \ge 0$, $y \ge 0$?`,
      r`$(3, 1)$`,
      [[r`$(1, 2)$`, r`It breaks $y \le x$.`], [r`$(5, 1)$`, r`It breaks $2x + y \le 10$.`]],
      r`Put each point into every inequality.`
    )
  ),

  "cetlpp-bounded-unbounded-empty": teaching(
    r`Closed in on all sides: bounded. Runs off: unbounded. Rules that fight each other: empty.`,
    step(
      r`A region is bounded if you can draw a circle around all of it. $x \ge 0$, $y \ge 0$, $x + y \le 3$ is a small triangle, so it is bounded. If it runs on for ever, it is unbounded. If no point fits at all, it is empty.`,
      r`What is the region $x \ge 0$, $y \ge 0$, $x + y \ge 3$?`,
      r`Unbounded`,
      [[r`Bounded`, r`Put in very big numbers. Do they still fit? Can one circle hold them all?`], [r`Empty`, r`$(5, 5)$ fits all three.`]],
      r`Try a very big point like $(100, 100)$.`,
      draw("x + y at most 3, in the first quadrant", { O: [0, 0], A: [3, 0], B: [0, 3] }, [{ kind: "polygon", points: ["O", "A", "B"] }, { kind: "line", through: ["A", "B"], label: "x + y = 3" }], { O: "O", A: "", B: "" })
    ),
    step(
      r`$x \ge 0$ and $y \ge 0$ close only two sides. Something must stop $x$ and also stop $y$ from growing.`,
      r`With $x, y \ge 0$, which extra rule gives a bounded region?`,
      r`$x + y \le 5$`,
      [[r`$x - y \le 1$`, r`$y$ can still grow without end.`], [r`$y \le 4$`, r`$x$ can still grow without end.`]],
      r`Which rule holds back both $x$ and $y$?`
    ),
    step(
      r`Sometimes two rules cannot both be true. Then no point exists and the region is empty. Compare them to see this.`,
      r`With $x, y \ge 0$, what is the region $x + y \le 2$, $3x + 3y \ge 12$?`,
      r`Empty`,
      [[r`Bounded`, r`Divide the second rule by 3 and set it beside the first.`], [r`Unbounded`, r`$x + y \le 2$ stops both from growing.`]],
      r`The second says $x + y \ge 4$.`
    ),
    step(
      r`$|x - y| \le 1$ means $-1 \le x - y \le 1$. It is the band between two parallel lines.`,
      r`With $x, y \ge 0$, what is the region $|x - y| \le 1$?`,
      r`Unbounded`,
      [[r`Bounded`, r`$(100, 100)$ fits, and so does $(1000, 1000)$.`], [r`A few points only`, r`All points between the two lines fit, not only whole numbers.`]],
      r`Test $(50, 50)$ and $(500, 500)$.`
    )
  ),

  "cetlpp-vertices-of-the-feasible-region": teaching(
    r`A corner is where two lines meet, and only if it passes every other rule.`,
    step(
      r`The corners of a region sit where two boundary lines cross. Solve the two equations together.`,
      r`Where do $x + 2y = 8$ and $x = 4$ meet?`,
      r`$(4, 2)$`,
      [[r`$(4, 4)$`, r`Put it in the first line: $4 + 8$ is 12, not 8.`], [r`$(0, 4)$`, r`That point has $x = 0$, not 4.`]],
      r`Put $x = 4$ into the first line.`
    ),
    step(
      r`Not every crossing is a corner. With $x \le 2$, $y \le 1$, $x + y \le 4$, the lines $x = 2$ and $x + y = 4$ meet at $(2, 2)$. It fails $y \le 1$.`,
      r`Which is a corner of $x \le 4$, $y \le 5$, $x + y \le 6$, $x, y \ge 0$?`,
      r`$(4, 2)$`,
      [[r`$(4, 5)$`, r`$4 + 5 = 9$, which breaks $x + y \le 6$.`], [r`$(6, 0)$`, r`It breaks $x \le 4$.`]],
      r`Test each point in all the rules.`,
      draw("The lines x = 2, y = 1 and x + y = 4", { O: [0, 0], A: [2, 0], B: [2, 1], C: [0, 1], P: [2, 2], D: [4, 0], E: [0, 4] }, [{ kind: "polygon", points: ["O", "A", "B", "C"] }, side("D", "E", undefined, false), side("A", "P")], { P: "P" })
    ),
    step(
      r`Write down every corner, going round the region. Start at $(0, 0)$ if it is inside, then each axis and each crossing that passes.`,
      r`What are the corners of $x + y \le 5$, $x \le 3$, $x, y \ge 0$?`,
      r`$(0, 0), (3, 0), (3, 2), (0, 5)$`,
      [[r`$(0, 0), (5, 0), (0, 5)$`, r`$(5, 0)$ breaks $x \le 3$.`], [r`$(0, 0), (3, 0), (3, 5), (0, 5)$`, r`$(3, 5)$ breaks $x + y \le 5$.`]],
      r`Find where $x = 3$ meets $x + y = 5$.`
    )
  ),
};
