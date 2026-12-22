import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_AP_DIFFERENCE_NOTE: SubtopicNote = {
  subtopicName: "Arithmetic Progressions and Common Difference",
  title: "What Makes an AP, and Its Common Difference",
  oneLineDefinition:
    "An arithmetic progression is a list of numbers in which each term after the first is got by adding the same fixed number, the common difference d, to the term before it.",
  whyItMatters:
    "3 questions, all one-mark MCQs: the middle number of three numbers in AP (2024), the common difference of a list of negative numbers (2025), and the common difference from a formula for the nth term (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmap-fixed-step",
      name: "Finding the common difference",
      intuition:
        "An AP moves in equal steps, like the stairs of a staircase. The size of one step is the common difference. Going up, it is positive; going down, it is negative; standing still, it is 0.",
      definition:
        "- In an AP \\(a_1, a_2, a_3, \\ldots\\), the common difference is \\(d = a_2 - a_1 = a_3 - a_2 = \\ldots\\): a term minus the term just before it.\n" +
        "- \\(d\\) can be positive, negative or zero.\n" +
        "- To test whether a list is an AP, find the difference of each pair of next terms. All of them must be equal.\n" +
        "- If the nth term is given as \\(a_n = pn + q\\), then \\(a_{n+1} - a_n = p\\), so the common difference is \\(p\\), the number multiplying \\(n\\).",
      formula: {
        label: "Common difference",
        latex: "d = a_{k+1} - a_k",
        symbols: [
          { symbol: "\\(a_k\\)", meaning: "any term of the AP" },
          { symbol: "\\(a_{k+1}\\)", meaning: "the term right after it" },
        ],
      },
      authoredExample: {
        prompt: "Is \\(13, 8, 3, -2, \\ldots\\) an AP? If it is, find \\(d\\) and the next two terms.",
        steps: [
          "\\(8 - 13 = -5\\), \\(3 - 8 = -5\\) and \\(-2 - 3 = -5\\).",
          "Every difference is \\(-5\\), so the list is an AP with \\(d = -5\\).",
          "Next terms: \\(-2 + (-5) = -7\\) and \\(-7 + (-5) = -12\\).",
        ],
        answer: "Yes. \\(d = -5\\), and the next two terms are \\(-7\\) and \\(-12\\).",
      },
      selfCheckExample: {
        prompt: "Which of these lists is an AP: (a) \\(1, 4, 9, 16, \\ldots\\) (b) \\(10, 10, 10, 10, \\ldots\\)? Give \\(d\\) for the AP.",
        steps: [
          "(a) The differences are 3, 5, 7. They are not equal, so it is not an AP.",
          "(b) Every difference is 0.",
        ],
        answer: "Only (b) is an AP, with \\(d = 0\\).",
      },
      practiceSet: [
        { prompt: "Find the common difference of \\(\\dfrac{3}{2}, 1, \\dfrac{1}{2}, \\ldots\\)", answer: "\\(d = -\\dfrac{1}{2}\\)" },
        { prompt: "Is \\(2, 4, 8, 16, \\ldots\\) an AP? Give a reason.", answer: "No. The differences 2, 4, 8 are not equal." },
        { prompt: "Write the first three terms of the AP with first term \\(-2\\) and common difference 3.", answer: "\\(-2, 1, 4\\)" },
      ],
      pyqExampleId: "8411b1ab-71f9-4fdd-bc64-b60b09eecdf7",
      traps: [
        {
          title: "Earlier term minus later term",
          body: "\\(d\\) is a term minus the one before it. For \\(13, 8, 3\\), \\(d = 8 - 13 = -5\\). Working \\(13 - 8\\) gives \\(+5\\), the wrong sign, and the MCQ always offers it.",
        },
        {
          title: "Checking only one difference",
          body: "\\(1, 3, 7\\) starts with a difference of 2 but then jumps by 4. Check at least two differences before you call a list an AP.",
        },
        {
          title: "Taking the constant as d",
          body: "In \\(a_n = pn + q\\) the common difference is \\(p\\), the number with \\(n\\). The constant \\(q\\) only shifts every term; it is not the step.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmap-middle-of-three",
      name: "Three numbers in AP",
      intuition:
        "If three numbers are in AP, the middle one sits exactly halfway between the other two. So it is their average.",
      definition:
        "- \\(a\\), \\(b\\), \\(c\\) are in AP when \\(b - a = c - b\\), that is \\(2b = a + c\\).\n" +
        "- So the middle term is \\(b = \\dfrac{a + c}{2}\\), the **arithmetic mean** of \\(a\\) and \\(c\\).\n" +
        "- When the three terms contain an unknown, write \\(2 \\times\\) middle \\(=\\) first \\(+\\) third and solve.",
      formula: {
        label: "Middle of three terms in AP",
        latex: "2b = a + c \\quad \\Rightarrow \\quad b = \\dfrac{a + c}{2}",
      },
      authoredExample: {
        prompt: "Find \\(k\\) if \\(k + 2\\), \\(3k\\) and \\(4k + 1\\) are in AP. Write the three terms.",
        steps: [
          "\\(2 \\times 3k = (k + 2) + (4k + 1)\\).",
          "\\(6k = 5k + 3\\), so \\(k = 3\\).",
          "The terms are \\(3 + 2 = 5\\), \\(3 \\times 3 = 9\\) and \\(4 \\times 3 + 1 = 13\\).",
        ],
        answer: "\\(k = 3\\); the terms are 5, 9, 13.",
      },
      selfCheckExample: {
        prompt: "For what value of \\(p\\) are \\(2p\\), \\(p + 10\\) and \\(3p + 2\\) in AP?",
        steps: [
          "\\(2(p + 10) = 2p + (3p + 2)\\).",
          "\\(2p + 20 = 5p + 2\\), so \\(3p = 18\\).",
        ],
        answer: "\\(p = 6\\), and the terms are 12, 16, 20.",
      },
      practiceSet: [
        { prompt: "Find \\(m\\) if \\(m - 1\\), \\(2m + 1\\) and \\(4m + 1\\) are in AP.", answer: "\\(m = 2\\) (terms 1, 5, 9)" },
        { prompt: "Show that \\(5\\), \\(5 + \\sqrt{2}\\) and \\(5 + 2\\sqrt{2}\\) are in AP.", answer: "Each difference is \\(\\sqrt{2}\\), so they are in AP." },
      ],
      pyqExampleId: "ea366731-9203-4f02-a67b-bd687cf8e86a",
      traps: [
        {
          title: "Sum, not half the sum",
          body: "The middle term is half of first plus third. Writing only the sum, or the difference of the outer terms, gives a wrong choice that the MCQ often lists.",
        },
        {
          title: "Doubling the wrong term",
          body: "In \\(2b = a + c\\) it is the middle term that is doubled. For \\(k + 2, 3k, 4k + 1\\), double \\(3k\\), not \\(k + 2\\).",
        },
      ],
    },
  ],
};
