import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_MT_ADDITION_NOTE: SubtopicNote = {
  subtopicName: "Addition and Scalar Multiplication",
  title: "Addition and Scalar Multiplication",
  oneLineDefinition:
    "Matrices of the same order are added or subtracted element by element, and a scalar k multiplies a matrix by multiplying each of its elements by k.",
  whyItMatters:
    "2 questions, both one-mark objective parts. The 2026 Q1(iv) MCQ gave two 2 × 3 matrices A and B and asked for 2A − B. The 2023 Q2(i) was a blank: x times one column plus y times another equalled a third column, and the blank wanted the single number x + y.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmmt-combine",
      name: "Adding, subtracting and multiplying by a scalar",
      intuition:
        "Adding two matrices means adding the two numbers that sit in the same box, box by box, which is why both grids must have the same shape. A scalar in front of a matrix stretches the whole grid: every element is multiplied, the last row as much as the first.",
      definition:
        "- \\(A + B = [a_{ij} + b_{ij}]\\) and \\(A - B = [a_{ij} - b_{ij}]\\). Both need A and B of the **same order**, and the answer has that order too.\n" +
        "- \\(kA = [k\\,a_{ij}]\\) for any scalar k, and \\(-A = (-1)A\\) changes the sign of every element.\n" +
        "- For a mix such as \\(3A - 2B\\): write \\(3A\\), write \\(2B\\), then subtract box by box. Three lines, and a slip shows up in the line where it happened.\n" +
        "- \\(A + B = B + A\\), \\((A + B) + C = A + (B + C)\\), \\(k(A + B) = kA + kB\\) and \\((k + l)A = kA + lA\\).\n" +
        "- When a blank asks for one number such as \\(x + y\\), find each letter, then give the single number the blank wants.",
      formula: {
        label: "Sum and scalar multiple",
        latex: "A \\pm B = [a_{ij} \\pm b_{ij}], \\qquad kA = [k\\,a_{ij}]",
      },
      authoredExample: {
        prompt: "If \\(A = \\begin{bmatrix} 4 & -2 \\\\ 1 & 0 \\\\ 3 & 5 \\end{bmatrix}\\) and \\(B = \\begin{bmatrix} 1 & 3 \\\\ -2 & 4 \\\\ 0 & -1 \\end{bmatrix}\\), find \\(3A - 2B\\).",
        steps: [
          "\\(3A = \\begin{bmatrix} 12 & -6 \\\\ 3 & 0 \\\\ 9 & 15 \\end{bmatrix}\\) and \\(2B = \\begin{bmatrix} 2 & 6 \\\\ -4 & 8 \\\\ 0 & -2 \\end{bmatrix}\\).",
          "Row 1: \\(12 - 2 = 10\\) and \\(-6 - 6 = -12\\).",
          "Row 2: \\(3 - (-4) = 7\\) and \\(0 - 8 = -8\\).",
          "Row 3: \\(9 - 0 = 9\\) and \\(15 - (-2) = 17\\).",
        ],
        answer: "\\(3A - 2B = \\begin{bmatrix} 10 & -12 \\\\ 7 & -8 \\\\ 9 & 17 \\end{bmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "If \\(\\begin{bmatrix} x & 1 \\\\ 0 & y \\end{bmatrix} + \\begin{bmatrix} 2 & 0 \\\\ 3 & -1 \\end{bmatrix} = \\begin{bmatrix} 5 & 1 \\\\ 3 & 4 \\end{bmatrix}\\), find \\(x + y\\).",
        steps: ["Add box by box: \\(x + 2 = 5\\) and \\(y - 1 = 4\\), so \\(x = 3\\) and \\(y = 5\\)."],
        answer: "\\(x + y = 8\\)",
      },
      practiceSet: [
        { prompt: "Find \\(-2A\\) for \\(A = \\begin{bmatrix} 3 & -1 \\\\ 0 & 4 \\end{bmatrix}\\).", answer: "\\(\\begin{bmatrix} -6 & 2 \\\\ 0 & -8 \\end{bmatrix}\\)" },
        { prompt: "A is a \\(2 \\times 3\\) matrix. What is the order of \\(5A\\)?", answer: "\\(2 \\times 3\\): a scalar changes the elements, never the order" },
        { prompt: "Find \\(\\begin{bmatrix} 0 & 7 & -1 \\end{bmatrix} + \\begin{bmatrix} 3 & -7 & 4 \\end{bmatrix}\\).", answer: "\\(\\begin{bmatrix} 3 & 0 & 3 \\end{bmatrix}\\)" },
      ],
      pyqExampleId: "bd7f83d3-cbf0-40f1-aa4c-7d6dbb727665",
      traps: [
        {
          title: "Subtracting a negative element",
          body: "In \\(A - B\\), a negative element of B turns into a plus: \\(9 - (-7) = 16\\), not 2. In an MCQ the option with this slip is always printed.",
        },
        {
          title: "Scaling one row only",
          body: "\\(2A\\) doubles every element of A. Doubling the first row and copying the second leaves a matrix that matches a wrong option.",
        },
        {
          title: "The blank wants one number",
          body: "If the blank asks for \\(x + y\\), writing \\(x = 3, y = 5\\) answers a different question. Add them and write the single value.",
        },
      ],
    },
  ],
};
