import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_AD_INCREASING_NOTE: SubtopicNote = {
  subtopicName: "Increasing and Decreasing Functions",
  title: "Increasing and Decreasing Functions",
  oneLineDefinition:
    "A function is increasing where its derivative is positive and decreasing where its derivative is negative, so every question here is settled by the sign of f′(x).",
  whyItMatters:
    "9 questions, the most in this chapter: three in 2023 and two in each paper from 2024 to 2026. Eight are written answers and one is a one-mark part. Four ask you to show a function is increasing on R (12x − 3 and e raised to 3x in 2023, 3x + 17 in 2024, x³ − 3x² + 4x in 2026), two ask you to prove cos x is decreasing in (0, π) (2024 and 2026), and three ask for the intervals (x² − 4x + 6 in 2023, x² − 2x and 4x³ − 6x² − 72x + 30 in 2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmad-onr",
      name: "Showing a function is increasing on R",
      intuition:
        "If the slope of the graph is positive at every real x, the graph climbs all the way. So you only have to show that f′(x) can never be zero or negative, and give the reason in words.",
      definition:
        "- **Definition:** f is strictly increasing on an interval I if \\(x_1 < x_2\\) in I gives \\(f(x_1) < f(x_2)\\), and strictly decreasing if it gives \\(f(x_1) > f(x_2)\\).\n" +
        "- **Theorem:** let f be continuous on \\([a, b]\\) and differentiable on \\((a, b)\\). If \\(f'(x) > 0\\) for each x in \\((a, b)\\), f is increasing in \\([a, b]\\); if \\(f'(x) < 0\\), f is decreasing; if \\(f'(x) = 0\\), f is constant.\n" +
        "- **Reasons that settle the sign:** a positive constant; \\(e^{kx} > 0\\) for every real x; a square is never negative.\n" +
        "- **A quadratic f′(x):** complete the square, \\(f'(x) = a(x - p)^2 + q\\). With \\(a > 0\\) and \\(q > 0\\), \\(f'(x) \\ge q > 0\\) for every x.",
      formula: {
        label: "Test for increasing on R",
        latex: "f'(x) > 0 \\text{ for every real } x \\;\\Rightarrow\\; f \\text{ is increasing on } \\mathbb{R}",
      },
      authoredExample: {
        prompt: "Show that the function given by \\(f(x) = e^{2x} + 5x\\) is increasing on R.",
        steps: [
          "\\(f'(x) = 2e^{2x} + 5\\).",
          "\\(e^{2x} > 0\\) for every real x, so \\(2e^{2x} + 5 > 5 > 0\\).",
          "So \\(f'(x) > 0\\) on R, and f is increasing on R.",
        ],
        answer: "\\(f'(x) = 2e^{2x} + 5 > 0\\) for every real x",
      },
      selfCheckExample: {
        prompt: "Show that the function given by \\(f(x) = 4 - 9x\\) is decreasing on R.",
        steps: ["\\(f'(x) = -9 < 0\\) for every real x."],
        answer: "Decreasing on R, since \\(f'(x) = -9 < 0\\)",
      },
      practiceSet: [
        { prompt: "Show that \\(f(x) = 6x + 11\\) is increasing on R.", answer: "\\(f'(x) = 6 > 0\\) for every real x" },
        { prompt: "Is \\(f(x) = e^{-x}\\) increasing or decreasing on R?", answer: "Decreasing: \\(f'(x) = -e^{-x} < 0\\), since \\(e^{-x} > 0\\)" },
      ],
      pyqExampleId: "28fabb1f-03ba-4ef2-930c-325ebf7fdbd6",
      traps: [
        {
          title: "Stating the sign without a reason",
          body: "For \\(f(x) = e^{4x}\\), writing only \\(f'(x) = 4e^{4x} > 0\\) loses the step. Add the reason: \\(e^{4x} > 0\\) for every real x.",
        },
        {
          title: "Trying values instead of all x",
          body: "Showing \\(f'(1) > 0\\) and \\(f'(2) > 0\\) proves nothing about every x. For \\(f'(x) = 3x^2 + 12x + 14\\), complete the square: \\(3(x + 2)^2 + 2 \\ge 2 > 0\\).",
        },
        {
          title: "Losing the constant when completing the square",
          body: "\\(2x^2 - 8x + 11 = 2(x^2 - 4x + 4) + 3 = 2(x - 2)^2 + 3\\). Check by expanding back; the leftover 3 is what makes the sign positive.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmad-interval",
      name: "Increasing or decreasing on a given interval",
      intuition:
        "Here the interval is given to you. Find f′(x) and decide its sign for every x inside that interval, using what you know about the function there.",
      definition:
        "- Find \\(f'(x)\\), then show it keeps one sign for every x in the open interval.\n" +
        "- Signs worth knowing: \\(\\sin x > 0\\) on \\((0, \\pi)\\); \\(\\cos x > 0\\) on \\(\\left(0, \\dfrac{\\pi}{2}\\right)\\) and \\(\\cos x < 0\\) on \\(\\left(\\dfrac{\\pi}{2}, \\pi\\right)\\); \\(\\dfrac{1}{x} > 0\\) for \\(x > 0\\).\n" +
        "- If \\(f'(x)\\) takes both signs in the interval, f is neither increasing nor decreasing there. Example: cos x on \\((0, 2\\pi)\\).",
      formula: {
        label: "Decreasing on an interval",
        latex: "f'(x) < 0 \\text{ for every } x \\in (a, b) \\;\\Rightarrow\\; f \\text{ is decreasing in } (a, b)",
      },
      authoredExample: {
        prompt: "Show that the function given by \\(f(x) = \\log x\\) is increasing on \\((0, \\infty)\\).",
        steps: [
          "\\(f'(x) = \\dfrac{1}{x}\\).",
          "For every \\(x > 0\\), \\(\\dfrac{1}{x} > 0\\).",
          "So \\(f'(x) > 0\\) on \\((0, \\infty)\\) and f is increasing there.",
        ],
        answer: "\\(f'(x) = \\dfrac{1}{x} > 0\\) for \\(x > 0\\)",
      },
      selfCheckExample: {
        prompt: "Show that the function given by \\(f(x) = x^2\\) is decreasing on \\((-\\infty, 0)\\).",
        steps: ["\\(f'(x) = 2x\\), and \\(2x < 0\\) for every \\(x < 0\\)."],
        answer: "Decreasing on \\((-\\infty, 0)\\)",
      },
      practiceSet: [
        { prompt: "Is \\(f(x) = \\tan x\\) increasing or decreasing on \\(\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)\\)?", answer: "Increasing: \\(f'(x) = \\sec^2 x > 0\\)" },
        { prompt: "Show that \\(f(x) = e^x - x\\) is increasing on \\((0, \\infty)\\).", answer: "\\(f'(x) = e^x - 1 > 0\\), since \\(e^x > 1\\) for \\(x > 0\\)" },
      ],
      pyqExampleId: "40d0fec0-349d-4ae9-bc48-4b5bee1ecbc6",
      traps: [
        {
          title: "The derivative of cos x",
          body: "\\(\\dfrac{d}{dx}(\\cos x) = -\\sin x\\), with a minus sign. Without it you would \"prove\" cos x increasing, which it is not on that interval.",
        },
        {
          title: "Forgetting to name the interval for the sign",
          body: "Write where the sign holds: \\(\\sin x > 0\\) for x in \\((0, \\pi)\\). On \\((\\pi, 2\\pi)\\), \\(\\sin x < 0\\), so the same function behaves the other way there.",
        },
        {
          title: "Calling a function decreasing on too big an interval",
          body: "On \\((0, 2\\pi)\\), \\(-\\sin x\\) is negative in the first half and positive in the second, so cos x is neither increasing nor decreasing on \\((0, 2\\pi)\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmad-find",
      name: "Finding the intervals",
      intuition:
        "The points where f′(x) = 0 cut the number line into pieces. In each piece f′(x) keeps one sign, so test one point in each piece and read off where f rises and where it falls.",
      definition:
        "- **Step 1:** find \\(f'(x)\\) and factorise it.\n" +
        "- **Step 2:** solve \\(f'(x) = 0\\); these points split the real line into disjoint intervals.\n" +
        "- **Step 3:** find the sign of \\(f'(x)\\) in each interval.\n" +
        "- **Step 4:** \\(f'(x) > 0\\) gives increasing, \\(f'(x) < 0\\) gives decreasing. Write the answer for (a) and (b) separately.",
      formula: {
        label: "Sign of f′ in each piece",
        latex: "f'(x) > 0 \\Rightarrow \\text{increasing}, \\qquad f'(x) < 0 \\Rightarrow \\text{decreasing}",
      },
      authoredExample: {
        prompt: "Find the intervals in which \\(f(x) = x^2 + 6x - 1\\) is (a) increasing (b) decreasing.",
        steps: [
          "\\(f'(x) = 2x + 6 = 2(x + 3)\\), zero at \\(x = -3\\).",
          "For \\(x > -3\\), \\(f'(x) > 0\\); for \\(x < -3\\), \\(f'(x) < 0\\).",
          "(a) Increasing in \\((-3, \\infty)\\). (b) Decreasing in \\((-\\infty, -3)\\).",
        ],
        answer: "Increasing in \\((-3, \\infty)\\), decreasing in \\((-\\infty, -3)\\)",
      },
      selfCheckExample: {
        prompt: "Find the intervals in which \\(f(x) = 5 + 8x - x^2\\) is increasing and decreasing.",
        steps: [
          "\\(f'(x) = 8 - 2x\\), zero at \\(x = 4\\).",
          "\\(f'(x) > 0\\) for \\(x < 4\\) and \\(f'(x) < 0\\) for \\(x > 4\\).",
        ],
        answer: "Increasing in \\((-\\infty, 4)\\), decreasing in \\((4, \\infty)\\)",
      },
      practiceSet: [
        { prompt: "Find the interval in which \\(f(x) = x^2 - 10x\\) is decreasing.", answer: "\\((-\\infty, 5)\\), since \\(f'(x) = 2x - 10 < 0\\) for \\(x < 5\\)" },
        { prompt: "Where is \\(f(x) = (x - 1)^3\\) increasing?", answer: "On all of R: \\(f'(x) = 3(x - 1)^2 \\ge 0\\), zero only at \\(x = 1\\)" },
      ],
      pyqExampleId: "c40acbdf-d170-4ab7-b52d-67cb24e2b963",
      traps: [
        {
          title: "Testing one side only",
          body: "For \\(f'(x) = 2x - 8\\), the sign changes at \\(x = 4\\). Test a point on each side; one test gives only one of the two intervals.",
        },
        {
          title: "Dropping a factor when factorising",
          body: "\\(6x^2 - 30x + 24 = 6(x^2 - 5x + 4) = 6(x - 1)(x - 4)\\). Check the roots by putting them back into \\(f'(x)\\) before you split the line.",
        },
        {
          title: "Answering with the roots alone",
          body: "\"x = 1 and x = 4\" is not an answer. The question asks for intervals, so write them, for example \\((-\\infty, 1)\\) and \\((4, \\infty)\\), under (a) and (b).",
        },
      ],
    },
  ],
};
