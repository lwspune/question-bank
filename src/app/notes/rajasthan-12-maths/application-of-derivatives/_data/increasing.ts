import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_AD_INCREASING_NOTE: SubtopicNote = {
  subtopicName: "Increasing and Decreasing Functions",
  title: "Increasing and Decreasing Functions",
  oneLineDefinition:
    "The sign of f′(x) settles every question on this page: where it is positive the graph climbs, and where it is negative the graph falls.",
  whyItMatters:
    "3 questions, one each in 2020, 2023 and 2025. The 2025 MCQ asks which of sin x, cos x, tan x and sin 2x is strictly decreasing in (0, π/2). The 2023 written answer finds the intervals where x² − 4x + 6 is increasing and decreasing, and the 2020 one proves that x² − x + 1 is neither increasing nor decreasing in (−1, 1).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmad-oninterval",
      name: "Increasing, decreasing or neither on a given interval",
      intuition:
        "Picture walking along the graph from left to right. If you are always going uphill inside the interval the function is increasing there, if always downhill it is decreasing, and if you go downhill for a while and then uphill it is neither. The sign of f′(x) tells you which way you are walking at each point.",
      definition:
        "- **Strictly increasing** on I: \\(x_1 < x_2\\) in I gives \\(f(x_1) < f(x_2)\\). **Strictly decreasing**: \\(x_1 < x_2\\) gives \\(f(x_1) > f(x_2)\\).\n" +
        "- **Theorem:** suppose f is continuous on \\([a, b]\\), has a derivative at each point of \\((a, b)\\), and \\(f'(x) > 0\\) all through \\((a, b)\\). Then f is strictly increasing in \\([a, b]\\). With \\(f'(x) < 0\\) all through, it is strictly decreasing.\n" +
        "- Signs to know: \\(\\sin x > 0\\) on \\((0, \\pi)\\); \\(\\cos x > 0\\) on \\(\\left(0, \\dfrac{\\pi}{2}\\right)\\) and \\(\\cos x < 0\\) on \\(\\left(\\dfrac{\\pi}{2}, \\pi\\right)\\); \\(\\sec^2 x > 0\\) wherever \\(\\tan x\\) is defined.\n" +
        "- **Neither:** if \\(f'(x) = 0\\) at a point inside the interval and f′ changes sign there, f falls on one part and rises on the other, so it is neither increasing nor decreasing on the whole interval. Show both parts.",
      formula: {
        label: "Test on an interval",
        latex: "f'(x) > 0 \\text{ on } (a, b) \\Rightarrow \\text{increasing}, \\qquad f'(x) < 0 \\text{ on } (a, b) \\Rightarrow \\text{decreasing}",
      },
      authoredExample: {
        prompt: "Prove that the function \\(f(x) = x^2 + 4x - 3\\) is neither increasing nor decreasing in \\((-5, 1)\\).",
        steps: [
          "\\(f'(x) = 2x + 4 = 2(x + 2)\\), which is 0 at \\(x = -2\\), a point inside \\((-5, 1)\\).",
          "For x in \\((-5, -2)\\), \\(f'(x) < 0\\), so f is decreasing there.",
          "For x in \\((-2, 1)\\), \\(f'(x) > 0\\), so f is increasing there.",
          "f falls on one part of \\((-5, 1)\\) and rises on another, so it is neither increasing nor decreasing in \\((-5, 1)\\).",
        ],
        answer: "Neither: decreasing in \\((-5, -2)\\), increasing in \\((-2, 1)\\)",
      },
      selfCheckExample: {
        prompt: "Show that \\(f(x) = \\sin x\\) is strictly decreasing in \\(\\left(\\dfrac{\\pi}{2}, \\pi\\right)\\).",
        steps: ["\\(f'(x) = \\cos x\\), and \\(\\cos x < 0\\) for every x in \\(\\left(\\dfrac{\\pi}{2}, \\pi\\right)\\)."],
        answer: "\\(f'(x) < 0\\) there, so sin x is strictly decreasing",
      },
      practiceSet: [
        {
          prompt: "Which of \\(\\sin x\\) and \\(\\cos x\\) is strictly increasing in \\(\\left(\\pi, \\dfrac{3\\pi}{2}\\right)\\)?",
          answer: "\\(\\cos x\\): its derivative \\(-\\sin x\\) is positive there, since \\(\\sin x < 0\\)",
        },
        { prompt: "Show that \\(f(x) = 7x - 2\\) is strictly increasing on R.", answer: "\\(f'(x) = 7 > 0\\) for every real x" },
      ],
      pyqExampleId: "2936ec8d-4452-4743-b2f2-1f2c5436bedc",
      traps: [
        {
          title: "The sign in the derivative of cos x",
          body: "\\(\\dfrac{d}{dx}(\\cos x) = -\\sin x\\). Lose the minus and you would conclude that cos x rises in \\((0, \\pi)\\), the opposite of the truth.",
        },
        {
          title: "Proving neither with one part only",
          body: "To show a function is neither increasing nor decreasing, give one part of the interval where \\(f'(x) < 0\\) AND one where \\(f'(x) > 0\\). Showing only that \\(f'(x) = 0\\) somewhere proves nothing.",
        },
        {
          title: "A zero slope at an end point",
          body: "\\(x^2\\) is strictly increasing on \\([0, \\infty)\\) even though \\(f'(0) = 0\\): the theorem only needs \\(f'(x) > 0\\) inside the open interval.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmad-intervals",
      name: "Finding the intervals of increase and decrease",
      intuition:
        "The points where f′(x) = 0 cut the number line into pieces. Inside each piece f′(x) cannot change sign, so one test value per piece tells you whether f rises or falls there.",
      definition:
        "- **Step 1:** find \\(f'(x)\\) and factorise it fully.\n" +
        "- **Step 2:** solve \\(f'(x) = 0\\); its roots cut the real line into separate pieces.\n" +
        "- **Step 3:** find the sign of \\(f'(x)\\) in each interval, from a test value or from the signs of the factors.\n" +
        "- **Step 4:** write the answer in two parts, (i) the intervals where \\(f'(x) > 0\\) (increasing) and (ii) those where \\(f'(x) < 0\\) (decreasing).",
      formula: {
        label: "Read the sign of each factor",
        latex: "f'(x) = k(x - \\alpha)(x - \\beta),\\ \\alpha < \\beta,\\ k > 0:\\ \\ f'(x) < 0 \\text{ only on } (\\alpha, \\beta)",
      },
      authoredExample: {
        prompt: "Find the intervals in which \\(f(x) = x^3 - 12x^2 + 45x + 1\\) is (i) strictly increasing (ii) strictly decreasing.",
        steps: [
          "\\(f'(x) = 3x^2 - 24x + 45 = 3(x^2 - 8x + 15) = 3(x - 3)(x - 5)\\).",
          "\\(f'(x) = 0\\) at \\(x = 3\\) and \\(x = 5\\), giving \\((-\\infty, 3)\\), \\((3, 5)\\) and \\((5, \\infty)\\).",
          "On \\((-\\infty, 3)\\) both factors are negative, so \\(f'(x) > 0\\). On \\((3, 5)\\) only \\(x - 5\\) is negative, so \\(f'(x) < 0\\). On \\((5, \\infty)\\) both are positive, so \\(f'(x) > 0\\).",
          "(i) Strictly increasing in \\((-\\infty, 3)\\) and \\((5, \\infty)\\). (ii) Strictly decreasing in \\((3, 5)\\).",
        ],
        answer: "Increasing in \\((-\\infty, 3)\\) and \\((5, \\infty)\\); decreasing in \\((3, 5)\\)",
      },
      selfCheckExample: {
        prompt: "Find the intervals in which \\(f(x) = 7 - 10x - x^2\\) is increasing and decreasing.",
        steps: [
          "\\(f'(x) = -10 - 2x = -2(x + 5)\\), zero at \\(x = -5\\).",
          "\\(f'(x) > 0\\) for \\(x < -5\\) and \\(f'(x) < 0\\) for \\(x > -5\\).",
        ],
        answer: "Increasing in \\((-\\infty, -5)\\), decreasing in \\((-5, \\infty)\\)",
      },
      practiceSet: [
        { prompt: "Find the interval in which \\(f(x) = x^2 + 8x + 1\\) is strictly decreasing.", answer: "\\((-\\infty, -4)\\), since \\(f'(x) = 2x + 8 < 0\\) for \\(x < -4\\)" },
        { prompt: "Find the intervals in which \\(f(x) = x^3 - 12x\\) is strictly increasing.", answer: "\\(f'(x) = 3(x - 2)(x + 2)\\): increasing in \\((-\\infty, -2)\\) and \\((2, \\infty)\\)" },
      ],
      pyqExampleId: "09136fde-e24a-4b5c-bd9b-d2045976e73d",
      traps: [
        {
          title: "Reading a negative leading term the wrong way",
          body: "For \\(f'(x) = 10 - 2x\\), the derivative is positive for \\(x < 5\\), not \\(x > 5\\). Solve \\(10 - 2x > 0\\) properly, or test \\(x = 0\\).",
        },
        {
          title: "Three pieces for a cubic",
          body: "When \\(f'(x)\\) is a quadratic with two roots, there are three pieces. For \\(3(x - 3)(x - 5)\\) the function rises on BOTH outer pieces; leaving one out loses a mark.",
        },
        {
          title: "Giving the roots as the answer",
          body: "\"x = 3 and x = 5\" only marks where f turns. The question asks for intervals, so write them under (i) and (ii).",
        },
      ],
    },
  ],
};
