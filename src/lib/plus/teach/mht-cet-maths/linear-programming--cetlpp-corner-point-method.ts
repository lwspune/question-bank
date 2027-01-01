import { step, teaching } from "../core";
import { draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Linear Programming: Corner-Point Method, Maximum and Minimum. */
export const TEACH: TeachSet = {
  "cetlpp-corner-point-theorem": teaching(
    r`Find every corner, put each one into $Z$, then pick the largest or smallest.`,
    step(
      r`$Z = ax + by$ scores each point of the region. Points with the same score form a straight line. Slide that line across, and the last point it touches is a corner. So in a closed in region, test only corners.`,
      r`The corners are $(0, 0)$, $(3, 0)$ and $(0, 4)$. What is the largest value of $Z = 2x + y$?`,
      r`6`,
      [[r`4`, r`That is the value at $(0, 4)$. Test the other corners too.`], [r`10`, r`You used $x$ from one corner and $y$ from another. Use one point at a time.`]],
      r`Put each corner into $2x + y$, one at a time.`
    ),
    step(
      r`Check every corner before you answer. The corner with the biggest $x$ or the biggest $y$ need not win.`,
      r`$Z = 10x + 6y$. At which corner is $Z$ largest?`,
      r`$(8, 4)$`,
      [[r`$(10, 0)$`, r`It gives 100. Another corner gives more.`], [r`$(0, 12)$`, r`A big $y$ does not help enough here. It gives only 72.`]],
      r`Work out $10x + 6y$ at all three points and compare.`,
      draw("Test each corner", { O: [0, 0], A: [10, 0], B: [8, 4], C: [0, 12] }, [{ kind: "polygon", points: ["O", "A", "B", "C"] }, side("O", "A", undefined, false), side("A", "B"), side("B", "C"), side("C", "O", undefined, false)], { O: "O", A: "(10, 0)", B: "(8, 4)", C: "(0, 12)" })
    ),
    step(
      r`If the corners are not given, find them. A corner is where two edges meet, and it must obey every condition.`,
      r`The region is $x \le 3$, $x + y \le 5$, $x \ge 0$, $y \ge 0$. Which is a corner?`,
      r`$(3, 2)$`,
      [[r`$(3, 5)$`, r`Here $x + y$ is 8, which is more than 5.`], [r`$(5, 0)$`, r`Here $x$ is 5, but $x$ can be 3 at most.`]],
      r`Test each point in all four conditions.`
    ),
    step(
      r`Read the question again at the end. It may ask for the value of $Z$, or for the point where it happens.`,
      r`The corners are $(0, 0)$, $(4, 0)$, $(4, 3)$, $(2, 6)$, $(0, 6)$. What is the maximum value of $Z = 3x + 5y$?`,
      r`36`,
      [[r`30`, r`That is at $(0, 6)$. Check the corner next to it.`], [r`$(2, 6)$`, r`That is a point. The question asks for the value of $Z$.`]],
      r`Put all five corners into $3x + 5y$.`
    )
  ),

  "cetlpp-corners-from-intersections": teaching(
    r`A corner off the axes: solve the two lines, then check it obeys the other conditions.`,
    step(
      r`Two slanting edges meet at a point that is on both lines. So its $x$ and $y$ satisfy both equations together.`,
      r`Where do $x + y = 5$ and $x + 2y = 8$ cross?`,
      r`$(2, 3)$`,
      [[r`$(3, 2)$`, r`This is on the first line only: $3 + 4$ is 7, not 8.`], [r`$(4, 2)$`, r`This is on the second line only: $4 + 2$ is 6, not 5.`]],
      r`Take the first equation away from the second. Only $y$ is left.`
    ),
    step(
      r`To solve, make one letter match, then subtract. For $2x + y = 8$ and $x + 2y = 7$, double the second: $2x + 4y = 14$. Subtract the first: $3y = 6$.`,
      r`For $2x + y = 7$ and $x + y = 5$, what is $x$?`,
      r`2`,
      [[r`12`, r`You added the equations. To remove $y$, subtract them.`], [r`3`, r`That is $y$. The question asks for $x$.`]],
      r`Both have one $y$. Subtract the second from the first.`
    ),
    step(
      r`A crossing is a corner only if it obeys every other condition too. Test it before you use it.`,
      r`$x + y = 5$ and $2x + y = 8$ cross at $(3, 2)$. The region also has $x \le 2$. Is $(3, 2)$ a corner?`,
      r`No, it breaks $x \le 2$`,
      [[r`Yes, two lines cross there`, r`Crossing is not enough. Check the third condition.`], [r`No, it breaks $x + y \le 5$`, r`$3 + 2$ is exactly 5, and that is allowed.`]],
      r`The point has $x = 3$. Compare with each condition.`
    ),
    step(
      r`Now put it together. With $\le$ rules, take the meeting point nearer to $(0, 0)$ on each axis. Add the crossing point. Keep fractions as they are until you compare the values.`,
      r`$2x + y \le 8$, $x + 2y \le 7$, $x, y \ge 0$. What is the maximum of $Z = 4x + 5y$?`,
      r`22`,
      [[r`$\frac{35}{2}$`, r`That is at $(0, \frac{7}{2})$. Test the crossing point too.`], [r`16`, r`That is at $(4, 0)$. Test the other corners too.`]],
      r`The corners are $(0, 0)$, $(4, 0)$, the crossing point and $(0, \frac{7}{2})$. Solve the two lines for the crossing.`,
      draw("The corners of the region", { O: [0, 0], A: [4, 0], B: [3, 2], C: [0, 3.5] }, [{ kind: "polygon", points: ["O", "A", "B", "C"] }, side("A", "B", "2x+y=8"), side("B", "C", "x+2y=7")], { O: "O", A: "", B: "", C: "" })
    )
  ),

  "cetlpp-minimum-and-difference": teaching(
    r`Put every corner into $Z$ once. Read the largest, the smallest, or largest minus smallest.`,
    step(
      r`For a minimum, do the same work and pick the smallest value instead.`,
      r`The corners are $(4, 0)$, $(0, 4)$ and $(0, 6)$. What is the minimum of $Z = 4x + 6y$?`,
      r`16`,
      [[r`36`, r`That is the largest of the three values.`], [r`24`, r`That is at $(0, 4)$. Another corner is lower.`]],
      r`Work out $4x + 6y$ at all three.`
    ),
    step(
      r`A minus before $y$ in $Z$ changes things: now a big $y$ pulls $Z$ down. So never judge by position. Put each corner in, with its sign.`,
      r`The corners are $(0, 20)$, $(0, 5)$ and $(15, 5)$. What is the maximum of $Z = 7x - 8y$?`,
      r`65`,
      [[r`160`, r`At $(0, 20)$, $Z$ is minus 160. The minus sign matters.`], [r`$-40$`, r`That is at $(0, 5)$. Another corner is higher.`]],
      r`At $(0, 20)$ it is $0 - 160$. Do the other two in the same way.`
    ),
    step(
      r`"Difference of maximum and minimum" is the largest value minus the smallest value. Taking away a minus number adds it.`,
      r`$Z$ takes the values $-6$, 34 and $-30$ at the corners. What is maximum minus minimum?`,
      r`64`,
      [[r`40`, r`You used $-6$ as the smallest. $-30$ is smaller.`], [r`4`, r`$34 - (-30)$ means 30 is added, not taken away.`]],
      r`Work out $34 - (-30)$.`
    ),
    step(
      r`Some regions are open and go on for ever. If both numbers in $Z$ are plus and $x, y \ge 0$, the minimum is still at a corner.`,
      r`The region is $x + y \ge 4$, $x \ge 0$, $y \ge 0$. What is the minimum of $Z = 2x + 3y$?`,
      r`8`,
      [[r`0`, r`$(0, 0)$ is not in the region, as $0 + 0$ is less than 4.`], [r`12`, r`That is at $(0, 4)$. There is one more corner.`]],
      r`The two corners are $(4, 0)$ and $(0, 4)$.`,
      draw("An open region", { A: [4, 0], B: [9, 0], C: [9, 9], D: [0, 9], E: [0, 4] }, [{ kind: "polygon", points: ["A", "B", "C", "D", "E"] }, side("A", "E", "x+y=4")], { A: "(4, 0)", B: "", C: "", D: "", E: "(0, 4)" })
    )
  ),

  "cetlpp-corners-read-from-a-figure": teaching(
    r`Read each corner, x first and then y. Put it into $Z$ and compare.`,
    step(
      r`When the picture gives the region, there is nothing to plot. Read each corner off it, put it into $Z$, and compare.`,
      r`What is the maximum of $Z = 4x + 3y$ on this region?`,
      r`36`,
      [[r`33`, r`That is at $(3, 7)$. Try the other corners.`], [r`24`, r`That is at $(6, 0)$. Another corner is higher.`]],
      r`Work out $4x + 3y$ at every labelled corner.`,
      draw("The shaded region", { O: [0, 0], A: [6, 0], B: [6, 4], C: [3, 7], D: [0, 5] }, [{ kind: "polygon", points: ["O", "A", "B", "C", "D"] }], { O: "O", A: "(6, 0)", B: "(6, 4)", C: "(3, 7)", D: "(0, 5)" })
    ),
    step(
      r`Sometimes a corner has no numbers beside it. Then see which two lines pass through it, and solve them.`,
      r`A corner is where $x = 4$ meets $y = x + 3$. What is it?`,
      r`$(4, 7)$`,
      [[r`$(4, 3)$`, r`3 is only the number added. At $x = 4$, work out $x + 3$.`], [r`$(7, 4)$`, r`The order is $x$ first, then $y$.`]],
      r`Put $x = 4$ into $y = x + 3$.`
    ),
    step(
      r`A story may be wrapped around it, like money for boys and girls. The work is the same: put the corner into $z$.`,
      r`$z = 550x + 300y$. What is $z$ at the corner $(4, 5)$?`,
      r`3700`,
      [[r`3950`, r`You swapped them. $x = 4$ goes with 550.`], [r`7650`, r`Multiply each number with its own letter, then add the two.`]],
      r`$550 \times 4$ and $300 \times 5$.`
    )
  ),
};
