import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_AD_MONOTONIC_NOTE: SubtopicNote = {
  subtopicName: "Increasing and Decreasing Functions",
  title: "Increasing and Decreasing Functions",
  oneLineDefinition:
    "Using the sign of the derivative to find where a function rises or falls, and the mean value theorem.",
  whyItMatters:
    "6 questions, with 2 from 2022 and 3 from 2024. Factorise the derivative and look only at its sign.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmad-intervals",
      name: "Intervals from the sign of the derivative",
      intuition:
        "A positive slope means the graph climbs. So you do not need the size of \\(f'(x)\\), only its sign. A factor that is always positive, such as \\(e^x\\), can be ignored.",
      definition:
        "- \\(f'>0\\): increasing. \\(f'<0\\): decreasing.\n" +
        "- Factorise \\(f'\\), mark its zeros on a line, and find the sign in each part.\n" +
        "- Always positive: \\(e^{\\dots}\\), \\(x^x\\), squares, and quadratics with positive leading coefficient and \\(b^2-4ac<0\\).\n" +
        "- \\(\\dfrac{d}{dx}x^x=x^x(1+\\log x)\\).\n" +
        "- Signs of \\(\\cos x\\): positive in I and IV, negative in II and III.",
      visualizationSlug: "aod-sign-of-derivative",
      formula: {
        label: "Always positive bracket",
        latex: "t^2-t+1=\\left(t-\\dfrac12\\right)^2+\\dfrac34>0",
      },
      authoredExample: {
        prompt: "Where is \\(f(x)=xe^{2x-x^2}\\) increasing?",
        steps: [
          "\\(f'(x)=e^{2x-x^2}(1+2x-2x^2)\\).",
          "Zeros of \\(2x^2-2x-1\\): \\(x=\\dfrac{1\\pm\\sqrt3}{2}\\).",
          "The bracket is positive between the zeros.",
        ],
        answer: "\\(\\left[\\dfrac{1-\\sqrt3}{2},\\dfrac{1+\\sqrt3}{2}\\right]\\)",
      },
      selfCheckExample: {
        prompt: "Where is \\(x\\log x\\) increasing?",
        steps: [
          "\\(1+\\log x>0\\) gives \\(\\log x>-1\\).",
        ],
        answer: "\\(x>\\dfrac1e\\)",
      },
      practiceSet: [
        { prompt: "\\(x^2-6x\\) increases for?", answer: "\\(x>3\\)" },
        { prompt: "\\(x^3-12x\\) decreases on?", answer: "\\((-2,2)\\)" },
        { prompt: "\\(e^{-x}\\): increasing or decreasing?", answer: "Decreasing" },
        { prompt: "Sign of \\(\\cos x\\) on \\(\\left(\\pi,\\dfrac{3\\pi}2\\right)\\)?", answer: "Negative" },
      ],
      pyqExampleId: "7035ab44-f8a7-4dbc-866d-885d5dd4e8df",
      traps: [
        {
          title: "Downward quadratic",
          body: "\\(1+x-2x^2\\) has \\(-2\\) in front, so it is positive between its zeros and negative outside. Two options had the same interval \\(\\left[-\\dfrac12,1\\right]\\) with opposite words.",
        },
        {
          title: "Take out the common factor",
          body: "\\(12\\cos x(\\sin^2x-\\sin x+1)\\): the bracket is always positive. So only the sign of \\(\\cos x\\) counts, and the long function becomes easy.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmad-always",
      name: "Functions that always increase, and the mean value theorem",
      intuition:
        "If \\(f'\\) can be written as a square, or as a square over something positive, it is never negative. Then the function rises on its whole domain, even if the slope is 0 at a point.",
      definition:
        "- \\(f'\\ge0\\), with zeros only at separate points: increasing.\n" +
        "- \\(\\sec^2x-1=\\tan^2x\\).\n" +
        "- The domain comes first: \\(\\log(1+x)\\) needs \\(x>-1\\).\n" +
        "- Mean value theorem: \\(f'(c)=\\dfrac{f(b)-f(a)}{b-a}\\) for some \\(c\\) in \\((a,b)\\).",
      visualizationSlug: "jee-mean-value-theorem",
      formula: {
        label: "Mean value theorem",
        latex: "f'(c)=\\dfrac{f(b)-f(a)}{b-a}",
      },
      authoredExample: {
        prompt: "Show that \\(f(x)=x-\\sin x\\) never decreases. Then find \\(c\\) of the mean value theorem for \\(g(x)=x^2+3x\\) on \\([1,5]\\).",
        steps: [
          "\\(f'(x)=1-\\cos x\\ge0\\).",
          "\\(\\dfrac{g(5)-g(1)}{4}=\\dfrac{40-4}{4}=9\\).",
          "\\(2c+3=9\\).",
        ],
        answer: "\\(f\\) increases everywhere, and \\(c=3\\)",
      },
      selfCheckExample: {
        prompt: "On which interval is \\(\\log(x-4)\\) increasing?",
        steps: [
          "Domain: \\(x>4\\). Derivative \\(\\dfrac{1}{x-4}>0\\) there.",
        ],
        answer: "\\((4,\\infty)\\)",
      },
      practiceSet: [
        { prompt: "Is \\(x^3\\) increasing on \\(R\\)?", answer: "Yes" },
        { prompt: "\\(f'(x)=\\dfrac{(x-1)^2}{x^2+1}\\). Increasing or decreasing?", answer: "Increasing" },
        { prompt: "\\(x^2\\) on \\([2,6]\\). \\(c\\)?", answer: "4" },
        { prompt: "Domain of \\(\\log(3+x)\\)?", answer: "\\((-3,\\infty)\\)" },
      ],
      pyqExampleId: "8f270fad-a943-4967-ab5c-2642c557965a",
      traps: [
        {
          title: "The domain limits the answer",
          body: "\\(\\log(1+x)\\) does not exist for \\(x\\le-1\\). So \\((-\\infty,\\infty)\\) cannot be right, whatever the derivative says.",
        },
        {
          title: "c must lie inside",
          body: "\\(3c^2-4c=0\\) gives 0 and \\(\\dfrac43\\). Only a value strictly between 0 and 2 is allowed. KEA left that question out of the marks as outside the syllabus.",
        },
      ],
    },
  ],
};
