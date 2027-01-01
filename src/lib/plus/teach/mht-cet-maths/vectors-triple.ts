import { step, teaching } from "../core";
import { arrow, draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;
const BOX = draw(
  "The box on a, b and c",
  { O: [0, 0], A: [5, 0], B: [2, 1.3], C: [0.6, 3.4], P: [7, 1.3], Q: [5.6, 3.4], R: [2.6, 4.7], S: [7.6, 4.7] },
  [side("A", "P"), side("B", "P"), side("A", "Q"), side("C", "Q"), side("B", "R"), side("C", "R"), side("P", "S"), side("Q", "S"), side("R", "S"), arrow("O", "A", "a"), arrow("O", "B", "b"), arrow("O", "C", "c", "amber")]
);

/** MHT-CET Maths, Vectors: Scalar and Vector Triple Product. */
export const TRIPLE: TeachSet = {
  "cetvec-stp-foundation-determinant": teaching(
    r`$[@a\ @b\ @c]$ is one number: the determinant of the three rows.`,
    step(
      r`$[@a\ @b\ @c]$ means $@a\cdot(@b\times@c)$. First the cross, which gives a vector. Then the dot, which gives a number.`,
      r`Which of these is a number?`,
      r`$@a\cdot(@b\times@c)$`,
      [[r`$@a\times(@b\times@c)$`, r`Two crosses give a vector.`], [r`$(@a\cdot@b)@c$`, r`A number times a vector is a vector.`]],
      r`The last thing you do decides. A dot at the end gives a number.`
    ),
    step(
      r`The quick way is a determinant: $@a$ in the first row, $@b$ in the second, $@c$ in the third. Write 0 for anything missing.`,
      r`For $@c = #i + #k$, what is the third row?`,
      r`$1, 0, 1$`,
      [[r`$1, 1, 0$`, r`The second 1 belongs to $#k$, the last place.`], [r`$1, 1$`, r`A row needs three numbers. $#j$ is 0.`]],
      r`$#i$, $#j$, $#k$ in order. There is no $#j$.`
    ),
    step(
      r`Open it along the first row, with signs plus, minus, plus. A row with a 0 is even better: one term goes.`,
      r`What is $\begin{vmatrix} 1 & 0 & 2 \\ 3 & 1 & 0 \\ 0 & 1 & 1 \end{vmatrix}$?`,
      r`7`,
      [[r`$-5$`, r`The last term is $+2(3 - 0)$.`], [r`3`, r`$2 \times (3 \times 1 - 1 \times 0)$ is 6, not 2.`]],
      r`$1(1 \times 1 - 0 \times 1) - 0 + 2(3 \times 1 - 1 \times 0)$.`
    ),
    step(
      r`The dot and the cross can change places: $@a\cdot(@b\times@c) = (@a\times@b)\cdot@c$. The letters stay in order.`,
      r`$@a\cdot(@b\times@c) = 6$. What is $(@a\times@b)\cdot@c$?`,
      r`6`,
      [[r`$-6$`, r`The sign changes only when two letters change places.`], [r`0`, r`0 would need a letter twice, or all in one plane.`]],
      r`Is the order still a, b, c? Then nothing changed.`
    )
  ),

  "cetvec-stp-foundation-cyclic-sign": teaching(
    r`Go around: same value. Swap two: sign changes. A letter twice: 0.`,
    step(
      r`Put a, b, c around a circle. Start anywhere and go the same way round: $[@a\ @b\ @c] = [@b\ @c\ @a] = [@c\ @a\ @b]$.`,
      r`$[@a\ @b\ @c] = 4$. What is $[@c\ @a\ @b]$?`,
      r`4`,
      [[r`$-4$`, r`c, a, b is the same way around the circle. No change.`], [r`12`, r`There are three ways to write it, but it is one value.`]],
      r`After c comes a, then b. Is that the order of the circle?`
    ),
    step(
      r`Swap just two letters, and you go around the other way. The sign changes.`,
      r`$[@a\ @b\ @c] = 4$. What is $[@b\ @a\ @c]$?`,
      r`$-4$`,
      [[r`4`, r`a and b changed places. That is one swap.`], [r`$\frac{1}{4}$`, r`A swap changes the sign, never the size.`]],
      r`One swap, one change of sign.`
    ),
    step(
      r`If a letter comes twice, the box is flat, and the value is 0. In long questions, most terms go this way.`,
      r`What is $[@a\ @b\ @a] + [@b\ @c\ @a]$?`,
      r`$[@a\ @b\ @c]$`,
      [[r`0`, r`Only the first one is 0. The second has three different letters.`], [r`$2[@a\ @b\ @c]$`, r`The first has $@a$ twice, so it is 0.`]],
      r`First one: $@a$ twice, so 0. Second one: go around until it starts with a.`
    )
  ),

  "cetvec-stp-value-and-geometric": teaching(
    r`Numbers given: determinant. Lengths and angles given: base area times height.`,
    step(
      r`$[@a\ @b\ @c]$ is the volume of the box on the three vectors. Base area is $|@b\times@c|$, and the height is how far $@a$ stands up.`,
      r`$@a$ is perpendicular to both $@b$ and $@c$. What is the height?`,
      r`$|@a|$`,
      [[r`$|@a|\sin\theta$`, r`$@a$ stands straight up. None of it is lost to leaning.`], [r`0`, r`0 is when $@a$ lies flat in the base.`]],
      r`A pole that stands straight is as high as it is long.`,
      BOX
    ),
    step(
      r`So then it is $|@a| \times |@b||@c|\sin\theta$. The angle is the one between $@b$ and $@c$, in the base.`,
      r`$|@a| = 3$, $|@b| = 2$, $|@c| = 5$, angle between $@b$ and $@c$ is $30^\circ$. What is the value?`,
      r`15`,
      [[r`30`, r`Multiply by $\sin 30^\circ$ too.`], [r`$15\sqrt{3}$`, r`An area takes sin, not cos.`]],
      r`The base is $2 \times 5 \times \frac{1}{2} = 5$. The height is 3.`
    ),
    step(
      r`If letters like $x$ and $y$ are inside the vectors, do not guess. Open the determinant. Often all the letters cancel.`,
      r`What is $\begin{vmatrix} 1 & 0 & -1 \\ x & 1 & 1 - x \\ 0 & 0 & 1 \end{vmatrix}$?`,
      r`1`,
      [[r`$1 - x$`, r`Open it along the last row: only its 1 counts.`], [r`It depends on $x$`, r`Open it along the last row, and $x$ is gone.`]],
      r`The last row is $0, 0, 1$. Cover its row and column: $1 \times 1 - 0 \times x$.`
    )
  ),

  "cetvec-stp-coplanarity-three-vectors": teaching(
    r`In one plane means a flat box: determinant 0. A squared unknown can give two values.`,
    step(
      r`If three vectors lie in one plane, the box on them is flat. Its volume is 0. So $[@a\ @b\ @c] = 0$.`,
      r`$[@a\ @b\ @c] = 0$. What is always true?`,
      r`They lie in one plane`,
      [[r`Two of them are parallel`, r`That is one way, but three pencils lying on a table need not be parallel.`], [r`One of them is zero`, r`Three good arrows on one table also give 0.`]],
      r`Volume 0 means the box is flat. What does flat say about the three?`
    ),
    step(
      r`For an unknown, write the determinant, put 0, and solve.`,
      r`$#i + #j - #k$, $2#i - #j + #k$, $#i + \lambda#j + 3#k$ give $-3\lambda - 9 = 0$. What is $\lambda$?`,
      r`$-3$`,
      [[r`3`, r`$-3\lambda = 9$, so $\lambda$ is minus.`], [r`$-\frac{1}{3}$`, r`Divide 9 by $-3$, not the other way.`]],
      r`$-3\lambda = 9$.`
    ),
    step(
      r`If the unknown comes squared, there can be two values. "How many values" in a question is asking about this.`,
      r`The determinant gives $\lambda^2(\lambda^2 - 4) = 0$. How many different real values does $\lambda$ have?`,
      r`3`,
      [[r`2`, r`$\pm 2$, and there is also $\lambda = 0$.`], [r`4`, r`0 comes twice, but it is one value.`]],
      r`$\lambda^2 = 0$ gives one. $\lambda^2 = 4$ gives two.`
    ),
    step(
      r`For four points, make three arrows from one of them: $@{AB}, @{AC}, @{AD}$. The points are in one plane when these three are.`,
      r`So A, B, C, D are in one plane when`,
      r`$[@{AB}\ @{AC}\ @{AD}] = 0$`,
      [[r`$[@a\ @b\ @c] = 0$`, r`That leaves out D, and uses arrows from the origin.`], [r`$@{AB}\times@{CD} = \vec{0}$`, r`That says AB and CD are parallel.`]],
      r`Stand at A and look at the other three points.`
    )
  ),

  "cetvec-stp-linear-combinations": teaching(
    r`The new box is the old box times a number. That number is the determinant of the coefficients.`,
    step(
      r`Write the numbers in front of $@a, @b, @c$ as rows. $[@a + @b\ \ @b + @c\ \ @c + @a]$ gives rows $1,1,0$ and $0,1,1$ and one more.`,
      r`What is the row for $@c + @a$?`,
      r`$1, 0, 1$`,
      [[r`$1, 1, 0$`, r`That is $@a + @b$. Keep the order a, b, c.`], [r`$0, 1, 1$`, r`That is $@b + @c$.`]],
      r`How many $@a$? How many $@b$? How many $@c$?`
    ),
    step(
      r`The determinant of these numbers is how many times bigger the new box is.`,
      r`What is $\begin{vmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{vmatrix}$?`,
      r`2`,
      [[r`0`, r`$1(1 - 0) - 1(0 - 1)$. The second part becomes $+1$.`], [r`1`, r`You stopped after the first term. There is one more, $+1$.`]],
      r`$1(1 \times 1 - 1 \times 0) - 1(0 \times 1 - 1 \times 1)$.`
    ),
    step(
      r`So $[@a + @b\ \ @b + @c\ \ @c + @a] = 2[@a\ @b\ @c]$. With minus signs, the rows are $1,-1,0$, then $0,1,-1$, then $-1,0,1$.`,
      r`What is $[@a - @b\ \ @b - @c\ \ @c - @a]$?`,
      r`0`,
      [[r`$2[@a\ @b\ @c]$`, r`That is with plus signs.`], [r`$-2[@a\ @b\ @c]$`, r`Add the three vectors: you get zero. So the box is flat.`]],
      r`Add the three: $@a - @b + @b - @c + @c - @a$. What does that tell you?`
    ),
    step(
      r`The same works for letters: $[m@a + @b\ \ m@b + @c\ \ m@c + @a]$ has the determinant $m^3 + 1$.`,
      r`So for $m = 3$ the new box is how many times the old one?`,
      r`28`,
      [[r`27`, r`The $+1$ comes from $[@b\ @c\ @a]$. It does not go away.`], [r`10`, r`$3^3$ is 27, not 9.`]],
      r`$3^3 + 1$.`
    )
  ),

  "cetvec-stp-volume-parallelepiped": teaching(
    r`Volume is the determinant without its sign. For the least or most, differentiate.`,
    step(
      r`A box with edges $@a, @b, @c$ has volume $|[@a\ @b\ @c]|$. The edges may lean. The determinant takes care of that.`,
      r`The determinant comes to $-12$. What is the volume?`,
      r`12`,
      [[r`$-12$`, r`A volume is never minus. The sign only tells the order of the edges.`], [r`2`, r`That is a sixth, for a tetrahedron.`]],
      r`Drop the sign.`,
      BOX
    ),
    step(
      r`If the volume is given, the determinant can be plus or minus that number. So write both.`,
      r`The determinant is $k - 5$ and the volume is 3. What is $k$?`,
      r`8 or 2`,
      [[r`8 only`, r`$k - 5 = -3$ also gives volume 3.`], [r`8 or $-8$`, r`The sign goes on $k - 5$, not on $k$.`]],
      r`$k - 5 = 3$, or $k - 5 = -3$.`
    ),
    step(
      r`"For which $m$ is the volume least?" First find the volume in $m$. For edges $#i + m#j + #k$, $#j + m#k$ and $m#i + #k$, it is $V = m^3 - m + 1$.`,
      r`What do you do next?`,
      r`Put $3m^2 - 1 = 0$`,
      [[r`Put $m^3 - m + 1 = 0$`, r`That finds where the volume is 0, a flat box.`], [r`Put $m = 0$`, r`Nothing says the least is there. Differentiate to find it.`]],
      r`Least or most: the slope is 0. So differentiate $V$.`
    ),
    step(
      r`$m = \pm\frac{1}{\sqrt{3}}$. One is the least, the other the most. Look at $V'' = 6m$: plus means least, minus means most.`,
      r`Which $m$ gives the least volume?`,
      r`$\frac{1}{\sqrt{3}}$`,
      [[r`$-\frac{1}{\sqrt{3}}$`, r`There $6m$ is minus, so it is the most.`], [r`Both`, r`$6m$ has different signs at the two.`]],
      r`You want $6m$ to be plus.`
    )
  ),

  "cetvec-stp-volume-tetrahedron": teaching(
    r`Three edges from one corner, the determinant, then one sixth.`,
    step(
      r`A tetrahedron is a corner cut off from the box. Six of them fill it. So its volume is $\frac{1}{6}|[@a\ @b\ @c]|$.`,
      r`The box has volume 24. What is the tetrahedron on the same three edges?`,
      r`4`,
      [[r`12`, r`Half is for a triangle in a parallelogram. Here it is a sixth.`], [r`8`, r`A third is for a pyramid on the whole base. This base is half of that.`]],
      r`$24 \div 6$.`
    ),
    step(
      r`Given four points, make three edges from the same corner: $@{AB}, @{AC}, @{AD}$.`,
      r`Which set is right?`,
      r`$@{AB}, @{AC}, @{AD}$`,
      [[r`$@{AB}, @{BC}, @{CA}$`, r`These go around one triangle and come back, so they give 0. D is not used.`], [r`$@{OA}, @{OB}, @{OC}$`, r`These start at the origin, and D is not used.`]],
      r`All three start at A, and B, C, D are each used once.`
    ),
    step(
      r`Try one: $A(0,0,0)$, $B(2,0,0)$, $C(0,3,0)$, $D(0,0,4)$. The determinant is $2 \times 3 \times 4$.`,
      r`What is the volume?`,
      r`4`,
      [[r`24`, r`That is the whole box.`], [r`12`, r`Divide by 6, not by 2.`]],
      r`$\frac{1}{6} \times 24$.`
    ),
    step(
      r`If the volume is given, multiply it by 6 first. And the determinant can be plus or minus.`,
      r`The volume is 2 and the determinant is $3k$. What is $k$?`,
      r`$\pm 4$`,
      [[r`$\pm\frac{2}{3}$`, r`Multiply 2 by 6 first.`], [r`4 only`, r`$3k = -12$ gives the same volume.`]],
      r`$|3k| = 12$.`
    )
  ),

  "cetvec-stp-reciprocal-basis": teaching(
    r`A letter with its own partner gives 1. With another's partner gives 0.`,
    step(
      r`Let $@p = \dfrac{@b\times@c}{[@a\ @b\ @c]}$. The letter missing on top is $@a$, so $@p$ is the partner of $@a$.`,
      r`What is $@a\cdot@p$?`,
      r`1`,
      [[r`0`, r`0 is for $@b$ and $@c$, which are on top. $@a$ is not.`], [r`$[@a\ @b\ @c]$`, r`That is the top. You still divide by the same thing.`]],
      r`The top becomes $@a\cdot(@b\times@c)$. The bottom is the same.`
    ),
    step(
      r`$@b\times@c$ is perpendicular to $@b$. So with the wrong partner you get nothing.`,
      r`What is $@b\cdot@p$?`,
      r`0`,
      [[r`1`, r`The partner of $@b$ is the one with $@c\times@a$ on top.`], [r`$-1$`, r`$@b$ twice in the box is 0, not a change of sign.`]],
      r`The top is $@b\cdot(@b\times@c)$. A letter comes twice.`
    ),
    step(
      r`$@q$ is the partner of $@b$, and $@r$ of $@c$. In a long sum, keep only the matching pairs.`,
      r`What is $(@a + @b)\cdot@p + (@b + @c)\cdot@q + (@c + @a)\cdot@r$?`,
      r`3`,
      [[r`6`, r`In each bracket only one letter has its partner there.`], [r`0`, r`The matching pairs give 1 each.`]],
      r`First bracket: $@a\cdot@p = 1$ and $@b\cdot@p = 0$. The others are the same.`
    ),
    step(
      r`One more fact: the box made of the three cross products is the old box squared. $[@a\times@b\ \ @b\times@c\ \ @c\times@a] = [@a\ @b\ @c]^2$.`,
      r`$[@a\ @b\ @c] = 3$. What is the box of the three cross products?`,
      r`9`,
      [[r`27`, r`It is the square, not the cube.`], [r`6`, r`Square it, do not double it.`]],
      r`$3^2$.`
    )
  ),

  "cetvec-vtp-bac-cab": teaching(
    r`Open with BAC minus CAB, then match the numbers of $@b$ and $@c$.`,
    step(
      r`$@a\times(@b\times@c) = (@a\cdot@c)@b - (@a\cdot@b)@c$. Each vector in the bracket is multiplied by the dot product of the other two.`,
      r`What stands in front of $@c$?`,
      r`$-(@a\cdot@b)$`,
      [[r`$@a\cdot@b$`, r`The second term has a minus.`], [r`$-(@a\cdot@c)$`, r`$@c$ takes the other two, $@a$ and $@b$.`]],
      r`The other two letters are $@a$ and $@b$. And it is the second term.`
    ),
    step(
      r`Questions give a result, like $@a\times(@b\times@c) = \frac{1}{2}@b + \frac{1}{2}@c$. $@b$ and $@c$ are not parallel, so their numbers must match.`,
      r`From $@b$: $@a\cdot@c = \frac{1}{2}$. What does $@c$ give?`,
      r`$@a\cdot@b = -\frac{1}{2}$`,
      [[r`$@a\cdot@b = \frac{1}{2}$`, r`In the rule $@c$ has a minus: $-(@a\cdot@b) = \frac{1}{2}$.`], [r`$@b\cdot@c = \frac{1}{2}$`, r`$@b\cdot@c$ does not come in this rule.`]],
      r`$-(@a\cdot@b) = \frac{1}{2}$.`
    ),
    step(
      r`For unit vectors, $@a\cdot@b$ is $\cos\theta$.`,
      r`So the angle between $@a$ and $@b$ is`,
      r`$120^\circ$`,
      [[r`$60^\circ$`, r`$\cos\theta$ is minus, so the angle is wide.`], [r`$150^\circ$`, r`$\cos 150^\circ$ is $-\frac{\sqrt{3}}{2}$.`]],
      r`$\cos\theta = -\frac{1}{2}$.`
    ),
    step(
      r`With the bracket in front, $(@a\times@b)\times@c = (@a\cdot@c)@b - (@b\cdot@c)@a$. Now it is made of $@a$ and $@b$.`,
      r`$@a\cdot@c = 3$ and $@b\cdot@c = 2$. What is $(@a\times@b)\times@c$?`,
      r`$3@b - 2@a$`,
      [[r`$3@a - 2@b$`, r`$@b$ takes $@a\cdot@c$, which is 3.`], [r`$3@b - 2@c$`, r`The bracket holds $@a$ and $@b$, so there is no $@c$.`]],
      r`$@b$ gets $@a\cdot@c$, and $@a$ gets $-(@b\cdot@c)$.`
    )
  ),

  "cetvec-vtp-orthogonal-coplanar": teaching(
    r`In the plane of $@a, @b$ and perpendicular to $@c$: it is along $@c\times(@a\times@b)$.`,
    step(
      r`"Coplanar with $@a$ and $@b$" means $@v = \lambda@a + \mu@b$. Write that first.`,
      r`"Perpendicular to $@c$" then gives which equation?`,
      r`$\lambda(@a\cdot@c) + \mu(@b\cdot@c) = 0$`,
      [[r`$\lambda + \mu = 0$`, r`Dot with $@c$ first. Each term gets its own number.`], [r`$\lambda(@a\cdot@b) + \mu = 0$`, r`The dot product is with $@c$, the one it is perpendicular to.`]],
      r`Put $@v\cdot@c = 0$ and open it.`
    ),
    step(
      r`So you need only two numbers.`,
      r`$@a\cdot@c = 1$ and $@b\cdot@c = 2$. Which $@v$ works?`,
      r`$2@a - @b$`,
      [[r`$@a - 2@b$`, r`Check: $1 - 4$ is not 0.`], [r`$2@a + @b$`, r`Check: $2 + 2$ is not 0.`]],
      r`$\lambda + 2\mu = 0$. Try $\mu = -1$.`
    ),
    step(
      r`Use it: $@a = #i + #j + #k$, $@b = 2#i + #j + #k$. So $2@a - @b = #j + #k$.`,
      r`What is the unit vector?`,
      r`$\pm\frac{1}{\sqrt{2}}(#j + #k)$`,
      [[r`$\pm\frac{1}{2}(#j + #k)$`, r`The length is $\sqrt{1 + 1}$, not 2.`], [r`$#j + #k$`, r`That is $\sqrt{2}$ long. Make it 1.`]],
      r`Its length is $\sqrt{2}$. Divide by that. Both signs are fine.`
    ),
    step(
      r`There is a one-line way: $@c\times(@a\times@b)$ is in the plane of $@a$ and $@b$, and perpendicular to $@c$. That is just what we want.`,
      r`Why is it perpendicular to $@c$?`,
      r`A cross product is perpendicular to both its vectors`,
      [[r`Because $@a\times@b$ is perpendicular to $@c$`, r`That need not be true. Look at the outer cross.`], [r`Because $@c$ is a unit vector`, r`The length of $@c$ does not matter.`]],
      r`It is $@c$ crossed with something.`
    )
  ),

  "cetvec-stp-cross-scalar-equation": teaching(
    r`$@r\times@b = @c\times@b$ means $@r = @c + t@b$. The other condition gives $t$.`,
    step(
      r`$@r\times@b = @c\times@b$. Do not cancel $@b$. Bring it to one side: $(@r - @c)\times@b = \vec{0}$.`,
      r`What does this say?`,
      r`$@r - @c$ is parallel to $@b$`,
      [[r`$@r = @c$`, r`That is one case. The cross product is also zero when they are parallel.`], [r`$@r - @c$ is perpendicular to $@b$`, r`Perpendicular is for a dot product of 0.`]],
      r`A cross product is zero when the two are in one line.`
    ),
    step(
      r`So $@r = @c + t@b$: start at $@c$, and move any way along $@b$. One number $t$ is free.`,
      r`$@c = 4#i - 3#j + 7#k$ and $@b = #i + #j + #k$. What is $@r$?`,
      r`$(4 + t)#i + (t - 3)#j + (7 + t)#k$`,
      [[r`$4t#i - 3t#j + 7t#k$`, r`$t$ multiplies $@b$, not $@c$.`], [r`$(4 + t)#i - 3#j + 7#k$`, r`$@b$ has all three, so $t$ goes to each.`]],
      r`Add $t$ to each of the three numbers.`
    ),
    step(
      r`The second condition finds $t$. Here it is $@r\cdot@a = 0$ with $@a = 2#i + #k$.`,
      r`What is $t$?`,
      r`$-5$`,
      [[r`5`, r`$15 + 3t = 0$, so $t$ is minus.`], [r`$-\frac{11}{2}$`, r`Double the whole first bracket: $2(4 + t)$.`]],
      r`$2(4 + t) + (7 + t) = 0$.`
    ),
    step(
      r`Put $t$ back. Always finish this step, as the question wants $@r$, not $t$.`,
      r`So $@r$ is`,
      r`$-#i - 8#j + 2#k$`,
      [[r`$9#i + 2#j + 12#k$`, r`That is with $t = +5$.`], [r`$-#i - 2#j + 2#k$`, r`$-5 - 3$ is $-8$.`]],
      r`$4 - 5$, $-5 - 3$, $7 - 5$.`
    )
  ),
};
