import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_MT_EQUALITY_NOTE: SubtopicNote = {
  subtopicName: "Equality of Matrices",
  title: "Equality of Matrices",
  oneLineDefinition:
    "Two matrices are equal when they have the same order and every pair of corresponding entries is equal, so one matrix equation gives as many ordinary equations as there are entries.",
  whyItMatters:
    "4 questions: 2 in 2023 and 1 each in 2024 and 2025. The same MCQ, with entries 2x − y and x + 2y, came in 2023 and 2024; the others solve for x, y, z from a column matrix (2023) and from x + y and xy (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmmt-equal",
      name: "Equating corresponding entries",
      intuition:
        "Equal matrices are equal entry by entry. Each position you compare hands you one equation, and together they form an ordinary system to solve. Entries that are just numbers on both sides tell you nothing new.",
      definition:
        "- \\(A = B\\) needs the **same order** and \\(a_{ij} = b_{ij}\\) for every i, j.\n" +
        "- Write one equation per position that contains an unknown, then solve the system.\n" +
        "- With a sum and a product (\\(x + y = s\\), \\(xy = p\\)), x and y are the roots of \\(t^2 - st + p = 0\\): there are two answers, in either order.\n" +
        "- Check the answer in every equation, including those you did not use.",
      formula: {
        label: "Equality",
        latex: "A = B \\iff a_{ij} = b_{ij} \\text{ for all } i, j",
      },
      authoredExample: {
        prompt: "Find x and y if \\(\\begin{bmatrix} x + y & 4 \\\\ 1 & x - y \\end{bmatrix} = \\begin{bmatrix} 9 & 4 \\\\ 1 & 3 \\end{bmatrix}\\).",
        steps: [
          "\\(x + y = 9\\) and \\(x - y = 3\\).",
          "Adding: \\(2x = 12\\), so \\(x = 6\\), \\(y = 3\\).",
        ],
        answer: "x = 6, y = 3",
      },
      selfCheckExample: {
        prompt: "If \\(\\begin{bmatrix} a + b \\\\ ab \\end{bmatrix} = \\begin{bmatrix} 7 \\\\ 12 \\end{bmatrix}\\), find a and b.",
        steps: ["a and b are the roots of \\(t^2 - 7t + 12 = 0\\), that is 3 and 4."],
        answer: "a = 3, b = 4 or a = 4, b = 3",
      },
      practiceSet: [
        { prompt: "If [p + 1, 2q] = [5, 8], find p and q.", answer: "p = 4, q = 4" },
        { prompt: "Can a 2 × 3 matrix equal a 3 × 2 matrix?", answer: "No: the orders differ" },
      ],
      pyqExampleId: "3281203f-6349-42da-8354-fa60b74a9d92",
      traps: [
        {
          title: "Giving one ordered answer for a sum and product",
          body: "x + y = 5 and xy = 6 are satisfied by (2, 3) and by (3, 2). Give both.",
        },
      ],
    },
  ],
};
