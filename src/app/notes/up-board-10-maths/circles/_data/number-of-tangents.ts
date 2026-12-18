import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_CI_NUMBER_NOTE: SubtopicNote = {
  subtopicName: "Number of Tangents from an External Point",
  title: "Two Tangents from an External Point",
  oneLineDefinition:
    "From a point outside a circle exactly two tangents can be drawn, they are equal in length, and the line to the centre bisects the angle between them.",
  whyItMatters:
    "10 questions. One MCQ asks how many tangents an external point has and another finds the angle between two tangents. The written ones prove the two tangents are equal, prove the line to the centre makes equal angles with them, prove ∠PTQ = 2∠OPQ, find TP from a chord, and prove a parallelogram drawn round a circle is a rhombus.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmci-equal-tangents",
      name: "The two tangents are equal",
      intuition:
        "Join the centre to the outside point and to both points of contact. The two right triangles share the hypotenuse and have equal radii, so they are congruent, and everything about the two tangents matches.",
      definition:
        "- **Number of tangents:** none from a point inside, **one** from a point on the circle, **two** from a point outside.\n" +
        "- **Theorem:** the tangents PA and PB from an external point are equal.\n" +
        "- Proof: in triangles OAP and OBP, OA = OB (radii), OP is common, \\(\\angle OAP = \\angle OBP = 90^\\circ\\). So they are congruent (RHS) and PA = PB.\n" +
        "- The same congruence gives \\(\\angle OPA = \\angle OPB\\): OP bisects the angle between the tangents.\n" +
        "- In a figure drawn round a circle, give each corner one letter for its two equal tangents and add.",
      formula: {
        label: "Equal tangents",
        latex: "PA = PB, \\quad \\angle OPA = \\angle OPB",
      },
      authoredExample: {
        prompt: "A circle is drawn inside triangle ABC touching all three sides. AB = 12 cm, BC = 8 cm, CA = 10 cm. Find the tangent lengths from A, B and C.",
        steps: [
          "Call them x, y, z. Then x + y = 12, y + z = 8, z + x = 10.",
          "Adding: 2(x + y + z) = 30, so x + y + z = 15.",
          "x = 15 − 8 = 7, y = 15 − 10 = 5, z = 15 − 12 = 3.",
        ],
        answer: "7 cm from A, 5 cm from B, 3 cm from C",
      },
      practiceSet: [
        { prompt: "How many tangents can be drawn to a circle from a point on it?", answer: "One" },
        { prompt: "How many from a point inside it?", answer: "None" },
        { prompt: "A circle touches the sides of a triangle with AB = 10 cm, BC = 8 cm, CA = 6 cm. Find the tangent length from A.", answer: "4 cm" },
      ],
      pyqExampleId: "d53c2364-5742-4fa3-838a-ce83859b3919",
      traps: [
        {
          title: "Naming the wrong congruence rule",
          body: "The right angle, the common hypotenuse OP and one pair of radii give RHS. Writing SAS without an included angle loses the mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmci-tangent-angles",
      name: "Angles made by two tangents",
      intuition:
        "The centre, the two points of contact and the outside point form a quadrilateral with two right angles. The other two angles, at the centre and at the outside point, must share the remaining 180°.",
      definition:
        "- \\(\\angle AOB + \\angle APB = 180^\\circ\\) (angles at A and B are \\(90^\\circ\\)).\n" +
        "- OP bisects both: \\(\\angle OPA = \\tfrac{1}{2}\\angle APB\\) and \\(\\angle AOP = \\tfrac{1}{2}\\angle AOB\\).\n" +
        "- Triangle PAB is isosceles (PA = PB), so \\(\\angle PAB = \\angle PBA = 90^\\circ - \\tfrac{1}{2}\\angle APB\\).\n" +
        "- Hence \\(\\angle OAB = \\tfrac{1}{2}\\angle APB\\), which is the result \\(\\angle PTQ = 2\\angle OPQ\\) in other letters.\n" +
        "- OP is the perpendicular bisector of the chord AB.",
      formula: {
        label: "Angle at the external point",
        latex: "\\angle APB = 180^\\circ - \\angle AOB",
      },
      authoredExample: {
        prompt: "Tangents PA and PB to a circle of radius 6 cm meet at \\(90^\\circ\\). Find PA, OP and the chord AB.",
        steps: [
          "\\(\\angle AOB = 180^\\circ - 90^\\circ = 90^\\circ\\); all four angles of OAPB are right angles and OA = OB, so OAPB is a square.",
          "PA = OA = 6 cm.",
          "OP and AB are the diagonals of the square: each is \\(6\\sqrt{2}\\).",
        ],
        answer: "PA = 6 cm, OP = AB = \\(6\\sqrt{2}\\) cm",
      },
      selfCheckExample: {
        prompt: "Tangents PA and PB make \\(\\angle APB = 50^\\circ\\). Find \\(\\angle AOB\\) and \\(\\angle PAB\\).",
        steps: [
          "\\(\\angle AOB = 180^\\circ - 50^\\circ = 130^\\circ\\).",
          "\\(\\angle PAB = \\tfrac{1}{2}(180^\\circ - 50^\\circ) = 65^\\circ\\).",
        ],
        answer: "\\(130^\\circ\\) and \\(65^\\circ\\)",
      },
      practiceSet: [
        { prompt: "If \\(\\angle AOB = 140^\\circ\\), find \\(\\angle APB\\).", answer: "\\(40^\\circ\\)" },
        { prompt: "If \\(\\angle APB = 60^\\circ\\) and PA = 5 cm, find AB.", answer: "5 cm (triangle PAB is equilateral)" },
      ],
      pyqExampleId: "487e7e35-b5c2-4d65-8ac4-ca603a2fb5ca",
      traps: [
        {
          title: "Halving the wrong angle",
          body: "The angle at the outside point is 180° minus the angle at the centre, not half of it. Halving comes after, when OP bisects the angle.",
        },
      ],
    },
  ],
};
