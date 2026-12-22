import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_IN_PARTS_NOTE: SubtopicNote = {
  subtopicName: "Integration by Parts",
  title: "Integration by Parts",
  oneLineDefinition:
    "For a product of two functions: the first function times the integral of the second, minus the integral of the derivative of the first times that integral.",
  whyItMatters:
    "2 questions: x tan⁻¹x for 3 marks (2024), and the integral of log x as an April 2026 MCQ. Both turn on choosing the first function well, and the log x result is used again inside longer answers.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamin-byparts",
      name: "The rule and the choice of first function",
      intuition:
        "By parts trades the integral you have for a new one. The trade pays only when the first function becomes simpler on differentiating and the second can be integrated. So the whole skill is picking which function goes first.",
      definition:
        "- \\(\\int f(x)g(x)\\,dx = f(x)\\int g(x)\\,dx - \\int \\left[f'(x)\\int g(x)\\,dx\\right]dx\\).\n" +
        "- NCERT's guidance: a power of x or a polynomial is usually the first function, but if the other function is inverse trigonometric or logarithmic, that one goes first.\n" +
        "- No constant is added to \\(\\int g(x)\\,dx\\) in the middle; one C goes at the very end.\n" +
        "- The leftover integral may need division first: \\(\\dfrac{x^2}{1 + x^2} = 1 - \\dfrac{1}{1 + x^2}\\).",
      formula: {
        label: "Integration by parts",
        latex: "\\int f\\,g\\,dx = f\\int g\\,dx - \\int \\left(f'\\int g\\,dx\\right)dx",
      },
      authoredExample: {
        prompt: "Find \\(\\int x^2\\log x\\,dx\\).",
        steps: [
          "First function \\(\\log x\\), second \\(x^2\\), with \\(\\int x^2\\,dx = \\dfrac{x^3}{3}\\).",
          "\\(\\int x^2\\log x\\,dx = \\dfrac{x^3}{3}\\log x - \\int \\dfrac{1}{x} \\cdot \\dfrac{x^3}{3}\\,dx = \\dfrac{x^3}{3}\\log x - \\dfrac{1}{3}\\int x^2\\,dx\\).",
          "\\(\\dfrac{1}{3}\\int x^2\\,dx = \\dfrac{x^3}{9}\\).",
        ],
        answer: "\\(\\dfrac{x^3}{3}\\log x - \\dfrac{x^3}{9} + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int x e^{2x}\\,dx\\).",
        steps: ["First function x, second \\(e^{2x}\\): \\(\\dfrac{x e^{2x}}{2} - \\int \\dfrac{e^{2x}}{2}\\,dx\\)."],
        answer: "\\(\\dfrac{x e^{2x}}{2} - \\dfrac{e^{2x}}{4} + C\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\int x\\sec^2 x\\,dx\\).", answer: "\\(x\\tan x + \\log|\\cos x| + C\\)" },
        { prompt: "Find \\(\\int x\\cos 2x\\,dx\\).", answer: "\\(\\dfrac{x\\sin 2x}{2} + \\dfrac{\\cos 2x}{4} + C\\)" },
      ],
      pyqExampleId: "86a2fc07-25fc-416f-860b-a92f76b843e8",
      traps: [
        {
          title: "x first when an inverse function is present",
          body: "In \\(\\int x\\sin^{-1}x\\,dx\\), taking x first needs \\(\\int \\sin^{-1}x\\,dx\\), which is harder than the question. Take \\(\\sin^{-1}x\\) first and x second.",
        },
        {
          title: "The minus before the second integral",
          body: "In \\(\\int x\\cos 2x\\,dx\\) the second integral is subtracted: \\(\\dfrac{x\\sin 2x}{2} - \\int \\dfrac{\\sin 2x}{2}\\,dx\\). Dropping the minus flips the sign of the last term.",
        },
        {
          title: "A leftover fraction not divided",
          body: "A leftover such as \\(\\int \\dfrac{x^2}{x^2 + 4}\\,dx\\) needs \\(\\dfrac{x^2}{x^2 + 4} = 1 - \\dfrac{4}{x^2 + 4}\\) before it can be integrated. Stopping here loses the last marks of a 3-mark answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamin-onefn",
      name: "A single function: 1 as the second function",
      intuition:
        "Some functions, such as log x or tan⁻¹x, have no table integral, but their derivatives are simple. Write the function as itself times 1, take 1 as the second function, and by parts turns the question into one about the derivative.",
      definition:
        "- \\(\\int f(x)\\,dx = \\int f(x) \\cdot 1\\,dx = x f(x) - \\int x f'(x)\\,dx\\).\n" +
        "- \\(\\int \\log x\\,dx = x\\log x - \\int x \\cdot \\dfrac{1}{x}\\,dx = x\\log x - x + C\\).\n" +
        "- The same idea gives \\(\\int \\sin^{-1}x\\,dx\\), \\(\\int \\cos^{-1}x\\,dx\\) and \\(\\int \\tan^{-1}x\\,dx\\).\n" +
        "- Differentiate your answer to check it: it must give back the integrand.",
      formula: {
        label: "One function times 1",
        latex: "\\int f(x)\\,dx = x f(x) - \\int x f'(x)\\,dx",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\tan^{-1}x\\,dx\\).",
        steps: [
          "First function \\(\\tan^{-1}x\\), second 1: \\(x\\tan^{-1}x - \\int \\dfrac{x}{1 + x^2}\\,dx\\).",
          "The top \\(x\\) is half the derivative of \\(1 + x^2\\): \\(\\int \\dfrac{x}{1 + x^2}\\,dx = \\dfrac{1}{2}\\log(1 + x^2)\\).",
        ],
        answer: "\\(x\\tan^{-1}x - \\dfrac{1}{2}\\log(1 + x^2) + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\cos^{-1}x\\,dx\\).",
        steps: [
          "\\(x\\cos^{-1}x - \\int x \\cdot \\left(-\\dfrac{1}{\\sqrt{1 - x^2}}\\right)dx = x\\cos^{-1}x + \\int \\dfrac{x}{\\sqrt{1 - x^2}}\\,dx\\).",
          "\\(\\int \\dfrac{x}{\\sqrt{1 - x^2}}\\,dx = -\\sqrt{1 - x^2}\\).",
        ],
        answer: "\\(x\\cos^{-1}x - \\sqrt{1 - x^2} + C\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\int (\\log x)^2\\,dx\\).", answer: "\\(x(\\log x)^2 - 2x\\log x + 2x + C\\)" },
        {
          prompt: "Find \\(\\int \\log(x^2 + 1)\\,dx\\).",
          answer: "\\(x\\log(x^2 + 1) - 2x + 2\\tan^{-1}x + C\\)",
        },
      ],
      pyqExampleId: "dc0d18b4-bb32-4166-988b-70819022c098",
      traps: [
        {
          title: "Integrating a log as if it were 1/x",
          body: "\\(\\log x\\) is not a power of x, and its integral is not \\(\\dfrac{1}{x}\\) or \\((\\log x)^2\\). Only by parts, with 1 as the second function, gets it.",
        },
        {
          title: "The sign of the last term",
          body: "Two options may differ only in \\(+x\\) or \\(-x\\) at the end. Differentiate: \\(\\dfrac{d}{dx}(x\\log x) = \\log x + 1\\), so a \\(-x\\) is needed to cancel the 1.",
        },
      ],
    },
  ],
};
