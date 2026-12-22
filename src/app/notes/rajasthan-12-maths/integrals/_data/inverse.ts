import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_IN_INVERSE_NOTE: SubtopicNote = {
  subtopicName: "Integration as the Inverse of Differentiation",
  title: "Antiderivatives and the Standard Formulae",
  oneLineDefinition:
    "An antiderivative of f is a function whose derivative is f; every standard integral is a derivative formula read backwards, with one constant C added at the end.",
  whyItMatters:
    "3 questions, all 1-mark parts of Section A: a 2023 MCQ on the antiderivative of √x + 1/√x, a 2023 blank on x²(1 − 1/x²), and a 2026 blank on 2x − 3 cos x + eˣ. Each is one line of working, and every longer answer in the chapter finishes with these same formulae.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmin-powerrule",
      name: "The power rule, with roots and negative powers",
      intuition:
        "Differentiating lowers a power by one, so integrating must raise it by one. Then you divide by the new power, because differentiating would bring that number down in front. Roots and fractions are just powers written another way.",
      definition:
        "- \\(\\int x^n\\,dx = \\dfrac{x^{n+1}}{n+1} + C\\) for every real \\(n \\ne -1\\).\n" +
        "- For \\(n = -1\\): \\(\\int \\dfrac{1}{x}\\,dx = \\log|x| + C\\).\n" +
        "- Write a root as a power first: \\(\\sqrt[3]{x} = x^{1/3}\\), \\(\\dfrac{1}{\\sqrt{x}} = x^{-1/2}\\), \\(\\dfrac{1}{x^4} = x^{-4}\\).\n" +
        "- A product or a quotient of powers is NOT integrated factor by factor: expand or divide first, then integrate term by term.\n" +
        "- \\(\\int k\\,f(x)\\,dx = k\\int f(x)\\,dx\\) and \\(\\int [f(x) \\pm g(x)]\\,dx = \\int f(x)\\,dx \\pm \\int g(x)\\,dx\\).",
      formula: {
        label: "Power rule",
        latex: "\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C, \\quad n \\ne -1",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\left(\\sqrt[3]{x} + \\dfrac{2}{x^3}\\right)dx\\).",
        steps: [
          "Write the terms as powers: \\(x^{1/3} + 2x^{-3}\\).",
          "\\(\\int x^{1/3}\\,dx = \\dfrac{x^{4/3}}{4/3} = \\dfrac{3}{4}x^{4/3}\\).",
          "\\(\\int 2x^{-3}\\,dx = 2 \\cdot \\dfrac{x^{-2}}{-2} = -\\dfrac{1}{x^2}\\).",
          "Add the two and write one constant.",
        ],
        answer: "\\(\\dfrac{3}{4}x^{4/3} - \\dfrac{1}{x^2} + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int (\\sqrt{x} - 1)^2\\,dx\\).",
        steps: [
          "Expand first: \\((\\sqrt{x} - 1)^2 = x - 2x^{1/2} + 1\\).",
          "\\(\\int (x - 2x^{1/2} + 1)\\,dx = \\dfrac{x^2}{2} - 2 \\cdot \\dfrac{2}{3}x^{3/2} + x\\).",
        ],
        answer: "\\(\\dfrac{x^2}{2} - \\dfrac{4}{3}x^{3/2} + x + C\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\int \\dfrac{3}{\\sqrt[4]{x}}\\,dx\\).", answer: "\\(4x^{3/4} + C\\)" },
        {
          prompt: "Find \\(\\int (x^2 + 1)^2\\,dx\\).",
          answer: "\\(\\dfrac{x^5}{5} + \\dfrac{2x^3}{3} + x + C\\)",
        },
      ],
      pyqExampleId: "2fc1ba62-f59a-4bad-a817-1d86c2fce8f0",
      traps: [
        {
          title: "Multiplying by the new power instead of dividing",
          body: "\\(\\int x^{3/4}\\,dx = \\dfrac{4}{7}x^{7/4} + C\\). Writing \\(\\dfrac{7}{4}x^{7/4}\\) multiplies by the new power; differentiate your answer and the wrong one gives \\(\\dfrac{49}{16}x^{3/4}\\), not \\(x^{3/4}\\).",
        },
        {
          title: "The power rule at n = −1",
          body: "\\(\\int x^{-1}\\,dx\\) is \\(\\log|x| + C\\). The power rule would divide by zero here, so it does not apply.",
        },
        {
          title: "Integrating a product one factor at a time",
          body: "\\(\\int x^2(x + 3)\\,dx\\) is not \\(\\dfrac{x^3}{3}\\left(\\dfrac{x^2}{2} + 3x\\right)\\). Expand to \\(x^3 + 3x^2\\) first: the answer is \\(\\dfrac{x^4}{4} + x^3 + C\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmin-termwise",
      name: "Term by term with the standard integrals",
      intuition:
        "Each standard integral is a derivative you already know, turned round. A sum is integrated one term at a time, a constant multiplier stays in front, and the answer gets a single C.",
      definition:
        "- \\(\\int \\sin x\\,dx = -\\cos x + C\\) and \\(\\int \\cos x\\,dx = \\sin x + C\\).\n" +
        "- \\(\\int \\sec^2 x\\,dx = \\tan x + C\\) and \\(\\int \\operatorname{cosec}^2 x\\,dx = -\\cot x + C\\).\n" +
        "- \\(\\int \\sec x\\tan x\\,dx = \\sec x + C\\) and \\(\\int \\operatorname{cosec} x\\cot x\\,dx = -\\operatorname{cosec} x + C\\).\n" +
        "- \\(\\int e^x\\,dx = e^x + C\\) and \\(\\int a^x\\,dx = \\dfrac{a^x}{\\log a} + C\\).\n" +
        "- \\(\\int \\dfrac{dx}{\\sqrt{1 - x^2}} = \\sin^{-1}x + C\\) and \\(\\int \\dfrac{dx}{1 + x^2} = \\tan^{-1}x + C\\).\n" +
        "- Check any answer by differentiating it: you must get the integrand back.",
      formula: {
        label: "Sum rule",
        latex: "\\int [k_1 f(x) + k_2 g(x)]\\,dx = k_1\\int f(x)\\,dx + k_2\\int g(x)\\,dx",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\left(4\\sin x + \\dfrac{3}{x} - 5^x\\right)dx\\).",
        steps: [
          "\\(\\int 4\\sin x\\,dx = -4\\cos x\\).",
          "\\(\\int \\dfrac{3}{x}\\,dx = 3\\log|x|\\).",
          "\\(\\int 5^x\\,dx = \\dfrac{5^x}{\\log 5}\\), so this term enters with a minus sign.",
        ],
        answer: "\\(-4\\cos x + 3\\log|x| - \\dfrac{5^x}{\\log 5} + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int (\\sec^2 x - 2e^x + 6x^2)\\,dx\\).",
        steps: ["Term by term: \\(\\tan x - 2e^x + 2x^3\\), then one constant."],
        answer: "\\(\\tan x - 2e^x + 2x^3 + C\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\int \\left(\\dfrac{1}{1 + x^2} - \\operatorname{cosec}^2 x\\right)dx\\).",
          answer: "\\(\\tan^{-1}x + \\cot x + C\\)",
        },
        { prompt: "Find \\(\\int (7 - 2\\sec x\\tan x)\\,dx\\).", answer: "\\(7x - 2\\sec x + C\\)" },
      ],
      pyqExampleId: "ac4351f8-0ba3-4630-8f56-6943eaaba960",
      traps: [
        {
          title: "The sign of the sine integral",
          body: "\\(\\int \\sin x\\,dx = -\\cos x + C\\), because the derivative of \\(\\cos x\\) is \\(-\\sin x\\). In a sum such as \\(\\int (6x + 4\\sin x)\\,dx\\) the answer is \\(3x^2 - 4\\cos x + C\\).",
        },
        {
          title: "A blank without its constant",
          body: "An indefinite integral is a family of functions, so the blank wants \\(+\\,C\\) at the end. Leaving it out can cost the one mark.",
        },
        {
          title: "Treating 2 to the x like e to the x",
          body: "\\(\\int 2^x\\,dx = \\dfrac{2^x}{\\log 2} + C\\). Only \\(e^x\\) is its own integral.",
        },
      ],
    },
  ],
};
