import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_DI_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Properties of Definite Integrals",
  title: "Properties of Definite Integrals",
  oneLineDefinition:
    "Using reflection and symmetry to evaluate without finding an antiderivative.",
  whyItMatters:
    "3 questions, 2 of them EASY. The reflection property is the main tool.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmdi-kings",
      name: "The reflection property",
      intuition:
        "Replacing \\(x\\) by \\(a+b-x\\) flips the graph inside the same interval, so the area does not change. Adding the two forms often gives something very simple.",
      definition:
        "- \\(\\displaystyle\\int_a^bf(x)\\,dx=\\int_a^bf(a+b-x)\\,dx\\).\n" +
        "- On \\(\\left[0,\\dfrac\\pi2\\right]\\) this swaps \\(\\sin\\) and \\(\\cos\\).\n" +
        "- If \\(f(x)+f(a+b-x)=k\\), then \\(I=\\dfrac{k(b-a)}{2}\\).",
      visualizationSlug: "defint-kings-reflection",
      formula: {
        label: "Reflection property",
        latex: "\\int_a^bf(x)\\,dx=\\int_a^bf(a+b-x)\\,dx",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int_1^3\\dfrac{\\sqrt x}{\\sqrt x+\\sqrt{4-x}}dx\\).",
        steps: [
          "Reflect with \\(x\\to4-x\\).",
          "Add: \\(\\displaystyle 2I=\\int_1^3 1\\,dx=2\\).",
        ],
        answer: "\\(1\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int_2^5\\dfrac{x^2}{x^2+(7-x)^2}dx\\).",
        steps: [
          "\\(f(x)+f(7-x)=1\\), so \\(I=\\dfrac{3}{2}\\).",
        ],
        answer: "\\(\\dfrac32\\)",
      },
      practiceSet: [
        { prompt: "\\(a+b-x\\) for \\([2,6]\\)?", answer: "\\(8-x\\)" },
        { prompt: "\\(\\sin\\left(\\dfrac\\pi2-x\\right)\\)?", answer: "\\(\\cos x\\)" },
        { prompt: "\\(\\displaystyle\\int_0^4 dx\\)?", answer: "\\(4\\)" },
        { prompt: "If \\(f+f_{\\text{reflected}}=1\\) on \\([0,6]\\), \\(I=\\)?", answer: "\\(3\\)" },
      ],
      pyqExampleId: "5c194c16-1c01-4a99-9b11-ca4008ff79cd",
      traps: [
        {
          title: "Forgetting to halve",
          body: "Adding the two forms gives \\(2I\\). Divide by 2 at the end.",
        },
        {
          title: "Wrong reflection",
          body: "The mirror is \\(a+b-x\\), not \\(b-x\\), unless \\(a=0\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmdi-logs",
      name: "Integrals of logs of trigonometric functions",
      intuition:
        "Reflection turns sine into cosine and tangent into cotangent. Logs then add or cancel neatly.",
      definition:
        "- \\(\\displaystyle\\int_0^{\\pi/2}\\log\\sin x\\,dx=\\int_0^{\\pi/2}\\log\\cos x\\,dx=-\\dfrac\\pi2\\log2\\).\n" +
        "- \\(\\log\\cot x=-\\log\\tan x\\), so an integral equal to its negative is \\(0\\).\n" +
        "- If \\(f(2a-x)=f(x)\\), then \\(\\displaystyle\\int_0^{2a}f=2\\int_0^af\\).\n" +
        "- \\(\\log\\sin x\\le0\\), so these integrals are negative.",
      formula: {
        label: "Standard log sine value",
        latex: "\\int_0^{\\pi/2}\\log\\sin x\\,dx=-\\dfrac\\pi2\\log 2",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int_0^{\\pi/2}\\log(2\\sin x)\\,dx\\).",
        steps: [
          "\\(\\displaystyle =\\dfrac\\pi2\\log2+\\int_0^{\\pi/2}\\log\\sin x\\,dx\\).",
          "\\(=\\dfrac\\pi2\\log2-\\dfrac\\pi2\\log2\\).",
        ],
        answer: "\\(0\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int_0^{\\pi/2}\\log(4\\sin x)\\,dx\\).",
        steps: [
          "\\(=\\dfrac\\pi2\\log4-\\dfrac\\pi2\\log2\\).",
        ],
        answer: "\\(\\dfrac\\pi2\\log2\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int_0^{\\pi/2}\\log\\cot x\\,dx\\)?", answer: "\\(0\\)" },
        { prompt: "\\(\\displaystyle\\int_0^{\\pi/2}\\log\\cos x\\,dx\\)?", answer: "\\(-\\dfrac\\pi2\\log2\\)" },
        { prompt: "Sign of \\(\\log\\sin x\\) for \\(0<x<\\dfrac\\pi2\\)?", answer: "Negative" },
        { prompt: "\\(\\sin(\\pi-x)\\)?", answer: "\\(\\sin x\\)" },
      ],
      pyqExampleId: "847ffaba-f526-4ffd-8fcc-57856b6ba5e6",
      traps: [
        {
          title: "Forgetting to double",
          body: "A range twice as long, with a symmetric integrand, gives twice the half-range value.",
        },
        {
          title: "Sign of the answer",
          body: "The log of a number below 1 is negative, so the integral is negative.",
        },
      ],
    },
  ],
};
