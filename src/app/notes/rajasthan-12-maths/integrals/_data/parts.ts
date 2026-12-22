import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_IN_PARTS_NOTE: SubtopicNote = {
  subtopicName: "Integration by Parts",
  title: "Integration by Parts",
  oneLineDefinition:
    "For a product of two functions, integrate one, multiply it by the other, and subtract the integral of that integral times the derivative of the other; the right choice of first function makes the new integral easier.",
  whyItMatters:
    "2 questions: x sin x for a 1-mark one-line answer (2025), and cos⁻¹√(x/(a + x)) for 3 marks on the 2020 paper, which was set on the old syllabus. The rule itself is what the board tests: choose the first function, apply the formula, finish the integral that is left.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmin-ilate",
      name: "The by-parts formula and which function goes first",
      intuition:
        "By parts trades one integral for another. The trade helps only if the first function becomes simpler when it is differentiated (x becomes 1, log x becomes 1/x) and the second is easy to integrate. Choose badly and the new integral is worse than the old one.",
      definition:
        "- \\(\\int u\\,v\\,dx = u\\int v\\,dx - \\int \\left(\\dfrac{du}{dx}\\int v\\,dx\\right)dx\\), with u the first function.\n" +
        "- Order for the first function: Inverse trigonometric, Logarithmic, Algebraic, Trigonometric, Exponential (ILATE). Take the one that comes earlier.\n" +
        "- A polynomial times \\(\\sin\\), \\(\\cos\\) or \\(e^x\\): the polynomial goes first.\n" +
        "- \\(\\log x\\) or an inverse trigonometric function on its own: write it as that function times 1, and take 1 as the second.\n" +
        "- No constant is added when \\(\\int v\\,dx\\) is found inside the working; one C goes at the very end.",
      formula: {
        label: "Integration by parts",
        latex: "\\int u\\,v\\,dx = u\\int v\\,dx - \\int \\left(u'\\int v\\,dx\\right)dx",
      },
      authoredExample: {
        prompt: "Find \\(\\int x\\cos 2x\\,dx\\).",
        steps: [
          "First function x, second \\(\\cos 2x\\), with \\(\\int \\cos 2x\\,dx = \\dfrac{\\sin 2x}{2}\\).",
          "\\(\\int x\\cos 2x\\,dx = \\dfrac{x\\sin 2x}{2} - \\int 1 \\cdot \\dfrac{\\sin 2x}{2}\\,dx\\).",
          "\\(\\int \\dfrac{\\sin 2x}{2}\\,dx = -\\dfrac{\\cos 2x}{4}\\), and it is subtracted.",
        ],
        answer: "\\(\\dfrac{x\\sin 2x}{2} + \\dfrac{\\cos 2x}{4} + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int x e^{-x}\\,dx\\).",
        steps: [
          "First function x, second \\(e^{-x}\\), whose integral is \\(-e^{-x}\\).",
          "\\(-xe^{-x} - \\int (-e^{-x})\\,dx = -xe^{-x} - e^{-x}\\).",
        ],
        answer: "\\(-e^{-x}(x + 1) + C\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\int \\log x\\,dx\\).", answer: "\\(x\\log x - x + C\\)" },
        { prompt: "Find \\(\\int x\\sec^2 x\\,dx\\).", answer: "\\(x\\tan x + \\log|\\cos x| + C\\)" },
      ],
      pyqExampleId: "f77baf0a-830d-42ad-86d2-d47f80ddf6ae",
      traps: [
        {
          title: "Integrating each factor separately",
          body: "\\(\\int x\\cos 2x\\,dx\\) is not \\(\\dfrac{x^2}{2} \\cdot \\dfrac{\\sin 2x}{2}\\). The integral of a product is never the product of the integrals: use the formula.",
        },
        {
          title: "Choosing the exponential first",
          body: "With x first in \\(\\int x e^{3x}\\,dx\\), the leftover is \\(\\int \\dfrac{e^{3x}}{3}\\,dx\\), which is easy. With \\(e^{3x}\\) first, the leftover holds \\(x^2\\) and grows worse.",
        },
        {
          title: "Losing the minus of the second term",
          body: "The formula subtracts the second integral. In \\(\\int x\\cos 2x\\,dx\\) a dropped minus turns \\(+\\dfrac{\\cos 2x}{4}\\) into \\(-\\dfrac{\\cos 2x}{4}\\). Differentiate your answer to check.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmin-subparts",
      name: "A substitution that simplifies an inverse function first",
      intuition:
        "An inverse trigonometric function of an awkward root can often be tamed by a trigonometric substitution: the root turns into one trigonometric function, and the inverse function collapses to the angle itself. What is left is an inverse function of plain x, which by parts finishes.",
      definition:
        "- Pick the substitution from the expression inside: \\(\\sqrt{\\dfrac{1 - x}{1 + x}}\\) suggests \\(x = \\cos 2\\theta\\); \\(\\dfrac{2x}{1 + x^2}\\) suggests \\(x = \\tan\\theta\\); \\(1 - 2x^2\\) suggests \\(x = \\sin\\theta\\).\n" +
        "- Simplify the inverse function to a multiple of \\(\\theta\\), then write \\(\\theta\\) back in terms of x, such as \\(\\theta = \\dfrac{1}{2}\\cos^{-1}x\\).\n" +
        "- Now integrate the plain inverse function by parts, with 1 as the second function.\n" +
        "- Only the 2020 paper, set on the old syllabus, asked a question of this kind. The present NCERT book teaches both steps but prints no question like it, so give it less time than the rest of the chapter.",
      formula: {
        label: "An inverse function times 1",
        latex: "\\int \\cos^{-1}x\\,dx = x\\cos^{-1}x - \\sqrt{1 - x^2} + C",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\tan^{-1}\\sqrt{\\dfrac{1 - x}{1 + x}}\\,dx\\) for \\(-1 < x < 1\\).",
        steps: [
          "Put \\(x = \\cos 2\\theta\\): \\(\\dfrac{1 - \\cos 2\\theta}{1 + \\cos 2\\theta} = \\tan^2\\theta\\), so the integrand is \\(\\tan^{-1}(\\tan\\theta) = \\theta = \\dfrac{1}{2}\\cos^{-1}x\\).",
          "By parts with 1 as the second function: \\(\\int \\cos^{-1}x\\,dx = x\\cos^{-1}x - \\int x \\cdot \\dfrac{-1}{\\sqrt{1 - x^2}}\\,dx\\).",
          "\\(\\int \\dfrac{x}{\\sqrt{1 - x^2}}\\,dx = -\\sqrt{1 - x^2}\\), so \\(\\int \\cos^{-1}x\\,dx = x\\cos^{-1}x - \\sqrt{1 - x^2}\\).",
          "Multiply by \\(\\dfrac{1}{2}\\).",
        ],
        answer: "\\(\\dfrac{1}{2}\\left(x\\cos^{-1}x - \\sqrt{1 - x^2}\\right) + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\sin^{-1}\\left(\\dfrac{2x}{1 + x^2}\\right)dx\\) for \\(|x| \\le 1\\).",
        steps: [
          "Put \\(x = \\tan\\theta\\): \\(\\dfrac{2\\tan\\theta}{1 + \\tan^2\\theta} = \\sin 2\\theta\\), so the integrand is \\(2\\theta = 2\\tan^{-1}x\\).",
          "\\(\\int \\tan^{-1}x\\,dx = x\\tan^{-1}x - \\dfrac{1}{2}\\log(1 + x^2)\\).",
        ],
        answer: "\\(2x\\tan^{-1}x - \\log(1 + x^2) + C\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\int \\cos^{-1}(1 - 2x^2)\\,dx\\) for \\(0 \\le x \\le 1\\).",
          answer: "\\(2x\\sin^{-1}x + 2\\sqrt{1 - x^2} + C\\)",
        },
        {
          prompt: "Find \\(\\int x\\tan^{-1}x\\,dx\\).",
          answer: "\\(\\dfrac{x^2 + 1}{2}\\tan^{-1}x - \\dfrac{x}{2} + C\\)",
        },
      ],
      pyqExampleId: "35c543a5-97de-49f1-8790-3a6904ea02ad",
      traps: [
        {
          title: "Collapsing an inverse function outside its range",
          body: "\\(\\sin^{-1}(\\sin\\theta) = \\theta\\) only for \\(\\theta\\) in \\(\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]\\). State the range of x that keeps \\(\\theta\\) there.",
        },
        {
          title: "Changing the variable halfway",
          body: "Either write \\(\\theta\\) back in terms of x before integrating (as above), or change dx to \\(d\\theta\\) as well. Integrating \\(\\theta\\,dx\\) as if it were \\(\\theta\\,d\\theta\\) is wrong.",
        },
      ],
    },
  ],
};
