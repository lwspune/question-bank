import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_CI_CHORDS_NOTE: SubtopicNote = {
  subtopicName: "Chords and their Distance from the Centre",
  title: "Chords of a Circle: the Diameter and the Perpendicular from the Centre",
  oneLineDefinition:
    "A chord joins two points of a circle; the chord through the centre is the diameter, twice the radius and the longest chord of all.",
  whyItMatters:
    "1 question, a one-mark MCQ in 2023 that asked the name of the chord whose length is twice the radius. These Class 9 words are also what the tangent proofs of this chapter lean on, so learn them first.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtmci-chord-words",
      name: "Chord, diameter and the line from the centre",
      intuition:
        "Pick any two points on a circle and join them with a straight cut. That cut is a chord. Move the cut until it passes through the centre and it becomes as long as it can ever be: that is the diameter.",
      definition:
        "- A **chord** is a line segment whose two end points both lie on the circle.\n" +
        "- A chord that passes through the **centre** is a **diameter**. It is made of two radii, so diameter = 2 × radius.\n" +
        "- The diameter is the **longest chord** of a circle.\n" +
        "- The perpendicular drawn from the centre to a chord **bisects** the chord. The tangent proofs use this step again and again.\n" +
        "- Equal chords of a circle are at equal distances from the centre; a chord nearer the centre is longer.\n" +
        "- Do not mix a chord with a **sector** (a region bounded by two radii and an arc) or with the **circumference** (the length round the whole circle).",
      table: {
        columns: ["Word", "What it is", "Length or fact"],
        rows: [
          {
            cells: ["Chord", "A segment joining two points of the circle", "Any length up to the diameter"],
          },
          {
            cells: ["Diameter", "The chord through the centre", "Twice the radius, the longest chord"],
            noteAmber: "Board 2023 asked the name of the chord whose length is twice the radius.",
            pyqExampleId: "0e78e04e-59a8-48a6-9f63-ca1f9e931617",
          },
          {
            cells: ["Perpendicular from the centre", "The line from the centre at right angles to a chord", "It cuts the chord into two equal halves"],
          },
          {
            cells: ["Sector", "The region between two radii and the arc they cut off", "An area, not a chord"],
          },
          {
            cells: ["Circumference", "The length all round the circle", "\\(2\\pi r\\), a length of a curve"],
          },
        ],
      },
      pyqExampleId: "0e78e04e-59a8-48a6-9f63-ca1f9e931617",
      practiceSet: [
        {
          prompt: "A circle has radius 6.5 cm. What is the length of its longest chord?",
          answer: "The longest chord is the diameter, \\(2 \\times 6.5 = 13\\) cm.",
        },
        {
          prompt: "A chord 30 cm long is drawn in a circle of radius 17 cm. How far is the chord from the centre?",
          answer: "The perpendicular from the centre halves the chord, so the distance is \\(\\sqrt{17^2 - 15^2} = \\sqrt{64} = 8\\) cm.",
        },
      ],
      traps: [
        {
          title: "Calling every long segment a diameter",
          body: "A chord is a diameter only when it passes through the centre. A chord that misses the centre, however long it looks, is shorter than the diameter.",
        },
        {
          title: "Choosing sector or circumference",
          body: "Both words belong to a circle, but a sector is a region and the circumference is a curved length. Neither is a straight segment, so neither can be a chord.",
        },
      ],
    },
  ],
};
