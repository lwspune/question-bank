import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_AI_LINE_NOTE: SubtopicNote = {
  subtopicName: "Area Bounded by a Curve and a Line",
  title: "Area Bounded by a Curve and a Line",
  oneLineDefinition:
    "A curve and a line enclose a region between the points where they meet; its area is the integral of the upper boundary minus the lower one.",
  whyItMatters:
    "2 questions, both 3-mark written answers in 2023: the region of the parabola y² = 4x cut off by the line x = 3, and the region bounded by the parabola y = x² and a horizontal line. The present NCERT book has no separate section on this, but its own strip method solves both, so give it a short revision rather than long hours.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmai-cutoff",
      name: "Region between a curve and a line",
      intuition:
        "Between the two meeting points one boundary is on top and the other below. Each thin vertical strip runs from the lower boundary up to the upper one, so its height is upper minus lower. Add the strips from one meeting point to the other.",
      definition:
        "- Solve the two equations together to find where the curve and the line meet. Those x values are the limits.\n" +
        "- Sketch the region to see which boundary is on top.\n" +
        "- Area \\(= \\displaystyle\\int_{x_1}^{x_2} (\\text{upper} - \\text{lower})\\,dx\\).\n" +
        "- Or take horizontal strips: area \\(= \\displaystyle\\int_{y_1}^{y_2} (\\text{right} - \\text{left})\\,dy\\). For a parabola like \\(y = x^2\\) cut by a horizontal line, each horizontal strip has length \\(2\\sqrt{y}\\).\n" +
        "- Asked by MP Board in 2023. The present NCERT book teaches only the area under simple curves, so treat this as an extension of that method.",
      formula: {
        label: "Upper boundary minus lower boundary",
        latex: "\\text{Area} = \\int_{x_1}^{x_2} \\left[f(x) - g(x)\\right]dx",
        symbols: [
          { symbol: "\\(f(x)\\)", meaning: "the upper boundary between the meeting points" },
          { symbol: "\\(g(x)\\)", meaning: "the lower boundary" },
          { symbol: "\\(x_1, x_2\\)", meaning: "x values where the curve and the line meet" },
        ],
      },
      authoredExample: {
        prompt: "Find the area of the region bounded by the parabola \\(y = x^2\\) and the line \\(y = x + 2\\).",
        steps: [
          "Meeting points: \\(x^2 = x + 2\\), so \\(x^2 - x - 2 = 0\\), \\((x - 2)(x + 1) = 0\\), \\(x = -1\\) or \\(x = 2\\).",
          "Between them the line is on top (at \\(x = 0\\): line 2, parabola 0).",
          "Area \\(= \\displaystyle\\int_{-1}^{2} (x + 2 - x^2)\\,dx = \\left[\\dfrac{x^2}{2} + 2x - \\dfrac{x^3}{3}\\right]_{-1}^{2}\\).",
          "\\(= \\left(2 + 4 - \\dfrac{8}{3}\\right) - \\left(\\dfrac{1}{2} - 2 + \\dfrac{1}{3}\\right) = \\dfrac{10}{3} + \\dfrac{7}{6} = \\dfrac{9}{2}\\).",
        ],
        answer: "\\(\\dfrac{9}{2}\\) square units",
      },
      selfCheckExample: {
        prompt: "Find the area of the region bounded by the parabola \\(y = x^2\\) and the line \\(y = 2x\\).",
        steps: [
          "They meet at \\(x = 0\\) and \\(x = 2\\), with the line on top: \\(\\displaystyle\\int_0^2 (2x - x^2)\\,dx = 4 - \\dfrac{8}{3}\\).",
        ],
        answer: "\\(\\dfrac{4}{3}\\) square units",
      },
      practiceSet: [
        {
          prompt: "Find the area of the region bounded by the parabola \\(y = x^2\\) and the line \\(y = x + 6\\).",
          answer:
            "They meet at \\(x = -2\\) and \\(x = 3\\); \\(\\displaystyle\\int_{-2}^{3} (x + 6 - x^2)\\,dx = \\dfrac{125}{6}\\) square units.",
        },
        {
          prompt: "Find the area of the region bounded by the parabola \\(y^2 = 9x\\) and the line \\(y = 3x\\).",
          answer:
            "They meet at \\(x = 0\\) and \\(x = 1\\), with the parabola on top: \\(\\displaystyle\\int_0^1 (3\\sqrt{x} - 3x)\\,dx = 2 - \\dfrac{3}{2} = \\dfrac{1}{2}\\) square unit.",
        },
      ],
      pyqExampleId: "7cf8d715-2057-426f-9d36-87d2eca5cb6e",
      traps: [
        {
          title: "Limits guessed, not solved",
          body: "The limits are the x values where the curve and the line meet. Solve the two equations together before writing the integral.",
        },
        {
          title: "Upper and lower swapped",
          body: "A negative answer means the line and the curve were taken the wrong way round. Test one x value between the meeting points to see which is on top.",
        },
        {
          title: "Area under the curve instead of the region",
          body: "Integrating only the parabola gives the area between the parabola and the x-axis, which lies outside the region. Subtract it from the line's area.",
        },
      ],
    },
  ],
};
