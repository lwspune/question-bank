import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_CI_EXTERNAL_NOTE: SubtopicNote = {
  subtopicName: "Number of Tangents from an External Point",
  title: "Two Tangents from an External Point: Equal Lengths and the Angles",
  oneLineDefinition:
    "Exactly two tangents can be drawn to a circle from a point outside it, the two are equal in length, and the line from the point to the centre cuts the angle between them in half.",
  whyItMatters:
    "3 questions. Two are the same written proof, that the tangents drawn from an outside point to a circle are equal in length, set in 2023 and again in 2025. The 2026 MCQ gave the angle between two tangents and asked for the angle at the centre between a radius and the line to the outside point.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmci-equal-tangents",
      name: "Equal tangents from an outside point",
      intuition:
        "Draw the two tangents from an outside point and join the centre to the point and to both points of contact. You get two right triangles that share the long side and have equal radii. They are the same triangle flipped over, so the two tangents must be equal.",
      definition:
        "- **How many tangents through a point:** from a point inside the circle, none; from a point on the circle, one and only one; from a point outside, exactly two.\n" +
        "- The **length of the tangent** from P is the length of the segment from P to the point of contact.\n" +
        "- **Theorem:** the lengths of the tangents drawn from an external point to a circle are equal.\n" +
        "- **Given:** a circle with centre O, a point P outside it, and tangents PQ and PR touching the circle at Q and R.\n" +
        "- **To prove:** \\(PQ = PR\\).\n" +
        "- **Construction:** join OP, OQ and OR.\n" +
        "- **Proof:** \\(\\angle OQP = \\angle ORP = 90^\\circ\\) (tangent is perpendicular to the radius at the point of contact).\n" +
        "- In right triangles OQP and ORP: OQ = OR (radii of the same circle) and OP = OP (common).\n" +
        "- So \\(\\triangle OQP \\cong \\triangle ORP\\) (RHS), and therefore PQ = PR (CPCT).\n" +
        "- The same congruence also gives \\(\\angle OPQ = \\angle OPR\\), so OP bisects the angle between the two tangents.",
      formula: {
        label: "Two tangents from P",
        latex: "PQ = PR",
      },
      authoredExample: {
        prompt: "PA and PB are tangents from a point P to a circle with centre O. PA = 9 cm and OP = 15 cm. Find PB and the radius of the circle.",
        steps: [
          "Tangents from an external point are equal, so PB = PA = 9 cm.",
          "\\(\\angle OAP = 90^\\circ\\) (tangent is perpendicular to the radius at the point of contact).",
          "\\(OA = \\sqrt{OP^2 - PA^2} = \\sqrt{225 - 81} = \\sqrt{144} = 12\\) cm.",
        ],
        answer: "PB = 9 cm and the radius is 12 cm",
      },
      selfCheckExample: {
        prompt: "TA and TB are tangents from a point T to a circle. If \\(\\angle TAB = 70^\\circ\\), find \\(\\angle ATB\\).",
        steps: [
          "TA = TB (tangents from an external point), so triangle TAB is isosceles and \\(\\angle TBA = 70^\\circ\\).",
          "\\(\\angle ATB = 180^\\circ - 70^\\circ - 70^\\circ\\).",
        ],
        answer: "\\(\\angle ATB = 40^\\circ\\)",
      },
      practiceSet: [
        {
          prompt: "A circle has radius 5 cm. How many tangents can be drawn to it from a point 3 cm from its centre?",
          answer: "None, because the point is inside the circle.",
        },
        {
          prompt: "A circle has radius 5 cm. How many tangents can be drawn to it from a point 8 cm from its centre?",
          answer: "Exactly two, because the point is outside the circle.",
        },
        {
          prompt: "Fill in the blank: from a point lying on a circle, ________ tangent can be drawn to it.",
          answer: "one and only one",
        },
      ],
      pyqExampleId: "4c5cfd9f-b4a9-44bb-a19a-ad91dba282de",
      traps: [
        {
          title: "Skipping the construction line",
          body: "Write \"Join OP, OQ and OR\" before the proof. Without these segments there are no triangles to compare, and the construction step carries its own mark.",
        },
        {
          title: "Naming the wrong congruence rule",
          body: "The pairs used are a right angle, the hypotenuse OP and the side OQ = OR. That is RHS. Writing SAS is wrong, because the right angle is not between the two sides you named.",
        },
        {
          title: "Saying two tangents from any point",
          body: "Two tangents come only from a point OUTSIDE the circle. From a point on the circle there is one, and from a point inside there is none.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmci-tangent-angles",
      name: "Angles between two tangents and the centre",
      intuition:
        "The centre, the two points of contact and the outside point make a four-sided figure. Two of its corners are right angles. The four angles add to 360°, so the angle at the centre and the angle at the outside point share the other 180°.",
      definition:
        "- Let PA and PB be the tangents from P to a circle with centre O.\n" +
        "- \\(\\angle OAP = \\angle OBP = 90^\\circ\\), so in quadrilateral OAPB, \\(\\angle AOB + \\angle APB = 180^\\circ\\).\n" +
        "- OP bisects \\(\\angle APB\\), so \\(\\angle APO = \\tfrac{1}{2}\\angle APB\\).\n" +
        "- In right \\(\\triangle OAP\\): \\(\\angle POA = 90^\\circ - \\angle APO = 90^\\circ - \\tfrac{1}{2}\\angle APB\\).\n" +
        "- Also \\(\\angle POA = \\tfrac{1}{2}\\angle AOB\\), because OP bisects the angle at the centre too.",
      formula: {
        label: "Angles at P and at O",
        latex: "\\angle AOB = 180^\\circ - \\angle APB, \\quad \\angle POA = 90^\\circ - \\tfrac{1}{2}\\angle APB",
      },
      authoredExample: {
        prompt: "Tangents PA and PB from a point P to a circle with centre O are inclined to each other at \\(70^\\circ\\). Find \\(\\angle AOB\\) and \\(\\angle POA\\).",
        steps: [
          "\\(\\angle OAP = \\angle OBP = 90^\\circ\\), so \\(\\angle AOB = 180^\\circ - 70^\\circ = 110^\\circ\\).",
          "OP bisects \\(\\angle APB\\), so \\(\\angle APO = 35^\\circ\\).",
          "In \\(\\triangle OAP\\): \\(\\angle POA = 180^\\circ - 90^\\circ - 35^\\circ = 55^\\circ\\).",
        ],
        answer: "\\(\\angle AOB = 110^\\circ\\) and \\(\\angle POA = 55^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "PA and PB are tangents to a circle with centre O and \\(\\angle AOB = 124^\\circ\\). Find \\(\\angle APB\\) and \\(\\angle OPA\\).",
        steps: [
          "\\(\\angle APB = 180^\\circ - 124^\\circ = 56^\\circ\\).",
          "\\(\\angle OPA = \\tfrac{1}{2} \\times 56^\\circ\\).",
        ],
        answer: "\\(\\angle APB = 56^\\circ\\) and \\(\\angle OPA = 28^\\circ\\)",
      },
      practiceSet: [
        {
          prompt: "PA and PB are tangents from P to a circle with centre O, and \\(\\angle PAB = 58^\\circ\\). Find \\(\\angle AOB\\).",
          answer: "PA = PB, so \\(\\angle APB = 180^\\circ - 2 \\times 58^\\circ = 64^\\circ\\) and \\(\\angle AOB = 180^\\circ - 64^\\circ = 116^\\circ\\).",
        },
        {
          prompt: "PA and PB are tangents to a circle with centre O, and \\(\\angle APB\\) is twice \\(\\angle AOB\\). Find both angles.",
          answer: "\\(\\angle AOB + 2\\angle AOB = 180^\\circ\\), so \\(\\angle AOB = 60^\\circ\\) and \\(\\angle APB = 120^\\circ\\).",
        },
      ],
      pyqExampleId: "3fffa542-5116-4fc4-a64e-52b7fc4103eb",
      traps: [
        {
          title: "Halving the angle between the tangents and stopping",
          body: "Half of \\(\\angle APB\\) is the angle at P, \\(\\angle APO\\). The angle at the centre, \\(\\angle POA\\), is 90° minus that half. Check which vertex the question names.",
        },
        {
          title: "Mixing up the two angles at the centre",
          body: "\\(\\angle AOB\\) is between the two radii and equals 180° minus the angle between the tangents. \\(\\angle POA\\) is between one radius and OP, and is half of \\(\\angle AOB\\).",
        },
      ],
    },
  ],
};
