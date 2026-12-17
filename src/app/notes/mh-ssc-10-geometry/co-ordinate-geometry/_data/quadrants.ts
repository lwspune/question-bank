import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_CG_QUADRANTS_NOTE: SubtopicNote = {
  subtopicName: "Coordinates and Quadrants",
  title: "Where a Point Lies: Reading the Signs of Its Co-ordinates",
  oneLineDefinition:
    "A positive x co-ordinate puts a point to the right of the Y-axis and a negative one to the left; a positive y co-ordinate puts it above the X-axis and a negative one below.",
  whyItMatters:
    "2 questions, one of them from board papers: the 2026 paper copied the textbook's MCQ on the point that lies to the right of the origin on the X-axis.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssgcg-position",
      name: "Left or right, above or below, from the signs",
      intuition:
        "Read the two co-ordinates one at a time. The first decides right or left, the second decides up or down, and a zero means the point sits on an axis.",
      definition:
        "- \\(x > 0\\): to the **right** of the Y-axis. \\(x < 0\\): to the **left**.\n" +
        "- \\(y > 0\\): **above** the X-axis. \\(y < 0\\): **below**.\n" +
        "- \\(y = 0\\): on the X-axis, to the right of the origin when \\(x > 0\\) and to the left when \\(x < 0\\).\n" +
        "- \\(x = 0\\): on the Y-axis, above the origin when \\(y > 0\\) and below when \\(y < 0\\).",
      formula: {
        label: "On the X-axis, right of the origin",
        latex: "(x, 0) \\text{ with } x > 0",
      },
      authoredExample: {
        prompt: "Which of \\((0, -5)\\), \\((-5, 0)\\), \\((5, 1)\\) and \\((-1, -5)\\) lies on the Y-axis below the origin?",
        steps: [
          "On the Y-axis means \\(x = 0\\): only \\((0, -5)\\).",
          "Its \\(y\\) co-ordinate is negative, so it is below the origin.",
        ],
        answer: "(0, −5)",
      },
      selfCheckExample: {
        prompt: "Where does the point \\((-4, 0)\\) lie?",
        steps: [
          "\\(y = 0\\), so it is on the X-axis.",
          "\\(x = -4 < 0\\), so it is to the left of the origin.",
        ],
        answer: "On the X-axis, to the left of the origin",
      },
      practiceSet: [
        { prompt: "Where does the point \\((0, 6)\\) lie?", answer: "On the Y-axis, above the origin" },
        { prompt: "Is the point \\((3, -7)\\) to the right or left of the Y-axis, and above or below the X-axis?", answer: "Right of the Y-axis and below the X-axis" },
        { prompt: "Of \\((-6, 0)\\) and \\((6, 0)\\), which lies to the right of the origin?", answer: "\\((6, 0)\\)" },
      ],
      pyqExampleId: "97ae5352-801c-49ee-9c63-3f4e0be52f16",
      traps: [
        {
          title: "Choosing a point that is right of the origin but not on the axis",
          body: "'To the right of the origin on the X-axis' needs both: y must be 0 and x must be positive. A point such as (4, 1) is to the right but not on the X-axis.",
        },
      ],
    },
  ],
};
