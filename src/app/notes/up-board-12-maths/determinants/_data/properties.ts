import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_DT_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Determinant and its Properties",
  title: "Determinants and their Properties",
  oneLineDefinition:
    "A determinant is expanded along a row or column with cofactors; its properties, row and column operations that keep or scale its value, turn a hard expansion into a factored answer.",
  whyItMatters:
    "19 questions: 5 in 2023, 7 in 2024, 2 in 2025 and 5 in 2026, mostly long proofs. The determinant with 1 + a, 1 + b, 1 + c on the diagonal was proved 4 times, twice in 2023 and twice in 2024. Five bring out common factors: by adding all rows or columns, as in 2(a + b + c)³ in 2023 and its x, y, z twin in 2025, or by taking a, b, c out of rows and columns, as in 4a²b²c² in 2024. Three give the factor (x − y)(y − z)(z − x), and 2026 added two plain numerical 3 × 3 evaluations.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmdt-evaluate",
      name: "Expanding a determinant",
      intuition:
        "A 3 × 3 determinant is three 2 × 2 determinants in disguise. Pick a row, and for each entry cross out its row and column, find the small determinant left, and attach a sign from the chessboard pattern + − +. A row with zeros saves work, so expand along it.",
      definition:
        "- \\(\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} = ad - bc\\).\n" +
        "- **Minor** \\(M_{ij}\\): the determinant left after deleting row i and column j. **Cofactor** \\(A_{ij} = (-1)^{i+j}M_{ij}\\).\n" +
        "- Expansion along row 1: \\(\\Delta = a_{11}A_{11} + a_{12}A_{12} + a_{13}A_{13}\\). Any row or column gives the same value.\n" +
        "- Signs: \\(\\begin{matrix} + & - & + \\\\ - & + & - \\\\ + & - & + \\end{matrix}\\).\n" +
        "- Two equal rows (or columns) make the determinant 0: check that before expanding.",
      formula: {
        label: "Expansion along the first row",
        latex: "\\begin{vmatrix} a_1 & b_1 & c_1 \\\\ a_2 & b_2 & c_2 \\\\ a_3 & b_3 & c_3 \\end{vmatrix} = a_1(b_2c_3 - b_3c_2) - b_1(a_2c_3 - a_3c_2) + c_1(a_2b_3 - a_3b_2)",
      },
      authoredExample: {
        prompt: "Evaluate \\(\\begin{vmatrix} 2 & -1 & 3 \\\\ 0 & 4 & 1 \\\\ 1 & 2 & 0 \\end{vmatrix}\\).",
        steps: [
          "\\(2(4 \\cdot 0 - 1 \\cdot 2) - (-1)(0 \\cdot 0 - 1 \\cdot 1) + 3(0 \\cdot 2 - 4 \\cdot 1)\\).",
          "\\(= -4 - 1 - 12 = -17\\).",
        ],
        answer: "−17",
      },
      selfCheckExample: {
        prompt: "Evaluate \\(\\begin{vmatrix} 4 & -3 \\\\ 2 & 1 \\end{vmatrix}\\).",
        steps: ["\\(4 \\cdot 1 - (-3) \\cdot 2\\)."],
        answer: "10",
      },
      practiceSet: [
        { prompt: "What is the cofactor sign at position (2, 3)?", answer: "(−1)⁵ = −" },
        { prompt: "Evaluate |[[1, 0, 0], [0, 3, 0], [0, 0, 5]]|.", answer: "15" },
      ],
      pyqExampleId: "4df6fbf3-416a-40d2-93e9-612d2aed3030",
      traps: [
        {
          title: "Dropping the minus on the middle term",
          body: "Along row 1 the middle term is −b₁(…). With a negative entry the two signs combine: −(−1) = +1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmdt-zero",
      name: "Determinants that are zero, and splitting a column",
      intuition:
        "If one column is built from the others, say the sum of two of them, the columns are not independent and the determinant is 0. If one column is a sum of two parts, the determinant splits into two determinants, each of which may be easy.",
      definition:
        "- Two **equal or proportional** rows or columns: the determinant is 0.\n" +
        "- \\(C_3 \\to C_3 - C_1 - C_2\\) does not change the value; if it makes a column of zeros, the value is 0.\n" +
        "- **Splitting:** if every entry of a column is a sum, the determinant is the sum of two determinants, one with each part.\n" +
        "- For the cube roots of unity, \\(1 + \\omega + \\omega^2 = 0\\): adding all columns gives a column of zeros.\n" +
        "- A common factor of a row or column comes out: \\(\\Delta\\) with a row multiplied by k is \\(k\\Delta\\).",
      formula: {
        label: "Splitting a column",
        latex: "\\begin{vmatrix} a_1 & b_1 & c_1 + d_1 \\\\ a_2 & b_2 & c_2 + d_2 \\\\ a_3 & b_3 & c_3 + d_3 \\end{vmatrix} = \\begin{vmatrix} a_1 & b_1 & c_1 \\\\ a_2 & b_2 & c_2 \\\\ a_3 & b_3 & c_3 \\end{vmatrix} + \\begin{vmatrix} a_1 & b_1 & d_1 \\\\ a_2 & b_2 & d_2 \\\\ a_3 & b_3 & d_3 \\end{vmatrix}",
      },
      authoredExample: {
        prompt: "Without expanding, find \\(\\begin{vmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 9 \\\\ 7 & 8 & 15 \\end{vmatrix}\\).",
        steps: [
          "Each entry of \\(C_3\\) is the sum of the other two: \\(C_3 \\to C_3 - C_1 - C_2\\) gives a column of zeros.",
        ],
        answer: "0",
      },
      selfCheckExample: {
        prompt: "Find \\(\\begin{vmatrix} 1 & 2 & 4 \\\\ 3 & 6 & 1 \\\\ 2 & 4 & 7 \\end{vmatrix}\\).",
        steps: ["\\(C_2 = 2C_1\\): proportional columns."],
        answer: "0",
      },
      practiceSet: [
        { prompt: "If one row of a determinant is multiplied by 3, what happens to its value?", answer: "It is multiplied by 3" },
        { prompt: "Row 1 of a determinant is twice row 3. What is its value?", answer: "0: the rows are proportional" },
      ],
      pyqExampleId: "aa0aadb2-e0db-4590-9f71-210bc733c149",
      traps: [
        {
          title: "Splitting two columns at once",
          body: "Split one column at a time. Splitting a determinant with two sum-columns gives four determinants, not two.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmdt-common",
      name: "Bringing out common factors",
      intuition:
        "When every row adds up to the same expression, adding all the columns into the first one fills it with that expression, which then comes out as a factor. What remains has a column of 1s, and subtracting rows turns it into a triangle that multiplies out at once.",
      definition:
        "- \\(C_1 \\to C_1 + C_2 + C_3\\) (or \\(R_1 \\to R_1 + R_2 + R_3\\)) does not change the value.\n" +
        "- If every new entry of \\(C_1\\) is the same, take it out as a factor; \\(C_1\\) becomes all 1s.\n" +
        "- Then \\(R_2 \\to R_2 - R_1\\), \\(R_3 \\to R_3 - R_1\\) gives zeros below the top 1, and the determinant equals the 2 × 2 determinant left.\n" +
        "- A triangular determinant (zeros on one side of the diagonal) equals the product of its diagonal.\n" +
        "- A letter common to a whole row or column comes out too: take a out of \\(R_1\\), b out of \\(R_2\\), and so on, then simplify what is left.\n" +
        "- For \\(\\begin{vmatrix} a & b & c \\\\ b & c & a \\\\ c & a & b \\end{vmatrix}\\) every row adds to \\(a + b + c\\), so that is a factor.",
      formula: {
        label: "Operations that keep the value",
        latex: "C_i \\to C_i + kC_j \\;\\text{ and }\\; R_i \\to R_i + kR_j \\;\\text{ leave } \\Delta \\text{ unchanged}",
      },
      authoredExample: {
        prompt: "Show \\(\\begin{vmatrix} x + y & x & x \\\\ x & x + y & x \\\\ x & x & x + y \\end{vmatrix} = y^2(3x + y)\\).",
        steps: [
          "\\(C_1 \\to C_1 + C_2 + C_3\\): every entry of \\(C_1\\) is \\(3x + y\\); take it out.",
          "\\(R_2 \\to R_2 - R_1\\), \\(R_3 \\to R_3 - R_1\\): \\(\\begin{vmatrix} 1 & x & x \\\\ 0 & y & 0 \\\\ 0 & 0 & y \\end{vmatrix} = y^2\\).",
        ],
        answer: "y²(3x + y)",
      },
      selfCheckExample: {
        prompt: "Each row of a 3 × 3 determinant adds to 0. What is its value?",
        steps: ["\\(C_1 \\to C_1 + C_2 + C_3\\) gives a column of zeros."],
        answer: "0",
      },
      practiceSet: [
        { prompt: "What does R₁ → R₁ + 2R₃ do to a determinant's value?", answer: "Nothing: it is unchanged" },
        { prompt: "What does swapping two rows do?", answer: "Changes the sign" },
      ],
      pyqExampleId: "10a7c9a3-3ec6-4952-9fcd-cd786b2cc507",
      traps: [
        {
          title: "Changing two rows with each other at once",
          body: "R₁ → R₁ − R₂ and R₂ → R₂ − R₁ in one step can change the value. Each step should subtract a row that you are not changing in that step.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmdt-diagonal",
      name: "The 1 + a, 1 + b, 1 + c determinant",
      intuition:
        "This determinant is 1s everywhere with a, b, c added on the diagonal. Subtracting neighbouring columns removes most of the 1s, and what is left expands quickly. Alternatively take a, b, c out of the rows and the 1/a, 1/b, 1/c terms appear on their own.",
      definition:
        "- **Column method:** \\(C_1 \\to C_1 - C_2\\), \\(C_2 \\to C_2 - C_3\\) leaves a determinant with two zeros, which expands along a row.\n" +
        "- **Factor method:** take a, b, c out of \\(R_1, R_2, R_3\\); the diagonal becomes \\(\\dfrac{1}{a} + 1\\), etc. Then \\(R_1 \\to R_1 + R_2 + R_3\\) brings out \\(1 + \\dfrac{1}{a} + \\dfrac{1}{b} + \\dfrac{1}{c}\\).\n" +
        "- Either way \\(\\Delta = abc + ab + bc + ca = abc\\left(1 + \\dfrac{1}{a} + \\dfrac{1}{b} + \\dfrac{1}{c}\\right)\\).",
      formula: {
        label: "The result",
        latex: "\\begin{vmatrix} 1 + a & 1 & 1 \\\\ 1 & 1 + b & 1 \\\\ 1 & 1 & 1 + c \\end{vmatrix} = abc + ab + bc + ca",
      },
      authoredExample: {
        prompt: "Show \\(\\begin{vmatrix} a + 1 & a & a \\\\ b & b + 1 & b \\\\ c & c & c + 1 \\end{vmatrix} = 1 + a + b + c\\).",
        steps: [
          "\\(C_1 \\to C_1 - C_2\\), then \\(C_2 \\to C_2 - C_3\\): \\(\\begin{vmatrix} 1 & 0 & a \\\\ -1 & 1 & b \\\\ 0 & -1 & c + 1 \\end{vmatrix}\\).",
          "Along \\(R_1\\): \\(1\\,(c + 1 + b) + a\\,(1 - 0) = 1 + a + b + c\\).",
        ],
        answer: "1 + a + b + c",
      },
      selfCheckExample: {
        prompt: "Put a = b = c = 1 in the 1 + a determinant. What is its value?",
        steps: ["\\(abc + ab + bc + ca = 1 + 3\\)."],
        answer: "4",
      },
      practiceSet: [
        { prompt: "Find |[[2, 1, 1], [1, 3, 1], [1, 1, 4]]| using the formula.", answer: "a = 1, b = 2, c = 3: 6 + 2 + 6 + 3 = 17" },
      ],
      pyqExampleId: "908eed62-daac-4681-8f5d-fafd4cf490b0",
      traps: [
        {
          title: "Dividing by a when a might be 0",
          body: "The factor method divides by a, b and c. The column method does not, so it is the safer proof; the final answer abc + ab + bc + ca holds either way.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmdt-factors",
      name: "Factors like (x − y)(y − z)(z − x)",
      intuition:
        "If putting x = y makes two columns equal, the determinant is 0 there, so x − y is a factor. Subtracting columns shows it explicitly: C₁ − C₂ leaves entries that all contain x − y. Take out each difference in turn and a small determinant remains.",
      definition:
        "- \\(C_1 \\to C_1 - C_2\\), \\(C_2 \\to C_2 - C_3\\): entries become differences like \\(x - y\\), \\(x^2 - y^2 = (x - y)(x + y)\\).\n" +
        "- Take \\(x - y\\) out of \\(C_1\\) and \\(y - z\\) out of \\(C_2\\); expand what remains.\n" +
        "- **Vandermonde:** \\(\\begin{vmatrix} 1 & 1 & 1 \\\\ a & b & c \\\\ a^2 & b^2 & c^2 \\end{vmatrix} = (a - b)(b - c)(c - a)\\).\n" +
        "- A column of \\(y + z, z + x, x + y\\) is \\((x + y + z) - x\\), etc.: add a row of x, y, z to it to get a constant row.\n" +
        "- Check the sign of the final answer by putting small numbers in.",
      formula: {
        label: "Vandermonde determinant",
        latex: "\\begin{vmatrix} 1 & 1 & 1 \\\\ a & b & c \\\\ a^{2} & b^{2} & c^{2} \\end{vmatrix} = (a - b)(b - c)(c - a)",
      },
      authoredExample: {
        prompt: "Evaluate the Vandermonde determinant with a = 1, b = 2, c = 4 in two ways.",
        steps: [
          "Formula: \\((1 - 2)(2 - 4)(4 - 1) = (-1)(-2)(3) = 6\\).",
          "Direct: \\(\\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 4 \\\\ 1 & 4 & 16 \\end{vmatrix} = 1(32 - 16) - 1(16 - 4) + 1(4 - 2) = 16 - 12 + 2 = 6\\).",
        ],
        answer: "6",
      },
      selfCheckExample: {
        prompt: "Why is a − b a factor of the Vandermonde determinant?",
        steps: ["Putting a = b makes the first two columns equal."],
        answer: "The determinant is 0 when a = b",
      },
      practiceSet: [
        { prompt: "Factor x² − y² for use in a column.", answer: "(x − y)(x + y)" },
      ],
      pyqExampleId: "cf58ccfb-62b3-4b15-92cf-2e5a1b931a12",
      traps: [
        {
          title: "The sign of (z − x)",
          body: "Taking out x − z instead of z − x flips the sign of the answer. Compare with a quick numerical check before writing the final line.",
        },
      ],
    },
  ],
};
