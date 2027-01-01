import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Determinants and Matrices: Cayley-Hamilton and Powers. */
export const TEACH: TeachSet = {
  "cetdm-cayley-hamilton-for-2x2": teaching(
    r`$A^2 - (\text{trace})A + |A|\,I = O$: minus the trace, plus the determinant.`,
    step(
      r`For a 2 by 2, two numbers do a lot of work. The trace is the sum of the main diagonal, top left to bottom right. The determinant is $ad - bc$.`,
      r`What is the trace of $\begin{bmatrix} 4 & 1 \\ 2 & -1 \end{bmatrix}$?`,
      r`3`,
      [[r`$-6$`, r`That is the determinant. The trace is only a sum.`], [r`5`, r`You added 1. The bottom number is minus, so keep its sign.`]],
      r`Add the two numbers on the main diagonal.`
    ),
    step(
      r`Every 2 by 2 matrix obeys $A^2 - tA + dI = O$, where $t$ is the trace and $d$ the determinant. $O$ is the matrix of all zeros.`,
      r`$A = \begin{bmatrix} 1 & -1 \\ 2 & 3 \end{bmatrix}$. Which of these is $O$?`,
      r`$A^2 - 4A + 5I$`,
      [[r`$A^2 + 4A + 5I$`, r`The trace term is taken away.`], [r`$A^2 - 4A - 5I$`, r`The determinant term is added.`]],
      r`Trace is $1 + 3$, determinant is $3 - (-2)$.`
    ),
    step(
      r`So a square can be swapped for something easy: $A^2 = tA - dI$. No multiplying of matrices is needed.`,
      r`A 2 by 2 matrix $A$ has trace 4 and determinant 3. What is $A^2$?`,
      r`$4A - 3I$`,
      [[r`$4A + 3I$`, r`Moving $dI$ across changes its sign.`], [r`$3A - 4I$`, r`The trace goes with $A$, the determinant with $I$.`]],
      r`Start from $A^2 - 4A + 3I = O$.`
    ),
    step(
      r`If a question says $A^2 + xA + yI = O$, just compare with the rule: $x$ is minus the trace and $y$ is the determinant.`,
      r`$A = \begin{bmatrix} 3 & -1 \\ 0 & 3 \end{bmatrix}$ and $A^2 + xA + yI = O$. Find $x$ and $y$.`,
      r`$x = -6,\ y = 9$`,
      [[r`$x = 6,\ y = 9$`, r`$x$ is minus the trace.`], [r`$x = -6,\ y = -9$`, r`$y$ is the determinant with its own sign.`]],
      r`Trace $3 + 3$, determinant $9 - 0$.`
    )
  ),

  "cetdm-inverse-as-alpha-i-plus-beta-a": teaching(
    r`$A^{-1} = \dfrac{(\text{trace})I - A}{|A|}$.`,
    step(
      r`Start with $A^2 - tA + dI = O$ and multiply by $A^{-1}$. It becomes $A - tI + dA^{-1} = O$. So $A^{-1}$ comes out with no adjoint.`,
      r`$A^2 - 5A + 6I = O$. What is $A^{-1}$?`,
      r`$\dfrac{5I - A}{6}$`,
      [[r`$\dfrac{A - 5I}{6}$`, r`When $A - 5I$ crosses to the other side, its sign turns.`], [r`$5I - A$`, r`You still have 6 times the inverse.`]],
      r`$A - 5I + 6A^{-1} = O$.`
    ),
    step(
      r`So in $A^{-1} = \alpha I + \beta A$, $\alpha = \dfrac{t}{d}$ and $\beta = -\dfrac1d$. Here $t$ is the trace and $d$ the determinant.`,
      r`For $A = \begin{bmatrix} 1 & 2 \\ -1 & 4 \end{bmatrix}$, what are $\alpha$ and $\beta$?`,
      r`$\alpha = \dfrac56,\ \beta = -\dfrac16$`,
      [[r`$\alpha = \dfrac56,\ \beta = \dfrac16$`, r`$A$ is taken away, so its number is minus.`], [r`$\alpha = \dfrac16,\ \beta = -\dfrac56$`, r`The trace goes with $I$, not with $A$.`]],
      r`Trace $5$, determinant $4 - (-2)$.`
    ),
    step(
      r`Read the order in the question. In $A^{-1} = xA + yI$, $x$ sits with $A$, so $x = -\dfrac1d$ and $y = \dfrac{t}{d}$.`,
      r`$A = \begin{bmatrix} 2 & 1 \\ -3 & 2 \end{bmatrix}$ and $A^{-1} = xA + yI$. Find $(x, y)$.`,
      r`$\left(-\dfrac17, \dfrac47\right)$`,
      [[r`$\left(\dfrac47, -\dfrac17\right)$`, r`You swapped them. $x$ multiplies $A$.`], [r`$\left(\dfrac17, -\dfrac47\right)$`, r`Both signs are turned round.`]],
      r`Trace 4, determinant $4 + 3$.`
    ),
    step(
      r`For a 3 by 3, work out $A^2$ and fit $A^2 = pA + qI$: an entry off the diagonal gives $p$, then a diagonal entry gives $q$. Then multiply by $A^{-1}$.`,
      r`Row 1 of $A$ is $(1, 2, 2)$ and row 1 of $A^2$ is $(9, 8, 8)$, with $A^2 = pA + qI$. What is $A^{-1}$?`,
      r`$\dfrac{A - 4I}{5}$`,
      [[r`$\dfrac{4I - A}{5}$`, r`The term $pA$ starts on the right side. Check the sign after moving it.`], [r`$A - 4I$`, r`That is $5A^{-1}$. Divide by 5.`]],
      r`From the second entry, $8 = 2p$. From the first, $9 = p + q$. Then multiply the relation by $A^{-1}$.`
    )
  ),

  "cetdm-factored-matrix-polynomial-gives-the-inverse": teaching(
    r`Open the brackets, multiply by $A^{-1}$, and keep $A^{-1}$ on one side.`,
    step(
      r`A relation like $(A - 2I)(A - 4I) = O$ opens like ordinary algebra: $A^2 - 6A + 8I = O$. Do not decide $A = 2I$ or $4I$: two non-zero matrices can multiply to $O$.`,
      r`$(A - 3I)(A - 5I) = O$ opens to which?`,
      r`$A^2 - 8A + 15I = O$`,
      [[r`$A^2 - 8A - 15I = O$`, r`$(-3) \times (-5)$ is plus.`], [r`$A^2 - 2A + 15I = O$`, r`Both middle terms are minus, so add them.`]],
      r`Open it like $(x - 3)(x - 5)$.`
    ),
    step(
      r`Now multiply every term by $A^{-1}$. $A^2$ becomes $A$, $A$ becomes $I$, and $I$ becomes $A^{-1}$.`,
      r`$A^2 - A + I = O$. What is $A^{-1}$?`,
      r`$I - A$`,
      [[r`$A - I$`, r`Move $A - I$ across and both signs turn.`], [r`$A + I$`, r`Check the sign of each term after moving.`]],
      r`$A - I + A^{-1} = O$.`
    ),
    step(
      r`To invert $A + 3I$ when $A^2 - 4A + 3I = O$, pair it with $A - 7I$: the 7 is picked so that $3 - 7$ gives the $-4$ in front of $A$. As $A^2 - 4A = -3I$, $(A + 3I)(A - 7I)$ is $A^2 - 4A - 21I$, which is $-3I - 21I = -24I$.`,
      r`$A^2 - 3A + 2I = O$. What is $(A + I)(A - 4I)$?`,
      r`$-6I$`,
      [[r`$6I$`, r`Both parts are minus. Check the sign of $2I$ after moving it, and of $4I$.`], [r`$-2I$`, r`You stopped at $A^2 - 3A$. Take away the $4I$ too.`]],
      r`Open the brackets. Then use the relation to swap out $A^2 - 3A$.`
    ),
    step(
      r`Then divide by that number. If $(A + kI)(A - mI) = cI$, then $(A + kI)^{-1} = \dfrac{A - mI}{c}$. Keep the sign of $c$.`,
      r`$(A + I)(A - 4I) = -6I$. What is $(A + I)^{-1}$?`,
      r`$\dfrac{4I - A}{6}$`,
      [[r`$\dfrac{A - 4I}{6}$`, r`The number on the right is $-6$, not 6.`], [r`$4I - A$`, r`That is 6 times the inverse.`]],
      r`You want $A + I$ times something to give just $I$.`
    )
  ),

  "cetdm-powers-of-a-matrix-cycle": teaching(
    r`Multiply until you reach $I$ or a number times $I$. Then use the remainder of the power.`,
    step(
      r`High powers repeat. Multiply a few times and watch for $I$ or a multiple of it. For $A = \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$, $A^2 = -I$.`,
      r`What is $A^4$?`,
      r`$I$`,
      [[r`$-I$`, r`$A^4$ is $A^2$ times $A^2$: two minuses.`], [r`$A$`, r`Square $A^2$, which is $-I$.`]],
      r`$(-I)(-I)$.`
    ),
    step(
      r`Since $A^4 = I$, groups of four vanish. Only the remainder after dividing by 4 counts.`,
      r`For the same $A$, what is $A^{50}$?`,
      r`$-I$`,
      [[r`$I$`, r`50 is not a multiple of 4. Find the remainder.`], [r`$A$`, r`That would need a remainder of 1.`]],
      r`$50 = 4 \times 12 + 2$.`
    ),
    step(
      r`Sometimes the power first gives a number times $I$, like $A^3 = iI$. That is not $I$ yet. Go on until the number becomes 1.`,
      r`$A^3 = iI$. Which of these powers is $I$?`,
      r`$A^{12}$`,
      [[r`$A^{3}$`, r`$A^3$ is $iI$, not $I$.`], [r`$A^{6}$`, r`$A^6 = i^2 I$, which is $-I$.`]],
      r`$i^4 = 1$. How many groups of 3 do you need?`
    ),
    step(
      r`$\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$ turns the plane by $\theta$. So $A^n$ turns by $n\theta$, and $A^{-n}$ turns back by $n\theta$.`,
      r`$\theta = \dfrac{\pi}{4}$. What is $A^{-2}$?`,
      r`$\begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$`,
      [[r`$\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$`, r`That turns forward by $\frac{\pi}{2}$. The power is minus.`], [r`$\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$`, r`The turn is $-\frac{\pi}{2}$, not a full turn.`]],
      r`Put $-\dfrac{\pi}{2}$ in place of $\theta$.`
    )
  ),
};
