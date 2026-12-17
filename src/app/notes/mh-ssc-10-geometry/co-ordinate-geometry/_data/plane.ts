import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_CG_PLANE_NOTE: SubtopicNote = {
  subtopicName: "Coordinates and the Cartesian Plane",
  title: "The Origin, the Axes and Segments Parallel to an Axis",
  oneLineDefinition:
    "The origin is (0, 0); every point on the X-axis has y co-ordinate 0 and every point on the Y-axis has x co-ordinate 0; a segment parallel to an axis keeps one co-ordinate the same at both ends.",
  whyItMatters:
    "2 questions, one of them from board papers: the 2023 paper asked for the co-ordinates of the origin as an MCQ. The other, a textbook item, asks which point can be the other end of a segment parallel to the Y-axis, and the board asked the same kind of item on the distance page in 2022 and 2024.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssgcg-origin",
      name: "The origin and points on the axes",
      intuition:
        "Start at the origin and walk: the x co-ordinate says how far right or left, the y co-ordinate how far up or down. A point on an axis has walked along only one direction.",
      definition:
        "- The **origin** O is the point where the X-axis and the Y-axis meet. Co-ordinates of origin are \\((0, 0)\\).\n" +
        "- Every point on the **X-axis** has \\(y\\) co-ordinate 0, so it is \\((x, 0)\\).\n" +
        "- Every point on the **Y-axis** has \\(x\\) co-ordinate 0, so it is \\((0, y)\\).\n" +
        "- Distance of P\\((x, y)\\) from the origin: \\(d(O, P) = \\sqrt{x^2 + y^2}\\).",
      formula: {
        label: "Distance from the origin",
        latex: "O(0, 0), \\qquad d(O, P) = \\sqrt{x^2 + y^2}",
      },
      authoredExample: {
        prompt: "Of the points A(0, 5), B(−3, 0) and C(4, 2), which lies on the X-axis and which on the Y-axis?",
        steps: [
          "B has \\(y = 0\\), so B lies on the X-axis.",
          "A has \\(x = 0\\), so A lies on the Y-axis.",
          "C has neither co-ordinate 0, so it lies on neither axis.",
        ],
        answer: "B on the X-axis, A on the Y-axis, C on neither",
      },
      selfCheckExample: {
        prompt: "Find the distance of the point P(−8, 15) from the origin.",
        steps: [
          "\\(d(O, P) = \\sqrt{(-8)^2 + 15^2}\\)",
          "\\(= \\sqrt{64 + 225} = \\sqrt{289} = 17\\)",
        ],
        answer: "17 units",
      },
      practiceSet: [
        { prompt: "Write the co-ordinates of the point on the Y-axis that is 3 units below the origin.", answer: "\\((0, -3)\\)" },
        { prompt: "On which axis does the point \\((a, 0)\\) lie, for any number \\(a\\)?", answer: "On the X-axis" },
        { prompt: "Find the distance of the point \\((0, -7)\\) from the origin.", answer: "7 units" },
      ],
      pyqExampleId: "8f2651dc-522f-4a81-a669-0d0e154fc68e",
      traps: [
        {
          title: "Swapping the axes",
          body: "A point on the X-axis has y = 0, not x = 0. (4, 0) is on the X-axis; (0, 4) is on the Y-axis.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgcg-parallel-axis",
      name: "Segments parallel to an axis",
      intuition:
        "Moving parallel to the X-axis changes only how far right or left you are, so the y co-ordinate does not change. Moving parallel to the Y-axis changes only the height.",
      definition:
        "- Seg AB **parallel to the X-axis**: the \\(y\\) co-ordinates of A and B are equal.\n" +
        "- Seg PQ **parallel to the Y-axis**: the \\(x\\) co-ordinates of P and Q are equal.\n" +
        "- To pick the other end of such a segment from options, keep the equal co-ordinate and reject every option that changes it.",
      formula: {
        label: "Parallel to an axis",
        latex: "AB \\parallel X\\text{-axis} \\Rightarrow y_1 = y_2, \\qquad PQ \\parallel Y\\text{-axis} \\Rightarrow x_1 = x_2",
      },
      authoredExample: {
        prompt: "Seg PQ is parallel to the X-axis and P is \\((-2, 4)\\). Which of \\((4, -2)\\), \\((6, 4)\\), \\((-2, 0)\\) can be Q?",
        steps: [
          "Parallel to the X-axis, so Q must have \\(y = 4\\).",
          "Only \\((6, 4)\\) has \\(y = 4\\).",
        ],
        answer: "Q can be (6, 4)",
      },
      selfCheckExample: {
        prompt: "Seg CD is parallel to the Y-axis and C is \\((5, -1)\\). Write two possible positions of D.",
        steps: [
          "D must have the same \\(x\\) co-ordinate, 5.",
          "Any \\(y\\) other than \\(-1\\) works, for example \\((5, 3)\\) or \\((5, -6)\\).",
        ],
        answer: "For example (5, 3) and (5, −6)",
      },
      practiceSet: [
        { prompt: "Seg AB is parallel to the Y-axis with A(2, 7) and B(\\(k\\), −4). Find \\(k\\).", answer: "\\(k = 2\\)" },
        { prompt: "The segment joining \\((7, 2)\\) and \\((7, -9)\\) is parallel to which axis?", answer: "The Y-axis (equal \\(x\\) co-ordinates)" },
        { prompt: "Seg LM is parallel to the X-axis and L is \\((-3, 8)\\). Can M be \\((8, -3)\\)?", answer: "No: M must have \\(y = 8\\)" },
      ],
      pyqExampleId: "6b1895d0-405d-4653-b363-1997285c76f1",
      traps: [
        {
          title: "Keeping the wrong co-ordinate",
          body: "Parallel to the Y-axis means a vertical segment, so x stays the same. Students often keep y because the word says 'Y'.",
        },
      ],
    },
  ],
};
