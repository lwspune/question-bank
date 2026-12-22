import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_CI_TANGENT_NOTE: SubtopicNote = {
  subtopicName: "Tangent to a Circle",
  title: "Tangent to a Circle: Secant, Point of Contact and the Right Angle",
  oneLineDefinition:
    "A tangent meets a circle at one point only, the point of contact, and the radius drawn to that point makes a right angle with it.",
  whyItMatters:
    "15 questions, from the papers of 2023 to 2026. Nine are one-mark parts: define a secant or the point of contact, fill a blank, judge a true or false statement, and an MCQ on how many tangents a circle has. The six written ones find the radius from a tangent length (2023, 2024 and 2026), find the chord of the larger of two concentric circles (2025 and 2026), and prove that the tangents at the two ends of a diameter are parallel (2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtmci-line-and-circle",
      name: "Secant, tangent and point of contact",
      intuition:
        "Slide a straight line across a circle. At first it misses the circle. Then it cuts the circle at two points. Just before it leaves, the two points come together into one. These three positions give the three words the board asks for.",
      definition:
        "- A line with **no common point** with the circle is a **non-intersecting line**.\n" +
        "- A line that meets the circle in **two distinct points** is a **secant**.\n" +
        "- A line that meets the circle in **exactly one point** is a **tangent**. That common point is the **point of contact**, and the tangent is said to touch the circle there.\n" +
        "- The book calls a tangent a special case of a secant: the one you get when the two end points of its chord come together.\n" +
        "- At any one point of a circle there is **one and only one** tangent. A circle has infinitely many points, so it has **infinitely many** tangents.",
      table: {
        columns: ["Word", "What it means", "Common points with the circle"],
        rows: [
          {
            cells: [
              "Non-intersecting line",
              "A line that does not meet the circle at all",
              "None",
            ],
          },
          {
            cells: [
              "Secant",
              "A line that cuts the circle in two distinct points",
              "Two",
            ],
            noteAmber: "Board 2024 asked you to define it; Board 2025 set it as a fill in the blank.",
            pyqExampleId: "7e562298-32d6-41be-bcc2-c026ae2572d6",
          },
          {
            cells: [
              "Tangent",
              "A line that touches the circle at a single point",
              "One",
            ],
            noteAmber: "Board 2026 asked how many points a tangent shares with the circle.",
            pyqExampleId: "6d8f1933-e3a3-46f2-8527-9ed90f109a8c",
          },
          {
            cells: [
              "Point of contact",
              "The one point that the tangent and the circle share",
              "It is that single common point",
            ],
            noteAmber: "Board 2023 and 2024 both asked for this name or its meaning.",
            pyqExampleId: "eaa2024c-d100-4977-8420-16a8acca9e6a",
          },
          {
            cells: [
              "Tangents of a whole circle",
              "One tangent at each point, and the circle has endless points",
              "Infinitely many tangents in all",
            ],
            noteAmber: "Board 2025 asked this as an MCQ.",
            pyqExampleId: "199128ce-d1e3-410d-89ef-64c26e829280",
          },
        ],
      },
      pyqExampleId: "6d8f1933-e3a3-46f2-8527-9ed90f109a8c",
      practiceSet: [
        {
          prompt: "Fill in the blank: a line that has no common point with a circle is called a ________ line.",
          answer: "non-intersecting",
        },
        {
          prompt: "True or false: at a given point of a circle, two different tangents can be drawn.",
          answer: "False. There is one and only one tangent at each point of a circle.",
        },
      ],
      traps: [
        {
          title: "Calling a tangent a secant",
          body: "A secant cuts the circle at two points; a tangent touches it at one. The book says a tangent is the special case of a secant when its two points meet, but the plain statement \"a tangent is a secant\" is false.",
        },
        {
          title: "Answering one or two for a whole circle",
          body: "Only one tangent passes through a given point ON the circle, but the question \"how many tangents can a circle have?\" is about every point of it. The answer is infinitely many.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmci-radius-right-angle",
      name: "The radius meets the tangent at a right angle",
      intuition:
        "The point of contact is the only point of the tangent that is on the circle. Every other point of the tangent is outside, so it is farther from the centre than the radius. That makes the radius the shortest path from the centre to the tangent, and the shortest path to a line is the perpendicular one.",
      definition:
        "- **Theorem:** the tangent at any point of a circle is **perpendicular** to the radius through the point of contact.\n" +
        "- Proof outline: let XY touch the circle with centre O at P.\n" +
        "- Take any other point Q on XY. Q lies outside the circle, so OQ is longer than the radius OP.\n" +
        "- So OP is the shortest of all the segments from O to the points of XY.\n" +
        "- The shortest segment from a point to a line is perpendicular to it, so \\(OP \\perp XY\\).\n" +
        "- The line through the point of contact at right angles to the tangent passes through the centre. It is sometimes called the **normal** at that point.\n" +
        "- Use it in a proof as: \\(\\angle OPX = 90^\\circ\\) (tangent is perpendicular to the radius at the point of contact).",
      formula: {
        label: "Radius and tangent",
        latex: "OP \\perp XY \\text{ at the point of contact } P",
      },
      authoredExample: {
        prompt: "PT is the tangent at P to a circle with centre O. If \\(\\angle POT = 52^\\circ\\), find \\(\\angle PTO\\).",
        steps: [
          "\\(\\angle OPT = 90^\\circ\\) (tangent is perpendicular to the radius at the point of contact).",
          "In \\(\\triangle OPT\\): \\(\\angle PTO = 180^\\circ - 90^\\circ - 52^\\circ\\).",
        ],
        answer: "\\(\\angle PTO = 38^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "OA is a radius of a circle with centre O and AB is the tangent at A. If \\(\\angle OBA = 27^\\circ\\), find \\(\\angle AOB\\).",
        steps: [
          "\\(\\angle OAB = 90^\\circ\\), because the tangent is perpendicular to the radius OA.",
          "\\(\\angle AOB = 180^\\circ - 90^\\circ - 27^\\circ\\).",
        ],
        answer: "\\(\\angle AOB = 63^\\circ\\)",
      },
      practiceSet: [
        {
          prompt: "Two tangents of a circle are parallel. What can you say about the segment joining their points of contact?",
          answer: "It passes through the centre, so it is a diameter. Both radii are perpendicular to the same direction, so they lie on one line.",
        },
        {
          prompt: "A line is drawn at right angles to a tangent at its point of contact. Through which point of the circle must it pass?",
          answer: "Through the centre of the circle.",
        },
      ],
      pyqExampleId: "6bff2617-7aec-49c2-9f64-3cd047159c40",
      traps: [
        {
          title: "Writing 90° with no reason",
          body: "In a proof, every right angle at a point of contact needs its reason written beside it: the tangent is perpendicular to the radius at the point of contact. A bare \\(90^\\circ\\) loses the step mark.",
        },
        {
          title: "Saying the lines are parallel without the angle pair",
          body: "To show two tangents are parallel, name the angles the diameter makes with them, say they are alternate angles and that they are equal. Then conclude the lines are parallel.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmci-pythagoras-length",
      name: "Radius or tangent length from Pythagoras",
      intuition:
        "Join the centre to the outside point and to the point of contact. The radius and the tangent meet at a right angle, so you get a right triangle. The line to the centre is opposite the right angle, so it is the longest side.",
      definition:
        "- Let the tangent from an outside point P touch the circle with centre O at T.\n" +
        "- \\(\\angle OTP = 90^\\circ\\), so \\(\\triangle OTP\\) is right-angled at T.\n" +
        "- Pythagoras: \\(OP^2 = OT^2 + PT^2\\). OP (the distance from the centre) is the hypotenuse.\n" +
        "- To find the radius or the tangent, **subtract** squares. To find the distance from the centre, **add** them.\n" +
        "- Number triples that make whole answers: 3, 4, 5; 8, 15, 17; 12, 35, 37; 11, 60, 61.",
      formula: {
        label: "Tangent, radius and distance from the centre",
        latex: "d^2 = r^2 + t^2",
        symbols: [
          { symbol: "\\(d\\)", meaning: "distance of the outside point from the centre" },
          { symbol: "\\(r\\)", meaning: "radius of the circle" },
          { symbol: "\\(t\\)", meaning: "length of the tangent from the outside point" },
        ],
      },
      authoredExample: {
        prompt: "A point P is 17 cm from the centre O of a circle of radius 8 cm. Find the length of the tangent from P.",
        steps: [
          "Let the tangent touch the circle at T. Then \\(OT \\perp PT\\) (tangent is perpendicular to the radius at the point of contact).",
          "In right \\(\\triangle OTP\\): \\(OP^2 = OT^2 + PT^2\\).",
          "\\(17^2 = 8^2 + PT^2\\), so \\(PT^2 = 289 - 64 = 225\\).",
        ],
        answer: "\\(PT = 15\\) cm",
      },
      selfCheckExample: {
        prompt: "The tangent from a point to a circle is 35 cm long and the point is 37 cm from the centre. Find the radius.",
        steps: [
          "\\(r^2 = 37^2 - 35^2 = 1369 - 1225 = 144\\).",
        ],
        answer: "\\(r = 12\\) cm",
      },
      practiceSet: [
        {
          prompt: "A circle has radius 11 cm. A point is 61 cm from its centre. Find the length of the tangent from the point.",
          answer: "\\(\\sqrt{3721 - 121} = \\sqrt{3600} = 60\\) cm",
        },
        {
          prompt: "The tangent from a point to a circle of radius 6 cm is 2.5 cm long. How far is the point from the centre?",
          answer: "\\(\\sqrt{36 + 6.25} = \\sqrt{42.25} = 6.5\\) cm",
        },
        {
          prompt: "A point is 26 cm from the centre of a circle and the tangent from it is 24 cm long. Find the radius.",
          answer: "\\(\\sqrt{676 - 576} = \\sqrt{100} = 10\\) cm",
        },
      ],
      pyqExampleId: "e0cc29c5-70c6-4026-89ae-461d829ec428",
      traps: [
        {
          title: "Adding the squares to find the radius",
          body: "The distance from the centre is the hypotenuse, the longest side. The radius and the tangent are the shorter sides, so for either of them take the difference of the squares.",
        },
        {
          title: "Leaving out the right triangle and the unit",
          body: "Name the point of contact, write that the radius is perpendicular to the tangent, then apply Pythagoras. End with the unit: \"radius = 12 cm\", not just \"12\".",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmci-concentric-chord",
      name: "Chord of the bigger circle touching the smaller one",
      intuition:
        "Two circles share one centre. A chord of the big circle that just touches the small circle is a tangent to the small circle. So the small radius meets it at a right angle, and that right angle sits exactly at the middle of the chord.",
      definition:
        "- Let the chord AB of the larger circle touch the smaller circle at P, and let O be the common centre.\n" +
        "- OP is a radius of the smaller circle and AB is a tangent to it, so \\(OP \\perp AB\\).\n" +
        "- The perpendicular from the centre to a chord bisects the chord, so P is the mid-point of AB.\n" +
        "- In right \\(\\triangle OPA\\), OA is the larger radius R (the hypotenuse) and OP is the smaller radius r.\n" +
        "- \\(AP = \\sqrt{R^2 - r^2}\\), and the chord is twice this.",
      formula: {
        label: "Chord of the larger circle",
        latex: "AB = 2\\sqrt{R^2 - r^2}",
        symbols: [
          { symbol: "\\(R\\)", meaning: "radius of the larger circle" },
          { symbol: "\\(r\\)", meaning: "radius of the smaller circle" },
        ],
      },
      authoredExample: {
        prompt: "Two concentric circles have radii 15 cm and 9 cm. Find the length of the chord of the larger circle that touches the smaller circle.",
        steps: [
          "Let the chord AB touch the smaller circle at P. Then \\(OP \\perp AB\\), so P is the mid-point of AB.",
          "In right \\(\\triangle OPA\\): \\(AP = \\sqrt{15^2 - 9^2} = \\sqrt{225 - 81} = \\sqrt{144} = 12\\) cm.",
          "\\(AB = 2 \\times AP = 2 \\times 12\\).",
        ],
        answer: "\\(AB = 24\\) cm",
      },
      selfCheckExample: {
        prompt: "Two circles with the same centre have radii 25 cm and 7 cm. How long is the chord of the larger circle that touches the smaller one?",
        steps: [
          "Half the chord \\(= \\sqrt{625 - 49} = \\sqrt{576} = 24\\) cm.",
        ],
        answer: "48 cm",
      },
      practiceSet: [
        {
          prompt: "Concentric circles have radii 13 cm and 12 cm. Find the chord of the larger circle that touches the smaller circle.",
          answer: "Half chord \\(= \\sqrt{169 - 144} = 5\\) cm, so the chord is 10 cm.",
        },
        {
          prompt: "A chord 48 cm long of a circle of radius 26 cm touches a smaller circle with the same centre. Find the radius of the smaller circle.",
          answer: "Half chord 24 cm, so \\(r = \\sqrt{676 - 576} = 10\\) cm.",
        },
      ],
      pyqExampleId: "676c4945-3860-4b97-bb55-6c4913d25482",
      traps: [
        {
          title: "Giving half the chord as the answer",
          body: "Pythagoras gives AP, which is only half of AB. Write the step \\(AB = 2 \\times AP\\) and double it.",
        },
        {
          title: "Putting the small radius as the hypotenuse",
          body: "The right angle is where the small radius meets the chord. The side opposite it is the LARGER radius, so subtract the smaller square from the larger one.",
        },
      ],
    },
  ],
};
