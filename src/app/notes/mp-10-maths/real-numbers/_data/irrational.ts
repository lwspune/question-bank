import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_RN_IRRATIONAL_NOTE: SubtopicNote = {
  subtopicName: "Irrational Numbers and Proof by Contradiction",
  title: "Proving a Number Is Irrational",
  oneLineDefinition:
    "A number is irrational when it cannot be written as p/q with integers p and q and q not zero; to prove it, assume it is rational and arrive at something false.",
  whyItMatters:
    "6 questions. Three are one-mark blanks that want the word irrational: for √2 in 2023 and 2025 and for √3 in 2024. Three are written proofs: that 3√2 is irrational in 2023 and again in 2026 (NCERT's Example 7), and that 7√5 is irrational in 2024.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmrn-contradiction-proof",
      name: "Proof that b√p or a + b√p is irrational",
      intuition:
        "You are allowed to use the fact that √2, √3 and √5 are irrational. So pretend 3√2 is a fraction. Dividing a fraction by 3 still gives a fraction, which would make √2 a fraction. That is false, so the pretending was wrong.",
      definition:
        "- **Rational:** can be written as \\(\\dfrac{p}{q}\\), where \\(p\\) and \\(q\\) are integers and \\(q \\neq 0\\).\n" +
        "- The book proves that \\(\\sqrt{p}\\) is irrational for every prime \\(p\\), so you may quote that \\(\\sqrt{2}\\), \\(\\sqrt{3}\\), \\(\\sqrt{5}\\), \\(\\sqrt{7}\\) are irrational.\n" +
        "- **The proof in four lines:**\n" +
        "- 1. Suppose, to the contrary, that the number is rational: write it as \\(\\dfrac{a}{b}\\) with integers \\(a, b\\) and \\(b \\neq 0\\).\n" +
        "- 2. Make the root the subject, for example \\(\\sqrt{p} = \\dfrac{a}{kb}\\) or \\(\\sqrt{p} = \\dfrac{a - mb}{kb}\\).\n" +
        "- 3. Say why the right side is rational: its top and bottom are integers and the bottom is not zero.\n" +
        "- 4. Then \\(\\sqrt{p}\\) would be rational, which contradicts the fact that it is irrational. So the number is irrational.",
      formula: {
        label: "Make the root the subject",
        latex: "m + k\\sqrt{p} = \\frac{a}{b} \\;\\Rightarrow\\; \\sqrt{p} = \\frac{a - mb}{kb}",
      },
      authoredExample: {
        prompt: "Prove that \\(4\\sqrt{7}\\) is irrational.",
        steps: [
          "Suppose, to the contrary, that \\(4\\sqrt{7}\\) is rational. Then \\(4\\sqrt{7} = \\dfrac{a}{b}\\), where \\(a\\) and \\(b\\) are integers and \\(b \\neq 0\\).",
          "Dividing by 4: \\(\\sqrt{7} = \\dfrac{a}{4b}\\).",
          "\\(a\\) and \\(4b\\) are integers and \\(4b \\neq 0\\), so \\(\\dfrac{a}{4b}\\) is rational. Then \\(\\sqrt{7}\\) would be rational.",
          "But \\(\\sqrt{7}\\) is irrational, since 7 is a prime. This contradiction shows our assumption was wrong.",
        ],
        answer: "Hence \\(4\\sqrt{7}\\) is irrational.",
      },
      selfCheckExample: {
        prompt: "Prove that \\(5 - 2\\sqrt{3}\\) is irrational.",
        steps: [
          "Suppose \\(5 - 2\\sqrt{3}\\) is rational: \\(5 - 2\\sqrt{3} = \\dfrac{a}{b}\\), with integers \\(a, b\\) and \\(b \\neq 0\\).",
          "Then \\(2\\sqrt{3} = 5 - \\dfrac{a}{b} = \\dfrac{5b - a}{b}\\), so \\(\\sqrt{3} = \\dfrac{5b - a}{2b}\\).",
          "\\(5b - a\\) and \\(2b\\) are integers and \\(2b \\neq 0\\), so \\(\\sqrt{3}\\) would be rational.",
          "This contradicts the fact that \\(\\sqrt{3}\\) is irrational.",
        ],
        answer: "Hence \\(5 - 2\\sqrt{3}\\) is irrational.",
      },
      practiceSet: [
        { prompt: "Prove that \\(11\\sqrt{2}\\) is irrational.", answer: "If \\(11\\sqrt{2} = \\dfrac{a}{b}\\), then \\(\\sqrt{2} = \\dfrac{a}{11b}\\) would be rational, which contradicts \\(\\sqrt{2}\\) being irrational" },
        { prompt: "Prove that \\(1 + 2\\sqrt{5}\\) is irrational.", answer: "If \\(1 + 2\\sqrt{5} = \\dfrac{a}{b}\\), then \\(\\sqrt{5} = \\dfrac{a - b}{2b}\\) would be rational, a contradiction" },
        { prompt: "In a proof that \\(6\\sqrt{11}\\) is irrational, starting from \\(6\\sqrt{11} = \\dfrac{a}{b}\\), what does \\(\\sqrt{11}\\) equal?", answer: "\\(\\sqrt{11} = \\dfrac{a}{6b}\\)" },
      ],
      pyqExampleId: "119bcc82-cb3f-476e-b6ad-1eaa2f1e177f",
      traps: [
        {
          title: "No contradiction stated",
          body: "Stopping at a line like √p = a/(kb) loses marks. Write that this makes √p rational, that √p is irrational, and so the assumption was false.",
        },
        {
          title: "Leaving out b ≠ 0",
          body: "A rational number needs a non-zero denominator. Write it when you assume the fraction, and again when you say the new denominator is not zero.",
        },
        {
          title: "Using the decimal value",
          body: "Showing that a calculator prints a long decimal for a root proves nothing, because you cannot see all its digits. Only the contradiction argument earns the marks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmrn-rational-or-irrational",
      name: "Rational or irrational: the one-word answer",
      intuition:
        "A root is irrational unless the number under it is a perfect square. Once a number is irrational, adding a rational to it or multiplying it by a non-zero rational cannot make it rational.",
      definition:
        "- \\(\\sqrt{p}\\) is **irrational** for every prime \\(p\\): \\(\\sqrt{2}, \\sqrt{3}, \\sqrt{5}, \\sqrt{7}, \\sqrt{11}, \\ldots\\)\n" +
        "- The root of a perfect square is **rational**: \\(\\sqrt{49} = 7\\), \\(\\sqrt{100} = 10\\).\n" +
        "- The sum or difference of a rational and an irrational number is irrational.\n" +
        "- The product and the quotient of a non-zero rational and an irrational number are irrational.\n" +
        "- \\(\\pi\\) is irrational; \\(\\dfrac{22}{7}\\) is only a rational value close to it.",
      formula: {
        label: "Root of a prime",
        latex: "\\sqrt{p}\\ \\text{is irrational for every prime } p",
      },
      authoredExample: {
        prompt: "Which of these are irrational: \\(\\sqrt{36}\\), \\(\\sqrt{13}\\), \\(2.5\\), \\(3 + \\sqrt{11}\\)?",
        steps: [
          "\\(\\sqrt{36} = 6\\): rational.",
          "13 is a prime, so \\(\\sqrt{13}\\) is irrational.",
          "\\(2.5 = \\dfrac{5}{2}\\): rational.",
          "\\(3 + \\sqrt{11}\\) is a rational plus an irrational: irrational.",
        ],
        answer: "\\(\\sqrt{13}\\) and \\(3 + \\sqrt{11}\\)",
      },
      selfCheckExample: {
        prompt: "Fill in the blank: \\(\\sqrt{121}\\) is a ________ number.",
        steps: [
          "121 is a perfect square: \\(\\sqrt{121} = 11 = \\dfrac{11}{1}\\).",
        ],
        answer: "rational",
      },
      practiceSet: [
        { prompt: "Fill in the blank: \\(\\sqrt{17}\\) is a ________ number.", answer: "irrational (17 is a prime)" },
        { prompt: "Is \\((\\sqrt{5})^2\\) rational or irrational?", answer: "Rational: it equals 5" },
        { prompt: "Is \\(\\dfrac{\\sqrt{2}}{7}\\) rational or irrational?", answer: "Irrational: it is an irrational number divided by a non-zero rational" },
        { prompt: "Fill in the blank: \\(\\sqrt{64}\\) is a ________ number.", answer: "rational, since it equals 8" },
      ],
      pyqExampleId: "764aec2e-b58e-445d-b430-c9674bd566fb",
      traps: [
        {
          title: "Calling every root irrational",
          body: "A root sign alone does not decide it. √81 is 9 and √144 is 12, both rational. Check for a perfect square first.",
        },
        {
          title: "Taking π as 22/7",
          body: "22/7 is a fraction, so it is rational. π itself is irrational; 22/7 is only an approximate value used in sums.",
        },
      ],
    },
  ],
};
