import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_AI_BETWEEN_NOTE: SubtopicNote = {
  subtopicName: "Area Between Two Curves",
  title: "Area Between Two Curves",
  oneLineDefinition:
    "Two curves that meet twice enclose a region; between the meeting points the area is the integral of the upper curve minus the lower one.",
  whyItMatters:
    "1 question, a 3-mark question in 2020: the region enclosed between the parabolas y² = 4ax and x² = 4by. That paper was set on the old RBSE syllabus, and the present NCERT book has no section on the area between two curves, so learn the method once and spend your hours on circles and parabolas against an axis.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmai-two-curves",
      name: "Upper curve minus lower curve",
      intuition:
        "Find where the two curves cross. Between the crossings one curve stays above the other, and a vertical strip reaches from the lower curve up to the upper one. Its height is the difference of the two y values, so the area is the integral of that difference.",
      definition:
        "- Solve the two equations together. Keep every real meeting point, including the origin when both curves pass through it.\n" +
        "- Write each curve as y in terms of x, with the branch that bounds the region (for \\(y^2 = kx\\) in the first quadrant, \\(y = \\sqrt{kx}\\)).\n" +
        "- Compare the two curves at a single x inside the interval; the larger value marks the top curve.\n" +
        "- Area \\(= \\displaystyle\\int_{x_1}^{x_2} (y_{\\text{upper}} - y_{\\text{lower}})\\,dx\\).\n" +
        "- With letters such as a and b in the equations, say they are positive, find the meeting point in terms of them, and simplify its powers before you substitute.",
      formula: {
        label: "Region between two curves",
        latex: "\\text{Area} = \\int_{x_1}^{x_2} \\left[y_{\\text{upper}} - y_{\\text{lower}}\\right]dx",
        symbols: [
          { symbol: "\\(x_1, x_2\\)", meaning: "x values where the two curves meet" },
          { symbol: "\\(y_{\\text{upper}}, y_{\\text{lower}}\\)", meaning: "the curve on top and the curve underneath" },
        ],
      },
      authoredExample: {
        prompt: "Find the area of the region enclosed between the parabolas \\(y = x^2\\) and \\(y = 2 - x^2\\).",
        steps: [
          "Meeting points: \\(x^2 = 2 - x^2\\), so \\(x^2 = 1\\), \\(x = -1\\) or \\(x = 1\\).",
          "At \\(x = 0\\), \\(2 - x^2 = 2\\) and \\(x^2 = 0\\), so \\(y = 2 - x^2\\) is on top.",
          "Area \\(= \\displaystyle\\int_{-1}^{1} (2 - 2x^2)\\,dx = \\left[2x - \\dfrac{2x^3}{3}\\right]_{-1}^{1}\\).",
          "\\(= \\left(2 - \\dfrac{2}{3}\\right) - \\left(-2 + \\dfrac{2}{3}\\right) = \\dfrac{8}{3}\\).",
        ],
        answer: "\\(\\dfrac{8}{3}\\) square units",
      },
      selfCheckExample: {
        prompt: "Find the area between the curves \\(y = x^2\\) and \\(y = x^3\\) for \\(0 \\le x \\le 1\\).",
        steps: ["On this interval \\(x^2 \\ge x^3\\): \\(\\displaystyle\\int_0^1 (x^2 - x^3)\\,dx = \\dfrac{1}{3} - \\dfrac{1}{4}\\)."],
        answer: "\\(\\dfrac{1}{12}\\) square unit",
      },
      practiceSet: [
        {
          prompt: "Find the area of the region enclosed between the parabolas \\(y = x^2\\) and \\(y = 8 - x^2\\).",
          answer:
            "They meet at \\(x = \\pm 2\\): \\(\\displaystyle\\int_{-2}^{2} (8 - 2x^2)\\,dx = 32 - \\dfrac{32}{3} = \\dfrac{64}{3}\\) square units.",
        },
        {
          prompt: "Find the area of the region enclosed between the curves \\(y = x^2\\) and \\(y = x^4\\).",
          answer:
            "They meet at \\(x = -1, 0, 1\\), and \\(x^2 \\ge x^4\\) between \\(-1\\) and 1: \\(\\displaystyle\\int_{-1}^{1} (x^2 - x^4)\\,dx = 2\\left(\\dfrac{1}{3} - \\dfrac{1}{5}\\right) = \\dfrac{4}{15}\\) square unit.",
        },
      ],
      pyqExampleId: "56c460bd-56e3-4ce7-a2b2-f62ad1ef3146",
      traps: [
        {
          title: "Losing the origin as a meeting point",
          body: "Solving two curves together often means cancelling an x. Cancelling throws away \\(x = 0\\); factor it out instead, so the lower limit is not lost.",
        },
        {
          title: "Fractional powers handled late",
          body: "When the meeting point has letters in it, work out its powers (such as its square root or its cube) on their own line before substituting. Most lost marks in this question come from that algebra, not the integral.",
        },
        {
          title: "Curves taken the wrong way round",
          body: "Upper minus lower must be positive between the meeting points. Check one point in between; if the answer comes out negative, the curves were swapped.",
        },
      ],
    },
  ],
};
