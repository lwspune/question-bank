import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_II_LOGARITHM_NOTE: SubtopicNote = {
  subtopicName: "Integrals That Give a Logarithm",
  title: "Integrals That Give a Logarithm",
  oneLineDefinition:
    "Fractions whose numerator is the derivative of the denominator, including exponential fractions that need one step to reach that shape.",
  whyItMatters:
    "8 questions, 7 of them EASY. Check this pattern first whenever the integrand is a fraction.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemii-fprime",
      name: "Derivative on top, function below",
      intuition:
        "Differentiate the denominator before anything else. If the numerator matches it, apart from a constant, the answer is that constant times the log of the denominator.",
      definition:
        "- \\(\\displaystyle\\int\\dfrac{f'(x)}{f(x)}\\,dx=\\log|f(x)|+C\\).\n" +
        "- Take common powers of \\(x\\) out of the numerator and denominator first.\n" +
        "- If the two degrees are equal, divide: write the numerator as a multiple of the denominator plus a remainder.",
      formula: {
        label: "Logarithmic form",
        latex: "\\int\\dfrac{f'(x)}{f(x)}\\,dx=\\log|f(x)|+C",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{x^2+4x+7}{x^2+2x+5}\\,dx\\).",
        steps: [
          "The degrees are equal, so write the numerator as \\((x^2+2x+5)+(2x+2)\\).",
          "The integrand is \\(1+\\dfrac{2x+2}{x^2+2x+5}\\).",
          "\\(2x+2\\) is the derivative of the denominator.",
        ],
        answer: "\\(x+\\log(x^2+2x+5)+C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{6x+12}{x^2+4x+9}\\,dx\\).",
        steps: [
          "The denominator has derivative \\(2x+4\\), and \\(6x+12=3(2x+4)\\).",
        ],
        answer: "\\(3\\log(x^2+4x+9)+C\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int\\dfrac{x}{x^2+7}\\,dx\\)?", answer: "\\(\\dfrac12\\log(x^2+7)+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{\\cos x}{3+\\sin x}\\,dx\\)?", answer: "\\(\\log(3+\\sin x)+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{dx}{x\\log x}\\)?", answer: "\\(\\log|\\log x|+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{e^x-e^{-x}}{e^x+e^{-x}}\\,dx\\)?", answer: "\\(\\log(e^x+e^{-x})+C\\)" },
      ],
      pyqExampleId: "ba2d597d-b065-4c2c-ba04-c505168acee2",
      traps: [
        {
          title: "A minus \\(x^2\\) below gives a minus outside",
          body: "For \\(\\dfrac{x}{8-x^2}\\) the derivative of the denominator is \\(-2x\\), so the factor is \\(-\\dfrac12\\).",
        },
        {
          title: "A squared denominator is not a log",
          body: "\\(\\displaystyle\\int\\dfrac{f'}{f^2}\\,dx=-\\dfrac1f\\). The log appears only when \\(f\\) is to the first power.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemii-exponential",
      name: "Fractions with e to the x",
      intuition:
        "Multiply the numerator and the denominator by a power of \\(e^x\\) so that the negative index goes. The numerator then turns into the derivative of the denominator.",
      definition:
        "- \\(\\dfrac{1}{1+e^{-x}}=\\dfrac{e^x}{e^x+1}\\).\n" +
        "- \\(\\dfrac{1}{1+e^x}=1-\\dfrac{e^x}{1+e^x}\\).\n" +
        "- \\(\\log(1+e^{-x})=\\log(1+e^x)-x\\), which links the two printed forms of an answer.",
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{dx}{e^x+4}\\).",
        steps: [
          "Multiply above and below by \\(e^{-x}\\): \\(\\dfrac{e^{-x}}{1+4e^{-x}}\\).",
          "The denominator has derivative \\(-4e^{-x}\\).",
        ],
        answer: "\\(-\\dfrac14\\log(1+4e^{-x})+C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{e^x}{e^x-2e^{-x}}\\,dx\\).",
        steps: [
          "Multiply above and below by \\(e^x\\): \\(\\dfrac{e^{2x}}{e^{2x}-2}\\).",
          "The denominator has derivative \\(2e^{2x}\\).",
        ],
        answer: "\\(\\dfrac12\\log|e^{2x}-2|+C\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int\\dfrac{dx}{1-e^{-x}}\\)?", answer: "\\(\\log|e^x-1|+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{e^{2x}}{1+e^{2x}}\\,dx\\)?", answer: "\\(\\dfrac12\\log(1+e^{2x})+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{dx}{1+e^{2x}}\\)?", answer: "\\(x-\\dfrac12\\log(1+e^{2x})+C\\)" },
        { prompt: "\\(\\log(1+e^{-2x})\\) in terms of \\(e^{2x}\\)?", answer: "\\(\\log(1+e^{2x})-2x\\)" },
      ],
      pyqExampleId: "4a0bdd96-e3d3-4faa-b32e-cc71d7459b31",
      traps: [
        {
          title: "Count both factors",
          body: "For \\(1+5e^{2x}\\) the derivative is \\(10e^{2x}\\), so the coefficient is \\(\\dfrac1{10}\\). KEAM has offered the answer that forgets the 2 from the index.",
        },
        {
          title: "\\(\\dfrac{1}{1+e^x}\\) is not \\(\\log(1+e^x)\\)",
          body: "The numerator 1 is not the derivative of \\(1+e^x\\). Split it as \\(1-\\dfrac{e^x}{1+e^x}\\) first.",
        },
      ],
    },
  ],
};
