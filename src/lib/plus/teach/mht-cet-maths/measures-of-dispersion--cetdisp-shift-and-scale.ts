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
      draw("The same values, moved along", { A: [2, 2], B: [4, 2], C: [6, 2], D: [12, 0], E: [14, 0], F: [16, 0] }, [side("A", "C", undefined, false), side("D", "F", undefined, false), side("A", "D"), side("B", "E"), side("C", "F")], { A: "2", B: "4", C: "6", D: "12", E: "14", F: "16" })
    ),
    step(
      r`A question may ask for both at once. Take the mean and the variance one at a time.`,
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
      r`Mean 8, standard deviation 2. Each value is multiplied by 5. What are the new mean and SD?`,
      r`40 and 10`,
      [[r`40 and 2`, r`The gaps are stretched too, so the SD changes.`], [r`13 and 7`, r`You added 5. The values are multiplied by 5.`]],
      r`Each value is 5 times as big. So is each gap between values.`
    ),
    step(
      r`Variance is the square of the SD. So it is multiplied by the square of the number, $3^2 = 9$.`,
      r`The variance is 6. Each value is multiplied by 5. What is the new variance?`,
      r`150`,
      [[r`30`, r`Variance takes the square of 5, not 5.`], [r`6`, r`Multiplying stretches the spread, so it does change.`]],
      r`The SD grows 5 times. The variance is the SD squared.`
    ),
    step(
      r`Call the multiplier $\lambda$. A minus $\lambda$ flips the values, but a spread is never negative. The SD uses $|\lambda|$, the number without its sign. The variance uses $\lambda^2$.`,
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
      r`Each old value $x$ becomes $y = px - q$. Write $\bar{x}$ for the old mean and $\sigma$ for the old SD. The new mean is $p\bar{x} - q$. The SD sees only the multiply: it is $|p|\sigma$.`,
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
      r`The SD gives two values of $p$. Find $q$ for each. Keep the $q$ that is not 0.`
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
      r`Mean 10 and variance 4. What is the mean of $(x - 6)^2$?`,
      r`20`,
      [[r`8`, r`Square the gap between the mean and 6 before you add.`], [r`104`, r`That is the mean of $x^2$. Use the gap $10 - 6$.`]],
      r`$4 + (10 - 6)^2$.`
    ),
    step(
      r`$\sigma^2$ is fixed, and $(\bar{x} - k)^2$ is never negative. So the sum is smallest when that bracket is 0.`,
      r`Mean 12 and variance 5. Which $k$ makes the mean of $(x - k)^2$ smallest?`,
      r`12`,
      [[r`0`, r`Then the bracket is $12^2$, which is large.`], [r`5`, r`5 is the variance. Look at the bracket $12 - k$.`]],
      r`Make $(12 - k)^2$ as small as you can.`
    ),
    step(
      r`A CET form: $b = a + c$, and the SD of $a+2$, $b+2$, $c+2$ is $d$. Adding 2 keeps the spread, so $d$ is the SD of $a$, $b$, $c$. Since $a + c = b$, their sum is $2b$ and their mean is $\frac{2b}{3}$. So $d^2 = \frac{a^2+b^2+c^2}{3} - \frac{4b^2}{9}$.`,
      r`Multiply every term by 9. What do you get?`,
      r`$9d^2 = 3(a^2 + c^2) - b^2$`,
      [[r`$9d^2 = 3(a^2 + c^2) - 4b^2$`, r`There is also a $3b^2$ from the first fraction. Add it to $-4b^2$.`], [r`$9d^2 = a^2 + b^2 + c^2 - 4b^2$`, r`9 divided by 3 is 3. The first fraction becomes 3 times the squares.`]],
      r`The first part becomes $3a^2 + 3b^2 + 3c^2$. The second becomes $4b^2$.`
    )
  ),
};
