import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_CI_EXTERNAL_NOTE: SubtopicNote = {
  subtopicName: "Number of Tangents from an External Point",
  title: "Tangents from an External Point: How Many, Equal Lengths and the Angles",
  oneLineDefinition:
    "From a point outside a circle exactly two tangents can be drawn, they are equal in length, and the line from the point to the centre halves the angle between them.",
  whyItMatters:
    "9 questions, eight of them MCQs. Every year from 2024 to 2026 set a one-line MCQ on the two equal tangents from an outside point or on how many tangents there are, and 2024 and 2025 asked how many common tangents two touching or two intersecting circles have. The angle questions came in 2024 (a tangent's length from the angle between tangents), 2025 (an angle at the centre) and 2026 (the angle between tangents from the angle between radii). The one written answer, in 2026, used equal tangents to find a side of a triangle with a circle inside it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btmci-count-tangents",
      name: "How many tangents: one circle and two circles",
      intuition:
        "Hold a point and swing a ruler around it. Inside the circle, every line through the point cuts the circle twice, so no line just touches it. On the circle, only one line touches. Outside, the ruler touches the circle in two positions, one on each side.",
      definition:
        "- From a point **inside** the circle: **no** tangent.\n" +
        "- From a point **on** the circle: **one and only one** tangent.\n" +
        "- From a point **outside** the circle: **exactly two** tangents.\n" +
        "- A **common tangent** of two circles touches both of them.\n" +
        "- The present NCERT Class 10 book does not teach common tangents, but the Bihar paper asked them in 2024 and 2025. Learn the counts in the table: they depend only on how the two circles sit.",
      table: {
        columns: ["Where the point or the circles are", "Number of tangents", "Why"],
        rows: [
          {
            cells: ["Point inside the circle", "0", "Every line through it cuts the circle twice"],
          },
          {
            cells: ["Point on the circle", "1", "Only one line touches at that point"],
          },
          {
            cells: ["Point outside the circle", "2", "One tangent on each side of the line to the centre"],
            noteAmber: "Board 2026 asked this as an MCQ.",
            pyqExampleId: "8a27ab11-1d13-4c3c-9178-87df84212dca",
          },
          {
            cells: ["Two circles apart, each outside the other", "4 common tangents", "Two direct and two crossing between the circles"],
          },
          {
            cells: ["Two circles touching from outside", "3 common tangents", "Two direct and one at the point where they touch"],
            noteAmber: "Board 2024 asked this as an MCQ.",
            pyqExampleId: "ce6fad2d-d4f0-4966-9850-c9ef4395d7d9",
          },
          {
            cells: ["Two circles cutting at two points", "2 common tangents", "Both are direct tangents"],
            noteAmber: "Board 2025 asked this as an MCQ.",
            pyqExampleId: "80e074f4-0559-47e7-94d4-b2ed0508f7c5",
          },
          {
            cells: ["Two circles touching from inside", "1 common tangent", "Only the tangent at the point of touching"],
          },
        ],
      },
      pyqExampleId: "8a27ab11-1d13-4c3c-9178-87df84212dca",
      practiceSet: [
        {
          prompt: "A circle has radius 6 cm. How many tangents can be drawn to it from a point 4 cm from its centre?",
          answer: "None, because the point is inside the circle.",
        },
        {
          prompt: "Two circles do not meet, and neither lies inside the other. How many common tangents do they have?",
          answer: "Four.",
        },
      ],
      traps: [
        {
          title: "Answering infinitely many",
          body: "A circle as a whole has infinitely many tangents, one at each of its points. From one outside point there are only two. Read whether the question fixes the point.",
        },
        {
          title: "Mixing up touching and cutting circles",
          body: "Circles that touch from outside have 3 common tangents, because the tangent at the touching point is extra. Circles that cut each other at two points have only 2.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmci-equal-tangents",
      name: "The two tangents are equal",
      intuition:
        "Join the centre to the outside point and to both points of contact. You get two right triangles with the same hypotenuse and equal radii. They are mirror images, so the two tangents have the same length. Every corner of a figure drawn round a circle is such an outside point.",
      definition:
        "- **Theorem 10.2:** the lengths of the tangents drawn from an external point to a circle are equal.\n" +
        "- **Given:** a circle with centre O, a point P outside it, tangents PQ and PR touching at Q and R. **To prove:** PQ = PR.\n" +
        "- **Construction:** join OP, OQ and OR.\n" +
        "- **Proof:** \\(\\angle OQP = \\angle ORP = 90^\\circ\\) (radius is perpendicular to the tangent). OQ = OR (radii) and OP = OP (common).\n" +
        "- So \\(\\triangle OQP \\cong \\triangle ORP\\) (RHS), and PQ = PR (CPCT).\n" +
        "- **Circle inside a figure:** when a circle touches every side, the two tangent pieces from each corner are equal. Split each side into its two pieces and match them corner by corner.\n" +
        "- For a quadrilateral ABCD drawn round a circle this gives \\(AB + CD = AD + BC\\).",
      formula: {
        label: "Tangents from the same outside point",
        latex: "PQ = PR",
      },
      authoredExample: {
        prompt: "A quadrilateral ABCD is drawn so that each of its sides touches a circle. AB = 9 cm, BC = 12 cm and CD = 14 cm. Find AD.",
        steps: [
          "Let the circle touch AB, BC, CD and DA at P, Q, R and S.",
          "Tangents from one outside point are equal: AP = AS, BP = BQ, CR = CQ, DR = DS.",
          "Adding, AB + CD = (AP + BP) + (CR + DR) = AS + BQ + CQ + DS = AD + BC.",
          "So \\(9 + 14 = AD + 12\\), which gives AD = 11 cm.",
        ],
        answer: "AD = 11 cm",
      },
      selfCheckExample: {
        prompt: "PA and PB are tangents from P to a circle, PA = 6.5 cm and \\(\\angle APB = 60^\\circ\\). Find AB.",
        steps: [
          "PA = PB, so triangle PAB is isosceles and \\(\\angle PAB = \\angle PBA = \\tfrac{1}{2}(180^\\circ - 60^\\circ) = 60^\\circ\\).",
          "All three angles are \\(60^\\circ\\), so the triangle is equilateral.",
        ],
        answer: "AB = 6.5 cm",
      },
      practiceSet: [
        {
          prompt: "From a point P, tangents PA and PB are drawn to a circle with \\(PA = (4x - 3)\\) cm and \\(PB = (2x + 9)\\) cm. Find \\(x\\) and the length of each tangent.",
          answer: "\\(4x - 3 = 2x + 9\\), so \\(2x = 12\\), \\(x = 6\\) and each tangent is 21 cm.",
        },
        {
          prompt: "PA and PB are the tangents from P to a circle. Why is triangle PAB isosceles?",
          answer: "Because PA = PB: tangents from an outside point are equal.",
        },
      ],
      pyqExampleId: "66412c3b-b52c-4637-8773-c8b632c6f448",
      traps: [
        {
          title: "SAS instead of RHS",
          body: "The equal parts are a right angle, the hypotenuse OP and a side OQ = OR. The right angle is not between the two sides, so the rule is RHS, not SAS.",
        },
        {
          title: "No construction line",
          body: "Write \"Join OP, OQ and OR\" first. Without those segments there are no triangles to compare, and the step carries a mark.",
        },
        {
          title: "Matching pieces from different corners",
          body: "Only the two pieces from the SAME corner are equal. A piece from corner A is not equal to a piece from corner B; subtract to find the other piece of a side, then move to the next corner.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmci-tangent-angles",
      name: "Angles made by two tangents",
      intuition:
        "Join the centre O to the points of contact A and B, and look at the shape OAPB, where P is the outside point. It is a quadrilateral, and two of its corners, A and B, are right angles. The four angles make 360°, so the angle between the tangents and the angle between the radii share the remaining 180°. The line to the centre cuts the figure into two equal halves.",
      definition:
        "- Let PA and PB be tangents from P to a circle with centre O.\n" +
        "- \\(\\angle OAP = \\angle OBP = 90^\\circ\\), so in quadrilateral OAPB: \\(\\angle AOB + \\angle APB = 360^\\circ - 180^\\circ = 180^\\circ\\).\n" +
        "- OP bisects \\(\\angle APB\\), so \\(\\angle APO = \\tfrac{1}{2}\\angle APB\\).\n" +
        "- In right \\(\\triangle OAP\\): \\(\\angle POA = 90^\\circ - \\angle APO\\).\n" +
        "- Tangent length from the angle: \\(\\tan(\\angle APO) = \\dfrac{OA}{PA}\\), so \\(PA = \\dfrac{r}{\\tan(\\angle APO)}\\).",
      formula: {
        label: "Angle between radii and angle between tangents",
        latex: "\\angle AOB + \\angle APB = 180^\\circ",
        symbols: [
          { symbol: "\\(\\angle AOB\\)", meaning: "angle between the two radii to the points of contact" },
          { symbol: "\\(\\angle APB\\)", meaning: "angle between the two tangents at the outside point" },
        ],
      },
      authoredExample: {
        prompt: "PA and PB are tangents from P to a circle with centre O, and \\(\\angle APB = 64^\\circ\\). Find \\(\\angle POA\\).",
        steps: [
          "OP bisects the angle between the tangents, so \\(\\angle APO = 32^\\circ\\).",
          "\\(\\angle OAP = 90^\\circ\\) (radius is perpendicular to the tangent).",
          "In \\(\\triangle OAP\\): \\(\\angle POA = 180^\\circ - 90^\\circ - 32^\\circ\\).",
        ],
        answer: "\\(\\angle POA = 58^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "Two tangents to a circle of radius \\(4\\sqrt{3}\\) cm meet at P and make \\(60^\\circ\\) with each other. Find the length of each tangent.",
        steps: [
          "OP bisects the \\(60^\\circ\\) angle, so \\(\\angle APO = 30^\\circ\\), and \\(\\angle OAP = 90^\\circ\\).",
          "\\(\\tan 30^\\circ = \\dfrac{OA}{PA}\\), so \\(PA = \\dfrac{4\\sqrt{3}}{1/\\sqrt{3}} = 4\\sqrt{3} \\times \\sqrt{3} = 12\\) cm.",
        ],
        answer: "12 cm",
      },
      practiceSet: [
        {
          prompt: "Two tangents to a circle of radius 6 cm meet at right angles. Find the length of each tangent.",
          answer: "OAPB has four right angles and OA = OB, so it is a square and each tangent is 6 cm.",
        },
        {
          prompt: "PA and PB are tangents to a circle with centre O and \\(\\angle APB = 72^\\circ\\). Find \\(\\angle OPA\\).",
          answer: "\\(\\angle OPA = \\tfrac{1}{2} \\times 72^\\circ = 36^\\circ\\)",
        },
        {
          prompt: "PA and PB are tangents to a circle with centre O and \\(\\angle POA = 62^\\circ\\). Find \\(\\angle APB\\).",
          answer: "\\(\\angle APO = 90^\\circ - 62^\\circ = 28^\\circ\\), so \\(\\angle APB = 56^\\circ\\).",
        },
      ],
      pyqExampleId: "49135445-6c93-4934-bb4b-5ea5c82a513a",
      traps: [
        {
          title: "Using 360° minus only one angle",
          body: "The four angles of OAPB make 360°, and two of them are right angles. Take away both right angles and the given angle; forgetting one right angle gives an answer 90° too big.",
        },
        {
          title: "Half the angle at the wrong vertex",
          body: "Half the angle between the tangents is the angle at P. The angle at the centre, \\(\\angle POA\\), is 90° minus that half. Read which vertex the question names.",
        },
        {
          title: "sin in place of tan for the tangent's length",
          body: "In triangle OAP the radius is opposite the angle at P and the tangent is next to it. That pair is tan, not sin; sin would bring in OP.",
        },
      ],
    },
  ],
};
