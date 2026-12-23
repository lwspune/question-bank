import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_RN_HCF_NOTE: SubtopicNote = {
  subtopicName: "HCF and LCM by Prime Factorisation",
  title: "HCF and LCM by Prime Factorisation: the Method Step by Step",
  oneLineDefinition:
    "To find an HCF or LCM, split each number into prime powers, then take the shared primes at their lowest power for the HCF and every prime at its highest power for the LCM.",
  whyItMatters:
    "4 questions. Three are one-mark parts: the HCF of 95 and 152 as a fill in the blank (2023), the LCM of two numbers given as prime powers (2024) and the HCF of two small numbers as an MCQ (2026). The fourth, a 2025 written answer, asked the HCF and LCM of 12, 15 and 21.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmrn-hcf-lcm-method",
      name: "The prime factorisation method for HCF and LCM",
      intuition:
        "Lay the prime factors of the numbers side by side like rows of bricks. The bricks that every row has, in the smallest stack, build the HCF. The tallest stack of each kind of brick, from whichever row has it, builds the LCM.",
      definition:
        "- **Step 1:** write every number as a product of prime powers.\n" +
        "- **Step 2 (HCF):** pick the primes that appear in **every** number; give each its **smallest** power; multiply.\n" +
        "- **Step 3 (LCM):** pick **every** prime that appears in any number; give each its **greatest** power; multiply.\n" +
        "- If no prime is shared, the HCF is 1 and the numbers are **co-prime**.\n" +
        "- A quick check: the HCF must divide every number, and every number must divide the LCM.",
      formula: {
        label: "HCF and LCM from prime powers",
        latex: "\\text{HCF} = \\prod p^{\\min}, \\qquad \\text{LCM} = \\prod p^{\\max}",
      },
      authoredExample: {
        prompt: "Find the HCF and LCM of 18, 24 and 30 by the prime factorisation method.",
        steps: [
          "\\(18 = 2 \\times 3^2\\), \\(24 = 2^3 \\times 3\\), \\(30 = 2 \\times 3 \\times 5\\).",
          "Common primes 2 and 3, smallest powers \\(2^1\\) and \\(3^1\\): HCF \\(= 2 \\times 3 = 6\\).",
          "All primes 2, 3, 5, greatest powers \\(2^3\\), \\(3^2\\), \\(5^1\\): LCM \\(= 8 \\times 9 \\times 5 = 360\\).",
        ],
        answer: "HCF = 6, LCM = 360",
      },
      selfCheckExample: {
        prompt: "Find the HCF of 91 and 143.",
        steps: [
          "\\(91 = 7 \\times 13\\) and \\(143 = 11 \\times 13\\). The only common prime is 13.",
        ],
        answer: "HCF = 13",
      },
      practiceSet: [
        {
          prompt: "Find the HCF and LCM of 45 and 75.",
          answer: "\\(45 = 3^2 \\times 5\\), \\(75 = 3 \\times 5^2\\): HCF \\(= 3 \\times 5 = 15\\), LCM \\(= 3^2 \\times 5^2 = 225\\).",
        },
        {
          prompt: "Find the HCF of 99 and 121.",
          answer: "\\(99 = 3^2 \\times 11\\), \\(121 = 11^2\\): HCF = 11.",
        },
        {
          prompt: "Fill in the blank: the HCF of two co-prime numbers is ______.",
          answer: "1",
        },
      ],
      pyqExampleId: "f03d78c0-827f-4ef6-8018-15da3a91ea8d",
      traps: [
        {
          title: "Picking the LCM option for an HCF question",
          body: "An MCQ often offers the LCM, or the product of the numbers, as a wrong choice. The HCF can never be bigger than the smaller number.",
        },
        {
          title: "Taking the greatest power for the HCF",
          body: "If one number has \\(3^5\\) and the other \\(3^3\\), the HCF keeps only \\(3^3\\), because only three 3s are shared.",
        },
      ],
    },
  ],
};
