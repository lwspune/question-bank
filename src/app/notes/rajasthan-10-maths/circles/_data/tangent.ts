import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_CI_TANGENT_NOTE: SubtopicNote = {
  subtopicName: "Tangent to a Circle",
  title: "Tangent to a Circle: Point of Contact, the Right Angle and Concentric Circles",
  oneLineDefinition:
    "A tangent touches a circle at exactly one point, the point of contact, and it is at right angles to the radius drawn to that point.",
  whyItMatters:
    "6 questions, from the papers of 2023, 2024 and 2026. Four are one-mark parts: two blanks in 2023 (how many tangents at a point on the circle, the name of the common point), the 2024 MCQ on tangents at the two ends of a diameter, and the 2026 blank on the angle between tangent and radius. The two written ones are on concentric circles: the length of the chord in 2024 and the proof that the chord is bisected in 2026.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtmci-touching-line",
      name: "Lines and a circle: secant, tangent, point of contact",
      intuition:
        "Hold a ruler near a coin. Far away it does not meet the coin at all. Pushed in, it crosses the coin at two places. In between there is one position where the ruler just grazes the edge at a single spot. That grazing line is the tangent.",
      definition:
        "- A line can meet a circle in **no point**, in **two points**, or in **one point only**.\n" +
        "- A line meeting the circle in two points is a **secant**.\n" +
        "- A line meeting the circle in exactly one point is a **tangent**, and that shared point is the **point of contact**.\n" +
        "- NCERT calls the tangent a special case of the secant: the case where the two ends of the chord come together.\n" +
        "- Through a point **on** the circle there is **one and only one** tangent.",
      table: {
        columns: ["Line", "Points shared with the circle", "Board words to use"],
        rows: [
          {
            cells: ["Non-intersecting line", "None", "Does not meet the circle"],
          },
          {
            cells: ["Secant", "Two", "Cuts the circle at two points"],
          },
          {
            cells: ["Tangent", "Exactly one", "Touches the circle"],
          },
          {
            cells: ["Point of contact", "The single shared point", "Where the tangent touches the circle"],
            noteAmber: "Board 2023 set the name of this point as a fill in the blank.",
            pyqExampleId: "e73789ad-f8fb-4920-9ea4-6c122a5af06d",
          },
          {
            cells: ["Tangent at a point on the circle", "One and only one such line", "Exactly one tangent at each point"],
            noteAmber: "Board 2023 asked how many tangents pass through a point on the circle.",
            pyqExampleId: "c7d31da9-9ec0-4615-9a4b-bd8b8d66e3ad",
          },
        ],
      },
      pyqExampleId: "e73789ad-f8fb-4920-9ea4-6c122a5af06d",
      practiceSet: [
        {
          prompt: "Fill in the blank: a line that cuts a circle at two distinct points is called a ________.",
          answer: "secant",
        },
        {
          prompt: "True or false: a tangent and a circle have two common points.",
          answer: "False. A tangent and its circle share exactly one point, the point of contact.",
        },
      ],
      traps: [
        {
          title: "Writing \"two\" for tangents at a point on the circle",
          body: "Two tangents come from a point OUTSIDE the circle. At a point lying ON the circle only one tangent can be drawn.",
        },
        {
          title: "Calling the point of contact the centre",
          body: "The centre is inside the circle. The point of contact is on the circle, where the tangent touches it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmci-radius-perpendicular",
      name: "Tangent perpendicular to the radius",
      intuition:
        "Every point of the tangent except the point of contact lies outside the circle, so it is farther from the centre than the radius. The radius is therefore the shortest way from the centre to the tangent, and the shortest way to a line always meets it square.",
      definition:
        "- **Theorem 10.1:** the tangent at any point of a circle is **perpendicular** to the radius through the point of contact.\n" +
        "- Outline: let line XY touch the circle with centre O at P. Take any other point Q on XY.\n" +
        "- Q is outside the circle, so OQ > OP. This is true for every point of XY other than P.\n" +
        "- So OP is the shortest distance from O to XY, and the shortest segment to a line is perpendicular to it. Hence \\(OP \\perp XY\\).\n" +
        "- Draw a line square to the tangent at its point of contact and it runs through the centre. NCERT names it the **normal**.\n" +
        "- **Tangents at the two ends of a diameter:** both are perpendicular to the same diameter, so they are **parallel**.",
      formula: {
        label: "Radius at the point of contact",
        latex: "OP \\perp XY",
        symbols: [
          { symbol: "\\(O\\)", meaning: "centre of the circle" },
          { symbol: "\\(P\\)", meaning: "point of contact" },
          { symbol: "\\(XY\\)", meaning: "the tangent line" },
        ],
      },
      authoredExample: {
        prompt: "AB is a diameter of a circle with centre O. Lines l and m are the tangents at A and B. Show that l is parallel to m.",
        steps: [
          "OA is a radius and l is the tangent at A, so \\(\\angle(l, AB) = 90^\\circ\\) (tangent is perpendicular to the radius at the point of contact).",
          "OB is a radius and m is the tangent at B, so \\(\\angle(m, AB) = 90^\\circ\\) for the same reason.",
          "The line AB cuts l and m, and the two alternate angles it makes are both \\(90^\\circ\\), so they are equal.",
          "When alternate angles are equal, the lines are parallel.",
        ],
        answer: "\\(l \\parallel m\\)",
      },
      selfCheckExample: {
        prompt: "XY touches a circle with centre O at P, and Q is a point on XY with \\(\\angle POQ = 61^\\circ\\). Find \\(\\angle PQO\\).",
        steps: [
          "\\(\\angle OPQ = 90^\\circ\\) (tangent is perpendicular to the radius at the point of contact).",
          "\\(\\angle PQO = 180^\\circ - 90^\\circ - 61^\\circ\\).",
        ],
        answer: "\\(\\angle PQO = 29^\\circ\\)",
      },
      practiceSet: [
        {
          prompt: "Fill in the blank: the line through the point of contact that is perpendicular to the tangent passes through the ________ of the circle.",
          answer: "centre",
        },
        {
          prompt: "Two tangents of a circle are parallel to each other. What is the segment joining their points of contact?",
          answer: "A diameter: both radii to the points of contact are perpendicular to the same direction, so they lie on one straight line through the centre.",
        },
      ],
      pyqExampleId: "3bcec468-6ef8-4337-9f27-5c44e22596fc",
      traps: [
        {
          title: "Answering \"perpendicular\" for tangents at the ends of a diameter",
          body: "Each tangent is perpendicular to the DIAMETER, not to the other tangent. Two lines both at right angles to one line are parallel to each other.",
        },
        {
          title: "A right angle with no reason",
          body: "In a written proof put the reason in brackets each time: tangent is perpendicular to the radius at the point of contact. Writing only 90° loses that step.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmci-concentric",
      name: "Concentric circles: the chord that touches the inner circle",
      intuition:
        "Two circles share a centre. A chord of the outer circle that just grazes the inner circle is a tangent to the inner one. The inner radius meets it at a right angle, and a perpendicular from the centre cuts any chord in half. So the point of contact is the middle of the chord.",
      definition:
        "- Let O be the common centre and let chord AB of the larger circle touch the smaller circle at P.\n" +
        "- AB is a tangent to the smaller circle at P and OP is its radius, so \\(OP \\perp AB\\) (Theorem 10.1).\n" +
        "- OP is also the perpendicular from the centre of the larger circle to its chord AB, so it bisects AB: \\(AP = PB\\).\n" +
        "- In right triangle OPA, OA = R (larger radius) is the hypotenuse and OP = r (smaller radius).\n" +
        "- So \\(AP = \\sqrt{R^2 - r^2}\\) and the chord is twice that.",
      formula: {
        label: "Chord of the larger circle",
        latex: "AB = 2\\sqrt{R^2 - r^2}",
        symbols: [
          { symbol: "\\(R\\)", meaning: "radius of the larger circle" },
          { symbol: "\\(r\\)", meaning: "radius of the smaller circle" },
        ],
      },
      authoredExample: {
        prompt: "Two concentric circles have radii 29 cm and 20 cm. Find the length of the chord of the larger circle which touches the smaller circle.",
        steps: [
          "Let chord AB touch the smaller circle at P. Then \\(OP \\perp AB\\) (tangent is perpendicular to the radius at the point of contact).",
          "The perpendicular from the centre bisects the chord, so \\(AB = 2AP\\).",
          "In right \\(\\triangle OPA\\): \\(AP^2 = OA^2 - OP^2 = 29^2 - 20^2 = 841 - 400 = 441\\), so \\(AP = 21\\) cm.",
          "\\(AB = 2 \\times 21\\).",
        ],
        answer: "\\(AB = 42\\) cm",
      },
      selfCheckExample: {
        prompt: "Two circles with the same centre have radii 41 cm and 9 cm. How long is the outer circle's chord that grazes the inner circle?",
        steps: [
          "Half the chord \\(= \\sqrt{41^2 - 9^2} = \\sqrt{1681 - 81} = \\sqrt{1600} = 40\\) cm.",
          "Chord \\(= 2 \\times 40\\).",
        ],
        answer: "80 cm",
      },
      practiceSet: [
        {
          prompt: "Concentric circles have radii 10 cm and 6 cm. Find the length of the chord of the larger circle which touches the smaller circle.",
          answer: "Half chord \\(= \\sqrt{100 - 36} = 8\\) cm, so the chord is 16 cm.",
        },
        {
          prompt: "In a circle of radius 65 cm, a chord of length 66 cm just grazes an inner circle with the same centre. What is the inner radius?",
          answer: "Half chord 33 cm, so \\(r = \\sqrt{65^2 - 33^2} = \\sqrt{4225 - 1089} = \\sqrt{3136} = 56\\) cm.",
        },
      ],
      pyqExampleId: "dd4c829d-c880-4d32-b66b-cbc8681f73b1",
      traps: [
        {
          title: "Stopping at half the chord",
          body: "Pythagoras gives AP, which is only half of AB. Write \\(AB = 2AP\\) as a step and double the value.",
        },
        {
          title: "Proving the bisection with one reason only",
          body: "The proof needs two facts in a row: OP is perpendicular to AB because AB is a tangent to the small circle, and a perpendicular from the centre bisects a chord of the large circle. Leave out either and the proof is incomplete.",
        },
        {
          title: "Taking the smaller radius as the hypotenuse",
          body: "The right angle is at P, where the small radius meets the chord. So the hypotenuse is the LARGER radius: square both radii and take the small square away from the big one.",
        },
      ],
    },
  ],
};
