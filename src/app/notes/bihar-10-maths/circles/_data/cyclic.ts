import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_CI_CYCLIC_NOTE: SubtopicNote = {
  subtopicName: "Cyclic Quadrilaterals",
  title: "Cyclic Quadrilaterals: Opposite Angles Add to 180°",
  oneLineDefinition:
    "A cyclic quadrilateral has all four corners on one circle, and each pair of its opposite angles adds up to 180°, which is two right angles.",
  whyItMatters:
    "1 question, a 2026 MCQ that asked the sum of a pair of opposite angles of a cyclic quadrilateral, measured in right angles. It is a Class 9 theorem, not part of the present Class 10 book, and the only trick was the unit of the answer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmci-cyclic-opposite",
      name: "Opposite angles are supplementary",
      intuition:
        "Two opposite corners of a cyclic quadrilateral look at the two arcs that make up the whole circle. The two arcs together make 360° at the centre, and each corner sees half of its arc, so the two corners share half of 360°, which is 180°.",
      definition:
        "- A quadrilateral is **cyclic** when all four of its vertices lie on one circle.\n" +
        "- **Theorem:** the sum of either pair of opposite angles of a cyclic quadrilateral is \\(180^\\circ\\).\n" +
        "- So \\(\\angle A + \\angle C = 180^\\circ\\) and \\(\\angle B + \\angle D = 180^\\circ\\).\n" +
        "- \\(180^\\circ\\) is **two right angles**. If a question asks the answer in right angles, the answer is 2.\n" +
        "- **Converse:** if a pair of opposite angles of a quadrilateral adds to \\(180^\\circ\\), the quadrilateral is cyclic.\n" +
        "- If one side is produced, the exterior angle formed equals the interior opposite angle.",
      formula: {
        label: "Opposite angles of a cyclic quadrilateral ABCD",
        latex: "\\angle A + \\angle C = \\angle B + \\angle D = 180^\\circ",
      },
      authoredExample: {
        prompt: "ABCD is a cyclic quadrilateral with \\(\\angle A = (2x + 10)^\\circ\\) and \\(\\angle C = (3x + 20)^\\circ\\). Find both angles.",
        steps: [
          "Opposite angles of a cyclic quadrilateral add up to \\(180^\\circ\\).",
          "\\((2x + 10) + (3x + 20) = 180\\), so \\(5x + 30 = 180\\) and \\(x = 30\\).",
          "\\(\\angle A = 2 \\times 30 + 10 = 70^\\circ\\) and \\(\\angle C = 3 \\times 30 + 20 = 110^\\circ\\).",
        ],
        answer: "\\(\\angle A = 70^\\circ\\) and \\(\\angle C = 110^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "In a cyclic quadrilateral PQRS, \\(\\angle Q = 97^\\circ\\). Find \\(\\angle S\\).",
        steps: [
          "Q and S are opposite angles, so \\(\\angle S = 180^\\circ - 97^\\circ\\).",
        ],
        answer: "\\(\\angle S = 83^\\circ\\)",
      },
      practiceSet: [
        {
          prompt: "ABCD is a cyclic quadrilateral. Side AB is produced to E and \\(\\angle CBE = 74^\\circ\\). Find \\(\\angle ADC\\).",
          answer: "\\(\\angle ABC = 180^\\circ - 74^\\circ = 106^\\circ\\), so \\(\\angle ADC = 180^\\circ - 106^\\circ = 74^\\circ\\). The exterior angle equals the interior opposite angle.",
        },
        {
          prompt: "Can every rectangle be drawn with all four corners on one circle? Give the reason.",
          answer: "Yes. Each angle is \\(90^\\circ\\), so each pair of opposite angles adds to \\(180^\\circ\\), and the converse says the rectangle is cyclic.",
        },
      ],
      pyqExampleId: "cbb77756-dd95-47ea-b5d0-9b677878a239",
      traps: [
        {
          title: "Answering in degrees when right angles are asked",
          body: "If the question says \"in right angles\", 180° must be turned into right angles: \\(180 \\div 90 = 2\\). Writing 180 or a fraction like one half loses the mark.",
        },
        {
          title: "Adding two angles that sit side by side",
          body: "Only OPPOSITE angles (A and C, or B and D) add to 180°. Two angles next to each other, like A and B, need not.",
        },
        {
          title: "Calling every quadrilateral cyclic",
          body: "A parallelogram that is not a rectangle has opposite angles equal but not adding to 180°, so its corners do not lie on one circle.",
        },
      ],
    },
  ],
};
