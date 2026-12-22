import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_CI_ARC_NOTE: SubtopicNote = {
  subtopicName: "Angle Subtended by an Arc at a Point",
  title: "Angle at the Centre and Angle on the Circle",
  oneLineDefinition:
    "An arc makes an angle at the centre that is twice the angle it makes at any point on the rest of the circle.",
  whyItMatters:
    "1 question, a 2026 MCQ that named the angle an arc makes at the centre and asked for the angle it makes at a point on the major arc. It is a Class 9 theorem, not part of the present Class 10 book, so one clear rule is all you need for it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmci-centre-double",
      name: "The centre angle is double",
      intuition:
        "Stand at the centre and look at the two ends of an arc. Now walk out to a point on the far side of the circle and look again. The ends seem closer together from there, and the angle you see is exactly half the one you saw from the centre.",
      definition:
        "- Let an arc AB make \\(\\angle AOB\\) at the centre O, and let C be any point on the remaining part of the circle (the major arc when AB is the minor arc).\n" +
        "- **Theorem:** \\(\\angle AOB = 2\\angle ACB\\), so \\(\\angle ACB = \\tfrac{1}{2}\\angle AOB\\).\n" +
        "- All such angles ACB, for different points C on the same arc, are equal: **angles in the same segment are equal**.\n" +
        "- When AB is a diameter, \\(\\angle AOB = 180^\\circ\\), so the **angle in a semicircle** is \\(90^\\circ\\).",
      formula: {
        label: "Centre angle and angle on the circle",
        latex: "\\angle AOB = 2\\angle ACB",
        symbols: [
          { symbol: "\\(\\angle AOB\\)", meaning: "angle the arc makes at the centre" },
          { symbol: "\\(\\angle ACB\\)", meaning: "angle the same arc makes at a point C on the rest of the circle" },
        ],
      },
      authoredExample: {
        prompt: "The minor arc AB of a circle with centre O makes \\(\\angle AOB = 128^\\circ\\). C is a point on the major arc. Find \\(\\angle ACB\\).",
        steps: [
          "The angle an arc makes at the centre is double the angle it makes at a point on the rest of the circle.",
          "\\(\\angle ACB = \\tfrac{1}{2} \\times 128^\\circ\\).",
        ],
        answer: "\\(\\angle ACB = 64^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "A and B are points on a circle with centre O, and D is a point on the major arc with \\(\\angle ADB = 38^\\circ\\). Find \\(\\angle AOB\\).",
        steps: [
          "\\(\\angle AOB = 2 \\times \\angle ADB = 2 \\times 38^\\circ\\).",
        ],
        answer: "\\(\\angle AOB = 76^\\circ\\)",
      },
      practiceSet: [
        {
          prompt: "AB is a diameter of a circle and C is any other point on it. Find \\(\\angle ACB\\).",
          answer: "\\(90^\\circ\\), the angle in a semicircle.",
        },
        {
          prompt: "C and D lie on the same arc of a circle, on the same side of the chord AB. If \\(\\angle ACB = 51^\\circ\\), find \\(\\angle ADB\\).",
          answer: "\\(51^\\circ\\), because angles in the same segment are equal.",
        },
      ],
      pyqExampleId: "647f2f4b-e619-45a7-a503-3f205910d7af",
      traps: [
        {
          title: "Doubling instead of halving",
          body: "The angle at the CENTRE is the bigger one. Going from the centre to the circle, halve it; going from the circle to the centre, double it. An option that doubles the centre angle is the usual wrong choice.",
        },
        {
          title: "Taking a point on the same arc",
          body: "The rule uses a point on the REMAINING part of the circle, away from the arc. Check that the point is on the major arc before you halve.",
        },
      ],
    },
  ],
};
