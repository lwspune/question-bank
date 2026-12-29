import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_MS_GRAPHS_NOTE: SubtopicNote = {
  subtopicName: "Position and Velocity Graphs",
  title: "Position and Velocity Graphs",
  oneLineDefinition:
    "Reading velocity, acceleration and displacement from the slope and the area of a graph.",
  whyItMatters:
    "7 questions: 1 from KEAM Pharmacy and 6 from KEAM Engineering (all EASY). Look at the axes first, then at the slope.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepms-slope",
      name: "Slope of a motion graph",
      intuition:
        "A slope is a change divided by a time. So it gives the rate of whatever is on the vertical axis.",
      definition:
        "- Slope of the position-time graph is the velocity.\n" +
        "- Slope of the velocity-time graph is the acceleration.\n" +
        "- A straight line has one slope, so that rate is constant.\n" +
        "- A line parallel to the time axis has zero slope.\n" +
        "- If the scales are equal, the slope is \\(\\tan\\theta\\), with \\(\\theta\\) measured from the time axis.",
      visualizationSlug: "kin-position-time-graph",
      formula: {
        label: "Slope of the v-t graph",
        latex: "a=\\dfrac{\\Delta v}{\\Delta t}=\\tan\\theta",
      },
      authoredExample: {
        prompt: "A position-time graph is a straight line at \\(30^\\circ\\) to the time axis, in SI units with equal scales. Find the velocity and the acceleration.",
        steps: [
          "\\(v=\\tan30^\\circ=\\dfrac{1}{\\sqrt3}\\).",
          "The slope does not change, so the velocity is constant.",
        ],
        answer: "\\(\\dfrac{1}{\\sqrt3}\\text{ m s}^{-1}\\) and zero",
      },
      selfCheckExample: {
        prompt: "The velocity rises uniformly from 4 to 16 m/s between \\(t=2\\) s and \\(t=5\\) s. Find the slope of the graph.",
        steps: [
          "\\(\\dfrac{16-4}{5-2}\\).",
        ],
        answer: "\\(4\\text{ m s}^{-2}\\)",
      },
      practiceSet: [
        { prompt: "Slope of a velocity-time graph gives?", answer: "acceleration" },
        { prompt: "Position-time graph parallel to the time axis?", answer: "the body is at rest" },
        { prompt: "Velocity-time graph parallel to the time axis?", answer: "constant velocity" },
        { prompt: "Line at \\(45^\\circ\\) on a velocity-time graph?", answer: "\\(1\\text{ m s}^{-2}\\)" },
      ],
      pyqExampleId: "e854f6ed-a550-4adf-9064-7ce74a3a42f9",
      traps: [
        {
          title: "Same line, different meaning",
          body: "A sloping straight line means constant velocity on a position graph, but constant acceleration on a velocity graph.",
        },
        {
          title: "Angle from the time axis",
          body: "\\(\\tan30^\\circ\\) and \\(\\tan60^\\circ\\) are both among the options. Check from which axis the angle is measured.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepms-area",
      name: "Area and shape of a velocity graph",
      intuition:
        "Velocity multiplied by time is a displacement, so the area under the line is the displacement. The shape follows from \\(v=u+at\\).",
      definition:
        "- Area above the time axis is positive displacement, below it negative.\n" +
        "- Distance is the sum of the areas without their signs.\n" +
        "- \\(v=u+at\\) is a straight line that begins at \\(u\\) on the velocity axis.\n" +
        "- Where the line meets the time axis, the body is at rest for that instant.\n" +
        "- If the line crosses the time axis, the velocity changes sign and the body turns back.",
      visualizationSlug: "kin-velocity-time-graph",
      formula: {
        label: "Displacement from the graph",
        latex: "x=\\int v\\,dt",
      },
      authoredExample: {
        prompt: "The velocity falls uniformly from 12 m/s to zero in 5 s. Find the acceleration and the displacement.",
        steps: [
          "Slope \\(=\\dfrac{0-12}{5}=-2.4\\).",
          "Area of the triangle \\(=\\dfrac12(5)(12)=30\\).",
        ],
        answer: "\\(-2.4\\text{ m s}^{-2}\\) and 30 m",
      },
      selfCheckExample: {
        prompt: "A body moves at 6 m/s for 4 s and then at \\(-3\\) m/s for 2 s. Find its displacement and distance.",
        steps: [
          "Areas: \\(24\\) and \\(-6\\).",
        ],
        answer: "18 m and 30 m",
      },
      practiceSet: [
        { prompt: "Area under an acceleration-time graph?", answer: "change of velocity" },
        { prompt: "Velocity-time graph of a body starting from rest with constant acceleration?", answer: "a straight line through the origin" },
        { prompt: "Triangle of base 6 s and height 10 m/s: displacement?", answer: "30 m" },
        { prompt: "Can a velocity-time graph be parallel to the velocity axis?", answer: "no", method: "It would need infinite acceleration." },
      ],
      pyqExampleId: "d2ff30d5-6714-46ab-af5c-012f124b72fe",
      traps: [
        {
          title: "Positive velocity, negative slope",
          body: "A body can move forward while it slows down. The line is above the time axis and still falls.",
        },
        {
          title: "Two statements can be true",
          body: "For a falling line, the greatest velocity is at \\(t=0\\) and the acceleration there is negative. One KEAM paper listed both, and the key took the greatest velocity.",
        },
      ],
    },
  ],
};
