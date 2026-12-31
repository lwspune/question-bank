import { areas, columns, numberLine, numbers, squares } from "../figures";
import { bars, withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
/** The terms as columns. */
const steps = (...values: number[]) => columns(...values.map((v, i): [string, [number, string][]] => [`${i + 1}`, [[v, `${v}`]]]));
/** Boxes of terms; the two that stay after cancelling are marked. */
const ends = (list: string[]) => numbers(list, (_, i) => i === 0 || i === list.length - 1);
/** A rectangle and the square with the same area: the side of the square is the GM. */
const gm = () => areas([["", 16, 4, "16", "4"], ["", 8, 8, "8", "8"]], "true shape");
/** The three means of 4 and 16 on one line. */
const means = () => numberLine(0, 18, [6.4, "HM"], [8, "GM"], [10, "AM"]);
/** A GP written as powers of one number. */
const powers = () => squares({ across: ["1", "2", "3", "4", "5"], down: ["power"], inside: (a) => `${a + 1}`, shade: (a) => a === 2 });

/** CDS Sequence and Series. From /notes/cds-maths/sequences and the past questions. */
export const CDS_SEQUENCES = chapter(
  { exam: "CDS", subject: "Elementary Mathematics", chapter: "Sequence and Series", slug: "cds-sequences" },
  [
    {
      title: "Sums, means and cancelling series",
      goal: "Add an AP or GP, use AM, GM and HM, and cancel a long sum down to its ends.",
      recall: [
        ask("Next term", "3, 7, 11, 15. What comes next?", "19, because 4 is added each time.", undefined, after(steps(3, 7, 11, 15, 19))),
        ask("Times", "2, 6, 18. What comes next?", "54, because each is 3 times the last.", undefined, after(steps(2, 6, 18, 54))),
      ],
      basic: [
        ask("Pair the ends", "Add 1 to 10. Pair 1 with 10, 2 with 9, and so on.", "5 pairs of 11, so 55.", undefined, after(numbers(["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], (_, i) => i === 0 || i === 9, 10))),
        idea("Sum of an AP", r`S_n = \frac n2 (a + l) \qquad a_n = a + (n-1)d`, ["a is the first term, l the last, n the number of terms.", r`First n squares: $\frac{n(n+1)(2n+1)}{6}$.`, r`First n cubes: $\left(\frac{n(n+1)}{2}\right)^2$.`], steps(3, 7, 11, 15, 19)),
        q("2445d4e9-caef-4624-a205-972a587ddc98", after(steps(36, 33, 30, 27, 24, 21)), { trap: "Do not go on into negative terms. They make the sum smaller.", faster: "36 down to 0 is 13 terms, average 18: 234." }),
        q("adc21937-6d37-4492-afb9-d1995c083fa0", after(bars(["cubes", [[3025, "3025"]]], ["squares", [[385, ""], [2640, "2640"]]])), { faster: "55² = 3025 and 10 × 11 × 21 ÷ 6 = 385." }),
      ],
      build: [
        ask("Same area", "A rectangle is 16 by 4. What square has the same area?", "Side 8.", undefined, after(gm())),
        idea("Three means of two numbers", r`A = \frac{a+b}{2} \quad G = \sqrt{ab} \quad H = \frac{2ab}{a+b}`, [r`$G^2 = A \times H$.`, "For different positive numbers: A > G > H.", "GM squared is the product."], means()),
        q("5c2cf7b3-57a5-464e-9e01-8ffa8a95eb24", after(gm()), { faster: "Sum 20 and product 64: 16 and 4.", trap: "The GM is 8, so the product is 64, not 8." }),
        q("bc3f3277-00fd-4516-b12b-69b747a58dc8", { faster: r`$A = G^2 \div H = 144 \div 10$.` }),
        q("70ab575b-85f4-4c0e-8ecc-3d4e5c31b3b0", after(numberLine(0, 44, [8, "8"], [32, "32"])), { trap: "GM is 20% below AM: GM is 16, not 4.", faster: "AM 20, GM 16: half the gap is 12 (20² − 16² = 144)." }),
        q("a348dee6-c78d-4aac-a269-699a8d7d2c70", { faster: "Try P = 1, Q = 3: H = 1.5, and 1.5/1 + 1.5/3 = 2." }),
      ],
      exam: [
        ask("Middle of a GP", "3, 9, 27. What is their GM?", "9, the middle term.", undefined, after(squares({ across: ["3¹", "3²", "3³"], down: ["term"], inside: (a) => `${3 ** (a + 1)}`, shade: (a) => a === 1 }))),
        idea("GM of a GP", r`\text{GM of } 2^1, \ldots, 2^5 = 2^3`, ["With an odd number of terms, the GM of a GP is the middle term.", "Average the powers.", "For many terms, work with the powers."], powers()),
        q("9f1a0670-7260-4fd5-9c79-2e2a125fb024", { faster: "The middle term of 7 is the 4th: 81." }),
        q("4655b100-425c-4647-9f22-822cee2820ac", { faster: r`P has n terms and Q has 2n terms, so weigh them 1 : 2: $P^{1/3}Q^{2/3}$.` }),
        idea("Long sums that cancel", r`\frac{1}{n(n+1)} = \frac1n - \frac1{n+1}`, ["Split each term into two.", "Neighbours cancel.", "Only the two ends stay."], ends(["1", "−1/2", "1/2", "−1/3", "1/3", "−1/4"])),
        q("401abfa6-fadb-43f1-af94-be52d0e3665b", after(ends(["1", "…", "−1/100"])), { faster: r`Sum is $1 - \frac{1}{n+1}$, so $n + 1 = 100$.` }),
        q("f0446675-0bac-4499-83bb-68c1d97b389f", after(ends(["1", "−1/4", "1/4", "−1/9", "…", "0"])), { trap: "The top 3 is (n+1)² − n². So each term splits." }),
        challenge("57b389ed-60a4-47bf-880a-62b68b8d9cd3", { faster: "One term, with 2 in place of 2008: the sum is 1.5 = 2 − 1/2. Only the first option fits." }),
      ],
      close: [
        wrong("Product from GM", "GM is 8, so the product is 8", "The product is 8² = 64.", gm()),
        recap("AP sum: half n times first plus last.", "G² = A × H.", "GM of a GP: the middle one.", "Long sums: split, cancel, keep the ends."),
        ...homework("e2e04016-0cdd-41f8-a118-7fb79669120f", "de70d7c2-f269-4fb3-9bf9-561e9ae381d7", "ad8aa642-9dfe-40f1-81c2-de76feca4119", "e6bc25c8-ffa4-4c26-9b2f-3ebc34d86aed", "df977cfc-de0e-4c61-b67f-fcdde644ef39"),
      ],
    },
  ],
);
