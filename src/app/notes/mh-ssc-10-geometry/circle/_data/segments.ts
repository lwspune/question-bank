import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_CI_SEGMENTS_NOTE: SubtopicNote = {
  subtopicName: "Tangent Segment Theorem",
  title: "The Tangent Segment Theorem",
  oneLineDefinition:
    "Tangent segments drawn from an external point to a circle are congruent, and the line from that point to the centre bisects the angle between them.",
  whyItMatters:
    "16 questions on this page, nine of them from board papers. The proof of the theorem itself was set in 2016, 2018, 2020, 2025 and 2026. Other board items found a radius from a tangent length (2020), proved a result about the angle between two tangents (2022), and used equal tangents round a triangle (2023, 2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssgci-segment-proof",
      name: "The theorem and its proof",
      intuition:
        "From one outside point you can draw two tangents to a circle. The two radii and the line to the centre make two right triangles that fit exactly on each other, so the two tangent segments are equal.",
      definition:
        "- **Theorem:** tangent segments drawn from an external point to a circle are congruent.\n" +
        "- **Given:** a circle with centre A; D is an external point; seg DP and seg DQ touch the circle at P and Q.\n" +
        "- **To prove:** seg DP \\(\\cong\\) seg DQ.\n" +
        "- **Construction:** draw radius AP, radius AQ and seg AD.\n" +
        "- **Proof:** in \\(\\triangle PAD\\) and \\(\\triangle QAD\\), \\(\\angle APD = \\angle AQD = 90^\\circ\\) (tangent theorem), hypotenuse AD \\(\\cong\\) hypotenuse AD (common side), seg PA \\(\\cong\\) seg QA (radii of the same circle).\n" +
        "- \\(\\therefore \\triangle PAD \\cong \\triangle QAD\\) (hypotenuse side test), \\(\\therefore\\) seg DP \\(\\cong\\) seg DQ (corresponding sides of congruent triangles).\n" +
        "- The same congruence gives \\(\\angle PDA \\cong \\angle QDA\\) and \\(\\angle PAD \\cong \\angle QAD\\): the line to the centre **bisects both angles**.",
      formula: {
        label: "Tangent segments from D",
        latex: "DP = DQ",
      },
      authoredExample: {
        prompt:
          "Seg RM and seg RN touch a circle with centre O at M and N. If \\(RM = 7.5\\) cm and \\(\\angle MRN = 70^\\circ\\), find RN, \\(\\angle MRO\\) and \\(\\angle MON\\).",
        steps: [
          "\\(RN = RM = 7.5\\) cm ..... tangent segment theorem.",
          "\\(\\triangle OMR \\cong \\triangle ONR\\) (hypotenuse side test), so seg RO bisects \\(\\angle MRN\\): \\(\\angle MRO = 35^\\circ\\).",
          "\\(\\angle OMR = \\angle ONR = 90^\\circ\\), so \\(\\angle MON = 360^\\circ - 90^\\circ - 90^\\circ - 70^\\circ = 110^\\circ\\).",
        ],
        answer: "RN = 7.5 cm, ∠MRO = 35°, ∠MON = 110°",
      },
      selfCheckExample: {
        prompt:
          "Tangents from P touch a circle at A and B, and \\(\\angle APB = 60^\\circ\\). What kind of triangle is \\(\\triangle APB\\)?",
        steps: [
          "\\(PA = PB\\) ..... tangent segment theorem, so \\(\\angle PAB = \\angle PBA\\).",
          "\\(\\angle PAB = \\angle PBA = \\dfrac{180^\\circ - 60^\\circ}{2} = 60^\\circ\\).",
        ],
        answer: "Equilateral: all three angles are 60°",
      },
      practiceSet: [
        { prompt: "Tangent segments PA and PB are drawn to a circle from P. If PA = 4.2 cm, find PB.", answer: "4.2 cm" },
        { prompt: "Seg RM and seg RN are tangent segments from R to a circle with centre O. Which two angles does seg OR bisect?", answer: "∠MRN and ∠MON" },
        { prompt: "Tangents from P touch a circle at A and B, and \\(\\angle APB = 80^\\circ\\). Find \\(\\angle PAB\\).", answer: "50°" },
      ],
      pyqExampleId: "282e1a66-a073-4cf4-8610-2cf36a9627bd",
      traps: [
        {
          title: "No reason for the right angles",
          body: "The congruence test is hypotenuse side, and it needs the two right angles from the tangent theorem first. The board asked this proof in 2016, 2018, 2020, 2025 and 2026.",
        },
        {
          title: "Steps without figure, Given and To prove",
          body: "A theorem proof earns marks for the figure, Given, To prove and Construction before the steps. Draw the two radii and the line to the centre.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgci-segment-lengths",
      name: "Lengths and angles with a tangent segment",
      intuition:
        "The radius, the tangent segment and the line to the centre make a right triangle. Two known sides give the third by Pythagoras, and a ratio of sides gives the angles.",
      definition:
        "- The radius to the point of contact is perpendicular to the tangent segment, so the right angle is at the **point of contact**.\n" +
        "- Knowing two of radius, tangent length and distance to the centre, Pythagoras gives the third.\n" +
        "- \\(\\sin\\) (angle at the outside point) \\(= \\dfrac{\\text{radius}}{\\text{distance to the centre}}\\).\n" +
        "- If two tangents are parallel, their points of contact are the ends of a **diameter**, so the tangents are a diameter apart.",
      formula: {
        label: "In right △OAP",
        latex: "PA^2 = OP^2 - OA^2, \\qquad \\sin \\angle OPA = \\dfrac{OA}{OP}",
      },
      authoredExample: {
        prompt:
          "Seg RM touches a circle with centre O at M. If \\(OR = 8\\) cm and the radius is 4 cm, find RM, \\(\\angle MRO\\) and \\(\\angle MOR\\).",
        steps: [
          "\\(\\angle OMR = 90^\\circ\\) ..... tangent theorem.",
          "\\(RM^2 = OR^2 - OM^2 = 64 - 16 = 48\\), so \\(RM = \\sqrt{48} = 4\\sqrt{3}\\) cm.",
          "\\(\\sin \\angle MRO = \\dfrac{OM}{OR} = \\dfrac{4}{8} = \\dfrac{1}{2}\\), so \\(\\angle MRO = 30^\\circ\\).",
          "\\(\\angle MOR = 180^\\circ - 90^\\circ - 30^\\circ = 60^\\circ\\).",
        ],
        answer: "RM = 4√3 cm, ∠MRO = 30°, ∠MOR = 60°",
      },
      selfCheckExample: {
        prompt:
          "Seg KL touches a circle with centre M at L. If \\(ML = 5\\) and \\(\\angle K = 45^\\circ\\), find KL and MK.",
        steps: [
          "\\(\\angle MLK = 90^\\circ\\) and \\(\\angle K = 45^\\circ\\), so \\(\\angle M = 45^\\circ\\) and \\(KL = ML = 5\\).",
          "\\(MK^2 = 5^2 + 5^2 = 50\\), so \\(MK = 5\\sqrt{2}\\).",
        ],
        answer: "KL = 5 and MK = 5√2",
      },
      practiceSet: [
        { prompt: "Seg PA touches a circle with centre O at A. If OA = 7 cm and PA = 24 cm, find OP.", answer: "25 cm" },
        { prompt: "The radius of a circle with centre O is 10 cm and the tangent segment PA is \\(10\\sqrt{3}\\) cm. Find \\(\\angle OPA\\).", answer: "30°, since tan ∠OPA = 1/√3" },
        { prompt: "Line a touches a circle with centre O at P and line b, parallel to a, touches it at Q. What is seg PQ?", answer: "A diameter of the circle" },
      ],
      pyqExampleId: "55c1f7e8-8fae-44b7-adfa-cd4fb0509dc9",
      traps: [
        {
          title: "Right angle placed at the centre",
          body: "The right angle is at the point of contact, between the radius and the tangent. The side opposite it, from the outside point to the centre, is the hypotenuse.",
        },
        {
          title: "Leaving a root unsimplified",
          body: "Write \\(\\sqrt{75}\\) as \\(5\\sqrt{3}\\) and \\(\\sqrt{192}\\) as \\(8\\sqrt{3}\\). The final answer should be in its simplest form, with the unit.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgci-segment-polygons",
      name: "Equal tangents round a triangle or quadrilateral",
      intuition:
        "When a circle touches every side of a figure, each corner sends out two equal tangent segments. Name the equal pairs first, then add or subtract.",
      definition:
        "- Each vertex outside the circle gives **two equal tangent segments**.\n" +
        "- A circle touching sides AB, BC, CD, DA of \\(\\square\\)ABCD at E, F, G, H: \\(AE = AH\\), \\(BE = BF\\), \\(CF = CG\\), \\(DG = DH\\).\n" +
        "- Adding them: \\(AB + CD = AD + BC\\). So a parallelogram that circumscribes a circle is a **rhombus**.\n" +
        "- For a triangle and a circle touching its sides, split each side into its two tangent segments and use the equal pairs.\n" +
        "- If tangent segments AB and AC from A each equal the radius, \\(\\square\\)ABOC has four equal sides and a right angle, so it is a **square**.",
      formula: {
        label: "Quadrilateral circumscribing a circle",
        latex: "AB + CD = AD + BC",
      },
      authoredExample: {
        prompt:
          "A circle touches the sides AB, BC, CD and DA of \\(\\square\\)ABCD. If \\(AB = 9\\) cm, \\(BC = 7\\) cm and \\(CD = 6\\) cm, find AD.",
        steps: [
          "Tangent segments from each vertex are congruent, so \\(AB + CD = AD + BC\\).",
          "\\(9 + 6 = AD + 7\\).",
          "\\(AD = 15 - 7 = 8\\) cm.",
        ],
        answer: "AD = 8 cm",
      },
      selfCheckExample: {
        prompt:
          "A circle touches the sides of \\(\\triangle PQR\\): PQ at X, QR at Y and RP at Z. If \\(PX = 3\\) cm, \\(QY = 5\\) cm and \\(RZ = 4\\) cm, find the perimeter of the triangle.",
        steps: [
          "\\(PZ = PX = 3\\), \\(QX = QY = 5\\), \\(RY = RZ = 4\\) ..... tangent segment theorem.",
          "Perimeter \\(= 2(3 + 5 + 4) = 24\\) cm.",
        ],
        answer: "24 cm",
      },
      practiceSet: [
        { prompt: "A parallelogram circumscribes a circle and one of its sides is 7 cm. Find its perimeter.", answer: "28 cm, because it must be a rhombus" },
        { prompt: "A circle touches all three sides of \\(\\triangle ABC\\), where \\(AB = AC = 13\\) cm and \\(BC = 10\\) cm. Find the tangent segment from A.", answer: "8 cm (BC is cut into 5 cm and 5 cm)" },
        { prompt: "Seg AB and seg AC touch a circle with centre O at B and C, and AB equals the radius. Name the quadrilateral ABOC.", answer: "A square" },
      ],
      pyqExampleId: "9b63cd47-ebaa-444d-8a0e-de1cab50d878",
      traps: [
        {
          title: "Pairing tangents from different points",
          body: "Only the two tangent segments from the same point are equal. BP = BR because both start at B; BP equals CQ only when the triangle is isosceles, as in the board 2025 item.",
        },
        {
          title: "Rectangle or square for 'touches all sides'",
          body: "A parallelogram that circumscribes a circle must be a rhombus. A square is one special rhombus, so it is not the answer that must hold.",
        },
      ],
    },
  ],
};
