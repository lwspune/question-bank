import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_AD_INCREASING_NOTE: SubtopicNote = {
  subtopicName: "Increasing and Decreasing Functions",
  title: "Increasing and Decreasing Functions",
  oneLineDefinition:
    "f is increasing where f′(x) > 0 and decreasing where f′(x) < 0; the points where f′(x) = 0 split the line into intervals to test.",
  whyItMatters:
    "17 questions: 3 in 2023, 4 in 2024 and 5 each in 2025 and 2026. One quadratic, x² − 4x + 6, came in 2024, 2025 and 2026 (the last as an MCQ). Eight ask for the intervals: six polynomials, sin x + cos x on [0, 2π] (2023) and a trigonometric quotient (2026). Eight ask you to show a function increasing: a linear function, e^(2x), 7x² − 3 for x > 0, cos x on (π, 2π), log sin x, tan⁻¹(sin x + cos x), and two cubics whose derivative never goes negative (2025 and 2026). One asks for the least a that makes x² + ax + 1 increase on [1, 2].",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmad-intervals",
      name: "Intervals of increase and decrease",
      intuition:
        "f′ can change sign only where it is zero (or undefined). Those points cut the number line into pieces, and on each piece f′ keeps one sign, so one test value per piece decides it.",
      definition:
        "- Find \\(f'(x)\\) and factorise it.\n" +
        "- Solve \\(f'(x) = 0\\). These critical points split the domain into intervals.\n" +
        "- Take a test value in each interval: \\(f' > 0\\) means increasing there, \\(f' < 0\\) decreasing.\n" +
        "- For a trigonometric function on a given range such as \\([0, 2\\pi]\\), use only the roots of \\(f'(x) = 0\\) inside that range.\n" +
        "- A quotient: the denominator's sign matters too. If it is always positive (like \\(2 + \\cos x\\)), the sign of f′ is the sign of its numerator.",
      formula: {
        label: "Sign of the derivative",
        latex: "f'(x) > 0 \\Rightarrow f \\text{ increasing}, \\qquad f'(x) < 0 \\Rightarrow f \\text{ decreasing}",
      },
      authoredExample: {
        prompt: "Find the intervals in which \\(f(x) = 2x^3 - 9x^2 + 12x + 1\\) is increasing and decreasing.",
        steps: [
          "\\(f'(x) = 6x^2 - 18x + 12 = 6(x - 1)(x - 2)\\).",
          "Critical points 1 and 2. Test x = 0: f′ = 12 > 0. Test x = 1.5: f′ = −1.5 < 0. Test x = 3: f′ = 12 > 0.",
        ],
        answer: "Increasing on (−∞, 1) and (2, ∞); decreasing on (1, 2)",
      },
      selfCheckExample: {
        prompt: "Where is \\(f(x) = x^2 - 6x + 2\\) increasing?",
        steps: ["\\(f'(x) = 2x - 6 > 0\\) for \\(x > 3\\)."],
        answer: "(3, ∞)",
      },
      practiceSet: [
        { prompt: "Where is f(x) = x³ − 12x decreasing?", answer: "(−2, 2)" },
        { prompt: "Where is f(x) = 5 + 6x − x² increasing?", answer: "(−∞, 3)" },
      ],
      pyqExampleId: "66898db5-e0ad-476a-8f6e-5cf97f668f60",
      traps: [
        {
          title: "Testing one interval only",
          body: "Each piece between critical points needs its own test value; the sign can change at every root.",
        },
        {
          title: "Roots outside the range",
          body: "On [0, 2π], list every root of f′ in that range and test each piece. A root outside the range is not used.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmad-show",
      name: "Showing a function is increasing",
      intuition:
        "To show f increases on an interval, show f′ is positive throughout it. Usually that is a sign argument: a square, an exponential, or a trigonometric value whose sign the quadrant fixes.",
      definition:
        "- Linear \\(ax + b\\): \\(f'(x) = a\\), so it increases on R when \\(a > 0\\).\n" +
        "- \\(e^{kx}\\) with \\(k > 0\\): \\(f'(x) = ke^{kx} > 0\\) for every x.\n" +
        "- A quadratic derivative: complete the square, \\(3(x - p)^2 + q\\). If \\(q \\ge 0\\), the cubic increases on R; f′ may touch 0 at one point and the function still increases.\n" +
        "- Trigonometric: read the sign of f′ from the quadrant, e.g. \\(\\cos x > 0\\) on \\((0, \\tfrac{\\pi}{2})\\), so sin x increases there.\n" +
        "- **Least value of a parameter:** require \\(f'(x) \\ge 0\\) at every point of the interval. The tightest condition comes from the point where f′ is smallest.",
      formula: {
        label: "Test for an increasing function",
        latex: "f'(x) \\ge 0 \\text{ on } I, \\text{ zero only at isolated points} \\Rightarrow f \\text{ increasing on } I",
      },
      authoredExample: {
        prompt: "Show that \\(f(x) = x^3 + 3x^2 + 5x - 2\\) is increasing on R.",
        steps: [
          "\\(f'(x) = 3x^2 + 6x + 5 = 3(x + 1)^2 + 2\\).",
          "A square is never negative, so \\(f'(x) \\ge 2 > 0\\) for every x.",
        ],
        answer: "f′(x) = 3(x + 1)² + 2 > 0, so f is increasing on R",
      },
      selfCheckExample: {
        prompt: "Show that \\(f(x) = \\log\\cos x\\) is decreasing on \\((0, \\tfrac{\\pi}{2})\\).",
        steps: ["\\(f'(x) = -\\dfrac{\\sin x}{\\cos x} = -\\tan x\\), negative on that interval."],
        answer: "f′(x) = −tan x < 0 there",
      },
      practiceSet: [
        { prompt: "Show that f(x) = 5 − 2x is decreasing on R.", answer: "f′(x) = −2 < 0" },
        { prompt: "Find the least a for which f(x) = x² + ax + 3 is increasing on [2, 4].", answer: "−4" },
      ],
      pyqExampleId: "74dfde8c-fcd6-428a-b61e-114825d6445a",
      traps: [
        {
          title: "f′ = 0 at one point",
          body: "x³ has f′(0) = 0 but still increases on R. A zero at an isolated point does not stop a function increasing.",
        },
        {
          title: "Wrong end for the parameter",
          body: "For f′ = 2x + a, the smallest value on [p, q] is at x = p. Using x = q gives a value of a that fails near p.",
        },
      ],
    },
  ],
};
