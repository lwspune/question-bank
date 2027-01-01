import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Determinants and Matrices: Inverse of a Matrix. */
export const TEACH: TeachSet = {
  "cetdm-inverse-of-a-2x2-matrix": teaching(
    r`Swap the diagonal, change the other two signs, divide by $ad - bc$.`,
    step(
      r`The inverse undoes a matrix: $AA^{-1} = I$, where $I$ has 1s on the main diagonal and 0s elsewhere. For a 2 by 2, swap the two diagonal numbers, change the signs of the other two, and divide by the determinant.`,
      r`$A = \begin{bmatrix} 3 & 1 \\ 5 & 2 \end{bmatrix}$ has determinant 1. What is $A^{-1}$?`,
      r`$\begin{bmatrix} 2 & -1 \\ -5 & 3 \end{bmatrix}$`,
      [[r`$\begin{bmatrix} 3 & -1 \\ -5 & 2 \end{bmatrix}$`, r`The signs are right, but 3 and 2 must swap places.`], [r`$\begin{bmatrix} -2 & 1 \\ 5 & -3 \end{bmatrix}$`, r`The diagonal numbers swap and keep their signs. The other two change sign.`]],
      r`Do two jobs. First move only the main diagonal numbers. Then change the signs of the two that stayed.`
    ),
    step(
      r`Now find the determinant first. The $\dfrac1{ad - bc}$ sits in front and multiplies every entry.`,
      r`What is the inverse of $\begin{bmatrix} 2 & 1 \\ 4 & 3 \end{bmatrix}$?`,
      r`$\dfrac12 \begin{bmatrix} 3 & -1 \\ -4 & 2 \end{bmatrix}$`,
      [[r`$\begin{bmatrix} 3 & -1 \\ -4 & 2 \end{bmatrix}$`, r`That is the adjoint. Divide by the determinant.`], [r`$\dfrac1{10} \begin{bmatrix} 3 & -1 \\ -4 & 2 \end{bmatrix}$`, r`The determinant takes the second product away.`]],
      r`$ad - bc = 6 - 4$.`
    ),
    step(
      r`The determinant can be minus. Keep that sign outside, and check both the sign outside and the signs inside.`,
      r`What is the inverse of $\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$?`,
      r`$-\dfrac12 \begin{bmatrix} 4 & -2 \\ -3 & 1 \end{bmatrix}$`,
      [[r`$\dfrac12 \begin{bmatrix} 4 & -2 \\ -3 & 1 \end{bmatrix}$`, r`$4 - 6$ is minus. The sign stays in front.`], [r`$-\dfrac12 \begin{bmatrix} 1 & -2 \\ -3 & 4 \end{bmatrix}$`, r`The diagonal numbers must swap places.`]],
      r`$ad - bc = 4 - 6$.`
    ),
    step(
      r`For one entry of a 3 by 3 inverse, no need to find all nine. Row 3, column 2 of $A^{-1}$ is the cofactor of row 2, column 3 of $A$, divided by $|A|$.`,
      r`$|A| = 4$. The cofactor of $a_{23}$ is 6 and of $a_{32}$ is 10. What is row 3, column 2 of $A^{-1}$?`,
      r`$\dfrac32$`,
      [[r`6`, r`That is the adjoint entry. Divide by $|A|$.`], [r`$\dfrac52$`, r`That uses $a_{32}$. In the inverse, row and column change places.`]],
      r`First choose the cofactor: turn row 3, column 2 round. Then use $|A|$.`
    )
  ),

  "cetdm-inverse-of-a-matrix-expression": teaching(
    r`First make one matrix, then invert it. The inverse does not split over a sum.`,
    step(
      r`$(2A + 3B)^{-1}$ is not a sum of inverses. Build $2A + 3B$ first. A diagonal matrix is then easy: turn each diagonal number over, keeping its sign.`,
      r`$A = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}$, $B = \begin{bmatrix} 1 & 0 \\ 0 & -2 \end{bmatrix}$. What is $(2A + 3B)^{-1}$?`,
      r`$\begin{bmatrix} \frac15 & 0 \\ 0 & -\frac12 \end{bmatrix}$`,
      [[r`$\begin{bmatrix} \frac15 & 0 \\ 0 & \frac12 \end{bmatrix}$`, r`Turning a number over keeps its minus sign.`], [r`$\begin{bmatrix} \frac56 & 0 \\ 0 & \frac1{12} \end{bmatrix}$`, r`You inverted each part first. Add before you invert.`]],
      r`$2A + 3B = \begin{bmatrix} 5 & 0 \\ 0 & -2 \end{bmatrix}$.`
    ),
    step(
      r`With a square, multiply the matrix by itself first, row by column. Then take away the rest, entry by entry.`,
      r`$A = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}$. What is $A^2 - 3A$?`,
      r`$\begin{bmatrix} -2 & -2 \\ 0 & -2 \end{bmatrix}$`,
      [[r`$\begin{bmatrix} -2 & -2 \\ 0 & 1 \end{bmatrix}$`, r`The bottom-right entry also loses $3 \times 1$.`], [r`$\begin{bmatrix} -2 & -4 \\ 0 & -2 \end{bmatrix}$`, r`The top-right of $A^2$ is not 2. Multiply row 1 by column 2 again.`]],
      r`$A^2 = \begin{bmatrix} 1 & 4 \\ 0 & 1 \end{bmatrix}$. Take away $3A$.`
    ),
    step(
      r`Now invert the one matrix with the 2 by 2 rule. Then cancel any common number, as the options are usually reduced.`,
      r`What is the inverse of $\begin{bmatrix} 2 & 4 \\ 0 & 2 \end{bmatrix}$?`,
      r`$\dfrac12 \begin{bmatrix} 1 & -2 \\ 0 & 1 \end{bmatrix}$`,
      [[r`$\begin{bmatrix} 2 & -4 \\ 0 & 2 \end{bmatrix}$`, r`That is the adjoint. Divide by the determinant.`], [r`$\dfrac12 \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}$`, r`Change the sign of the off-diagonal entries.`]],
      r`The determinant is $2 \times 2 - 4 \times 0$. Swap the diagonal and change the other two signs.`
    ),
    step(
      r`Sometimes $A + I$ is given and you need $(A - I)^{-1}$. First take $2I$ away: only the diagonal entries lose 2. Then invert.`,
      r`$A + I = \begin{bmatrix} 5 & 1 \\ 2 & 4 \end{bmatrix}$. What is $(A - I)^{-1}$?`,
      r`$\dfrac14 \begin{bmatrix} 2 & -1 \\ -2 & 3 \end{bmatrix}$`,
      [[r`$\dfrac1{10} \begin{bmatrix} 3 & -1 \\ -2 & 4 \end{bmatrix}$`, r`That is $A^{-1}$. Take $I$ away once more before you invert.`], [r`$\dfrac16 \begin{bmatrix} 2 & 1 \\ 0 & 3 \end{bmatrix}$`, r`You took 2 from every entry. $I$ has zeros off the diagonal.`]],
      r`$A - I = (A + I) - 2I$. Make that matrix first.`
    )
  ),

  "cetdm-trig-matrices-adjoint-equals-transpose": teaching(
    r`With 1s on the diagonal, $\tan x$ and $-\tan x$ off it: $|A| = \sec^2 x$, $A^{-1} = \cos^2 x\,A^T$.`,
    step(
      r`Take $A = \begin{bmatrix} 1 & \tan x \\ -\tan x & 1 \end{bmatrix}$. Its determinant is a diagonal product minus the other.`,
      r`What is $|A|$?`,
      r`$\sec^2 x$`,
      [[r`$1 - \tan^2 x$`, r`The other product is minus $\tan^2 x$. Taking it away adds.`], [r`$\cos^2 x$`, r`That is upside down. Check what $1 + \tan^2 x$ equals.`]],
      r`$1 \times 1 - (\tan x)(-\tan x)$.`
    ),
    step(
      r`Its adjoint swaps the two 1s and changes the signs of the tans. That is just $A^T$, rows turned into columns. Divide by $|A|$.`,
      r`What is $A^{-1}$?`,
      r`$\cos^2 x\,A^T$`,
      [[r`$\sec^2 x\,A^T$`, r`You multiplied by $|A|$. The inverse divides by it.`], [r`$A^T$`, r`That is the adjoint. $|A|$ is not 1 here.`]],
      r`$\dfrac{1}{\sec^2 x}$ times the adjoint.`
    ),
    step(
      r`$A^TA^{-1}$ is then $\cos^2 x\,(A^T)^2$. Its entries are $\cos 2x$ and $\pm\sin 2x$, because $\cos^2 x \cdot 2\tan x = \sin 2x$.`,
      r`$A^T = \begin{bmatrix} 1 & -\tan x \\ \tan x & 1 \end{bmatrix}$. What is the top-right entry of $A^TA^{-1}$?`,
      r`$-\sin 2x$`,
      [[r`$\sin 2x$`, r`Row 1 is $1, -\tan x$. Both terms come out minus.`], [r`$-2\tan x$`, r`Multiply by $\cos^2 x$ as well.`]],
      r`Row 1 times column 2 of $(A^T)^2$ is $-2\tan x$.`
    ),
    step(
      r`With $\cot\dfrac{\theta}{2}$ in place of $\tan x$, the determinant is $\csc^2\dfrac{\theta}{2}$ (csc means cosec, $\dfrac1{\sin}$). And $\sin^2\dfrac{\theta}{2} = \dfrac{1 - \cos\theta}{2}$.`,
      r`$A = \begin{bmatrix} 1 & \cot\frac{\theta}{2} \\ -\cot\frac{\theta}{2} & 1 \end{bmatrix}$. What is $A^{-1}$?`,
      r`$\dfrac{1 - \cos\theta}{2}A^T$`,
      [[r`$\dfrac{1 + \cos\theta}{2}A^T$`, r`That is $\cos^2\frac{\theta}{2}$. Here you need $\sin^2\frac{\theta}{2}$.`], [r`$\csc^2\dfrac{\theta}{2}A^T$`, r`Divide by the determinant, do not multiply.`]],
      r`One over $\csc^2$ is $\sin^2$.`
    )
  ),

  "cetdm-inverse-of-a-product": teaching(
    r`$(AB)^{-1} = B^{-1}A^{-1}$. So $B^{-1} = (AB)^{-1}A$.`,
    step(
      r`You put on socks, then shoes. To undo, shoes come off first. A product works the same way: $(AB)^{-1} = B^{-1}A^{-1}$.`,
      r`What is $(A^{-1}B)^{-1}$?`,
      r`$B^{-1}A$`,
      [[r`$AB^{-1}$`, r`The order must turn round.`], [r`$B^{-1}A^{-1}$`, r`The inverse of $A^{-1}$ is $A$.`]],
      r`Turn the order round, then invert each.`
    ),
    step(
      r`To get $B^{-1}$ from $(AB)^{-1} = B^{-1}A^{-1}$, multiply by $A$ on the right. Then $A^{-1}A = I$ goes away.`,
      r`$AB = C$. What is $B^{-1}$?`,
      r`$C^{-1}A$`,
      [[r`$AC^{-1}$`, r`$A$ must go on the right side, next to $A^{-1}$.`], [r`$CA^{-1}$`, r`$C$ must be inverted and $A$ must not.`]],
      r`Here $(AB)^{-1}$ is $C^{-1}$. Now get rid of the $A^{-1}$ that sits after $B^{-1}$.`
    ),
    step(
      r`With numbers, keep that order: the given $(AB)^{-1}$ first, then $A$. Multiply row by column.`,
      r`$(AB)^{-1} = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$, $A = \begin{bmatrix} 1 & 0 \\ 1 & 1 \end{bmatrix}$. What is $B^{-1}$?`,
      r`$\begin{bmatrix} 3 & 1 \\ 2 & 1 \end{bmatrix}$`,
      [[r`$\begin{bmatrix} 2 & 1 \\ 3 & 2 \end{bmatrix}$`, r`You put $A$ first. It goes second.`], [r`$\begin{bmatrix} 3 & 1 \\ 2 & 2 \end{bmatrix}$`, r`Check the bottom-right again: row 2 times column 2.`]],
      r`Row $(2, 1)$ times column $(1, 1)$ gives the first entry.`
    ),
    step(
      r`Given $A^{-1}$ and asked for $A$, invert it again: $(A^{-1})^{-1} = A$. A number in front turns over too: $(kM)^{-1} = \dfrac1k M^{-1}$.`,
      r`$A^{-1} = \dfrac12 \begin{bmatrix} 4 & 2 \\ 1 & 1 \end{bmatrix}$. What is $A$?`,
      r`$\begin{bmatrix} 1 & -2 \\ -1 & 4 \end{bmatrix}$`,
      [[r`$\dfrac12 \begin{bmatrix} 1 & -2 \\ -1 & 4 \end{bmatrix}$`, r`That inverts the matrix only. The $\frac12$ in front must be turned over too.`], [r`$\begin{bmatrix} 8 & 4 \\ 2 & 2 \end{bmatrix}$`, r`That turns the $\frac12$ over but not the matrix.`]],
      r`Invert the matrix inside first. Then turn the $\frac12$ over.`
    )
  ),

  "cetdm-verify-a-a-inverse-equals-i": teaching(
    r`$AA^{-1} = I$: row times column is 1 on the diagonal and 0 off it.`,
    step(
      r`If $B$ is the inverse of $A$, then $AB = I$. Each row of $A$ times each column of $B$ gives 1 or 0. Each is one equation.`,
      r`$A = \begin{bmatrix} 2 & 1 \\ 3 & 2 \end{bmatrix}$, $A^{-1} = \begin{bmatrix} p & -1 \\ q & 2 \end{bmatrix}$. What does row 1 times column 1 give?`,
      r`$2p + q = 1$`,
      [[r`$2p + q = 0$`, r`Row 1 with column 1 is on the diagonal of $I$.`], [r`$2p + 3q = 1$`, r`Use the row $(2, 1)$, not the column of $A$.`]],
      r`$(2, 1)$ with $(p, q)$.`
    ),
    step(
      r`Do not solve everything. Pick an entry that has just one unknown in it. It gives the answer at once.`,
      r`$A = \begin{bmatrix} 2 & 1 \\ 5 & 3 \end{bmatrix}$, $A^{-1} = \begin{bmatrix} 3 & k \\ -5 & 2 \end{bmatrix}$. What is $k$?`,
      r`$-1$`,
      [[r`1`, r`Put $k = 1$ back: row 1 times column 2 does not give 0.`], [r`$-\dfrac12$`, r`Row 1 times column 2 is off the diagonal, so it gives 0.`]],
      r`Row 1 of $A$ with column 2: $2k + 1 \times 2 = 0$.`
    ),
    step(
      r`If $A^{-1} = \dfrac1{d}M$, then a row of $A$ times a column of $M$ gives $d$ on the diagonal and 0 elsewhere.`,
      r`$A^{-1} = \dfrac{1}{10}M$. Row 3 of $A$ is $(1, 2, 1)$, column 3 of $M$ is $(3, 4, k)$. What is $k$?`,
      r`$-1$`,
      [[r`$-11$`, r`Row 3 with column 3 is on the diagonal, so it is not 0.`], [r`$-10$`, r`Because of $\frac1{10}$, the diagonal gives 10, not 1.`]],
      r`Work out $1 \times 3 + 2 \times 4 + 1 \times k$. What must it equal?`
    ),
    step(
      r`To find which power is the inverse, look for a power that gives $I$. If $A^{n} = I$, then $A \cdot A^{n-1} = I$.`,
      r`$A^3 = I$. What is $A^{-1}$?`,
      r`$A^2$`,
      [[r`$A^3$`, r`$A \cdot A^3$ is $A$, not $I$.`], [r`$A$`, r`That would need $A^2 = I$.`]],
      r`What times $A$ makes $A^3$?`
    )
  ),
};
