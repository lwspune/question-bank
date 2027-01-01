import { step, teaching } from "../core";
import { draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Measures of Dispersion: Shift and Scale. */
export const TEACH: TeachSet = {
  "cetdisp-adding-a-constant": teaching(
    r`Add a number: the mean moves by it. The spread stays.`,
    step(
      r`Add the same number to every value and the centre moves with them. Marks 2, 4, 6 with 10 added become 12, 14, 16. The mean goes up by 10.`,
      r`12 values have mean 25. Each is made 5 less. What is the new mean?`,
      r`20`,
      [[r`25`, r`Every value moved, so the centre moves too.`], [r`30`, r`The values went down, not up.`]],
      r`Every value drops by 5. So does the middle.`
    ),
    step(
      r`The gaps between the values stay the same, and the spread is made of gaps. So the variance and the standard deviation do not change.`,
      r`The variance is 6. Each value is increased by 8. What is the new variance?`,
      r`6`,
      [[r`14`, r`You added the 8 to the variance. Adding moves only the centre.`], [r`48`, r`Adding does not multiply the spread.`]],
      r`Do the gaps between values change?`,
      draw("The same values, moved along", { A: [1, 1], B: [2, 1], C: [4, 1], D: [6, 0], E: [7, 0], F: [9, 0] }, [side("A", "C", undefined, false), side("D", "F", undefined, false), side("A", "D"), side("C", "F")])
    ),
    step(
      r`So when you see "each increased" or "each decreased", change the mean only.`,
      r`Mean 12 and variance 9. Each value is decreased by 2. What are the new mean and variance?`,
      r`10 and 9`,
      [[r`10 and 7`, r`The 2 does not come off the variance.`], [r`12 and 9`, r`The values moved, so the mean moves.`]],
      r`One of the two changes. Which one is about the centre?`
    )
  ),

  "cetdisp-multiplying-by-a-constant": teaching(
    r`Times $\lambda$: mean times $\lambda$, SD times $|\lambda|$, variance times $\lambda^2$.`,
    step(
      r`Multiply every value by 3 and every gap becomes 3 times wider. So the mean and the standard deviation are both multiplied by 3.`,
      r`Mean 8, standard deviation 2. Each value is multiplied by 3. What are the new mean and SD?`,
      r`24 and 6`,
      [[r`24 and 2`, r`The gaps are stretched too, so the SD changes.`], [r`11 and 5`, r`Multiply by 3. Do not add 3.`]],
      r`Both are multiplied by 3.`
    ),
    step(
      r`Variance is the square of the SD. So it is multiplied by the square of the number, $3^2 = 9$.`,
      r`The variance is 16. Each value is multiplied by 3. What is the new variance?`,
      r`144`,
      [[r`48`, r`Variance takes the square of 3, not 3.`], [r`16`, r`Multiplying stretches the spread, so it does change.`]],
      r`Multiply 16 by $3^2$.`
    ),
    step(
      r`A minus number turns the values round, but a spread is never negative. The SD uses the size $|\lambda|$, and the variance uses $\lambda^2$.`,
      r`The variance is 5. Each value is multiplied by $-2$. What is the new variance?`,
      r`20`,
      [[r`$-20$`, r`A variance is never negative.`], [r`10`, r`Use the square of $-2$.`]],
      r`$(-2)^2 = 4$.`
    ),
    step(
      r`For "multiply and then add", only the multiply touches the variance. The adding moves only the centre.`,
      r`The variance is 5. Each value is multiplied by 3, then 8 is added. What is the new variance?`,
      r`45`,
      [[r`53`, r`You added 8 to the variance. Adding changes nothing here.`], [r`23`, r`Use $3^2$, and leave the 8 out.`]],
      r`$3^2 \times 5$.`
    )
  ),

  "cetdisp-combined-transformation-solve-for-parameters": teaching(
    r`New mean $= p\bar{x} - q$ and new SD $= |p|\sigma$. The SD gives two values of $p$. Check both.`,
    step(
      r`If $y = px - q$, the mean follows the rule all the way: $p\bar{x} - q$. The SD sees only the multiply: $|p|\sigma$.`,
      r`Mean 10 and SD 3. For $y = 2x - 4$, what are the new mean and SD?`,
      r`16 and 6`,
      [[r`16 and 2`, r`The 4 moves the values but not the spread.`], [r`20 and 6`, r`The mean must still lose the 4.`]],
      r`Mean: $2 \times 10 - 4$. SD: $2 \times 3$.`
    ),
    step(
      r`Going backwards, the SD tells only the size of $p$. So there are two choices, one plus and one minus.`,
      r`The old SD is 4 and the new SD is 2. What can $p$ be?`,
      r`$\pm\frac{1}{2}$`,
      [[r`$\frac{1}{2}$ only`, r`A minus $p$ gives the same SD too.`], [r`$\pm 2$`, r`The spread became smaller, so $p$ is less than 1 in size.`]],
      r`$|p| \times 4 = 2$.`
    ),
    step(
      r`Then use the mean with each $p$. Often the question says $q \neq 0$, and that throws away one of them.`,
      r`Mean 8, SD 2. $y = px - q$ has mean 4 and SD 1, with $q \neq 0$. What is $q$?`,
      r`$-8$`,
      [[r`0`, r`That is not allowed here. Try the other sign of $p$.`], [r`8`, r`Put $p$ in $8p - q = 4$ and watch the signs.`]],
      r`$p = -\frac{1}{2}$ gives $-4 - q = 4$.`
    ),
    step(
      r`Read the order. $px - q$ takes $q$ away after multiplying, but $p(x - q)$ takes it away first. The SD is the same either way.`,
      r`Mean 5. What is the mean of $y = 2(x - 1)$?`,
      r`8`,
      [[r`9`, r`That is $2x - 1$. The bracket is done first.`], [r`4`, r`You only took the 1 away. Now multiply by 2.`]],
      r`$2 \times (5 - 1)$.`
    )
  ),

  "cetdisp-mean-of-shifted-squares": teaching(
    r`Mean of $(x - k)^2$ is $\sigma^2 + (\bar{x} - k)^2$.`,
    step(
      r`The mean of the squares is not the variance. It is $\sigma^2 + \bar{x}^2$, the variance plus the square of the mean.`,
      r`Mean 3 and variance 4. What is the mean of $x^2$?`,
      r`13`,
      [[r`4`, r`That is only the variance. Add the square of the mean.`], [r`7`, r`Square the 3 before you add.`]],
      r`$4 + 3^2$.`
    ),
    step(
      r`Subtracting $k$ shifts the mean to $\bar{x} - k$ and keeps the variance. So the mean of $(x - k)^2$ is $\sigma^2 + (\bar{x} - k)^2$.`,
      r`Mean 10 and variance 4. What is the mean of $(x - 7)^2$?`,
      r`13`,
      [[r`7`, r`Square the gap between the mean and 7.`], [r`104`, r`That is the mean of $x^2$. Use the gap $10 - 7$.`]],
      r`$4 + (10 - 7)^2$.`
    ),
    step(
      r`$\sigma^2$ is fixed, and $(\bar{x} - k)^2$ is never negative. So the sum is smallest when that bracket is 0.`,
      r`Mean 12 and variance 5. Which $k$ makes the mean of $(x - k)^2$ smallest?`,
      r`12`,
      [[r`0`, r`Then the bracket is $12^2$, which is large.`], [r`5`, r`5 is the spread. Look at the bracket $12 - k$.`]],
      r`Make $(12 - k)^2$ as small as you can.`
    ),
    step(
      r`A CET twist: three numbers $a$, $b$, $c$ with $b = a + c$. Their sum is $a + b + c = 2b$. So the mean is $\frac{2b}{3}$.`,
      r`$b = a + c$ and $b = 9$. What is the mean of $a$, $b$, $c$?`,
      r`6`,
      [[r`3`, r`The other two add to 9 as well. Count them.`], [r`18`, r`That is the sum. Divide by 3.`]],
      r`$a + b + c$ is $9 + 9$.`
    )
  ),
};
