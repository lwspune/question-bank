import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_RN_FUNDAMENTAL_THEOREM_NOTE: SubtopicNote = {
  subtopicName: "Fundamental Theorem of Arithmetic",
  title: "The Fundamental Theorem of Arithmetic",
  oneLineDefinition:
    "Every composite number can be written as a product of primes in exactly one way, apart from the order of the factors; this one fact settles exponents in a factorisation, whether a power can end in 0, and why numbers such as 7 × 11 × 13 + 13 are composite.",
  whyItMatters:
    "63 questions, fifty-five of them from the board papers. Every year from 2023 to 2026 the board asked whether a power such as 4ⁿ, 6ⁿ or 8ⁿ can end in the digit 0, often as an assertion-reason item. Composite-number checks came in 2024, 2025 and 2026, and MCQs on a prime factorisation every year from 2023 to 2025.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmrn-prime-factorisation",
      name: "Prime factorisation and the Fundamental Theorem",
      intuition:
        "Primes are the building blocks of whole numbers. Keep dividing by the smallest prime that goes in, and the primes you collect are the number's one and only recipe.",
      definition:
        "- **Fundamental Theorem of Arithmetic:** every composite number can be expressed as a **product of primes**, and this factorisation is **unique**, apart from the order in which the primes occur.\n" +
        "- To factorise, divide repeatedly by the **smallest prime** that divides the number (2, then 3, then 5, and so on) until the quotient is 1.\n" +
        "- Write the answer in **power form**, primes in ascending order: \\(2^a \\times 3^b \\times 5^c \\times \\dots\\)\n" +
        "- A prime written **without a power** has exponent **1**.\n" +
        "- Because the factorisation is unique, if \\(N = 2^x \\times 3^y\\) you can read \\(x\\) and \\(y\\) straight off the factorisation of \\(N\\).",
      formula: {
        label: "Unique prime factorisation",
        latex: "N = p_1^{a_1} \\times p_2^{a_2} \\times \\dots \\times p_k^{a_k}, \\quad p_1 < p_2 < \\dots < p_k \\text{ primes}",
      },
      authoredExample: {
        prompt: "Express 2772 as a product of its prime factors.",
        steps: [
          "\\(2772 \\div 2 = 1386\\), \\(1386 \\div 2 = 693\\).",
          "\\(693 \\div 3 = 231\\), \\(231 \\div 3 = 77\\).",
          "\\(77 \\div 7 = 11\\), and 11 is prime.",
          "So \\(2772 = 2^2 \\times 3^2 \\times 7 \\times 11\\).",
        ],
        answer: "\\(2772 = 2^2 \\times 3^2 \\times 7 \\times 11\\)",
      },
      selfCheckExample: {
        prompt: "If \\(1400 = 2^a \\times 5^b \\times 7^c\\), find \\(a + b + c\\).",
        steps: [
          "\\(1400 = 14 \\times 100 = (2 \\times 7) \\times (2^2 \\times 5^2)\\).",
          "So \\(1400 = 2^3 \\times 5^2 \\times 7^1\\): \\(a = 3\\), \\(b = 2\\), \\(c = 1\\).",
          "\\(a + b + c = 6\\).",
        ],
        answer: "6",
      },
      practiceSet: [
        { prompt: "Express 588 as a product of its prime factors.", answer: "\\(2^2 \\times 3 \\times 7^2\\)" },
        { prompt: "Express 1155 as a product of its prime factors.", answer: "\\(3 \\times 5 \\times 7 \\times 11\\)" },
        { prompt: "If \\(720 = 2^p \\times 3^q \\times 5\\), find \\(p - q\\).", answer: "\\(720 = 2^4 \\times 3^2 \\times 5\\), so \\(p - q = 2\\)" },
        { prompt: "Find the sum of the exponents in the prime factorisation of 2002.", answer: "\\(2002 = 2 \\times 7 \\times 11 \\times 13\\): sum 4" },
      ],
      pyqExampleId: "ce5090fc-f59e-4d0c-a79b-e896a21b5283",
      traps: [
        {
          title: "A bare prime counted as exponent 0",
          body: "A prime written without a power has exponent 1. In the sum of the exponents of 4004 = 2² × 7 × 11 × 13, the 7, 11 and 13 add 1 each, so the sum is 5 (board 2025).",
        },
        {
          title: "Stopping before every factor is prime",
          body: "Keep dividing until each factor is prime. 2520 = 2³ × 3² × 5 × 7, not 2³ × 9 × 35; reading the exponent of 3 needs 3², not 9 (board 2024).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmrn-ending-digit",
      name: "When can a power end in the digit 0?",
      intuition:
        "A number ends in 0 only if it is a multiple of 10 = 2 × 5. Raising a number to a power never brings in a new prime, so if 2 or 5 is missing from the base, it is missing from every power.",
      definition:
        "- A number ends with the digit **0** exactly when it is divisible by **10**, that is, when its prime factorisation contains **both 2 and 5**.\n" +
        "- The primes of \\(x^n\\) are the **same primes** as those of \\(x\\), only with bigger powers (uniqueness of factorisation).\n" +
        "- So \\(x^n\\) can end in 0 only if \\(x\\) itself has both 2 and 5 as prime factors.\n" +
        "- \\(4^n = 2^{2n}\\) has no 5, \\(6^n = 2^n 3^n\\) has no 5, \\(15^n = 3^n 5^n\\) has no 2: **none** of them ends in 0.\n" +
        "- The same idea answers \"can the unit digit be even?\": \\(3^n\\) has no factor 2, so its unit digit is never even.",
      formula: {
        label: "Ending in 0",
        latex: "x^n \\text{ ends in } 0 \\iff 2 \\mid x \\text{ and } 5 \\mid x",
      },
      authoredExample: {
        prompt: "Check whether \\(12^n\\) can end with the digit 0 for any natural number \\(n\\).",
        steps: [
          "\\(12 = 2^2 \\times 3\\), so \\(12^n = 2^{2n} \\times 3^n\\).",
          "For \\(12^n\\) to end in 0 it must be divisible by 5, so 5 would have to appear in its prime factorisation.",
          "By the Fundamental Theorem the only primes in \\(12^n\\) are 2 and 3. So 5 never appears.",
          "Hence \\(12^n\\) can never end with the digit 0.",
        ],
        answer: "No; 12ⁿ = 2²ⁿ × 3ⁿ has no prime factor 5",
      },
      selfCheckExample: {
        prompt: "Can \\(9^n\\) end with an even digit for some natural number \\(n\\)?",
        steps: [
          "\\(9^n = 3^{2n}\\): its only prime factor is 3.",
          "An even number has 2 as a prime factor, and 2 is missing here.",
          "So \\(9^n\\) is always odd; its unit digit is 9 or 1.",
        ],
        answer: "No; 9ⁿ = 3²ⁿ has no factor 2",
      },
      practiceSet: [
        { prompt: "Can \\(14^n\\) end with the digit 0? Give a reason.", answer: "No; 14ⁿ = 2ⁿ × 7ⁿ has no prime factor 5" },
        { prompt: "Can \\(25^n\\) end with the digit 0? Give a reason.", answer: "No; 25ⁿ = 5²ⁿ has no prime factor 2" },
        { prompt: "Does \\(20^n\\) end with the digit 0 for every natural number n?", answer: "Yes; 20ⁿ = 2²ⁿ × 5ⁿ has both 2 and 5" },
        { prompt: "Which digits can be the unit digit of \\(2^n\\)?", answer: "2, 4, 8, 6 (never 0)" },
      ],
      pyqExampleId: "09664aa4-0517-4282-946b-1eaf444262dd",
      traps: [
        {
          title: "Having 2 is not enough",
          body: "4ⁿ and 8ⁿ have plenty of 2s but no 5, so they never end in 0. A number ends in 0 only when both 2 and 5 are present (board 2025 MCQ on 8ⁿ and assertion-reason on 4ⁿ).",
        },
        {
          title: "A wrong reason beside a true assertion",
          body: "5ⁿ cannot end in 0 is true, but 'the prime factorisation of 5 has the two factors 1 and 5' is false: 1 is not a prime, and 5 is its own factorisation. So the assertion is true and the reason false (board 2023).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmrn-composite",
      name: "Showing a number is composite",
      intuition:
        "Do not multiply out. If every term of a sum shares a factor, take it out: the number is then a product of two numbers bigger than 1, which is what composite means.",
      definition:
        "- A **prime** has exactly two factors, 1 and itself. A **composite** number has a factor other than 1 and itself.\n" +
        "- **1** is **neither prime nor composite**. **2** is the **only even prime**.\n" +
        "- For a number like \\(7 \\times 11 \\times 13 + 13\\), take out the **common factor**: \\(13(7 \\times 11 + 1) = 13 \\times 78\\).\n" +
        "- Both factors are greater than 1, so the number has a factor other than 1 and itself: it is **composite**.\n" +
        "- In letters: for primes \\(p, q, r\\), \\(pqr + q = q(pr + 1)\\), which is composite.",
      formula: {
        label: "Common factor test",
        latex: "a \\times b + a = a\\,(b + 1), \\quad a > 1,\\; b + 1 > 1 \\Rightarrow \\text{composite}",
      },
      authoredExample: {
        prompt: "Show that \\(2 \\times 5 \\times 13 + 13\\) is a composite number.",
        steps: [
          "Both terms have the factor 13.",
          "\\(2 \\times 5 \\times 13 + 13 = 13\\,(2 \\times 5 + 1) = 13 \\times 11\\).",
          "So the number, 143, has the factors 11 and 13 besides 1 and itself.",
        ],
        answer: "Composite: it equals 13 × 11",
      },
      selfCheckExample: {
        prompt: "Is \\(6 \\times 5 \\times 4 \\times 3 \\times 2 \\times 1 + 3\\) prime or composite?",
        steps: [
          "Take out 3: \\(3\\,(6 \\times 5 \\times 4 \\times 2 \\times 1 + 1) = 3 \\times 241\\).",
          "Both factors exceed 1.",
        ],
        answer: "Composite: it equals 3 × 241 = 723",
      },
      practiceSet: [
        { prompt: "Show that \\(3 \\times 7 \\times 17 + 17\\) is composite.", answer: "It equals 17 × (21 + 1) = 17 × 22" },
        { prompt: "Is the natural number 1 prime, composite or neither?", answer: "Neither prime nor composite" },
        { prompt: "Which is the only even prime number?", answer: "2" },
        { prompt: "Is \\(5 \\times 7 \\times 9 + 5\\) composite?", answer: "Yes; it equals 5 × (63 + 1) = 5 × 64" },
      ],
      pyqExampleId: "d6d7a2e9-2883-4776-bdc4-cfc5192e2127",
      traps: [
        {
          title: "Calling 1 a prime or 2 composite",
          body: "1 has only one factor, so it is neither prime nor composite; 2 is prime, the only even prime (board 2026 MCQs).",
        },
        {
          title: "Multiplying out instead of factorising",
          body: "Expanding 3 × 11 × 13 + 3 to 432 hides the reason. Take out the common factor: 3 × (143 + 1) = 3 × 144 shows at once it is composite (board 2024, 2025 and 2026).",
        },
      ],
    },
  ],
};
