import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_DT_VALUE_NOTE: SubtopicNote = {
  subtopicName: "Determinant and its Properties",
  title: "Determinant and its Properties",
  oneLineDefinition:
    "The determinant of a square matrix is one number found from its entries: ad − bc for a 2 by 2, and three small 2 by 2 determinants with signs for a 3 by 3.",
  whyItMatters:
    "9 questions: one from 2020, two from 2023 and three each from 2025 and 2026. Seven are objective parts: the cos θ, sin θ determinant (2025 MCQ), a 2 by 2 with x in every entry (2026 MCQ), k from a 2 by 2 minus k times the identity's determinant (2025 blank), a 3 by 3 value (2026 blank), and three one-line values that all come out 0: a row six times another (2023), two equal rows (2025) and a skew-symmetric determinant (2026). The other two are proofs by taking out factors: 4a²b²c² in 2023, and abc(1 + 1/a + 1/b + 1/c) on the old-syllabus 2020 paper.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmdt-expand",
      name: "Expanding a 2 by 2 and a 3 by 3 determinant",
      intuition:
        "For a 2 by 2, multiply down the leading diagonal and take away the product of the other diagonal. A 3 by 3 breaks into three 2 by 2 pieces, one for each entry of the line you choose, so choose the line that has the most zeros and some pieces vanish.",
      definition:
        "- \\(\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} = ad - bc\\).\n" +
        "- For a 3 by 3, pick any row or column. Each entry is multiplied by the 2 by 2 determinant that remains after deleting that entry's row and column.\n" +
        "- Each term carries the sign \\((-1)^{i + j}\\). The pattern is \\(+, -, +\\) in row 1, \\(-, +, -\\) in row 2 and \\(+, -, +\\) in row 3.\n" +
        "- Every row and every column gives the same answer, so a line with zeros saves work.\n" +
        "- When the entries hold \\(x\\), put each product in brackets before you subtract, then simplify.\n" +
        "- \\(|I| = 1\\) for an identity matrix of any order.",
      formula: {
        label: "Value of a 2 by 2 and a 3 by 3 determinant",
        latex: "\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} = ad - bc, \\qquad \\begin{vmatrix} a_{11} & a_{12} & a_{13} \\\\ a_{21} & a_{22} & a_{23} \\\\ a_{31} & a_{32} & a_{33} \\end{vmatrix} = a_{11}(a_{22}a_{33} - a_{23}a_{32}) - a_{12}(a_{21}a_{33} - a_{23}a_{31}) + a_{13}(a_{21}a_{32} - a_{22}a_{31})",
      },
      authoredExample: {
        prompt: "Evaluate \\(\\begin{vmatrix} 2 & -1 & 3 \\\\ 0 & 4 & 0 \\\\ 5 & 1 & -2 \\end{vmatrix}\\).",
        steps: [
          "Row 2 has two zeros, so expand along \\(R_2\\). Its signs are \\(-, +, -\\).",
          "Only the entry 4 is not zero. It sits in place \\((2, 2)\\), so its sign is \\(+\\).",
          "Strike out row 2 and column 2: \\(\\begin{vmatrix} 2 & 3 \\\\ 5 & -2 \\end{vmatrix} = -4 - 15 = -19\\).",
          "\\(\\Delta = 4 \\times (-19)\\).",
        ],
        answer: "\\(-76\\)",
      },
      selfCheckExample: {
        prompt: "Evaluate \\(\\begin{vmatrix} x + 3 & x \\\\ x & x - 3 \\end{vmatrix}\\).",
        steps: ["\\((x + 3)(x - 3) - x \\cdot x = x^2 - 9 - x^2\\)."],
        answer: "\\(-9\\), the same for every \\(x\\)",
      },
      practiceSet: [
        { prompt: "Find \\(k\\) if \\(\\begin{vmatrix} k & 4 \\\\ 3 & k \\end{vmatrix} = \\begin{vmatrix} 5 & 2 \\\\ 3 & 2 \\end{vmatrix}\\).", answer: "\\(k^2 - 12 = 4\\), so \\(k = 4\\) or \\(k = -4\\)" },
        { prompt: "Evaluate \\(\\begin{vmatrix} 0 & 2 & 0 \\\\ 1 & 3 & -1 \\\\ 4 & 5 & 2 \\end{vmatrix}\\).", answer: "Along \\(R_1\\): \\(-2(2 + 4) = -12\\)" },
      ],
      pyqExampleId: "9e838053-d6a0-42b0-9ddc-3fba65ec4c0c",
      traps: [
        {
          title: "Brackets in an x determinant",
          body: "\\(\\begin{vmatrix} x + 2 & x - 3 \\\\ x & x + 1 \\end{vmatrix} = (x^2 + 3x + 2) - (x^2 - 3x) = 6x + 2\\). Dropping the second bracket leaves \\(-3x\\) where \\(+3x\\) belongs, and the answer comes out as 2, a wrong value that looks neat.",
        },
        {
          title: "The sign of an entry off row 1",
          body: "Expanding along row 2 or column 2 starts with a minus sign. Read the sign from \\((-1)^{i + j}\\) for each entry rather than copying \\(+, -, +\\) from row 1.",
        },
        {
          title: "|A| − k|I| is not |A − kI|",
          body: "For \\(A = \\begin{bmatrix} 3 & 1 \\\\ 1 & 3 \\end{bmatrix}\\), \\(|A| - k|I| = 8 - k\\), a first-degree expression, because \\(|I| = 1\\). The determinant \\(|A - kI| = (3 - k)^2 - 1\\) is a different thing. Read which one the question prints.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmdt-zero",
      name: "Spotting a determinant that is 0",
      intuition:
        "Some determinants are 0 for a reason you can see at once: two rows that are the same, one row a fixed multiple of another, or a whole row of zeros. The one-line answer is the value 0 together with that reason.",
      definition:
        "- Two **equal** rows (or columns) give 0.\n" +
        "- Two **proportional** rows give 0: every entry of one is the same multiple \\(k\\) of the matching entry of the other.\n" +
        "- A row or column of zeros gives 0.\n" +
        "- A 3 by 3 **skew-symmetric** determinant (zeros on the diagonal and \\(a_{ji} = -a_{ij}\\)) is 0: expand it and the two remaining terms cancel. This holds for odd order only.\n" +
        "- The present NCERT book has no section on the properties of determinants, but the Rajasthan papers of 2023, 2025 and 2026 each set a one-line value that a property settles at once. Expanding is always a correct method if you do not see the reason.",
      formula: {
        label: "When a determinant is zero",
        latex: "R_i = kR_j \\ \\Rightarrow\\ \\Delta = 0, \\qquad \\begin{vmatrix} 0 & p & q \\\\ -p & 0 & r \\\\ -q & -r & 0 \\end{vmatrix} = -p(qr) + q(pr) = 0",
      },
      authoredExample: {
        prompt: "Without expanding, find \\(\\begin{vmatrix} 4 & -6 & 10 \\\\ 1 & 7 & -2 \\\\ 6 & -9 & 15 \\end{vmatrix}\\), then check by expanding.",
        steps: [
          "Compare \\(R_3\\) with \\(R_1\\): \\(6 = \\tfrac{3}{2}(4)\\), \\(-9 = \\tfrac{3}{2}(-6)\\), \\(15 = \\tfrac{3}{2}(10)\\).",
          "So \\(R_3 = \\tfrac{3}{2}R_1\\): two proportional rows, and \\(\\Delta = 0\\).",
          "Check along \\(R_1\\): \\(4(105 - 18) + 6(15 + 12) + 10(-9 - 42) = 348 + 162 - 510 = 0\\).",
        ],
        answer: "\\(0\\), because \\(R_3 = \\tfrac{3}{2}R_1\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\begin{vmatrix} 3 & 6 & 1 \\\\ -2 & -4 & 5 \\\\ 1 & 2 & 8 \\end{vmatrix}\\) without expanding.",
        steps: ["Look down the columns: \\(C_2 = 2C_1\\)."],
        answer: "0",
      },
      practiceSet: [
        { prompt: "Evaluate \\(\\begin{vmatrix} 5 & 0 & 2 \\\\ 8 & 0 & -3 \\\\ 1 & 0 & 9 \\end{vmatrix}\\).", answer: "0, since \\(C_2\\) is all zeros" },
        { prompt: "For which \\(x\\) is \\(\\begin{vmatrix} x & 12 \\\\ 3 & 4 \\end{vmatrix} = 0\\)?", answer: "\\(4x - 36 = 0\\), so \\(x = 9\\) (then \\(R_1 = 3R_2\\))" },
      ],
      pyqExampleId: "0f23d56c-49d7-4e4f-885b-ec9629eb02ea",
      traps: [
        {
          title: "Nearly proportional is not proportional",
          body: "Rows \\((2, 4, 6)\\) and \\((1, 2, 5)\\) look alike, but \\(6 \\div 5\\) is not 2. The ratio must be the same for all three entries before you may write 0.",
        },
        {
          title: "Even order skew-symmetric",
          body: "\\(\\begin{vmatrix} 0 & 2 \\\\ -2 & 0 \\end{vmatrix} = 0 + 4 = 4\\), not 0. The zero rule for skew-symmetric determinants holds for order 3, not order 2.",
        },
        {
          title: "A bare 0",
          body: "In a one-line answer, write the reason with the value: \"0, because \\(R_1 = 2R_3\\)\" or \"0, because rows 1 and 3 are equal\". A 0 with no reason gives the examiner nothing to tick if the value is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmdt-factor",
      name: "Taking common factors out of rows and columns",
      intuition:
        "If every entry of one row has the same factor, that factor can be written outside the determinant once. Doing this row by row and column by column often leaves a determinant of small numbers that takes one line to expand.",
      definition:
        "- A factor common to **every** entry of one row (or column) comes outside: \\(\\begin{vmatrix} ka & kb \\\\ c & d \\end{vmatrix} = k\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix}\\).\n" +
        "- Each factor comes out once for each line it is taken from. Taking \\(a\\) from \\(R_1\\) and again from \\(C_1\\) gives \\(a^2\\) outside.\n" +
        "- \\(R_i \\to R_i + kR_j\\) or \\(C_i \\to C_i + kC_j\\) does not change the value. Use it to make a row of equal entries, take that entry out, then make zeros.\n" +
        "- To take \\(a\\) out of a row that does not contain \\(a\\) everywhere, write the entries as fractions over \\(a\\), and say \\(a \\neq 0\\).\n" +
        "- Write each operation on its own line, beside the determinant it produces.\n" +
        "- The 2020 proof was on the old syllabus; the 2023 proof needed only factors taken out and a 3 by 3 expansion.",
      formula: {
        label: "A common factor and a row operation",
        latex: "\\begin{vmatrix} ka_1 & ka_2 & ka_3 \\\\ b_1 & b_2 & b_3 \\\\ c_1 & c_2 & c_3 \\end{vmatrix} = k\\begin{vmatrix} a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\\\ c_1 & c_2 & c_3 \\end{vmatrix}, \\qquad C_1 \\to C_1 + C_2 + C_3 \\ \\text{keeps}\\ \\Delta",
      },
      authoredExample: {
        prompt: "Prove that \\(\\begin{vmatrix} a + 1 & a & a \\\\ a & a + 1 & a \\\\ a & a & a + 1 \\end{vmatrix} = 3a + 1\\).",
        steps: [
          "\\(C_1 \\to C_1 + C_2 + C_3\\): every entry of \\(C_1\\) becomes \\(3a + 1\\).",
          "Take \\(3a + 1\\) out of \\(C_1\\): \\(\\Delta = (3a + 1)\\begin{vmatrix} 1 & a & a \\\\ 1 & a + 1 & a \\\\ 1 & a & a + 1 \\end{vmatrix}\\).",
          "\\(R_2 \\to R_2 - R_1\\), \\(R_3 \\to R_3 - R_1\\): \\(\\Delta = (3a + 1)\\begin{vmatrix} 1 & a & a \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{vmatrix}\\).",
          "Expand along \\(C_1\\): the determinant left is \\(1(1 - 0) = 1\\).",
        ],
        answer: "\\(\\Delta = 3a + 1\\)",
      },
      selfCheckExample: {
        prompt: "Take the common factor out of row 1 and evaluate \\(\\begin{vmatrix} 5 & 10 \\\\ 3 & 7 \\end{vmatrix}\\).",
        steps: ["\\(5\\begin{vmatrix} 1 & 2 \\\\ 3 & 7 \\end{vmatrix} = 5(7 - 6)\\)."],
        answer: "5",
      },
      practiceSet: [
        { prompt: "Take 2 out of \\(R_1\\) and 3 out of \\(R_3\\) to evaluate \\(\\begin{vmatrix} 2 & 4 & 6 \\\\ 1 & 0 & 3 \\\\ 3 & 3 & 3 \\end{vmatrix}\\).", answer: "\\(6\\begin{vmatrix} 1 & 2 & 3 \\\\ 1 & 0 & 3 \\\\ 1 & 1 & 1 \\end{vmatrix} = 6(-3 + 4 + 3) = 24\\)" },
        { prompt: "A determinant has value 5. Every entry of one of its columns is multiplied by 4. What is the new value?", answer: "20" },
      ],
      pyqExampleId: "fcd778ca-14c0-4473-9fea-e6dcf118ce2b",
      traps: [
        {
          title: "A factor of one entry only",
          body: "In the row \\((6, 9, 12)\\) the common factor is 3, not 6: 6 does not divide 9. Take out only what divides every entry of that line.",
        },
        {
          title: "Counting the factor once",
          body: "A letter taken from a row and then again from a column comes out twice. Writing \\(a\\) instead of \\(a^2\\) in front is how a correct method still ends on the wrong answer.",
        },
        {
          title: "Dividing by a letter that might be 0",
          body: "Writing \\(\\tfrac{1}{a}\\) inside the determinant needs \\(a \\neq 0\\). Say so in a line of the proof; the right-hand side of such a question usually holds \\(\\tfrac{1}{a}\\) already.",
        },
      ],
    },
  ],
};
