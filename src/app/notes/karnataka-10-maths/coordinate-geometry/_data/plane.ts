import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_CG_PLANE_NOTE: SubtopicNote = {
  subtopicName: "The Cartesian Plane",
  title: "The Cartesian Plane",
  oneLineDefinition:
    "Every point in the plane is a pair (x, y): x tells how far it is from the y-axis and y tells how far it is from the x-axis, with the signs giving the side.",
  whyItMatters:
    "1 question, a one-mark MCQ in 2023 that asked for the distance of a point from the x-axis. It takes seconds if you know which coordinate measures which distance.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmcg-axes-distance",
      name: "Coordinates, quadrants and distance from an axis",
      intuition:
        "To reach the point (x, y) from the origin, walk x units along the x-axis and then y units up or down. So y is how far you end up from the x-axis, and x is how far you are from the y-axis. A distance is a length, so it never has a minus sign.",
      definition:
        "- In \\((x, y)\\), x is the **abscissa** and y is the **ordinate**.\n" +
        "- Distance of \\((x, y)\\) from the **x-axis** is \\(|y|\\); from the **y-axis** it is \\(|x|\\).\n" +
        "- **Quadrants:** I \\((+, +)\\), II \\((-, +)\\), III \\((-, -)\\), IV \\((+, -)\\).\n" +
        "- A point with \\(y = 0\\) lies on the x-axis; a point with \\(x = 0\\) lies on the y-axis. The origin is \\((0, 0)\\).",
      formula: {
        label: "Distance from each axis",
        latex: "\\text{from the x-axis} = |y|, \\quad \\text{from the y-axis} = |x|",
      },
      authoredExample: {
        prompt: "For the point \\((-7, -2)\\), find its distance from the x-axis and from the y-axis, and name its quadrant.",
        steps: [
          "Distance from the x-axis \\(= |y| = |-2| = 2\\) units.",
          "Distance from the y-axis \\(= |x| = |-7| = 7\\) units.",
          "Both coordinates are negative, so the point is in quadrant III.",
        ],
        answer: "2 units, 7 units, quadrant III",
      },
      selfCheckExample: {
        prompt: "Find the distance of the point \\((11, -6)\\) from the y-axis.",
        steps: [
          "The distance from the y-axis is \\(|x|\\).",
          "\\(|11| = 11\\).",
        ],
        answer: "11 units",
      },
      practiceSet: [
        { prompt: "In which quadrant is \\((-4, 9)\\), and how far is it from the x-axis?", answer: "Quadrant II; \\(|9| = 9\\) units from the x-axis" },
        { prompt: "Where does a point with ordinate 0 lie?", answer: "On the x-axis" },
      ],
      pyqExampleId: "d7353b1a-bed2-473f-bbbc-f7b22eb0b772",
      traps: [
        {
          title: "Picking the wrong coordinate",
          body: "Distance from the x-axis is measured straight up or down, so it uses y, not x. For (2, −10) it is 10 units, not 2.",
        },
        {
          title: "A negative distance",
          body: "A distance is never negative. For (5, −1), the distance from the x-axis is 1 unit, not −1. Take the size of the coordinate.",
        },
      ],
    },
  ],
};
