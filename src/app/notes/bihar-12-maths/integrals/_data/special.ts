import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_IN_SPECIAL_NOTE: SubtopicNote = {
  subtopicName: "Integrals of Special Forms",
  title: "The eˣ{f(x) + f′(x)} Form",
  oneLineDefinition:
    "An integral of eˣ times a function plus its own derivative is eˣ times the function: no working beyond spotting f.",
  whyItMatters:
    "4 questions, all MCQs on one result, eˣ{f(x) + f′(x)}: three in 2023, with f = cos x, 1/x and x³, and one in 2024 with f = sin⁻¹x. 2026 asked it once more with f = tan⁻¹x (on the by-parts page). Spot f, check that the other term is its derivative, and the answer is eˣ f(x).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmin-exf",
      name: "The integral of eˣ{f(x) + f′(x)}",
      intuition:
        "The derivative of eˣ f(x) is eˣ f(x) + eˣ f′(x) by the product rule. Read backwards, that is this integral, so the answer can be written down at once.",
      definition:
        "- \\(\\int e^x\\{f(x) + f'(x)\\}\\,dx = e^x f(x) + C\\).\n" +
        "- Proof by parts: \\(\\int e^x f(x)\\,dx = f(x)e^x - \\int f'(x)e^x\\,dx\\), so the \\(f'(x)e^x\\) terms cancel.\n" +
        "- Find f by asking which term is the derivative of the other. The sign matters: \\(\\cos x - \\sin x\\) is \\(f + f'\\) with \\(f = \\cos x\\).\n" +
        "- Check the answer by differentiating it.",
      formula: {
        label: "The eˣ form",
        latex: "\\int e^x\\{f(x) + f'(x)\\}\\,dx = e^x f(x) + C",
      },
      authoredExample: {
        prompt: "Find \\(\\int e^x(\\tan x + \\sec^2 x)\\,dx\\).",
        steps: [
          "Take \\(f(x) = \\tan x\\); then \\(f'(x) = \\sec^2 x\\).",
          "So the integral is \\(e^x f(x) + C\\).",
        ],
        answer: "\\(e^x\\tan x + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int e^x(x + 1)\\,dx\\).",
        steps: ["\\(f(x) = x\\), \\(f'(x) = 1\\)."],
        answer: "\\(xe^x + C\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\int e^x\\left(\\log x + \\dfrac{1}{x}\\right)dx\\).", answer: "\\(e^x\\log x + C\\)" },
        { prompt: "Find \\(\\int e^x(\\sin x + \\cos x)\\,dx\\).", answer: "\\(e^x\\sin x + C\\)" },
      ],
      pyqExampleId: "b64b361f-3b2e-4415-b1d0-339110c2a21c",
      traps: [
        {
          title: "Picking the derivative as f",
          body: "In \\(e^x(\\sec^2 x + \\tan x)\\), f is \\(\\tan x\\), not \\(\\sec^2 x\\). The answer \\(e^x\\sec^2 x\\) is a common wrong option.",
        },
        {
          title: "Missing a minus sign",
          body: "\\(e^x(\\cos x - \\sin x)\\) integrates to \\(e^x\\cos x\\), because \\(\\dfrac{d}{dx}\\cos x = -\\sin x\\). Choosing \\(f = \\sin x\\) there gives \\(e^x\\sin x\\), whose derivative is \\(e^x(\\sin x + \\cos x)\\), not the integrand.",
        },
        {
          title: "A near miss is not the form",
          body: "\\(e^x(x^2 + x)\\) is not \\(f + f'\\) for any simple f. \\(e^x(x^2 + 2x)\\) is, with \\(f = x^2\\). Check the derivative exactly.",
        },
      ],
    },
  ],
};
