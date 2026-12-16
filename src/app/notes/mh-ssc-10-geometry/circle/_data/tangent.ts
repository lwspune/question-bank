import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_CI_TANGENT_NOTE: SubtopicNote = {
  subtopicName: "Tangent and Secant to a Circle",
  title: "Tangent, Secant and the Tangent Theorem",
  oneLineDefinition:
    "A secant meets a circle in two points and a tangent in exactly one; the tangent at any point is perpendicular to the radius through that point, so most tangent problems become right triangle problems.",
  whyItMatters:
    "19 questions on this page. Eleven come from board papers between 2017 and 2026: a radius from a tangent length (2018, 2022), the angle at the centre between two radii (2017, 2025), a tangent at the end of a diameter drawn as a figure question (2024, 2026), the area of a triangle with its incircle (2019), and four items on secants from an outside point (2022, 2024, 2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssgci-tangent-theorem",
      name: "The tangent theorem and its right angle",
      intuition:
        "A tangent only grazes the circle. The radius to the point of contact stands at a right angle to it, so the centre, the point of contact and any outside point on the tangent make a right triangle.",
      definition:
        "- A **secant** meets the circle in two points. A **tangent** meets it in exactly one point, the **point of contact**.\n" +
        "- A line and a circle have at most two common points, so three points of a circle can never be collinear.\n" +
        "- **Tangent theorem:** the tangent at any point of a circle is perpendicular to the radius through the point of contact.\n" +
        "- **Converse:** a line perpendicular to a radius at its point on the circle is a tangent to the circle.\n" +
        "- So the radius, the tangent segment and the line joining the outside point to the centre make a **right triangle**. Use Pythagoras or a trigonometric ratio in it.\n" +
        "- The distance of the centre from a tangent is the radius, because the radius is the perpendicular segment.",
      formula: {
        label: "Tangent from P touching the circle with centre O at A",
        latex: "OA \\perp PA, \\qquad OP^2 = OA^2 + PA^2",
        symbols: [
          { symbol: "\\(O\\)", meaning: "the centre" },
          { symbol: "\\(A\\)", meaning: "the point of contact" },
          { symbol: "\\(P\\)", meaning: "the point outside the circle" },
        ],
      },
      authoredExample: {
        prompt:
          "Seg PA touches a circle with centre O at A. If \\(OP = 17\\) cm and \\(PA = 15\\) cm, find the radius of the circle.",
        steps: [
          "\\(\\angle OAP = 90^\\circ\\) ..... tangent theorem.",
          "In right angled \\(\\triangle OAP\\), \\(OA^2 = OP^2 - PA^2\\) ..... Pythagoras theorem.",
          "\\(OA^2 = 289 - 225 = 64\\), so \\(OA = 8\\).",
        ],
        answer: "The radius is 8 cm.",
      },
      selfCheckExample: {
        prompt:
          "The radius of a circle with centre O is 9 cm. A point P is \\(9\\sqrt{2}\\) cm from O, and seg PA touches the circle at A. Find PA and \\(\\angle OPA\\).",
        steps: [
          "\\(\\angle OAP = 90^\\circ\\) ..... tangent theorem.",
          "\\(PA^2 = OP^2 - OA^2 = 162 - 81 = 81\\), so \\(PA = 9\\) cm.",
          "\\(\\sin \\angle OPA = \\dfrac{OA}{OP} = \\dfrac{9}{9\\sqrt{2}} = \\dfrac{1}{\\sqrt{2}}\\), so \\(\\angle OPA = 45^\\circ\\).",
        ],
        answer: "PA = 9 cm and ∠OPA = 45°",
      },
      practiceSet: [
        { prompt: "The radius of a circle is 8 cm and a point is 10 cm from its centre. Find the length of the tangent segment from that point.", answer: "6 cm" },
        { prompt: "A tangent segment drawn from a point 25 cm from the centre of a circle is 24 cm long. Find the diameter of the circle.", answer: "Radius 7 cm, so the diameter is 14 cm" },
        { prompt: "What is the distance of the centre of a circle of radius 3.8 cm from a tangent to the circle?", answer: "3.8 cm, the radius" },
        { prompt: "Two parallel lines both touch a circle of radius 6.5 cm. How far apart are the lines?", answer: "13 cm, the diameter" },
      ],
      pyqExampleId: "a27ca239-f9ad-43d2-b33b-eb0702309bb1",
      traps: [
        {
          title: "No reason for the right angle",
          body: "The right angle is at the point of contact, between the radius and the tangent. Write 'tangent theorem' as its reason, or the step loses its mark.",
        },
        {
          title: "Subtracting in the wrong order",
          body: "The line from the outside point to the centre is the hypotenuse, the longest side. So radius squared = (distance to centre) squared minus (tangent length) squared, never the other way round.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgci-two-tangents",
      name: "Two tangents and the angle at the centre",
      intuition:
        "Two tangents from one point and the two radii to their points of contact make a quadrilateral with two right angles. The other two angles must share the remaining 180°.",
      definition:
        "- Tangents from P touch the circle with centre O at A and B.\n" +
        "- \\(\\angle OAP = \\angle OBP = 90^\\circ\\) ..... tangent theorem.\n" +
        "- The sum of the angles of a quadrilateral is \\(360^\\circ\\), so \\(\\angle APB + \\angle AOB = 180^\\circ\\).\n" +
        "- If the figure marks an angle outside the quadrilateral that makes a linear pair with \\(\\angle APB\\), find \\(\\angle APB\\) first.",
      formula: {
        label: "Angle between the tangents and angle at the centre",
        latex: "\\angle APB + \\angle AOB = 180^\\circ",
      },
      authoredExample: {
        prompt:
          "Tangents from P touch a circle with centre O at A and B. If \\(\\angle APB = 70^\\circ\\), find \\(\\angle AOB\\).",
        steps: [
          "\\(\\angle OAP = \\angle OBP = 90^\\circ\\) ..... tangent theorem.",
          "\\(\\angle APB + \\angle OAP + \\angle AOB + \\angle OBP = 360^\\circ\\) ..... sum of the angles of a quadrilateral.",
          "\\(70^\\circ + 90^\\circ + \\angle AOB + 90^\\circ = 360^\\circ\\), so \\(\\angle AOB = 110^\\circ\\).",
        ],
        answer: "∠AOB = 110°",
      },
      selfCheckExample: {
        prompt:
          "Tangents from P touch a circle with centre O at A and B, and \\(\\angle AOB = 115^\\circ\\). Find \\(\\angle APB\\).",
        steps: [
          "\\(\\angle OAP + \\angle OBP = 180^\\circ\\) ..... tangent theorem.",
          "\\(\\angle APB = 360^\\circ - 180^\\circ - 115^\\circ = 65^\\circ\\).",
        ],
        answer: "∠APB = 65°",
      },
      practiceSet: [
        { prompt: "Tangents from P touch a circle with centre O at A and B. If \\(\\angle APB = 48^\\circ\\), find \\(\\angle AOB\\).", answer: "132°" },
        { prompt: "A circle with centre O touches the arms of \\(\\angle XPY\\) at A and B, and \\(\\angle XPY = 64^\\circ\\). Find \\(\\angle AOB\\).", answer: "116°" },
        { prompt: "Tangents from P touch a circle with centre O at A and B, and \\(\\angle AOB = 90^\\circ\\). What kind of quadrilateral is OAPB?", answer: "A square: all four angles are 90° and the tangent segments equal the radii" },
      ],
      pyqExampleId: "ac47ad4e-2870-44b1-bdd9-29bcbea8151a",
      traps: [
        {
          title: "Taking the outer angle as the angle between the tangents",
          body: "Board 2017 marked the angle between tangent PA and the line extended beyond P. That angle and \\(\\angle APB\\) make a linear pair, so subtract it from 180° before using the quadrilateral.",
        },
        {
          title: "Adding only three angles",
          body: "OAPB has four angles. Put both right angles into the 360° sum, each with the reason 'tangent theorem'.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgci-tangent-diameter",
      name: "A tangent at the end of a diameter",
      intuition:
        "At the end A of a diameter AC, the tangent is perpendicular to AC. Any other point B on the circle sees the diameter at a right angle too. Two right angles, two different reasons.",
      definition:
        "- Diameter AC lies along radius OA, so the tangent AT at A gives \\(\\angle CAT = 90^\\circ\\) ..... tangent theorem.\n" +
        "- B is on the circle, so \\(\\angle ABC = 90^\\circ\\) ..... angle inscribed in a semicircle.\n" +
        "- So \\(\\angle CAT \\cong \\angle ABC\\), each \\(90^\\circ\\), but each needs its own reason.\n" +
        "- **Drawing the figure:** a circle with centre O, diameter AOC, chord AB, seg BC, and line AT touching the circle at A.",
      formula: {
        label: "Two right angles",
        latex: "\\angle CAT = 90^\\circ = \\angle ABC",
      },
      authoredExample: {
        prompt:
          "PQ is a diameter of a circle with centre O, and line PT touches the circle at P. R is a point on the circle with \\(\\angle RPQ = 35^\\circ\\). Find \\(\\angle TPQ\\), \\(\\angle PRQ\\) and \\(\\angle PQR\\).",
        steps: [
          "\\(\\angle TPQ = 90^\\circ\\) ..... tangent theorem, since diameter PQ lies along radius OP.",
          "\\(\\angle PRQ = 90^\\circ\\) ..... angle inscribed in a semicircle.",
          "In \\(\\triangle PRQ\\), \\(\\angle PQR = 180^\\circ - 90^\\circ - 35^\\circ = 55^\\circ\\).",
        ],
        answer: "∠TPQ = 90°, ∠PRQ = 90°, ∠PQR = 55°",
      },
      selfCheckExample: {
        prompt:
          "AB is a diameter of a circle and line BT touches the circle at B. C is a point on the circle with \\(\\angle BAC = 28^\\circ\\). Find \\(\\angle ABT\\), \\(\\angle ACB\\) and \\(\\angle ABC\\).",
        steps: [
          "\\(\\angle ABT = 90^\\circ\\) ..... tangent theorem.",
          "\\(\\angle ACB = 90^\\circ\\) ..... angle inscribed in a semicircle.",
          "\\(\\angle ABC = 180^\\circ - 90^\\circ - 28^\\circ = 62^\\circ\\).",
        ],
        answer: "∠ABT = 90°, ∠ACB = 90°, ∠ABC = 62°",
      },
      practiceSet: [
        { prompt: "What is the angle between a diameter of a circle and the tangent drawn at one end of it?", answer: "90°" },
        { prompt: "XY is a diameter of a circle and Z is any other point on the circle. Find \\(\\angle XZY\\).", answer: "90°, angle inscribed in a semicircle" },
        { prompt: "MN is a diameter of a circle, line NK touches the circle at N, and L is on the circle with \\(\\angle LMN = 50^\\circ\\). Find \\(\\angle MNL\\).", answer: "40°" },
      ],
      pyqExampleId: "cd5cd73b-d84e-4d56-a047-17fbb2bd4402",
      traps: [
        {
          title: "One reason for both right angles",
          body: "\\(\\angle CAT\\) is 90° by the tangent theorem; \\(\\angle ABC\\) is 90° because it is inscribed in a semicircle. Board 2024 and 2026 asked for both with reasons.",
        },
        {
          title: "Skipping the figure",
          body: "Part (a) of these items asks you to draw the figure from the words. Label the centre, both ends of the diameter, the point on the circle and the tangent, or that mark is lost.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgci-secant-outside",
      name: "A tangent and a secant from an outside point",
      intuition:
        "From a point outside, a tangent touches the circle once and a secant cuts it twice. The tangent length squared equals the product of the secant's two distances, and the angle between two secants is half the difference of the arcs they cut off.",
      definition:
        "- Seg PS touches the circle at S. A secant from P cuts the circle at Q and R, with P-Q-R.\n" +
        "- **Tangent secant segments theorem:** \\(PS^2 = PQ \\times PR\\), where \\(PR = PQ + QR\\).\n" +
        "- Two secants from a point outside the circle: the angle between them is **half the difference** of the measures of the two arcs intercepted, the far arc minus the near arc.\n" +
        "- Both results are proved on the chords and tangents page; here, apply them.",
      formula: {
        label: "From an outside point P",
        latex: "PS^2 = PQ \\times PR, \\qquad \\angle P = \\tfrac{1}{2}\\left[m(\\text{far arc}) - m(\\text{near arc})\\right]",
      },
      authoredExample: {
        prompt:
          "Seg PT touches a circle at T. A secant from P meets the circle at A and B with P-A-B. If \\(PA = 4\\) and \\(AB = 12\\), find PT.",
        steps: [
          "\\(PB = PA + AB = 4 + 12 = 16\\).",
          "\\(PT^2 = PA \\times PB\\) ..... tangent secant segments theorem.",
          "\\(PT^2 = 4 \\times 16 = 64\\), so \\(PT = 8\\).",
        ],
        answer: "PT = 8",
      },
      selfCheckExample: {
        prompt:
          "Two secants from a point M outside a circle cut off a far arc of \\(110^\\circ\\) and a near arc of \\(30^\\circ\\). Find the angle at M.",
        steps: [
          "\\(\\angle M = \\dfrac{1}{2}\\left[110^\\circ - 30^\\circ\\right]\\).",
          "\\(= \\dfrac{1}{2} \\times 80^\\circ = 40^\\circ\\).",
        ],
        answer: "40°",
      },
      practiceSet: [
        { prompt: "Seg PT = 12 touches a circle at T. A secant from P meets the circle at A and B with P-A-B and \\(PA = 9\\). Find PB and AB.", answer: "PB = 16, AB = 7" },
        { prompt: "Two secants from E cut off arcs of \\(150^\\circ\\) and \\(50^\\circ\\). Find the angle at E.", answer: "50°" },
        { prompt: "A tangent segment from P is 15 long and a secant from P meets the circle first at a point 9 from P. How long is the whole secant from P to its far point?", answer: "25" },
      ],
      pyqExampleId: "cfc38429-5607-44cf-b990-8a8659f2d3ba",
      traps: [
        {
          title: "Multiplying by the chord instead of the whole secant",
          body: "The product is PQ × PR, both measured from P. Using the chord QR in place of PR gives a wrong tangent length.",
        },
        {
          title: "Half the sum used outside the circle",
          body: "Half the sum is for chords meeting inside the circle; for a point outside it is half the difference. The board has set arcs of the same sizes with the point inside (2025) and outside (2024, 2026), so read the figure first.",
        },
      ],
    },
  ],
};
