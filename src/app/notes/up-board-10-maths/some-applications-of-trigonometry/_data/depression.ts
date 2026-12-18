import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_AT_DEPRESSION_NOTE: SubtopicNote = {
  subtopicName: "Angle of Depression Problems",
  title: "Angle of Depression: Heights and Distances",
  oneLineDefinition:
    "The angle of depression is the angle between the horizontal and the line of sight down to an object below the eye; it equals the angle of elevation of the eye seen from that object.",
  whyItMatters:
    "6 questions, every one a six-mark written problem: the width of a river seen from a bridge, two ships seen from a lighthouse, and a building looking across at a cable tower or down at a shorter building.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmat-depression",
      name: "Turning a depression into an elevation",
      intuition:
        "The horizontal through your eye and the ground are parallel, so the angle you look down equals the angle at which the object on the ground looks up at you. Put the angle at the ground end and the triangle is the usual one.",
      definition:
        "- **Angle of depression:** from the horizontal **down** to the line of sight.\n" +
        "- It equals the angle of elevation from the object (alternate angles, horizontal ∥ ground).\n" +
        "- **River from a bridge:** the height is common; each bank gives one triangle, and the width is the sum of the two bases.\n" +
        "- **Two ships on one side:** the farther ship has the smaller angle; their bases differ by the given distance.\n" +
        "- **Building looking at another building or tower:** draw a horizontal through the lower top; the taller one splits into the shorter height plus the rest.",
      formula: {
        label: "Depression from P equals elevation from Q",
        latex: "\\text{angle of depression of } Q \\text{ from } P = \\text{angle of elevation of } P \\text{ from } Q",
      },
      authoredExample: {
        prompt: "From the top of a 60 m cliff, the angles of depression of two boats on the same side are \\(45^\\circ\\) and \\(30^\\circ\\). How far apart are the boats?",
        steps: [
          "Nearer boat (\\(45^\\circ\\)): distance \\(= 60\\cot 45^\\circ = 60\\) m.",
          "Farther boat (\\(30^\\circ\\)): distance \\(= 60\\cot 30^\\circ = 60\\sqrt{3}\\) m.",
          "Gap \\(= 60\\sqrt{3} - 60 = 60(\\sqrt{3} - 1)\\).",
        ],
        answer: "\\(60(\\sqrt{3} - 1)\\) m, about 43.92 m",
      },
      practiceSet: [
        { prompt: "From a bridge 10 m above the water, the angles of depression of the banks on either side are \\(45^\\circ\\) and \\(45^\\circ\\). How wide is the river?", answer: "20 m" },
        { prompt: "From the top of a 20 m tower, the angle of depression of a car is \\(60^\\circ\\). How far is the car from the foot?", answer: "\\(\\dfrac{20}{\\sqrt{3}}\\) m, about 11.55 m" },
      ],
      pyqExampleId: "fe5e63ba-1371-4742-8e5c-c9afa5bdc0e1",
      traps: [
        {
          title: "Angle placed at the top",
          body: "The angle of depression is measured from the horizontal at the observer, not from the vertical tower. Move it to the ground end by alternate angles before using tan.",
        },
        {
          title: "Adding when the ships are on the same side",
          body: "Banks on opposite sides of a bridge: add the two distances. Ships on the same side of a lighthouse: subtract them.",
        },
      ],
    },
  ],
};
