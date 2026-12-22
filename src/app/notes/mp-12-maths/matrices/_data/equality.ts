import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_MT_EQUALITY_NOTE: SubtopicNote = {
  subtopicName: "Equality of Matrices",
  title: "Equality of Matrices",
  oneLineDefinition:
    "Two matrices are equal when they have the same order and every pair of entries in the same place is equal, so one matrix equation becomes several ordinary equations.",
  whyItMatters:
    "1 question, the 2025 written Q8 for 2 marks: x times one column plus y times another equals a third column. Writing the left side as one column gives two linear equations, and adding them gives x = 3, y = −4.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmmt-equal",
      name: "Equal matrices give equations",
      intuition:
        "If two matrices are equal they are the same table written twice, so the entry in each place on the left must be the entry in that place on the right. Each place gives one equation.",
      definition:
        "- \\(A = [a_{ij}]\\) and \\(B = [b_{ij}]\\) are equal when they have the same order and \\(a_{ij} = b_{ij}\\) for every i and j.\n" +
        "- Matrices of different orders are never equal.\n" +
        "- When a side has numbers times matrices, first multiply every entry by its number and add, so that each side is ONE matrix.\n" +
        "- Then match place by place, and solve the equations like any linear equations: add or subtract them, then substitute back.",
      formula: {
        label: "Equality of two matrices of the same order",
        latex: "[a_{ij}]_{m \\times n} = [b_{ij}]_{m \\times n} \\text{ when } a_{ij} = b_{ij} \\text{ for every } i, j",
      },
      authoredExample: {
        prompt: "Find a, b, c and d if \\(\\begin{bmatrix} 2a + b & a - 2b \\\\ 5c - d & 4c + 3d \\end{bmatrix} = \\begin{bmatrix} 4 & -3 \\\\ 11 & 24 \\end{bmatrix}\\).",
        steps: [
          "Match entries: \\(2a + b = 4\\), \\(a - 2b = -3\\), \\(5c - d = 11\\), \\(4c + 3d = 24\\).",
          "From \\(a - 2b = -3\\): \\(a = 2b - 3\\). Then \\(2(2b - 3) + b = 4\\), so \\(5b = 10\\), \\(b = 2\\) and \\(a = 1\\).",
          "From \\(5c - d = 11\\): \\(d = 5c - 11\\). Then \\(4c + 3(5c - 11) = 24\\), so \\(19c = 57\\), \\(c = 3\\) and \\(d = 4\\).",
          "Check: \\(2(1) + 2 = 4\\), \\(1 - 4 = -3\\), \\(15 - 4 = 11\\), \\(12 + 12 = 24\\).",
        ],
        answer: "\\(a = 1\\), \\(b = 2\\), \\(c = 3\\), \\(d = 4\\)",
      },
      selfCheckExample: {
        prompt: "Find x and y if \\(\\begin{bmatrix} x + 3 & 2y \\end{bmatrix} = \\begin{bmatrix} 7 & -6 \\end{bmatrix}\\).",
        steps: ["\\(x + 3 = 7\\) and \\(2y = -6\\)."],
        answer: "\\(x = 4\\), \\(y = -3\\)",
      },
      practiceSet: [
        { prompt: "Can \\(\\begin{bmatrix} 1 & 2 \\end{bmatrix}\\) and \\(\\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix}\\) be equal?", answer: "No: their orders, \\(1 \\times 2\\) and \\(2 \\times 1\\), are different" },
        { prompt: "Find x if \\(\\begin{bmatrix} 2x & 5 \\\\ 0 & 1 \\end{bmatrix} = \\begin{bmatrix} x + 4 & 5 \\\\ 0 & 1 \\end{bmatrix}\\).", answer: "\\(2x = x + 4\\), so \\(x = 4\\)" },
      ],
      pyqExampleId: "7bada274-4d1c-4121-8d5c-a1489195216b",
      traps: [
        {
          title: "Combine before you match",
          body: "A number in front of a column multiplies every entry of it. Write the whole left side as one column, such as \\(\\begin{bmatrix} 4p + q \\\\ p - q \\end{bmatrix}\\), before writing the equations.",
        },
        {
          title: "Check in every equation",
          body: "A pair of values that fits one equation may not fit the other. Put your answer back into BOTH equations; the 2 marks need the right pair.",
        },
      ],
    },
  ],
};
