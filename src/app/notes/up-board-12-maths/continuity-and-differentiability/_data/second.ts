import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_CD_SECOND_NOTE: SubtopicNote = {
  subtopicName: "Second Order Derivatives",
  title: "Second Order Derivatives",
  oneLineDefinition:
    "The second derivative is the derivative of dy/dx; most questions ask you to show that y satisfies a stated equation in y, dy/dx and d²y/dx².",
  whyItMatters:
    "22 questions: 4 in 2023, 6 in 2024, 7 in 2025 and 5 in 2026. A cos + B sin forms (d²y/dx² = −y) came in every year, and exponential sums in 2024, 2025 and twice in 2026, including Ae^(mx) + Be^(nx). Eight start from an inverse trigonometric function: sin⁻¹x giving (1 − x²)y″ − xy′ = 0 in 2023, 2025 and 2026, cos⁻¹x in 2025, e^(a cos⁻¹x) twice in 2023, and e^(tan⁻¹x) and (tan⁻¹x)² in 2025. e^y(1 + x) = 1 came twice in 2024.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmcd-second",
      name: "Second derivatives of sums of sines and exponentials",
      intuition:
        "Differentiating sin or cos twice brings the function back with a minus sign, and differentiating e^(kx) twice brings it back multiplied by k². So these functions satisfy simple equations linking y and its second derivative; to show one, differentiate twice and compare with y.",
      definition:
        "- \\(y = A\\cos kx + B\\sin kx \\Rightarrow \\dfrac{d^2y}{dx^2} = -k^2y\\).\n" +
        "- \\(y = Ae^{kx} + Be^{-kx} \\Rightarrow \\dfrac{d^2y}{dx^2} = k^2y\\).\n" +
        "- With two arbitrary constants A and B: find \\(y'\\) and \\(y''\\), then combine y, \\(y'\\) and \\(y''\\) so that A and B cancel.\n" +
        "- A product such as \\(e^{ax}\\cos bx\\) needs the product rule at each step.\n" +
        "- Method: find \\(y'\\) and \\(y''\\), substitute into the left side, and simplify to 0.",
      formula: {
        label: "Two standard results",
        latex: "y = A\\cos kx + B\\sin kx \\Rightarrow y'' = -k^{2}y, \\qquad y = Ae^{kx} + Be^{-kx} \\Rightarrow y'' = k^{2}y",
      },
      authoredExample: {
        prompt: "If \\(y = 2e^{3x} - 4e^{-3x}\\), show that \\(\\dfrac{d^2y}{dx^2} = 9y\\).",
        steps: [
          "\\(y' = 6e^{3x} + 12e^{-3x}\\).",
          "\\(y'' = 18e^{3x} - 36e^{-3x} = 9(2e^{3x} - 4e^{-3x}) = 9y\\).",
        ],
        answer: "y″ = 9y",
      },
      selfCheckExample: {
        prompt: "If \\(y = 3\\sin 2x\\), find \\(y'' + 4y\\).",
        steps: ["\\(y'' = -12\\sin 2x = -4y\\)."],
        answer: "0",
      },
      practiceSet: [
        { prompt: "If y = x⁴ + cos x, find y″.", answer: "12x² − cos x" },
        { prompt: "If y = Ae^(2x) + Be^(3x), what equation does y satisfy?", answer: "y″ − 5y′ + 6y = 0" },
      ],
      pyqExampleId: "5ced0e13-9cda-4785-b8e7-731268bef176",
      traps: [
        {
          title: "Losing the k² from the chain rule",
          body: "d²/dx² of sin kx is −k² sin kx, not −sin kx. Each differentiation brings out one k.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmcd-second-inverse",
      name: "Second derivatives of inverse trigonometric functions",
      intuition:
        "The first derivative of sin⁻¹x has a square root in it, which is awkward to differentiate again. Clear it first: multiply up so that √(1 − x²)·y′ is a simple expression, square if needed, and only then differentiate. The second derivative then appears already multiplied by (1 − x²), as the result wants.",
      definition:
        "- \\(y = \\sin^{-1}x\\): \\(\\sqrt{1 - x^2}\\,y' = 1\\). Square: \\((1 - x^2)(y')^2 = 1\\). Differentiate: \\((1 - x^2)2y'y'' - 2x(y')^2 = 0\\); divide by \\(2y'\\): \\((1 - x^2)y'' - xy' = 0\\).\n" +
        "- \\(y = e^{a\\cos^{-1}x}\\): first write \\(\\sqrt{1 - x^2}\\,y' = -ay\\), then square and differentiate in the same way.\n" +
        "- \\(y = e^{\\tan^{-1}x}\\): first write \\((1 + x^2)y' = y\\), then differentiate.\n" +
        "- Rule: rearrange so no root or fraction remains, then differentiate.",
      formula: {
        label: "Clear the root first",
        latex: "y = \\sin^{-1}x \\;\\Rightarrow\\; (1 - x^{2})(y')^{2} = 1 \\;\\Rightarrow\\; (1 - x^{2})y'' - xy' = 0",
      },
      authoredExample: {
        prompt: "If \\(y = (\\sin^{-1}x)^2\\), show that \\((1 - x^2)y'' - xy' = 2\\).",
        steps: [
          "\\(y' = \\dfrac{2\\sin^{-1}x}{\\sqrt{1 - x^2}}\\), so \\((1 - x^2)(y')^2 = 4y\\).",
          "Differentiate: \\((1 - x^2)2y'y'' - 2x(y')^2 = 4y'\\).",
          "Divide by \\(2y'\\): \\((1 - x^2)y'' - xy' = 2\\).",
        ],
        answer: "(1 − x²)y″ − xy′ = 2",
      },
      selfCheckExample: {
        prompt: "For \\(y = \\tan^{-1}x\\), write \\((1 + x^2)y'\\).",
        steps: ["\\(y' = \\dfrac{1}{1 + x^2}\\)."],
        answer: "1",
      },
      practiceSet: [
        { prompt: "For y = tan⁻¹x, find (1 + x²)y″ + 2xy′.", answer: "0" },
      ],
      pyqExampleId: "5009bae1-eabf-4154-9a60-bd3cbe864fcc",
      traps: [
        {
          title: "Differentiating the square root directly",
          body: "It works but the algebra explodes. Multiply by √(1 − x²) and square first; the stated form then falls out.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmcd-second-implicit",
      name: "Second derivatives from an implicit relation",
      intuition:
        "Take logs or rearrange so y is easy to write, differentiate once, and notice that y′ itself has a simple form. Differentiating that form again gives y″, which can then be compared with (y′)².",
      definition:
        "- From \\(e^{y}g(x) = 1\\), take logs: \\(y = -\\log g(x)\\).\n" +
        "- Differentiate twice and compare \\(y''\\) with \\((y')^2\\), or with whatever the question names.\n" +
        "- In general, express y explicitly if you can before differentiating twice.",
      formula: {
        label: "Taking logs first",
        latex: "e^{y}\\,g(x) = 1 \\;\\Rightarrow\\; y = -\\log g(x)",
      },
      authoredExample: {
        prompt: "If \\(e^{y}x = 1\\) for \\(x > 0\\), show that \\(y'' = (y')^2\\).",
        steps: [
          "\\(y = -\\log x\\), \\(y' = -\\dfrac{1}{x}\\), \\(y'' = \\dfrac{1}{x^2}\\).",
          "\\((y')^2 = \\dfrac{1}{x^2} = y''\\).",
        ],
        answer: "y″ = (y′)²",
      },
      selfCheckExample: {
        prompt: "If \\(y = \\log(2x + 1)\\), find \\(y''\\).",
        steps: ["\\(y' = \\dfrac{2}{2x + 1}\\)."],
        answer: "−4/(2x + 1)²",
      },
      practiceSet: [
        { prompt: "If y = log x, what is y″?", answer: "−1/x²" },
      ],
      pyqExampleId: "dccf4d86-5426-45ea-8465-be31a8c650ce",
      traps: [
        {
          title: "Sign of y′",
          body: "y = −log g(x) gives y′ = −g′(x)/g(x). Squaring removes the sign, but a wrong sign in y′ is still an error in the working.",
        },
      ],
    },
  ],
};
