import { step, teaching } from "../core";
import { arrow, draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Vectors: Linear Combinations, Collinearity, and Coplanarity. */
export const COMBINATIONS: TeachSet = {
  "cetvec-lc-linear-combination": teaching(
    r`Stretch each vector by its number, then add column by column: $#i$ with $#i$, $#j$ with $#j$, $#k$ with $#k$.`,
    step(
      r`$2@a$ is $@a$ made twice as long. $-@a$ is $@a$ turned around. The number in front only stretches or flips.`,
      r`$@a = #i - 3#j$. What is $-2@a$?`,
      r`$-2#i + 6#j$`,
      [[r`$-2#i - 6#j$`, r`$-2 \times -3$ is $+6$.`], [r`$-2#i - 3#j$`, r`The $-2$ multiplies both numbers.`]],
      r`Multiply each number by $-2$: first 1, then $-3$.`
    ),
    step(
      r`$m@a + n@b$ is called a linear combination. Stretch each one, then put them tip to tail.`,
      r`$@a = #i + #j$ and $@b = #i - #j$. What is $2@a + @b$?`,
      r`$3#i + #j$`,
      [[r`$3#i + 3#j$`, r`The $#j$ of $@b$ is $-1$, so it is $2 - 1$.`], [r`$2#i$`, r`That is $@a + @b$. Double $@a$ first.`]],
      r`$2@a = 2#i + 2#j$. Now add $#i - #j$.`,
      draw("2a, then b", { O: [0, 0], A: [2, 2], B: [3, 1] }, [arrow("O", "A", "2a"), arrow("A", "B", "b", "good"), arrow("O", "B", "2a + b", "amber")])
    ),
    step(
      r`With three numbers in each, keep three columns. Write 0 where a direction is missing, so nothing slides into the wrong column.`,
      r`$@a = #i + #k$, $@b = 2#i - #j$. What is $2@a - @b$?`,
      r`$#j + 2#k$`,
      [[r`$4#i - #j + 2#k$`, r`You added $@b$. Here it is taken away.`], [r`$-#j + 2#k$`, r`Taking away $-#j$ gives $+#j$.`]],
      r`Columns: $2 - 2$, then $0 - (-1)$, then $2 - 0$.`
    )
  ),

  "cetvec-lc-collinear-condition": teaching(
    r`Parallel means one is a number times the other. One unknown number, and all three ratios equal.`,
    step(
      r`Two vectors on the same line, or on parallel lines, differ only by a stretch. So $@b = k@a$, with one number $k$. A minus $k$ means the opposite way.`,
      r`$@a = #i - 2#j$ and $@b = -3#i + 6#j$. What is $k$?`,
      r`$-3$`,
      [[r`3`, r`$3 \times 1$ is 3, but the $#i$ number of $@b$ is $-3$.`], [r`They are not parallel`, r`Both numbers are multiplied by the same thing. Look again.`]],
      r`What times 1 gives $-3$? Does the same number turn $-2$ into 6?`
    ),
    step(
      r`So the numbers are in proportion: $\dfrac{a_1}{b_1} = \dfrac{a_2}{b_2} = \dfrac{a_3}{b_3}$. Use one full ratio to find an unknown.`,
      r`$2#i + 3#j - #k$ is parallel to $4#i + p#j - 2#k$. What is $p$?`,
      r`6`,
      [[r`5`, r`You added 2. Parallel means multiply by the same number.`], [r`1.5`, r`The second one is twice the first, not half.`]],
      r`2 became 4, and $-1$ became $-2$. So 3 becomes what?`
    ),
    step(
      r`For points it is the same test on the arrows between them. A, B, C are on one line when $@{AB} = k@{AC}$. Both arrows start at A.`,
      r`$@{AB} = #i + 2#j$. Which $@{AC}$ puts A, B and C on one line?`,
      r`$3#i + 6#j$`,
      [[r`$2#i + #j$`, r`1 became 2, but 2 became 1. That is not one number.`], [r`$3#i + 4#j$`, r`You added 2 to each. It has to be a multiple.`]],
      r`Look for the one where both numbers grew the same number of times.`,
      draw("A, B, C on one line", { A: [0, 0], B: [1, 2], C: [3, 6] }, [arrow("A", "C", undefined, "amber"), arrow("A", "B")], { A: "A", B: "B", C: "C" })
    )
  ),

  "cetvec-lc-coplanar-condition": teaching(
    r`In the plane of two vectors means $m@b + n@c$. For a yes or no, put the determinant to 0.`,
    step(
      r`Lay two pencils $@b$ and $@c$ on a table, not in one line. By stretching and adding them you can reach every point of the table, and nothing above it.`,
      r`So any vector in the plane of $@b$ and $@c$ can be written as`,
      r`$m@b + n@c$`,
      [[r`$m@b$ only`, r`That gives only the line along $@b$. The table needs both.`], [r`$m(@b \times @c)$`, r`That one stands straight up from the table.`]],
      r`Go some way along $@b$, then some way along $@c$.`,
      draw("Reaching any point with b and c", { O: [0, 0], B: [4, 0], C: [1, 2], M: [6, 0], R: [7, 2] }, [side("B", "M"), side("M", "R"), side("C", "R"), arrow("O", "B", "b"), arrow("O", "C", "c"), arrow("O", "R", "m b + n c", "amber")])
    ),
    step(
      r`To find $m$ and $n$, match the numbers of $#i$ and of $#j$.`,
      r`$3#i + #j = m(#i + #j) + n(#i - #j)$. What are $m$ and $n$?`,
      r`$m = 2, n = 1$`,
      [[r`$m = 1, n = 2$`, r`Then $#j$ gets $1 - 2 = -1$. It should be $+1$.`], [r`$m = 3, n = 1$`, r`Then $#i$ gets 4. It should be 3.`]],
      r`$m + n = 3$ and $m - n = 1$. Add the two.`
    ),
    step(
      r`Three vectors in one plane make a flat box, with no volume. So the determinant of their numbers is 0. This is the quick test.`,
      r`The determinant of three vectors comes to 5. Are they in one plane?`,
      r`No`,
      [[r`Yes`, r`In one plane the box is flat, so it must be 0.`], [r`Only if two are parallel`, r`A volume of 5 is a real box. Nothing is flat or parallel there.`]],
      r`5 is the volume of the box they make. A flat box has volume 0.`
    )
  ),

  "cetvec-lc-forming-combinations": teaching(
    r`Combine first. Then the length. Then divide, and multiply by the length you want.`,
    step(
      r`"A unit vector along $3@a + @b$" has two jobs. First make one single vector out of it. Only then think about its length.`,
      r`$@a = #i$, $@b = #i + 3#j$. What is $3@a + @b$?`,
      r`$4#i + 3#j$`,
      [[r`$4#i + 9#j$`, r`Only $@a$ is multiplied by 3, not $@b$.`], [r`$2#i + 3#j$`, r`That is $@a + @b$. Take $@a$ three times.`]],
      r`$3@a = 3#i$. Now add $#i + 3#j$.`
    ),
    step(
      r`Now its length. Find it from the one vector you made, never from the lengths of $@a$ and $@b$.`,
      r`So the unit vector along $4#i + 3#j$ is`,
      r`$\frac{1}{5}(4#i + 3#j)$`,
      [[r`$\frac{1}{7}(4#i + 3#j)$`, r`$4 + 3$ is not the length. Square, add, root.`], [r`$\frac{1}{\sqrt{7}}(4#i + 3#j)$`, r`You forgot to square. It is $\sqrt{16 + 9}$.`]],
      r`$\sqrt{16 + 9} = 5$. Divide by that.`
    ),
    step(
      r`Parallel to it with length 10? Multiply the unit vector by 10. It can also point the other way, so there are two: plus and minus.`,
      r`Which has length 10 and is parallel to $4#i + 3#j$?`,
      r`$-8#i - 6#j$`,
      [[r`$40#i + 30#j$`, r`This is 50 long. Divide by 5 first.`], [r`$8#i - 6#j$`, r`One sign changed, so the direction changed. Change both or none.`]],
      r`$10 \times \frac{1}{5} = 2$. So it is 2 times, or $-2$ times, $4#i + 3#j$.`
    )
  ),

  "cetvec-lc-three-point-collinearity": teaching(
    r`Two arrows that share a point, one a number times the other. The number tells who is in the middle.`,
    step(
      r`Are P, Q, R on one line? Walk from P to Q, then from Q to R. If you never turn, they are. So compare $@{PQ}$ and $@{QR}$.`,
      r`P, Q, R are $#i + #j$, $3#i + 3#j$, $6#i + 6#j$. What are $@{PQ}$ and $@{QR}$?`,
      r`$2#i + 2#j$ and $3#i + 3#j$`,
      [[r`$4#i + 4#j$ and $9#i + 9#j$`, r`You added. An arrow is the end take away the start.`], [r`$2#i + 2#j$ and $5#i + 5#j$`, r`The second is from P to R. It must start at Q.`]],
      r`$@q - @p$, then $@r - @q$.`
    ),
    step(
      r`Here $@{QR} = \frac{3}{2}@{PQ}$: same direction, no turn. And they share Q, so it is one line. Parallel arrows that share no point could be on two lines.`,
      r`$@{PQ} = 2#i - #j$ and $@{QR} = 4#i - 3#j$. Are P, Q, R on one line?`,
      r`No`,
      [[r`Yes`, r`2 became 4, which is twice. But $-1$ became $-3$, three times.`], [r`Only if P is the origin`, r`Where the points sit does not matter. Only the two arrows do.`]],
      r`Twice $2#i - #j$ is $4#i - 2#j$. Is that what we have?`
    ),
    step(
      r`If the number is plus, you kept going, so Q is in the middle. If it is minus, you turned back at Q.`,
      r`$@{QR} = -\frac{1}{2}@{PQ}$. Who is in the middle?`,
      r`R`,
      [[r`Q`, r`At Q you turned back, so Q is an end.`], [r`P`, r`You came back only half the way, so you did not reach P.`]],
      r`Go from P to Q. Turn back and walk half of it. You stop between them.`,
      draw("Out to Q, then half the way back", { P: [0, 0], R: [3, 0], Q: [6, 0] }, [side("P", "Q", undefined, false)], { P: "P", Q: "Q", R: "R" })
    )
  ),

  "cetvec-lc-express-as-combination": teaching(
    r`Match the columns, solve two equations, check with the third.`,
    step(
      r`To write $@a = m@b + n@c$, match each direction. The $#i$ numbers give one equation, $#j$ gives another, $#k$ a third.`,
      r`$5#i + #j = m(#i + #j) + n(#i - #j)$. What does $#j$ give?`,
      r`$m - n = 1$`,
      [[r`$m + n = 1$`, r`The $#j$ in the second bracket has a minus.`], [r`$m + n = 5$`, r`That is the $#i$ equation.`]],
      r`Look only at $#j$: 1 on the left, $m \times 1$ and $n \times (-1)$ on the right.`
    ),
    step(
      r`Two equations, two unknowns. Add or subtract them.`,
      r`$m + n = 5$ and $m - n = 1$. What are $m$ and $n$?`,
      r`3 and 2`,
      [[r`2 and 3`, r`Then $m - n$ is $-1$, not 1.`], [r`6 and 1`, r`Adding gives $2m = 6$. Halve it.`]],
      r`Add them: $2m = 6$. Then find $n$ from the first.`
    ),
    step(
      r`In space there is a third equation. Put $m$ and $n$ in it. If it fails, no such $m$ and $n$ exist: the vector is not in that plane.`,
      r`You got $m = 3$, $n = 2$. The $#k$ equation is $2m - n = 5$. What do you conclude?`,
      r`No such $m, n$ exist`,
      [[r`$m = 3, n = 2$ is fine`, r`$2 \times 3 - 2 = 4$, not 5. The third equation fails.`], [r`Solve again with $#k$ and $#i$`, r`Any pair you solve would break the one left out.`]],
      r`Put them in: $6 - 2$. Is that 5?`
    )
  ),

  "cetvec-lc-linear-dependence": teaching(
    r`Dependent, coplanar, determinant 0: three names for one fact.`,
    step(
      r`Three vectors are dependent when one of them is not needed: it can be made from the other two. Then the three lie in one plane.`,
      r`$@c = 2@a - @b$. Are $@a, @b, @c$ dependent?`,
      r`Yes`,
      [[r`No`, r`$@c$ is made from the other two. That is what dependent means.`], [r`Only if $@a$ is parallel to $@b$`, r`They need not be parallel. Being in one plane is enough.`]],
      r`Can one of them be made from the others? It is written right there.`
    ),
    step(
      r`In numbers, the test is the determinant. Dependent means it is 0.`,
      r`The vectors are $#i + #j$, $#j + #k$ and $#i + 2#j + #k$. Dependent?`,
      r`Yes, the third is the sum of the first two`,
      [[r`No, all three are different`, r`Different is not enough. Add the first two and look.`], [r`No, none is a multiple of another`, r`That rules out parallel pairs only. Try adding two of them.`]],
      r`Add the first two: $#i + 2#j + #k$.`
    ),
    step(
      r`With an unknown inside, put the determinant to 0 and solve.`,
      r`$#i + #j + #k$, $2#i + 3#j + 4#k$, $#i + #j + \lambda#k$ are dependent. What is $\lambda$?`,
      r`1`,
      [[r`0`, r`The determinant comes to $\lambda - 1$. Put that to 0.`], [r`$-1$`, r`The determinant comes to $\lambda - 1$, so $\lambda$ is plus.`]],
      r`Take row 1 from row 3: it becomes $0, 0, \lambda - 1$. That row must be all zeros.`
    ),
    step(
      r`Dependence gives one equation, so it finds one unknown. If a length is given too, that finds the second.`,
      r`Dependence gave $\beta = 1$. Also $|#i + \alpha#j + \beta#k| = \sqrt{3}$. What is $\alpha$?`,
      r`$\pm 1$`,
      [[r`1 only`, r`$\alpha^2 = 1$ has two answers.`], [r`$\pm\sqrt{2}$`, r`$1 + \alpha^2 + 1 = 3$. Count both ones.`]],
      r`Square it: $1 + \alpha^2 + 1 = 3$.`
    )
  ),

  "cetvec-lc-collinear-pair-system": teaching(
    r`Each "collinear with" gives one equation with one number. Put one into the other and match.`,
    step(
      r`"$@a + 2@b$ is collinear with $@c$" means $@a + 2@b = t@c$. We do not know $t$ yet.`,
      r`How do you write "$@b + 3@c$ is collinear with $@a$"?`,
      r`$@b + 3@c = s@a$`,
      [[r`$@b + 3@c = t@c$`, r`It is along $@a$ this time. And it has its own number, not the same $t$.`], [r`$(@b + 3@c)\cdot@a = 0$`, r`That says they are at right angles.`]],
      r`Collinear with $@a$ means: some number times $@a$.`
    ),
    step(
      r`Use both. From the second, $@b = s@a - 3@c$. Put that in the first: $@a + 2(s@a - 3@c) = t@c$.`,
      r`Collect the terms on the left. What is it?`,
      r`$(1 + 2s)@a - 6@c$`,
      [[r`$(1 + 2s)@a - 3@c$`, r`The 2 multiplies $-3@c$ as well.`], [r`$3s@a - 6@c$`, r`$@a + 2s@a$ is $(1 + 2s)@a$.`]],
      r`Open the bracket: $@a + 2s@a - 6@c$.`
    ),
    step(
      r`So $(1 + 2s)@a - 6@c = t@c$. $@a$ and $@c$ are not parallel, so neither can be made from the other. The $@a$ part must be 0, and the $@c$ parts must match.`,
      r`What is $t$?`,
      r`$-6$`,
      [[r`6`, r`The $@c$ on the left is $-6@c$.`], [r`$-\frac{1}{2}$`, r`That is $s$, from $1 + 2s = 0$.`]],
      r`Look only at $@c$: $-6$ on the left, $t$ on the right.`
    ),
    step(
      r`So $@a + 2@b = -6@c$. Now read what the question wants. A small change in it changes the answer.`,
      r`What is $@a + 2@b + 6@c$?`,
      r`$\vec{0}$`,
      [[r`$-6@c$`, r`That is $@a + 2@b$ alone. Here $6@c$ is added too.`], [r`$12@c$`, r`$-6@c + 6@c$, not $6@c + 6@c$.`]],
      r`Put $-6@c$ in the place of $@a + 2@b$.`
    )
  ),

  "cetvec-lc-vector-in-plane": teaching(
    r`Write $m@b + n@c$ first. Then use the second condition to find $m$ and $n$.`,
    step(
      r`"In the plane of $@b$ and $@c$" is half the question already done. Write the unknown as $@v = m@b + n@c$.`,
      r`$@b = #i + #j$, $@c = #j + #k$. What is $@v$?`,
      r`$m#i + (m + n)#j + n#k$`,
      [[r`$m#i + n#j + n#k$`, r`Both $@b$ and $@c$ have $#j$, so it gets both.`], [r`$(m + n)(#i + #j + #k)$`, r`$#i$ comes only from $@b$, and $#k$ only from $@c$.`]],
      r`Collect $#i$, then $#j$, then $#k$ from $m(#i + #j) + n(#j + #k)$.`
    ),
    step(
      r`The second condition joins $m$ and $n$. If $@v$ is perpendicular to $@c$, put $@v\cdot@c = 0$.`,
      r`For this $@v$ and $@c = #j + #k$, what does it give?`,
      r`$m + 2n = 0$`,
      [[r`$m + n = 0$`, r`You forgot $n$ from $#k$. Add $(m + n)$ and $n$.`], [r`$2m + n = 0$`, r`$m$ is in $#j$ only. $n$ is in $#j$ and $#k$.`]],
      r`$(m + n) \times 1 + n \times 1 = 0$.`
    ),
    step(
      r`One equation gives only the ratio, and that is enough for a direction. Take an easy pair.`,
      r`$m = -2n$. With $n = -1$, what is $@v$?`,
      r`$2#i + #j - #k$`,
      [[r`$2#i + 3#j - #k$`, r`$m + n$ is $2 - 1$.`], [r`$-2#i - #j - #k$`, r`$m = -2 \times (-1) = 2$.`]],
      r`$m = 2$ and $n = -1$. Put them in $m#i + (m + n)#j + n#k$.`
    ),
    step(
      r`If it says "bisects the angle between $@b$ and $@c$", the vector is along $#b + #c$. Make them unit vectors first.`,
      r`When is $@b + @c$ itself along the bisector?`,
      r`When $|@b| = |@c|$`,
      [[r`Always`, r`The sum leans towards the longer one.`], [r`When $@b \perp @c$`, r`A right angle does not help. $3#i + 5#j$ still leans to y.`]],
      r`Which one wins if $@b$ is much longer? When is it a tie?`
    )
  ),

  "cetvec-lc-components-non-coplanar-basis": teaching(
    r`Open the brackets, collect $@p, @q, @r$, match the three numbers. Then answer what is asked.`,
    step(
      r`$@p, @q, @r$ not in one plane work like $#i, #j, #k$: a vector has only one way to be written in them. So the numbers on both sides must match.`,
      r`$x@p + (x + y)@q = 4@p + 7@q$. What are $x$ and $y$?`,
      r`4 and 3`,
      [[r`4 and 7`, r`7 is $x + y$, not $y$.`], [r`7 and 4`, r`$x$ stands with $@p$, and $@p$ has 4.`]],
      r`From $@p$: $x = 4$. From $@q$: $x + y = 7$.`
    ),
    step(
      r`If the new pieces are brackets, like $x(-@p + @q + @r)$, open them and collect $@p$ from every bracket.`,
      r`What is the number of $@p$ in $x(-@p + @q + @r) + y(@p - @q + @r) + z(-@p - @q + @r)$?`,
      r`$-x + y - z$`,
      [[r`$x + y + z$`, r`That is for $@r$, which is plus in all three.`], [r`$x - y - z$`, r`That is for $@q$.`]],
      r`Go through the brackets and take only the sign of $@p$: minus, plus, minus.`
    ),
    step(
      r`For $@s = 4@p + 3@q + 5@r$ this gives: $-x + y - z = 4$, $x - y - z = 3$, $x + y + z = 5$. Add two of them and most letters go.`,
      r`Add the first and the third. What do you get?`,
      r`$y = \frac{9}{2}$`,
      [[r`$y = 9$`, r`The left side is $2y$, not $y$.`], [r`$x = \frac{9}{2}$`, r`$-x$ and $+x$ cancel. $y$ is the one left.`]],
      r`$-x$ and $x$ cancel, and $-z$ and $z$ cancel. $2y = 9$.`
    ),
    step(
      r`In the same way $x = 4$ and $z = -\frac{7}{2}$. The question often wants a mix of them, not each one.`,
      r`What is $2x + y + z$?`,
      r`9`,
      [[r`16`, r`$z$ is minus. It takes away $\frac{7}{2}$.`], [r`5`, r`That is $x + y + z$. Here $x$ comes twice.`]],
      r`$8 + \frac{9}{2} - \frac{7}{2}$.`
    )
  ),
};
