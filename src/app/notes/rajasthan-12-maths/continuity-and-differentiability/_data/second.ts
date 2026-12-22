import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_CD_SECOND_NOTE: SubtopicNote = {
  subtopicName: "Second Order Derivatives",
  title: "Second Order Derivatives",
  oneLineDefinition:
    "The second order derivative is the derivative of dy/dx; to show a relation, find dy/dx and d²y/dx², substitute and simplify, clearing any fraction or root first.",
  whyItMatters:
    "4 questions, all on a second derivative. One is a 2023 MCQ for y = x logₑx. The other three are written show-that answers: y = 500e^(7x) + 600e^(−7x) gives d²y/dx² = 49y (2023, an OR), y = A sin x + B cos x gives d²y/dx² + y = 0 (2025), and y = sin⁻¹x gives (1 − x²)y″ − xy′ = 0 (2026). A show-that of this kind came in 2023, 2025 and 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmcd-second",
      name: "Second derivatives and a relation in y",
      intuition:
        "Differentiate once to get dy/dx, then differentiate that answer again. Sines, cosines and exponentials such as e^(kx) come back to themselves after two steps, so their second derivative can be written as a number times y.",
      definition:
        "- \\(\\dfrac{d^2y}{dx^2} = \\dfrac{d}{dx}\\left(\\dfrac{dy}{dx}\\right)\\), also written \\(y''\\) or \\(y_2\\).\n" +
        "- \\(\\dfrac{d^2}{dx^2}e^{kx} = k^2e^{kx}\\) and \\(\\dfrac{d^2}{dx^2}e^{-kx} = k^2e^{-kx}\\), while \\(\\dfrac{d^2}{dx^2}\\sin kx = -k^2\\sin kx\\) and the same holds for \\(\\cos kx\\).\n" +
        "- So \\(y = Pe^{kx} + Qe^{-kx}\\) gives \\(y'' = k^2y\\), and \\(y = P\\sin kx + Q\\cos kx\\) gives \\(y'' = -k^2y\\).\n" +
        "- **Show-that layout:** one line for \\(\\dfrac{dy}{dx}\\), one for \\(\\dfrac{d^2y}{dx^2}\\), one rewriting it in terms of y, and the last line the relation asked.",
      formula: {
        label: "Second order derivative",
        latex: "\\frac{d^2y}{dx^2} = \\frac{d}{dx}\\left(\\frac{dy}{dx}\\right)",
      },
      authoredExample: {
        prompt: "If \\(y = 4e^{5x} - 3e^{-5x}\\), show that \\(\\dfrac{d^2y}{dx^2} = 25y\\).",
        steps: [
          "\\(\\dfrac{dy}{dx} = 20e^{5x} + 15e^{-5x}\\).",
          "\\(\\dfrac{d^2y}{dx^2} = 100e^{5x} - 75e^{-5x}\\).",
          "Take out 25: \\(\\dfrac{d^2y}{dx^2} = 25\\left(4e^{5x} - 3e^{-5x}\\right)\\).",
        ],
        answer: "\\(\\dfrac{d^2y}{dx^2} = 25y\\), as required.",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{d^2y}{dx^2}\\) if \\(y = x^2\\log x\\), \\(x > 0\\).",
        steps: ["\\(\\dfrac{dy}{dx} = 2x\\log x + x\\). Differentiate again: \\(2\\log x + 2 + 1\\)."],
        answer: "\\(2\\log x + 3\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\dfrac{d^2y}{dx^2}\\) if \\(y = xe^x\\).", answer: "\\(\\dfrac{dy}{dx} = e^x(1 + x)\\), so \\(\\dfrac{d^2y}{dx^2} = e^x(x + 2)\\)" },
        { prompt: "Find \\(\\dfrac{d^2y}{dx^2}\\) if \\(y = \\tan x\\).", answer: "\\(2\\sec^2 x\\tan x\\)" },
      ],
      pyqExampleId: "9109ddd2-5cdc-4592-a8ec-d2a1bd13dc68",
      traps: [
        {
          title: "Squaring instead of differentiating twice",
          body: "\\(\\dfrac{d^2y}{dx^2}\\) is not \\(\\left(\\dfrac{dy}{dx}\\right)^2\\). Differentiate the first derivative again; never square it.",
        },
        {
          title: "The sign that comes back",
          body: "Two steps on \\(\\sin kx\\) give \\(-k^2\\sin kx\\), but two steps on \\(e^{-kx}\\) give \\(+k^2e^{-kx}\\), because the two minus signs cancel. Mixing these up turns a plus into a minus in the relation.",
        },
        {
          title: "Stopping at the first derivative",
          body: "In an MCQ on \\(\\dfrac{d^2y}{dx^2}\\), the first derivative is usually one of the options. Check that you have differentiated twice before you choose.",
        },
        {
          title: "Only the last line",
          body: "A show-that answer earns its marks in the lines: \\(y'\\), \\(y''\\), the rewriting in terms of y and the relation. Writing 'hence proved' after skipping them loses most of the marks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmcd-clearroot",
      name: "Clear the fraction or root, then differentiate again",
      intuition:
        "When dy/dx comes out as a fraction with a root in it, differentiating that fraction again is long and the relation is hard to see. Multiply across first so that one side is a product, or square both sides, and then differentiate both sides once more.",
      definition:
        "- If \\(\\dfrac{dy}{dx} = \\dfrac{g(x)}{p(x)}\\), rewrite it as \\(p(x)\\dfrac{dy}{dx} = g(x)\\) before differentiating again.\n" +
        "- Differentiate the left side with the product rule: \\(\\dfrac{d}{dx}\\left[p\\,\\dfrac{dy}{dx}\\right] = p\\,\\dfrac{d^2y}{dx^2} + p'\\,\\dfrac{dy}{dx}\\).\n" +
        "- If y itself is a root, square first: \\(y = \\sqrt{x^2 + a}\\) becomes \\(y^2 = x^2 + a\\), and implicit differentiation gives \\(y\\dfrac{dy}{dx} = x\\).\n" +
        "- Compare the line you reach with the relation asked, and multiply through by any factor it still needs.",
      formula: {
        label: "Product rule on the cleared line",
        latex: "\\frac{d}{dx}\\left[p\\,\\frac{dy}{dx}\\right] = p\\,\\frac{d^2y}{dx^2} + p'\\,\\frac{dy}{dx}",
      },
      authoredExample: {
        prompt:
          "If \\(y = \\sqrt{x^2 + 9}\\), show that \\(y\\dfrac{d^2y}{dx^2} + \\left(\\dfrac{dy}{dx}\\right)^2 = 1\\).",
        steps: [
          "Square: \\(y^2 = x^2 + 9\\).",
          "Differentiate: \\(2y\\dfrac{dy}{dx} = 2x\\), so \\(y\\dfrac{dy}{dx} = x\\).",
          "Differentiate again, product rule on the left: \\(\\dfrac{dy}{dx}\\cdot\\dfrac{dy}{dx} + y\\dfrac{d^2y}{dx^2} = 1\\).",
        ],
        answer: "\\(y\\dfrac{d^2y}{dx^2} + \\left(\\dfrac{dy}{dx}\\right)^2 = 1\\), as required.",
      },
      selfCheckExample: {
        prompt:
          "If \\((1 + x)\\dfrac{dy}{dx} = 2\\), find \\(\\dfrac{d^2y}{dx^2}\\) in terms of \\(\\dfrac{dy}{dx}\\).",
        steps: ["Differentiate both sides: \\((1 + x)\\dfrac{d^2y}{dx^2} + \\dfrac{dy}{dx} = 0\\)."],
        answer: "\\(\\dfrac{d^2y}{dx^2} = -\\dfrac{1}{1 + x}\\dfrac{dy}{dx}\\)",
      },
      practiceSet: [
        {
          prompt: "If \\(y = \\log x\\), \\(x > 0\\), show that \\(x\\dfrac{d^2y}{dx^2} + \\dfrac{dy}{dx} = 0\\).",
          answer: "\\(x\\dfrac{dy}{dx} = 1\\); differentiating, \\(x\\dfrac{d^2y}{dx^2} + \\dfrac{dy}{dx} = 0\\)",
        },
        {
          prompt:
            "If \\(y^2 = 5x + 1\\), show that \\(y\\dfrac{d^2y}{dx^2} + \\left(\\dfrac{dy}{dx}\\right)^2 = 0\\).",
          answer: "\\(2y\\dfrac{dy}{dx} = 5\\); differentiating, \\(2\\left(\\dfrac{dy}{dx}\\right)^2 + 2y\\dfrac{d^2y}{dx^2} = 0\\); divide by 2",
        },
      ],
      pyqExampleId: "87a94b0f-8e70-410c-8c07-781fdabc05ed",
      traps: [
        {
          title: "Differentiating the root fraction head on",
          body: "Taking the derivative of a fraction like \\(\\dfrac{1}{\\sqrt{4 - x^2}}\\) needs the quotient rule and a messy simplification. Clearing the root first leads straight to the relation.",
        },
        {
          title: "Half of the product rule",
          body: "\\(\\dfrac{d}{dx}\\left[(1 + x^2)\\dfrac{dy}{dx}\\right] = (1 + x^2)\\dfrac{d^2y}{dx^2} + 2x\\dfrac{dy}{dx}\\). Writing the first term alone loses the very term the relation needs.",
        },
        {
          title: "The minus sign from inside a root",
          body: "\\(\\dfrac{d}{dx}\\sqrt{4 - x^2} = \\dfrac{-x}{\\sqrt{4 - x^2}}\\). Lose that sign and the relation you reach has a plus where the question has a minus.",
        },
      ],
    },
  ],
};
