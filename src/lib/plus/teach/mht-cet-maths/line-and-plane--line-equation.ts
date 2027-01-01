import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Line and Plane: Line, Equation, Direction Cosines and Vector Form. */
export const TEACH: TeachSet = {
  "cetlp-line-dr-dc-identity": teaching(
    r`Divide direction ratios by their length to get $(l, m, n)$, with $l^2 + m^2 + n^2 = 1$.`,
    step(
      r`Any arrow along a line shows its direction. Its three numbers are direction ratios. Its length is $\sqrt{a^2 + b^2 + c^2}$ for ratios $(a, b, c)$. Shrink the arrow to length 1: divide each number by the length. Now they are direction cosines.`,
      r`What are the direction cosines for ratios $(2, -1, 2)$?`,
      r`$(\frac{2}{3}, -\frac{1}{3}, \frac{2}{3})$`,
      [[r`$(2, -1, 2)$`, r`This arrow is longer than 1.`], [r`$(\frac{2}{5}, -\frac{1}{5}, \frac{2}{5})$`, r`Divide by the length, not by the sum of the sizes.`]],
      r`The length is $\sqrt{4 + 1 + 4}$. Divide each number by it.`
    ),
    step(
      r`The three are $l = \cos\alpha$, $m = \cos\beta$, $n = \cos\gamma$, the angles with the axes. As the arrow has length 1, $l^2 + m^2 + n^2 = 1$.`,
      r`$\alpha = 60^\circ$ and $\gamma = 45^\circ$. What is $\cos^2\beta$?`,
      r`$\frac{1}{4}$`,
      [[r`$\frac{3}{4}$`, r`You took away only the first square. Take both.`], [r`$\frac{1}{2}$`, r`Both squares, for $\alpha$ and $\gamma$, must be taken away.`]],
      r`$\cos^2 60^\circ = \frac{1}{4}$ and $\cos^2 45^\circ = \frac{1}{2}$.`
    ),
    step(
      r`A square root has two signs. A plus cosine gives an acute angle (below $90^\circ$), a minus cosine an obtuse one, since $\cos(180^\circ - \theta) = -\cos\theta$. So $\cos 135^\circ = -\cos 45^\circ$. Read which angle the question wants.`,
      r`$\cos^2\beta = \frac{1}{4}$ and $\beta$ is obtuse. What is $\beta$?`,
      r`$120^\circ$`,
      [[r`$60^\circ$`, r`That is the acute one.`], [r`$150^\circ$`, r`$\cos 150^\circ$ is $-\frac{\sqrt{3}}{2}$.`]],
      r`Take $\cos\beta = -\frac{1}{2}$.`
    ),
    step(
      r`Since $\sin^2\alpha = 1 - \cos^2\alpha$, the three sine squares add to $3 - 1 = 2$. A double angle turns into a square too: $\cos 2\alpha = 2\cos^2\alpha - 1$.`,
      r`What is $\cos 2\alpha + \cos 2\beta + \cos 2\gamma$?`,
      r`$-1$`,
      [[r`$1$`, r`The order is twice the squares, then take away 3, not the other way.`], [r`$2$`, r`Each of the three has its own $-1$. Take those away too.`]],
      r`Write $2\cos^2 - 1$ three times and add. The three cosine squares make 1.`
    )
  ),

  "cetlp-line-symmetric-vector-form": teaching(
    r`$\vec{r} = @a + \lambda@b$: point on top, direction underneath in the fraction form.`,
    step(
      r`A line is a starting point and a direction. $\vec{r} = @a + \lambda@b$ means: start at $@a$, then walk $\lambda$ times $@b$, where $\lambda$ is any number. In $2#i + #j - #k$, the numbers in front of $#i, #j, #k$ are the $x, y, z$ parts: $(2, 1, -1)$.`,
      r`$@a = #i + 2#k$, $@b = 2#i + #j - #k$. What is the point at $\lambda = 2$?`,
      r`$(5, 2, 0)$`,
      [[r`$(4, 2, -2)$`, r`That is only the walk. Add the start too.`], [r`$(3, 1, 1)$`, r`That is $\lambda = 1$.`]],
      r`Add twice $(2, 1, -1)$ to $(1, 0, 2)$.`
    ),
    step(
      r`The other form is $\dfrac{x - x_1}{a} = \dfrac{y - y_1}{b} = \dfrac{z - z_1}{c}$. The top numbers give the point $(x_1, y_1, z_1)$, the bottom ones the direction.`,
      r`Which point is on $\dfrac{x-3}{2} = \dfrac{y+1}{-4} = \dfrac{z-5}{1}$?`,
      r`$(3, -1, 5)$`,
      [[r`$(-3, 1, -5)$`, r`Each top is $x$ minus the point, so the sign turns.`], [r`$(2, -4, 1)$`, r`Those are the direction numbers.`]],
      r`Find where all three tops are 0.`
    ),
    step(
      r`If one coordinate is fixed, like $z = 7$, the line never moves that way. So the direction has 0 in that place.`,
      r`What is the direction of $\dfrac{x-1}{3} = \dfrac{z+2}{4}$, $y = 2$?`,
      r`$(3, 0, 4)$`,
      [[r`$(3, 2, 4)$`, r`The 2 is where the line is, not how it moves.`], [r`$(1, 2, -2)$`, r`Those numbers give a point.`]],
      r`How much does $y$ change as you walk along the line?`
    ),
    step(
      r`Is a point on the line? Put it equal to $@a + \lambda@b$. One value of $\lambda$ must fit all three parts.`,
      r`For $\vec{r} = (6#i - 4#j + 5#k) + \lambda(2#i + 7#j + 3#k)$, which $\lambda$ gives $4#i - 11#j + 2#k$?`,
      r`$-1$`,
      [[r`1`, r`That gives $x = 8$, not 4.`], [r`$-2$`, r`That gives $x = 2$, not 4.`]],
      r`Solve $6 + 2\lambda = 4$, then check the other two.`
    )
  ),

  "cetlp-line-through-two-points": teaching(
    r`Direction is end minus start. Through another point, keep the direction only.`,
    step(
      r`To go from $A$ to $B$, take end minus start: $B - A$. That is the direction of the line through them. Any multiple of it, even with all signs turned, is the same direction.`,
      r`$A(3, 2, 1)$, $B(1, 3, 1)$. What is the direction $B - A$?`,
      r`$(-2, 1, 0)$`,
      [[r`$(4, 5, 2)$`, r`You added the points. Subtract them.`], [r`$(2, 1, 0)$`, r`In the first place it is $1 - 3$, which is minus.`]],
      r`Subtract place by place, $B$ first.`
    ),
    step(
      r`With the direction, take either point as the start: $\vec{r} = @a + \lambda(@b - @a)$.`,
      r`$A(1, 0, 2)$, $B(3, 4, 2)$. Which line passes through them?`,
      r`$(#i + 2#k) + \lambda(2#i + 4#j)$`,
      [[r`$(#i + 2#k) + \lambda(3#i + 4#j + 2#k)$`, r`You used $B$ as the direction.`], [r`$(#i + 2#k) + \lambda(4#i + 4#j + 4#k)$`, r`You added $A$ and $B$.`]],
      r`Find $B - A$ first.`
    ),
    step(
      r`For a line parallel to $PQ$ but through another point, borrow only $Q - P$. The given point is the start.`,
      r`Through $(1,1,1)$, parallel to $PQ$, with $P(2,0,0)$ and $Q(5,1,0)$. Which line?`,
      r`$(#i + #j + #k) + \lambda(3#i + #j)$`,
      [[r`$(2#i) + \lambda(3#i + #j)$`, r`That line starts at $P$, not at the given point.`], [r`$(#i + #j + #k) + \lambda(7#i + #j)$`, r`You added $P$ and $Q$.`]],
      r`Direction is $Q - P$. Start at the given point.`
    ),
    step(
      r`Parallel lines have directions in proportion: each part of one is the same number times the matching part of the other.`,
      r`$(a-3, 3, -5)$ is parallel to $(5, 1, -c)$. What is $a$?`,
      r`18`,
      [[r`8`, r`The second parts show the multiplier is 3, not 1.`], [r`$-12$`, r`The multiplier is plus 3, not minus 3. Both second parts are plus.`]],
      r`The second parts give the multiplier $3 \div 1$.`
    )
  ),

  "cetlp-line-cartesian-normalize": teaching(
    r`Take the number out from each $x$, $y$, $z$ first. Direction is then the numbers underneath.`,
    step(
      r`In $2x - 2 = 3y + 1$, the letters carry numbers, so the point cannot be read yet. Take each number out: $2x - 2 = 2(x - 1)$, so the point has $x = 1$, where this is 0.`,
      r`Which point is on $3x - 6 = 2y + 4 = z - 1$?`,
      r`$(2, -2, 1)$`,
      [[r`$(6, -4, 1)$`, r`Divide by the number in front first.`], [r`$(-2, 2, -1)$`, r`Each part is 0 at the point, so the signs turn.`]],
      r`Make each part equal to 0.`
    ),
    step(
      r`After that, $px = qy$ means $\dfrac{x}{1/p} = \dfrac{y}{1/q}$. So the direction is the turned-over numbers. For $2x = 3y = 6z$ that is $(\frac{1}{2}, \frac{1}{3}, \frac{1}{6})$, and times 6 it is $(3, 2, 1)$.`,
      r`What is the direction of $3x = 4y = 6z$?`,
      r`$(4, 3, 2)$`,
      [[r`$(3, 4, 6)$`, r`The numbers must be turned over.`], [r`$(2, 3, 4)$`, r`Check the order: the smallest number in front gives the biggest part.`]],
      r`Write $\frac{1}{3}, \frac{1}{4}, \frac{1}{6}$ and multiply by 12.`
    ),
    step(
      r`With constants too, the direction is the same: turned-over numbers in front. Multiply by a common number to clear the fractions.`,
      r`What is the direction of $2x - 1 = 3y + 2 = z$?`,
      r`$(3, 2, 6)$`,
      [[r`$(2, 3, 1)$`, r`These are the numbers in front, not turned over.`], [r`$(3, 2, 1)$`, r`The third part is 1, so multiply it by 6 as well.`]],
      r`The ratios are $\frac{1}{2}, \frac{1}{3}, 1$. Multiply by 6.`
    ),
    step(
      r`In $1 - 2z$ take out $-2$ to get $-2(z - \frac{1}{2})$. Then divide top and bottom by that $-2$: $\dfrac{1 - 2z}{4} = \dfrac{z - 1/2}{-2}$. A fixed part, like $5y = 4$, gives 0 in the direction.`,
      r`What is the direction of $\dfrac{2x+5}{3} = \dfrac{2-3z}{-1}$, $3y = -2$?`,
      r`$(9, 0, 2)$`,
      [[r`$(3, 0, -1)$`, r`First make the numbers in front of $x$ and $z$ equal to 1.`], [r`$(9, -2, 2)$`, r`$y$ is fixed, so it does not move.`]],
      r`The parts are $\dfrac{x + 5/2}{3/2}$ and $\dfrac{z - 2/3}{1/3}$.`
    )
  ),

  "cetlp-line-direction-cross-product": teaching(
    r`Perpendicular to two things: cross them. The middle part gets a minus.`,
    step(
      r`A direction perpendicular (at $90^\circ$) to two arrows is found by a rule called their cross product. A plane's normal is the arrow standing straight out of it: for $ax + by + cz = d$ it is $(a, b, c)$. A line where two planes meet, or a line parallel to both planes, is perpendicular to both normals.`,
      r`To find where $x + 3y - z = 5$ and $2x - y + 4z = 7$ meet, which two do you cross?`,
      r`$(1, 3, -1)$ and $(2, -1, 4)$`,
      [[r`$(1, 3, 5)$ and $(2, -1, 7)$`, r`The number on the right side is not part of a normal.`], [r`$(1, 3, 1)$ and $(2, 1, 4)$`, r`A minus sign stays with its number.`]],
      r`Read the numbers in front of $x$, $y$ and $z$ in each plane.`
    ),
    step(
      r`$@u \times @v = (u_2v_3 - u_3v_2,\; -(u_1v_3 - u_3v_1),\; u_1v_2 - u_2v_1)$. Here $u_1, u_2, u_3$ are the three parts of $@u$. The middle part carries a minus.`,
      r`What is $(1, 2, -1) \times (2, -1, 1)$?`,
      r`$(1, -3, -5)$`,
      [[r`$(1, 3, -5)$`, r`The middle part needs the minus in front.`], [r`$(2, -2, -1)$`, r`That multiplies matching places. Cross mixes the places.`]],
      r`First part: $2 \times 1 - (-1)(-1)$.`
    ),
    step(
      r`Only the ratios matter, so any multiple is the same direction. Scale your answer before saying it is not in the options.`,
      r`Which is the same direction as $(2, -7, 4)$?`,
      r`$(-4, 14, -8)$`,
      [[r`$(-2, -7, 4)$`, r`Only one part changed sign.`], [r`$(4, -14, 4)$`, r`The last part was not doubled.`]],
      r`Every part must be multiplied by one same number.`
    ),
    step(
      r`A line perpendicular to two vectors goes along their cross product too. Then write it as $\dfrac{x - x_1}{a} = \dfrac{y - y_1}{b} = \dfrac{z - z_1}{c}$.`,
      r`Which direction is perpendicular to $#i + #j + #k$ and $2#i - #j + #k$?`,
      r`$(2, 1, -3)$`,
      [[r`$(2, -1, -3)$`, r`The middle part has a minus in front: $-(1 - 2)$.`], [r`$(3, 0, 2)$`, r`You added the two vectors.`]],
      r`First part: $1 \times 1 - 1 \times (-1)$. Then go on to the other two.`
    )
  ),

  "cetlp-line-unit-vector": teaching(
    r`Cross the two directions, then divide by the length. $-\hat{n}$ works too.`,
    step(
      r`A unit vector has length 1. So after crossing, divide by the length $\sqrt{d_x^2 + d_y^2 + d_z^2}$.`,
      r`What is the length of $(1, -3, 1)$?`,
      r`$\sqrt{11}$`,
      [[r`11`, r`Take the root.`], [r`$\sqrt{5}$`, r`Square each part: $(-3)^2$ is 9.`]],
      r`Add the three squares, then take the root.`
    ),
    step(
      r`If the cross product has a common factor, take it out first. The unit vector does not change, and the numbers get small.`,
      r`A cross product is $(7, -21, 7)$. What is the unit vector?`,
      r`$\dfrac{(1, -3, 1)}{\sqrt{11}}$`,
      [[r`$\dfrac{(7, -21, 7)}{\sqrt{11}}$`, r`The 7 was left on top but not underneath.`], [r`$\dfrac{(1, -3, 1)}{11}$`, r`Divide by the length, which has a root.`]],
      r`Take out 7, then use the length of what is left.`
    ),
    step(
      r`For the lines themselves, read each direction from the bottom numbers. No bottom means 1. $-z$ means a bottom of $-1$.`,
      r`Unit vector perpendicular to $\frac{x}{2} = \frac{y}{2} = -z$ and $x - 1 = \frac{y-1}{2} = \frac{z-3}{2}$?`,
      r`$\dfrac{(6, -5, 2)}{\sqrt{65}}$`,
      [[r`$\dfrac{(6, 5, 2)}{\sqrt{65}}$`, r`The middle part needs a minus in front.`], [r`$\dfrac{(6, -5, 2)}{65}$`, r`Divide by $\sqrt{65}$.`]],
      r`The first direction is $(2, 2, -1)$. Read the second, then cross them.`
    ),
    step(
      r`If an arrow is perpendicular to both lines, the arrow pointing the exact opposite way is too. So there are two unit vectors.`,
      r`$\dfrac{(6, -5, 2)}{\sqrt{65}}$ is one. What is the other?`,
      r`$\dfrac{(-6, 5, -2)}{\sqrt{65}}$`,
      [[r`$\dfrac{(-6, -5, -2)}{\sqrt{65}}$`, r`The middle sign must also turn.`], [r`$\dfrac{(6, 5, -2)}{\sqrt{65}}$`, r`The first sign must turn too.`]],
      r`Multiply every part by $-1$.`
    )
  ),

  "cetlp-line-axis-angle": teaching(
    r`$\cos$ with an axis is that part over the length. Equal angles mean equal sizes.`,
    step(
      r`The cosine of the angle with the x axis is the first direction cosine: $\cos\alpha = \dfrac{a}{\sqrt{a^2+b^2+c^2}}$. For y use $b$, for z use $c$.`,
      r`A line has direction $(2, -1, 2)$. What is $\cos\alpha$?`,
      r`$\frac{2}{3}$`,
      [[r`2`, r`Divide by the length. A cosine cannot be above 1.`], [r`$\frac{2}{\sqrt{5}}$`, r`The length needs all three squares.`]],
      r`The length is $\sqrt{4 + 1 + 4}$.`
    ),
    step(
      r`"Equally inclined" means the same angle with all three axes. So the three parts have the same size, as in $(1, 1, 1)$. $\cos^{-1} x$ means the angle whose cosine is $x$.`,
      r`A line is equally inclined to the axes. What is the acute angle with each?`,
      r`$\cos^{-1}\frac{1}{\sqrt{3}}$`,
      [[r`$60^\circ$`, r`The three cosine squares must add to 1. Three of $\frac{1}{4}$ add to less.`], [r`$45^\circ$`, r`The three cosine squares must add to 1. Three of $\frac{1}{2}$ add to more.`]],
      r`Find $\cos\alpha$ for the direction $(1, 1, 1)$.`
    ),
    step(
      r`If $a, b, c$ are unknown, put a point of the line into the fractions to get $a : b : c$. Turning all three signs keeps the same line, so pick the signs that give the angle asked for. (For two planes meeting, get $(a, b, c)$ by crossing the normals.)`,
      r`$\dfrac{x+4}{a} = \dfrac{y-2}{b} = \dfrac{z+1}{c}$ passes through $(-3, 1, -2)$. What is $\cos\gamma$ for the acute angle with z?`,
      r`$\frac{1}{\sqrt{3}}$`,
      [[r`$-\frac{1}{\sqrt{3}}$`, r`An acute angle needs a plus cosine, so turn all three signs.`], [r`$\frac{1}{3}$`, r`Divide by the length, which is a square root.`]],
      r`The point gives $\dfrac{1}{a} = \dfrac{-1}{b} = \dfrac{-1}{c}$.`
    ),
    step(
      r`If the angle with x and with z is $\alpha$, and with y is $\beta$, then $2\cos^2\alpha + \cos^2\beta = 1$.`,
      r`Also $\sin^2\beta = 2\sin^2\alpha$. What is $\cos^2\alpha$?`,
      r`$\frac{1}{2}$`,
      [[r`$\frac{1}{3}$`, r`That is when all three angles are equal.`], [r`$\frac{3}{5}$`, r`Put it back: it does not make $\sin^2\beta$ twice $\sin^2\alpha$.`]],
      r`$\sin^2\beta = 1 - \cos^2\beta$, and that is $2\cos^2\alpha$.`
    )
  ),

  "cetlp-line-dc-constraint-system": teaching(
    r`Remove one letter with the straight equation, factor, then divide by the length.`,
    step(
      r`You get two facts about $l, m, n$: a straight one and one with squares. Use the straight one to write one letter through the other two.`,
      r`From $l - 5m + 3n = 0$, what is $l$?`,
      r`$5m - 3n$`,
      [[r`$3n - 5m$`, r`Move both terms across, and both signs turn.`], [r`$5m + 3n$`, r`$3n$ also changes sign when moved.`]],
      r`Keep $l$ alone on the left.`
    ),
    step(
      r`Put it into the other fact. For $l + m + n = 0$ and $2lm + 2ln - mn = 0$, put $l = -(m + n)$ in the second, open the brackets and factorise: $(2m + n)(m + 2n) = 0$. One bracket must be 0, so there are two cases.`,
      r`Take $n = -2m$ and $l = -(m + n)$. What is $l : m : n$?`,
      r`$1 : 1 : -2$`,
      [[r`$3 : 1 : -2$`, r`Add $m$ and $n$ with their signs, then change the sign.`], [r`$-1 : 1 : -2$`, r`$l$ is minus of $m + n$, and $m + n$ is minus.`]],
      r`First find $m + n$ with $n = -2m$.`
    ),
    step(
      r`A ratio is not yet direction cosines. Divide each part by the length $\sqrt{l^2 + m^2 + n^2}$.`,
      r`A line has $l : m : n = 1 : 2 : 3$. For its direction cosines, what is $l + m + n$?`,
      r`$\dfrac{6}{\sqrt{14}}$`,
      [[r`6`, r`The parts must be divided by the length first.`], [r`$\dfrac{6}{14}$`, r`The length is the root of 14.`]],
      r`The length is $\sqrt{1 + 4 + 9}$.`
    ),
    step(
      r`Each case is its own line, so work out both. The answer often shows both values.`,
      r`With $l = 5m - 3n$, one case is $n = 2m$. Taking its direction cosines with $m$ positive, what is $l + m + n$?`,
      r`$\dfrac{2}{\sqrt{6}}$`,
      [[r`2`, r`Divide by the length.`], [r`1`, r`A square of $-1$ is plus, so the length is $\sqrt{6}$.`]],
      r`Find $l$ in terms of $m$, write the ratio, then divide by its length.`
    )
  ),
};
