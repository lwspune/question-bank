import { step, teaching } from "../core";
import { draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Linear Programming: Formulation and Special Cases. */
export const TEACH: TeachSet = {
  "cetlpp-formulating-an-lpp": teaching(
    r`Name the items $x$ and $y$. Write $Z$, then one line per limit, all in one unit, and $x, y \ge 0$.`,
    step(
      r`To turn a story into maths, call the number of each item $x$ and $y$. Then write what you want to make large, like profit, or small, like cost. This is $Z$.`,
      r`A chair earns Rs 500 and a table Rs 800. With $x$ chairs and $y$ tables, what is the profit $Z$?`,
      r`$500x + 800y$`,
      [[r`$800x + 500y$`, r`The prices got swapped. $x$ counts chairs.`], [r`$x + y$`, r`That counts the items, not the money.`]],
      r`Money from chairs is the price of a chair times the number of chairs.`
    ),
    step(
      r`Each limited thing gives one line. Add what all the items use, and it cannot go over what you have. "At most" is $\le$, "at least" is $\ge$. Also $x, y \ge 0$.`,
      r`A chair needs 2 hours of wood work, a table 3 hours. At most 36 hours are there. Which line is right?`,
      r`$2x + 3y \le 36$`,
      [[r`$3x + 2y \le 36$`, r`Check who takes 3 hours. It is the table, and $y$ counts tables.`], [r`$2x + 3y \ge 36$`, r`$\ge$ would mean you must use 36 hours or more.`]],
      r`Write the hours for $x$ chairs, add the hours for $y$ tables, then compare with 36.`
    ),
    step(
      r`Both sides of a line must be in the same unit. If each item takes minutes and the limit is in hours, change the hours to minutes first.`,
      r`Item A takes 20 minutes and item B takes 15 minutes. The machine runs at most 2 hours. Which is right?`,
      r`$20x + 15y \le 120$`,
      [[r`$20x + 15y \le 2$`, r`The left side is in minutes and the 2 is in hours.`], [r`$20x + 15y \ge 120$`, r`"At most" means it cannot go over.`]],
      r`First turn 2 hours into minutes.`
    ),
    step(
      r`For "at least 4 times as many", first put in numbers. If there are 10 boys, and girls are at least 4 times the boys, then girls are 40 or more.`,
      r`Economy seats $y$ are at least 4 times the executive seats $x$. Which is right?`,
      r`$y \ge 4x$`,
      [[r`$x \ge 4y$`, r`This makes the executive seats the larger group.`], [r`$y \le 4x$`, r`"At least" means 4 times or more.`]],
      r`Take $x = 30$. How many can $y$ be?`
    )
  ),

  "cetlpp-infinitely-many-optima": teaching(
    r`Two neighbouring corners tie for best: every point between them is best too.`,
    step(
      r`The best value of $Z$ is found at a corner. But sometimes two corners of one edge tie for best. Then check the points between them too.`,
      r`$Z = x + y$ on this region. How many points give the maximum?`,
      r`Infinitely many`,
      [[r`Only two`, r`Try a point on the edge between the two corners, like $(3, 7)$.`], [r`Only one`, r`Work out $x + y$ at $(0, 10)$ and at $(6, 4)$.`]],
      r`Find the corners with the largest $x + y$. Then look at the points between them.`,
      draw("The region", { O: [0, 0], A: [6, 0], B: [6, 4], C: [0, 10] }, [{ kind: "polygon", points: ["O", "A", "B", "C"] }, side("B", "C", undefined, false), side("A", "B", undefined, false)], { O: "O", A: "(6, 0)", B: "(6, 4)", C: "(0, 10)" })
    ),
    step(
      r`This happens when $Z$ is parallel to an edge: the numbers in front of $x$ and $y$ are in the same ratio. For $Z = 3x + 3y$ and the edge $x + y = 10$, it is $1 : 1$ in both.`,
      r`$Z = 2x + 4y$. Which edge is parallel to it?`,
      r`$x + 2y = 8$`,
      [[r`$2x + y = 8$`, r`Here the ratio is $2 : 1$. In $Z$ it is $1 : 2$.`], [r`$x + y = 6$`, r`Here the ratio is $1 : 1$. In $Z$ it is $1 : 2$.`]],
      r`Take 2 out of $2x + 4y$ and see what is left.`
    ),
    step(
      r`Parallel is not enough. The tie counts only if that edge gives the best value, so still test the corners.`,
      r`Corners: $(0, 3)$, $(1, \frac{3}{2})$, $(4, 0)$, $(8, 0)$, $(0, 8)$. Where is $Z = 30x + 20y$ smallest?`,
      r`On the whole edge from $(0, 3)$ to $(1, \frac{3}{2})$`,
      [[r`Only at $(0, 3)$`, r`Work out $Z$ at $(1, \frac{3}{2})$ too.`], [r`Only at $(4, 0)$`, r`$Z$ there is 120. Some corner is lower.`]],
      r`Put all five corners into $30x + 20y$ and look for the lowest value.`
    )
  ),
};
