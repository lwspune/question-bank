import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_CI_TANGENTS_NOTE: SubtopicNote = {
  subtopicName: "Tangents and Intersecting Chords",
  title: "Tangents and Intersecting Chords",
  oneLineDefinition:
    "A tangent meets its radius at a right angle, two tangents from one point are equal, and lines crossing a circle obey one product rule, inside or outside.",
  whyItMatters:
    "Nine questions in the bank, five from the 2025 shifts and four from 2024, eight of them EASY. Six rest on two tangent facts (the right angle to the radius, and equal tangents from one point), and three on the product rule for chords and secants; each is two lines of working once you see which rule it is.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslcita-radius",
      name: "The tangent at right angles to the radius",
      intuition:
        "A tangent just grazes the circle, and at that point it is square to the radius. So the centre, the point of contact and the outside point always form a right triangle, with the line to the centre as its longest side.",
      definition:
        "- The tangent at a point is **perpendicular** to the radius at that point.\n" +
        "- From an outside point P at distance \\(OP\\) from the centre, the tangent length \\(t\\) satisfies \\(OP^2 = r^2 + t^2\\).\n" +
        "- Two tangents from P, with the two radii, make a kite of two equal right triangles: its area is \\(2 \\times \\frac{1}{2} r t = r t\\).\n" +
        "- **Fast route**: spot the triple (6-8-10, 5-12-13, 8-15-17, 7-24-25). When no triple fits, square, add or subtract, and take the root; an option may be a rounded value.",
      formula: {
        label: "Tangent length",
        latex: "OP^2 = r^2 + t^2 \\qquad \\text{kite area} = r\\,t",
        symbols: [
          { symbol: "\\(OP\\)", meaning: "distance from the centre to the outside point" },
          { symbol: "\\(t\\)", meaning: "length of the tangent from that point" },
        ],
      },
      authoredExample: {
        prompt: "A point is 13 cm from the centre of a circle of radius 5 cm. Find the length of the tangent from the point.",
        steps: [
          "The radius meets the tangent at a right angle, so the 13 cm line is the hypotenuse.",
          "\\(t = \\sqrt{13^2 - 5^2} = \\sqrt{144} = 12\\) cm.",
        ],
        answer: "12 cm",
      },
      selfCheckExample: {
        prompt: "A tangent 24 cm long is drawn to a circle of radius 7 cm. How far is the outside point from the centre?",
        steps: ["\\(OP = \\sqrt{7^2 + 24^2} = \\sqrt{625} = 25\\) cm."],
        answer: "25 cm",
      },
      practiceSet: [
        {
          prompt: "A point is 41 cm from the centre of a circle of radius 9 cm. How long is the tangent from it?",
          answer: "40 cm",
        },
        {
          prompt: "Two tangents are drawn to a circle of radius 6 cm from a point 10 cm from its centre. Find the area of the quadrilateral formed by the two tangents and the two radii.",
          answer: "48 sq cm",
          method: "Tangent 8 cm, area \\(6 \\times 8\\).",
        },
        {
          prompt: "A tangent of 21 cm is drawn to a circle of radius 20 cm. How far is the outside point from the centre?",
          answer: "29 cm",
        },
      ],
      pyqExampleId: "43cfdfb2-f118-436f-93a0-9f52cf84ce29",
      traps: [
        {
          title: "Adding the radius and the tangent",
          body:
            "The distance to the centre is not \\(r + t\\). The two meet at a right angle, so the distance is \\(\\sqrt{r^2 + t^2}\\): radius 5 and tangent 12 give 13, not 17.",
        },
        {
          title: "Halving the kite's area",
          body:
            "The quadrilateral made by two tangents and two radii is two right triangles, each \\(\\frac{1}{2} r t\\). Together they make \\(r t\\), not \\(\\frac{1}{2} r t\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslcita-pair",
      name: "Two tangents from one point",
      intuition:
        "Draw two tangents from the same outside point and the picture is symmetric about the line to the centre. So the two tangents are equal, and the angle between them and the angle at the centre fill a four-sided figure with two right angles.",
      definition:
        "- The two tangents from one outside point are **equal** in length.\n" +
        "- In the quadrilateral of the outside point, the two contact points and the centre, the angles at the contact points are \\(90^\\circ\\) each, so the **angle between the tangents** and the **angle at the centre** add to \\(180^\\circ\\).\n" +
        "- **Circle inside a triangle**: the tangent from each corner is semiperimeter minus the opposite side, \\(s - a\\). So the two tangent pieces on one side add up to that side.\n" +
        "- **Quadrilateral round a circle**: opposite sides add up equally, \\(AB + CD = BC + DA\\).",
      formula: {
        label: "Two tangents",
        latex: "\\angle P + \\angle O = 180^\\circ \\qquad \\text{corner tangent} = s - a \\qquad AB + CD = BC + DA",
        symbols: [{ symbol: "\\(s\\)", meaning: "half the triangle's perimeter" }],
      },
      authoredExample: {
        prompt: "Tangents at A and B to a circle with centre O meet at P, and \\(\\angle APB = 50^\\circ\\). Find \\(\\angle AOB\\).",
        steps: [
          "OA and OB meet the tangents at right angles.",
          "\\(\\angle AOB = 360^\\circ - 90^\\circ - 90^\\circ - 50^\\circ = 130^\\circ\\).",
          "Quick check: \\(130^\\circ + 50^\\circ = 180^\\circ\\).",
        ],
        answer: "\\(130^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "Radii OA and OB of a circle make an angle of \\(110^\\circ\\). The tangents at A and B meet at P. Find \\(\\angle APB\\).",
        steps: ["The two angles add to \\(180^\\circ\\).", "\\(\\angle APB = 180^\\circ - 110^\\circ = 70^\\circ\\)."],
        answer: "\\(70^\\circ\\)",
      },
      practiceSet: [
        {
          prompt: "A circle sits inside triangle ABC, touching all three sides. AB = 7 cm, BC = 8 cm and CA = 9 cm. How long is the tangent from A?",
          answer: "4 cm",
          method: "\\(s = 12\\), tangent from A \\(= s - BC = 12 - 8\\).",
        },
        {
          prompt: "Quadrilateral ABCD is drawn round a circle, its four sides touching it. AB = 6 cm, BC = 7 cm and CD = 8 cm. Find DA.",
          answer: "7 cm",
          method: "\\(6 + 8 = 7 + DA\\).",
        },
        {
          prompt: "The tangents from a point P to a circle of radius 4 cm meet at a right angle. How far is P from the centre?",
          answer: "\\(4\\sqrt{2}\\) cm",
          method: "The two radii and two tangents make a square of side 4.",
        },
      ],
      pyqExampleId: "977c7530-5ac5-4db0-aa3d-1c8e81092b93",
      traps: [
        {
          title: "Taking the angle between the tangents as the angle at the centre",
          body:
            "They are not equal: they add to \\(180^\\circ\\). A chord making \\(80^\\circ\\) at the centre has tangents at its ends meeting at \\(100^\\circ\\).",
        },
        {
          title: "Using the adjacent side for a corner tangent",
          body:
            "In a triangle with a circle inside, the tangent from a corner is the semiperimeter minus the side opposite that corner, not minus a side through it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslcita-product",
      name: "Chords crossing inside, and a secant with a tangent outside",
      intuition:
        "Wherever two lines through one point cut a circle, the two pieces on one line multiply to the same number as the two pieces on the other. A tangent is a line whose two pieces have come together, so it counts as its own length squared.",
      definition:
        "- **Chords crossing inside** at P: \\(AP \\times PB = CP \\times PD\\).\n" +
        "- **Two secants from an outside point** P: \\(PA \\times PB = PC \\times PD\\), each as outside piece times whole length.\n" +
        "- **A tangent and a secant from P**: \\(t^2 = PA \\times PB\\), the outside piece times the whole secant.\n" +
        "- Read what is asked: one piece, the whole chord, or the part of the secant inside the circle.",
      formula: {
        label: "The product rule",
        latex: "AP \\cdot PB = CP \\cdot PD \\qquad t^2 = PA \\cdot PB",
      },
      authoredExample: {
        prompt: "Chords PQ and RS of a circle cross at E. PE = 5 cm, EQ = 12 cm and RE = 6 cm. Find ES.",
        steps: [
          "\\(PE \\times EQ = RE \\times ES\\).",
          "\\(5 \\times 12 = 6 \\times ES\\), so \\(ES = 10\\) cm.",
        ],
        answer: "10 cm",
      },
      selfCheckExample: {
        prompt: "From a point P, a tangent of 10 cm is drawn to a circle, and a secant from P meets the circle first at A, 5 cm from P, then at B. How long is the chord AB?",
        steps: ["\\(10^2 = PA \\times PB\\), so \\(PB = \\frac{100}{5} = 20\\) cm.", "\\(AB = 20 - 5 = 15\\) cm."],
        answer: "15 cm",
      },
      practiceSet: [
        {
          prompt: "Two chords cross at E. One is cut into 4 cm and 9 cm, and the other is cut into two equal parts. How long is the other chord?",
          answer: "12 cm",
          method: "Each half is \\(\\sqrt{36} = 6\\).",
        },
        {
          prompt: "From a point P, one secant meets a circle at A and B with PA = 3 cm and PB = 12 cm. Another meets it at C and D with PC = 4 cm. Find PD.",
          answer: "9 cm",
        },
        {
          prompt: "From P, a tangent of 8 cm is drawn to a circle, and a secant from P is 16 cm long up to its far point on the circle. How far from P does the secant first meet the circle?",
          answer: "4 cm",
        },
      ],
      pyqExampleId: "0a507a30-8f8d-482f-83be-56488ce1988a",
      traps: [
        {
          title: "Using the chord inside the circle for the secant",
          body:
            "The tangent squared equals the outside piece times the WHOLE secant from the point, not the outside piece times the chord inside the circle.",
        },
        {
          title: "Answering one piece when the whole chord is asked",
          body:
            "The rule finds the missing piece. If the question asks for the whole chord, add the two pieces of that chord before matching the options.",
        },
      ],
    },
  ],
};
