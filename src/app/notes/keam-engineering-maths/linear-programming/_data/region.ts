import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_LP_REGION_NOTE: SubtopicNote = {
  subtopicName: "Feasible Region and Corner Points",
  title: "Feasible Region and Corner Points",
  oneLineDefinition:
    "Testing points, finding where the border lines meet, and counting the real corners.",
  whyItMatters:
    "4 questions, 4 from 2026. Test each point in every condition.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemlp-test",
      name: "Points of the feasible region",
      intuition:
        "The feasible region is the set of points that satisfy all conditions. One failed condition is enough to throw a point out.",
      definition:
        "- Put the point into each inequality in turn.\n" +
        "- Equality means that the point is on a border, which still belongs to the region.\n" +
        "- A corner is a feasible point where two border lines meet.\n" +
        "- Feasible, but on only one border line: on an edge, not a corner.",
      visualizationSlug: "cet-lpp-half-plane",
      formula: {
        label: "Corner",
        latex: "\\text{two border lines meet}\\ +\\ \\text{all conditions hold}",
      },
      authoredExample: {
        prompt: "Conditions: \\(x+2y\\le10\\), \\(3x+y\\le15\\), \\(x,y\\ge0\\). Which of \\((3,3)\\), \\((4,3)\\), \\((5,1)\\) is a corner?",
        steps: [
          "\\((5,1)\\): \\(15+1>15\\), not feasible.",
          "\\((3,3)\\): \\(9<10\\) and \\(12<15\\), inside.",
          "\\((4,3)\\): \\(10=10\\) and \\(15=15\\).",
        ],
        answer: "\\((4,3)\\)",
      },
      selfCheckExample: {
        prompt: "Is \\((2,4)\\) in the same region, and is it a corner?",
        steps: [
          "\\(2+8=10\\), \\(6+4=10<15\\): on one border line only.",
        ],
        answer: "In the region, on an edge, not a corner",
      },
      practiceSet: [
        { prompt: "Is \\((0,0)\\) in \\(x+y\\ge3\\)?", answer: "No" },
        { prompt: "Is \\((3,1)\\) in \\(x\\le3\\), \\(x+y\\le5\\)?", answer: "Yes" },
        { prompt: "\\(x+y=7\\) and \\(x-y=1\\) meet at?", answer: "\\((4,3)\\)" },
        { prompt: "\\(2x+3y=12\\) cuts the axes at?", answer: "\\((6,0)\\) and \\((0,4)\\)" },
      ],
      pyqExampleId: "f9dec9f2-8c56-4c40-b146-96f5c16d8eb9",
      traps: [
        {
          title: "On the border is allowed",
          body: "\\((4,2)\\) gives \\(x+y=6\\) exactly, so with \\(\\le6\\) it is in the region. Only a strict failure removes a point.",
        },
        {
          title: "Axis cuts that are not feasible",
          body: "\\(x+y=6\\) cuts the \\(x\\)-axis at \\((6,0)\\), but \\(2x+y\\le8\\) fails there. The corner on this axis is \\((4,0)\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemlp-count",
      name: "Number of corner points",
      intuition:
        "The region is a polygon. Walk around its border once and count each turn.",
      definition:
        "- Draw each line from its two axis cuts.\n" +
        "- \\(\\le\\) keeps the side of the origin, \\(\\ge\\) keeps the other side.\n" +
        "- On each axis, find the part that is allowed. Its ends are corners.\n" +
        "- Add the meeting points of the slant lines that are feasible.",
      visualizationSlug: "cet-lpp-corner-points",
      formula: {
        label: "Meeting point",
        latex: "\\begin{cases}a_1x+b_1y=c_1\\\\a_2x+b_2y=c_2\\end{cases}",
      },
      authoredExample: {
        prompt: "Count the corners of \\(x+y\\le5\\), \\(x\\le3\\), \\(y\\le4\\), \\(x,y\\ge0\\).",
        steps: [
          "\\((0,0)\\), \\((3,0)\\), \\((3,2)\\), \\((1,4)\\), \\((0,4)\\).",
        ],
        answer: "5",
      },
      selfCheckExample: {
        prompt: "Count the corners of \\(x+y\\ge2\\), \\(3x+4y\\le12\\), \\(x,y\\ge0\\).",
        steps: [
          "\\((2,0)\\), \\((4,0)\\), \\((0,3)\\), \\((0,2)\\).",
        ],
        answer: "4",
      },
      practiceSet: [
        { prompt: "Corners of \\(x+y\\le1\\), \\(x,y\\ge0\\)?", answer: "3" },
        { prompt: "Corners of \\(0\\le x\\le2\\), \\(0\\le y\\le3\\)?", answer: "4" },
        { prompt: "Corners of \\(x+y\\ge1\\), \\(x,y\\ge0\\)?", answer: "2" },
        { prompt: "Is \\((0,0)\\) a corner if \\(4x+5y\\ge20\\)?", answer: "No" },
      ],
      pyqExampleId: "39f3e503-1bc5-440c-88ea-72ff8a03b376",
      traps: [
        {
          title: "Is the origin still there?",
          body: "A condition such as \\(4x+5y\\ge20\\) removes the origin and makes two new corners on the axes. So the count goes up by one.",
        },
        {
          title: "The objective plays no part",
          body: "The number of corners depends only on the constraints. \\(z=20x+40y\\) is not needed.",
        },
      ],
    },
  ],
};
