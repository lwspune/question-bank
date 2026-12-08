import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_HL_PRODUCT_NOTE: SubtopicNote = {
  subtopicName: "HCF, LCM and the Product of Two Numbers",
  title: "HCF, LCM and the Product of Two Numbers",
  oneLineDefinition:
    "For any two numbers, HCF × LCM equals the product of the numbers; for two primes or two co-primes the HCF is 1, so the LCM is simply their product.",
  whyItMatters:
    "Four of the sixteen questions are on this page, one EASY, two MODERATE and the chapter's one HARD question. Two find a missing number from the HCF and LCM, one gives the product of two co-primes, and one splits an LCM of 161 into two primes.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6hlpr-rule",
      name: "HCF × LCM = product of the two numbers",
      intuition:
        "Take 12 and 18. Their HCF is 6 and their LCM is 36, and 6 × 36 = 216 = 12 × 18. This always works for two numbers, so knowing three of the four (the two numbers, the HCF, the LCM) gives you the fourth.",
      definition:
        "- For **two** numbers a and b: **HCF × LCM = a × b**.\n" +
        "- So the **other number = HCF × LCM ÷ the known number**.\n" +
        "- The HCF always divides the LCM, and it divides both numbers.\n" +
        "- The rule is for **two** numbers only, not three.",
      formula: {
        label: "Two numbers",
        latex: "\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b",
        symbols: [
          { symbol: "a, b", meaning: "the two numbers" },
        ],
      },
      authoredExample: {
        prompt: "The HCF of two numbers is 12 and their LCM is 180. One number is 36. Find the other.",
        steps: [
          "Other number \\(= \\frac{12 \\times 180}{36} = \\frac{2160}{36} = 60\\).",
          "Check: 12 divides both 36 and 60, and the LCM of 36 and 60 is 180.",
        ],
        answer: "60",
      },
      selfCheckExample: {
        prompt: "The HCF of two numbers is 4 and their LCM is 48. One number is 12. Find the other.",
        steps: ["\\(4 \\times 48 \\div 12 = 16\\)."],
        answer: "16",
      },
      practiceSet: [
        { prompt: "The product of two numbers is 600 and their HCF is 10. Find their LCM.", answer: "60" },
        { prompt: "The HCF of two numbers is 9 and their LCM is 270. One number is 54. Find the other.", answer: "45" },
        { prompt: "The LCM of two numbers is 20 times their HCF, and LCM + HCF = 420. Find the HCF.", answer: "21 × HCF = 420, so HCF = 20" },
        { prompt: "The LCM of two numbers is 10 times their HCF and the sum of their HCF and LCM is 330. One number is 60. Find the other.", answer: "HCF 30, LCM 300, other = 30 × 300 ÷ 60 = 150" },
      ],
      pyqExampleId: "c9784906-974c-4ae0-8ddc-2c732ab90cb2",
      traps: [
        {
          title: "Using the rule for three numbers",
          body: "HCF × LCM = product holds for TWO numbers only.",
        },
        {
          title: "Splitting LCM + HCF wrongly",
          body: "If LCM = 28 × HCF and LCM + HCF = 1740, then 29 × HCF = 1740, so HCF = 60. Count the HCF itself as one more part.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6hlpr-coprime",
      name: "Primes and co-prime numbers",
      intuition:
        "7 and 23 share no factor except 1, so nothing can be saved when building a common multiple: the smallest number both divide is 7 × 23 = 161. The same is true of any two numbers whose HCF is 1, such as 9 and 13.",
      definition:
        "- A **prime** has exactly two factors, 1 and itself: 2, 3, 5, 7, 11, 13, 17, 19, 23, ....\n" +
        "- **Co-prime** numbers have **HCF 1**. They need not be prime themselves: 8 and 15 are co-prime.\n" +
        "- For two co-primes (or two different primes): **HCF = 1** and **LCM = their product**.\n" +
        "- To split an LCM of two primes, factorise it: 161 = 7 × 23.",
      formula: {
        label: "Co-primes",
        latex: "\\text{HCF}(a, b) = 1 \\Rightarrow \\text{LCM}(a, b) = a \\times b",
        symbols: [
          { symbol: "a, b", meaning: "two co-prime numbers" },
        ],
      },
      authoredExample: {
        prompt: "The LCM of two prime numbers p and q (p > q) is 143. Find p − q.",
        steps: [
          "The LCM of two primes is their product: \\(143 = 11 \\times 13\\).",
          "So p = 13, q = 11, and \\(p - q = 2\\).",
        ],
        answer: "2",
      },
      selfCheckExample: {
        prompt: "Are 9 and 16 co-prime?",
        steps: ["9 = 3 × 3 and 16 = 2 × 2 × 2 × 2 share no prime, so their HCF is 1."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "The product of two co-prime numbers is 91. Find their LCM.", answer: "91" },
        { prompt: "Find the HCF of 25 and 36.", answer: "1, they are co-prime" },
        { prompt: "The LCM of two primes is 77. Find the primes.", answer: "7 and 11" },
        { prompt: "Find the LCM of 8 and 9.", answer: "72" },
      ],
      pyqExampleId: "c66b6136-b2e1-43ab-bcbc-575974bb3485",
      traps: [
        {
          title: "Thinking co-prime means both are prime",
          body: "Co-prime only means the HCF is 1. 8 and 15 are co-prime though neither is prime.",
        },
        {
          title: "Mixing up which prime is larger",
          body: "If x > y and the primes are 7 and 23, then x = 23 and y = 7. 3y − x is then 21 − 23 = −2.",
        },
      ],
    },
  ],
};
