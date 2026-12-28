import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_CS_PARABOLA_EQUATION_NOTE: SubtopicNote = {
  subtopicName: "Equation of a Parabola",
  title: "Equation of a Parabola",
  oneLineDefinition:
    "Building the equation of a parabola from its vertex, focus, directrix, axis or a point on it.",
  whyItMatters:
    "6 questions, 5 of them EASY. Decide the direction first, because the options repeat the same numbers with the opposite sign.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemcs-focus-vertex",
      name: "From the focus and the vertex",
      intuition:
        "The curve wraps around its focus. So it opens from the vertex towards the focus, and the distance between them is \\(a\\). The coordinate that the two points share gives the axis.",
      definition:
        "- Same \\(y\\) in both points: the axis is horizontal and the form is \\((y-k)^2=\\pm4a(x-h)\\).\n" +
        "- Same \\(x\\) in both points: the axis is vertical and the form is \\((x-h)^2=\\pm4a(y-k)\\).\n" +
        "- \\((h,k)\\) is the vertex. Use \\(+\\) if the focus is to the right or above, and \\(-\\) if it is to the left or below.",
      formula: {
        label: "Horizontal axis",
        latex: "(y-k)^2=\\pm4a(x-h)",
      },
      authoredExample: {
        prompt: "Find the parabola with focus \\((2,7)\\) and vertex \\((2,3)\\).",
        steps: [
          "The \\(x\\) values are equal, so the axis is vertical. \\(a=7-3=4\\).",
          "The focus is above, so \\((x-2)^2=16(y-3)\\).",
        ],
        answer: "\\(x^2-4x-16y+52=0\\)",
      },
      selfCheckExample: {
        prompt: "Find the parabola with focus \\((-4,0)\\) and vertex \\((1,0)\\).",
        steps: [
          "\\(a=5\\) and the focus is to the left.",
        ],
        answer: "\\(y^2=-20(x-1)\\)",
      },
      practiceSet: [
        { prompt: "Focus \\((5,2)\\), vertex \\((3,2)\\)?", answer: "\\((y-2)^2=8(x-3)\\)" },
        { prompt: "Focus \\((0,-1)\\), vertex \\((0,1)\\)?", answer: "\\(x^2=-8(y-1)\\)" },
        { prompt: "Focus \\((-2,6)\\), vertex \\((-2,10)\\). \\(a\\)?", answer: "4" },
        { prompt: "Focus to the right of the vertex. Which way does it open?", answer: "To the right" },
      ],
      pyqExampleId: "6b88c0ae-c696-44b2-9e10-cd640d90b857",
      traps: [
        {
          title: "The bracket holds the vertex",
          body: "With vertex \\((5,1)\\) the bracket is \\((x-5)\\). Using the focus gives \\((x-3)\\), which KEAM printed with both signs.",
        },
        {
          title: "Multiply \\(a\\) by 4",
          body: "\\(a=2\\) gives 8, not 2 or 4. Find \\(a\\) first and then write \\(4a\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemcs-directrix-point",
      name: "From a directrix or a point on the curve",
      intuition:
        "The vertex is halfway between the focus and the directrix. If you are given a point on the curve instead, leave the coefficient as \\(k\\) and let the point decide it, including its sign.",
      definition:
        "- Vertex = midpoint of the perpendicular from the focus to the directrix. \\(a\\) is half of that distance.\n" +
        "- Axis parallel to the \\(y\\)-axis: \\((x-h)^2=k'(y-k)\\).\n" +
        "- Axis parallel to the \\(x\\)-axis: \\((y-k)^2=k'(x-h)\\).",
      formula: {
        label: "Axis parallel to the y-axis",
        latex: "(x-h)^2=k'(y-k)",
      },
      authoredExample: {
        prompt: "Find the parabola with focus \\((4,0)\\) and directrix \\(x=-2\\).",
        steps: [
          "The distance is 6, so \\(a=3\\) and the vertex is \\((1,0)\\).",
          "The focus is to the right of the directrix, so it opens right.",
        ],
        answer: "\\(y^2=12(x-1)\\)",
      },
      selfCheckExample: {
        prompt: "A parabola has its axis parallel to the \\(x\\)-axis, vertex \\((0,3)\\) and passes through \\((8,7)\\). Find its equation.",
        steps: [
          "\\((y-3)^2=k'x\\).",
          "\\(16=8k'\\), so \\(k'=2\\).",
        ],
        answer: "\\((y-3)^2=2x\\)",
      },
      practiceSet: [
        { prompt: "Focus \\((0,5)\\), directrix \\(y=-5\\)?", answer: "\\(x^2=20y\\)" },
        { prompt: "Vertex at the origin, axis along \\(y\\), through \\((6,3)\\)?", answer: "\\(x^2=12y\\)" },
        { prompt: "Focus \\((2,1)\\), directrix \\(y=5\\). Vertex?", answer: "\\((2,3)\\)" },
        { prompt: "\\(y^2=4ax\\) passes through \\((2,-4)\\). \\(a\\)?", answer: "2" },
      ],
      pyqExampleId: "9c8cd710-205a-4c86-9fac-5021da1600db",
      traps: [
        {
          title: "Axis parallel to y means x is squared",
          body: "This is the reverse of what many expect. A parabola that opens up or down has \\(x^2\\) in it.",
        },
        {
          title: "The directrix is behind the curve",
          body: "If the directrix is \\(y=3\\) and the focus is below it, the parabola opens down and the sign is negative.",
        },
      ],
    },
  ],
};
