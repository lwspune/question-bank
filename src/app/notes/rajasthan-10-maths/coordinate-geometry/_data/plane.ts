import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_CG_PLANE_NOTE: SubtopicNote = {
  subtopicName: "The Cartesian Plane",
  title: "Where a Point Sits: Distance From Each Axis",
  oneLineDefinition:
    "A point (x, y) is |x| units from the y-axis and |y| units from the x-axis, so each coordinate measures the distance from the other axis.",
  whyItMatters:
    "2 questions, both one-mark MCQs: how far a point is from the y-axis (2023) and from the x-axis (2024). They look easy, and that is why the wrong option (the other coordinate) catches so many students.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtmcg-axis-gap",
      name: "Distance of a point from each axis",
      intuition:
        "To reach the y-axis from a point you move sideways, and the sideways number is x. To reach the x-axis you move up or down, and that number is y. So each axis goes with the coordinate of the other letter.",
      definition:
        "- Distance of \\((x, y)\\) from the **y-axis** \\(= |x|\\), the size of the x-coordinate (the **abscissa**).\n" +
        "- Distance of \\((x, y)\\) from the **x-axis** \\(= |y|\\), the size of the y-coordinate (the **ordinate**).\n" +
        "- A point on the x-axis is \\((x, 0)\\); a point on the y-axis is \\((0, y)\\).\n" +
        "- Signs by quadrant: I \\((+, +)\\), II \\((-, +)\\), III \\((-, -)\\), IV \\((+, -)\\).",
      table: {
        columns: ["Point", "From the x-axis", "From the y-axis"],
        rows: [
          {
            cells: ["\\((-6, 2)\\)", "2 units", "6 units"],
            noteAmber: "Board 2023 asked a point's distance from the y-axis: it is the size of the x-coordinate.",
            pyqExampleId: "067895bf-ef0a-4e3e-807b-a93e9dda1af5",
          },
          { cells: ["\\((5, -8)\\)", "8 units", "5 units"] },
          { cells: ["\\((0, 7)\\), on the y-axis", "7 units", "0 units"] },
          { cells: ["\\((-4, 0)\\), on the x-axis", "0 units", "4 units"] },
        ],
        caption: "A distance is never negative: drop the sign of the coordinate.",
      },
      pyqExampleId: "067895bf-ef0a-4e3e-807b-a93e9dda1af5",
      practiceSet: [
        { prompt: "A point is 4 units above the x-axis and 3 units to the left of the y-axis. Write its coordinates.", answer: "\\((-3, 4)\\)" },
        { prompt: "In which quadrant does the point \\((3, -1)\\) lie?", answer: "The fourth quadrant" },
        { prompt: "Name the x-axis point lying 4 units left of the origin.", answer: "\\((-4, 0)\\)" },
      ],
      traps: [
        {
          title: "The coordinate of the same letter",
          body: "Distance from the y-axis is the x-coordinate, not the y-coordinate. \\((2, 11)\\) is 2 units from the y-axis and 11 units from the x-axis.",
        },
        {
          title: "A negative answer",
          body: "\\((-6, 2)\\) is 6 units from the y-axis, not \\(-6\\). The minus sign only says the point is on the left.",
        },
        {
          title: "Axis points written the wrong way round",
          body: "A point on the y-axis has x = 0, so it is \\((0, y)\\). Writing \\((y, 0)\\) puts it on the x-axis.",
        },
      ],
    },
  ],
};
