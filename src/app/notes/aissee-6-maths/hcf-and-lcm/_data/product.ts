import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_HL_PRODUCT_NOTE: SubtopicNote = {
  subtopicName: "Product of HCF and LCM",
  title: "Product of HCF and LCM",
  oneLineDefinition:
    "For any two numbers, HCF × LCM = the product of the two numbers; and numbers in a ratio a : b : c (with no common factor) are a, b and c times their HCF.",
  whyItMatters:
    "Five of the 12 questions are on this page, four EASY and one MODERATE. Four use HCF × LCM = first number × second number to find a missing number or a missing HCF, and one finds the HCF of three numbers in the ratio 3 : 4 : 5 from their LCM.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6hlpr-product",
      name: "HCF × LCM = product of the two numbers",
      intuition:
        "Take 12 and 18. Their HCF is 6 and their LCM is 36, and 6 × 36 = 216, which is exactly 12 × 18. This always works for two numbers, so knowing three of the four values gives the fourth.",
      definition:
        "- **For two numbers: HCF × LCM = first number × second number.**\n" +
        "- **Other number = (HCF × LCM) ÷ the given number.**\n" +
        "- **HCF = product ÷ LCM** and **LCM = product ÷ HCF.**\n" +
        "- Check: the HCF must divide both numbers and the LCM. If it does not, the numbers cannot exist.\n" +
        "- The rule is for **two** numbers only; it does not work for three.",
      formula: {
        label: "HCF and LCM of two numbers",
        latex: "\\text{HCF} \\times \\text{LCM} = a \\times b",
        symbols: [
          { symbol: "a, b", meaning: "the two numbers" },
        ],
      },
      authoredExample: {
        prompt: "The HCF and LCM of two numbers are 6 and 90. One of the numbers is 18. Find the other.",
        steps: [
          "\\(\\text{HCF} \\times \\text{LCM} = 6 \\times 90 = 540\\).",
          "Other number \\(= 540 \\div 18 = 30\\).",
          "Check: the HCF of 18 and 30 is 6 and their LCM is 90.",
        ],
        answer: "30",
      },
      selfCheckExample: {
        prompt: "The product of two numbers is 1,200 and their HCF is 10. Find their LCM.",
        steps: ["LCM = product ÷ HCF = 1200 ÷ 10."],
        answer: "120",
      },
      practiceSet: [
        { prompt: "The HCF of two numbers is 4 and their LCM is 48. One number is 12. Find the other.", answer: "192 ÷ 12 = 16" },
        { prompt: "Two numbers have a product of 2,160 and an LCM of 360. Find their HCF.", answer: "6" },
        { prompt: "The product of the LCM and HCF of two numbers is 391. One number is 17. Find the other.", answer: "23" },
        { prompt: "The HCF of two numbers is 9 and their LCM is 54. One number is 27. Find the other.", answer: "486 ÷ 27 = 18" },
      ],
      pyqExampleId: "a000d3db-629e-4987-a9f7-fd753079c3bf",
      traps: [
        {
          title: "Dividing by the wrong value",
          body: "The other number is HCF × LCM divided by the number you know. Dividing the LCM by the known number alone forgets the HCF.",
        },
        {
          title: "Using the rule for three numbers",
          body: "HCF × LCM equals the product only for two numbers. For 2, 3 and 4 the HCF is 1 and the LCM is 12, but the product is 24.",
        },
        {
          title: "Not checking the answer",
          body: "The HCF must divide both numbers and the LCM. With HCF 6 and LCM 90, an answer like 25 cannot be right, because 6 does not divide 25.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6hlpr-ratio",
      name: "Numbers in a ratio",
      intuition:
        "Numbers in the ratio 2 : 3 are 2 parts and 3 parts of the same size, such as 14 and 21 (parts of 7). That part size is exactly their HCF, so the whole question turns on finding one part.",
      definition:
        "- Numbers in the ratio **a : b : c**, where a, b and c share no common factor, can be written **ax, bx, cx**.\n" +
        "- Then the **HCF is x**, and the **LCM is (LCM of a, b, c) × x**.\n" +
        "- So from the LCM: **x = LCM ÷ (LCM of a, b, c)**, and that x is the HCF.\n" +
        "- Use the LCM of the ratio terms, not their product: for 2 : 3 : 4 it is 12.",
      formula: {
        label: "Ratio and HCF, LCM",
        latex: "\\text{HCF} = x \\qquad \\text{LCM} = \\text{LCM}(a, b, c) \\times x",
        symbols: [
          { symbol: "a, b, c", meaning: "the terms of the ratio, with no common factor" },
          { symbol: "x", meaning: "the size of one part" },
        ],
      },
      authoredExample: {
        prompt: "Two numbers are in the ratio 2 : 3 and their HCF is 7. Find their LCM.",
        steps: [
          "The numbers are \\(2 \\times 7 = 14\\) and \\(3 \\times 7 = 21\\).",
          "LCM \\(= (\\text{LCM of } 2 \\text{ and } 3) \\times 7 = 6 \\times 7 = 42\\).",
        ],
        answer: "42",
      },
      selfCheckExample: {
        prompt: "Two numbers are in the ratio 4 : 5 and their LCM is 180. Find their HCF.",
        steps: ["The LCM of 4 and 5 is 20, so 20 × HCF = 180."],
        answer: "9",
      },
      practiceSet: [
        { prompt: "Two numbers are in the ratio 3 : 5 and their HCF is 6. Find the numbers.", answer: "18 and 30" },
        { prompt: "Two numbers are in the ratio 5 : 7 and their LCM is 420. Find their HCF.", answer: "35 × HCF = 420, so 12" },
        { prompt: "Three numbers are in the ratio 2 : 3 : 4 and their HCF is 5. Find their LCM.", answer: "12 × 5 = 60" },
        { prompt: "Two numbers are in the ratio 2 : 5 and their LCM is 200. Find the larger number.", answer: "10 × HCF = 200, HCF = 20, so 100" },
      ],
      pyqExampleId: "003d1b19-2f54-4101-a648-cf297a1f1411",
      traps: [
        {
          title: "Multiplying the ratio terms",
          body: "For 2 : 3 : 4 the LCM of the terms is 12, not 2 × 3 × 4 = 24. Numbers 6, 9 and 12 have LCM 36, which is 12 × 3.",
        },
        {
          title: "Giving a number instead of the HCF",
          body: "x is the HCF itself. Once you know x, multiply by a ratio term only if the question asks for one of the numbers.",
        },
      ],
    },
  ],
};
