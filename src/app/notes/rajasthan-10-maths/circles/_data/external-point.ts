import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_CI_EXTERNAL_NOTE: SubtopicNote = {
  subtopicName: "Number of Tangents from an External Point",
  title: "Tangents from an External Point: Equal Lengths, Angles and Circumscribed Quadrilaterals",
  oneLineDefinition:
    "From a point outside a circle exactly two tangents can be drawn; they are equal in length, and this one fact proves the angle results and the quadrilateral results of the chapter.",
  whyItMatters:
    "9 questions, from every paper of 2023 to 2026. Four are one-mark parts: the radius from a tangent length (2025), how many tangents from an outside point (2026), and two angle questions (2026). The written ones are NCERT proofs: the angle between the tangents is twice the angle OPQ (2023), the parallelogram round a circle is a rhombus and the opposite sides subtend supplementary angles (2024, with an OR), the equal tangents theorem itself (2025) and AB + CD = AD + BC (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmci-equal-tangents",
      name: "The two tangents from an outside point are equal",
      intuition:
        "Join the centre to the outside point and to both points of contact. You get two right triangles. They share their longest side and their other sides are radii of one circle. Fold one over the line to the centre and it lands exactly on the other, so the two tangents match.",
      definition:
        "- **How many tangents:** from a point inside the circle, none; from a point on it, exactly one; from a point outside it, exactly **two**.\n" +
        "- The **length of a tangent** from P is the distance from P to its point of contact.\n" +
        "- **Theorem 10.2:** the lengths of tangents drawn from an external point to a circle are equal.\n" +
        "- **Given:** circle with centre O, external point P, tangents PQ and PR touching at Q and R.\n" +
        "- **To prove:** \\(PQ = PR\\).\n" +
        "- **Construction:** join OP, OQ and OR.\n" +
        "- **Proof:** \\(\\angle OQP = \\angle ORP = 90^\\circ\\) (tangent is perpendicular to the radius at the point of contact).\n" +
        "- In right triangles OQP and ORP: OQ = OR (radii of one circle) and OP = OP (common hypotenuse).\n" +
        "- So \\(\\triangle OQP \\cong \\triangle ORP\\) (RHS), and PQ = PR (CPCT).\n" +
        "- The same pair of triangles gives \\(\\angle OPQ = \\angle OPR\\): the centre lies on the bisector of the angle between the tangents.\n" +
        "- In right triangle OQP, Pythagoras links the three lengths: \\(OP^2 = OQ^2 + PQ^2\\).",
      formula: {
        label: "Tangents from an external point P",
        latex: "PQ = PR, \\quad OP^2 = r^2 + PQ^2",
        symbols: [
          { symbol: "\\(PQ, PR\\)", meaning: "the two tangent lengths from P" },
          { symbol: "\\(r\\)", meaning: "radius of the circle" },
          { symbol: "\\(OP\\)", meaning: "distance of P from the centre" },
        ],
      },
      authoredExample: {
        prompt: "From a point P that is 41 cm from the centre O of a circle, tangents PA and PB are drawn. The radius is 9 cm. Find PA and PB.",
        steps: [
          "\\(\\angle OAP = 90^\\circ\\) (tangent is perpendicular to the radius at the point of contact).",
          "In right \\(\\triangle OAP\\): \\(PA^2 = OP^2 - OA^2 = 41^2 - 9^2 = 1681 - 81 = 1600\\), so \\(PA = 40\\) cm.",
          "Tangents from an external point are equal, so \\(PB = PA\\).",
        ],
        answer: "\\(PA = PB = 40\\) cm",
      },
      selfCheckExample: {
        prompt: "The tangent from a point to a circle is 45 cm long and the point is 53 cm from the centre. Find the radius of the circle.",
        steps: [
          "The radius meets the tangent at a right angle, so \\(r^2 = 53^2 - 45^2 = 2809 - 2025 = 784\\).",
        ],
        answer: "\\(r = 28\\) cm",
      },
      practiceSet: [
        {
          prompt: "A point is 4 cm from the centre of a circle of radius 7 cm. How many tangents can be drawn to the circle from this point?",
          answer: "None, because the point lies inside the circle.",
        },
        {
          prompt: "A circle has radius 16 cm and a point is 34 cm from its centre. Find the length of the tangent from the point.",
          answer: "\\(\\sqrt{1156 - 256} = \\sqrt{900} = 30\\) cm",
        },
        {
          prompt: "TA and TB are tangents from T to a circle and TA = 11 cm. If \\(\\angle ATB = 60^\\circ\\), find the length of AB.",
          answer: "TA = TB, so triangle TAB is isosceles with a \\(60^\\circ\\) angle between the equal sides. It is equilateral, so AB = 11 cm.",
        },
      ],
      pyqExampleId: "7668dd47-7e44-45aa-a841-120f99c9b20a",
      traps: [
        {
          title: "No construction line",
          body: "Begin the proof with \"Join OP, OQ and OR\". Without these three segments there are no triangles to compare.",
        },
        {
          title: "Writing SAS instead of RHS",
          body: "The pairs are a right angle, the common hypotenuse OP and one side OQ = OR. The right angle is not between the two named sides, so the rule is RHS.",
        },
        {
          title: "Adding squares to get the radius",
          body: "The line from the outside point to the centre is the hypotenuse. To get the radius or the tangent, take the difference of the squares.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmci-tangent-angles",
      name: "Angles made by two tangents",
      intuition:
        "The centre, the two points of contact and the outside point form a four-sided figure with two right angles in it. Its four angles make 360°, so the angle at the centre and the angle at the outside point must share the remaining 180°.",
      definition:
        "- Let TP and TQ be tangents from T to a circle with centre O.\n" +
        "- \\(\\angle OPT = \\angle OQT = 90^\\circ\\), so in quadrilateral OPTQ: \\(\\angle POQ + \\angle PTQ = 180^\\circ\\). The two angles are **supplementary**.\n" +
        "- OT bisects \\(\\angle PTQ\\), so \\(\\angle PTO = \\tfrac{1}{2}\\angle PTQ\\), and then \\(\\angle POT = 90^\\circ - \\tfrac{1}{2}\\angle PTQ\\).\n" +
        "- **NCERT Example 2:** \\(\\angle PTQ = 2\\angle OPQ\\). Proof outline, one step a line:\n" +
        "- Let \\(\\angle PTQ = \\theta\\). TP = TQ, so triangle TPQ is isosceles.\n" +
        "- \\(\\angle TPQ = \\angle TQP = \\tfrac{1}{2}(180^\\circ - \\theta) = 90^\\circ - \\tfrac{1}{2}\\theta\\).\n" +
        "- \\(\\angle OPT = 90^\\circ\\), so \\(\\angle OPQ = 90^\\circ - (90^\\circ - \\tfrac{1}{2}\\theta) = \\tfrac{1}{2}\\theta\\).\n" +
        "- Hence \\(\\angle PTQ = 2\\angle OPQ\\).",
      formula: {
        label: "Angle at the centre and angle between the tangents",
        latex: "\\angle POQ + \\angle PTQ = 180^\\circ, \\quad \\angle POT = 90^\\circ - \\tfrac{1}{2}\\angle PTQ",
      },
      authoredExample: {
        prompt: "TP and TQ are tangents from T to a circle with centre O, and \\(\\angle PTQ = 64^\\circ\\). Find \\(\\angle POQ\\), \\(\\angle POT\\) and \\(\\angle OPQ\\).",
        steps: [
          "\\(\\angle OPT = \\angle OQT = 90^\\circ\\) (tangent is perpendicular to the radius at the point of contact).",
          "In quadrilateral OPTQ: \\(\\angle POQ = 360^\\circ - 90^\\circ - 90^\\circ - 64^\\circ = 116^\\circ\\).",
          "OT bisects \\(\\angle PTQ\\), so \\(\\angle PTO = 32^\\circ\\) and \\(\\angle POT = 180^\\circ - 90^\\circ - 32^\\circ = 58^\\circ\\).",
          "\\(\\angle OPQ = \\tfrac{1}{2}\\angle PTQ = 32^\\circ\\).",
        ],
        answer: "\\(\\angle POQ = 116^\\circ\\), \\(\\angle POT = 58^\\circ\\), \\(\\angle OPQ = 32^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "TA and TB are tangents to a circle with centre O and \\(\\angle AOB = 138^\\circ\\). Find \\(\\angle ATB\\).",
        steps: [
          "\\(\\angle OAT = \\angle OBT = 90^\\circ\\), so \\(\\angle ATB = 180^\\circ - 138^\\circ\\).",
        ],
        answer: "\\(\\angle ATB = 42^\\circ\\)",
      },
      practiceSet: [
        {
          prompt: "PA and PB are tangents from P to a circle with centre O, and \\(\\angle OAB = 26^\\circ\\). Find \\(\\angle APB\\).",
          answer: "\\(\\angle APB = 2\\angle OAB = 52^\\circ\\).",
        },
        {
          prompt: "Tangents PA and PB from P to a circle with centre O meet at \\(90^\\circ\\). What kind of quadrilateral is OAPB?",
          answer: "A square. The angles at A, B and P are \\(90^\\circ\\), so the angle at O is \\(90^\\circ\\) too. OP bisects the right angle at P, so \\(\\angle APO = 45^\\circ\\) and triangle OAP is isosceles: PA = OA. With OA = OB and PA = PB, all four sides are equal.",
        },
      ],
      pyqExampleId: "67b9015f-5541-4fb2-bf3a-da82ae6a3890",
      traps: [
        {
          title: "Stopping at half the angle",
          body: "Half of the angle between the tangents is the angle at the OUTSIDE point. The angle at the centre between OT and a radius is 90° minus that half. Read which vertex the question names.",
        },
        {
          title: "Taking the angle at the centre equal to the angle between tangents",
          body: "They are not equal. They add to 180°, because the quadrilateral already holds two right angles.",
        },
        {
          title: "Using 180° for the quadrilateral",
          body: "The angles of a four-sided figure add to 360°, not 180°. Subtract both right angles and the known angle from 360°.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmci-circumscribed-quadrilateral",
      name: "A quadrilateral drawn round a circle",
      intuition:
        "When the four sides of a quadrilateral all touch a circle, each corner is an outside point with two tangents of equal length. Each side is built from two such pieces, so the pieces can be paired off between opposite sides.",
      definition:
        "- Let ABCD circumscribe a circle, touching AB, BC, CD, DA at P, Q, R, S.\n" +
        "- Tangents from each corner are equal: AP = AS, BP = BQ, CR = CQ, DR = DS.\n" +
        "- Add them: \\((AP + BP) + (CR + DR) = (AS + DS) + (BQ + CQ)\\), that is \\(AB + CD = AD + BC\\).\n" +
        "- **Parallelogram round a circle is a rhombus:** in a parallelogram AB = CD and AD = BC, so \\(2AB = 2AD\\), giving AB = AD. All four sides are then equal.\n" +
        "- **Opposite sides subtend supplementary angles at the centre:** join O to the corners and to P, Q, R, S. The two triangles at each corner are congruent (RHS), so the eight angles at O pair up: \\(\\angle AOP = \\angle AOS\\), \\(\\angle BOP = \\angle BOQ\\), \\(\\angle COQ = \\angle COR\\), \\(\\angle DOR = \\angle DOS\\).\n" +
        "- The eight angles make 360°, so \\(2(\\angle AOP + \\angle BOP + \\angle COR + \\angle DOR) = 360^\\circ\\), which gives \\(\\angle AOB + \\angle COD = 180^\\circ\\). In the same way \\(\\angle BOC + \\angle AOD = 180^\\circ\\).",
      formula: {
        label: "Sides of a quadrilateral circumscribing a circle",
        latex: "AB + CD = AD + BC",
      },
      authoredExample: {
        prompt: "A quadrilateral ABCD is drawn round a circle with AB = 9 cm, BC = 7.5 cm and CD = 6 cm. Find AD.",
        steps: [
          "Tangents from each corner are equal, so \\(AB + CD = AD + BC\\).",
          "\\(9 + 6 = AD + 7.5\\).",
          "\\(AD = 15 - 7.5\\).",
        ],
        answer: "\\(AD = 7.5\\) cm",
      },
      selfCheckExample: {
        prompt: "A circle is drawn inside quadrilateral PQRS, touching all four sides. PQ = 12 cm, QR = 10 cm and RS = 8 cm. Find SP.",
        steps: [
          "\\(PQ + RS = QR + SP\\), so \\(12 + 8 = 10 + SP\\).",
        ],
        answer: "\\(SP = 10\\) cm",
      },
      practiceSet: [
        {
          prompt: "A parallelogram is drawn round a circle and one of its sides is 6.4 cm. Find its perimeter.",
          answer: "It is a rhombus, so all sides are 6.4 cm and the perimeter is \\(4 \\times 6.4 = 25.6\\) cm.",
        },
        {
          prompt: "ABCD circumscribes a circle with centre O and \\(\\angle AOB = 107^\\circ\\). Find \\(\\angle COD\\).",
          answer: "Opposite sides subtend supplementary angles at the centre, so \\(\\angle COD = 180^\\circ - 107^\\circ = 73^\\circ\\).",
        },
      ],
      pyqExampleId: "a77eb6bf-759d-4813-bd64-8696975e6a51",
      traps: [
        {
          title: "Forgetting to name the points of contact",
          body: "The proof only works once each side is split at its point of contact. Write \"let the circle touch AB, BC, CD, DA at P, Q, R, S\" before the four tangent pairs.",
        },
        {
          title: "Pairing the wrong pieces",
          body: "AP pairs with AS because both start at A. Pairing AP with BP is wrong: they start at different corners and are usually unequal.",
        },
        {
          title: "Stopping at AB + CD = AD + BC in the rhombus proof",
          body: "That line is only the middle step. Use AB = CD and AD = BC of the parallelogram to reach AB = AD, then say all four sides are equal, so ABCD is a rhombus.",
        },
      ],
    },
  ],
};
