import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_CI_EXTERNAL_NOTE: SubtopicNote = {
  subtopicName: "Number of Tangents from an External Point",
  title: "Two Tangents from a Point, and Polygons Around a Circle",
  oneLineDefinition:
    "From a point outside a circle exactly two tangents can be drawn, and they are equal in length; the line from the point to the centre bisects the angle between them.",
  whyItMatters:
    "118 questions, one hundred and two of them from the board papers. Every year from 2022 to 2026 the board asked about the angle between two tangents and the angle they make at the centre, and about a triangle or quadrilateral drawn around a circle.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmci-equal-tangents",
      name: "The two tangents from a point are equal",
      intuition:
        "Join the centre to both points of contact and to the outside point. The two right triangles share the hypotenuse and have equal radii, so they are congruent and everything in them matches.",
      definition:
        "- **Theorem:** the lengths of the two tangents from an external point are equal: \\(PA = PB\\).\n" +
        "- **Proof:** join OA, OB, OP. \\(\\angle OAP = \\angle OBP = 90^\\circ\\) (radius ⊥ tangent), \\(OA = OB\\) (radii), OP is common, so \\(\\Delta OAP \\cong \\Delta OBP\\) by **RHS**.\n" +
        "- From the same congruence: \\(\\angle APO = \\angle BPO\\) and \\(\\angle AOP = \\angle BOP\\).\n" +
        "- Triangle PAB is isosceles, and OP is the perpendicular bisector of the chord AB.",
      formula: {
        label: "Equal tangents",
        latex: "PA = PB, \\qquad \\angle APO = \\angle BPO",
      },
      authoredExample: {
        prompt: "PA and PB are tangents from P with \\(PA = (3x - 1)\\) cm and \\(PB = (2x + 5)\\) cm. Find x and PA.",
        steps: [
          "Tangents from a point are equal: \\(3x - 1 = 2x + 5\\), so \\(x = 6\\).",
          "\\(PA = 3 \\times 6 - 1 = 17\\) cm.",
        ],
        answer: "x = 6, PA = 17 cm",
      },
      selfCheckExample: {
        prompt: "From P, the tangent PA = 12 cm and OP = 13 cm. Find PB and the radius.",
        steps: [
          "\\(PB = PA\\); \\(r = \\sqrt{169 - 144}\\).",
        ],
        answer: "PB = 12 cm, r = 5 cm",
      },
      practiceSet: [
        { prompt: "Prove that \\(\\angle APO = \\angle BPO\\) for tangents PA and PB.", answer: "ΔOAP ≅ ΔOBP by RHS, so the corresponding angles are equal" },
        { prompt: "What kind of triangle is PAB, and why?", answer: "Isosceles, since PA = PB" },
        { prompt: "Prove that OP is perpendicular to AB.", answer: "OA = OB and PA = PB, so both O and P lie on the perpendicular bisector of AB" },
      ],
      pyqExampleId: "0e4f2e29-44bc-42d7-b76f-868723ab84fb",
      traps: [
        {
          title: "Leaving out the right angles",
          body: "The congruence is RHS, and the right angles come from the radius-tangent theorem: say so, and join OA, OB and OP on the figure (board 2026 proof).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmci-angle-pairs",
      name: "The angle between the tangents and the angle at the centre",
      intuition:
        "OAPB has two right angles, at A and B. The other two angles must therefore add to 180°: the angle between the tangents and the angle at the centre are supplementary.",
      definition:
        "- \\(\\angle APB + \\angle AOB = 180^\\circ\\), so OAPB is a cyclic quadrilateral.\n" +
        "- OP bisects both: \\(\\angle APO = \\tfrac{1}{2}\\angle APB\\) and \\(\\angle AOP = \\tfrac{1}{2}\\angle AOB\\).\n" +
        "- In isosceles \\(\\Delta PAB\\): \\(\\angle PAB = \\angle PBA = 90^\\circ - \\tfrac{1}{2}\\angle APB\\).\n" +
        "- So \\(\\angle OAB = 90^\\circ - \\angle PAB = \\tfrac{1}{2}\\angle APB\\), that is \\(\\angle APB = 2\\angle OAB\\).\n" +
        "- If the figure gives a **reflex** angle at O, subtract it from \\(360^\\circ\\) first.",
      formula: {
        label: "Supplementary pair",
        latex: "\\angle APB + \\angle AOB = 180^\\circ, \\qquad \\angle APB = 2\\angle OAB",
      },
      authoredExample: {
        prompt: "Tangents PA and PB make \\(\\angle APB = 70^\\circ\\). Find \\(\\angle AOB\\), \\(\\angle POA\\) and \\(\\angle OAB\\).",
        steps: [
          "\\(\\angle AOB = 180^\\circ - 70^\\circ = 110^\\circ\\); \\(\\angle POA = 55^\\circ\\).",
          "\\(\\angle OAB = \\tfrac{1}{2} \\times 70^\\circ = 35^\\circ\\).",
        ],
        answer: "110°, 55°, 35°",
      },
      selfCheckExample: {
        prompt: "\\(\\angle AOB = 140^\\circ\\). Find \\(\\angle APB\\) and \\(\\angle PAB\\).",
        steps: [
          "\\(\\angle APB = 40^\\circ\\); \\(\\angle PAB = \\dfrac{180^\\circ - 40^\\circ}{2}\\).",
        ],
        answer: "40° and 70°",
      },
      practiceSet: [
        { prompt: "\\(\\angle OAB = 20^\\circ\\). Find \\(\\angle APB\\).", answer: "40°" },
        { prompt: "The reflex angle AOB is \\(250^\\circ\\). Find \\(\\angle APB\\).", answer: "AOB = 110°: APB = 70°" },
        { prompt: "Prove that OAPB is cyclic.", answer: "Its angles at A and B are each 90°, so one pair of opposite angles adds to 180°" },
      ],
      pyqExampleId: "096f46d7-eb2d-477c-8ceb-dcdc75ca642c",
      traps: [
        {
          title: "Halving the wrong angle",
          body: "Tangents at 80° give ∠POA = 90° − 40° = 50°, not 40° (board 2025 MCQ and an NCERT exercise).",
        },
        {
          title: "Not doubling",
          body: "∠OAB = 15° gives ∠APB = 30° (board 2026 MCQ).",
        },
        {
          title: "Using the reflex angle",
          body: "A reflex ∠POQ of 210° means ∠POQ = 150°, so the angle between the tangents is 30° (board 2025 MCQ).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmci-lengths",
      name: "Tangent lengths and a third tangent",
      intuition:
        "Find the two equal tangents first from the right triangle OAP. A third tangent cutting across then splits them into pieces, and equal tangents from each new point give one equation.",
      definition:
        "- \\(PA = \\sqrt{OP^2 - r^2}\\), and \\(PA = r\\cot\\dfrac{\\angle APB}{2}\\).\n" +
        "- Tangents at right angles: OAPB is a square, so \\(PA = r\\), \\(OP = r\\sqrt{2}\\), \\(AB = r\\sqrt{2}\\).\n" +
        "- **A third tangent** at C (on OP) meeting PA at X: \\(XC = XA\\), \\(PC = OP - r\\); solve \\((PA - XA)^2 = XA^2 + PC^2\\).\n" +
        "- **Tangents at the ends of a chord** meet at T: with M the mid-point of the chord, \\(\\dfrac{TP}{OP} = \\dfrac{PM}{OM}\\).\n" +
        "- A common tangent of two touching circles: the tangent at the touching point bisects it.",
      formula: {
        label: "Tangent length",
        latex: "PA = \\sqrt{OP^2 - r^2} = r\\cot\\frac{\\angle APB}{2}",
      },
      authoredExample: {
        prompt: "Tangents from P to a circle are inclined at \\(60^\\circ\\), and OP = 10 cm. Find the radius and the tangent length.",
        steps: [
          "\\(\\angle OPA = 30^\\circ\\), so \\(r = 10\\sin 30^\\circ = 5\\) cm.",
          "\\(PA = 10\\cos 30^\\circ = 5\\sqrt{3}\\) cm.",
        ],
        answer: "r = 5 cm, PA = 5√3 cm",
      },
      selfCheckExample: {
        prompt: "Tangents PA and PB are perpendicular and PA = 8 cm. Find AB.",
        steps: [
          "Triangle APB is right-angled and isosceles.",
        ],
        answer: "8√2 cm",
      },
      practiceSet: [
        { prompt: "A chord PQ of length 12 cm is in a circle of radius 10 cm. The tangents at P and Q meet at T. Find TP.", answer: "OM = 8: TP = 10 × 6/8 = 7.5 cm" },
        { prompt: "OP = 25 cm, r = 7 cm. A third tangent at C on OP meets the tangents from P at X and Y. Find XY.", answer: "PA = 24, PC = 18: (24 − x)² = x² + 324 gives x = 5.25, so XY = 10.5 cm" },
        { prompt: "Two circles touch externally at A; the tangent at A meets a common tangent QR at P, with AP = 3 cm. Find QR.", answer: "PQ = PA = PR: 6 cm" },
      ],
      pyqExampleId: "60e4a4c8-241b-48fc-ae19-5bb9dbad6fe5",
      traps: [
        {
          title: "Forgetting that the third tangent's parts are equal too",
          body: "With OP = 13 cm and r = 5 cm, PA = 12 and PC = 8; the third tangent's pieces satisfy (12 − x)² = x² + 8², so x = 10/3 cm (board 2022 and 2026).",
        },
        {
          title: "Not doubling the common tangent",
          body: "The tangent at the touching point meets QR at P with PQ = PA = PR, so QR = 2 × 4.2 = 8.4 cm (board 2024 MCQ).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmci-circumscribed",
      name: "Triangles and quadrilaterals around a circle",
      intuition:
        "Each vertex of a polygon drawn around a circle sends out two equal tangents. Label each pair with one letter and every side becomes a sum of two letters.",
      definition:
        "- Mark equal tangents from each vertex: a side is the sum of the two pieces meeting on it.\n" +
        "- **Quadrilateral:** \\(AB + CD = AD + BC\\). So a parallelogram around a circle is a **rhombus**, and a rectangle is a **square**.\n" +
        "- **Triangle** with pieces \\(x, y, z\\): the sides are \\(x + y\\), \\(y + z\\), \\(z + x\\).\n" +
        "- Area of the triangle \\(= \\tfrac{1}{2} \\times r \\times \\text{perimeter}\\).\n" +
        "- Right triangle with legs a, b and hypotenuse c: \\(r = \\dfrac{a + b - c}{2}\\).\n" +
        "- A circle touching side QR and sides PQ, PR **produced** at M and N: \\(PM = PN = \\tfrac{1}{2}\\) (perimeter of \\(\\Delta PQR\\)).",
      formula: {
        label: "Quadrilateral; triangle area",
        latex: "AB + CD = AD + BC, \\qquad \\text{Area} = \\tfrac{1}{2}\\,r\\,(a + b + c)",
      },
      authoredExample: {
        prompt: "A triangle is drawn around a circle of radius 3 cm; BC is split into BD = 6 cm and DC = 9 cm, and the area is 54 cm². Find AB and AC.",
        steps: [
          "Let the tangent from A be x. Sides: \\(x + 6\\), \\(x + 9\\), 15; perimeter \\(= 2x + 30\\).",
          "\\(54 = \\tfrac{1}{2} \\times 3 \\times (2x + 30)\\), so \\(x = 3\\).",
          "\\(AB = 9\\) cm, \\(AC = 12\\) cm (check: 9, 12, 15 is right-angled, area 54).",
        ],
        answer: "AB = 9 cm, AC = 12 cm",
      },
      selfCheckExample: {
        prompt: "Quadrilateral ABCD is drawn around a circle with AB = 6, BC = 7 and CD = 4 (cm). Find AD.",
        steps: [
          "\\(AD = AB + CD - BC\\).",
        ],
        answer: "3 cm",
      },
      practiceSet: [
        { prompt: "Find the radius of the circle inscribed in a right triangle with legs 5 cm and 12 cm.", answer: "(5 + 12 − 13)/2 = 2 cm" },
        { prompt: "A parallelogram with one side 7 cm is drawn around a circle. Find its perimeter.", answer: "It is a rhombus: 28 cm" },
        { prompt: "A rectangle is drawn around a circle of radius 6 cm. Find its perimeter.", answer: "A square of side 12: 48 cm" },
      ],
      pyqExampleId: "f599c854-b308-47c3-b7c3-8866a1409209",
      traps: [
        {
          title: "Not using the area",
          body: "With r = 4 cm, BD = 10 cm and DC = 8 cm, the third piece comes only from area = ½ × r × perimeter = 90 cm² (board 2023).",
        },
        {
          title: "Forgetting a parallelogram becomes a rhombus",
          body: "A parallelogram with a side of 5 cm around a circle has all sides 5 cm: perimeter 20 cm (board 2025 MCQ).",
        },
      ],
    },
  ],
};
