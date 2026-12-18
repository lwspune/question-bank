import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_MT_ADDITION_NOTE: SubtopicNote = {
  subtopicName: "Addition and Scalar Multiplication",
  title: "Addition and Scalar Multiplication",
  oneLineDefinition:
    "Matrices of the same order are added entry by entry, and a scalar multiplies every entry; matrix equations in X and Y are then solved like ordinary linear equations.",
  whyItMatters:
    "9 questions: 2 in 2023, 3 in 2024, 1 in 2025 and 3 in 2026. Four give two matrix equations and ask for the unknown matrices: X + Y and X − Y both in 2024, 2A + 3X = 5B in 2023 and 2X + Y in 2025. The rest are direct sums and scalar multiples, among them finding x and y from 2A + B = C in 2024 and 2026, and a cos θ, sin θ combination that simplifies to the identity matrix in 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmmt-add",
      name: "Adding and multiplying by a scalar",
      intuition:
        "Addition and scalar multiples work position by position, as if each entry were its own little sum. That is why the orders must match: there has to be a partner entry in every position.",
      definition:
        "- \\(A + B = [a_{ij} + b_{ij}]\\), defined only when A and B have the **same order**.\n" +
        "- \\(kA = [k\\,a_{ij}]\\): every entry multiplied by k. \\(A - B = A + (-1)B\\).\n" +
        "- Laws: \\(A + B = B + A\\), \\((A + B) + C = A + (B + C)\\), \\(k(A + B) = kA + kB\\), \\((k + l)A = kA + lA\\).\n" +
        "- A scalar can be a trigonometric value: \\(\\cos\\theta\\,A\\) multiplies every entry of A by \\(\\cos\\theta\\); then add and use \\(\\sin^2\\theta + \\cos^2\\theta = 1\\).\n" +
        "- To find unknown entries, combine the left side into one matrix and equate entries.",
      formula: {
        label: "Entrywise operations",
        latex: "A + B = [a_{ij} + b_{ij}], \\qquad kA = [k\\,a_{ij}]",
      },
      authoredExample: {
        prompt: "Find x and y if \\(3\\begin{bmatrix} x & 1 \\\\ 2 & 0 \\end{bmatrix} + \\begin{bmatrix} 1 & y \\\\ 0 & 4 \\end{bmatrix} = \\begin{bmatrix} 7 & 5 \\\\ 6 & 4 \\end{bmatrix}\\).",
        steps: [
          "Left side: \\(\\begin{bmatrix} 3x + 1 & 3 + y \\\\ 6 & 4 \\end{bmatrix}\\).",
          "\\(3x + 1 = 7 \\Rightarrow x = 2\\); \\(3 + y = 5 \\Rightarrow y = 2\\).",
        ],
        answer: "x = 2, y = 2",
      },
      selfCheckExample: {
        prompt: "\\(A = \\begin{bmatrix} 1 & 0 \\\\ 2 & 3 \\end{bmatrix}\\), \\(B = \\begin{bmatrix} 4 & 1 \\\\ 1 & 1 \\end{bmatrix}\\). Find \\(3A - B\\).",
        steps: ["\\(3A = \\begin{bmatrix} 3 & 0 \\\\ 6 & 9 \\end{bmatrix}\\); subtract B entry by entry."],
        answer: "[[−1, −1], [5, 8]]",
      },
      practiceSet: [
        { prompt: "Simplify cos θ [[cos θ, 0], [0, cos θ]] − sin θ [[sin θ, 0], [0, sin θ]].", answer: "cos 2θ times the 2 × 2 identity matrix" },
        { prompt: "Can a 2 × 2 and a 2 × 3 matrix be added?", answer: "No: their orders differ" },
      ],
      pyqExampleId: "d74095c7-53c4-4886-98ab-9362adfca185",
      traps: [
        {
          title: "Multiplying only one row by the scalar",
          body: "kA multiplies EVERY entry. In 2[[x, 5], [7, y − 3]] the 5 and 7 become 10 and 14 too.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmmt-solve",
      name: "Solving for an unknown matrix",
      intuition:
        "An equation like 2A + 3X = 5B is solved exactly as 2a + 3x = 5b would be: move the known terms across, then divide by the number in front of X. With two equations in X and Y, add and subtract them as you would with numbers.",
      definition:
        "- From \\(pA + qX = rB\\): \\(X = \\dfrac{1}{q}(rB - pA)\\).\n" +
        "- From \\(X + Y = P\\) and \\(X - Y = Q\\): adding gives \\(X = \\dfrac{1}{2}(P + Q)\\), subtracting gives \\(Y = \\dfrac{1}{2}(P - Q)\\).\n" +
        "- From \\(2X + Y = P\\) with Y known: \\(X = \\dfrac{1}{2}(P - Y)\\).\n" +
        "- Work in matrices until the last step, then compute the entries.",
      formula: {
        label: "Two equations",
        latex: "X + Y = P,\\ X - Y = Q \\;\\Rightarrow\\; X = \\tfrac{1}{2}(P + Q),\\quad Y = \\tfrac{1}{2}(P - Q)",
      },
      authoredExample: {
        prompt: "\\(X + Y = \\begin{bmatrix} 4 & 2 \\\\ 6 & 0 \\end{bmatrix}\\) and \\(X - Y = \\begin{bmatrix} 2 & 0 \\\\ 2 & 4 \\end{bmatrix}\\). Find X and Y.",
        steps: [
          "\\(X = \\dfrac{1}{2}\\begin{bmatrix} 6 & 2 \\\\ 8 & 4 \\end{bmatrix} = \\begin{bmatrix} 3 & 1 \\\\ 4 & 2 \\end{bmatrix}\\).",
          "\\(Y = \\dfrac{1}{2}\\begin{bmatrix} 2 & 2 \\\\ 4 & -4 \\end{bmatrix} = \\begin{bmatrix} 1 & 1 \\\\ 2 & -2 \\end{bmatrix}\\).",
        ],
        answer: "X = [[3, 1], [4, 2]], Y = [[1, 1], [2, −2]]",
      },
      selfCheckExample: {
        prompt: "If \\(A + 2X = B\\), write X in terms of A and B.",
        steps: ["\\(2X = B - A\\)."],
        answer: "X = ½(B − A)",
      },
      practiceSet: [
        { prompt: "If 3X − A = O, what is X?", answer: "X = ⅓A" },
        { prompt: "X + Y = [[2, 4]], X − Y = [[0, 2]]. Find X.", answer: "[[1, 3]]" },
      ],
      pyqExampleId: "6fd4c0c6-ea1e-4d7c-8f13-fe73bba552a3",
      traps: [
        {
          title: "Halving only the first entry",
          body: "½(P + Q) halves every entry of the sum. Add the matrices first, then halve all four entries.",
        },
      ],
    },
  ],
};
