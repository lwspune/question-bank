import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_RN_DECIMAL_NOTE: SubtopicNote = {
  subtopicName: "Decimal Expansions of Rational Numbers",
  title: "Decimal Expansions of Rational Numbers: When a Fraction Terminates",
  oneLineDefinition:
    "A fraction in lowest terms has a terminating decimal exactly when its denominator has no prime factor other than 2 and 5; otherwise its decimal repeats without end.",
  whyItMatters:
    "1 question, a 2023 written answer that asked for the decimal expansion of a fraction whose denominator is a power of 5. The present NCERT book no longer has a section on this topic, so it was asked only in 2023 of these four years; give it less time than the other pages.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmrn-terminating",
      name: "Making the denominator a power of 10",
      intuition:
        "A decimal that stops is just a fraction over 10, 100, 1000 and so on. Since 10 = 2 × 5, a denominator built only from 2s and 5s can be topped up to a power of 10 by multiplying by the missing 2s or 5s.",
      definition:
        "- Write the fraction \\(\\dfrac{p}{q}\\) in lowest terms and factorise q.\n" +
        "- If \\(q = 2^m \\times 5^n\\), the decimal **terminates**. Multiply top and bottom by enough 2s or 5s to make the bottom \\(10^k\\), where k is the larger of m and n.\n" +
        "- If q has any other prime factor (3, 7, 11, ...), the decimal is **non-terminating repeating**.\n" +
        "- The number of decimal places of a terminating expansion is the larger of m and n.",
      formula: {
        label: "Terminating decimal test",
        latex: "\\dfrac{p}{2^m \\times 5^n} = \\dfrac{p \\times 2^{k - m} \\times 5^{k - n}}{10^k}",
        symbols: [
          { symbol: "\\(k\\)", meaning: "the larger of m and n" },
        ],
      },
      authoredExample: {
        prompt: "Write the decimal expansion of \\(\\dfrac{17}{80}\\).",
        steps: [
          "\\(80 = 2^4 \\times 5\\). Only 2 and 5, so the decimal terminates, with 4 decimal places.",
          "Multiply top and bottom by \\(5^3\\): \\(\\dfrac{17 \\times 5^3}{2^4 \\times 5^4} = \\dfrac{17 \\times 125}{10^4}\\).",
          "\\(= \\dfrac{2125}{10000}\\).",
        ],
        answer: "\\(\\dfrac{17}{80} = 0.2125\\)",
      },
      selfCheckExample: {
        prompt: "Write the decimal expansion of \\(\\dfrac{7}{40}\\).",
        steps: [
          "\\(40 = 2^3 \\times 5\\), so multiply by \\(5^2\\): \\(\\dfrac{7 \\times 25}{1000} = \\dfrac{175}{1000}\\).",
        ],
        answer: "0.175",
      },
      practiceSet: [
        {
          prompt: "Without dividing, say whether \\(\\dfrac{29}{343}\\) has a terminating decimal expansion.",
          answer: "No. \\(343 = 7^3\\), and 7 is not 2 or 5, so the expansion is non-terminating repeating.",
        },
        {
          prompt: "Write the decimal expansion of \\(\\dfrac{11}{500}\\).",
          answer: "\\(500 = 2^2 \\times 5^3\\), so \\(\\dfrac{11 \\times 2}{1000} = 0.022\\).",
        },
      ],
      pyqExampleId: "4750e307-f04b-473d-8a8d-9536c8e760b2",
      traps: [
        {
          title: "Testing the denominator before cancelling",
          body: "Reduce the fraction to lowest terms first. \\(\\dfrac{9}{24} = \\dfrac{3}{8}\\) terminates even though 24 has the factor 3.",
        },
        {
          title: "Multiplying only the denominator",
          body: "Whatever you multiply the bottom by, multiply the top by the same number. Otherwise the fraction changes its value.",
        },
      ],
    },
  ],
};
