import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_SE_NUMBERS_NOTE: SubtopicNote = {
  subtopicName: "Number and Letter Series",
  title: "Number and Letter Series",
  oneLineDefinition:
    "A series follows one rule from term to term: a difference that stays the same or grows, a multiplier, a square or a cube, a list of primes, or a step through the alphabet; find the rule and carry it one step on.",
  whyItMatters:
    "Twelve of the eighteen questions, six EASY and six MODERATE. Four work with differences (growing, doubling, one wrong term, each term the sum of the two before), five multiply or use squares and primes, two are letter or letter-number series, and one counts the 5s in a row of digits.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9senu-diff",
      name: "Differences between terms",
      intuition:
        "Write the gaps between neighbouring terms under the series. If the gaps are equal, keep adding the same number. If they grow by a fixed amount or double, the gaps make their own small series, and the next gap tells you the next term.",
      definition:
        "- Write the **differences** between neighbouring terms.\n" +
        "- **Equal** differences: keep adding the same number.\n" +
        "- Differences that **grow by a fixed amount** (5, 10, 15) or **double** (4, 8, 16): find the next difference first.\n" +
        "- If the differences follow no pattern, try **each term = sum of the two before it** (1, 2, 3, 5, 8).\n" +
        "- **Wrong term:** find the rule from most of the terms, then find the one term that breaks it. The term after it should fit the rule.",
      formula: {
        label: "Next term",
        latex: "\\text{next term} = \\text{last term} + \\text{next difference}",
      },
      authoredExample: {
        prompt: "4, 7, 13, 25, 49, ?",
        steps: [
          "Differences: 3, 6, 12, 24. Each difference doubles.",
          "Next difference: \\(24 \\times 2 = 48\\). Next term: \\(49 + 48 = 97\\).",
        ],
        answer: "97",
      },
      selfCheckExample: {
        prompt: "Find the wrong term: 5, 12, 19, 27, 33, 40",
        steps: ["Most gaps are 7: 5, 12, 19, 26, 33, 40. The term 27 should be 26."],
        answer: "27",
      },
      practiceSet: [
        { prompt: "3, 5, 9, 15, 23, ?", answer: "33", method: "Differences 2, 4, 6, 8, then 10." },
        { prompt: "4, 5, 9, 14, 23, ?", answer: "37", method: "Each term is the sum of the two before: 14 + 23." },
        { prompt: "10, 11, 13, 17, 25, ?", answer: "41", method: "Differences 1, 2, 4, 8, then 16." },
        { prompt: "Find the wrong term: 1200, 1350, 1500, 1660, 1800", answer: "1660", method: "The gap is 150, so 1650 belongs there." },
      ],
      pyqExampleId: "43321fbb-38bc-41f8-a1c5-64e9a23e9709",
      traps: [
        {
          title: "Stopping at the first gaps",
          body: "When the gaps are not equal, look at the gaps between the gaps. In 6, 11, 21, 36 the gaps 5, 10, 15 grow by 5 each time.",
        },
        {
          title: "Calling the term after the wrong one wrong",
          body: "When one term is wrong, two gaps look odd: the one before it and the one after it. The wrong term is the one between them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9senu-times",
      name: "Multiplying, powers and primes",
      intuition:
        "When the terms grow very fast, the rule is multiplying, not adding. Divide each term by the one before it and look at what you get. Also keep an eye out for squares (1, 9, 25, 49), cubes and the prime numbers, which make series of their own.",
      definition:
        "- **Ratios:** divide each term by the one before. They may be equal (×3, ×3) or grow (×2, ×3, ×4).\n" +
        "- **Powers:** squares (1, 4, 9, 16), squares of odd numbers (1, 9, 25), cubes (1, 8, 27), or a term squared plus 1.\n" +
        "- **Primes** have exactly two factors: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37. The number 1 is not prime.\n" +
        "- A series can **rise and then fall**: multiply by smaller and smaller numbers, then divide.",
      formula: {
        label: "Primes to know",
        latex: "2,\\ 3,\\ 5,\\ 7,\\ 11,\\ 13,\\ 17,\\ 19,\\ 23,\\ 29,\\ 31,\\ 37",
      },
      authoredExample: {
        prompt: "2, 6, 24, 120, ?",
        steps: [
          "Ratios: \\(6 \\div 2 = 3\\), \\(24 \\div 6 = 4\\), \\(120 \\div 24 = 5\\).",
          "The multiplier grows by 1, so next multiply by 6: \\(120 \\times 6 = 720\\).",
        ],
        answer: "720",
      },
      selfCheckExample: {
        prompt: "4, 16, 36, 64, ?, 144",
        steps: ["These are the squares of even numbers: \\(2^2, 4^2, 6^2, 8^2\\), then \\(10^2\\), then \\(12^2 = 144\\)."],
        answer: "100",
      },
      practiceSet: [
        { prompt: "5, 10, 30, 120, ?", answer: "600", method: "×2, ×3, ×4, then ×5." },
        { prompt: "2, 5, 26, ?", answer: "677", method: "Each term squared plus 1: \\(26^2 + 1\\)." },
        { prompt: "11, 13, 17, 19, 23, ?", answer: "29", method: "The prime numbers in order." },
        { prompt: "1, 8, 27, 64, ?", answer: "125", method: "The cubes: \\(5^3\\)." },
      ],
      pyqExampleId: "795f0402-8ba4-4037-81ac-d6c51d478215",
      traps: [
        {
          title: "Adding when the series multiplies",
          body: "7, 14, 42, 168 has gaps 7, 28, 126 with no clear pattern, but the ratios ×2, ×3, ×4 are plain. Try dividing when the terms jump fast.",
        },
        {
          title: "Counting 1 or 9 as prime",
          body: "1 has only one factor and 9 = 3 × 3, so neither is prime. After 7 the next prime is 11.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9senu-letters",
      name: "Letters, letter-numbers and counting",
      intuition:
        "In a letter series, turn each letter into its place number (A = 1 to Z = 26) and treat it like a number series. In a letter-number series, the letters and the numbers have rules of their own. And when a question asks you to count digits that meet two conditions, check each digit against both, one at a time.",
      definition:
        "- Change letters to **place numbers** and find the steps (+3, or +1, +2, +3).\n" +
        "- In a term like **11I**, the number and the letter follow **separate** rules.\n" +
        "- In groups like **cba, cbaa, cbbaa**, count how many of each letter there are; usually one letter is added each time in a fixed order.\n" +
        "- **Counting with conditions:** go through the row one digit at a time, mark every digit that meets the first condition, then cross out those that fail the second.",
      formula: {
        label: "Moving a letter",
        latex: "\\text{next place} = \\text{last place} + \\text{next step}",
      },
      authoredExample: {
        prompt: "2D, 5F, 10I, 17M, ?",
        steps: [
          "Numbers 2, 5, 10, 17: gaps 3, 5, 7, so next gap 9 and the number is 26.",
          "Letters D (4), F (6), I (9), M (13): steps 2, 3, 4, so next step 5 and the letter is R (18).",
        ],
        answer: "26R",
      },
      selfCheckExample: {
        prompt: "ab, abb, aabb, aabbb, ?",
        steps: ["Count (a, b): (1, 1), (1, 2), (2, 2), (2, 3). A b is added, then an a, by turns, so next is (3, 3)."],
        answer: "aaabbb",
      },
      practiceSet: [
        { prompt: "B, E, H, K, ?", answer: "N", method: "Each letter moves 3 places forward." },
        { prompt: "Z, X, U, Q, ?", answer: "L", method: "Steps back of 2, 3, 4, then 5: Q (17) − 5 = L (12)." },
        { prompt: "1A, 4C, 9E, 16G, ?", answer: "25I", method: "Squares, and letters that skip one." },
        { prompt: "In the row 7 2 3 7 5 7 2 7 8 2 7, how many 7s come just after a 2?", answer: "2", method: "The 7s in 2 7 8 and in the final 2 7." },
      ],
      pyqExampleId: "8d27f6a5-28e7-4f32-9e19-ddee7bb71549",
      traps: [
        {
          title: "Giving the letters the numbers' rule",
          body: "In a term like 20K, the number may grow by 9 while the letter moves only 4. Work out each part on its own.",
        },
        {
          title: "Checking only one condition",
          body: "A 5 with a 3 before it still fails if the question says \"not followed by 8\" and an 8 comes next. Check every marked digit against both conditions.",
        },
      ],
    },
  ],
};
