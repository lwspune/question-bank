import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Determinants and Matrices: Determinants and Adjoint. */
export const TEACH: TeachSet = {
  "cetdm-determinant-and-cofactor-expansion": teaching(
    r`Cofactor = sign times the small determinant left. The adjoint is the cofactors turned over.`,
    step(
      r`A determinant is one number from a square of numbers. For a 2 by 2 with top row $a, b$ and bottom row $c, d$, multiply along each diagonal and subtract: $ad - bc$.`,
      r`What is $\begin{vmatrix} 3 & 2 \\ 4 & 5 \end{vmatrix}$?`,
      r`7`,
      [[r`23`, r`You added the two products. Take the second one away.`], [r`$-7$`, r`Start with the top-left diagonal, then subtract the other.`]],
      r`$3 \times 5$, then take away $2 \times 4$.`
    ),
    step(
      r`For an entry of a 3 by 3, cross out its row and column. Work out the 2 by 2 that is left: that number is its minor. Put a sign on it to get the cofactor: $+,-,+$ in row 1, then $-,+,-$, then $+,-,+$.`,
      r`In $\begin{bmatrix} 2 & 1 & 3 \\ 0 & 4 & 5 \\ 1 & 6 & 7 \end{bmatrix}$, what is the cofactor of the 1 in row 1?`,
      r`5`,
      [[r`$-5$`, r`That is the minor. Row 1, column 2 carries a minus sign.`], [r`$-11$`, r`You crossed out row 2 and column 1. Use the row and column of the 1 in row 1.`]],
      r`Cross out row 1 and column 2. Then put the sign on it.`
    ),
    step(
      r`To get the whole determinant, take one row. Multiply each entry by its own cofactor and add. Pick a row with many zeros: those terms are 0.`,
      r`What is $\begin{vmatrix} 2 & 0 & 0 \\ 5 & 3 & 1 \\ 4 & 1 & 2 \end{vmatrix}$?`,
      r`10`,
      [[r`14`, r`In the small determinant you added. It is $3 \times 2 - 1 \times 1$.`], [r`5`, r`That is only the small determinant. Multiply by the 2 in front.`]],
      r`Only the 2 in row 1 counts. Cross out its row and column.`
    ),
    step(
      r`The adjoint is the table of cofactors turned over: rows become columns. So row 1, column 2 of $\text{adj}\,A$ holds the cofactor of $a_{21}$, the entry in row 2, column 1.`,
      r`In $\text{adj}\,A$, row 2, column 3 holds the cofactor of which entry of $A$?`,
      r`$a_{32}$`,
      [[r`$a_{23}$`, r`That forgets to turn the table over.`], [r`$a_{33}$`, r`Turning over swaps the row and column numbers.`]],
      r`Turn the table over: what was a row is now a column.`
    )
  ),

  "cetdm-adjoint-and-a-adj-a-identity": teaching(
    r`$A\,\text{adj}\,A = |A|\,I$. So the number down the diagonal is $|A|$.`,
    step(
      r`For a 2 by 2 the adjoint is quick: swap the two numbers on the diagonal from top left, and change the signs of the other two.`,
      r`What is the adjoint of $\begin{bmatrix} 4 & 3 \\ 1 & 2 \end{bmatrix}$?`,
      r`$\begin{bmatrix} 2 & -3 \\ -1 & 4 \end{bmatrix}$`,
      [[r`$\begin{bmatrix} 4 & -3 \\ -1 & 2 \end{bmatrix}$`, r`The signs are right, but the diagonal numbers must swap.`], [r`$\begin{bmatrix} 2 & -1 \\ -3 & 4 \end{bmatrix}$`, r`The other two stay in their places. Only their signs change.`]],
      r`4 and 2 swap places. 3 and 1 turn minus.`
    ),
    step(
      r`Multiply $A$ by its adjoint. On the diagonal each row meets its own cofactors, which gives $|A|$. Elsewhere it meets another row's cofactors and gives 0. So $A\,\text{adj}\,A = |A|\,I$, where $I$ has 1 on the diagonal, 0 elsewhere.`,
      r`$A\,\text{adj}\,A = 20\,I$ for a 3 by 3 matrix $A$. What is $|A|$?`,
      r`20`,
      [[r`60`, r`Do not add the diagonal. Each diagonal entry is $|A|$.`], [r`8000`, r`That is the determinant of $20I$, not $|A|$.`]],
      r`Compare $20\,I$ with $|A|\,I$.`
    ),
    step(
      r`$A^{-1}$ is the inverse of $A$: $AA^{-1} = I$. Compare with $A\,\text{adj}\,A = |A|\,I$, and you get $\text{adj}\,A = |A|\,A^{-1}$. To invert a number times a matrix, invert both: the number goes under 1, and the inverse of $A^{-1}$ is $A$.`,
      r`$|A| = 5$. What is $(\text{adj}\,A)^{-1}$?`,
      r`$\dfrac15 A$`,
      [[r`$5A$`, r`The inverse divides by $|A|$.`], [r`$\dfrac15 A^{-1}$`, r`The inverse of $5A^{-1}$ turns $A^{-1}$ back into $A$.`]],
      r`First write $\text{adj}\,A$ as $5A^{-1}$. Then invert.`
    ),
    step(
      r`Sometimes only clues about the letters are given. Open $|A|$ in letters first, then put the clues in. Do not forget the plain number at the end.`,
      r`$|A| = xyz - (x + y + z) + 2$ with $xyz = 30$, $x + y + z = 10$. What is $A\,\text{adj}\,A$?`,
      r`$22\,I$`,
      [[r`$30\,I$`, r`That is only $xyz$. The rest of $|A|$ is missing.`], [r`$20\,I$`, r`The $+2$ at the end was left out.`]],
      r`Put both values into $|A|$. Keep every term.`
    )
  ),

  "cetdm-determinant-of-adjoint-and-scalar-multiple": teaching(
    r`For $n$ by $n$: $|kA| = k^n|A|$ and $|\text{adj}\,A| = |A|^{n-1}$.`,
    step(
      r`$kA$ multiplies every entry by $k$. So $k$ sits in every row, and it comes out once for each row. For a 3 by 3, $|kA| = k^3|A|$.`,
      r`$A$ is 3 by 3 and $|A| = 2$. What is $|3A|$?`,
      r`54`,
      [[r`6`, r`3 comes out once from each of the three rows.`], [r`18`, r`That is for a 2 by 2. This one has three rows.`]],
      r`$3^3 \times 2$.`
    ),
    step(
      r`Take determinants of $A\,\text{adj}\,A = |A|\,I$. The determinant of a product is the product of the determinants, so the left is $|A|\,|\text{adj}\,A|$. On the right, $|A|$ multiplies all three rows of $I$, giving $|A|^3$. So $|\text{adj}\,A| = |A|^2$ for a 3 by 3.`,
      r`$A$ is 3 by 3 and $|A| = 4$. What is $|\text{adj}\,A|$?`,
      r`16`,
      [[r`4`, r`The adjoint does not have the same determinant as $A$.`], [r`64`, r`That is $|A|^3$. One $|A|$ is used up on the left.`]],
      r`Use one power less than the size.`
    ),
    step(
      r`If a matrix $P$ with a letter is the adjoint of $A$, then $|P| = |A|^2$. Open $|P|$ and solve.`,
      r`$P = \text{adj}\,A$ (3 by 3), $|A| = 5$ and $|P| = 2\beta + 1$. What is $\beta$?`,
      r`12`,
      [[r`2`, r`You set $|P| = 5$. Use $|A|^2$.`], [r`62`, r`You used $|A|^3$. For a 3 by 3 it is the square.`]],
      r`$2\beta + 1 = 25$.`
    ),
    step(
      r`The rule can be used twice. If $B = \text{adj}\,A$, then $|\text{adj}\,B| = |B|^2$, and $|B| = |A|^2$.`,
      r`$A$ is 3 by 3, $|A| = 2$, $B = \text{adj}\,A$. What is $|\text{adj}\,B|$?`,
      r`16`,
      [[r`4`, r`That is $|B|$. Apply the rule once more.`], [r`8`, r`Square $|B|$, do not double it.`]],
      r`Find $|B|$ first, then square it.`
    )
  ),

  "cetdm-a-adj-a-equals-a-a-transpose": teaching(
    r`$AA^T = |A|\,I$: off-diagonal is 0, and each diagonal entry is $|A|$.`,
    step(
      r`$A\,\text{adj}\,A$ is $|A|\,I$. $A^T$ is $A$ with rows made into columns. If $A\,\text{adj}\,A = AA^T$, then $AA^T$ is 0 off the diagonal. That entry is row 1 of $A$ times row 2, place by place, added.`,
      r`$A = \begin{bmatrix} p & q \\ 3 & 2 \end{bmatrix}$. What is the off-diagonal entry of $AA^T$?`,
      r`$3p + 2q$`,
      [[r`$2p - 3q$`, r`That is $|A|$, not an entry of $AA^T$.`], [r`$pq + 6$`, r`Multiply row 1 with row 2, place by place.`]],
      r`First with first, second with second, then add.`
    ),
    step(
      r`Put that entry equal to 0. It ties the two letters together.`,
      r`$A = \begin{bmatrix} a & -b \\ 2 & 1 \end{bmatrix}$ and the off-diagonal of $AA^T$ is 0. Which is true?`,
      r`$b = 2a$`,
      [[r`$b = \dfrac{a}{2}$`, r`The equation is $2a - b = 0$. Read it again for $b$.`], [r`$b = -2a$`, r`The second number in row 1 is $-b$, so the term is $-b$ times 1.`]],
      r`$a \times 2 + (-b) \times 1 = 0$.`
    ),
    step(
      r`Now the diagonal. Row 2 with itself gives a plain number, here $3^2 + 2^2 = 13$. That must equal $|A|$.`,
      r`$A = \begin{bmatrix} 5a & -b \\ 3 & 2 \end{bmatrix}$. What is $|A|$?`,
      r`$10a + 3b$`,
      [[r`$10a - 3b$`, r`$-b$ times 3 is taken away, and two minuses make plus.`], [r`$15a - 2b$`, r`That is the off-diagonal entry of $AA^T$.`]],
      r`$5a \times 2 - (-b) \times 3$.`
    ),
    step(
      r`So two equations: off-diagonal 0, and $|A|$ equal to row 2 with itself. Solve them together.`,
      r`$6a - 6b = 0$ and $4a + 9b = 13$. What is $2a + 3b$?`,
      r`5`,
      [[r`2`, r`That is $a + b$. Use 2 of $a$ and 3 of $b$.`], [r`13`, r`That is $4a + 9b$. Find $a$ and $b$ first.`]],
      r`The first says $a = b$.`
    )
  ),

  "cetdm-determinant-equations-and-singularity": teaching(
    r`$|A| = 0$ means no inverse. Open it fully, simplify, then solve.`,
    step(
      r`A matrix with $|A| = 0$ is called singular. It has no inverse. So "find $x$ so that there is no inverse" means put $|A| = 0$.`,
      r`$\begin{bmatrix} x & 2 \\ 3 & 6 \end{bmatrix}$ has no inverse. What is $x$?`,
      r`1`,
      [[r`$-1$`, r`You added the two products. Take the second one away.`], [r`4`, r`Multiply along the diagonals: $x$ with 6, and 2 with 3.`]],
      r`$6x - 2 \times 3 = 0$.`
    ),
    step(
      r`If the letter shows up twice, you may get a square. Then keep both roots.`,
      r`$\begin{vmatrix} x & 4 \\ 1 & x \end{vmatrix} = 0$. Find $x$.`,
      r`$x = \pm 2$`,
      [[r`$x = 2$ only`, r`A minus number squared also gives 4.`], [r`$x = \pm 4$`, r`$x^2 = 4$. Take the square root.`]],
      r`$x^2 - 4 = 0$.`
    ),
    step(
      r`With sin and cos, open the whole determinant first. Use $\sin^2 + \cos^2 = 1$ and only then put it to 0.`,
      r`A determinant opens to $1 + \cos 2B$. It is 0. What is $B$?`,
      r`$(2n+1)\dfrac{\pi}{2}$`,
      [[r`$(2n+1)\dfrac{\pi}{4}$`, r`That solves $\cos 2B = 0$. The 1 is still there.`], [r`$n\pi$`, r`There $\cos 2B = 1$, so the sum is 2.`]],
      r`You need $\cos 2B = -1$.`
    ),
    step(
      r`$\omega$ is a cube root of 1, so $\omega^3 = 1$, but $\omega$ is not 1. $\begin{vmatrix} 1 & a & b \\ \omega & 1 & c \\ \omega^2 & \omega & 1 \end{vmatrix}$ opens to $(1 - a\omega)(1 - c\omega)$. It is 0 when $a$ or $c$ is $\omega^2$, because $\omega^2 \times \omega = 1$.`,
      r`$a, b, c$ are each $\omega$ or $\omega^2$. How many choices give an inverse?`,
      r`2`,
      [[r`1`, r`You fixed all three. Look at which letters are in the two brackets.`], [r`8`, r`That is every choice. Some of them make it 0.`]],
      r`Which value of $a$, and of $c$, keeps each bracket away from 0?`
    )
  ),
};
