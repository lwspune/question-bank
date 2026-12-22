import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_RN_FTA_NOTE: SubtopicNote = {
  subtopicName: "Fundamental Theorem of Arithmetic",
  title: "The Fundamental Theorem: Every Number as a Product of Primes",
  oneLineDefinition:
    "Each composite number breaks into prime factors, and only one set of primes does it, however you order them.",
  whyItMatters:
    "2 questions, both Section A MCQs: the powers in 156 = 2ˣ × 3ʸ × 13ᶻ (2024) and the prime factors of 7429 (2026). Prime factors are also the first step of every HCF and LCM question on the next page.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmrn-prime-factors",
      name: "Writing a number as a product of primes",
      intuition:
        "Keep dividing by the smallest prime that goes in exactly: 2 as long as you can, then 3, then 5, and so on. When 1 is left, the primes you divided by are the number's prime factors. The theorem says no other set of primes gives the same number.",
      definition:
        "- **Fundamental Theorem of Arithmetic:** every composite number can be expressed as a product of primes, and this factorisation is **unique**, apart from the order of the prime factors.\n" +
        "- Use a factor tree or repeated division by primes.\n" +
        "- Write a repeated prime as a power: \\(2 \\times 2 \\times 2 = 2^3\\).\n" +
        "- To match \\(N = 2^x \\times 3^y \\times \\ldots\\), factorise \\(N\\) and read off each power.\n" +
        "- For a large odd number, try 3, 7, 11, 13, 17, ... in turn. In an MCQ it is quicker to multiply out each option.\n" +
        "- 1 is not a prime, and 2 is the only even prime.",
      formula: {
        label: "Prime factorisation",
        latex: "N = p_1^{a_1} \\times p_2^{a_2} \\times \\cdots \\times p_k^{a_k}",
      },
      authoredExample: {
        prompt: "Write 1260 as a product of its prime factors.",
        steps: [
          "\\(1260 = 2 \\times 630 = 2 \\times 2 \\times 315\\)",
          "\\(315 = 3 \\times 105 = 3 \\times 3 \\times 35\\)",
          "\\(35 = 5 \\times 7\\)",
          "Check: \\(4 \\times 9 \\times 35 = 1260\\).",
        ],
        answer: "\\(1260 = 2^2 \\times 3^2 \\times 5 \\times 7\\)",
      },
      selfCheckExample: {
        prompt: "If \\(360 = 2^x \\times 3^y \\times 5^z\\), find \\(x + y + z\\).",
        steps: [
          "\\(360 = 8 \\times 45 = 2^3 \\times 3^2 \\times 5\\)",
          "\\(x = 3\\), \\(y = 2\\), \\(z = 1\\)",
        ],
        answer: "\\(x + y + z = 6\\)",
      },
      practiceSet: [
        { prompt: "Write 3003 as a product of primes.", answer: "\\(3 \\times 7 \\times 11 \\times 13\\)" },
        { prompt: "Is \\(2^2 \\times 3 \\times 6\\) the prime factorisation of 72?", answer: "No, 6 is not a prime: \\(72 = 2^3 \\times 3^2\\)" },
        { prompt: "Write 5005 as a product of primes.", answer: "\\(5 \\times 7 \\times 11 \\times 13\\)" },
      ],
      pyqExampleId: "185077eb-3c8d-4126-b1ac-29addf2b1daa",
      traps: [
        {
          title: "Leaving a composite factor",
          body: "In a prime factorisation every factor must be prime. \\(4 \\times 9 \\times 5\\) is not one; break it down to \\(2^2 \\times 3^2 \\times 5\\).",
        },
        {
          title: "Losing a repeated prime",
          body: "\\(48 = 2^4 \\times 3\\). Writing \\(2 \\times 3 \\times 8\\) hides three of the 2s, and the power then comes out wrong.",
        },
        {
          title: "Writing 1 as a factor",
          body: "1 is not a prime. A factorisation never includes it, so \\(1 \\times 2 \\times 7\\) is written \\(2 \\times 7\\).",
        },
      ],
    },
  ],
};
