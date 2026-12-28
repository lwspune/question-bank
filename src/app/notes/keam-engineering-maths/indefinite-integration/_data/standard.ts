import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_II_STANDARD_NOTE: SubtopicNote = {
  subtopicName: "Standard Forms and Partial Fractions",
  title: "Standard Forms and Partial Fractions",
  oneLineDefinition:
    "Quadratic denominators and roots matched to the standard results, and fractions split into simpler ones.",
  whyItMatters:
    "7 questions, 5 of them MODERATE and 1 HARD. The working is short once the formula is matched, but the constants in front are easy to lose.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemii-table",
      name: "The standard quadratic results",
      intuition:
        "Complete the square, so that the quadratic is \\(u^2\\pm a^2\\) or \\(a^2-u^2\\). Then read the answer from the list. The number beside \\(x\\) comes out as a divisor.",
      definition:
        "- \\(\\displaystyle\\int\\dfrac{du}{\\sqrt{a^2-u^2}}=\\sin^{-1}\\dfrac ua\\) and \\(\\displaystyle\\int\\dfrac{du}{u^2+a^2}=\\dfrac1a\\tan^{-1}\\dfrac ua\\).\n" +
        "- \\(\\displaystyle\\int\\dfrac{du}{a^2-u^2}=\\dfrac{1}{2a}\\log\\left|\\dfrac{a+u}{a-u}\\right|\\) and \\(\\displaystyle\\int\\dfrac{du}{u^2-a^2}=\\dfrac{1}{2a}\\log\\left|\\dfrac{u-a}{u+a}\\right|\\).\n" +
        "- \\(\\displaystyle\\int\\dfrac{du}{\\sqrt{u^2\\pm a^2}}=\\log\\left|u+\\sqrt{u^2\\pm a^2}\\right|\\).\n" +
        "- \\(\\displaystyle\\int\\sqrt{u^2+a^2}\\,du=\\dfrac u2\\sqrt{u^2+a^2}+\\dfrac{a^2}{2}\\log\\left|u+\\sqrt{u^2+a^2}\\right|\\).",
      formula: {
        label: "Root of a sum of squares",
        latex: "\\int\\sqrt{u^2+a^2}\\,du=\\dfrac u2\\sqrt{u^2+a^2}+\\dfrac{a^2}{2}\\log\\left|u+\\sqrt{u^2+a^2}\\right|+C",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int\\sqrt{x^2-4x+8}\\,dx\\).",
        steps: [
          "\\(x^2-4x+8=(x-2)^2+2^2\\), so \\(u=x-2\\) and \\(a^2=4\\).",
          "Put these into the formula. \\(\\dfrac{a^2}{2}=2\\).",
        ],
        answer: "\\(\\dfrac{x-2}{2}\\sqrt{x^2-4x+8}+2\\log\\left|x-2+\\sqrt{x^2-4x+8}\\right|+C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{dx}{9x^2+25}\\).",
        steps: [
          "\\(9x^2+25=(3x)^2+5^2\\). Put \\(u=3x\\), so \\(dx=\\dfrac13\\,du\\).",
          "\\(\\dfrac13\\cdot\\dfrac15\\tan^{-1}\\dfrac{3x}{5}\\).",
        ],
        answer: "\\(\\dfrac{1}{15}\\tan^{-1}\\dfrac{3x}{5}+C\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int\\dfrac{dx}{\\sqrt{25-x^2}}\\)?", answer: "\\(\\sin^{-1}\\dfrac x5+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{dx}{\\sqrt{1-9x^2}}\\)?", answer: "\\(\\dfrac13\\sin^{-1}3x+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{dx}{x^2-16}\\)?", answer: "\\(\\dfrac18\\log\\left|\\dfrac{x-4}{x+4}\\right|+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{dx}{\\sqrt{x^2+4x+5}}\\)?", answer: "\\(\\log\\left|x+2+\\sqrt{x^2+4x+5}\\right|+C\\)" },
      ],
      pyqExampleId: "8da0b8b8-fee4-4a6f-99ea-36cdf5ec94d3",
      traps: [
        {
          title: "Divide by the coefficient of \\(x\\)",
          body: "\\(\\displaystyle\\int\\dfrac{dx}{\\sqrt{1-9x^2}}\\) is \\(\\dfrac13\\sin^{-1}3x\\). The \\(\\dfrac13\\) in front and the 3 inside are both needed.",
        },
        {
          title: "The log carries \\(\\dfrac{a^2}{2}\\)",
          body: "It is not always \\(\\dfrac12\\). Find \\(a^2\\) from the completed square first. When \\(a^2=2\\) the log has coefficient 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemii-hidden",
      name: "Substitute first, then use a standard form",
      intuition:
        "The numerator tells you what to call \\(u\\). If it is the derivative of \\(\\sin x-\\cos x\\), take that as \\(u\\) and write the denominator in \\(u\\). A quadratic is left, and the standard list finishes it.",
      definition:
        "- \\(u=\\sin x-\\cos x\\) has \\(du=(\\cos x+\\sin x)\\,dx\\) and \\(\\sin2x=1-u^2\\).\n" +
        "- \\(u=\\sin x+\\cos x\\) has \\(du=(\\cos x-\\sin x)\\,dx\\) and \\(\\sin2x=u^2-1\\).\n" +
        "- For \\(\\dfrac{x^2\\pm1}{x^4+kx^2+1}\\), divide by \\(x^2\\). With \\(x^2-1\\) on top use \\(t=x+\\dfrac1x\\). With \\(x^2+1\\) on top use \\(t=x-\\dfrac1x\\).",
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{x^2+1}{x^4+1}\\,dx\\).",
        steps: [
          "Divide by \\(x^2\\): \\(\\dfrac{1+\\dfrac{1}{x^2}}{x^2+\\dfrac{1}{x^2}}\\).",
          "Put \\(t=x-\\dfrac1x\\). Then \\(dt=\\left(1+\\dfrac{1}{x^2}\\right)dx\\) and \\(x^2+\\dfrac1{x^2}=t^2+2\\).",
          "\\(\\displaystyle\\int\\dfrac{dt}{t^2+2}=\\dfrac{1}{\\sqrt2}\\tan^{-1}\\dfrac{t}{\\sqrt2}\\).",
        ],
        answer: "\\(\\dfrac{1}{\\sqrt2}\\tan^{-1}\\left(\\dfrac{x^2-1}{\\sqrt2\\,x}\\right)+C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{e^x}{16-e^{2x}}\\,dx\\).",
        steps: [
          "Put \\(u=e^x\\): \\(\\displaystyle\\int\\dfrac{du}{4^2-u^2}\\).",
          "\\(\\dfrac{1}{2a}=\\dfrac18\\).",
        ],
        answer: "\\(\\dfrac18\\log\\left|\\dfrac{4+e^x}{4-e^x}\\right|+C\\)",
      },
      practiceSet: [
        { prompt: "\\(u=\\sin x+\\cos x\\). \\(\\sin2x\\) in terms of \\(u\\)?", answer: "\\(u^2-1\\)" },
        { prompt: "\\(t=x+\\dfrac1x\\). \\(x^2+\\dfrac{1}{x^2}\\)?", answer: "\\(t^2-2\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{\\cos x}{1+\\sin^2x}\\,dx\\)?", answer: "\\(\\tan^{-1}(\\sin x)+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{du}{25-4u^2}\\)?", answer: "\\(\\dfrac{1}{20}\\log\\left|\\dfrac{5+2u}{5-2u}\\right|+C\\)" },
      ],
      pyqExampleId: "ce15033f-1d88-4e4f-8e83-d9e92dac2a94",
      traps: [
        {
          title: "Match the sign to the numerator",
          body: "\\(\\sin x+\\cos x\\) on top means \\(u=\\sin x-\\cos x\\), the opposite sign. The derivative decides, not the look of the expression.",
        },
        {
          title: "Three numbers multiply in the denominator",
          body: "For \\(25-4u^2\\) the factor is \\(\\dfrac{1}{2\\cdot5\\cdot2}\\): the 2 from the formula, the 5, and the 2 beside \\(u\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemii-partial",
      name: "Splitting into partial fractions",
      intuition:
        "A fraction whose denominator factors is a sum of simpler fractions, and each of those integrates to a log. To find a numerator, cover its factor and put in the value of \\(x\\) that makes the factor zero.",
      definition:
        "- If the top degree is not smaller than the bottom degree, divide first.\n" +
        "- \\(\\dfrac{px+q}{(x-a)(x-b)}=\\dfrac{A}{x-a}+\\dfrac{B}{x-b}\\), with \\(A=\\dfrac{pa+q}{a-b}\\) and \\(B=\\dfrac{pb+q}{b-a}\\).\n" +
        "- Look for a cancelling factor first, such as \\(1-x^6=(1-x^2)(1+x^2+x^4)\\).",
      formula: {
        label: "Cover-up values",
        latex: "\\dfrac{px+q}{(x-a)(x-b)}:\\quad A=\\dfrac{pa+q}{a-b},\\quad B=\\dfrac{pb+q}{b-a}",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{x^2+2}{x^2-x}\\,dx\\).",
        steps: [
          "The degrees are equal, so divide: \\(1+\\dfrac{x+2}{x(x-1)}\\).",
          "At \\(x=0\\): \\(\\dfrac{2}{-1}=-2\\). At \\(x=1\\): \\(\\dfrac31=3\\).",
          "The integrand is \\(1-\\dfrac2x+\\dfrac{3}{x-1}\\).",
        ],
        answer: "\\(x-2\\log|x|+3\\log|x-1|+C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{5x-1}{x^2-1}\\,dx\\).",
        steps: [
          "At \\(x=1\\): \\(\\dfrac42=2\\). At \\(x=-1\\): \\(\\dfrac{-6}{-2}=3\\).",
        ],
        answer: "\\(2\\log|x-1|+3\\log|x+1|+C\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int\\dfrac{dx}{x(x+2)}\\)?", answer: "\\(\\dfrac12\\log\\left|\\dfrac{x}{x+2}\\right|+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{x^2+x+1}{x^3-1}\\,dx\\)?", answer: "\\(\\log|x-1|+C\\)" },
        { prompt: "Numerator over \\(x+1\\) when \\(\\dfrac{4}{(x+1)(x+3)}\\) is split?", answer: "2" },
        { prompt: "\\(\\dfrac{x^2}{x^2-9}\\) after dividing?", answer: "\\(1+\\dfrac{9}{x^2-9}\\)" },
      ],
      pyqExampleId: "eaf3df01-39b7-46af-98a0-11c904b81a85",
      traps: [
        {
          title: "Divide before splitting",
          body: "\\(\\dfrac{x^2+2}{x^2-x}\\) has equal degrees. Without the division the \\(x\\) term in the answer is lost.",
        },
        {
          title: "Keep the sign of the other factor",
          body: "At \\(x=-1\\) the factor \\(x-1\\) is \\(-2\\), not 2. Write the sign down before you divide.",
        },
      ],
    },
  ],
};
