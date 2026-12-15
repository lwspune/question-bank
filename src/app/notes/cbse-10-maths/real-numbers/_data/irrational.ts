import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_RN_IRRATIONAL_NOTE: SubtopicNote = {
  subtopicName: "Irrational Numbers and Proof by Contradiction",
  title: "Irrational Numbers and Proof by Contradiction",
  oneLineDefinition:
    "√2, √3 and √5 are proved irrational by assuming each equals a fraction in lowest terms and reaching a contradiction; a number like 2 + √3 is then irrational because, if it were rational, √3 would be rational too.",
  whyItMatters:
    "33 questions, twenty-five of them from the board papers. A proof that a number such as 2 + √3, 5 − 2√3 or √5 is irrational was set every year from 2023 to 2026, usually for 2 or 3 marks. One-mark items ask whether an expression like (1 + √3)² − (1 − √3)² is rational or irrational.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmrn-irrational-proof",
      name: "Proving a number irrational",
      intuition:
        "Pretend the number is a fraction and follow the algebra. If the pretence forces something you know is false, such as √3 being a fraction, the pretence was wrong.",
      definition:
        "- A **rational** number can be written as \\(\\dfrac{a}{b}\\) with \\(a, b\\) integers and \\(b \\neq 0\\). An **irrational** number cannot.\n" +
        "- **Key theorem:** if a prime \\(p\\) divides \\(a^2\\) (with \\(a\\) a positive integer), then \\(p\\) divides \\(a\\).\n" +
        "- **To prove \\(\\sqrt{p}\\) irrational:** assume \\(\\sqrt{p} = \\dfrac{a}{b}\\), with \\(a, b\\) **co-prime** integers. Squaring, \\(a^2 = p\\,b^2\\), so \\(p\\) divides \\(a^2\\), hence \\(p\\) divides \\(a\\). Write \\(a = pc\\): then \\(b^2 = p\\,c^2\\), so \\(p\\) divides \\(b\\) too. Now \\(p\\) divides both \\(a\\) and \\(b\\), which **contradicts** their being co-prime.\n" +
        "- **To prove \\(r + s\\sqrt{3}\\) irrational** (\\(r, s\\) rational, \\(s \\neq 0\\)): assume it equals \\(\\dfrac{a}{b}\\), make \\(\\sqrt{3}\\) the subject, and note the other side is rational. That contradicts \\(\\sqrt{3}\\) being irrational.\n" +
        "- Write three things in every proof: the **assumption**, the **algebra**, and the **contradiction** named in words.",
      formula: {
        label: "The step behind √p",
        latex: "\\sqrt{p} = \\frac{a}{b} \\;\\Rightarrow\\; a^2 = p\\,b^2 \\;\\Rightarrow\\; p \\mid a",
      },
      authoredExample: {
        prompt: "Prove that \\(7 - 4\\sqrt{2}\\) is irrational, given that \\(\\sqrt{2}\\) is irrational.",
        steps: [
          "Assume, to the contrary, that \\(7 - 4\\sqrt{2}\\) is rational. Then \\(7 - 4\\sqrt{2} = \\dfrac{a}{b}\\) for some integers \\(a, b\\) with \\(b \\neq 0\\).",
          "Rearranging, \\(4\\sqrt{2} = 7 - \\dfrac{a}{b}\\), so \\(\\sqrt{2} = \\dfrac{7b - a}{4b}\\).",
          "Since \\(a\\) and \\(b\\) are integers, \\(\\dfrac{7b - a}{4b}\\) is rational, so \\(\\sqrt{2}\\) would be rational.",
          "This contradicts the fact that \\(\\sqrt{2}\\) is irrational. So our assumption is wrong, and \\(7 - 4\\sqrt{2}\\) is irrational.",
        ],
        answer: "Irrational, because otherwise √2 = (7b − a)/(4b) would be rational",
      },
      selfCheckExample: {
        prompt: "In proving \\(9 + 2\\sqrt{7}\\) irrational, after assuming \\(9 + 2\\sqrt{7} = \\dfrac{a}{b}\\), what expression do you get for \\(\\sqrt{7}\\)?",
        steps: [
          "\\(2\\sqrt{7} = \\dfrac{a}{b} - 9 = \\dfrac{a - 9b}{b}\\).",
          "\\(\\sqrt{7} = \\dfrac{a - 9b}{2b}\\), which is rational: the contradiction.",
        ],
        answer: "\\(\\sqrt{7} = \\dfrac{a - 9b}{2b}\\)",
      },
      practiceSet: [
        { prompt: "If 7 divides \\(a^2\\), where \\(a\\) is a positive integer, what can you say about \\(a\\)?", answer: "7 divides a" },
        { prompt: "In proving \\(\\sqrt{11}\\) irrational, why must \\(a\\) and \\(b\\) be taken co-prime?", answer: "So that finding 11 divides both gives a contradiction" },
        { prompt: "Prove that \\(3\\sqrt{7}\\) is irrational, given \\(\\sqrt{7}\\) is irrational.", answer: "If 3√7 = a/b, then √7 = a/(3b), rational: a contradiction" },
        { prompt: "Prove that \\(\\dfrac{1}{\\sqrt{3}}\\) is irrational, given \\(\\sqrt{3}\\) is irrational.", answer: "If 1/√3 = a/b, then √3 = b/a, rational: a contradiction" },
      ],
      pyqExampleId: "e81d9116-7de8-4f11-bd36-591cc036f286",
      traps: [
        {
          title: "No assumption, no proof",
          body: "Start with 'assume, to the contrary, that the number is rational' and end by naming the contradiction. Algebra alone, without the assumption and the conclusion, is not a proof by contradiction.",
        },
        {
          title: "Leaving out co-prime in the √p proof",
          body: "The proof that √2, √3 or √5 is irrational works only because a and b were chosen co-prime; showing p divides both is the contradiction (board 2025).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctmrn-rational-or-not",
      name: "Rational or irrational? Quick results",
      intuition:
        "Simplify first, then decide. Square roots often cancel or multiply out to whole numbers, and only what is left after simplifying tells you the answer.",
      definition:
        "- **Rational + irrational** and **non-zero rational × irrational** are always **irrational**.\n" +
        "- **Irrational + irrational** and **irrational × irrational** can be **either**: \\(\\sqrt{2} \\times \\sqrt{8} = 4\\) is rational, \\(\\sqrt{2} \\times \\sqrt{3} = \\sqrt{6}\\) is not.\n" +
        "- The square root of a positive number that is not a perfect square (of a whole number or a fraction) is irrational: \\(\\sqrt{0.9} = \\sqrt{\\tfrac{9}{10}}\\) is irrational, \\(\\sqrt{0.09} = 0.3\\) is rational.\n" +
        "- When squaring \\((a + \\sqrt{b})\\) and \\((a - \\sqrt{b})\\): in the **sum** of the squares the \\(\\sqrt{b}\\) terms cancel, in the **difference** they add up.\n" +
        "- To make \\(\\sqrt{n}\\) rational, multiply by the root of its leftover non-square factor: \\(\\sqrt{18} = 3\\sqrt{2}\\), so multiply by \\(\\sqrt{2}\\).",
      table: {
        columns: ["Combination", "Result", "Example"],
        rows: [
          { cells: ["Rational + irrational", "Always irrational", "5 + √2"] },
          { cells: ["Non-zero rational × irrational", "Always irrational", "3√7"] },
          { cells: ["Irrational + irrational", "Either", "√2 + √3 irrational; √2 + (−√2) = 0"] },
          { cells: ["Irrational × irrational", "Either", "√2 × √8 = 4; √2 × √3 = √6"] },
          { cells: ["(a + √b)² + (a − √b)²", "Rational", "2(a² + b)"] },
          { cells: ["(a + √b)² − (a − √b)²", "Irrational if b is not a perfect square", "4a√b"] },
        ],
      },
      practiceSet: [
        { prompt: "Is \\((\\sqrt{5} + 1)^2 - (\\sqrt{5} - 1)^2\\) rational or irrational?", answer: "Irrational: it equals 4√5" },
        { prompt: "Is \\((\\sqrt{2} + 3)^2 + (\\sqrt{2} - 3)^2\\) rational or irrational?", answer: "Rational: it equals 22" },
        { prompt: "By which smallest irrational number should \\(\\sqrt{18}\\) be multiplied to give a rational number?", answer: "√2 (√18 × √2 = 6)" },
        { prompt: "Is \\(\\sqrt{0.25}\\) rational?", answer: "Yes: it equals 0.5" },
        { prompt: "Give a rational number between \\(\\sqrt{2}\\) and \\(\\sqrt{3}\\).", answer: "1.5 (since 1.5² = 2.25 lies between 2 and 3)" },
      ],
      pyqExampleId: "7b5e199e-8b07-4ffa-a897-0dd3e509b95f",
      traps: [
        {
          title: "Sum and difference of the squares mixed up",
          body: "(√3 + 2)² + (√3 − 2)² = 14 is rational, but (1 + √3)² − (1 − √3)² = 4√3 is irrational: the cross terms cancel in a sum and add in a difference (board 2025).",
        },
        {
          title: "Treating √0.4 like √4",
          body: "√0.4 = √(2/5) is irrational; it is not 0.2, which is √0.04 (board 2025).",
        },
        {
          title: "'Irrational times irrational is irrational'",
          body: "√3 × √27 = 9 and √20 × √5 = 10: two irrationals can multiply to a rational (board 2024). Likewise 'the sum of two irrationals is always irrational' is false, even though √3 + √5 happens to be irrational (board 2026 assertion-reason).",
        },
      ],
    },
  ],
};
