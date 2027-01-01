import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Trigonometry II: Sum-to-Product and Product Formulas. */
export const TEACH: TeachSet = {
  "cett2-sum-to-product": teaching(
    r`Sum to product uses the average angle and half the difference. $\cos C - \cos D$ has a minus in front.`,
    step(
      r`A sum of two sines can be made a product: $\sin C + \sin D = 2\sin\frac{C+D}{2}\cos\frac{C-D}{2}$. A difference: $\sin C - \sin D = 2\cos\frac{C+D}{2}\sin\frac{C-D}{2}$. Both use the average angle and half the difference.`,
      r`What is $\sin 75^\circ + \sin 15^\circ$?`,
      r`$\dfrac{\sqrt{6}}{2}$`,
      [[r`$1$`, r`You added the angles and took one sine. Sines do not add that way.`], [r`$\dfrac{\sqrt{2}}{2}$`, r`You used the form for a difference of sines. Here it is a sum.`]],
      r`It is $2\sin 45^\circ\cos 30^\circ$.`
    ),
    step(
      r`For cosines: $\cos C + \cos D = 2\cos\frac{C+D}{2}\cos\frac{C-D}{2}$. The difference $\cos C - \cos D$ gives two sines with a minus: $-2\sin\frac{C+D}{2}\sin\frac{C-D}{2}$.`,
      r`What is $\cos 75^\circ - \cos 15^\circ$?`,
      r`$-\dfrac{\sqrt{2}}{2}$`,
      [[r`$\dfrac{\sqrt{2}}{2}$`, r`The minus in front is lost. $\cos 75^\circ$ is smaller than $\cos 15^\circ$.`], [r`$-\dfrac{\sqrt{6}}{2}$`, r`The half difference is $30^\circ$, and it takes sin, not cos.`]],
      r`It is $-2\sin 45^\circ\sin 30^\circ$.`
    ),
    step(
      r`Divide $\sin A + \sin B$ by $\cos A + \cos B$. Make both into products. The common $\cos\frac{A-B}{2}$ cancels, leaving $t = \tan\frac{A+B}{2}$. Then $\sin(A+B) = \dfrac{2t}{1+t^2}$.`,
      r`$\sin A + \sin B = \frac{1}{2}$ and $\cos A + \cos B = 1$. What is $\sin(A+B)$?`,
      r`$\dfrac{4}{5}$`,
      [[r`$\dfrac{1}{2}$`, r`That is $\tan$ of half of $A+B$. One more step.`], [r`$\dfrac{4}{3}$`, r`You used a minus in the bottom. That gives $\tan$, not $\sin$.`]],
      r`Here $t = \frac{1}{2}$. Put it in $\frac{2t}{1+t^2}$.`
    ),
    step(
      r`For $3\sin\alpha = 5\sin\beta$, $\frac{\sin\alpha}{\sin\beta} = \frac{5}{3}$. So $\frac{\sin\alpha+\sin\beta}{\sin\alpha-\sin\beta} = \frac{5+3}{5-3} = 4$. Made into products, the left side is $\tan\frac{\alpha+\beta}{2} \div \tan\frac{\alpha-\beta}{2}$.`,
      r`$2\sin\alpha = 3\sin\beta$. What is $\tan\frac{\alpha+\beta}{2} \div \tan\frac{\alpha-\beta}{2}$?`,
      r`5`,
      [[r`$-5$`, r`You turned the sines the wrong way. Which sine is bigger here?`], [r`$\dfrac{3}{2}$`, r`That is only the ratio of the sines. Add and subtract the top and bottom.`]],
      r`First write the ratio $\frac{\sin\alpha}{\sin\beta}$, then do $\frac{\text{top}+\text{bottom}}{\text{top}-\text{bottom}}$.`
    )
  ),

  "cett2-product-formulas": teaching(
    r`A product of two ratios becomes a sum of two. A difference of squares becomes a product.`,
    step(
      r`Read the formulas backwards to turn a product into a sum. $2\sin A\cos B = \sin(A+B) + \sin(A-B)$.`,
      r`What is $2\sin 45^\circ\cos 15^\circ$?`,
      r`$\dfrac{\sqrt{3}+1}{2}$`,
      [[r`$\dfrac{\sqrt{3}-1}{2}$`, r`There is a plus between the two sines here.`], [r`$\dfrac{\sqrt{3}}{2}$`, r`You took only the sum angle. There is a second sine.`]],
      r`Add the two angles, then subtract them.`
    ),
    step(
      r`Two cosines: $2\cos A\cos B = \cos(A-B) + \cos(A+B)$. Two sines take a minus: $2\sin A\sin B = \cos(A-B) - \cos(A+B)$.`,
      r`What is $2\sin 2x\sin x$?`,
      r`$\cos x - \cos 3x$`,
      [[r`$\cos 3x - \cos x$`, r`The order is turned. The difference angle comes first.`], [r`$\cos x + \cos 3x$`, r`That is for two cosines. Two sines take a minus.`]],
      r`$A - B = x$ and $A + B = 3x$.`
    ),
    step(
      r`Differences of squares: $\sin^2 A - \sin^2 B = \sin(A+B)\sin(A-B)$, and $\cos^2 A - \sin^2 B = \cos(A+B)\cos(A-B)$.`,
      r`What is $\sin^2 50^\circ - \sin^2 10^\circ$?`,
      r`$\dfrac{\sqrt{3}}{2}\sin 40^\circ$`,
      [[r`$\sin^2 40^\circ$`, r`You subtracted the angles before squaring. That is not how squares work.`], [r`$\dfrac{1}{2}\cos 40^\circ$`, r`That is the cosine version. Sine squares give two sines.`]],
      r`$A + B = 60^\circ$ and $A - B = 40^\circ$.`
    ),
    step(
      r`After the product becomes a sum, use the double angle formulas if only $\cos A$ is given. Here $\cos 2A = 2\cos^2 A - 1$.`,
      r`$\cos A = \frac{3}{4}$. What is $2\sin\frac{A}{2}\sin\frac{3A}{2}$?`,
      r`$\dfrac{5}{8}$`,
      [[r`$\dfrac{7}{8}$`, r`Two sines take a minus between the two cosines.`], [r`$-\dfrac{3}{4}$`, r`$\cos 2A$ is not twice $\cos A$. Use the square formula.`]],
      r`It is $\cos A - \cos 2A$.`
    )
  ),
};
