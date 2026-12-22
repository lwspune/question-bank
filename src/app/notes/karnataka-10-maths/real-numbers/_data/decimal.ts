import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_RN_DECIMAL_NOTE: SubtopicNote = {
  subtopicName: "Decimal Expansions of Rational Numbers",
  title: "Terminating or Repeating: Read the Denominator",
  oneLineDefinition:
    "Cut a fraction to lowest terms and look at the primes in its bottom: only 2s and 5s means the decimal stops, and any other prime means it repeats for ever.",
  whyItMatters:
    "1 question, a one-mark answer in 2023: write the denominator of 7/80 as a power of 2 times a power of 5. The present NCERT book has dropped decimal expansions and the 2024 to 2026 papers did not ask it, so a quick read is enough.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmrn-two-five-test",
      name: "The 2 and 5 test on the denominator",
      intuition:
        "Our decimals are built on 10, and 10 is 2 × 5. A fraction ends after a few places only if its bottom can be made into a power of 10, and that is possible only when the bottom is made of 2s and 5s.",
      definition:
        "- First cut the fraction to **lowest terms**.\n" +
        "- Factorise the denominator \\(q\\).\n" +
        "- If \\(q = 2^m \\times 5^n\\) (either power may be 0), the decimal **terminates**.\n" +
        "- If \\(q\\) has any other prime (3, 7, 11, ...), the decimal is **non-terminating repeating**.\n" +
        "- To write the decimal, multiply top and bottom so that the powers of 2 and 5 become equal; the bottom is then a power of 10.",
      formula: {
        label: "Denominator of a terminating decimal",
        latex: "q = 2^m \\times 5^n, \\quad m, n \\ge 0",
      },
      authoredExample: {
        prompt: "Does \\(\\dfrac{13}{125}\\) have a terminating decimal? If so, write it.",
        steps: [
          "13 and 125 have no common factor, so the fraction is in lowest terms.",
          "\\(125 = 5^3 = 2^0 \\times 5^3\\): only the prime 5, so the decimal terminates.",
          "Multiply top and bottom by \\(2^3 = 8\\): \\(\\dfrac{13 \\times 8}{125 \\times 8} = \\dfrac{104}{1000}\\).",
        ],
        answer: "Yes: 0.104",
      },
      selfCheckExample: {
        prompt: "Does \\(\\dfrac{11}{96}\\) have a terminating or a non-terminating repeating decimal?",
        steps: [
          "\\(96 = 2^5 \\times 3\\), and the fraction is in lowest terms.",
          "The prime 3 is present.",
        ],
        answer: "Non-terminating repeating",
      },
      practiceSet: [
        { prompt: "Without dividing, say whether \\(\\dfrac{17}{40}\\) terminates, and write its decimal.", answer: "\\(40 = 2^3 \\times 5\\), so it terminates: \\(\\dfrac{17 \\times 25}{1000} = 0.425\\)" },
        { prompt: "Does \\(\\dfrac{3}{14}\\) terminate?", answer: "No: \\(14 = 2 \\times 7\\) has the prime 7" },
        { prompt: "Does \\(\\dfrac{21}{35}\\) terminate?", answer: "Yes. In lowest terms it is \\(\\dfrac{3}{5}\\), which is 0.6" },
      ],
      pyqExampleId: "8bae3349-9831-45db-ba48-4b2e6578f56d",
      traps: [
        {
          title: "Testing before cutting down",
          body: "A 3 or a 7 in the denominator may cancel with the top. Cut the fraction to lowest terms first, then test the denominator.",
        },
        {
          title: "Thinking both powers must appear",
          body: "\\(2^m \\times 5^n\\) allows \\(m = 0\\) or \\(n = 0\\). A denominator of 16 or 625 still gives a terminating decimal.",
        },
        {
          title: "Powers written as products",
          body: "When asked for the form \\(2^m \\times 5^n\\), write the powers. A list like \\(2 \\times 2 \\times 5\\) is the right factorisation but not the form asked for.",
        },
      ],
    },
  ],
};
