import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Determinants and Matrices: Systems of Linear Equations and Symmetric, Skew-Symmetric Matrices. */
export const TEACH: TeachSet = {
  "cetdm-solve-ax-equals-b": teaching(
    r`Write the equations, subtract to remove letters, and check the answer in every equation.`,
    step(
      r`$AX = B$ is three equations in a short form. Each row of $A$ holds the numbers in front of $x, y, z$. The same row of $B$ is the right side. If $A^T$ is given, its columns are the rows of $A$.`,
      r`A row of $A$ is $1, 0, 2$ and the number in $B$ is 5. What is the equation?`,
      r`$x + 2z = 5$`,
      [[r`$x + 2y = 5$`, r`The 0 is in the $y$ place. The 2 goes with $z$.`], [r`$x + z = 2$`, r`The 2 is the number in front of $z$. The right side is 5.`]],
      r`Put the three numbers in front of $x$, $y$ and $z$, in that order.`
    ),
    step(
      r`Do not find the inverse. Subtract one equation from another so that letters drop out. From $x + y + z = 6$ take away $x - 2y + z = 0$, and only $3y = 6$ is left.`,
      r`$x + y + z = 9$ and $x + y - z = 1$. What is $z$?`,
      r`4`,
      [[r`5`, r`You added the right sides. Take them away: $9 - 1$.`], [r`8`, r`8 is $2z$. Halve it.`]],
      r`Take the second from the first. $z - (-z)$ is $2z$.`
    ),
    step(
      r`Once one letter is known, put it back into the other equations. Find the next letter, then the last one.`,
      r`$z = 3$, $y + 3z = 11$ and $x + y + z = 6$. What is $x$?`,
      r`1`,
      [[r`2`, r`2 is $y$. Now put $y$ and $z$ into the last equation.`], [r`$-5$`, r`In $y + 3z$ the $z$ is taken 3 times, so $y = 11 - 9$.`]],
      r`First $y = 11 - 9$. Then use $x + y + z = 6$.`
    ),
    step(
      r`When choices are given, you can also test them. Put a choice into every equation, as a wrong one may fit one or two of them.`,
      r`$x + y = 3$, $y + z = 5$, $x + z = 4$. Which $(x, y, z)$ is right?`,
      r`$(1, 2, 3)$`,
      [[r`$(2, 1, 4)$`, r`It fits the first two, but $x + z$ is 6, not 4.`], [r`$(3, 0, 1)$`, r`Here $y + z$ is 1, not 5.`]],
      r`Try each choice in all three equations, one by one.`
    )
  ),

  "cetdm-homogeneous-system-non-trivial-solution": teaching(
    r`All right sides 0, and $x, y, z$ not all zero: put $|A| = 0$.`,
    step(
      r`Take three equations whose right sides are all 0. Then $x = 0$, $y = 0$, $z = 0$ always works. So such a system always has a solution.`,
      r`Which pair of equations has no solution?`,
      r`$x + y = 0$, $2x + 2y = 5$`,
      [[r`$x + y = 0$, $2x + 2y = 0$`, r`Both right sides are 0, so putting zeros works here.`], [r`$x - y = 0$, $x + y = 0$`, r`Put $x = 0$ and $y = 0$: both are true.`]],
      r`Put 0 for $x$ and $y$ in each pair. Where that fails, check if the two lines can both be true.`
    ),
    step(
      r`If $|A| \ne 0$, all zeros is the only solution, called trivial. In short the system is $AX = O$, where $O$ is all zeros. For a "non-trivial" solution (not all zero) you need $|A| = 0$. Then there are endless solutions.`,
      r`$x + 2y = 0$ and $2x + ky = 0$ have a solution that is not all zero. What is $k$?`,
      r`4`,
      [[r`1`, r`The second row starts with 2, so it is twice the first. Double the 2 as well.`], [r`$-4$`, r`In a determinant the second product is taken away, not added.`]],
      r`Set $1 \times k - 2 \times 2$ equal to 0.`
    ),
    step(
      r`With three letters it is the same rule. Open the $3 \times 3$ determinant along the first row, with signs plus, minus, plus, and put it equal to 0.`,
      r`$x + y = 0$, $y + z = 0$, $x + kz = 0$ have a solution that is not all zero. What is $k$?`,
      r`$-1$`,
      [[r`1`, r`Check the sign of the second term: $-1 \times (0 - 1)$ is plus 1.`], [r`0`, r`At $k = 0$ the determinant is 1, so only zeros work.`]],
      r`The rows are $1, 1, 0$, then $0, 1, 1$, then $1, 0, k$.`
    ),
    step(
      r`Planes like $x = 2y + z$ pass through $(0,0,0)$. If three share a line, some answer is not all zero. Bring every term to one side. In a vector sum equal to zero, the $#i$, $#j$, $#k$ parts give one equation each.`,
      r`For the plane $ax = y + z$, which numbers go in the row for $x, y, z$?`,
      r`$a, -1, -1$`,
      [[r`$a, 1, 1$`, r`When $y$ and $z$ cross the equals sign, they turn minus.`], [r`$a, 0, 0$`, r`$y$ and $z$ are in the equation too.`]],
      r`Write it with 0 on the right side.`
    )
  ),

  "cetdm-symmetric-and-skew-symmetric-decomposition": teaching(
    r`Symmetric part: half of $M + M^T$. Skew part: half of $M - M^T$. A skew matrix of odd order has determinant 0.`,
    step(
      r`$M^T$ turns rows into columns. Symmetric means $M^T = M$. Skew-symmetric means $M^T = -M$, so each diagonal number is 0.`,
      r`Which one is skew-symmetric?`,
      r`$\begin{bmatrix} 0 & 3 \\ -3 & 0 \end{bmatrix}$`,
      [[r`$\begin{bmatrix} 0 & 3 \\ 3 & 0 \end{bmatrix}$`, r`Its mirror numbers are equal, so it is symmetric.`], [r`$\begin{bmatrix} 1 & 3 \\ -3 & 1 \end{bmatrix}$`, r`The diagonal of a skew matrix must be 0.`]],
      r`Across the diagonal the sign must flip, and the diagonal must be 0.`
    ),
    step(
      r`Any square matrix splits into two. Half of $M + M^T$ is the symmetric part. Half of $M - M^T$ is the skew part. Added together they give $M$.`,
      r`What is the symmetric part of $\begin{bmatrix} 2 & 7 \\ 3 & 4 \end{bmatrix}$?`,
      r`$\begin{bmatrix} 2 & 5 \\ 5 & 4 \end{bmatrix}$`,
      [[r`$\begin{bmatrix} 4 & 10 \\ 10 & 8 \end{bmatrix}$`, r`This is $M + M^T$. Now halve it.`], [r`$\begin{bmatrix} 0 & 2 \\ -2 & 0 \end{bmatrix}$`, r`That is the skew part. Add $M^T$, do not take it away.`]],
      r`Add $M$ to $M^T$, then halve every number.`
    ),
    step(
      r`For a $3 \times 3$ skew matrix $B$, $|B^T| = |B|$. Also $|B^T| = |-B| = -|B|$, as a minus comes out of all three rows.`,
      r`So what is $|B|$?`,
      r`0`,
      [[r`1`, r`$|B|$ must equal its own minus, and $1$ is not $-1$.`], [r`It can be any number`, r`$|B| = -|B|$ allows only one value.`]],
      r`Which number stays the same when you put a minus in front?`
    ),
    step(
      r`Let $A$ be symmetric and $B$ skew, both $3 \times 3$. Then $A^2$ and $B^2$ are symmetric. A transpose flips the order, so $(A^2B^2)^T = B^2A^2$. So for $P = A^2B^2 - B^2A^2$ we get $P^T = -P$: $P$ is skew.`,
      r`So $PX = O$ has`,
      r`Endless solutions`,
      [[r`Only $X = O$`, r`That needs $|P| \ne 0$, but $P$ is skew of order 3.`], [r`No solution`, r`$X = O$ always works here.`]],
      r`What is $|P|$ for a $3 \times 3$ skew matrix? Then think of what that does to $PX = O$.`
    )
  ),
};
