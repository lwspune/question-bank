import { areas, numberLine } from "../figures";
import { withAnswer as after } from "../pictures";
import { gaps, spread } from "../statisticsFigures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
const r5 = Math.sqrt(5);
/** Ten values: five of one and five of the other. */
const five = (a: number, b: number) => [...Array<number>(5).fill(a), ...Array<number>(5).fill(b)];

/** MHT-CET Maths, Measures of Dispersion. From the notes chapter and the past questions. */
export const CET_MATHS_MEASURES_OF_DISPERSION = chapter(
  { exam: "MHT-CET", subject: "Maths", chapter: "Measures of Dispersion", slug: "cet-maths-measures-of-dispersion" },
  [
    {
      title: "Variance: shift, scale and missing values",
      goal: "See how spread changes, and find a missing number from the mean and variance.",
      recall: [
        ask("Gaps from the mean", "For 2, 4, 9: how far is each value from the mean?", "Mean 5. The gaps are 3, 1 and 4.", undefined, after(gaps([2, 4, 9]))),
        ask("Square, then average", "What is the variance of 2, 4, 9?", r`$\frac{9 + 1 + 16}{3} = \frac{26}{3}$.`, "Variance is the mean of the squared gaps."),
      ],
      basic: [
        ask("Slide them all", "Add 10 to each of 2, 4, 6. What happens to the mean? To the spread?", "Mean goes from 4 to 14. The spread does not change.", "Every gap from the mean stays the same.", after(spread(["x", [2, 4, 6]], ["x + 10", [12, 14, 16]]))),
        idea("Shift and scale", r`\operatorname{Var}(\lambda x + c) = \lambda^2 \operatorname{Var}(x)`, ["Adding c moves the mean only.", "Multiplying by λ multiplies every gap by λ.", r`So SD $\times |\lambda|$, variance $\times \lambda^2$.`], spread(["x", [1, 2, 3]], ["3x", [3, 6, 9]])),
        q("94075bf2-3f24-4f3c-a1cb-68b71fc58664", { trap: "48 is 16 × 3. The gaps are squared, so multiply by 9." }, after(spread(["x", [4, 4, 4, 12, 12, 12]], ["3x", [12, 12, 12, 36, 36, 36]]))),
        q("a7138317-5869-46e7-bf63-26842bbbb8e0", { faster: r`Ignore the $+ 8$. Just $3^2 \times 5$.` }, after(areas([["5", r5, r5, "√5", "√5"], ["45", 3 * r5, 3 * r5, "3√5", "3√5"]], "true shape"))),
      ],
      build: [
        ask("A small series", "Find the variance of 1, 2, 3, 4, 5.", r`Mean 3. $\frac{4 + 1 + 0 + 1 + 4}{5} = 2$.`, r`Check: $\frac{5^2 - 1}{12} = 2$.`, after(gaps([1, 2, 3, 4, 5]))),
        idea("Two formulas", r`\sigma^2 = \frac{\sum x^2}{n} - \bar x^2`, [r`Backwards: $\sum x^2 = n(\sigma^2 + \bar x^2)$.`, r`First $n$ naturals: $\sigma^2 = \frac{n^2 - 1}{12}$.`, r`Evens are double, so 4 times: $\sigma^2 = \frac{n^2 - 1}{3}$.`], spread(["1 to 5", [1, 2, 3, 4, 5]], ["evens", [2, 4, 6, 8, 10]])),
        q("c2129ad2-d93b-41f8-b71e-cafba789d613", { faster: r`Evens: $\frac{n^2 - 1}{3}$ with $n = 50$, so $\frac{2499}{3} = 833$.` }),
        q("b8843c6f-9e6c-4384-af93-cd6b0471f70f", { trap: "4 is the variance. The question asks for the SD." }, after(numberLine(0, 6, [2, "a = 2"], [3, "mean 3"], [5, "3 + SD"]))),
      ],
      exam: [
        idea("Two missing values", r`xy = \frac{(x+y)^2 - (x^2+y^2)}{2}`, [r`The mean gives $x + y$.`, r`The variance gives $\sum x^2$, so $x^2 + y^2$.`, "Keep n in the bottom, not n − 1."]),
        q("f7d8726a-bcc2-4a32-96c2-ab9b1c9ef75c", { trap: "5, 9 and 4, 10 also add to 14. Only the squares pick 6, 8." }, after(gaps([2, 4, 10, 12, 14, 6, 8]))),
        q("0543be02-ca7a-4a8c-bc4b-a415e0a47725", { faster: r`3, 5, 7 already average 5, so $a, b = 5 \pm t$. Squared gaps: $8 + 2t^2 = 20$, so $t^2 = 6$ and $ab = 25 - 6 = 19$.` }, after(gaps([3, 5, 7, 7.45, 2.55]))),
        q("783bd935-6945-4409-b7a7-67b0207e799b", { faster: r`Mean of $(x - k)^2 = \sigma^2 + (\bar x - k)^2 = 256 + 121$.` }, after(areas([["256", 16, 16, "16", "16"], ["121", 11, 11, "11", "11"]], "true shape"))),
        challenge("d30259d8-9d74-4cfa-8221-e147c48f0065", { trap: r`The SD gives only $|p| = \frac12$. $p = \frac12$ makes $q = 0$, so $p = -\frac12$.` }, after(spread(["x", five(18, 22)], ["new", five(11, 9)]))),
      ],
      close: [
        wrong("Variance scaled like the mean", "Each value × 3, so variance 16 becomes 48.", r`Variance $\times 3^2$: $16 \times 9 = 144$.`, spread(["x", [4, 12]], ["3x", [12, 36]])),
        recap("Adding a number: spread stays.", "Multiplying by λ: variance × λ².", "Mean of squares − square of mean.", "Missing pair: sum first, then squares."),
        ...homework("f6a9da66-b29d-42e0-bdee-c1609794f91f", "cc57da0b-a816-4864-9468-9ce2f720f910", "5bc20dc8-1416-43d1-b0bc-d99e52fd1809", "7b70efb6-792c-47eb-a80b-6c9ee1a6731f", "ab6c732d-ff42-490a-a39a-d5d48ecc490e", "4f2f8b14-d386-4093-b384-8e80365ec22c"),
      ],
    },
  ]
);
