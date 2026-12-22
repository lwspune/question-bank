import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_AP_BASICS_NOTE: SubtopicNote = {
  subtopicName: "Arithmetic Progressions and Common Difference",
  title: "What Makes a List an AP: The Common Difference",
  oneLineDefinition:
    "An arithmetic progression is a list in which every term is the one before it plus the same fixed number, the common difference d.",
  whyItMatters:
    "2 questions, both one-mark parts that hide a term of an AP: the 2023 MCQ gave four terms with the two middle ones unknown and asked for their sum, and the 2025 blank asked for the missing middle term of three.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmap-step",
      name: "The common difference and testing a list",
      intuition:
        "Think of climbing stairs that are all the same height. Each step up (or down) is d. If even one step is a different size, the list is not an AP.",
      definition:
        "- \\(d = a_2 - a_1 = a_3 - a_2 = \\ldots\\): any term minus the term just before it.\n" +
        "- d can be positive (the list grows), negative (it falls), zero or a fraction.\n" +
        "- To test a list, find at least two differences. If they are equal, it is an AP.\n" +
        "- The general AP is \\(a, a + d, a + 2d, a + 3d, \\ldots\\)",
      formula: {
        label: "Common difference",
        latex: "d = a_2 - a_1 = a_3 - a_2",
      },
      authoredExample: {
        prompt: "Is \\(4, 9, 14, 19, \\ldots\\) an AP? If it is, write d and the next two terms.",
        steps: [
          "\\(9 - 4 = 5\\), \\(14 - 9 = 5\\), \\(19 - 14 = 5\\).",
          "The differences are equal, so it is an AP with \\(d = 5\\).",
          "Next terms: \\(19 + 5 = 24\\) and \\(24 + 5 = 29\\).",
        ],
        answer: "Yes, \\(d = 5\\); the next terms are 24 and 29.",
      },
      selfCheckExample: {
        prompt: "Is \\(2, 4, 8, 16, \\ldots\\) an AP?",
        steps: ["The differences are 2, 4 and 8, which are not equal."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Write the common difference of the AP \\(15, 11, 7, 3, \\ldots\\)", answer: "\\(d = 11 - 15 = -4\\)" },
        { prompt: "Write the first four terms of the AP with \\(a = -2\\) and \\(d = \\tfrac{1}{2}\\).", answer: "\\(-2, -\\tfrac{3}{2}, -1, -\\tfrac{1}{2}\\)" },
      ],
      traps: [
        {
          title: "Subtracting the wrong way",
          body: "d is the later term minus the earlier one. For \\(9, 6, 3\\), \\(d = 6 - 9 = -3\\), not 3.",
        },
        {
          title: "Testing only one gap",
          body: "\\(1, 2, 4\\) has a first gap of 1 and a second of 2. One gap tells you nothing; compare at least two.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmap-hidden-terms",
      name: "Finding a missing term in the middle",
      intuition:
        "A middle term of an AP sits exactly halfway between its two neighbours, so it is their average. With four terms, the two inside ones add up to the same as the two outside ones.",
      definition:
        "- If \\(a\\), \\(b\\), \\(c\\) are in AP, then \\(b - a = c - b\\), so \\(2b = a + c\\).\n" +
        "- If \\(p, q, r, s\\) are in AP, then \\(q + r = p + s\\).\n" +
        "- Or find d first: from \\(p\\) to \\(s\\) there are three steps, so \\(s = p + 3d\\).",
      formula: {
        label: "Middle term of three",
        latex: "2b = a + c",
      },
      authoredExample: {
        prompt: "If \\(2k + 1\\), 13 and \\(5k - 3\\) are three terms of an AP in that order, find k.",
        steps: [
          "The middle term is the average: \\(2 \\times 13 = (2k + 1) + (5k - 3)\\).",
          "\\(26 = 7k - 2\\), so \\(7k = 28\\).",
        ],
        answer: "\\(k = 4\\)",
      },
      selfCheckExample: {
        prompt: "If \\(5, x, y, 23\\) are in AP, find x and y.",
        steps: [
          "Three steps from 5 to 23: \\(3d = 18\\), so \\(d = 6\\).",
          "\\(x = 11\\), \\(y = 17\\).",
        ],
        answer: "\\(x = 11\\), \\(y = 17\\)",
      },
      practiceSet: [
        { prompt: "Three numbers in AP add up to 21. Find the middle one.", answer: "Write them as \\(b - d\\), \\(b\\), \\(b + d\\): \\(3b = 21\\), so \\(b = 7\\)" },
        { prompt: "The numbers \\(1, m, n, 22\\) are in AP. Find \\(m + n\\).", answer: "\\(m + n = 1 + 22 = 23\\)" },
      ],
      pyqExampleId: "d702afef-5de4-46fb-a5cb-ccb28bda8c67",
      traps: [
        {
          title: "Averaging the wrong pair",
          body: "The middle term is the average of the two terms on EITHER side of it. Adding a term to its own neighbour on one side gives nothing.",
        },
        {
          title: "Two steps where there are three",
          body: "From the first to the fourth term of an AP there are three gaps, not four. So \\(s - p = 3d\\).",
        },
      ],
    },
  ],
};
