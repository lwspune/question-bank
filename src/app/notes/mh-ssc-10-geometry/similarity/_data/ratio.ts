import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_SI_RATIO_NOTE: SubtopicNote = {
  subtopicName: "Ratio of Areas of Two Triangles",
  title: "Ratio of Areas of Two Triangles",
  oneLineDefinition:
    "The ratio of the areas of two triangles is the ratio of the products of their bases and corresponding heights; with equal heights it is the ratio of the bases, and with equal bases it is the ratio of the heights.",
  whyItMatters:
    "23 questions, ten of them from board papers. The board asked for the ratio of areas of two triangles on a common base in 2017, 2018 and 2026, and of two triangles with a common height in 2025. A 2018 item found a base, an area and the area of a quadrilateral from two heights, and 2026 set a four-mark proof that the area of triangle APQ over the area of triangle ABC equals (AP × AQ) over (AB × AC).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssgsi-base-height",
      name: "Area ratio from bases and heights",
      intuition:
        "Area of a triangle is half of base times height. When you divide one area by another, the halves cancel, so only base times height is left on top and below.",
      definition:
        "- **Area of a triangle** \\(= \\dfrac{1}{2} \\times \\text{base} \\times \\text{height}\\).\n" +
        "- **Ratio of areas:** \\(\\dfrac{A(\\triangle ABC)}{A(\\triangle PQR)} = \\dfrac{BC \\times AD}{QR \\times PS}\\), where \\(AD\\) and \\(PS\\) are the heights on the bases \\(BC\\) and \\(QR\\).\n" +
        "- The **height** must be the perpendicular drawn to the base you chose.\n" +
        "- One triangle has three base and height pairs, and all give the **same area**: \\(\\dfrac{1}{2} \\times RQ \\times PS = \\dfrac{1}{2} \\times PR \\times QT\\). Use this to find a missing height.\n" +
        "- A quadrilateral cut by a diagonal into two triangles has area equal to the **sum** of the two triangles' areas.",
      formula: {
        label: "Ratio of areas of two triangles",
        latex: "\\frac{A(\\triangle_1)}{A(\\triangle_2)} = \\frac{b_1 \\times h_1}{b_2 \\times h_2}",
        symbols: [
          { symbol: "\\(b_1, b_2\\)", meaning: "the bases of the two triangles" },
          { symbol: "\\(h_1, h_2\\)", meaning: "the heights drawn to those bases" },
        ],
      },
      authoredExample: {
        prompt: "Base of a triangle is 8 cm and its height is 6 cm. Base of another triangle is 9 cm and its height is 4 cm. Find the ratio of their areas.",
        steps: [
          "\\(\\dfrac{A(\\text{first})}{A(\\text{second})} = \\dfrac{8 \\times 6}{9 \\times 4}\\)",
          "\\(= \\dfrac{48}{36} = \\dfrac{4}{3}\\)",
        ],
        answer: "The ratio of the areas is 4 : 3",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle PQR\\), seg \\(PS \\perp\\) side \\(QR\\) and seg \\(QT \\perp\\) side \\(PR\\). If \\(QR = 10\\), \\(PS = 9\\) and \\(PR = 15\\), find \\(QT\\).",
        steps: [
          "Both pairs give the area of the same triangle: \\(\\dfrac{1}{2} \\times QR \\times PS = \\dfrac{1}{2} \\times PR \\times QT\\).",
          "\\(10 \\times 9 = 15 \\times QT\\)",
          "\\(QT = \\dfrac{90}{15} = 6\\)",
        ],
        answer: "QT = 6",
      },
      practiceSet: [
        { prompt: "The area of a triangle is 42 sq.cm and its base is 14 cm. Find its height.", answer: "\\(h = \\dfrac{2 \\times 42}{14} = 6\\) cm" },
        { prompt: "Two triangles have bases 7 and 5 and heights 10 and 14. Find the ratio of their areas.", answer: "\\(\\dfrac{7 \\times 10}{5 \\times 14} = \\dfrac{70}{70}\\), so 1 : 1" },
        { prompt: "The areas of two triangles are in the ratio 5 : 6 and their bases are 10 cm and 8 cm. Find the ratio of their heights.", answer: "\\(\\dfrac{5}{6} = \\dfrac{10 \\times h_1}{8 \\times h_2}\\), so \\(\\dfrac{h_1}{h_2} = \\dfrac{40}{60} = \\dfrac{2}{3}\\)" },
        { prompt: "In \\(\\square ABCD\\), seg \\(AM \\perp\\) diagonal \\(BD\\). If \\(A(\\triangle ABD) = 45\\) and \\(BD = 15\\), find \\(AM\\).", answer: "\\(AM = \\dfrac{2 \\times 45}{15} = 6\\)" },
      ],
      pyqExampleId: "231611df-d8f0-497d-853c-1c2d67d0f929",
      traps: [
        {
          title: "Dropping the half when finding a length",
          body: "To get a base from an area, write \\(\\text{Area} = \\dfrac{1}{2} \\times b \\times h\\) first. Dividing the area by the height alone gives a base twice too short.",
        },
        {
          title: "Subtracting the two triangles of a quadrilateral",
          body: "When a diagonal splits a quadrilateral into two triangles on opposite sides of it, the quadrilateral's area is the sum of the two areas (board 2018).",
        },
        {
          title: "A slanting side taken as the height",
          body: "The height is the perpendicular to the chosen base. A side of the triangle is a height only when it is perpendicular to that base.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgsi-equal-heights",
      name: "Equal heights: areas in the ratio of the bases",
      intuition:
        "Triangles with a common vertex and bases on one line all stand under the same peak, so they have the same height. Only their bases decide which is bigger.",
      definition:
        "- **Property:** the ratio of the areas of two triangles with **equal heights** is equal to the ratio of their corresponding **bases**.\n" +
        "- Heights are equal when the triangles have a **common vertex** and their **bases lie on one line** (they are collinear).\n" +
        "- If only part of a side is given, find the other part first: B, D, C in that order gives \\(BD = BC - DC\\).\n" +
        "- A **median** splits a triangle into two triangles of equal area: the bases are equal and the height is common.\n" +
        "- **Proof that** \\(\\dfrac{A(\\triangle APQ)}{A(\\triangle ABC)} = \\dfrac{AP \\times AQ}{AB \\times AC}\\) (P on AB, Q on AC): draw seg \\(PC\\).\n" +
        "- \\(\\triangle APQ\\) and \\(\\triangle APC\\) have the common vertex P and bases on line AC, so \\(\\dfrac{A(\\triangle APQ)}{A(\\triangle APC)} = \\dfrac{AQ}{AC}\\) ... (I).\n" +
        "- \\(\\triangle APC\\) and \\(\\triangle ABC\\) have the common vertex C and bases on line AB, so \\(\\dfrac{A(\\triangle APC)}{A(\\triangle ABC)} = \\dfrac{AP}{AB}\\) ... (II).\n" +
        "- Multiply (I) and (II): \\(A(\\triangle APC)\\) cancels and the result follows.",
      formula: {
        label: "Equal heights",
        latex: "\\frac{A(\\triangle_1)}{A(\\triangle_2)} = \\frac{b_1}{b_2}",
      },
      authoredExample: {
        prompt: "In \\(\\triangle PQR\\), point S lies on side QR with \\(QS = 6\\) and \\(SR = 10\\). Find \\(A(\\triangle PQS) : A(\\triangle PSR)\\) and \\(A(\\triangle PQS) : A(\\triangle PQR)\\).",
        steps: [
          "P is the common vertex and QS, SR, QR lie on one line, so the three triangles have equal heights.",
          "\\(\\dfrac{A(\\triangle PQS)}{A(\\triangle PSR)} = \\dfrac{QS}{SR} = \\dfrac{6}{10} = \\dfrac{3}{5}\\)",
          "\\(QR = QS + SR = 16\\), so \\(\\dfrac{A(\\triangle PQS)}{A(\\triangle PQR)} = \\dfrac{QS}{QR} = \\dfrac{6}{16} = \\dfrac{3}{8}\\)",
        ],
        answer: "3 : 5 and 3 : 8",
      },
      selfCheckExample: {
        prompt: "The ratio of the areas of two triangles with equal heights is 4 : 5. The base of the smaller triangle is 12 cm. Find the corresponding base of the bigger triangle.",
        steps: [
          "Equal heights, so areas are in the ratio of the bases: \\(\\dfrac{4}{5} = \\dfrac{12}{x}\\).",
          "\\(4x = 60\\), so \\(x = 15\\).",
        ],
        answer: "15 cm",
      },
      practiceSet: [
        { prompt: "In \\(\\triangle ABC\\), D lies on side BC with \\(BD = 4\\) and \\(DC = 8\\). Find \\(A(\\triangle ABD) : A(\\triangle ADC)\\).", answer: "\\(\\dfrac{4}{8}\\), so 1 : 2" },
        { prompt: "In \\(\\triangle LMN\\), K lies on side MN with \\(MK = 9\\) and \\(MN = 24\\). Find \\(A(\\triangle LMK) : A(\\triangle LMN)\\).", answer: "\\(\\dfrac{9}{24}\\), so 3 : 8" },
        { prompt: "Two triangles have equal heights and bases 18 cm and 12 cm. The area of the first is 54 sq.cm. Find the area of the second.", answer: "\\(54 \\times \\dfrac{12}{18} = 36\\) sq.cm" },
        { prompt: "In \\(\\triangle ABC\\), seg AD is a median. Find \\(A(\\triangle ABD) : A(\\triangle ADC)\\).", answer: "\\(BD = DC\\) and the height is common, so 1 : 1" },
      ],
      pyqExampleId: "32832a3c-866b-48d2-bf78-2c3eeeb3569f",
      traps: [
        {
          title: "Using the given part instead of the needed part",
          body: "If BC and DC are given and the question asks about triangle ABD, find \\(BD = BC - DC\\) first; the ratio needs BD, not DC.",
        },
        {
          title: "Calling heights equal without a reason",
          body: "Write the reason: a common vertex and bases on one line. Without it the step loses its mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgsi-equal-bases",
      name: "Equal bases: areas in the ratio of the heights",
      intuition:
        "Triangles standing on the same base differ only in how tall they are, so their areas compare like their heights.",
      definition:
        "- **Property:** the ratio of the areas of two triangles with **equal bases** is equal to the ratio of their corresponding **heights**.\n" +
        "- Look for a **common base**, with a perpendicular from each opposite vertex to that base (or the line containing it).\n" +
        "- If the opposite vertices lie on a line **parallel** to the base, the distance between the parallel lines is the height of both, so the areas are **equal**.\n" +
        "- In a parallelogram ABCD: \\(A(\\triangle ABC) = A(\\triangle BDC)\\) (common base BC, \\(AD \\parallel BC\\)) and \\(A(\\triangle ABC) = A(\\triangle ABD)\\) (common base AB, \\(AB \\parallel DC\\)).\n" +
        "- When neither the bases nor the heights are equal, go back to base times height.",
      formula: {
        label: "Equal bases",
        latex: "\\frac{A(\\triangle_1)}{A(\\triangle_2)} = \\frac{h_1}{h_2}",
      },
      authoredExample: {
        prompt: "\\(\\triangle ABC\\) and \\(\\triangle DBC\\) have the common base BC. Seg \\(AE \\perp\\) BC and seg \\(DF \\perp\\) line BC, with \\(AE = 9\\) and \\(DF = 6\\). Find \\(\\dfrac{A(\\triangle ABC)}{A(\\triangle DBC)}\\).",
        steps: [
          "The bases are equal (BC is common) and AE, DF are the heights.",
          "\\(\\dfrac{A(\\triangle ABC)}{A(\\triangle DBC)} = \\dfrac{AE}{DF} = \\dfrac{9}{6} = \\dfrac{3}{2}\\)",
        ],
        answer: "3/2",
      },
      selfCheckExample: {
        prompt: "Two triangles stand on the same base. The ratio of their areas is 3 : 4 and the height of the smaller triangle is 6 cm. Find the height of the bigger triangle.",
        steps: [
          "Equal bases, so areas are in the ratio of the heights: \\(\\dfrac{3}{4} = \\dfrac{6}{h}\\).",
          "\\(3h = 24\\), so \\(h = 8\\).",
        ],
        answer: "8 cm",
      },
      practiceSet: [
        { prompt: "In trapezium PQRS, side \\(PQ \\parallel\\) side SR. Find \\(A(\\triangle PQS) : A(\\triangle PQR)\\).", answer: "Common base PQ and S, R lie on a line parallel to it: 1 : 1" },
        { prompt: "Seg \\(PQ \\perp\\) seg QR and seg \\(SR \\perp\\) seg QR, with \\(PQ = 9\\) and \\(SR = 12\\). Find \\(A(\\triangle PQR) : A(\\triangle SRQ)\\).", answer: "Common base QR: \\(\\dfrac{9}{12}\\), so 3 : 4" },
        { prompt: "Two triangles on a common base have heights 8 cm and 14 cm. Find the ratio of their areas.", answer: "\\(\\dfrac{8}{14}\\), so 4 : 7" },
      ],
      pyqExampleId: "9a85a576-4916-4b44-9f8e-e22ed81fbc6f",
      traps: [
        {
          title: "Larger area paired with the smaller height",
          body: "Write the ratio in the same order on both sides: the larger triangle's area goes with the larger triangle's height.",
        },
        {
          title: "Missing the equal-area case",
          body: "Vertices on a line parallel to the common base give equal heights, so the answer is 1 : 1 even though no length is printed.",
        },
      ],
    },
  ],
};
