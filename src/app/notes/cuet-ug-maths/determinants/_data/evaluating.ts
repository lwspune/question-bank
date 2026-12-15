import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_MA_DT_EVALUATING_NOTE: SubtopicNote = {
  subtopicName: "Evaluating Determinants and their Properties",
  title: "Evaluating Determinants and their Properties",
  oneLineDefinition:
    "Expanding a 2 × 2 or 3 × 3 determinant, minors and cofactors, the row and column properties that shorten the work, and the area of a triangle.",
  whyItMatters:
    "This page has 11 questions, 8 of them MODERATE, at least two every year. Three evaluate a determinant, two with unknowns to find and one in cos x. Two are on minors and cofactors. Five use the properties: the determinant of a multiple kA (twice), one determinant with 1 + a, 1 + b, 1 + c on its diagonal that came in both 2023 and 2026, and a determinant in powers of x. One uses the area of a triangle.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetmdt-expansion",
      name: "Expanding a determinant",
      intuition:
        "A determinant is one number attached to a square matrix. For a 2 × 2 matrix it is the product of the main diagonal minus the product of the other one. A 3 × 3 determinant breaks into three 2 × 2 ones: take each entry of a row, multiply it by the determinant left when its row and column are struck out, and attach the signs + − +. Any row or column gives the same value, so pick the one with the most zeros.",
      definition:
        "- \\(\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} = ad - bc\\).\n" +
        "- Along row 1: \\(\\Delta = a_{11}M_{11} - a_{12}M_{12} + a_{13}M_{13}\\), where \\(M_{ij}\\) is the 2 × 2 determinant left after deleting row i and column j.\n" +
        "- The signs follow the chessboard pattern + − + / − + − / + − +.\n" +
        "- A triangular matrix (all zeros above or all zeros below the diagonal) has determinant equal to the product of its diagonal.\n" +
        "- **Singular** means determinant 0. Setting the determinant to 0 turns 'the matrix is singular' into an equation for an unknown.\n" +
        "- When the entries hold \\(\\cos x\\) or \\(\\sin x\\), simplify the result first, then use \\(0 \\le \\cos^2 x \\le 1\\) for its range.",
      formula: {
        label: "Expansion",
        latex:
          "\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} = ad - bc, \\qquad \\Delta = a_{11}M_{11} - a_{12}M_{12} + a_{13}M_{13}",
      },
      authoredExample: {
        prompt: "Evaluate \\(\\begin{vmatrix} 2 & -1 & 3 \\\\ 0 & 1 & 4 \\\\ 1 & 0 & -2 \\end{vmatrix}\\).",
        steps: [
          "\\(2 \\begin{vmatrix} 1 & 4 \\\\ 0 & -2 \\end{vmatrix} = 2(-2 - 0) = -4\\).",
          "\\(-(-1) \\begin{vmatrix} 0 & 4 \\\\ 1 & -2 \\end{vmatrix} = 1(0 - 4) = -4\\).",
          "\\(3 \\begin{vmatrix} 0 & 1 \\\\ 1 & 0 \\end{vmatrix} = 3(0 - 1) = -3\\).",
          "Add: \\(-4 - 4 - 3\\).",
        ],
        answer: "−11",
      },
      selfCheckExample: {
        prompt: "For which values of x is \\(\\begin{bmatrix} x & 2 \\\\ 8 & x \\end{bmatrix}\\) singular?",
        steps: [
          "Singular means \\(x^2 - 16 = 0\\).",
        ],
        answer: "x = 4 or x = −4",
      },
      practiceSet: [
        { prompt: "Evaluate \\(\\begin{vmatrix} 2 & 0 & 0 \\\\ 5 & 3 & 0 \\\\ 1 & 4 & -1 \\end{vmatrix}\\).", answer: "−6, the product of the diagonal" },
        { prompt: "Evaluate \\(\\begin{vmatrix} \\sin\\theta & \\cos\\theta \\\\ -\\cos\\theta & \\sin\\theta \\end{vmatrix}\\).", answer: "1" },
        { prompt: "Evaluate \\(\\begin{vmatrix} 1 & 2 \\\\ 3 & 4 \\end{vmatrix}\\).", answer: "−2" },
      ],
      pyqExampleId: "a4baa6d3-67e0-4b9d-bbd5-88e3aabd0f07",
      traps: [
        {
          title: "The middle term takes a minus",
          body: "Expanding along a row, the signs go + − +. Forgetting the minus on the middle entry is the most common slip in a 3 × 3 determinant.",
        },
        {
          title: "Expand where the zeros are",
          body: "Any row or column gives the same answer. A row with zeros removes whole 2 × 2 determinants from the work, and fewer steps means fewer sign errors.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmdt-cofactors",
      name: "Minors and cofactors",
      intuition:
        "Every entry of a square matrix has a minor: the determinant left when its row and column are struck out. The cofactor is the minor with the chessboard sign attached. Expanding a determinant is just adding entries times their own cofactors; using another row's cofactors instead always gives 0.",
      definition:
        "- **Minor** \\(M_{ij}\\): the determinant after deleting row i and column j.\n" +
        "- **Cofactor** \\(A_{ij} = (-1)^{i+j}M_{ij}\\): same as the minor when i + j is even, its negative when i + j is odd.\n" +
        "- The sum of the products of the entries of any row (or column) with their own cofactors is the value of the determinant.\n" +
        "- The sum of the products of the entries of one row with the cofactors of a different row is 0.",
      formula: {
        label: "Cofactor",
        latex: "A_{ij} = (-1)^{i+j}M_{ij}, \\qquad \\Delta = a_{i1}A_{i1} + a_{i2}A_{i2} + a_{i3}A_{i3}",
      },
      authoredExample: {
        prompt:
          "For \\(\\begin{bmatrix} 2 & -1 & 3 \\\\ 0 & 1 & 4 \\\\ 1 & 0 & -2 \\end{bmatrix}\\), find \\(M_{12}\\), \\(A_{12}\\), \\(M_{31}\\) and \\(A_{31}\\).",
        steps: [
          "\\(M_{12}\\): delete row 1 and column 2: \\(\\begin{vmatrix} 0 & 4 \\\\ 1 & -2 \\end{vmatrix} = -4\\). Then \\(A_{12} = (-1)^3(-4) = 4\\).",
          "\\(M_{31}\\): delete row 3 and column 1: \\(\\begin{vmatrix} -1 & 3 \\\\ 1 & 4 \\end{vmatrix} = -7\\). Then \\(A_{31} = (-1)^4(-7) = -7\\).",
        ],
        answer: "\\(M_{12} = -4,\\ A_{12} = 4,\\ M_{31} = -7,\\ A_{31} = -7\\)",
      },
      selfCheckExample: {
        prompt: "Find the four cofactors of \\(\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}\\) and check them by expanding along row 1.",
        steps: [
          "\\(A_{11} = 4,\\ A_{12} = -3,\\ A_{21} = -2,\\ A_{22} = 1\\).",
          "Row 1: \\(1 \\cdot 4 + 2 \\cdot (-3) = -2\\), which is \\(4 - 6\\).",
        ],
        answer: "4, −3, −2, 1; the determinant is −2",
      },
      practiceSet: [
        { prompt: "Is the sign attached to \\(M_{23}\\) plus or minus?", answer: "Minus: 2 + 3 is odd" },
        { prompt: "What is \\(a_{11}A_{21} + a_{12}A_{22} + a_{13}A_{23}\\)?", answer: "0: row 1 entries with row 2 cofactors" },
        { prompt: "For \\(\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}\\), what is \\(M_{11}\\)?", answer: "d" },
      ],
      pyqExampleId: "f49991d0-e344-4751-bd47-703e5e964703",
      traps: [
        {
          title: "Minor and cofactor differ in sign only sometimes",
          body: "When i + j is odd the cofactor is the negative of the minor. Options that give a minor's value for a cofactor, or the reverse, are built on exactly this slip.",
        },
        {
          title: "Delete the right row and column",
          body: "For the entry in row i and column j, strike out row i and column j, then read what is left in order. Deleting column i by mistake gives a different minor.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmdt-properties",
      name: "Properties of determinants",
      intuition:
        "The properties let you change a determinant into an easier one without changing its value, or with a change you can track. The most useful move is adding a multiple of one row to another: the value stays put, and you can make zeros or a common factor appear. Scaling the whole matrix is different from scaling one row, because every row gets the factor.",
      definition:
        "- \\(|A'| = |A|\\), so every row rule is also a column rule.\n" +
        "- Swapping two rows changes the sign. Two equal (or proportional) rows give 0.\n" +
        "- A factor common to one row comes out once. Hence for an n × n matrix \\(|kA| = k^n|A|\\).\n" +
        "- \\(R_i \\to R_i + kR_j\\) leaves the value unchanged; use it to make zeros or a common factor.\n" +
        "- \\(|AB| = |A||B|\\) for square matrices of the same order. A determinant exists only for a square matrix: a 2 × 3 matrix has none, even if its product with a 3 × 2 matrix is square.\n" +
        "- A determinant equal to a polynomial in x vanishes at each root of that polynomial; a squared factor gives a repeated root.",
      formula: {
        label: "Scaling and products",
        latex: "|A'| = |A|, \\qquad |kA| = k^n|A|, \\qquad |AB| = |A||B|",
        symbols: [{ symbol: "\\(n\\)", meaning: "order of the square matrix" }],
      },
      authoredExample: {
        prompt: "Show that \\(\\begin{vmatrix} 1 & a & a^2 \\\\ 1 & b & b^2 \\\\ 1 & c & c^2 \\end{vmatrix} = (a - b)(b - c)(c - a)\\).",
        steps: [
          "\\(R_2 \\to R_2 - R_1\\), \\(R_3 \\to R_3 - R_1\\): rows become \\((0,\\ b - a,\\ b^2 - a^2)\\) and \\((0,\\ c - a,\\ c^2 - a^2)\\).",
          "Take \\((b - a)\\) and \\((c - a)\\) out: the rows are \\((0, 1, b + a)\\) and \\((0, 1, c + a)\\).",
          "Expand down column 1: \\((b - a)(c - a)[(c + a) - (b + a)] = (b - a)(c - a)(c - b)\\).",
          "Rearranged, this is \\((a - b)(b - c)(c - a)\\).",
        ],
        answer: "\\((a - b)(b - c)(c - a)\\)",
      },
      selfCheckExample: {
        prompt: "A is a 3 × 3 matrix with |A| = 5. Find |3A|.",
        steps: [
          "Each of the 3 rows gives a factor 3: \\(|3A| = 3^3 \\times 5\\).",
        ],
        answer: "135",
      },
      practiceSet: [
        { prompt: "If |A| = −7, what is |A′|?", answer: "−7" },
        { prompt: "A determinant has two identical columns. What is its value?", answer: "0" },
        { prompt: "If |A| = 2 and |B| = −3 for 3 × 3 matrices, find |AB|.", answer: "−6" },
      ],
      pyqExampleId: "ad071e81-c1ef-4d4f-b856-a9562b115e52",
      traps: [
        {
          title: "k to the power n, not k",
          body: "Multiplying a matrix by k multiplies every row by k, so the determinant gets k once per row. Only multiplying a single row gives a plain factor k.",
        },
        {
          title: "No determinant for a non-square matrix",
          body: "If A is 2 × 3 and B is 3 × 2, then AB is square and |AB| exists, but |A| and |B| do not. An option written in |A| and |B| cannot be right.",
        },
        {
          title: "Adding rows is free, scaling is not",
          body: "R₁ → R₁ + R₂ + R₃ keeps the value. R₁ → 2R₁ doubles it. Keep track of every factor you take out or put in.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmdt-area",
      name: "Area of a triangle and collinear points",
      intuition:
        "Write the three vertices as rows, with a 1 in the last column. Half that determinant, taken without its sign, is the area of the triangle. If the three points lie on a line there is no triangle, so the determinant is 0, which makes this the quickest collinearity test.",
      definition:
        "- Area \\(= \\dfrac{1}{2}\\left|\\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix}\\right|\\).\n" +
        "- The determinant itself is twice the area, with a + or − sign depending on the order of the vertices. When the area is given, the determinant is ± twice it.\n" +
        "- Three points are **collinear** exactly when this determinant is 0.\n" +
        "- A column of some other constant instead of 1s scales the determinant by that constant.",
      formula: {
        label: "Area of a triangle",
        latex: "\\text{Area} = \\frac{1}{2}\\left|\\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix}\\right|",
      },
      authoredExample: {
        prompt: "Find the area of the triangle with vertices (1, 0), (6, 0) and (4, 3).",
        steps: [
          "\\(\\begin{vmatrix} 1 & 0 & 1 \\\\ 6 & 0 & 1 \\\\ 4 & 3 & 1 \\end{vmatrix} = 1(0 - 3) - 0 + 1(18 - 0) = 15\\).",
          "Area \\(= \\dfrac{1}{2} \\times 15\\).",
        ],
        answer: "7.5 square units",
      },
      selfCheckExample: {
        prompt: "Find k if (k, 2), (3, 4) and (5, 6) are collinear.",
        steps: [
          "\\(\\begin{vmatrix} k & 2 & 1 \\\\ 3 & 4 & 1 \\\\ 5 & 6 & 1 \\end{vmatrix} = k(4 - 6) - 2(3 - 5) + (18 - 20) = -2k + 2\\).",
          "Collinear means \\(-2k + 2 = 0\\).",
        ],
        answer: "k = 1",
      },
      practiceSet: [
        { prompt: "Find the area of the triangle with vertices (0, 0), (4, 0) and (0, 3).", answer: "6 square units" },
        { prompt: "A triangle has area 4. What are the possible values of its vertex determinant?", answer: "8 or −8" },
        { prompt: "Are (0, 0), (1, 1) and (2, 2) collinear?", answer: "Yes: the determinant is 0" },
      ],
      pyqExampleId: "f9e46fa4-d6a2-404f-8b55-0ca2602573dc",
      traps: [
        {
          title: "Half, and without the sign",
          body: "The area is half the determinant's absolute value. The determinant alone is twice the area and may be negative.",
        },
        {
          title: "Given area means two determinants",
          body: "If a question gives the area and asks for an unknown vertex, set the determinant equal to both + and − twice the area: there are usually two answers.",
        },
      ],
    },
  ],
};
