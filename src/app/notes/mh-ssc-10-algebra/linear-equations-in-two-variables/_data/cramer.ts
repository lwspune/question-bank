import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_AL_LE_CRAMER_NOTE: SubtopicNote = {
  subtopicName: "Determinant Method (Cramer's Rule)",
  title: "Determinants and Cramer's Rule",
  oneLineDefinition:
    "A determinant of order 2 stands for the number ad − bc; Cramer's rule uses three such determinants, D, Dx and Dy, to give x = Dx ÷ D and y = Dy ÷ D.",
  whyItMatters:
    "49 questions, twenty-four of them from board papers, with at least one in every board year from 2016 to 2026. The board asks the value of a determinant or an unknown entry in it, x or y from given Dx, Dy and D (the same 49, −63, 7 item in 2020, 2022, 2024 and 2025), D or Dx and Dy for a given pair, and a full solve by Cramer's rule (2017, 2018, and every year from 2023 to 2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssale-determinant",
      name: "The value of a determinant",
      intuition:
        "A 2 by 2 determinant is just a number: multiply along the diagonal from top left to bottom right, then subtract the product along the other diagonal.",
      definition:
        "- \\(\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix}\\) is a determinant. \\((a, b)\\) and \\((c, d)\\) are its rows; the two vertical lines of numbers are its columns.\n" +
        "- Its **degree** is 2, because there are 2 elements in each row and 2 in each column.\n" +
        "- Its value is \\(ad - bc\\).\n" +
        "- Determinants are usually named with capital letters such as A, B, C, D.\n" +
        "- Put brackets round negative numbers before you multiply, so the signs are not lost.\n" +
        "- If the value is given and one entry is unknown, write \\(ad - bc\\) equal to the value and solve.",
      formula: {
        label: "Value of a determinant",
        latex: "\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} = ad - bc",
      },
      authoredExample: {
        prompt: "Find the value of \\(\\begin{vmatrix} 6 & -5 \\\\ 2 & -3 \\end{vmatrix}\\).",
        steps: [
          "\\(= (6)(-3) - (-5)(2)\\)",
          "\\(= -18 - (-10) = -18 + 10\\)",
        ],
        answer: "\\(-8\\)",
      },
      selfCheckExample: {
        prompt: "If \\(\\begin{vmatrix} k & 4 \\\\ 3 & 2 \\end{vmatrix} = 10\\), find \\(k\\).",
        steps: [
          "\\(2k - 12 = 10\\), so \\(2k = 22\\).",
        ],
        answer: "\\(k = 11\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\begin{vmatrix} 8 & 3 \\\\ 6 & 4 \\end{vmatrix}\\).", answer: "\\(32 - 18 = 14\\)" },
        { prompt: "Find \\(\\begin{vmatrix} -2 & -6 \\\\ 1 & 3 \\end{vmatrix}\\).", answer: "\\(-6 - (-6) = 0\\)" },
        { prompt: "Find \\(\\begin{vmatrix} \\sqrt{5} & 2 \\\\ 3 & 2\\sqrt{5} \\end{vmatrix}\\).", answer: "\\(10 - 6 = 4\\)" },
        { prompt: "Find \\(\\begin{vmatrix} \\frac{1}{2} & \\frac{3}{4} \\\\ 2 & 5 \\end{vmatrix}\\).", answer: "\\(\\dfrac{5}{2} - \\dfrac{3}{2} = 1\\)" },
      ],
      pyqExampleId: "7b03b3ad-dd43-4bd9-a307-e8b354374d55",
      traps: [
        {
          title: "Losing the sign of a negative product",
          body: "In \\(\\begin{vmatrix} 2 & 5 \\\\ -3 & -1 \\end{vmatrix}\\), \\((2)(-1) - (5)(-3) = -2 + 15 = 13\\). Writing \\(-2 - 15 = -17\\) forgets that subtracting a negative adds.",
        },
        {
          title: "The diagonals in the wrong order",
          body: "The value is \\(ad - bc\\), not \\(bc - ad\\). The wrong order gives the right number with the wrong sign, and an MCQ always offers that wrong sign.",
        },
        {
          title: "Degree confused with value",
          body: "The degree of a 2 by 2 determinant is 2 whatever its entries are; it is the number of elements in each row and column, not the value \\(ad - bc\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssale-dx-dy",
      name: "Writing D, Dx and Dy",
      intuition:
        "\\(D\\) is made from the coefficients of \\(x\\) and \\(y\\). For \\(D_x\\), put the constants in place of the \\(x\\) column; for \\(D_y\\), put them in place of the \\(y\\) column.",
      definition:
        "- First write both equations in the form \\(a_1x + b_1y = c_1\\) and \\(a_2x + b_2y = c_2\\), with the constants on the right.\n" +
        "- \\(D = \\begin{vmatrix} a_1 & b_1 \\\\ a_2 & b_2 \\end{vmatrix}\\): the column of constants is left out.\n" +
        "- \\(D_x = \\begin{vmatrix} c_1 & b_1 \\\\ c_2 & b_2 \\end{vmatrix}\\): the column of coefficients of \\(x\\) is replaced by the constants.\n" +
        "- \\(D_y = \\begin{vmatrix} a_1 & c_1 \\\\ a_2 & c_2 \\end{vmatrix}\\): the column of coefficients of \\(y\\) is replaced by the constants.\n" +
        "- Then \\(x = \\dfrac{D_x}{D}\\) and \\(y = \\dfrac{D_y}{D}\\), where \\(D = a_1b_2 - a_2b_1 \\neq 0\\).",
      formula: {
        label: "Cramer's rule",
        latex: "x = \\frac{D_x}{D}, \\qquad y = \\frac{D_y}{D}, \\qquad D \\neq 0",
      },
      authoredExample: {
        prompt: "For \\(2x - 5y = 3\\) and \\(x + 4y = 8\\), find \\(D\\), \\(D_x\\) and \\(D_y\\), and then \\(x\\) and \\(y\\).",
        steps: [
          "\\(D = \\begin{vmatrix} 2 & -5 \\\\ 1 & 4 \\end{vmatrix} = 8 - (-5) = 13\\)",
          "\\(D_x = \\begin{vmatrix} 3 & -5 \\\\ 8 & 4 \\end{vmatrix} = 12 - (-40) = 52\\)",
          "\\(D_y = \\begin{vmatrix} 2 & 3 \\\\ 1 & 8 \\end{vmatrix} = 16 - 3 = 13\\)",
          "\\(x = \\dfrac{52}{13} = 4\\), \\(y = \\dfrac{13}{13} = 1\\).",
        ],
        answer: "\\(D = 13\\), \\(D_x = 52\\), \\(D_y = 13\\); \\((x, y) = (4, 1)\\)",
      },
      selfCheckExample: {
        prompt: "If \\(D_y = -36\\) and \\(D = 9\\), find \\(y\\).",
        steps: [
          "\\(y = \\dfrac{D_y}{D} = \\dfrac{-36}{9}\\).",
        ],
        answer: "\\(y = -4\\)",
      },
      practiceSet: [
        { prompt: "If \\(D_x = 24\\), \\(D_y = -16\\) and \\(D = -8\\), find \\(x\\) and \\(y\\).", answer: "\\(x = -3\\), \\(y = 2\\)" },
        { prompt: "Find \\(D\\) for \\(3x - y = 7\\); \\(x + 2y = 0\\).", answer: "\\(D = 6 - (-1) = 7\\)" },
        { prompt: "Write \\(x - 2y + 5 = 0\\) in the form \\(ax + by = c\\) and give \\(c\\).", answer: "\\(x - 2y = -5\\); \\(c = -5\\)" },
      ],
      pyqExampleId: "69e96afd-fe4a-48c4-9966-6465d1c36594",
      traps: [
        {
          title: "Not moving the constant first",
          body: "\\(x + 3y - 7 = 0\\) becomes \\(x + 3y = 7\\), so the constant used in \\(D_x\\) and \\(D_y\\) is \\(7\\), not \\(-7\\).",
        },
        {
          title: "Dividing the wrong way",
          body: "\\(x = \\dfrac{D_x}{D}\\), never \\(\\dfrac{D}{D_x}\\). An MCQ option like one-seventh is the ratio turned upside down.",
        },
        {
          title: "Using Dy for x",
          body: "\\(D_x\\) gives \\(x\\) and \\(D_y\\) gives \\(y\\). When all three values are given, pick the one the question names and leave the other alone.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssale-cramer-solve",
      name: "Solving a pair by Cramer's rule",
      intuition:
        "Three determinants and two divisions. Lay the answer out in the book's order so that every value earns its mark.",
      definition:
        "- **Step 1:** write the equations in the form \\(ax + by = c\\) (move terms and clear fractions first).\n" +
        "- **Step 2:** find \\(D\\), \\(D_x\\) and \\(D_y\\), each on its own line with its working.\n" +
        "- **Step 3:** \\(x = \\dfrac{D_x}{D}\\) and \\(y = \\dfrac{D_y}{D}\\); write the solution as \\((x, y)\\).\n" +
        "- **Step 4:** check the answer in both equations.\n" +
        "- If the variables have other names, such as \\(m\\) and \\(n\\), write \\(D_m\\) and \\(D_n\\).\n" +
        "- The method needs \\(D \\neq 0\\). When \\(D = 0\\) the equations do not have one unique solution.",
      formula: {
        label: "Cramer's rule in full",
        latex: "D = a_1b_2 - a_2b_1, \\quad D_x = c_1b_2 - c_2b_1, \\quad D_y = a_1c_2 - a_2c_1",
      },
      authoredExample: {
        prompt: "Solve by Cramer's rule: \\(6x + y = 9\\); \\(4x - 7y = -17\\).",
        steps: [
          "\\(D = \\begin{vmatrix} 6 & 1 \\\\ 4 & -7 \\end{vmatrix} = -42 - 4 = -46\\)",
          "\\(D_x = \\begin{vmatrix} 9 & 1 \\\\ -17 & -7 \\end{vmatrix} = -63 - (-17) = -46\\)",
          "\\(D_y = \\begin{vmatrix} 6 & 9 \\\\ 4 & -17 \\end{vmatrix} = -102 - 36 = -138\\)",
          "\\(x = \\dfrac{-46}{-46} = 1\\), \\(y = \\dfrac{-138}{-46} = 3\\).",
          "Check: \\(6 + 3 = 9\\) and \\(4 - 21 = -17\\).",
        ],
        answer: "\\((x, y) = (1, 3)\\)",
      },
      selfCheckExample: {
        prompt: "Solve by Cramer's rule: \\(2p + q = 8\\); \\(p - 3q = -3\\).",
        steps: [
          "\\(D = (2)(-3) - (1)(1) = -7\\)",
          "\\(D_p = (8)(-3) - (1)(-3) = -21\\)",
          "\\(D_q = (2)(-3) - (8)(1) = -14\\)",
          "\\(p = \\dfrac{-21}{-7} = 3\\), \\(q = \\dfrac{-14}{-7} = 2\\).",
        ],
        answer: "\\(p = 3\\), \\(q = 2\\)",
      },
      practiceSet: [
        { prompt: "Solve by Cramer's rule: \\(x + y = 7\\); \\(2x - y = 2\\).", answer: "\\(D = -3\\), \\(D_x = -9\\), \\(D_y = -12\\); \\((x, y) = (3, 4)\\)" },
        { prompt: "Solve by Cramer's rule: \\(5x + 2y = 1\\); \\(3x + 4y = 9\\).", answer: "\\(D = 14\\), \\(D_x = -14\\), \\(D_y = 42\\); \\((x, y) = (-1, 3)\\)" },
        { prompt: "Solve by Cramer's rule: \\(2x = 3y + 1\\); \\(x + y = 3\\).", answer: "Write \\(2x - 3y = 1\\): \\(D = 5\\), \\(D_x = 10\\), \\(D_y = 5\\); \\((x, y) = (2, 1)\\)" },
      ],
      pyqExampleId: "870637e0-4b13-4001-a32b-0d64cb01e0da",
      traps: [
        {
          title: "The constants in the wrong column",
          body: "\\(D_y\\) keeps the column of \\(x\\)-coefficients and puts the constants where the \\(y\\)-coefficients were. Swapping the columns changes the sign of the answer.",
        },
        {
          title: "Starting before the equations are in order",
          body: "\\(6x = 8 - 5y\\) must first become \\(6x + 5y = 8\\). Reading \\(-5\\) as the coefficient of \\(y\\) gives a wrong \\(D\\) and every value after it.",
        },
        {
          title: "Fractions kept inside the determinant",
          body: "With an equation like \\(x - \\dfrac{y}{2} = \\dfrac{1}{2}\\), multiplying by 2 first (\\(2x - y = 1\\)) keeps every determinant in whole numbers.",
        },
      ],
    },
  ],
};
