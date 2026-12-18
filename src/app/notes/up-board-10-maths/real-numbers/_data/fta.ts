import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_RN_FTA_NOTE: SubtopicNote = {
  subtopicName: "Fundamental Theorem of Arithmetic",
  title: "Prime Factorisation and the Fundamental Theorem of Arithmetic",
  oneLineDefinition:
    "Every composite number can be written as a product of primes in exactly one way, apart from the order of the factors.",
  whyItMatters:
    "7 questions, every one a one-mark MCQ that asks for the prime factorisation of a number such as 36, 144 or 1560. The wrong options differ by a single power, so the count of each prime decides the mark.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmrn-fta",
      name: "Writing a number as a product of primes",
      intuition:
        "Keep dividing by the smallest prime that goes in until only 1 is left. The primes you divided by, counted with repeats, are the number's prime factorisation, and no other set of primes gives that number.",
      definition:
        "- A **prime** has exactly two factors, 1 and itself. 1 is **not** a prime.\n" +
        "- **Fundamental Theorem of Arithmetic:** every composite number is a product of primes, and this factorisation is **unique** apart from the order.\n" +
        "- **Method:** divide by 2 as long as you can, then by 3, then 5, 7, 11, 13, 17 and so on.\n" +
        "- Write repeated primes as **powers**, in increasing order of the primes: \\(2^a \\times 3^b \\times 5^c \\times \\cdots\\)\n" +
        "- **Check:** every base must be prime, and multiplying back must give the number.",
      formula: {
        label: "Prime factorisation in power form",
        latex: "n = p_1^{a_1} \\times p_2^{a_2} \\times \\cdots \\times p_k^{a_k}",
      },
      authoredExample: {
        prompt: "Write 2520 as a product of its prime factors.",
        steps: [
          "\\(2520 = 2 \\times 1260 = 2 \\times 2 \\times 630 = 2 \\times 2 \\times 2 \\times 315\\).",
          "315 is odd, so divide by 3: \\(315 = 3 \\times 105 = 3 \\times 3 \\times 35\\).",
          "\\(35 = 5 \\times 7\\).",
          "So \\(2520 = 2^3 \\times 3^2 \\times 5 \\times 7\\). Check: \\(8 \\times 9 \\times 35 = 2520\\).",
        ],
        answer: "\\(2^3 \\times 3^2 \\times 5 \\times 7\\)",
      },
      practiceSet: [
        { prompt: "Write 180 as a product of primes.", answer: "\\(2^2 \\times 3^2 \\times 5\\)" },
        { prompt: "Write 588 as a product of primes.", answer: "\\(2^2 \\times 3 \\times 7^2\\)" },
        { prompt: "Write 4096 as a power of a prime.", answer: "\\(2^{12}\\)" },
        { prompt: "Can \\(6^n\\) end with the digit 0 for any natural number n?", answer: "No: \\(6^n = 2^n \\times 3^n\\) has no factor 5, and a number ending in 0 needs both 2 and 5" },
      ],
      pyqExampleId: "9893a8a0-c610-4c4a-be04-00161a319c75",
      traps: [
        {
          title: "A composite base",
          body: "A form like 4² × 3² has the right value but 4 is not prime. Break every base down until each one is a prime.",
        },
        {
          title: "One power off",
          body: "The options often differ only in one exponent. Count how many times you divided by each prime, and multiply back to check before you choose.",
        },
      ],
    },
  ],
};
