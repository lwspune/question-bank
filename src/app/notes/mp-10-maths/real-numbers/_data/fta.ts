import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_RN_FTA_NOTE: SubtopicNote = {
  subtopicName: "Fundamental Theorem of Arithmetic",
  title: "Prime Factors and the Fundamental Theorem of Arithmetic",
  oneLineDefinition:
    "A composite number splits into primes in only one way, if we ignore the order in which the primes are written.",
  whyItMatters:
    "5 questions, all written. The paper asked for 140 as a product of primes in 2023 and again in 2024, and for 148 in 2025. In 2025 it also asked for the statement of the theorem, with an OR that asks why 7 × 11 × 13 + 13 and 7 × 6 × 5 × 4 × 3 × 2 × 1 + 5 are composite.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmrn-prime-split",
      name: "Breaking a number into its prime factors",
      intuition:
        "Think of the number as a block you keep cutting with the smallest prime that fits. When only primes are left, you have its prime factors. Every way of cutting ends with the same primes.",
      definition:
        "- A **prime** number has only two factors: 1 and the number itself. 1 is **not** prime.\n" +
        "- A **composite** number has a factor other than 1 and itself, so it can be split further.\n" +
        "- **Method:** divide by 2 until the number is odd, then try 3, 5, 7, 11, 13 and so on. Stop when the last part is 1.\n" +
        "- Collect equal primes as **powers** and write the primes in increasing order.\n" +
        "- **Check:** each base is a prime, and the product gives back the number.",
      formula: {
        label: "A number as a product of prime powers",
        latex: "n = p_1^{a_1} \\times p_2^{a_2} \\times \\cdots \\times p_k^{a_k}, \\quad p_1 < p_2 < \\cdots < p_k",
      },
      authoredExample: {
        prompt: "Express 1176 as a product of its prime factors.",
        steps: [
          "\\(1176 = 2 \\times 588 = 2 \\times 2 \\times 294 = 2 \\times 2 \\times 2 \\times 147\\).",
          "147 is odd; the digit sum is 12, so 3 divides it: \\(147 = 3 \\times 49\\).",
          "\\(49 = 7 \\times 7\\).",
          "So \\(1176 = 2^3 \\times 3 \\times 7^2\\). Check: \\(8 \\times 3 \\times 49 = 1176\\).",
        ],
        answer: "\\(1176 = 2^3 \\times 3 \\times 7^2\\)",
      },
      selfCheckExample: {
        prompt: "Express 270 as a product of its prime factors.",
        steps: [
          "\\(270 = 2 \\times 135\\).",
          "\\(135 = 3 \\times 45 = 3 \\times 3 \\times 15 = 3 \\times 3 \\times 3 \\times 5\\).",
          "So \\(270 = 2 \\times 3^3 \\times 5\\).",
        ],
        answer: "\\(2 \\times 3^3 \\times 5\\)",
      },
      practiceSet: [
        { prompt: "Express 1155 as a product of its prime factors.", answer: "\\(3 \\times 5 \\times 7 \\times 11\\)" },
        { prompt: "Express 2448 as a product of its prime factors.", answer: "\\(2^4 \\times 3^2 \\times 17\\)" },
        { prompt: "Write 729 as a power of a prime.", answer: "\\(3^6\\)" },
      ],
      pyqExampleId: "ec113817-dda3-4b25-a8d4-f3e05ccc2b76",
      traps: [
        {
          title: "Writing 1 as a factor",
          body: "1 is not a prime, so it never appears in a prime factorisation. Writing 2 × 3 × 1 for 6 is marked wrong.",
        },
        {
          title: "Stopping at a number that only looks prime",
          body: "51, 91 and 119 look prime but are 3 × 17, 7 × 13 and 7 × 17. Test each last part with the primes up to its square root before you stop.",
        },
        {
          title: "Leaving a base that is not prime",
          body: "2² × 9 equals 36, but 9 is not prime. Every base must be prime, so the answer is 2² × 3².",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmrn-theorem-composite",
      name: "The theorem, and showing a number is composite",
      intuition:
        "If a sum has the same number hidden in every term, you can take that number out as a common factor. The sum is then that number times something bigger than 1, so it cannot be prime.",
      definition:
        "- **Fundamental Theorem of Arithmetic:** every composite number can be expressed (factorised) as a product of primes, and this factorisation is **unique**, apart from the order in which the prime factors occur.\n" +
        "- Write the statement in full. The words **unique** and **apart from the order** carry the marks.\n" +
        "- **To show a number is composite:** take out a factor common to every term, then show the bracket is more than 1.\n" +
        "- A number with a factor other than 1 and itself is composite.",
      formula: {
        label: "Taking out a common factor",
        latex: "a \\times b \\times c + c = c\\,(a \\times b + 1)",
      },
      authoredExample: {
        prompt: "Explain why \\(17 \\times 19 \\times 23 + 19\\) is a composite number.",
        steps: [
          "Both terms have the factor 19: \\(17 \\times 19 \\times 23 + 19 = 19 \\times (17 \\times 23 + 1)\\).",
          "\\(17 \\times 23 + 1 = 391 + 1 = 392\\).",
          "So the number is \\(19 \\times 392 = 7448\\), which has the factors 19 and 392 besides 1 and itself.",
        ],
        answer: "It is composite, because it equals \\(19 \\times 392\\).",
      },
      selfCheckExample: {
        prompt: "Explain why \\(3 \\times 17 \\times 29 + 29\\) is a composite number.",
        steps: [
          "Take out 29: \\(3 \\times 17 \\times 29 + 29 = 29 \\times (3 \\times 17 + 1)\\).",
          "\\(3 \\times 17 + 1 = 52\\), so the number is \\(29 \\times 52 = 1508\\).",
          "It has the factor 29 besides 1 and itself.",
        ],
        answer: "Composite: it equals \\(29 \\times 52\\).",
      },
      practiceSet: [
        { prompt: "State the Fundamental Theorem of Arithmetic.", answer: "Every composite number can be written as a product of primes, and this factorisation is unique apart from the order of the prime factors." },
        { prompt: "Explain why \\(23 \\times 31 + 31\\) is a composite number.", answer: "It equals \\(31 \\times (23 + 1) = 31 \\times 24 = 744\\), so 31 is a factor." },
        { prompt: "Can \\(8^n\\) end with the digit 0 for any natural number n?", answer: "No. \\(8^n = 2^{3n}\\) has only the prime 2, and a number ending in 0 needs the prime 5 as well." },
      ],
      pyqExampleId: "75317839-aca7-49d2-a0a4-46ce3010b657",
      traps: [
        {
          title: "Leaving out the word unique",
          body: "Saying only that a number is a product of primes gives half the statement. Add that the factorisation is unique apart from the order of the primes.",
        },
        {
          title: "Calling a number composite because it is large",
          body: "Size proves nothing. Show the common factor in a line of working, then say the number has a factor other than 1 and itself.",
        },
        {
          title: "Adding 1 instead of a common factor",
          body: "2 × 3 × 5 × 7 + 1 = 211 has no factor common to both terms, and 211 is prime. The trick works only when the number added is also a factor of the product.",
        },
      ],
    },
  ],
};
