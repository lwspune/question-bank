import { step, teaching } from "../core";
import { angle, arrow, draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Vectors: Cross Product, Angle, and Area. */
export const CROSS: TeachSet = {
  "cetvec-cross-foundations-determinant": teaching(
    r`The cross product is a vector, perpendicular to both. In the determinant, the $#j$ part takes a minus.`,
    step(
      r`$@a\times@b$ is a new arrow. It stands perpendicular to both $@a$ and $@b$, like a pole on the table where they lie.`,
      r`$@a$ and $@b$ lie in the xy plane. Along which axis is $@a\times@b$?`,
      r`z`,
      [[r`x`, r`x lies in the same plane. The pole stands out of it.`], [r`It is a number`, r`The dot product is a number. The cross product is a vector.`]],
      r`Only one axis is perpendicular to the whole xy plane.`
    ),
    step(
      r`Order matters. $#i\times#j = #k$, but $#j\times#i = -#k$. Turn the order around, and the pole points down.`,
      r`If $@a\times@b = 2#i - #k$, what is $@b\times@a$?`,
      r`$-2#i + #k$`,
      [[r`$2#i - #k$`, r`Changing the order turns the arrow around.`], [r`$-#i + 2#k$`, r`The numbers stay in their places. Only the signs change.`]],
      r`Put a minus in front of the whole vector.`
    ),
    step(
      r`To work it out, use a determinant: $#i, #j, #k$ on top, then $@a$, then $@b$. For $#i$, cover its row and column, and cross multiply the rest.`,
      r`$@a = #i + 2#j + #k$, $@b = 2#i + #j - #k$. What is the $#i$ part?`,
      r`$-3$`,
      [[r`$-1$`, r`It is $2 \times (-1) - 1 \times 1$. Both pieces are minus.`], [r`3`, r`Down to the right first, then take away the other one.`]],
      r`Covering $#i$ leaves 2, 1 on top and 1, $-1$ below.`
    ),
    step(
      r`$#k$ works the same way. But $#j$, in the middle, takes an extra minus. This is where most mistakes happen.`,
      r`For the same $@a$ and $@b$, covering $#j$ gives $1 \times (-1) - 1 \times 2 = -3$. What is the $#j$ part?`,
      r`3`,
      [[r`$-3$`, r`The middle one still needs its minus.`], [r`1`, r`$-1 - 2$ is $-3$. Then change the sign.`]],
      r`Change the sign of $-3$.`
    )
  ),

  "cetvec-cross-magnitude-and-angle": teaching(
    r`Length of the cross product takes sin. Cross squared plus dot squared is $|@a|^2|@b|^2$.`,
    step(
      r`The length of $@a\times@b$ is $|@a||@b|\sin\theta$. Dot takes cos, cross takes sin.`,
      r`$|@a| = 4$, $|@b| = 5$, angle $30^\circ$. What is $|@a\times@b|$?`,
      r`10`,
      [[r`$10\sqrt{3}$`, r`You used cos. The cross product takes sin.`], [r`20`, r`Multiply by $\sin 30^\circ$ too.`]],
      r`$4 \times 5 \times \frac{1}{2}$.`
    ),
    step(
      r`$\sin 150^\circ$ is the same as $\sin 30^\circ$. So the cross product alone cannot tell a sharp angle from a wide one. The sign of the dot product tells that.`,
      r`$\sin\theta = \frac{1}{2}$ and $@a\cdot@b < 0$. What is $\theta$?`,
      r`$150^\circ$`,
      [[r`$30^\circ$`, r`A minus dot product means more than $90^\circ$.`], [r`$120^\circ$`, r`$\sin 120^\circ$ is $\frac{\sqrt{3}}{2}$.`]],
      r`sin gives two choices, $30^\circ$ and $150^\circ$. The minus picks the wide one.`
    ),
    step(
      r`As $\sin^2\theta + \cos^2\theta = 1$, we get $|@a\times@b|^2 + (@a\cdot@b)^2 = |@a|^2|@b|^2$. No angle needed.`,
      r`$|@a| = 2$, $|@b| = 5$, $@a\cdot@b = 6$. What is $|@a\times@b|$?`,
      r`8`,
      [[r`4`, r`$10 - 6$ does not work. Square them first.`], [r`64`, r`64 is the square. Take the root.`]],
      r`$100 - 36 = 64$.`
    ),
    step(
      r`If both the cross and the dot are known, divide them. The lengths cancel: $\tan\theta = \dfrac{|@a\times@b|}{@a\cdot@b}$.`,
      r`$|@a\times@b| = @a\cdot@b$. What is $\theta$?`,
      r`$45^\circ$`,
      [[r`$90^\circ$`, r`Then the dot product would be 0.`], [r`$0^\circ$`, r`Then the cross product would be 0.`]],
      r`$\tan\theta = 1$.`
    )
  ),

  "cetvec-cross-area-of-triangle": teaching(
    r`Two sides from one corner, cross them, take the length, then half.`,
    step(
      r`$|@a||@b|\sin\theta$ is base times height. So $|@a\times@b|$ is the area of the parallelogram on $@a$ and $@b$. The triangle is half of it.`,
      r`$|@a\times@b| = 10$. What is the area of the triangle with sides $@a$ and $@b$?`,
      r`5`,
      [[r`10`, r`10 is the whole parallelogram.`], [r`20`, r`The triangle is smaller than the parallelogram, not bigger.`]],
      r`A diagonal cuts the parallelogram into two equal triangles.`,
      draw("The triangle is half", { O: [0, 0], A: [5, 0], C: [7, 3], B: [2, 3] }, [arrow("O", "A", "a"), arrow("O", "B", "b"), side("A", "B", undefined, false), side("A", "C"), side("B", "C")])
    ),
    step(
      r`Given three points, first make two sides from the same corner: $@{AB} = B - A$ and $@{AC} = C - A$.`,
      r`$A(1,1,1)$, $B(2,3,1)$, $C(1,2,3)$. What is $@{AC}$?`,
      r`$#j + 2#k$`,
      [[r`$-#i - #j + 2#k$`, r`That is $C - B$. Start from A.`], [r`$2#i + 3#j + 4#k$`, r`You added. It is C take away A.`]],
      r`$1 - 1$, $2 - 1$, $3 - 1$.`
    ),
    step(
      r`Then cross them, find the length, and take half. Here $@{AB}\times@{AC} = 4#i - 2#j + #k$.`,
      r`What is the area?`,
      r`$\frac{\sqrt{21}}{2}$`,
      [[r`$\sqrt{21}$`, r`That is the parallelogram. Take half.`], [r`$\frac{3}{2}$`, r`Square each number first: $16 + 4 + 1$.`]],
      r`The length is $\sqrt{16 + 4 + 1}$.`
    ),
    step(
      r`If the area is given and a number is unknown, square to remove the root. You often get two answers, and both can be right.`,
      r`$\frac{1}{2}\sqrt{k^2 + 16} = \frac{5}{2}$. What is $k$?`,
      r`$\pm 3$`,
      [[r`3 only`, r`$k^2 = 9$ has two answers.`], [r`$\pm 1$`, r`$\sqrt{k^2 + 16}$ is not $k + 4$. Square both sides.`]],
      r`$\sqrt{k^2 + 16} = 5$, so $k^2 + 16 = 25$.`
    )
  ),

  "cetvec-cross-area-of-parallelogram": teaching(
    r`Sides: the full cross product. Diagonals: half of it.`,
    step(
      r`On two sides $@a$ and $@b$, the area is $|@a\times@b|$: base times height.`,
      r`Sides are 6 and 5 long with $30^\circ$ between them. What is the area?`,
      r`15`,
      [[r`30`, r`That is a rectangle. This one leans, so its height is less than 5.`], [r`7.5`, r`Half is for a triangle.`]],
      r`The height is $5\sin 30^\circ$. Times the base, 6.`,
      draw("Base times height", { O: [0, 0], A: [6, 0], B: [3, 2.2], C: [9, 2.2], F: [3, 0] }, [arrow("O", "A", "a"), arrow("O", "B", "b"), side("A", "C"), side("B", "C"), side("B", "F", "height")])
    ),
    step(
      r`If the diagonals $@d$ and $@e$ are given, the area is $\frac{1}{2}|@d\times@e|$. The reason: $(@a + @b)\times(@a - @b)$ is 2 times as long as $@a\times@b$.`,
      r`The diagonals are perpendicular, 6 and 8 long. What is the area?`,
      r`24`,
      [[r`48`, r`That is for sides. For diagonals, take half.`], [r`14`, r`An area is a product, not a sum.`]],
      r`$\frac{1}{2} \times 6 \times 8$.`
    ),
    step(
      r`Given one side $@a$ and the diagonal $@c$ from the same corner? The diagonal is $@a + @b$, so the other side is $@b = @c - @a$.`,
      r`$@a = #i + #j$ and the diagonal is $4#i + 3#j$. What is the other side?`,
      r`$3#i + 2#j$`,
      [[r`$5#i + 4#j$`, r`You added. The side is already inside the diagonal, so take it away.`], [r`$-3#i - 2#j$`, r`It is the diagonal take away the side.`]],
      r`$@a$ plus what gives $4#i + 3#j$?`
    ),
    step(
      r`There is a shortcut. $@a\times(@c - @a)$ is $@a\times@c$, because $@a\times@a = \vec{0}$.`,
      r`So with side $@a$ and diagonal $@c$, the area is`,
      r`$|@a\times@c|$`,
      [[r`$\frac{1}{2}|@a\times@c|$`, r`Half is only for two diagonals.`], [r`$2|@a\times@c|$`, r`Nothing is doubled. $@a\times@a$ is just zero.`]],
      r`Area is $|@a\times@b|$, and that is equal to $|@a\times@c|$.`
    )
  ),

  "cetvec-cross-scaling-identities": teaching(
    r`Open the brackets, keep the order. Like with like is zero, and turning the order changes the sign.`,
    step(
      r`A vector crossed with itself is zero: no area. So $@a\times@a = \vec{0}$. This removes half the terms.`,
      r`What is $3@a\times5@a$?`,
      r`$\vec{0}$`,
      [[r`$15@a$`, r`$3@a$ and $5@a$ lie on one line. They make no area.`], [r`$15|@a|^2$`, r`That is the dot product.`]],
      r`Both are along $@a$. How much area is between them?`
    ),
    step(
      r`Open $(2@a + @b)\times(@a + 2@b)$. Two terms go. What stays is $4(@a\times@b) + @b\times@a$.`,
      r`What does that come to?`,
      r`$3(@a\times@b)$`,
      [[r`$5(@a\times@b)$`, r`$@b\times@a$ is minus $@a\times@b$.`], [r`$4(@a\times@b)$`, r`$@b\times@a$ is not zero. It is $-(@a\times@b)$.`]],
      r`Write $@b\times@a$ as $-(@a\times@b)$. Then $4 - 1$.`
    ),
    step(
      r`So in general $(p@a + q@b)\times(r@a + s@b) = (ps - qr)(@a\times@b)$: outer numbers take away inner numbers.`,
      r`What is the number for $(3@a + @b)\times(@a - 2@b)$?`,
      r`$-7$`,
      [[r`$-5$`, r`$-6 - 1$, not $-6 + 1$.`], [r`7`, r`$3 \times (-2)$ is $-6$. Then take away 1.`]],
      r`Outer: $3 \times (-2)$. Inner: $1 \times 1$. Outer take away inner.`
    ),
    step(
      r`For an area, drop the sign. The new area is $|ps - qr|$ times the old one.`,
      r`The parallelogram on $@a, @b$ has area 4. What is it on $3@a + @b$ and $@a - 2@b$?`,
      r`28`,
      [[r`$-28$`, r`An area is never minus.`], [r`11`, r`The number multiplies the area. It is not added.`]],
      r`$7 \times 4$.`
    )
  ),

  "cetvec-cross-unit-perpendicular": teaching(
    r`Cross them, divide by the length, multiply by the length you want. Plus and minus both work.`,
    step(
      r`Which direction is perpendicular to both $@a$ and $@b$? The cross product gives it ready made.`,
      r`$@a\times@b = 2#i - 2#j + #k$. How long is it?`,
      r`3`,
      [[r`1`, r`You added the numbers. Square them first.`], [r`9`, r`That is the square of the length.`]],
      r`$\sqrt{4 + 4 + 1}$.`
    ),
    step(
      r`For a unit vector, divide by that length. And the arrow pointing the opposite way is perpendicular too. So there are always two.`,
      r`Which is a unit vector perpendicular to both?`,
      r`$-\frac{1}{3}(2#i - 2#j + #k)$`,
      [[r`$\frac{1}{9}(2#i - 2#j + #k)$`, r`Divide by the length, 3, not by its square.`], [r`$\frac{1}{3}(2#i + 2#j + #k)$`, r`Changing one sign alone turns it off the right direction.`]],
      r`It is $\frac{1}{3}$ of the cross product, or the same with a minus in front.`
    ),
    step(
      r`Want length 12? Take the unit vector 12 times.`,
      r`Which is perpendicular to both and 12 long?`,
      r`$8#i - 8#j + 4#k$`,
      [[r`$24#i - 24#j + 12#k$`, r`That is 36 long. Divide by 3 first.`], [r`$4#i - 4#j + 2#k$`, r`That is only 6 long.`]],
      r`$12 \div 3 = 4$. So multiply $2#i - 2#j + #k$ by 4.`
    ),
    step(
      r`"Perpendicular to $@a + @b$ and $@a - @b$" is the same direction. Those two lie in the same plane as $@a$ and $@b$.`,
      r`So which cross product is enough?`,
      r`$@a\times@b$`,
      [[r`$@a\times(@a + @b) + @b$`, r`Adding $@b$ tips it back towards the plane.`], [r`$(@a + @b)\cdot(@a - @b)$`, r`That is a number. It has no direction.`]],
      r`One plane has one perpendicular direction. Use the easiest pair in it.`
    )
  ),

  "cetvec-cross-solving-vector-equations": teaching(
    r`Call it $x#i + y#j + z#k$. The cross gives links between x, y, z. The dot finishes it.`,
    step(
      r`$@a\times@r = @b$ cannot be divided by $@a$. Write $@r = x#i + y#j + z#k$ and open the cross product.`,
      r`$@a = #i + #j + #k$. What is the $#i$ part of $@a\times@r$?`,
      r`$z - y$`,
      [[r`$y - z$`, r`Top row 1, 1 and below y, z: $1 \times z - 1 \times y$.`], [r`$x$`, r`The $#i$ part never uses the x numbers.`]],
      r`Cover $#i$. What is left is 1, 1 above y, z. Cross multiply.`
    ),
    step(
      r`Do all three: $z - y$, $x - z$, $y - x$. Now match with $@b = #i - #k$.`,
      r`What do you get?`,
      r`$z = y + 1$ and $x = z$`,
      [[r`$z = y - 1$ and $x = z$`, r`$z - y = 1$, so $z$ is the bigger one.`], [r`$x = 1, y = 0, z = -1$`, r`That is $@b$ itself. Match the three parts one by one.`]],
      r`$z - y = 1$, and $x - z = 0$.`
    ),
    step(
      r`The third equation, $y - x = -1$, says nothing new. So the cross product alone leaves one letter free. It always does.`,
      r`What do you need to finish?`,
      r`The dot product condition`,
      [[r`Another look at the same cross product`, r`It has nothing more to give. All three parts are used.`], [r`Nothing, put $y = 0$`, r`That is one of many. The question wants the one that fits both.`]],
      r`One letter is free, so you need one more equation. What else did the question give?`
    ),
    step(
      r`The question also says $@a\cdot@r = 4$, so $x + y + z = 4$. Put $x = z = y + 1$ in it.`,
      r`What is $y$?`,
      r`$\frac{2}{3}$`,
      [[r`2`, r`$3y + 2 = 4$. Divide by 3 as well.`], [r`1`, r`There are two ones: $(y + 1) + y + (y + 1)$.`]],
      r`$(y + 1) + y + (y + 1) = 4$.`
    )
  ),

  "cetvec-cross-finding-unknown-components": teaching(
    r`Work out only the part that has your unknown. Match it, and solve.`,
    step(
      r`The cross product is given, and a number inside is missing. Each of $#i, #j, #k$ must match. You need only the easiest one.`,
      r`$(3#i - \beta#j + 4#k)\times(#i + 2#j - 2#k)$: which part has no $\beta$?`,
      r`$#j$`,
      [[r`$#i$`, r`For $#i$ you use the $#j$ and $#k$ columns, and $\beta$ is there.`], [r`$#k$`, r`For $#k$ you use the $#i$ and $#j$ columns, and $\beta$ is there.`]],
      r`$\beta$ is in the $#j$ column. Which part covers that column?`
    ),
    step(
      r`Take $#k$. Cover it, and cross multiply $3, -\beta$ over $1, 2$.`,
      r`What is the $#k$ part?`,
      r`$6 + \beta$`,
      [[r`$6 - \beta$`, r`You take away $-\beta \times 1$, so it becomes plus.`], [r`$3 + 2\beta$`, r`Multiply crosswise: 3 with 2, and $-\beta$ with 1.`]],
      r`$3 \times 2 - (-\beta) \times 1$.`
    ),
    step(
      r`The given answer has $7#k$.`,
      r`What is $\beta$?`,
      r`1`,
      [[r`$-1$`, r`$6 + \beta = 7$.`], [r`13`, r`Take 6 away from 7, do not add.`]],
      r`$6 + \beta = 7$.`
    ),
    step(
      r`If there are two unknowns, the other condition, like a projection or a dot product, gives the second. Then check what is asked: it may be a mix of both.`,
      r`$\beta = 1$ and $@a\cdot@c = 5$ gives $\alpha + 2\beta = 5$. What is $2\alpha + \beta$?`,
      r`7`,
      [[r`3`, r`That is $\alpha$. The question wants $2\alpha + \beta$.`], [r`5`, r`That is $\alpha + 2\beta$. Here the 2 is with $\alpha$.`]],
      r`$\alpha = 3$. Then $2 \times 3 + 1$.`
    )
  ),

  "cetvec-cross-parallel-collinear": teaching(
    r`Cross product zero means parallel. Take all to one side, and read it as "this is $\lambda$ times that".`,
    step(
      r`The length of a cross product is an area. If two arrows lie along one line, there is no area. So parallel means $@u\times@v = \vec{0}$.`,
      r`$@u\times@v = \vec{0}$, and neither is zero. What can you write?`,
      r`$@u = \lambda@v$`,
      [[r`$@u = @v$`, r`They share a direction, but the lengths can differ.`], [r`$@u\cdot@v = 0$`, r`That is for perpendicular ones. These are in line.`]],
      r`Same line, maybe another length. So one is a number times the other.`,
      draw("Area shrinks as they line up", { O: [0, 0], A: [6, 0], B: [5, 1], C: [11, 1] }, [arrow("O", "A", "u"), arrow("O", "B", "v", "amber"), side("A", "C"), side("B", "C")])
    ),
    step(
      r`$@a\times@b = 3(@a\times@c)$. You cannot cancel $@a$. Bring it to one side: $@a\times(@b - 3@c) = \vec{0}$.`,
      r`So what is parallel to $@a$?`,
      r`$@b - 3@c$`,
      [[r`$@b$`, r`The whole bracket is parallel to $@a$, not $@b$ alone.`], [r`$@b + 3@c$`, r`It came from the other side, so the sign changed.`]],
      r`$@a\times(\ldots) = \vec{0}$. Read what is in the bracket.`
    ),
    step(
      r`So $@b - 3@c = \lambda@a$. To find $\lambda$, take lengths: square both sides.`,
      r`$|@a| = |@c| = 1$, $|@b| = 5$, $@b\cdot@c = 3$. What is $|@b - 3@c|^2$?`,
      r`16`,
      [[r`25`, r`$25 + 9 - 18$. You left out the last two.`], [r`34`, r`You left out the middle term, $-6\,@b\cdot@c$.`]],
      r`$|@b|^2 - 6\,@b\cdot@c + 9|@c|^2 = 25 - 18 + 9$.`
    ),
    step(
      r`And the right side squared is $\lambda^2|@a|^2 = \lambda^2$.`,
      r`So $\lambda$ is`,
      r`$\pm 4$`,
      [[r`16`, r`That is $\lambda^2$.`], [r`4 only`, r`$\lambda^2 = 16$ has two answers. A question on $|\lambda|$ wants 4.`]],
      r`$\lambda^2 = 16$.`
    )
  ),

  "cetvec-cross-vector-triple-product": teaching(
    r`$@a\times(@b\times@c) = (@a\cdot@c)@b - (@a\cdot@b)@c$. Say it: BAC minus CAB.`,
    step(
      r`$@b\times@c$ stands perpendicular to the plane of $@b$ and $@c$. Cross it again with $@a$, and you come back down into that plane.`,
      r`So $@a\times(@b\times@c)$ is made of which vectors?`,
      r`$@b$ and $@c$`,
      [[r`$@a$ and $@b$`, r`That is for $(@a\times@b)\times@c$. Look at the pair in the bracket.`], [r`$@a$ alone`, r`It is perpendicular to $@a$, so it cannot be along it.`]],
      r`Look at the pair inside the bracket.`
    ),
    step(
      r`The rule: $@a\times(@b\times@c) = (@a\cdot@c)@b - (@a\cdot@b)@c$. Each vector from the bracket is multiplied by the dot product of the other two.`,
      r`$@a\cdot@b = 2$ and $@a\cdot@c = 5$. What is $@a\times(@b\times@c)$?`,
      r`$5@b - 2@c$`,
      [[r`$2@b - 5@c$`, r`$@b$ takes the dot product of the other two, $@a\cdot@c$.`], [r`$5@b + 2@c$`, r`The second term has a minus.`]],
      r`$@b$ gets $@a\cdot@c$. Then minus. $@c$ gets $@a\cdot@b$.`
    ),
    step(
      r`It is often used with the same letter twice: $@a\times(@a\times@c) = (@a\cdot@c)@a - |@a|^2@c$.`,
      r`$|@a| = 2$ and $@a\cdot@c = 0$. What is $@a\times(@a\times@c)$?`,
      r`$-4@c$`,
      [[r`$-2@c$`, r`$@a\cdot@a$ is $|@a|^2$, which is 4.`], [r`$\vec{0}$`, r`Only the first term is zero. The second stays.`]],
      r`The first term is 0. The second is $-|@a|^2@c$.`
    ),
    step(
      r`Where the bracket stands matters. $(@a\times@b)\times@c$ is a different vector. Turn it around first: it is $-@c\times(@a\times@b)$.`,
      r`So $(@a\times@b)\times@c$ lies in the plane of`,
      r`$@a$ and $@b$`,
      [[r`$@b$ and $@c$`, r`The bracket holds $@a$ and $@b$ this time.`], [r`$@a$ and $@c$`, r`Look only at the pair in the bracket.`]],
      r`Same rule as before: the pair in the bracket.`
    )
  ),

  "cetvec-cross-triple-magnitude": teaching(
    r`Treat $@a\times@b$ as one arrow $@w$. Then it is only $|@w||@c|\sin\phi$.`,
    step(
      r`$|(@a\times@b)\times@c|$ looks heavy. Call $@a\times@b$ one arrow, $@w$. Then it is $|@w\times@c| = |@w||@c|\sin\phi$.`,
      r`$|@a\times@b| = 3$, $|@c| = 2$, and $\phi = 30^\circ$. What is it?`,
      r`3`,
      [[r`6`, r`Multiply by $\sin 30^\circ$ too.`], [r`$3\sqrt{3}$`, r`You used cos. A cross product takes sin.`]],
      r`$3 \times 2 \times \frac{1}{2}$.`
    ),
    step(
      r`$\phi$ is the angle between $@a\times@b$ and $@c$. It is not the angle between $@a$ and $@b$.`,
      r`$@a = 2#i + #j - 2#k$ and $@b = #i + #j$ give $@a\times@b = 2#i - 2#j + #k$. What is $|@a\times@b|$?`,
      r`3`,
      [[r`$3\sqrt{2}$`, r`That is $|@a||@b|$, without the sin. Use the vector itself.`], [r`1`, r`Square the numbers before you add.`]],
      r`$\sqrt{4 + 4 + 1}$.`
    ),
    step(
      r`Often $|@c|$ is hidden in another condition, like $|@c - @a|$. Square that to get it.`,
      r`$|@c - @a|^2 = 8$, $|@a| = 3$ and $@a\cdot@c = |@c|$. Which equation gives $|@c|$?`,
      r`$|@c|^2 - 2|@c| + 1 = 0$`,
      [[r`$|@c|^2 + 2|@c| + 1 = 0$`, r`In $|@c - @a|^2$ the middle term is minus.`], [r`$|@c|^2 - 2|@c| + 17 = 0$`, r`The 8 comes across as minus: $9 - 8$.`]],
      r`$|@c|^2 - 2|@c| + 9 = 8$.`
    ),
    step(
      r`So $|@c| = 1$. Now put it all together, with $|@a\times@b| = 3$ and $\phi = 30^\circ$.`,
      r`What is $|(@a\times@b)\times@c|$?`,
      r`$\frac{3}{2}$`,
      [[r`3`, r`Multiply by $\sin 30^\circ$.`], [r`$\frac{1}{2}$`, r`You left out $|@a\times@b| = 3$.`]],
      r`$3 \times 1 \times \frac{1}{2}$.`
    )
  ),

  "cetvec-cross-angle-from-constraints": teaching(
    r`Dot the equation with a vector in it, or square it. Anything dotted with its own cross product is 0.`,
    step(
      r`$@a\times@b$ is perpendicular to $@a$ and to $@b$. So its dot product with either of them is 0.`,
      r`What is $@b\cdot(@a\times@b + 3@b)$, if $|@b| = 2$?`,
      r`12`,
      [[r`6`, r`$@b\cdot@b$ is $|@b|^2 = 4$.`], [r`It needs $@a$`, r`The part with $@a$ becomes 0, so $@a$ is not needed.`]],
      r`The first part is 0. The second is $3|@b|^2$.`
    ),
    step(
      r`For the length of $@c = @a\times@b + @b$, square it. The two parts are perpendicular, so there is no middle term.`,
      r`$|@a\times@b|^2 = 12$ and $|@b| = 2$. What is $|@c|$?`,
      r`4`,
      [[r`$\sqrt{14}$`, r`Square the 2 as well: $12 + 4$.`], [r`16`, r`That is $|@c|^2$.`]],
      r`$12 + 4 = 16$.`
    ),
    step(
      r`Now the angle between $@b$ and $@c$: $\cos\theta = \dfrac{@b\cdot@c}{|@b||@c|}$. Here $@b\cdot@c = |@b|^2 = 4$.`,
      r`What is $\theta$?`,
      r`$60^\circ$`,
      [[r`$30^\circ$`, r`$\cos\theta = \frac{4}{8}$, which is a half.`], [r`$90^\circ$`, r`Then $@b\cdot@c$ would be 0.`]],
      r`$\dfrac{4}{2 \times 4} = \dfrac{1}{2}$.`
    ),
    step(
      r`Another kind: $@a + 2@b + 2@c = \vec{0}$ with unit vectors. To get the angle between $@b$ and $@c$, keep them on one side and square: $|2@b + 2@c|^2 = |@a|^2$.`,
      r`So $8 + 8\cos\theta = 1$. What is $\cos\theta$?`,
      r`$-\frac{7}{8}$`,
      [[r`$\frac{7}{8}$`, r`$8\cos\theta = 1 - 8$, which is minus.`], [r`$-\frac{9}{8}$`, r`$1 - 8$ is $-7$. And cos never goes below $-1$.`]],
      r`$8\cos\theta = 1 - 8$.`
    )
  ),
};
