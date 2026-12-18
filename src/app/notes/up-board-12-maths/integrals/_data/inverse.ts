import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_IN_INVERSE_NOTE: SubtopicNote = {
  subtopicName: "Integration as the Inverse of Differentiation",
  title: "Integration as the Inverse of Differentiation",
  oneLineDefinition:
    "Every derivative read backwards is an integral: since the derivative of tan x is sec²x, the integral of sec²x is tan x + C.",
  whyItMatters:
    "2 questions: sec x(sec x + tan x) in 2023 and cosec x(cosec x + cot x) in 2025. Multiplied out, each is a sum of two derivatives from the table below, so the answer can be written straight down.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmin-standard",
      name: "Standard integrals from derivatives",
      intuition:
        "Integration undoes differentiation. Each derivative you already know, read from right to left, is an integral, and the constant C stands for every function whose derivative is the same.",
      definition:
        "- \\(\\int x^n\\,dx = \\dfrac{x^{n + 1}}{n + 1} + C\\) for \\(n \\ne -1\\); \\(\\int \\dfrac{1}{x}\\,dx = \\log|x| + C\\).\n" +
        "- \\(\\int \\sec^2 x\\,dx = \\tan x\\); \\(\\int \\operatorname{cosec}^2 x\\,dx = -\\cot x\\).\n" +
        "- \\(\\int \\sec x\\tan x\\,dx = \\sec x\\); \\(\\int \\operatorname{cosec} x\\cot x\\,dx = -\\operatorname{cosec} x\\).\n" +
        "- \\(\\int e^x\\,dx = e^x\\); \\(\\int \\sin x\\,dx = -\\cos x\\); \\(\\int \\cos x\\,dx = \\sin x\\).\n" +
        "- Multiply out a product first, then integrate term by term. Use \\(\\tan^2 x = \\sec^2 x - 1\\) and \\(\\cot^2 x = \\operatorname{cosec}^2 x - 1\\).",
      formula: {
        label: "Integration undoes differentiation",
        latex: "\\frac{d}{dx}F(x) = f(x) \\iff \\int f(x)\\,dx = F(x) + C",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\tan x(\\tan x + \\sec x)\\,dx\\).",
        steps: [
          "\\(\\tan^2 x + \\sec x\\tan x = \\sec^2 x - 1 + \\sec x\\tan x\\).",
          "Integrate each term: \\(\\tan x - x + \\sec x\\).",
        ],
        answer: "tan x − x + sec x + C",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\left(2x + \\dfrac{3}{x}\\right)dx\\).",
        steps: ["\\(x^2 + 3\\log|x|\\)."],
        answer: "x² + 3 log|x| + C",
      },
      practiceSet: [
        { prompt: "Find ∫ cot x(cot x − cosec x) dx.", answer: "−cot x − x + cosec x + C" },
        { prompt: "Find ∫ (1 + x)²/x dx.", answer: "log|x| + 2x + x²/2 + C" },
      ],
      pyqExampleId: "92b64851-77ed-4ff3-ae6a-ed645ee78b30",
      traps: [
        {
          title: "The minus signs of the cosec family",
          body: "The derivative of cot x is −cosec²x, so ∫cosec²x dx = −cot x. Dropping the minus is the commonest slip here.",
        },
        {
          title: "Leaving out C",
          body: "An indefinite integral is a family of functions. Write + C every time.",
        },
      ],
    },
  ],
};
