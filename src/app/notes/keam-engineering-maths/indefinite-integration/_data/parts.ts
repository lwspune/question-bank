import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_II_PARTS_NOTE: SubtopicNote = {
  subtopicName: "Integration by Parts",
  title: "Integration by Parts",
  oneLineDefinition:
    "Integrating a product of two different kinds of function by differentiating one and integrating the other.",
  whyItMatters:
    "6 questions, 4 of them EASY. The usual products are x with an exponential, x with sin or cos, and a power of x with log x.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemii-basic",
      name: "Choosing u and applying the formula",
      intuition:
        "Differentiate the factor that gets simpler and integrate the other one. A power of \\(x\\) gets simpler when differentiated, unless it stands beside \\(\\log x\\) or an inverse function. Those must be differentiated.",
      definition:
        "- \\(\\displaystyle\\int u\\,dv=uv-\\int v\\,du\\).\n" +
        "- Choose \\(u\\) in this order: inverse function, logarithm, power of \\(x\\), trigonometric, exponential.\n" +
        "- A lone \\(\\log x\\) or \\(\\tan^{-1}x\\) is treated as that function times 1.",
      formula: {
        label: "Integration by parts",
        latex: "\\int u\\,dv=uv-\\int v\\,du",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int x^2\\log x\\,dx\\).",
        steps: [
          "\\(u=\\log x\\) and \\(dv=x^2\\,dx\\), so \\(v=\\dfrac{x^3}{3}\\).",
          "\\(\\displaystyle \\dfrac{x^3}{3}\\log x-\\int\\dfrac{x^3}{3}\\cdot\\dfrac1x\\,dx\\).",
          "The last integral is \\(\\dfrac{x^3}{9}\\).",
        ],
        answer: "\\(\\dfrac{x^3}{3}\\log x-\\dfrac{x^3}{9}+C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int x\\sin2x\\,dx\\).",
        steps: [
          "\\(u=x\\) and \\(v=-\\dfrac{\\cos2x}{2}\\).",
          "\\(\\displaystyle -\\dfrac{x\\cos2x}{2}+\\dfrac12\\int\\cos2x\\,dx\\).",
        ],
        answer: "\\(-\\dfrac{x\\cos2x}{2}+\\dfrac{\\sin2x}{4}+C\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int\\log x\\,dx\\)?", answer: "\\(x\\log x-x+C\\)" },
        { prompt: "\\(\\displaystyle\\int xe^{2x}\\,dx\\)?", answer: "\\(\\dfrac{e^{2x}(2x-1)}{4}+C\\)" },
        { prompt: "\\(\\displaystyle\\int x\\sec^2x\\,dx\\)?", answer: "\\(x\\tan x+\\log|\\cos x|+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\tan^{-1}x\\,dx\\)?", answer: "\\(x\\tan^{-1}x-\\dfrac12\\log(1+x^2)+C\\)" },
      ],
      pyqExampleId: "b771819a-bedc-449f-bbed-514d2b212680",
      traps: [
        {
          title: "Two minus signs meet",
          body: "With \\(\\sin x\\) or \\(e^{-x}\\), \\(v\\) is negative and the formula subtracts. Write both signs down before joining them.",
        },
        {
          title: "Integrate the last term fully",
          body: "In \\(\\displaystyle\\int x^2\\log x\\,dx\\) the last integral is \\(\\displaystyle \\dfrac13\\int x^2\\,dx=\\dfrac{x^3}{9}\\). KEAM has printed the answer without this last division as an option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemii-mixed",
      name: "Simplify or substitute, then parts",
      intuition:
        "An integral such as \\(\\displaystyle\\int x^3e^{x^2}\\,dx\\) needs two moves. The substitution \\(t=x^2\\) uses one \\(x\\) and leaves \\(te^t\\), which is a standard parts question.",
      definition:
        "- In \\(x^{2n-1}e^{x^n}\\) put \\(t=x^n\\). What is left is \\(\\displaystyle \\dfrac1n\\int te^t\\,dt\\).\n" +
        "- \\(\\displaystyle\\int te^t\\,dt=e^t(t-1)+C\\).\n" +
        "- Cancel any common factor before using parts. For example \\(\\dfrac{\\cos2x}{\\cos x+\\sin x}=\\cos x-\\sin x\\).",
      formula: {
        label: "The result worth remembering",
        latex: "\\int te^t\\,dt=e^t(t-1)+C",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int x^3e^{x^2}\\,dx\\).",
        steps: [
          "Put \\(t=x^2\\), so \\(x\\,dx=\\dfrac12\\,dt\\) and \\(x^3\\,dx=\\dfrac12t\\,dt\\).",
          "\\(\\displaystyle \\dfrac12\\int te^t\\,dt=\\dfrac12e^t(t-1)\\).",
        ],
        answer: "\\(\\dfrac12e^{x^2}(x^2-1)+C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{x\\sin2x}{2\\cos x}\\,dx\\).",
        steps: [
          "\\(\\sin2x=2\\sin x\\cos x\\), so the integrand is \\(x\\sin x\\).",
          "Parts: \\(\\displaystyle -x\\cos x+\\int\\cos x\\,dx\\).",
        ],
        answer: "\\(-x\\cos x+\\sin x+C\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int e^{\\sqrt x}\\,dx\\)?", answer: "\\(2e^{\\sqrt x}(\\sqrt x-1)+C\\)", method: "Put \\(t=\\sqrt x\\), \\(dx=2t\\,dt\\)" },
        { prompt: "\\(\\displaystyle\\int x^3\\cos(x^2)\\,dx\\)?", answer: "\\(\\dfrac12\\left[x^2\\sin(x^2)+\\cos(x^2)\\right]+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{\\log x}{x^2}\\,dx\\)?", answer: "\\(-\\dfrac{\\log x+1}{x}+C\\)" },
        { prompt: "\\(\\dfrac{\\cos2x}{\\cos x+\\sin x}\\)?", answer: "\\(\\cos x-\\sin x\\)" },
      ],
      pyqExampleId: "79978f9e-39dc-475e-ab78-63345e06c569",
      traps: [
        {
          title: "One constant and one bracket",
          body: "For \\(\\displaystyle\\int x^3e^{x^2}\\,dx\\) the factor is \\(\\dfrac12\\) and the bracket is \\(x^2-1\\). Both come from \\(t=x^2\\), so the power in the bracket matches the power in the index.",
        },
        {
          title: "Do not start with parts",
          body: "Parts on \\(x^3e^{x^2}\\) with \\(u=x^3\\) fails, because \\(e^{x^2}\\) has no simple integral. Substitute first.",
        },
      ],
    },
  ],
};
