import { box, columns, figure, numbers, squareCut, squares, words } from "../figures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
/** Boxes in a row, some of them marked. */
const boxes = (list: string[], ...at: number[]) => numbers(list, (_, i) => at.includes(i));
/** The coefficients of (1 + x)^n as columns. */
const row = (...values: number[]) => columns(...values.map((v, i): [string, [number, string][]] => [`${i}`, [[v, `${v}`]]]));
/** Pascal's triangle up to row n: each number is the sum of the two above. `mark` picks the boxes to shade. */
const pascal = (n: number, mark: (row: number, at: number) => boolean = () => false) => {
  const choose = (a: number, b: number): number => (b === 0 || b === a ? 1 : choose(a - 1, b - 1) + choose(a - 1, b));
  return figure(
    `Pascal's triangle, rows 0 to ${n}.`,
    8 + 34 * (n + 1),
    Array.from({ length: n + 1 }, (_, i) =>
      Array.from({ length: i + 1 }, (_, k) => {
        const [x, y] = [280 - (i + 1) * 28 + k * 56, 4 + i * 34];
        return [box(x + 2, y, 52, 32, mark(i, k) ? { fill: 0, step: Math.min(i + 1, 8) } : {}), words(x + 28, y + 16, `${choose(i, k)}`)];
      }).flat(),
    ).flat(),
  );
};

/** NDA Binomial Theorem. From /notes/nda-maths/binomial-theorem and the past questions. */
export const NDA_BINOMIAL_THEOREM = chapter(
  { exam: "NDA", subject: "Mathematics", chapter: "Binomial Theorem", slug: "nda-binomial-theorem" },
  [
    {
      title: "The general term and counting terms",
      goal: "Write any term of an expansion, count the terms, and find the middle and x-free terms.",
      recall: [
        ask("Square", r`Expand $(a+b)^2$.`, r`$a^2 + 2ab + b^2$.`, undefined, after(squareCut(5, 3, "sum"))),
        ask("Next row", "Pascal rows: 1; 1 1; 1 2 1; 1 3 3 1. What comes next?", "1 4 6 4 1.", undefined, after(pascal(4, (i) => i === 4))),
      ],
      basic: [
        ask("How many terms?", r`How many terms does $(x+y)^3$ have?`, "4.", r`$x^3 + 3x^2y + 3xy^2 + y^3$.`, after(pascal(3, (i) => i === 3))),
        idea("The general term", r`T_{r+1} = {}^nC_r\, a^{n-r} b^{r}`, ["There are n + 1 terms.", "The powers of a and b always add to n.", "Term number r + 1 uses r."], pascal(5)),
        q("12830fcb-e665-4fad-b010-810e5ec40c1a", after(boxes(["a²/b²", "b²/a²", "2"])), { faster: r`It is $\left(\frac ab + \frac ba\right)^{42}$, so there are 43 terms.`, trap: "The power 21 doubles to 42 once you see the square." }),
        q("2ebd9095-e61c-4388-a49d-5743a558605b", after(boxes(["11 terms", "11 terms", "1 shared"], 2)), { trap: "Both expansions have the constant 1. Count it once." }),
        q("f3948108-03e2-4c2f-ac3f-79afea1af7e3", { trap: r`It is $\left(x + \frac1x\right)^8$: 9 terms, not 5.` }),
      ],
      build: [
        ask("Middle term", r`What is the middle term of $(1+x)^4$?`, r`$6x^2$.`, "The middle of 5 terms is the 3rd.", after(row(1, 4, 6, 4, 1))),
        idea("Middle and x-free", r`n \text{ even: } T_{\frac n2 + 1} \qquad \text{x-free: exponent of } x = 0`, ["Odd n has two middle terms.", "Gather all the powers of x, then set the power."], row(1, 6, 15, 20, 15, 6, 1)),
        q("dcd1ed07-3dff-41b2-bae3-fa74a538e03b", { faster: r`It is $(1+2x)^{10}$, so the middle is $C(10,5) \times 2^5$.` }),
        q("6e5640e9-6720-4e42-9c8f-9d13a3bd3b31", after(squares({ across: ["r=8"], down: ["2/x²", "√x"], inside: (_, d) => (d ? "x⁴" : "x⁻⁴") })), { trap: "The minus sign goes to the even power 8, so the term is positive." }),
        q("16450947-9218-45cd-aafc-c4a0e9861dae", { faster: "Test an option: k = 3 or −3 gives 45 × 9 = 405." }),
      ],
      exam: [
        ask("From the end", r`In $(x+y)^6$, which term from the start is 3rd from the end?`, "The 5th term.", r`7 terms: $7 - 3 + 1 = 5$.`, after(boxes(["1", "2", "3", "4", "5", "6", "7"], 4))),
        q("28eaaa7b-41df-455e-ada8-d75b2ccd75c4", after(boxes(["1", "…", "n+1", "…", "2n+1"], 2)), { faster: "2n + 1 terms: the (n+1)th from the end is the middle one." }),
        q("69af5ec2-f660-4a8c-8381-3337c43aa29c", after(row(1, 2, 1)), { faster: "Take n = 1: α = 2 and β = γ = 1." }),
        challenge("cb7a8ff5-13fe-4c2d-b023-8f731c327e4a", { trap: r`The bracket is $-\frac{(x^2-1)^2}{x^2}$. The minus stays for the power −5.` }),
      ],
      close: [
        wrong("Term number and r", r`The 4th term uses $r = 4$`, r`The 4th term uses $r = 3$.`, boxes(["r=0", "r=1", "r=2", "r=3"], 3)),
        recap("n + 1 terms.", "Simplify before counting.", "Middle term: half of n.", "x-free: set the power of x to 0."),
        ...homework("73d2f6c0-2090-4ece-82d8-4af328aa74cc", "85013f17-2c75-4251-bf43-76bf8da37b74", "d29f8f11-6143-47d0-abf2-5d74de5dd820", "6ed81164-db5f-41bf-a6b6-0ae42602fa5b", "a1603aef-f650-46e1-b24c-8aae9928fbe3", "c8495f6e-0df0-4d41-9875-8fb178181526"),
      ],
    },
    {
      title: "Greatest, equal and given coefficients",
      goal: "Find the largest coefficient, use C(n, a) = C(n, b), and find an unknown from a term.",
      recall: [
        ask("Symmetry", r`$C(8,3) = C(8,?)$`, "C(8,5).", r`$C(n,r) = C(n,n-r)$.`, after(row(1, 8, 28, 56, 70, 56, 28, 8, 1))),
        ask("Largest", "Which is the largest number in row 6 of Pascal's triangle?", "20, in the middle.", undefined, after(pascal(6, (i, k) => i === 6 && k === 3))),
      ],
      basic: [
        ask("Which term?", r`In $(1+x)^{10}$, which term has the biggest coefficient?`, "The 6th, C(10,5) = 252.", undefined, after(row(1, 10, 45, 120, 210, 252, 210, 120, 45, 10, 1))),
        idea("Greatest and equal", r`\max {}^nC_r: r = \tfrac n2 \qquad {}^nC_a = {}^nC_b \Rightarrow a = b \text{ or } a+b = n`, ["Even n: one biggest. Odd n: two equal ones.", r`The sum of all coefficients is $2^n$.`], row(1, 7, 21, 35, 35, 21, 7, 1)),
        q("7fc8e9b7-d6f4-467a-9dd2-54c891d3f348", after(row(1, 8, 28, 56, 70, 56, 28, 8, 1)), { faster: r`$2^n = 256$ gives $n = 8$. The middle is the 5th.` }),
        q("2906ac99-772e-4d03-b1b4-d562a39173af", after(row(1, 10, 45, 120, 210, 252, 210, 120, 45, 10, 1)), { faster: "11 terms: the 6th is the middle, and 3rd matches 9th." }),
        q("6092204b-7fd1-4c6d-921f-16bc273a2263", { trap: "r = 1 also works, and the question leaves it out.", faster: r`$C(43,2r) = C(43,r+1)$ so $2r + r + 1 = 43$.` }),
      ],
      build: [
        ask("Find n", r`The coefficient of $x$ in $(1+x)^n$ is 7. What is $n$?`, "7.", r`$C(n,1) = n$.`, after(row(1, 7))),
        idea("Given a term", r`T_{r+1} = \text{what is given}`, ["Write the general term.", "Compare the power of x first, then the number.", "Two given coefficients: divide them."]),
        q("5529b2ba-a00e-4c46-b3bb-ce47b792a6c4", { faster: "The middle term has x to the power n: n = 10." }),
        q("884a3807-cc5a-4d55-b700-6445a8d40233", after(boxes(["mx", "1/x", "n=6"], 2)), { trap: "The term has no x, so the power n − 6 is 0." }),
        q("cbe29c71-42e9-4c62-b709-1d4bd7f1c7dc", { faster: "Try x = 10: log is 1, so 56 × 100 = 5600." }),
      ],
      exam: [
        ask("Two terms cancel", r`$(x-y)^2$: the last two terms add to 0. What is $x/y$?`, "1/2.", r`$-2xy + y^2 = 0$ gives $y = 2x$.`, after(squares({ across: ["2nd", "3rd"], down: ["term"], inside: (a) => (a ? "y²" : "−2xy") }))),
        q("e67d2787-63ce-4c76-a955-8413cd9f7581", { faster: r`Take $n = 5$: $5xy^4 - y^5 = 0$, so $\frac xy = \frac15$.` }),
        q("c9e905b5-2e60-4379-997c-bc57cab8f57a", { faster: r`It is $(x^2-y^2)^{2n+1}$. The middle pair cancels when $x^2 = y^2$.` }),
        challenge("07e6f023-753b-4fb8-b6df-d5a2b9bc91a7", { faster: "Unequal terms: the lower numbers 3r − 1 and r + 1 add to 2n." }),
      ],
      close: [
        wrong("Only a = b", r`$ {}^nC_a = {}^nC_b$ only when $a = b$`, r`Also when $a + b = n$.`, row(1, 5, 10, 10, 5, 1)),
        recap("Biggest coefficient is in the middle.", "Equal ones: a + b = n.", "Given a term: match x, then the number.", "Two given terms: divide."),
        ...homework("75374eef-f498-44ad-ad6a-5f8102f48abf", "2fc93b62-ea64-4543-a133-f8a18509dd6d", "bb485e20-36aa-4681-b945-9a0fe5157284", "73d8c843-9bbf-4828-a281-e9d5dee1a050", "c11b5c32-90a7-4acb-b1c6-140394450d2c"),
      ],
    },
    {
      title: "Sums, remainders and conjugates",
      goal: "Add coefficients by putting a value of x, find remainders, and use the other sign.",
      recall: [
        ask("All together", r`Add $1 + 4 + 6 + 4 + 1$.`, r`$16 = 2^4$.`, undefined, after(row(1, 4, 6, 4, 1))),
        ask("Put 1", r`$f(x) = (1+2x)^3$. What is $f(1)$?`, r`$27$.`, undefined, after(row(1, 6, 12, 8))),
      ],
      basic: [
        ask("Plus and minus", "For row 4, add the even places and the odd places.", "1 + 6 + 1 = 8 and 4 + 4 = 8.", undefined, after(pascal(4, (i, k) => i === 4 && k % 2 === 0))),
        idea("Put a value of x", r`\sum {}^nC_r = 2^n \qquad \sum (-1)^r\,{}^nC_r = 0`, ["Sum of all coefficients is f(1).", "Alternating sum is f(−1).", r`Odd and even places each add to $2^{n-1}$.`], pascal(5, (i) => i === 5)),
        q("7ed91931-9ea9-4958-b25a-e63cd64acf2f", { faster: r`Take $n = 2$: $2 + 1 = 3 = 2^2 - 1$.` }),
        q("f04a8076-00b6-4b2f-a064-f19e2576e14d", after(boxes(["x = −1", "1−2−1", "= −2", "(−2)⁶"], 0)), { trap: "At x = −1 the term −x² becomes −1." }),
        q("ce5c6a7b-af38-4ff3-a61d-0039e0a29f26", after(row(1, 5, 10, 10, 5, 1)), { faster: r`Half of $2^{50}$.` }),
        q("ceac86fd-b1e8-4406-9a73-2d82d95a02eb", after(row(1, 5, 10, 10, 5, 1)), { faster: r`$C(51,21) = C(51,30)$, and so on: the ten cancel to 0.` }),
      ],
      build: [
        ask("Remainder", "What is the remainder when 8 to the power 3 is divided by 7?", "1.", r`$8 = 7 + 1$.`, after(boxes(["8", "= 7 + 1", "1"], 2))),
        idea("Remainders", r`(1+k)^n = 1 + nk + \text{multiple of } k^2`, ["Write the base as one more or less than the divisor.", "Every other term then divides."], squareCut(6, 1, "sum")),
        q("7630e1ea-7432-467a-9f80-69eda998fbdf", { faster: r`$2^{120} = 8^{40} = (7+1)^{40}$.` }),
        q("b968ccd3-e98d-4bee-b490-2b66d9dfbb47", { faster: r`$(1+6)^n = 1 + 6n + \text{multiple of } 36$.` }),
        q("a659998e-6970-4134-9d4b-c8c7332976cb", after(columns(["2s", [[13, "13"]]], ["4s", [[6, "6"]]], ["8s", [[3, "3"]]], ["16s", [[1, "1"]]])), { faster: "26! holds 23 twos, and 8 takes three of them." }),
      ],
      exam: [
        idea("The other sign", r`(a+\sqrt b)^n + (a-\sqrt b)^n = \text{whole number}`, ["The odd powers of the root cancel.", "If the second part is below 1, it gives the fraction."], boxes(["√2+1 = 2.41", "√2−1 = 0.41"], 1)),
        q("ccfaea88-a2d2-41de-8ffd-641bc7e50139", after(boxes(["13", "14.07", "15"], 1)), { trap: "13 < 14.07 < 15, so k is 13, not 14." }),
        challenge("376479cd-9ad0-4419-9857-f9ce9b65ad4e", { faster: "Put x = 1: (a² − 6a + 11) = 2, so (a − 3)² = 0." }),
      ],
      close: [
        wrong("Putting x = 0", r`Sum of all coefficients is $f(0)$`, r`It is $f(1)$. $f(0)$ is only the constant.`, boxes(["f(0)", "f(1)"], 1)),
        recap("Sum: put x = 1.", "Alternate: put x = −1.", "Weighted sums: try n = 1.", "Remainders: split the base."),
        ...homework("a4fb0976-a1b8-47a9-8e88-3c2cfa576b29", "5fd65e58-85e2-4d12-8918-e23c9786684d", "302705b9-1490-4aa7-9904-55761cefa933", "0e00fe2a-53e0-4cb8-932c-86808b4ed9f6", "bbf2ac2e-a7f5-4ffb-b816-841204af5ec8"),
      ],
    },
  ],
);
