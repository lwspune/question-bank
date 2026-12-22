import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_IN_PARTS_NOTE: SubtopicNote = {
  subtopicName: "Integration by Parts",
  title: "Integration by Parts and the eˣ Form",
  oneLineDefinition:
    "For a product, keep one function and integrate the other, then subtract the integral of the derivative times that integral; eˣ times a function plus its own derivative integrates straight to eˣ f(x).",
  whyItMatters:
    "4 questions: a 2023 fill-in-the-blank on eˣ[f(x) + f′(x)], the integral of x eˣ for 2 marks (2024), x tan⁻¹x for 4 marks (2024, the OR), and x eˣ/(1 + x)² for 4 marks (2025, the OR), which is the eˣ form once the fraction is split.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmin-firstfn",
      name: "The by-parts rule and the choice of first function",
      intuition:
        "By parts swaps the integral you have for one that is easier. That works only if the first function gets simpler when you differentiate it and the second is one you can integrate, so the choice of first function is the whole question.",
      definition:
        "- \\(\\int f(x)\\,g(x)\\,dx = f(x)\\int g(x)\\,dx - \\int \\left[f'(x)\\int g(x)\\,dx\\right]dx\\): the first function times the integral of the second, minus the integral of (the derivative of the first times the integral of the second).\n" +
        "- With a polynomial and a sine, cosine or exponential, take the polynomial as the first function.\n" +
        "- With an inverse trigonometric or a logarithmic function, take that one as the first function. A common memory aid for the order is ILATE: Inverse trigonometric, Logarithmic, Algebraic, Trigonometric, Exponential.\n" +
        "- For \\(\\log x\\) or \\(\\sin^{-1}x\\) on its own, take 1 as the second function.\n" +
        "- In a 4-mark answer, name the first and second functions, write the rule, then finish the integral that is left (it may need division or an identity).",
      formula: {
        label: "Integration by parts",
        latex: "\\int f\\,g\\,dx = f\\int g\\,dx - \\int \\left(f'\\int g\\,dx\\right)dx",
      },
      authoredExample: {
        prompt: "Find \\(\\int x\\sin 3x\\,dx\\).",
        steps: [
          "First function x (algebraic), second \\(\\sin 3x\\), with \\(\\int \\sin 3x\\,dx = -\\dfrac{\\cos 3x}{3}\\).",
          "\\(\\int x\\sin 3x\\,dx = -\\dfrac{x\\cos 3x}{3} - \\int 1 \\cdot \\left(-\\dfrac{\\cos 3x}{3}\\right)dx = -\\dfrac{x\\cos 3x}{3} + \\dfrac{1}{3}\\int \\cos 3x\\,dx\\).",
          "\\(\\dfrac{1}{3}\\int \\cos 3x\\,dx = \\dfrac{\\sin 3x}{9}\\).",
        ],
        answer: "\\(-\\dfrac{x\\cos 3x}{3} + \\dfrac{\\sin 3x}{9} + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\sin^{-1}x\\,dx\\).",
        steps: [
          "First function \\(\\sin^{-1}x\\), second 1: \\(x\\sin^{-1}x - \\int \\dfrac{x}{\\sqrt{1 - x^2}}\\,dx\\).",
          "\\(\\int \\dfrac{x}{\\sqrt{1 - x^2}}\\,dx = -\\sqrt{1 - x^2}\\).",
        ],
        answer: "\\(x\\sin^{-1}x + \\sqrt{1 - x^2} + C\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\int x^2 e^x\\,dx\\).", answer: "\\(e^x(x^2 - 2x + 2) + C\\)" },
        {
          prompt: "Find \\(\\int (x + 2)\\log x\\,dx\\).",
          answer: "\\(\\left(\\dfrac{x^2}{2} + 2x\\right)\\log x - \\dfrac{x^2}{4} - 2x + C\\)",
        },
      ],
      pyqExampleId: "6cfd9ceb-5afc-4eb3-81c7-bbec70d4450a",
      traps: [
        {
          title: "The wrong first function",
          body: "In \\(\\int x^3\\log x\\,dx\\), taking \\(x^3\\) first leaves \\(\\int \\log x\\) inside, which is harder. Take \\(\\log x\\) first: its derivative \\(\\dfrac{1}{x}\\) cancels a power of x.",
        },
        {
          title: "The minus sign of the second term",
          body: "Dropping the minus in \\(\\int x\\cos x\\,dx\\) gives \\(x\\sin x - \\cos x\\). The right answer is \\(x\\sin x + \\cos x + C\\): differentiate it to check.",
        },
        {
          title: "A fraction left over",
          body: "After by parts, a leftover such as \\(\\int \\dfrac{x^3}{1 + x^2}\\,dx\\) needs division first: \\(\\dfrac{x^3}{1 + x^2} = x - \\dfrac{x}{1 + x^2}\\). Stopping before this step loses the last marks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmin-exform",
      name: "The eˣ[f(x) + f′(x)] form",
      intuition:
        "The derivative of eˣ f(x) is eˣ f(x) + eˣ f′(x). So when the bracket after eˣ is a function plus its own derivative, the answer can be written down at once, with no by parts at all.",
      definition:
        "- \\(\\int e^x[f(x) + f'(x)]\\,dx = e^x f(x) + C\\).\n" +
        "- To use it, find the term in the bracket whose derivative is the other term: that term is \\(f(x)\\).\n" +
        "- If the bracket is one fraction, split it first, for example by writing the numerator as the denominator's base minus a number.\n" +
        "- In a written answer, state \\(f(x)\\) and \\(f'(x)\\) before writing the result.",
      formula: {
        label: "The eˣ form",
        latex: "\\int e^x\\left[f(x) + f'(x)\\right]dx = e^x f(x) + C",
      },
      authoredExample: {
        prompt: "Find \\(\\int e^x\\left(\\sin^{-1}x + \\dfrac{1}{\\sqrt{1 - x^2}}\\right)dx\\).",
        steps: [
          "\\(f(x) = \\sin^{-1}x\\) and \\(f'(x) = \\dfrac{1}{\\sqrt{1 - x^2}}\\).",
          "The bracket is \\(f(x) + f'(x)\\), so the integral is \\(e^x f(x) + C\\).",
        ],
        answer: "\\(e^x\\sin^{-1}x + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int e^x(x^3 + 3x^2)\\,dx\\).",
        steps: ["\\(f(x) = x^3\\) and \\(f'(x) = 3x^2\\)."],
        answer: "\\(x^3 e^x + C\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\int e^x(\\tan x + \\sec^2 x)\\,dx\\).", answer: "\\(e^x\\tan x + C\\)" },
        { prompt: "Find \\(\\int e^x(\\cot x - \\operatorname{cosec}^2 x)\\,dx\\).", answer: "\\(e^x\\cot x + C\\)" },
      ],
      pyqExampleId: "e79dedae-e1ba-4f5d-b9e7-aac77a4e51a4",
      traps: [
        {
          title: "Picking the wrong f",
          body: "In \\(\\int e^x\\left(\\log x + \\dfrac{1}{x}\\right)dx\\), f is \\(\\log x\\), because its derivative is \\(\\dfrac{1}{x}\\). The answer is \\(e^x\\log x + C\\), not \\(\\dfrac{e^x}{x} + C\\).",
        },
        {
          title: "A sign that hides f",
          body: "In \\(e^x(\\sin x - \\cos x)\\), f is not \\(\\sin x\\) (its derivative is \\(+\\cos x\\)). Take \\(f = -\\cos x\\): then \\(f' = \\sin x\\), and the integral is \\(-e^x\\cos x + C\\).",
        },
        {
          title: "The blank wants all of it",
          body: "For the one-mark blank, write \\(e^x f(x) + C\\). Writing only \\(f(x)\\), or leaving out C, does not complete the blank.",
        },
      ],
    },
  ],
};
