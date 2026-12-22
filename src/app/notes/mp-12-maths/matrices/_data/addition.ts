import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_MT_ADDITION_NOTE: SubtopicNote = {
  subtopicName: "Addition and Scalar Multiplication",
  title: "Addition and Scalar Multiplication",
  oneLineDefinition:
    "Matrices of the same order are added or subtracted entry by entry, and a number multiplies a matrix by multiplying every one of its entries.",
  whyItMatters:
    "2 questions, both written. The 2024 Q8 (2 marks) solved 2X + 3P = 3Q for the four letter entries of X. The 2026 Q16 (3 marks) asked for A + B, A − B and AB for two 2 × 2 matrices, so it also needs the product taught on the next page.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmmt-combine",
      name: "Adding, subtracting and scaling matrices",
      intuition:
        "Adding matrices is adding numbers in every box at once, so the two tables must have the same shape. A number in front of a matrix scales the whole table: every entry, not just the first row.",
      definition:
        "- \\(A + B = [a_{ij} + b_{ij}]\\) and \\(A - B = [a_{ij} - b_{ij}]\\), defined only when A and B have the same order.\n" +
        "- \\(kA = [k a_{ij}]\\): every entry is multiplied by k. \\(-A = (-1)A\\) changes every sign.\n" +
        "- For a mix such as \\(2A - 3B\\), find \\(2A\\) and \\(3B\\) first, then subtract entry by entry.\n" +
        "- Addition is commutative, \\(A + B = B + A\\), and associative; \\(A + O = A\\) and \\(A + (-A) = O\\).",
      formula: {
        label: "Sum and scalar multiple",
        latex: "A + B = [a_{ij} + b_{ij}], \\qquad kA = [k a_{ij}]",
      },
      authoredExample: {
        prompt: "If \\(A = \\begin{bmatrix} 3 & -1 & 5 \\\\ 0 & 2 & -4 \\end{bmatrix}\\) and \\(B = \\begin{bmatrix} -2 & 6 & 1 \\\\ 7 & -3 & 0 \\end{bmatrix}\\), find \\(2A - 3B\\).",
        steps: [
          "\\(2A = \\begin{bmatrix} 6 & -2 & 10 \\\\ 0 & 4 & -8 \\end{bmatrix}\\) and \\(3B = \\begin{bmatrix} -6 & 18 & 3 \\\\ 21 & -9 & 0 \\end{bmatrix}\\).",
          "Row 1: \\(6 - (-6) = 12\\), \\(-2 - 18 = -20\\), \\(10 - 3 = 7\\).",
          "Row 2: \\(0 - 21 = -21\\), \\(4 - (-9) = 13\\), \\(-8 - 0 = -8\\).",
        ],
        answer: "\\(2A - 3B = \\begin{bmatrix} 12 & -20 & 7 \\\\ -21 & 13 & -8 \\end{bmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\begin{bmatrix} 5 & -2 \\\\ 1 & 8 \\end{bmatrix} + \\begin{bmatrix} -3 & 4 \\\\ 6 & -8 \\end{bmatrix}\\).",
        steps: ["Add the entries in the same place: \\(5 - 3\\), \\(-2 + 4\\), \\(1 + 6\\), \\(8 - 8\\)."],
        answer: "\\(\\begin{bmatrix} 2 & 2 \\\\ 7 & 0 \\end{bmatrix}\\)",
      },
      practiceSet: [
        { prompt: "Write \\(-A\\) for \\(A = \\begin{bmatrix} 7 & 0 \\\\ -3 & 1 \\end{bmatrix}\\).", answer: "\\(\\begin{bmatrix} -7 & 0 \\\\ 3 & -1 \\end{bmatrix}\\)" },
        { prompt: "Can \\(\\begin{bmatrix} 1 & 2 & 3 \\end{bmatrix}\\) and \\(\\begin{bmatrix} 1 \\\\ 2 \\\\ 3 \\end{bmatrix}\\) be added?", answer: "No: a \\(1 \\times 3\\) and a \\(3 \\times 1\\) matrix have different orders" },
      ],
      pyqExampleId: "12fccb59-e9e4-45b2-8489-4d2eb4e5c726",
      traps: [
        {
          title: "A sign lost in subtraction",
          body: "In \\(A - B\\) every entry of B is subtracted, so a negative entry of B turns into a plus: \\(4 - (-9) = 13\\). This is where most marks go in a subtraction.",
        },
        {
          title: "The product in the same question",
          body: "When one question asks for a sum, a difference and a product, the product is NOT entry by entry. Work it row into column, as on the multiplication page.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmmt-solve",
      name: "Solving a matrix equation",
      intuition:
        "Matrix addition and scalar multiplication follow the same rules as numbers, so a matrix equation is solved like an ordinary one: move terms across, then divide by the number. When the unknowns are letters inside a matrix, make each side one matrix and match entries.",
      definition:
        "- \\(k(A + B) = kA + kB\\) and \\((k + l)A = kA + lA\\).\n" +
        "- For an unknown matrix X: from \\(3X - A = 2B\\), \\(3X = A + 2B\\), so \\(X = \\dfrac{1}{3}(A + 2B)\\).\n" +
        "- For unknown entries: multiply out each side into one matrix, then equate the entries place by place.\n" +
        "- Show one line for the combined matrix and one line for the equations: that is where the 2 marks are given.",
      formula: {
        label: "Moving a matrix across",
        latex: "kX + A = B \\;\\Rightarrow\\; X = \\tfrac{1}{k}(B - A)",
      },
      authoredExample: {
        prompt: "If \\(A = \\begin{bmatrix} 1 & -4 \\\\ 2 & 0 \\end{bmatrix}\\) and \\(B = \\begin{bmatrix} 4 & 2 \\\\ -1 & 3 \\end{bmatrix}\\), find the matrix X with \\(3X - A = 2B\\).",
        steps: [
          "\\(3X = A + 2B\\).",
          "\\(2B = \\begin{bmatrix} 8 & 4 \\\\ -2 & 6 \\end{bmatrix}\\), so \\(A + 2B = \\begin{bmatrix} 9 & 0 \\\\ 0 & 6 \\end{bmatrix}\\).",
          "\\(X = \\dfrac{1}{3}\\begin{bmatrix} 9 & 0 \\\\ 0 & 6 \\end{bmatrix}\\).",
        ],
        answer: "\\(X = \\begin{bmatrix} 3 & 0 \\\\ 0 & 2 \\end{bmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "Find X if \\(X + \\begin{bmatrix} 2 & -5 \\\\ 1 & 0 \\end{bmatrix} = O\\), the \\(2 \\times 2\\) zero matrix.",
        steps: ["X is the negative of the given matrix."],
        answer: "\\(X = \\begin{bmatrix} -2 & 5 \\\\ -1 & 0 \\end{bmatrix}\\)",
      },
      practiceSet: [
        { prompt: "Find X if \\(2X = \\begin{bmatrix} 6 & 4 \\end{bmatrix}\\).", answer: "\\(X = \\begin{bmatrix} 3 & 2 \\end{bmatrix}\\)" },
        { prompt: "Simplify \\(4(A + B) - 4B\\).", answer: "\\(4A\\)" },
      ],
      pyqExampleId: "3feeb6a3-a788-428b-98a4-d5580a4862d3",
      traps: [
        {
          title: "Scaling only the letters",
          body: "A number in front of a matrix multiplies all of its entries. In \\(5\\begin{bmatrix} p & 1 \\\\ 0 & q \\end{bmatrix}\\) the 1 becomes 5 too, not just p and q.",
        },
        {
          title: "Reading positions, not the alphabet",
          body: "Match each letter with the entry in the SAME place. If a matrix is written \\(\\begin{bmatrix} p & r \\\\ q & s \\end{bmatrix}\\), r sits in row 1, column 2, whatever its place in the alphabet.",
        },
      ],
    },
  ],
};
