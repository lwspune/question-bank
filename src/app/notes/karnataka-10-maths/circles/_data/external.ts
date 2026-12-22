import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_CI_EXTERNAL_NOTE: SubtopicNote = {
  subtopicName: "Number of Tangents from an External Point",
  title: "Tangents from an External Point: Equal Lengths and the Angle at the Centre",
  oneLineDefinition:
    "From a point outside a circle exactly two tangents can be drawn; they are equal in length, and the line joining the point to the centre halves both the angle between the tangents and the angle between the radii.",
  whyItMatters:
    "2 questions. The 2023 paper asked the written proof that the lengths of tangents drawn from an external point to a circle are equal. The 2025 paper gave the length of one tangent and the angle between that tangent and the line to the centre, and asked for the angle between the two radii and the length of the other tangent.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmci-equal",
      name: "Theorem: the two tangents from an external point are equal",
      intuition:
        "Draw both tangents from the outside point P. Now draw three lines from O: one to P and one to each place where a tangent touches. You now have two right triangles. They share the long side, and their short sides at the centre are both radii. Two such triangles must be copies of each other, so the tangents match.",
      definition:
        "- **How many tangents through a point:** none from a point inside the circle, exactly one from a point on it, exactly two from a point outside it.\n" +
        "- The **length of a tangent** from P is the length from P to the point of contact.\n" +
        "- **Given:** a circle with centre O, an external point P, and tangents PQ and PR touching the circle at Q and R.\n" +
        "- **To prove:** PQ = PR.\n" +
        "- **Construction:** join OP, OQ and OR.\n" +
        "- **Proof:** \\(\\angle OQP = \\angle ORP = 90^\\circ\\) (a tangent is perpendicular to the radius through the point of contact).\n" +
        "- Compare triangles OQP and ORP. Each has a right angle, their hypotenuse OP is shared, and OQ = OR because both are radii.\n" +
        "- So \\(\\triangle OQP \\cong \\triangle ORP\\) by RHS, and hence PQ = PR (corresponding parts of congruent triangles).",
      formula: {
        label: "Tangents from an external point P",
        latex: "PQ = PR",
      },
      authoredExample: {
        prompt: "PA and PB are tangents from a point P to a circle. PA = \\((3x + 2)\\) cm and PB = \\((5x - 4)\\) cm. Find x and the length of each tangent.",
        steps: [
          "Tangents from an external point are equal, so \\(3x + 2 = 5x - 4\\).",
          "\\(2x = 6\\), so \\(x = 3\\).",
          "PA \\(= 3 \\times 3 + 2 = 11\\) cm, and PB is the same.",
        ],
        answer: "x = 3, and each tangent is 11 cm",
      },
      selfCheckExample: {
        prompt: "All four sides of a quadrilateral ABCD touch a circle. AB = 9 cm, BC = 8 cm and CD = 5 cm. Find DA.",
        steps: [
          "From each corner, the two tangents to the circle are equal. Adding them up side by side gives AB + CD = BC + DA.",
          "\\(9 + 5 = 8 + DA\\).",
        ],
        answer: "DA = 6 cm",
      },
      practiceSet: [
        { prompt: "How many tangents can be drawn to a circle from a point outside it?", answer: "Exactly two" },
        { prompt: "A circle has radius 6 cm. How many tangents can be drawn to it from a point 4 cm from its centre?", answer: "None, because the point is inside the circle." },
        { prompt: "PA and PB are tangents from P with PA = 11 cm, and \\(\\angle APB = 60^\\circ\\). Find the chord AB.", answer: "PA = PB, so the base angles of triangle PAB are each \\(60^\\circ\\). The triangle is equilateral and AB = 11 cm." },
      ],
      pyqExampleId: "fd5ce3a3-4726-4b7d-8984-67548c9b6d96",
      traps: [
        {
          title: "Writing SAS for the congruence",
          body: "The pairs used are the right angles, the common hypotenuse OP and the radii. That is RHS. SAS would need the angle between the two named sides, and the right angle is not between them.",
        },
        {
          title: "No construction line",
          body: "Write \"Join OP, OQ and OR\" before the proof. Without it the two triangles do not exist, and the construction step carries its own mark.",
        },
        {
          title: "Two tangents from any point",
          body: "The answer \"two\" is right only for a point OUTSIDE the circle. Check where the point lies first: a point on the circle allows a single tangent, and a point inside allows no tangent at all.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmci-centre-angle",
      name: "The line to the centre halves the angles",
      intuition:
        "The same two congruent triangles give two equal angles at P and two equal angles at O. So the line from the outside point to the centre cuts the angle between the tangents in half and also cuts the angle between the radii in half.",
      definition:
        "- Take the two tangents PA and PB drawn from P, with O the centre.\n" +
        "- From \\(\\triangle OAP \\cong \\triangle OBP\\): \\(\\angle APO = \\angle BPO\\) and \\(\\angle AOP = \\angle BOP\\).\n" +
        "- In right \\(\\triangle OAP\\): \\(\\angle AOP = 90^\\circ - \\angle APO\\).\n" +
        "- So \\(\\angle AOB = 2\\angle AOP\\) and \\(\\angle APB = 2\\angle APO\\).\n" +
        "- In quadrilateral OAPB two angles are right angles, so \\(\\angle AOB + \\angle APB = 180^\\circ\\).",
      formula: {
        label: "Angle between the radii and angle between the tangents",
        latex: "\\angle AOB + \\angle APB = 180^\\circ",
      },
      authoredExample: {
        prompt: "From a point P, tangents PA and PB are drawn to a circle whose centre is O, and \\(\\angle APB = 50^\\circ\\). Find \\(\\angle AOB\\), \\(\\angle AOP\\) and \\(\\angle PAB\\).",
        steps: [
          "\\(\\angle OAP = \\angle OBP = 90^\\circ\\), so \\(\\angle AOB = 180^\\circ - 50^\\circ = 130^\\circ\\).",
          "OP halves \\(\\angle AOB\\), so \\(\\angle AOP = 65^\\circ\\).",
          "PA = PB, so in triangle PAB the base angles are equal: \\(\\angle PAB = \\dfrac{180^\\circ - 50^\\circ}{2} = 65^\\circ\\).",
        ],
        answer: "\\(\\angle AOB = 130^\\circ\\), \\(\\angle AOP = 65^\\circ\\), \\(\\angle PAB = 65^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "A circle has centre O, and the two tangents from P touch it at A and B. If \\(\\angle OAB = 38^\\circ\\), find \\(\\angle AOB\\) and \\(\\angle APB\\).",
        steps: [
          "OA = OB (radii), so \\(\\angle OBA = 38^\\circ\\) and \\(\\angle AOB = 180^\\circ - 76^\\circ = 104^\\circ\\).",
          "\\(\\angle APB = 180^\\circ - 104^\\circ\\).",
        ],
        answer: "\\(\\angle AOB = 104^\\circ\\) and \\(\\angle APB = 76^\\circ\\)",
      },
      practiceSet: [
        { prompt: "Two tangents from P to a circle with centre O make \\(\\angle AOB = 140^\\circ\\) between the radii. Find the angle between the tangents.", answer: "\\(180^\\circ - 140^\\circ = 40^\\circ\\)" },
        { prompt: "Two tangents from P to a circle of radius 6 cm are at right angles to each other. What shape is OAPB, and how long is each tangent?", answer: "All four angles are \\(90^\\circ\\) and OA = OB, PA = PB, so OAPB is a square. Each tangent is 6 cm." },
        { prompt: "Why does OP cut the angle between the two tangents in half?", answer: "Triangles OAP and OBP are congruent (RHS), so \\(\\angle OPA = \\angle OPB\\)." },
      ],
      pyqExampleId: "73864ef5-beb7-4655-ba10-29905f3b9065",
      traps: [
        {
          title: "Stopping at half the angle",
          body: "The right triangle gives \\(\\angle AOP\\), which is only half of \\(\\angle AOB\\). Double it when the question asks for the angle between the two radii.",
        },
        {
          title: "Using 360° for the pair",
          body: "The four angles of OAPB add to \\(360^\\circ\\), but two of them are right angles. So the angle at O and the angle at P add to \\(180^\\circ\\), not \\(360^\\circ\\).",
        },
        {
          title: "Leaving the second tangent blank",
          body: "When one tangent's length is given and the other is asked, the answer is the same length. Write the reason: tangents from an external point are equal.",
        },
      ],
    },
  ],
};
