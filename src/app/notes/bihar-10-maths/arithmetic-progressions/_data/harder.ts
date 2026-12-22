import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_AP_HARDER_NOTE: SubtopicNote = {
  subtopicName: "Harder AP Problems (Optional Exercise)",
  title: "Harder AP Problems: Terms Chosen Around the Middle",
  oneLineDefinition:
    "When the sum of three terms of an AP is given, naming them a − d, a, a + d makes the d's cancel, so a comes out at once and one more fact gives d.",
  whyItMatters:
    "1 question, a Section B written answer in 2026: three consecutive terms of an AP whose sum and product were given. It needs one smart choice of terms, and the same idea works for four terms.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmap-symmetric-terms",
      name: "Choosing terms around the middle",
      intuition:
        "If you call three terms a, a + d and a + 2d, their sum has both a and d in it. Call them a − d, a and a + d instead: the d's cancel in the sum, so the sum alone gives a. Then the product, or any second fact, gives d.",
      definition:
        "- **Three terms:** \\(a - d, a, a + d\\). Their sum is \\(3a\\).\n" +
        "- **Four terms:** \\(a - 3d, a - d, a + d, a + 3d\\). Their sum is \\(4a\\), and the common difference is \\(2d\\).\n" +
        "- Use the sum to find \\(a\\), then the second fact to find \\(d\\).\n" +
        "- \\(d^2 = k\\) gives \\(d = \\pm\\sqrt{k}\\). Both signs give the same numbers, in opposite order.\n" +
        "- Finish by writing the terms and checking both given facts.",
      formula: {
        label: "Sum of three terms",
        latex: "(a - d) + a + (a + d) = 3a",
      },
      authoredExample: {
        prompt: "The sum of three consecutive terms of an AP is 21 and their product is 231. Find the terms.",
        steps: [
          "Let the terms be \\(a - d\\), \\(a\\), \\(a + d\\).",
          "Sum: \\(3a = 21\\), so \\(a = 7\\).",
          "Product: \\((7 - d) \\times 7 \\times (7 + d) = 231\\), so \\(49 - d^2 = 33\\).",
          "\\(d^2 = 16\\), so \\(d = \\pm 4\\).",
          "Check: \\(3 + 7 + 11 = 21\\) and \\(3 \\times 7 \\times 11 = 231\\).",
        ],
        answer: "The terms are 3, 7, 11 (or 11, 7, 3)",
      },
      selfCheckExample: {
        prompt: "Three terms of an AP add up to 27, and the first and the last multiply to 56. Find the terms.",
        steps: [
          "\\(3a = 27\\), so \\(a = 9\\).",
          "\\((9 - d)(9 + d) = 81 - d^2 = 56\\), so \\(d^2 = 25\\) and \\(d = \\pm 5\\).",
        ],
        answer: "4, 9, 14 (or 14, 9, 4)",
      },
      practiceSet: [
        { prompt: "Three numbers in AP have sum 30, and the sum of their squares is 332. Find them.", answer: "\\(a = 10\\); \\(300 + 2d^2 = 332\\) gives \\(d = \\pm 4\\): 6, 10, 14" },
        { prompt: "Four numbers in AP add up to 28, and the first times the last is 13. Find them.", answer: "\\(4a = 28\\), \\(a = 7\\); \\(49 - 9d^2 = 13\\) gives \\(d = \\pm 2\\): 1, 5, 9, 13" },
      ],
      pyqExampleId: "c6283bcb-0c02-424b-bb76-3e9bfdda470d",
      traps: [
        {
          title: "Starting with a, a + d, a + 2d",
          body: "Then the sum is \\(3a + 3d\\), with two unknowns in it, and the product becomes a long cubic. The choice \\(a - d, a, a + d\\) gives \\(a\\) in one line.",
        },
        {
          title: "Throwing away d = −4",
          body: "\\(d = 4\\) and \\(d = -4\\) are both right. They give the same three numbers in opposite order, so write the terms once and say so.",
        },
        {
          title: "Taking the common difference of four terms as d",
          body: "In \\(a - 3d, a - d, a + d, a + 3d\\) each step is \\(2d\\). If \\(d = 2\\), the common difference is 4.",
        },
      ],
    },
  ],
};
