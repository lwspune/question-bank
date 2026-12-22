import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_RN_FTA_NOTE: SubtopicNote = {
  subtopicName: "Fundamental Theorem of Arithmetic",
  title: "The Fundamental Theorem of Arithmetic: One Number, One Set of Primes",
  oneLineDefinition:
    "Every composite number is a product of primes in exactly one way, if the order of the primes is ignored, so its prime powers can be read off and matched.",
  whyItMatters:
    "3 questions, all short. 2024 asked for m and n when 200 is written as a power of 2 times a power of 5 (one mark); 2025 asked for x, y and z when 40 is written as x to the power y times z (2 marks); 2026 asked for the statement of the theorem (one mark).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmrn-prime-powers",
      name: "Writing a number as prime powers and reading the powers",
      intuition:
        "Keep breaking the number with the smallest prime that divides it until only primes are left. Group equal primes as powers. Because the answer is unique, once you have it you can match it with any given form, like a power of 2 times a power of 5.",
      definition:
        "- Divide by 2 while the number is even, then try 3, 5, 7, 11 and so on.\n" +
        "- Write equal primes as a **power**: \\(3 \\times 3 \\times 3 = 3^3\\).\n" +
        "- Put the primes in increasing order and check that the product gives the number back.\n" +
        "- To find unknown powers, factorise first, then compare the two forms prime by prime: the power of each prime must be the same on both sides.",
      formula: {
        label: "A number as a product of prime powers",
        latex: "n = p_1^{a_1} \\times p_2^{a_2} \\times \\cdots \\times p_k^{a_k}",
        symbols: [
          { symbol: "\\(p_1, p_2, \\ldots\\)", meaning: "the different primes that divide the number" },
          { symbol: "\\(a_1, a_2, \\ldots\\)", meaning: "how many times each prime is used" },
        ],
      },
      authoredExample: {
        prompt: "Express 3087 as a product of prime powers.",
        steps: [
          "3087 is odd. Its digit sum is 18, so 3 divides it: \\(3087 = 3 \\times 1029\\).",
          "\\(1029 = 3 \\times 343\\), and \\(343 = 7 \\times 49 = 7 \\times 7 \\times 7\\).",
          "So \\(3087 = 3 \\times 3 \\times 7 \\times 7 \\times 7 = 3^2 \\times 7^3\\).",
          "Check: \\(9 \\times 343 = 3087\\).",
        ],
        answer: "\\(3087 = 3^2 \\times 7^3\\)",
      },
      selfCheckExample: {
        prompt: "Express 1617 as a product of its prime factors.",
        steps: [
          "\\(1617 = 3 \\times 539\\) (digit sum 15).",
          "\\(539 = 7 \\times 77 = 7 \\times 7 \\times 11\\).",
        ],
        answer: "\\(3 \\times 7^2 \\times 11\\)",
      },
      practiceSet: [
        { prompt: "Express 2156 as a product of prime powers.", answer: "\\(2^2 \\times 7^2 \\times 11\\)" },
        { prompt: "\\(2 \\times 3^2 \\times k = 126\\), where \\(k\\) is a prime. Find \\(k\\).", answer: "\\(126 \\div 18 = 7\\), so \\(k = 7\\)" },
        { prompt: "Is there a natural number \\(n\\) for which \\(6^n\\) has 0 as its last digit? Give the reason.", answer: "No. \\(6^n = 2^n \\times 3^n\\) has no prime 5, and a number ending in 0 must have both 2 and 5 among its primes" },
      ],
      pyqExampleId: "3290a000-4727-4a4b-98fb-66a49584658c",
      traps: [
        {
          title: "1 written as a factor",
          body: "1 is not a prime, so it is never part of a prime factorisation. A form like \\(3^2 \\times 7 \\times 1\\) is marked down.",
        },
        {
          title: "A power read as a product",
          body: "\\(7^3\\) means \\(7 \\times 7 \\times 7 = 343\\), not \\(7 \\times 3\\). Count how many times each prime appears; that count is the power.",
        },
        {
          title: "Guessing the powers",
          body: "Do not try values of the unknown powers one by one. Factorise the number fully first; the powers are then simply read off.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktmrn-theorem-words",
      name: "The statement of the theorem, phrase by phrase",
      intuition:
        "A one-mark statement is marked on its key phrases. Learn the sentence as four parts, and know what each part means so that none is dropped.",
      definition:
        "**Fundamental Theorem of Arithmetic:** every composite number can be expressed (factorised) as a product of primes, and this factorisation is unique, apart from the order in which the prime factors occur.",
      table: {
        columns: ["Phrase", "What it means", "Example"],
        rows: [
          {
            cells: ["Every composite number", "a number with a factor other than 1 and itself; a prime is already its own factorisation", "12, 35 and 91 are composite"],
            noteAmber: "Board 2026 asked for the full statement for one mark. Write all four phrases.",
            pyqExampleId: "a50c5387-1f43-460c-9e19-1c079312e76c",
          },
          { cells: ["can be expressed as a product of primes", "keep splitting until every factor is a prime", "\\(84 = 2 \\times 2 \\times 3 \\times 7\\)"] },
          { cells: ["this factorisation is unique", "every way of splitting ends with the same primes, each used the same number of times", "\\(4 \\times 15\\) and \\(6 \\times 10\\) both end as \\(2^2 \\times 3 \\times 5\\)"] },
          { cells: ["apart from the order", "a change of order is not a new factorisation", "\\(2 \\times 3 \\times 7\\) and \\(7 \\times 3 \\times 2\\) are the same"] },
        ],
        caption: "A number with two or more different splittings into primes would break the theorem, so no such number exists.",
      },
      practiceSet: [
        { prompt: "Is \\(5 \\times 7 \\times 11 + 7\\) a prime or a composite number? Give the reason.", answer: "Composite: it equals \\(7 \\times (5 \\times 11 + 1) = 7 \\times 56 = 392\\), so 7 is a factor" },
        { prompt: "Why does the theorem speak only of composite numbers?", answer: "A prime has no factors other than 1 and itself, so it is already a product of one prime" },
      ],
      pyqExampleId: "a50c5387-1f43-460c-9e19-1c079312e76c",
      traps: [
        {
          title: "Leaving out \"unique\"",
          body: "Saying only that a composite number is a product of primes misses the heart of the theorem. The word unique, with \"apart from the order\", must be in your answer.",
        },
        {
          title: "\"Every number\" for \"every composite number\"",
          body: "1 has no prime factors at all, and a prime is not split. The theorem is stated for composite numbers.",
        },
      ],
    },
  ],
};
