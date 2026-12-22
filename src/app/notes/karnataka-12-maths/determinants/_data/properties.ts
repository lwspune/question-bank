import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_DT_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Determinant and its Properties",
  title: "Determinant and its Properties",
  oneLineDefinition:
    "Every square matrix has a determinant, a single number: for order 2 it is the product of the leading diagonal less the product of the other diagonal, and for order 3 it comes from three smaller determinants.",
  whyItMatters:
    "2 questions, both one-mark Part A items: a 2024 fill in the blank on |½A| for a 2 by 2 matrix, and a 2026 (Exam 2) MCQ that finds |B| from |AB| and |A|. Expanding a determinant is also the first line of every written question in this chapter, so this page is the base for the other three.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamdt-expand",
      name: "Expanding a 2 by 2 and a 3 by 3 determinant",
      intuition:
        "Order 2 is quick: multiply down the leading diagonal, multiply up the other one, and subtract. Order 3 is done by choosing one line of the determinant (a row or a column) and turning each of its three entries into a smaller order 2 job, then adding the three results with alternating signs.",
      definition:
        "- \\(\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} = ad - bc\\).\n" +
        "- Order 3: pick a line. For each entry on it, cover that entry's own row and column; the four numbers left make a small determinant. Multiply the entry by it and give the product the sign \\((-1)^{i + j}\\).\n" +
        "- The signs alternate like the squares of a chessboard, with \\(+\\) in position (1, 1).\n" +
        "- The answer is the same whichever line you use, so choose the line holding the most zeros: those terms vanish.",
      formula: {
        label: "Expansion along the first row",
        latex: "\\Delta = a_{11}\\begin{vmatrix} a_{22} & a_{23} \\\\ a_{32} & a_{33} \\end{vmatrix} - a_{12}\\begin{vmatrix} a_{21} & a_{23} \\\\ a_{31} & a_{33} \\end{vmatrix} + a_{13}\\begin{vmatrix} a_{21} & a_{22} \\\\ a_{31} & a_{32} \\end{vmatrix}",
      },
      authoredExample: {
        prompt: "Evaluate \\(\\begin{vmatrix} 2 & -1 & 3 \\\\ 0 & 4 & 5 \\\\ 1 & 0 & -2 \\end{vmatrix}\\).",
        steps: [
          "The first column holds a 0, so work down \\(C_1\\); its signs are \\(+, -, +\\).",
          "Entry 2: \\(2\\begin{vmatrix} 4 & 5 \\\\ 0 & -2 \\end{vmatrix} = 2(-8 - 0) = -16\\).",
          "Entry 0: contributes nothing.",
          "Entry 1: \\(+1\\begin{vmatrix} -1 & 3 \\\\ 4 & 5 \\end{vmatrix} = 1(-5 - 12) = -17\\).",
          "Total: \\(-16 + 0 - 17\\).",
        ],
        answer: "\\(-33\\)",
      },
      selfCheckExample: {
        prompt: "Evaluate \\(\\begin{vmatrix} 7 & 3 \\\\ 5 & 2 \\end{vmatrix}\\).",
        steps: ["Leading diagonal gives 14, the other gives 15: \\(14 - 15\\)."],
        answer: "\\(-1\\)",
      },
      practiceSet: [
        { prompt: "Evaluate \\(\\begin{vmatrix} \\cos x & -\\sin x \\\\ \\sin x & \\cos x \\end{vmatrix}\\).", answer: "\\(\\cos^2 x + \\sin^2 x = 1\\)" },
        { prompt: "Evaluate \\(\\begin{vmatrix} 1 & 0 & 0 \\\\ 4 & 2 & 0 \\\\ 9 & 6 & 3 \\end{vmatrix}\\).", answer: "Along \\(R_1\\): \\(1(6 - 0) = 6\\)" },
      ],
      traps: [
        {
          title: "The middle term is subtracted",
          body: "Working along the top row, the second product goes in with a minus. Students who add it lose the whole value, so mark \\(+, -, +\\) over the row first.",
        },
        {
          title: "A minus times a minus",
          body: "\\(\\begin{vmatrix} 6 & -2 \\\\ 3 & 4 \\end{vmatrix} = 24 - (-6) = 30\\). Lose the bracket and you write 18.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamdt-scale",
      name: "The determinant of kA",
      intuition:
        "The matrix kA has k multiplied into every row. A factor common to one row can be pulled out of a determinant, and here every row hands one k over. Three rows hand over three of them, two rows hand over two.",
      definition:
        "- \\(A\\) square of order \\(n\\): \\(|kA| = k^n|A|\\).\n" +
        "- So \\(|kA| = k^2|A|\\) when \\(n = 2\\) and \\(|kA| = k^3|A|\\) when \\(n = 3\\).\n" +
        "- A fraction behaves the same: \\(\\left|\\frac{1}{3}A\\right| = \\frac{1}{27}|A|\\) when \\(n = 3\\).\n" +
        "- Taking \\(k = -1\\): an even order leaves the sign alone, an odd order flips it.",
      formula: {
        label: "Determinant of a scalar multiple",
        latex: "|kA| = k^n\\,|A|",
      },
      authoredExample: {
        prompt: "A is a square matrix of order 3 with \\(|A| = -2\\). Find \\(|3A|\\) and \\(|-A|\\).",
        steps: [
          "Three rows, so the multiplier is raised to the power 3.",
          "\\(|3A| = 3^3 \\times (-2) = 27 \\times (-2) = -54\\).",
          "\\(|-A| = (-1)^3 \\times (-2) = 2\\).",
        ],
        answer: "\\(|3A| = -54\\), \\(|-A| = 2\\)",
      },
      selfCheckExample: {
        prompt: "A is a square matrix of order 2 with \\(|A| = 6\\). Find \\(|5A|\\).",
        steps: ["\\(|5A| = 5^2 \\times 6\\)."],
        answer: "150",
      },
      practiceSet: [
        { prompt: "A is a square matrix of order 3 with \\(|A| = 10\\). Find \\(\\left|\\frac{1}{5}A\\right|\\).", answer: "\\(\\frac{1}{125} \\times 10 = \\frac{2}{25}\\)" },
        { prompt: "A is a square matrix of order 2 with \\(|A| = -3\\). Find \\(|-4A|\\).", answer: "\\((-4)^2 \\times (-3) = -48\\)" },
      ],
      pyqExampleId: "c07593a4-1a5c-4108-818f-df733c87cc05",
      traps: [
        {
          title: "Writing k|A|",
          body: "Take an order 3 matrix with \\(|A| = 5\\). Then \\(|2A| = 2^3 \\times 5 = 40\\). The answer 10 comes from using the 2 only once, as if the matrix had one row.",
        },
        {
          title: "A fraction shrinks the value faster",
          body: "For a 2 by 2 matrix with \\(|A| = 27\\), \\(\\left|\\frac{1}{3}A\\right| = \\frac{1}{9} \\times 27 = 3\\). A blank that offers 9 is waiting for the student who multiplies by \\(\\frac{1}{3}\\) only once.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamdt-product",
      name: "The determinant of a product",
      intuition:
        "For two square matrices of the same order, the determinant of the product is the product of the two determinants. So one unknown determinant can be found from the other two by a single division.",
      definition:
        "- \\(A\\), \\(B\\) square and of equal order: \\(|AB| = |A||B|\\).\n" +
        "- Hence \\(|AB| = |BA|\\), although the matrices \\(AB\\) and \\(BA\\) are usually not equal.\n" +
        "- \\(|A^2| = |A|^2\\), because \\(A^2\\) means \\(A\\) times \\(A\\).\n" +
        "- If \\(|AB| = 0\\) while \\(|A| \\neq 0\\), then \\(B\\) must have determinant 0.\n" +
        "- Sums obey no such rule: \\(|A + B|\\) is generally different from \\(|A| + |B|\\).",
      formula: {
        label: "Product rule",
        latex: "|AB| = |A|\\,|B|",
      },
      authoredExample: {
        prompt: "A and B are square matrices of order 3 with \\(|A| = -3\\) and \\(|AB| = 12\\). Find \\(|B|\\) and \\(|BA|\\).",
        steps: [
          "\\(|AB| = |A||B|\\), so \\(12 = -3|B|\\).",
          "\\(|B| = \\dfrac{12}{-3} = -4\\).",
          "\\(|BA| = |B||A| = (-4)(-3) = 12\\).",
        ],
        answer: "\\(|B| = -4\\), \\(|BA| = 12\\)",
      },
      selfCheckExample: {
        prompt: "A and B are square matrices of the same order with \\(|A| = 5\\) and \\(|B| = -7\\). Find \\(|AB|\\).",
        steps: ["Multiply the two determinants."],
        answer: "\\(-35\\)",
      },
      practiceSet: [
        { prompt: "A is a square matrix with \\(|A| = -6\\). Find \\(|A^2|\\).", answer: "\\((-6)^2 = 36\\)" },
        { prompt: "A and B are square matrices of the same order with \\(|AB| = 0\\) and \\(|A| = 9\\). Find \\(|B|\\).", answer: "\\(9|B| = 0\\), so \\(|B| = 0\\)" },
      ],
      pyqExampleId: "f3ce8c1e-bc39-48e3-ace6-a88dcf242b13",
      traps: [
        {
          title: "Multiplying when you should divide",
          body: "Given \\(|AB|\\) and \\(|A|\\), the unknown \\(|B|\\) is \\(|AB|\\) divided by \\(|A|\\). With \\(|AB| = 15\\) and \\(|A| = 3\\), \\(|B| = 5\\); the option 45 is the product, picked in a hurry.",
        },
      ],
    },
  ],
};
