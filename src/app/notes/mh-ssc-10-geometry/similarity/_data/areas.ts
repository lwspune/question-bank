import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_SI_AREAS_NOTE: SubtopicNote = {
  subtopicName: "Theorem of Areas of Similar Triangles",
  title: "The Theorem of Areas of Similar Triangles",
  oneLineDefinition:
    "When two triangles are similar, the ratio of their areas is equal to the ratio of the squares of their corresponding sides.",
  whyItMatters:
    "24 questions, twelve of them from board papers, set in every board year from 2022 to 2026 and in 2016, 2019 and 2020. One-mark items turn a side ratio into an area ratio or back again; a 2019 MCQ asked for a side of an equilateral triangle from an area ratio. Four-mark items in 2020, 2023, 2025 and 2026 drew a line parallel to a side and asked about the small triangle and the quadrilateral left over, twice with the two parts of equal area.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssgsi-area-sides",
      name: "From the side ratio to the area ratio",
      intuition:
        "Area grows in two directions at once. Double every side of a triangle and both its base and its height double, so the area becomes four times as big.",
      definition:
        "- **Theorem:** when two triangles are similar, the ratio of their areas is equal to the ratio of the squares of their corresponding sides.\n" +
        "- \\(\\triangle ABC \\sim \\triangle PQR \\Rightarrow \\dfrac{A(\\triangle ABC)}{A(\\triangle PQR)} = \\dfrac{AB^2}{PQ^2} = \\dfrac{BC^2}{QR^2} = \\dfrac{AC^2}{PR^2}\\).\n" +
        "- **Proof outline** (draw \\(AD \\perp BC\\) and \\(PS \\perp QR\\)): \\(\\dfrac{A(\\triangle ABC)}{A(\\triangle PQR)} = \\dfrac{BC \\times AD}{QR \\times PS}\\) ... (I).\n" +
        "- In \\(\\triangle ABD\\) and \\(\\triangle PQS\\), \\(\\angle B \\cong \\angle Q\\) and \\(\\angle ADB = \\angle PSQ = 90^\\circ\\), so \\(\\triangle ABD \\sim \\triangle PQS\\) (AA) and \\(\\dfrac{AD}{PS} = \\dfrac{AB}{PQ}\\) ... (II).\n" +
        "- \\(\\triangle ABC \\sim \\triangle PQR\\) gives \\(\\dfrac{AB}{PQ} = \\dfrac{BC}{QR}\\) ... (III). From (I), (II) and (III) the ratio is \\(\\dfrac{BC^2}{QR^2}\\).\n" +
        "- The proof also shows that **corresponding heights** are in the ratio of corresponding sides, so the area ratio is the square of the height ratio too.\n" +
        "- The diagonals of a trapezium make two similar triangles (AA), so their areas are in the ratio of the squares of the parallel sides.",
      formula: {
        label: "Areas of similar triangles",
        latex: "\\frac{A(\\triangle ABC)}{A(\\triangle PQR)} = \\frac{AB^2}{PQ^2} = \\frac{BC^2}{QR^2} = \\frac{AC^2}{PR^2}",
      },
      authoredExample: {
        prompt: "\\(\\triangle ABC \\sim \\triangle DEF\\), \\(AB : DE = 3 : 7\\) and \\(A(\\triangle DEF) = 98\\) sq.cm. Find \\(A(\\triangle ABC)\\).",
        steps: [
          "\\(\\dfrac{A(\\triangle ABC)}{A(\\triangle DEF)} = \\dfrac{AB^2}{DE^2} = \\dfrac{3^2}{7^2} = \\dfrac{9}{49}\\) .......... theorem of areas of similar triangles",
          "\\(A(\\triangle ABC) = 98 \\times \\dfrac{9}{49} = 18\\)",
        ],
        answer: "18 sq.cm",
      },
      selfCheckExample: {
        prompt: "The ratio of corresponding sides of two similar triangles is 2 : 3. The area of the smaller triangle is 36 sq.cm. Find the area of the bigger triangle.",
        steps: [
          "\\(\\dfrac{36}{A} = \\dfrac{2^2}{3^2} = \\dfrac{4}{9}\\)",
          "\\(A = \\dfrac{36 \\times 9}{4} = 81\\)",
        ],
        answer: "81 sq.cm",
      },
      practiceSet: [
        { prompt: "\\(\\triangle PQR \\sim \\triangle LMN\\), \\(QR = 6\\) and \\(MN = 9\\). Find \\(A(\\triangle PQR) : A(\\triangle LMN)\\).", answer: "\\(\\dfrac{36}{81}\\), so 4 : 9" },
        { prompt: "Corresponding altitudes of two similar triangles are 3 cm and 7 cm. Find the ratio of their areas.", answer: "\\(\\dfrac{3^2}{7^2}\\), so 9 : 49" },
        { prompt: "In trapezium ABCD, side \\(AB \\parallel\\) side CD, the diagonals meet at P and \\(AB = 2CD\\). Find \\(A(\\triangle APB) : A(\\triangle CPD)\\).", answer: "\\(\\triangle APB \\sim \\triangle CPD\\), so \\(\\dfrac{AB^2}{CD^2} = 4\\): 4 : 1" },
      ],
      pyqExampleId: "b3461182-1b4b-4834-b95b-5cbace8f48ea",
      traps: [
        {
          title: "Forgetting to square",
          body: "Sides in the ratio 3 : 5 give areas in the ratio 9 : 25, not 3 : 5 (board 2026).",
        },
        {
          title: "Sides that do not correspond",
          body: "Square a pair of corresponding sides only, the ones opposite congruent angles. Read them from the order of the letters in the similarity statement.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgsi-area-sides-back",
      name: "From the area ratio back to the sides",
      intuition:
        "Run the theorem backwards: the side ratio is the square root of the area ratio.",
      definition:
        "- Write the area ratio as a fraction, set it equal to the ratio of the squares of corresponding sides, then **take square roots**.\n" +
        "- A statement like \\(m \\times A(\\triangle_1) = n \\times A(\\triangle_2)\\) gives \\(\\dfrac{A(\\triangle_1)}{A(\\triangle_2)} = \\dfrac{n}{m}\\): the numbers swap sides.\n" +
        "- **All equilateral triangles are similar** (each angle is \\(60^\\circ\\)), so the theorem applies to any two of them.\n" +
        "- Lengths are positive, so take the positive square root only.\n" +
        "- Simplify a root such as \\(\\sqrt{32} = 4\\sqrt{2}\\) before choosing an option.",
      formula: {
        label: "Side ratio from areas",
        latex: "\\frac{AB}{PQ} = \\sqrt{\\frac{A(\\triangle ABC)}{A(\\triangle PQR)}}",
      },
      authoredExample: {
        prompt: "\\(\\triangle ABC \\sim \\triangle PQR\\), \\(A(\\triangle ABC) = 36\\), \\(A(\\triangle PQR) = 49\\) and \\(BC = 12\\). Find QR.",
        steps: [
          "\\(\\dfrac{BC^2}{QR^2} = \\dfrac{36}{49}\\) .......... theorem of areas of similar triangles",
          "\\(\\dfrac{BC}{QR} = \\dfrac{6}{7}\\) .......... taking square roots",
          "\\(\\dfrac{12}{QR} = \\dfrac{6}{7}\\), so \\(QR = 14\\).",
        ],
        answer: "QR = 14",
      },
      selfCheckExample: {
        prompt: "\\(\\triangle LMN \\sim \\triangle XYZ\\) and \\(4 \\times A(\\triangle LMN) = 25 \\times A(\\triangle XYZ)\\). If \\(MN = 10\\), find YZ.",
        steps: [
          "\\(\\dfrac{A(\\triangle LMN)}{A(\\triangle XYZ)} = \\dfrac{25}{4}\\)",
          "\\(\\dfrac{MN}{YZ} = \\dfrac{5}{2}\\) .......... taking square roots",
          "\\(\\dfrac{10}{YZ} = \\dfrac{5}{2}\\), so \\(YZ = 4\\).",
        ],
        answer: "YZ = 4",
      },
      practiceSet: [
        { prompt: "Areas of two similar triangles are 50 sq.cm and 32 sq.cm. A side of the smaller triangle is 8 cm. Find the corresponding side of the bigger triangle.", answer: "\\(\\dfrac{50}{32} = \\dfrac{25}{16}\\), side ratio \\(\\dfrac{5}{4}\\): 10 cm" },
        { prompt: "The areas of two equilateral triangles are in the ratio 1 : 3. A side of the smaller is 5 cm. Find a side of the bigger.", answer: "\\(5\\sqrt{3}\\) cm" },
        { prompt: "\\(\\triangle ABC \\sim \\triangle DEF\\) and \\(\\dfrac{A(\\triangle ABC)}{A(\\triangle DEF)} = \\dfrac{49}{81}\\). Find \\(AC : DF\\).", answer: "7 : 9" },
      ],
      pyqExampleId: "4ec9a188-52d6-4358-8e5b-f0ecadfde9e2",
      traps: [
        {
          title: "Not swapping the numbers",
          body: "From \\(m \\times A_1 = n \\times A_2\\), the ratio \\(\\dfrac{A_1}{A_2}\\) is \\(\\dfrac{n}{m}\\). Writing \\(\\dfrac{m}{n}\\) turns the answer upside down.",
        },
        {
          title: "Losing the square while cross-multiplying",
          body: "For equilateral triangles with areas 1 : 2 and AB = 4, \\(\\dfrac{1}{2} = \\dfrac{4^2}{DE^2}\\) gives \\(DE^2 = 32\\) and \\(DE = 4\\sqrt{2}\\). Writing \\(DE^2 = 4 \\times 2\\) gives the wrong option \\(2\\sqrt{2}\\) (board 2019 MCQ).",
        },
        {
          title: "Using the area ratio as the side ratio",
          body: "Areas 225 and 81 give sides in the ratio 15 : 9, that is 5 : 3. Using 225 : 81 directly makes the side far too long.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgsi-area-parallel",
      name: "A line parallel to a side: the small triangle and the quadrilateral",
      intuition:
        "A line parallel to the base cuts off a small copy of the whole triangle at the top. Compare the copy with the whole, then subtract to get the strip below.",
      definition:
        "- If seg \\(DE \\parallel\\) side BC of \\(\\triangle ABC\\) (D on AB, E on AC), then \\(\\triangle ADE \\sim \\triangle ABC\\) by the AA test (corresponding angles).\n" +
        "- \\(\\dfrac{A(\\triangle ADE)}{A(\\triangle ABC)} = \\dfrac{AD^2}{AB^2} = \\dfrac{DE^2}{BC^2}\\): compare the small triangle with the **whole** triangle.\n" +
        "- \\(A(\\square DBCE) = A(\\triangle ABC) - A(\\triangle ADE)\\).\n" +
        "- If the areas are written as \\(9k\\) and \\(25k\\), the quadrilateral is \\(25k - 9k = 16k\\).\n" +
        "- **Two equal areas:** \\(\\dfrac{A(\\triangle ADE)}{A(\\triangle ABC)} = \\dfrac{1}{2}\\), so \\(\\dfrac{AD}{AB} = \\dfrac{1}{\\sqrt{2}}\\) and \\(\\dfrac{BD}{AB} = 1 - \\dfrac{1}{\\sqrt{2}} = \\dfrac{\\sqrt{2} - 1}{\\sqrt{2}}\\).",
      formula: {
        label: "Small triangle and the strip",
        latex: "\\frac{A(\\triangle ADE)}{A(\\triangle ABC)} = \\frac{AD^2}{AB^2}, \\qquad A(\\square DBCE) = A(\\triangle ABC) - A(\\triangle ADE)",
      },
      authoredExample: {
        prompt: "In \\(\\triangle ABC\\), seg \\(PQ \\parallel\\) side BC with P on AB and Q on AC. \\(AP : PB = 1 : 2\\) and \\(A(\\triangle APQ) = 7\\) sq.cm. Find \\(A(\\triangle ABC)\\) and \\(A(\\square PBCQ)\\).",
        steps: [
          "\\(PQ \\parallel BC\\), so \\(\\triangle APQ \\sim \\triangle ABC\\) .......... AA test",
          "\\(AP : PB = 1 : 2\\) gives \\(\\dfrac{AP}{AB} = \\dfrac{1}{3}\\).",
          "\\(\\dfrac{A(\\triangle APQ)}{A(\\triangle ABC)} = \\dfrac{1^2}{3^2} = \\dfrac{1}{9}\\), so \\(A(\\triangle ABC) = 63\\).",
          "\\(A(\\square PBCQ) = 63 - 7 = 56\\)",
        ],
        answer: "63 sq.cm and 56 sq.cm",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle PQR\\), seg \\(XY \\parallel\\) side QR with X on PQ and Y on PR. If \\(XY : QR = 2 : 5\\), find \\(A(\\triangle PXY) : A(\\square XQRY)\\).",
        steps: [
          "\\(\\dfrac{A(\\triangle PXY)}{A(\\triangle PQR)} = \\dfrac{4}{25}\\), so take the areas as \\(4k\\) and \\(25k\\).",
          "\\(A(\\square XQRY) = 25k - 4k = 21k\\).",
        ],
        answer: "4 : 21",
      },
      practiceSet: [
        { prompt: "In \\(\\triangle ABC\\), seg \\(DE \\parallel\\) side BC with \\(DE = 6\\), \\(BC = 9\\) and \\(A(\\triangle ABC) = 72\\). Find \\(A(\\triangle ADE)\\).", answer: "\\(72 \\times \\dfrac{36}{81} = 32\\)" },
        { prompt: "A line parallel to side BC of \\(\\triangle ABC\\) cuts off \\(\\triangle ADE\\) with \\(A(\\triangle ADE) = \\dfrac{1}{4} A(\\triangle ABC)\\). Find \\(AD : DB\\).", answer: "\\(\\dfrac{AD}{AB} = \\dfrac{1}{2}\\), so \\(AD : DB = 1 : 1\\)" },
      ],
      pyqExampleId: "3da3cedb-4737-423d-9ca8-008852102caa",
      traps: [
        {
          title: "Comparing the small triangle with the strip",
          body: "The theorem compares two similar triangles. The quadrilateral is not a triangle: find the whole triangle first, then subtract.",
        },
        {
          title: "Using AD : DB as the side ratio",
          body: "The corresponding sides are AD and AB. With \\(AD : DB = 1 : 2\\) the side ratio is 1 : 3 and the area ratio 1 : 9.",
        },
        {
          title: "Stopping at AP over AB",
          body: "For equal areas the question may ask for BP over AB. Subtract from 1: \\(1 - \\dfrac{1}{\\sqrt{2}} = \\dfrac{\\sqrt{2} - 1}{\\sqrt{2}}\\) (board 2020 and 2026).",
        },
      ],
    },
  ],
};
