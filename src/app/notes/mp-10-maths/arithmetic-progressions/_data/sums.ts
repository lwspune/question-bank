import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_AP_SUMS_NOTE: SubtopicNote = {
  subtopicName: "Sum of First n Terms of an AP",
  title: "Adding Up an AP: The Sum of n Terms",
  oneLineDefinition:
    "The sum of the first n terms of an AP is n/2 times (2a + (n − 1)d), which is the same as n/2 times the first term plus the last term.",
  whyItMatters:
    "3 questions. Twice the board asked only for a formula in one sentence: the sum of the first n terms of an AP (2023) and the sum of the first n positive integers (2026). In 2024 a 2-mark written question asked for the sum of a falling AP whose last term was given.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmap-sum-formula",
      name: "Using the sum formula",
      intuition:
        "Write the terms forwards and then backwards under them. Each pair, first with last, second with second last, adds to the same total a + l. There are n terms, so the sum is half of n such totals.",
      definition:
        "- \\(S_n = \\dfrac{n}{2}\\left[2a + (n - 1)d\\right]\\) when \\(a\\), \\(d\\) and \\(n\\) are known.\n" +
        "- \\(S_n = \\dfrac{n}{2}(a + l)\\) when the **last term** \\(l\\) is known.\n" +
        "- If the last term is given but \\(n\\) is not, first find \\(n\\) from \\(l = a + (n - 1)d\\).\n" +
        "- Write the formula before the numbers in a written answer.",
      formula: {
        label: "Sum of n terms",
        latex: "S_n = \\frac{n}{2}\\left[2a + (n - 1)d\\right] = \\frac{n}{2}(a + l)",
        symbols: [
          { symbol: "\\(S_n\\)", meaning: "sum of the first n terms" },
          { symbol: "\\(l\\)", meaning: "last term of the n terms" },
        ],
      },
      authoredExample: {
        prompt: "Find the sum of the first 12 terms of the AP \\(3, 8, 13, \\ldots\\)",
        steps: [
          "\\(a = 3\\), \\(d = 5\\), \\(n = 12\\).",
          "\\(S_n = \\dfrac{n}{2}\\left[2a + (n - 1)d\\right]\\)",
          "\\(S_{12} = 6\\left[6 + 11 \\times 5\\right] = 6 \\times 61\\)",
        ],
        answer: "\\(S_{12} = 366\\)",
      },
      selfCheckExample: {
        prompt: "Find the sum of the first 10 terms of the AP \\(-4, -1, 2, \\ldots\\)",
        steps: [
          "\\(a = -4\\), \\(d = 3\\), \\(n = 10\\).",
          "\\(S_{10} = 5\\left[-8 + 9 \\times 3\\right] = 5 \\times 19\\)",
        ],
        answer: "95",
      },
      practiceSet: [
        { prompt: "An AP has first term 9 and common difference \\(-2\\). Find the sum of its first 8 terms.", answer: "\\(4\\left[18 + 7(-2)\\right] = 4 \\times 4 = 16\\)" },
        { prompt: "An AP of 15 terms has first term 4 and last term 46. Find the sum of all its terms.", answer: "\\(\\dfrac{15}{2}(4 + 46) = 375\\)" },
      ],
      pyqExampleId: "9e5c987f-43b5-4b9c-948b-24121ca87cb4",
      traps: [
        {
          title: "Using the last term before finding n",
          body: "\\(\\dfrac{n}{2}(a + l)\\) needs n. When only the last term is given, find n from \\(l = a + (n - 1)d\\) first, then add.",
        },
        {
          title: "Writing 2a + nd in the bracket",
          body: "The bracket is \\(2a + (n - 1)d\\). For 12 terms it holds \\(11d\\), not \\(12d\\).",
        },
        {
          title: "Rounding n/2 when n is odd",
          body: "With 15 terms, \\(\\dfrac{15}{2}\\) stays as it is. Multiply it by the even total \\(a + l\\) first; never round it to 7 or 8.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmap-first-n-integers",
      name: "Sum of the first n positive integers",
      intuition:
        "The numbers 1, 2, 3, ..., n are an AP with first term 1, last term n and common difference 1. Put those into the sum formula and you get a short rule worth learning by heart.",
      definition:
        "- \\(1 + 2 + 3 + \\cdots + n\\) is an AP with \\(a = 1\\), \\(l = n\\), \\(d = 1\\).\n" +
        "- \\(S_n = \\dfrac{n}{2}(1 + n) = \\dfrac{n(n + 1)}{2}\\).\n" +
        "- The sum of the whole numbers from \\(m\\) to \\(n\\) is \\(S_n - S_{m-1}\\).",
      formula: {
        label: "Sum of 1 to n",
        latex: "1 + 2 + 3 + \\cdots + n = \\frac{n(n + 1)}{2}",
      },
      authoredExample: {
        prompt: "Find the sum of the first 60 positive integers.",
        steps: [
          "\\(S_n = \\dfrac{n(n + 1)}{2}\\) with \\(n = 60\\).",
          "\\(S_{60} = \\dfrac{60 \\times 61}{2} = 30 \\times 61\\)",
        ],
        answer: "1830",
      },
      selfCheckExample: {
        prompt: "Find the sum of all the whole numbers from 21 to 50.",
        steps: [
          "\\(S_{50} = \\dfrac{50 \\times 51}{2} = 1275\\)",
          "\\(S_{20} = \\dfrac{20 \\times 21}{2} = 210\\)",
          "Sum from 21 to 50 is \\(1275 - 210\\).",
        ],
        answer: "1065",
      },
      practiceSet: [
        { prompt: "Find the sum of the first 25 positive integers.", answer: "\\(\\dfrac{25 \\times 26}{2} = 325\\)" },
        { prompt: "Find \\(2 + 4 + 6 + \\cdots + 40\\).", answer: "\\(2(1 + 2 + \\cdots + 20) = 2 \\times 210 = 420\\)" },
      ],
      pyqExampleId: "99c6003d-f13c-43df-979e-b214fca35613",
      traps: [
        {
          title: "Writing n(n − 1)/2",
          body: "Test the rule with a small case: \\(1 + 2 + 3 = 6\\), and \\(\\dfrac{3 \\times 4}{2} = 6\\). The bracket is \\(n + 1\\).",
        },
        {
          title: "Taking away the wrong sum",
          body: "The sum from 21 to 50 is \\(S_{50} - S_{20}\\), not \\(S_{50} - S_{21}\\): taking away \\(S_{21}\\) also removes 21.",
        },
      ],
    },
  ],
};
