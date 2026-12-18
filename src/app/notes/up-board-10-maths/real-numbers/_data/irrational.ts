import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_RN_IRRATIONAL_NOTE: SubtopicNote = {
  subtopicName: "Irrational Numbers and Proof by Contradiction",
  title: "Irrational Numbers and Proof by Contradiction",
  oneLineDefinition:
    "An irrational number cannot be written as p/q with integers p and q (q not 0); we prove a number irrational by assuming it is rational and reaching a contradiction.",
  whyItMatters:
    "17 questions. Twelve are written proofs of the same shape, for numbers like 3√2, 6√3, 5 + √3 and 4 − 3√2, set every year. Five are MCQs that ask which of a set of numbers is rational or irrational.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmrn-proof",
      name: "Proving a + b√p is irrational",
      intuition:
        "You may take it as known that √2, √3 and √5 are irrational. If 5 + √3 were a fraction, then moving the 5 across would make √3 a fraction too, which it is not. That clash is the whole proof.",
      definition:
        "- **Rational:** can be written as \\(\\dfrac{p}{q}\\), with \\(p, q\\) integers and \\(q \\neq 0\\).\n" +
        "- **Irrational:** cannot be written in that form. \\(\\sqrt{2}, \\sqrt{3}, \\sqrt{5}\\) (square roots of primes) are irrational.\n" +
        "- **Proof by contradiction, four steps:**\n" +
        "- 1. Assume, on the contrary, that the number is rational: \\(a + b\\sqrt{p} = \\dfrac{x}{y}\\), \\(x, y\\) integers, \\(y \\neq 0\\).\n" +
        "- 2. Make \\(\\sqrt{p}\\) the subject: \\(\\sqrt{p} = \\dfrac{x - ay}{by}\\).\n" +
        "- 3. The right side is a ratio of integers, so it is rational; that makes \\(\\sqrt{p}\\) rational.\n" +
        "- 4. This contradicts the fact that \\(\\sqrt{p}\\) is irrational, so the assumption is wrong and the number is irrational.",
      formula: {
        label: "Isolate the root",
        latex: "a + b\\sqrt{p} = \\frac{x}{y} \\;\\Rightarrow\\; \\sqrt{p} = \\frac{x - ay}{by}",
      },
      authoredExample: {
        prompt: "Prove that \\(2 + 5\\sqrt{3}\\) is irrational.",
        steps: [
          "Assume, on the contrary, that \\(2 + 5\\sqrt{3}\\) is rational: \\(2 + 5\\sqrt{3} = \\dfrac{x}{y}\\), where \\(x, y\\) are integers and \\(y \\neq 0\\).",
          "Then \\(5\\sqrt{3} = \\dfrac{x}{y} - 2 = \\dfrac{x - 2y}{y}\\), so \\(\\sqrt{3} = \\dfrac{x - 2y}{5y}\\).",
          "\\(x - 2y\\) and \\(5y\\) are integers and \\(5y \\neq 0\\), so \\(\\dfrac{x - 2y}{5y}\\) is rational, which makes \\(\\sqrt{3}\\) rational.",
          "But \\(\\sqrt{3}\\) is irrational. This contradiction shows the assumption was wrong.",
        ],
        answer: "Hence \\(2 + 5\\sqrt{3}\\) is irrational.",
      },
      practiceSet: [
        { prompt: "Prove that \\(5\\sqrt{2}\\) is irrational.", answer: "Assume \\(5\\sqrt{2} = \\dfrac{x}{y}\\); then \\(\\sqrt{2} = \\dfrac{x}{5y}\\) would be rational, a contradiction" },
        { prompt: "Prove that \\(7 - \\sqrt{5}\\) is irrational.", answer: "Assume it equals \\(\\dfrac{x}{y}\\); then \\(\\sqrt{5} = \\dfrac{7y - x}{y}\\) would be rational, a contradiction" },
        { prompt: "In the proof for \\(3 + 2\\sqrt{5}\\), what does \\(\\sqrt{5}\\) equal after isolating it?", answer: "\\(\\sqrt{5} = \\dfrac{x - 3y}{2y}\\)" },
      ],
      pyqExampleId: "ceb07000-4f75-4aa6-b510-66c0284ee8b3",
      traps: [
        {
          title: "Skipping the last sentence",
          body: "The marks are in naming the contradiction: say that √p would be rational, that it is known to be irrational, so the assumption was wrong.",
        },
        {
          title: "Forgetting y is not zero",
          body: "Write that the integers have a non-zero denominator. A fraction with denominator 0 is not a rational number, and examiners look for it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmrn-rational-or-not",
      name: "Is the result rational or irrational?",
      intuition:
        "An irrational part does not disappear when you multiply it by a non-zero rational or add a rational to it. It disappears only when two roots meet each other, as in √a × √a or (√a + √b)(√a − √b).",
      definition:
        "- **Rational + irrational** is irrational; **non-zero rational × irrational** is irrational. So \\(4\\sqrt{3}\\) and \\(2\\sqrt{2} - 2\\) are irrational.\n" +
        "- \\(\\sqrt{a} \\times \\sqrt{b} = \\sqrt{ab}\\): rational only if \\(ab\\) is a perfect square.\n" +
        "- \\((\\sqrt{a} + \\sqrt{b})(\\sqrt{a} - \\sqrt{b}) = a - b\\), always rational.\n" +
        "- Simplify a root before judging it: \\(\\sqrt{12} = 2\\sqrt{3}\\) is irrational, \\(\\sqrt{49} = 7\\) is rational.\n" +
        "- Two irrationals can add or multiply to a rational, for example \\((3 + \\sqrt{2}) + (3 - \\sqrt{2}) = 6\\).",
      formula: {
        label: "Difference of squares clears the roots",
        latex: "(\\sqrt{a} + \\sqrt{b})(\\sqrt{a} - \\sqrt{b}) = a - b",
      },
      authoredExample: {
        prompt: "Which of these is rational: \\(\\sqrt{8}\\), \\(\\sqrt{3} \\times \\sqrt{12}\\), \\(3 + \\sqrt{5}\\), \\(\\dfrac{\\sqrt{2}}{3}\\)?",
        steps: [
          "\\(\\sqrt{8} = 2\\sqrt{2}\\): irrational.",
          "\\(\\sqrt{3} \\times \\sqrt{12} = \\sqrt{36} = 6\\): rational.",
          "\\(3 + \\sqrt{5}\\) and \\(\\dfrac{\\sqrt{2}}{3}\\) keep an irrational part: irrational.",
        ],
        answer: "\\(\\sqrt{3} \\times \\sqrt{12}\\)",
      },
      practiceSet: [
        { prompt: "Is \\((2 + \\sqrt{3})(2 - \\sqrt{3})\\) rational?", answer: "Yes, it equals \\(4 - 3 = 1\\)" },
        { prompt: "Is \\(\\sqrt{5} \\times \\sqrt{20}\\) rational?", answer: "Yes, \\(\\sqrt{100} = 10\\)" },
        { prompt: "Is \\(\\sqrt{3}(\\sqrt{3} + 1)\\) rational?", answer: "No, it is \\(3 + \\sqrt{3}\\)" },
      ],
      pyqExampleId: "d1748053-6d01-4497-ab97-2ba007013f7b",
      traps: [
        {
          title: "Judging a root before simplifying",
          body: "A root of a perfect square is rational. Simplify first: √18 is 3√2 (irrational), but √3 × √27 is √81 = 9 (rational).",
        },
        {
          title: "Thinking two irrationals always give an irrational",
          body: "A sum or product of two irrationals can be rational, as with conjugates. Work the expression out rather than guessing from its look.",
        },
      ],
    },
  ],
};
