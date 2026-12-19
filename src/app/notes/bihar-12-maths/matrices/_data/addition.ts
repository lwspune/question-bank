import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_MT_ADDITION_NOTE: SubtopicNote = {
  subtopicName: "Addition and Scalar Multiplication",
  title: "Addition and Scalar Multiplication",
  oneLineDefinition:
    "Matrices of the same order are added entry by entry, and a number multiplies a matrix by multiplying every entry.",
  whyItMatters:
    "6 questions: 1 in 2023, 3 in 2024, 1 in 2025 and 1 in 2026, four MCQs and two 2-mark answers. Two MCQs multiply a 2 by 2 matrix by a number (3 and 5). The rest combine matrices: 6A − 5B and X from 2A + B + X = 0 as MCQs, 4A − B in the 2026 written answer, and A and B from A + B and A − B in the 2025 one.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmmt-scalar",
      name: "Multiplying a matrix by a number",
      intuition:
        "A number in front of a matrix scales the whole table: every entry is multiplied, not just the first row.",
      definition:
        "- \\(k[a_{ij}] = [ka_{ij}]\\): every entry is multiplied by k.\n" +
        "- \\(-A\\) is \\((-1)A\\): every sign changes.\n" +
        "- This is different from a determinant, where k multiplies only one row.",
      formula: {
        label: "Scalar multiple",
        latex: "k\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} = \\begin{bmatrix} ka & kb \\\\ kc & kd \\end{bmatrix}",
      },
      authoredExample: {
        prompt: "Find \\(-2\\begin{bmatrix} 1 & -3 \\\\ 0 & 4 \\end{bmatrix}\\).",
        steps: ["Multiply each entry by \\(-2\\); signs flip and sizes double."],
        answer: "\\(\\begin{bmatrix} -2 & 6 \\\\ 0 & -8 \\end{bmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{1}{2}\\begin{bmatrix} 4 & 6 \\\\ 2 & 0 \\end{bmatrix}\\).",
        steps: ["Halve each entry."],
        answer: "\\(\\begin{bmatrix} 2 & 3 \\\\ 1 & 0 \\end{bmatrix}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(3\\begin{bmatrix} 1 & 0 & -1 \\end{bmatrix}\\).", answer: "\\(\\begin{bmatrix} 3 & 0 & -3 \\end{bmatrix}\\)" },
        { prompt: "Find k if \\(k\\begin{bmatrix} 2 & 1 \\end{bmatrix} = \\begin{bmatrix} 6 & 3 \\end{bmatrix}\\).", answer: "3" },
      ],
      pyqExampleId: "341e4e1f-bc7a-4c0e-8063-846158400f87",
      traps: [
        {
          title: "Multiplying only some entries",
          body: "\\(3\\begin{bmatrix} 7 & -2 \\\\ 8 & 0 \\end{bmatrix} = \\begin{bmatrix} 21 & -6 \\\\ 24 & 0 \\end{bmatrix}\\). The wrong options multiply just the first row, or just one entry.",
        },
        {
          title: "Confusing with a determinant",
          body: "For a determinant, \\(k\\) times it multiplies one row. For a matrix, \\(kA\\) multiplies all of them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmmt-linear",
      name: "Adding matrices and solving for a matrix",
      intuition:
        "Matrix addition works like ordinary addition done in every cell at once. So matrix equations are solved like ordinary ones: move terms across, add or subtract equations, divide by a number.",
      definition:
        "- \\(A + B = [a_{ij} + b_{ij}]\\), defined only when A and B have the same order.\n" +
        "- For a combination like \\(6A - 5B\\), find \\(6A\\) and \\(5B\\) first, then subtract entry by entry.\n" +
        "- To find X in \\(2A + B + X = O\\): \\(X = -2A - B\\).\n" +
        "- Given \\(A + B\\) and \\(A - B\\): add them to get \\(2A\\), subtract to get \\(2B\\), then halve.",
      formula: {
        label: "From A + B and A − B",
        latex: "A = \\tfrac{1}{2}[(A + B) + (A - B)], \\qquad B = \\tfrac{1}{2}[(A + B) - (A - B)]",
      },
      authoredExample: {
        prompt: "If \\(A = \\begin{bmatrix} 2 & 1 \\\\ 0 & 3 \\end{bmatrix}\\) and \\(B = \\begin{bmatrix} 1 & -1 \\\\ 4 & 2 \\end{bmatrix}\\), find \\(2A - 3B\\).",
        steps: [
          "\\(2A = \\begin{bmatrix} 4 & 2 \\\\ 0 & 6 \\end{bmatrix}\\), \\(3B = \\begin{bmatrix} 3 & -3 \\\\ 12 & 6 \\end{bmatrix}\\).",
          "Subtract entry by entry: \\(4 - 3\\), \\(2 + 3\\), \\(0 - 12\\), \\(6 - 6\\).",
        ],
        answer: "\\(\\begin{bmatrix} 1 & 5 \\\\ -12 & 0 \\end{bmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} + \\begin{bmatrix} 4 & 3 \\\\ 2 & 1 \\end{bmatrix}\\).",
        steps: ["Add matching entries."],
        answer: "\\(\\begin{bmatrix} 5 & 5 \\\\ 5 & 5 \\end{bmatrix}\\)",
      },
      practiceSet: [
        { prompt: "Find X if \\(X - 2I = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}\\).", answer: "\\(\\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}\\)" },
        { prompt: "Can \\(\\begin{bmatrix} 1 & 2 \\end{bmatrix}\\) and \\(\\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix}\\) be added?", answer: "No, their orders differ" },
      ],
      pyqExampleId: "8f50369a-6895-4eff-95af-0e7c838f39dd",
      traps: [
        {
          title: "A sign lost in subtraction",
          body: "In \\(6A - 5B\\) every entry of \\(5B\\) is subtracted: \\(-30 - 25 = -55\\) in the bottom left. Several wrong options keep one of these signs positive.",
        },
        {
          title: "Forgetting to halve",
          body: "Adding \\(A + B\\) and \\(A - B\\) gives \\(2A\\), not A. Divide every entry by 2 at the end.",
        },
      ],
    },
  ],
};
