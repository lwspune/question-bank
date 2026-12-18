import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_AI_BETWEEN_NOTE: SubtopicNote = {
  subtopicName: "Area Between Two Curves",
  title: "Area Between Two Curves",
  oneLineDefinition:
    "When two curves bound a region, the boundary changes at the point where they meet; split the integral there and use the right curve on each part.",
  whyItMatters:
    "1 question, in 2023: the region above the x-axis between the circle x² + y² = 8x and the parabola y² = 4x.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmai-between",
      name: "Splitting at the meeting point",
      intuition:
        "Sketch the two curves. Up to the meeting point one of them is the boundary; after it, the other one is. Each part gets its own integral, and the area is their sum.",
      definition:
        "- Find all meeting points: solve the two equations together, and keep only real points.\n" +
        "- Sketch and decide which curve bounds the region on each part.\n" +
        "- \\(x^2 + y^2 = 2kx\\) is a circle with centre (k, 0) and radius k; complete the square to see it.\n" +
        "- Area = the sum of the integrals of each boundary curve over its own part (or of upper minus lower).",
      formula: {
        label: "Two parts",
        latex: "\\text{Area} = \\int_a^c f_1(x)\\,dx + \\int_c^b f_2(x)\\,dx",
      },
      authoredExample: {
        prompt: "Find the area bounded by \\(y = \\sqrt{x}\\), the line \\(y = 2 - x\\) and the x-axis.",
        steps: [
          "They meet where \\(\\sqrt{x} = 2 - x\\), at x = 1. The line meets the x-axis at x = 2.",
          "\\(\\int_0^1 \\sqrt{x}\\,dx + \\int_1^2 (2 - x)\\,dx = \\dfrac{2}{3} + \\dfrac{1}{2}\\).",
        ],
        answer: "7/6 square units",
      },
      selfCheckExample: {
        prompt: "Where do \\(y^2 = 4x\\) and \\(x^2 + y^2 = 5\\) meet?",
        steps: ["\\(x^2 + 4x - 5 = 0\\) gives x = 1 or x = −5; x = −5 gives no real y."],
        answer: "(1, 2) and (1, −2)",
      },
      practiceSet: [
        { prompt: "Find the area bounded by y = x, y = 2 − x and the x-axis.", answer: "1 square unit" },
        { prompt: "Find the area in the first quadrant bounded by y = x², the x-axis and the line x + y = 2.", answer: "5/6 square unit" },
      ],
      pyqExampleId: "a7c662b8-8751-4215-b69b-6e971951a18c",
      traps: [
        {
          title: "One integral across the meeting point",
          body: "Past the meeting point a different curve is the boundary. One integral across it counts the wrong region.",
        },
        {
          title: "A meeting point with no real y",
          body: "Solving the equations together can give an x with no real y, such as x = −5 on y² = 4x. Discard it.",
        },
      ],
    },
  ],
};
