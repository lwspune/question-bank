import { step, teaching } from "../core";
import { angle, arrow, draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Vectors: Magnitude, Components, and Unit Vectors. */
export const MAGNITUDE: TeachSet = {
  "cetvec-mag-component-form": teaching(
    r`Three numbers, in the order $#i, #j, #k$. An axis that is not written has the number 0.`,
    step(
      r`A vector is a walk. $3#i + 4#j$ means: go 3 along the x axis, then 4 along the y axis. The arrow goes straight from the start to the end.`,
      r`A walk goes 2 along x and 5 back along y. Which vector is it?`,
      r`$2#i - 5#j$`,
      [[r`$2#i + 5#j$`, r`That goes forward along y. Back means minus.`], [r`$-3#i$`, r`x and y are different directions, so 2 and 5 never join into one number.`]],
      r`Forward is plus, back is minus. x goes with $#i$, y goes with $#j$.`,
      draw("The walk 3i + 4j", { O: [0, 0], A: [3, 0], B: [3, 4] }, [arrow("O", "A", "3"), arrow("A", "B", "4"), arrow("O", "B", undefined, "amber")])
    ),
    step(
      r`In space there is a third direction, $#k$, for z. If a direction is not written, you did not move that way, so its number is 0.`,
      r`What is the $#j$ number of $3#i - 4#k$?`,
      r`0`,
      [[r`$-4$`, r`$-4$ belongs to $#k$. Read the letter, not the place in the line.`], [r`It has none`, r`Every vector has all three. Not written means 0.`]],
      r`Write it in full: $3#i + 0#j - 4#k$. Now read the number in front of $#j$.`
    ),
    step(
      r`The vector from the origin to a point has the point's own coordinates as its numbers. So $P(1, 2, 3)$ gives $@{OP} = #i + 2#j + 3#k$.`,
      r`For $P(-1, 0, 2)$, what is $@{OP}$?`,
      r`$-#i + 2#k$`,
      [[r`$-#i + 2#j$`, r`The 2 is the z number, so it goes with $#k$.`], [r`$#i + 2#k$`, r`The x number is $-1$, and the minus stays.`]],
      r`Put the three numbers in order: $-1$ with $#i$, 0 with $#j$, 2 with $#k$.`
    )
  ),

  "cetvec-mag-magnitude-distance": teaching(
    r`From A to B is $@b - @a$. Square each number, add, then take one root.`,
    step(
      r`Walk 3 along x, then 4 along y. You walked 7, but you are not 7 away. The straight line is the long side of a right triangle: $\sqrt{3^2 + 4^2} = 5$.`,
      r`How long is $6#i + 8#j$?`,
      r`10`,
      [[r`14`, r`14 is the walk along the two sides. The length is the straight line.`], [r`100`, r`100 is the length squared. One step is left: the root.`]],
      r`$6^2 = 36$ and $8^2 = 64$. Add them, then take the root.`,
      draw("Straight across, not around", { O: [0, 0], A: [3, 0], B: [3, 4] }, [arrow("O", "A", "3"), arrow("A", "B", "4"), arrow("O", "B", "5", "amber")])
    ),
    step(
      r`With $#k$ it is the same: three squares, one root. A minus sign goes away when you square.`,
      r`How long is $2#i - #j + 2#k$?`,
      r`3`,
      [[r`$\sqrt{7}$`, r`$(-1)^2$ is $+1$, not $-1$. So it is $4 + 1 + 4$.`], [r`$\sqrt{3}$`, r`You added the numbers. Square each one first.`]],
      r`$2^2 = 4$, $(-1)^2 = 1$, $2^2 = 4$. Add, then take the root.`
    ),
    step(
      r`To go from A to B, take where you end and remove where you began: $@{AB} = @b - @a$.`,
      r`A is $#i + 2#j$ and B is $4#i + 6#j$. What is $@{AB}$?`,
      r`$3#i + 4#j$`,
      [[r`$5#i + 8#j$`, r`You added. Going from A to B is B take away A.`], [r`$-3#i - 4#j$`, r`That is A take away B, which is the walk from B back to A.`]],
      r`x goes from 1 to 4, so how far is that? y goes from 2 to 6.`
    ),
    step(
      r`The distance between two points is the length of the vector between them. So: subtract, square, add, root.`,
      r`How far is $A(1, 2, 2)$ from $B(2, 4, 4)$?`,
      r`3`,
      [[r`5`, r`You added the gaps 1, 2, 2. Square them first.`], [r`9`, r`9 is the distance squared. Take the root.`]],
      r`The gaps are 1, 2 and 2. Their squares are 1, 4 and 4.`
    )
  ),

  "cetvec-mag-unit-vector": teaching(
    r`Divide by the length to make it 1. Multiply by the length you want.`,
    step(
      r`A unit vector is an arrow of length 1. It only tells the direction. To get it, shrink the arrow by its own length.`,
      r`An arrow is 5 long. What do you divide it by to make it 1 long?`,
      r`5`,
      [[r`25`, r`That shrinks it too far. $5 \div 25$ is not 1.`], [r`1`, r`Dividing by 1 changes nothing. It stays 5 long.`]],
      r`Ask: 5 divided by what gives 1?`
    ),
    step(
      r`So $#a = \dfrac{@a}{|@a|}$. Every number in the vector is divided by the same length.`,
      r`What is the unit vector along $3#i - 4#j$?`,
      r`$\frac{3}{5}#i - \frac{4}{5}#j$`,
      [[r`$\frac{3}{7}#i - \frac{4}{7}#j$`, r`7 is $3 + 4$. The length is $\sqrt{9 + 16} = 5$.`], [r`$\frac{3}{5}#i - 4#j$`, r`Both numbers shrink, not one. Else the direction turns.`]],
      r`First the length: $\sqrt{9 + 16} = 5$. Then divide both numbers by it.`
    ),
    step(
      r`Want the same direction but length 10? Make it 1 long first, then stretch it 10 times.`,
      r`Which vector has length 10 along $3#i - 4#j$?`,
      r`$6#i - 8#j$`,
      [[r`$30#i - 40#j$`, r`This one is 50 long. You stretched before making it 1.`], [r`$13#i + 6#j$`, r`Adding 10 to each number turns the arrow. Stretching multiplies.`]],
      r`It is 5 long now. To be 10 long, it must be 2 times as long.`
    )
  ),

  "cetvec-mag-magnitude-of-sum": teaching(
    r`Square the sum: each length squared, plus 2 times each pair's dot product. Then one root.`,
    step(
      r`Length of a sum? Do not add the lengths. Square first: $|@a + @b|^2 = |@a|^2 + |@b|^2 + 2\,@a\cdot@b$. It opens like $(x + y)^2$.`,
      r`$|@a| = 3$, $|@b| = 4$ and $@a\cdot@b = 0$. What is $|@a + @b|$?`,
      r`5`,
      [[r`7`, r`Lengths add up only when both arrows point the same way.`], [r`25`, r`25 is the square. Take the root.`]],
      r`$9 + 16 + 2 \times 0 = 25$. That is the square of the length.`,
      draw("a and b at right angles", { O: [0, 0], A: [3, 0], B: [3, 4] }, [arrow("O", "A", "a"), arrow("A", "B", "b"), arrow("O", "B", "a + b", "amber"), angle("A", "O", "B")])
    ),
    step(
      r`If an angle is given, the dot product is $|@a||@b|\cos\theta$. Find it first, then put it in.`,
      r`Two unit vectors are at $60^\circ$. What is $|@a + @b|$?`,
      r`$\sqrt{3}$`,
      [[r`$\sqrt{2}$`, r`The middle term is missing. It is $2 \times \frac{1}{2} = 1$.`], [r`$\sqrt{2.5}$`, r`The dot product is $\frac{1}{2}$, and the square has 2 of them.`]],
      r`$@a\cdot@b = 1 \times 1 \times \frac{1}{2}$. Now work out $1 + 1 + 2 \times \frac{1}{2}$.`
    ),
    step(
      r`Three vectors make three pairs: ab, bc, ca. So there are three squares, and 2 times the sum of the three dot products.`,
      r`Lengths are 1, 2, 2 and every pair is at $60^\circ$. What do the three dot products add to?`,
      r`4`,
      [[r`8`, r`You left out $\cos 60^\circ$, which is a half.`], [r`2.5`, r`Add the products of pairs, $1\times2 + 2\times2 + 2\times1$, not the lengths.`]],
      r`The pairs give $1\times2\times\frac12$, $2\times2\times\frac12$ and $2\times1\times\frac12$.`
    ),
    step(
      r`Sometimes you get $@a \perp (@b + @c)$, $@b \perp (@c + @a)$, $@c \perp (@a + @b)$. Add the three: 2 times all the dot products is 0. The whole second part goes.`,
      r`With those three conditions and lengths 2, 3, 6, what is $|@a + @b + @c|$?`,
      r`7`,
      [[r`11`, r`That is $2 + 3 + 6$. Square them before you add.`], [r`49`, r`49 is the square of the length. Take the root.`]],
      r`Only the squares are left: $4 + 9 + 36 = 49$.`
    )
  ),

  "cetvec-mag-projection-perpendicular-sum": teaching(
    r`Keep $@b - @c$ together. Equal projections remove the term with $@a$; the right angle handles $@b - @c$.`,
    step(
      r`"$@b$ and $@c$ have equal projections on $@a$" means their shadows on $@a$ are the same. So $@a\cdot@b = @a\cdot@c$.`,
      r`Then what is $@a\cdot(@b - @c)$?`,
      r`0`,
      [[r`$2\,@a\cdot@b$`, r`You added them. Here one is taken from the other.`], [r`It cannot be known`, r`It opens to $@a\cdot@b - @a\cdot@c$, and those two are equal.`]],
      r`Open the bracket: $@a\cdot@b - @a\cdot@c$. The two are equal. What is left?`,
      draw("Same shadow on a", { O: [0, 0], A: [6, 0], B: [4, 3], C: [4, -2], F: [4, 0] }, [arrow("O", "A", "a"), arrow("O", "B", "b", "amber"), arrow("O", "C", "c", "good"), side("B", "F"), side("C", "F")])
    ),
    step(
      r`If $@b \perp @c$, then $|@b - @c|^2 = |@b|^2 + |@c|^2$. The minus only touches the dot product, and that is 0.`,
      r`$@b \perp @c$, with lengths 6 and 6. What is $|@b - @c|^2$?`,
      r`72`,
      [[r`0`, r`Equal lengths do not make equal vectors. These are at right angles.`], [r`36`, r`You counted one square. Both $36$ and $36$ are there.`]],
      r`$36 + 36 - 2 \times 0$.`
    ),
    step(
      r`Now join them. Read $@a + @b - @c$ as $@a$ and $(@b - @c)$. Its square is $|@a|^2 + |@b - @c|^2 + 2\,@a\cdot(@b - @c)$.`,
      r`$|@a| = 3$, and both facts from before hold. What is $|@a + @b - @c|$?`,
      r`9`,
      [[r`81`, r`81 is the square. Take the root.`], [r`$3 + 6\sqrt{2}$`, r`Lengths do not add. Their squares do, since the last term is 0.`]],
      r`$9 + 72 + 0 = 81$.`
    )
  ),

  "cetvec-mag-diagonal-unit-vector": teaching(
    r`Add the two sides first. Then divide by the length of what you got.`,
    step(
      r`Two sides $@a$ and $@b$ start from one corner. Go along $@a$, then along $@b$: you reach the far corner. So that diagonal is $@a + @b$.`,
      r`The sides are $@a = #i + 2#j$ and $@b = 3#i + #j$. What is this diagonal?`,
      r`$4#i + 3#j$`,
      [[r`$-2#i + #j$`, r`That is $@a - @b$, the other diagonal.`], [r`$3#i + 2#j$`, r`Those are products. To walk one and then the other, add.`]],
      r`Add the $#i$ numbers, then the $#j$ numbers.`,
      draw("The diagonal is a + b", { O: [0, 0], A: [4, 0], C: [5.5, 3], B: [1.5, 3] }, [arrow("O", "A", "a"), arrow("O", "B", "b"), side("A", "C"), side("B", "C"), arrow("O", "C", "a + b", "amber")])
    ),
    step(
      r`A unit vector along it is the diagonal divided by its own length. Find the length after you add, not before.`,
      r`What is the unit vector along $4#i + 3#j$?`,
      r`$\frac{1}{5}(4#i + 3#j)$`,
      [[r`$\frac{1}{7}(4#i + 3#j)$`, r`7 is $4 + 3$. The length is $\sqrt{16 + 9}$.`], [r`$\frac{1}{25}(4#i + 3#j)$`, r`25 is the length squared.`]],
      r`The length is $\sqrt{16 + 9} = 5$.`
    ),
    step(
      r`The other diagonal joins the ends of $@a$ and $@b$. It is $@a - @b$. Read the question to see which one it wants.`,
      r`The sides are $3#i$ and $4#j$. How long are the two diagonals?`,
      r`5 and 5`,
      [[r`7 and 1`, r`Those are $3 + 4$ and $4 - 3$. Square, add, take the root.`], [r`5 and 1`, r`The second is $3#i - 4#j$. Squaring removes its minus.`]],
      r`They are $3#i + 4#j$ and $3#i - 4#j$. Find each length.`
    )
  ),
};
