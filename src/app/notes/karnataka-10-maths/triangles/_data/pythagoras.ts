import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_TR_PYTHAGORAS_NOTE: SubtopicNote = {
  subtopicName: "Pythagoras Theorem",
  title: "Pythagoras Theorem and Its Converse",
  oneLineDefinition:
    "In a right triangle, the square of the hypotenuse equals the sum of the squares of the other two sides; if this holds in a triangle, the angle opposite the longest side is a right angle.",
  whyItMatters:
    "1 question, a two-mark question in 2023: the distance between the parallel sides of a trapezium, found by drawing a perpendicular and using Pythagoras theorem. The present NCERT chapter no longer proves this theorem, but the Karnataka paper still uses it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmtr-pythagoras",
      name: "Using Pythagoras theorem",
      intuition:
        "A right triangle is hidden in many figures: a ladder against a wall, a rectangle cut by its diagonal, a trapezium with a perpendicular dropped from one corner. Find that right triangle, and two of its sides give you the third.",
      definition:
        "- **Pythagoras theorem:** in a right triangle, the square of the hypotenuse is equal to the sum of the squares of the other two sides.\n" +
        "- The hypotenuse is the side opposite the right angle, and it is the longest side.\n" +
        "- To find the hypotenuse, add the squares. To find one of the other sides, subtract the squares.\n" +
        "- **Converse:** if in a triangle the square of one side equals the sum of the squares of the other two sides, the angle opposite the first side is a right angle.\n" +
        "- In a figure with no right triangle in sight, draw a perpendicular and say so in a line: \"Draw \\(AE \\perp DC\\).\"\n" +
        "- The older NCERT book proved this theorem with similar triangles; the present book leaves it out of this chapter, but you still need it to solve such questions.",
      formula: {
        label: "Pythagoras theorem",
        latex: "\\text{hypotenuse}^2 = \\text{base}^2 + \\text{perpendicular}^2",
      },
      authoredExample: {
        prompt: "A ladder 17 m long rests against a wall and reaches a window 15 m above the ground. How far is the foot of the ladder from the wall?",
        steps: [
          "The ladder is the hypotenuse of a right triangle formed with the wall and the ground.",
          "\\(\\text{distance}^2 = 17^2 - 15^2 = 289 - 225 = 64\\).",
          "\\(\\text{distance} = \\sqrt{64} = 8\\).",
        ],
        answer: "8 m",
      },
      selfCheckExample: {
        prompt: "The sides of a triangle are 7 cm, 24 cm and 25 cm. Is it a right triangle? If so, which angle is the right angle?",
        steps: [
          "\\(7^2 + 24^2 = 49 + 576 = 625\\) and \\(25^2 = 625\\).",
          "The square of the longest side equals the sum of the squares of the other two.",
        ],
        answer: "Yes, by the converse of Pythagoras theorem. The right angle is opposite the 25 cm side.",
      },
      practiceSet: [
        { prompt: "Find the length of a diagonal of a rectangle 9 cm long and 12 cm wide.", answer: "15 cm" },
        { prompt: "An isosceles triangle has equal sides of 13 cm and a base of 10 cm. Find its height on the base.", answer: "\\(\\sqrt{169 - 25} = 12\\) cm" },
      ],
      pyqExampleId: "a74e8c83-87de-4f22-bac9-bdc7d5966898",
      traps: [
        {
          title: "Adding when a shorter side is asked",
          body: "Only the hypotenuse comes from adding the squares. For the ladder's foot, \\(17^2 - 15^2\\) is right; \\(17^2 + 15^2\\) gives a length longer than the ladder.",
        },
        {
          title: "The wrong side as hypotenuse",
          body: "The hypotenuse is opposite the right angle. In the converse, test the longest side against the other two, never a shorter one.",
        },
        {
          title: "A perpendicular drawn but not stated",
          body: "If you draw an extra line to make a right triangle, write it as a construction step. The examiner needs to know where your right triangle came from.",
        },
      ],
    },
  ],
};
