import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_PY_APOLLONIUS_NOTE: SubtopicNote = {
  subtopicName: "Apollonius Theorem",
  title: "Apollonius Theorem: the Sides and a Median of a Triangle",
  oneLineDefinition:
    "In triangle ABC, if M is the midpoint of side BC, then AB squared plus AC squared equals twice AM squared plus twice BM squared.",
  whyItMatters:
    "19 questions, nine of them from board papers. A three-mark problem that finds a median or a side came in 2019, 2020, 2023, 2024 and 2026, the other diagonal of a parallelogram in 2016, the rhombus proof as an activity in 2025, and in 2025 a construction of the median on the hypotenuse of a 3, 4, 5 triangle.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssg-py-median-length",
      name: "Finding a median or a side",
      intuition:
        "A median joins a vertex to the midpoint of the opposite side. The theorem ties the two sides at that vertex to the median and HALF the third side, so any one of them can be found from the others.",
      definition:
        "- **Apollonius theorem:** in \\(\\triangle ABC\\), if M is the midpoint of side BC, then \\(AB^2 + AC^2 = 2AM^2 + 2BM^2\\).\n" +
        "- **Proof outline:** draw seg \\(AD \\perp\\) seg BC. If AM is not perpendicular to BC, one of \\(\\angle AMB\\) and \\(\\angle AMC\\) is obtuse and the other acute; take \\(\\angle AMB\\) obtuse.\n" +
        "- \\(AB^2 = AM^2 + MB^2 + 2BM \\times MD\\) ... (I) side opposite an obtuse angle.\n" +
        "- \\(AC^2 = AM^2 + MC^2 - 2MC \\times MD = AM^2 + MB^2 - 2BM \\times MD\\) ... (II) side opposite an acute angle, \\(BM = MC\\).\n" +
        "- Adding (I) and (II): \\(AB^2 + AC^2 = 2AM^2 + 2BM^2\\).\n" +
        "- **To find a side:** the theorem gives \\(BM\\), half the side. Double it at the end: \\(BC = 2BM\\).\n" +
        "- **To find a median:** halve the side first, then put \\(BM = \\dfrac{BC}{2}\\) in the theorem.",
      formula: {
        label: "Apollonius theorem (M the midpoint of BC)",
        latex: "AB^2 + AC^2 = 2AM^2 + 2BM^2",
      },
      authoredExample: {
        prompt: "In \\(\\triangle ABC\\), M is the midpoint of BC. If \\(AB = 7\\), \\(AC = 9\\) and \\(BC = 8\\), find AM.",
        steps: [
          "\\(BM = \\dfrac{1}{2} \\times BC = 4\\)",
          "\\(AB^2 + AC^2 = 2AM^2 + 2BM^2\\) .......... Apollonius theorem",
          "\\(49 + 81 = 2AM^2 + 2 \\times 16\\)",
          "\\(130 = 2AM^2 + 32\\), so \\(2AM^2 = 98\\) and \\(AM^2 = 49\\)",
          "\\(AM = 7\\) .......... length is positive",
        ],
        answer: "AM = 7",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle PQR\\), seg PM is a median, \\(PM = 11\\) and \\(PQ^2 + PR^2 = 340\\). Find QR.",
        steps: [
          "\\(340 = 2 \\times 121 + 2QM^2 = 242 + 2QM^2\\)",
          "\\(2QM^2 = 98\\), \\(QM^2 = 49\\), \\(QM = 7\\)",
          "\\(QR = 2 \\times QM = 14\\)",
        ],
        answer: "QR = 14",
      },
      practiceSet: [
        { prompt: "In \\(\\triangle ABC\\), \\(AB = 5\\), \\(AC = 7\\) and \\(BC = 6\\). Find the median from A.", answer: "\\(25 + 49 = 2AM^2 + 18\\), \\(AM^2 = 28\\), \\(AM = 2\\sqrt{7}\\)" },
        { prompt: "In \\(\\triangle ABC\\), M is the midpoint of BC, \\(AB^2 + AC^2 = 164\\) and \\(AM = 8\\). Find BC.", answer: "\\(164 = 128 + 2BM^2\\), \\(BM = 3\\sqrt{2}\\), \\(BC = 6\\sqrt{2}\\)" },
      ],
      pyqExampleId: "5e547248-ac0f-4b18-a5bb-c13da89a346b",
      traps: [
        {
          title: "Forgetting to double",
          body: "The theorem gives half the side. With median \\(PM = 11\\) and \\(PQ^2 + PR^2 = 340\\) it gives \\(QM = 7\\), which is not the answer: \\(QR = 2 \\times 7 = 14\\). Write the doubling as the last line.",
        },
        {
          title: "Putting the whole side in the formula",
          body: "The last term is \\(2BM^2\\), half the side squared and doubled, not \\(2BC^2\\). With \\(BC = 8\\), use \\(2 \\times 4^2 = 32\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssg-py-quadrilaterals",
      name: "Parallelograms and rhombuses",
      intuition:
        "The diagonals of a parallelogram bisect each other, so half of one diagonal is a median of a triangle made by two sides and the other diagonal.",
      definition:
        "- In \\(\\square ABCD\\) the diagonals meet at M; M is the midpoint of both, so BM is a median of \\(\\triangle ABC\\).\n" +
        "- Apollonius theorem: \\(AB^2 + BC^2 = 2BM^2 + 2AM^2 = \\dfrac{BD^2}{2} + \\dfrac{AC^2}{2}\\), so \\(2(AB^2 + BC^2) = AC^2 + BD^2\\).\n" +
        "- **Parallelogram:** the sum of the squares of the diagonals is equal to the sum of the squares of the four sides (Problem set 2 Q.9).\n" +
        "- **Rhombus** (the book's solved example): in \\(\\square PQRS\\) with diagonals meeting at T, \\(PQ^2 + PS^2 = 2PT^2 + 2QT^2\\) ... (I), \\(QR^2 + SR^2 = 2RT^2 + 2QT^2\\) ... (II). Adding and using \\(RT = PT\\): the sum \\(= 4PT^2 + 4QT^2 = PR^2 + QS^2\\).\n" +
        "- Start the proof with the reason: diagonals of a parallelogram (or rhombus) bisect each other.",
      formula: {
        label: "Diagonals and sides of a parallelogram",
        latex: "AC^2 + BD^2 = 2(AB^2 + BC^2)",
      },
      authoredExample: {
        prompt: "The adjacent sides of a parallelogram are 5 cm and 7 cm, and one diagonal is 8 cm. Find the other diagonal.",
        steps: [
          "The diagonals bisect each other, so by Apollonius theorem \\(AC^2 + BD^2 = 2(AB^2 + BC^2)\\).",
          "\\(8^2 + BD^2 = 2(25 + 49)\\)",
          "\\(64 + BD^2 = 148\\), so \\(BD^2 = 84\\)",
          "\\(BD = \\sqrt{84} = 2\\sqrt{21}\\)",
        ],
        answer: "2√21 cm",
      },
      selfCheckExample: {
        prompt: "The diagonals of a rhombus are 6 cm and 8 cm. Find its side.",
        steps: [
          "Sum of the squares of the diagonals = sum of the squares of the four equal sides.",
          "\\(36 + 64 = 4s^2\\), so \\(s^2 = 25\\) and \\(s = 5\\).",
        ],
        answer: "5 cm",
      },
      practiceSet: [
        { prompt: "The sum of the squares of two adjacent sides of a parallelogram is 100 sq cm and one diagonal is 12 cm. Find the other diagonal.", answer: "\\(200 = 144 + BD^2\\), so \\(BD = \\sqrt{56} = 2\\sqrt{14}\\) cm" },
        { prompt: "A rhombus has side 13 cm and one diagonal 24 cm. Find the other diagonal.", answer: "\\(4 \\times 169 = 576 + d^2\\), so \\(d = 10\\) cm" },
      ],
      pyqExampleId: "0c4b4d7a-ae43-4be7-9a28-bb8e0057d211",
      traps: [
        {
          title: "Using the whole diagonal as the median",
          body: "The median of \\(\\triangle ABC\\) is BM, half of diagonal BD. Put \\(BM = \\dfrac{BD}{2}\\) in the theorem, or use the doubled form \\(AC^2 + BD^2 = 2(AB^2 + BC^2)\\).",
        },
        {
          title: "Skipping the reason in the rhombus activity",
          body: "T is the midpoint of both diagonals because the diagonals of a rhombus bisect each other. That reason is one of the boxes to fill.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssg-py-hypotenuse-median",
      name: "The median on the hypotenuse",
      intuition:
        "Draw a right angled triangle and join the right angle to the midpoint of the hypotenuse. That median measures exactly half the hypotenuse, so the midpoint is the same distance from all three vertices.",
      definition:
        "- The board's 2025 construction: draw the right angled triangle with sides 3 cm, 4 cm and 5 cm, draw the median to the hypotenuse, measure it (2.5 cm) and write what you observe.\n" +
        "- **Observation:** in a right angled triangle, the median to the hypotenuse is half the hypotenuse.\n" +
        "- **Why, from this chapter:** in \\(\\triangle ABC\\) with \\(\\angle B = 90^\\circ\\) and D the midpoint of AC, Apollonius theorem gives \\(AB^2 + BC^2 = 2BD^2 + 2AD^2\\), and Pythagoras theorem gives \\(AB^2 + BC^2 = AC^2 = 4AD^2\\). So \\(2BD^2 = 2AD^2\\) and \\(BD = AD = DC\\).\n" +
        "- The book does not state this result; it is what the construction shows.\n" +
        "- **Construction steps:** draw BC = 4 cm, a perpendicular at B with AB = 3 cm, join AC; find the midpoint D of AC with its perpendicular bisector, then join BD.",
      formula: {
        label: "Median on the hypotenuse",
        latex: "BD = \\frac{1}{2}AC = AD = DC",
      },
      authoredExample: {
        prompt: "In \\(\\triangle PQR\\), \\(\\angle Q = 90^\\circ\\), \\(PQ = 6\\) and \\(QR = 8\\). M is the midpoint of PR. Find QM using Apollonius theorem.",
        steps: [
          "\\(PR^2 = 36 + 64 = 100\\), so \\(PR = 10\\) and \\(PM = 5\\) .......... Pythagoras theorem",
          "\\(PQ^2 + QR^2 = 2QM^2 + 2PM^2\\) .......... Apollonius theorem",
          "\\(100 = 2QM^2 + 50\\), so \\(QM^2 = 25\\) and \\(QM = 5\\)",
          "\\(QM = 5 = \\dfrac{1}{2} \\times PR\\)",
        ],
        answer: "QM = 5, half of the hypotenuse",
      },
      selfCheckExample: {
        prompt: "The hypotenuse of a right angled triangle is 13 cm. Find the median drawn to it.",
        steps: [
          "The median on the hypotenuse is half the hypotenuse.",
          "\\(\\dfrac{13}{2} = 6.5\\)",
        ],
        answer: "6.5 cm",
      },
      practiceSet: [
        { prompt: "The median to the hypotenuse of a right angled triangle is 8.5 cm. Find the hypotenuse.", answer: "\\(2 \\times 8.5 = 17\\) cm" },
      ],
      pyqExampleId: "f7caf2b6-502e-40d0-a02e-d334ad0443e7",
      traps: [
        {
          title: "Measuring without writing the observation",
          body: "The observation item wants a sentence: 'the median to the hypotenuse is half of the hypotenuse', with the two measured lengths. A bare number earns little.",
        },
      ],
    },
  ],
};
