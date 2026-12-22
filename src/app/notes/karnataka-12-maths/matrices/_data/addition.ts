import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_MT_ADDITION_NOTE: SubtopicNote = {
  subtopicName: "Addition and Scalar Multiplication",
  title: "Addition and Scalar Multiplication",
  oneLineDefinition:
    "Two matrices of the same order are added or subtracted element by element, a number k multiplies every element of a matrix, and matrix addition is commutative and associative.",
  whyItMatters:
    "1 question, the 2024 Q44 for 5 marks: find A + B and B − C for three 3 × 3 matrices, then verify that A + (B − C) = (A + B) − C. It is long only because there are 27 elements to handle, so a single sign slip costs the verification.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kammt-sum",
      name: "Adding, subtracting and scaling, and verifying a law",
      intuition:
        "Adding two matrices is nine (or four, or six) separate additions done side by side, one in each box, which is why the two matrices must have the same shape. A number in front of a matrix multiplies every box, not only the first row.",
      definition:
        "- \\(A + B = [a_{ij} + b_{ij}]\\) and \\(A - B = [a_{ij} - b_{ij}]\\), defined only when A and B have the same order.\n" +
        "- \\(kA = [k\\,a_{ij}]\\) for any number k, and \\(-A = (-1)A\\) changes the sign of every element.\n" +
        "- **Commutative law:** \\(A + B = B + A\\). **Associative law:** \\((A + B) + C = A + (B + C)\\).\n" +
        "- **Zero matrix and negative:** \\(A + O = A\\) and \\(A + (-A) = O\\). Also \\(k(A + B) = kA + kB\\) and \\((k + l)A = kA + lA\\).\n" +
        "- To VERIFY a law, work out the left side in full, then the right side in full, and end with a line saying they are equal.",
      formula: {
        label: "Sum and scalar multiple of matrices",
        latex: "A + B = [a_{ij} + b_{ij}], \\qquad kA = [k\\,a_{ij}]",
      },
      authoredExample: {
        prompt: "If \\(A = \\begin{bmatrix} 2 & -1 \\\\ 0 & 3 \\end{bmatrix}\\) and \\(B = \\begin{bmatrix} -4 & 5 \\\\ 1 & 2 \\end{bmatrix}\\), find \\(3A - 2B\\).",
        steps: [
          "\\(3A = \\begin{bmatrix} 6 & -3 \\\\ 0 & 9 \\end{bmatrix}\\) and \\(2B = \\begin{bmatrix} -8 & 10 \\\\ 2 & 4 \\end{bmatrix}\\).",
          "Row 1: \\(6 - (-8) = 14\\) and \\(-3 - 10 = -13\\).",
          "Row 2: \\(0 - 2 = -2\\) and \\(9 - 4 = 5\\).",
        ],
        answer: "\\(3A - 2B = \\begin{bmatrix} 14 & -13 \\\\ -2 & 5 \\end{bmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "Find the matrix X such that \\(X + \\begin{bmatrix} 1 & -2 \\\\ 3 & 0 \\end{bmatrix} = \\begin{bmatrix} 4 & 4 \\\\ -1 & 6 \\end{bmatrix}\\).",
        steps: ["Subtract element by element: \\(4 - 1 = 3\\), \\(4 - (-2) = 6\\), \\(-1 - 3 = -4\\), \\(6 - 0 = 6\\)."],
        answer: "\\(X = \\begin{bmatrix} 3 & 6 \\\\ -4 & 6 \\end{bmatrix}\\)",
      },
      practiceSet: [
        {
          prompt: "Verify that \\(A + B = B + A\\) for \\(A = \\begin{bmatrix} 1 & 4 \\\\ -2 & 0 \\end{bmatrix}\\) and \\(B = \\begin{bmatrix} 3 & -1 \\\\ 5 & 2 \\end{bmatrix}\\).",
          answer: "Both sides are \\(\\begin{bmatrix} 4 & 3 \\\\ 3 & 2 \\end{bmatrix}\\), so \\(A + B = B + A\\)",
        },
        { prompt: "Write \\(-A\\) for \\(A = \\begin{bmatrix} 7 & -2 \\\\ 0 & 4 \\end{bmatrix}\\).", answer: "\\(-A = \\begin{bmatrix} -7 & 2 \\\\ 0 & -4 \\end{bmatrix}\\)" },
        { prompt: "Can a \\(2 \\times 3\\) matrix be added to a \\(3 \\times 2\\) matrix?", answer: "No: matrices can be added only when their orders are the same" },
      ],
      pyqExampleId: "8452cd8a-a46b-40aa-8239-c364d9310804",
      traps: [
        {
          title: "Subtracting a negative",
          body: "In \\(B - C\\), an element \\(-5\\) of C becomes \\(+5\\): \\(2 - (-5) = 7\\), not \\(-3\\). Most lost marks on this question are one sign like this.",
        },
        {
          title: "Scaling only part of the matrix",
          body: "\\(3A\\) multiplies every element of A by 3. Multiplying only the first row or only the diagonal gives a different matrix.",
        },
        {
          title: "A verification that stops early",
          body: "Writing the left side and saying it is the same as the right side earns only part of the marks. Work out both sides in full, then write that they are equal, hence the law is verified.",
        },
      ],
    },
  ],
};
