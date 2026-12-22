import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_IN_SPECIAL_NOTE: SubtopicNote = {
  subtopicName: "Integrals of Special Forms",
  title: "The eˣ[f(x) + f′(x)] Form",
  oneLineDefinition:
    "When eˣ multiplies a function plus its own derivative, the integral is eˣ times that function, plus C, with no by parts needed.",
  whyItMatters:
    "2 questions, both one-mark MCQs: eˣ(sin x + cos x) in 2024 and eˣ(sin x − cos x) in 2025. Each is a one-line answer once you see which term of the bracket is f(x), and the four options differ only in sign or in sin against cos.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamin-exform",
      name: "Finding f(x) inside the bracket",
      intuition:
        "By the product rule, the derivative of eˣ f(x) is eˣ f(x) + eˣ f′(x). Read backwards: if the bracket after eˣ is some function plus its derivative, the integral is simply eˣ times that function. The only work is to find which term is f.",
      definition:
        "- \\(\\int e^x[f(x) + f'(x)]\\,dx = e^x f(x) + C\\).\n" +
        "- Test each term of the bracket: the one whose derivative is the other term is \\(f(x)\\).\n" +
        "- A minus sign may hide f: \\(-\\cos x\\) has derivative \\(+\\sin x\\), so \\(\\sin x - \\cos x\\) is \\(f + f'\\) with \\(f = -\\cos x\\).\n" +
        "- A single fraction may need splitting first, for example \\(\\dfrac{x + 1}{(x + 2)^2} = \\dfrac{1}{x + 2} - \\dfrac{1}{(x + 2)^2}\\).\n" +
        "- If no term works, the integrand is not of this form: use by parts instead.",
      formula: {
        label: "The eˣ form",
        latex: "\\int e^x\\left[f(x) + f'(x)\\right]dx = e^x f(x) + C",
      },
      authoredExample: {
        prompt: "Find \\(\\int e^x\\left(\\dfrac{1}{x} - \\dfrac{1}{x^2}\\right)dx\\).",
        steps: [
          "Try \\(f(x) = \\dfrac{1}{x}\\): then \\(f'(x) = -\\dfrac{1}{x^2}\\), which is the other term.",
          "So the bracket is \\(f(x) + f'(x)\\), and the integral is \\(e^x f(x) + C\\).",
        ],
        answer: "\\(\\dfrac{e^x}{x} + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int e^x(x^2 + 2x)\\,dx\\).",
        steps: ["\\(f(x) = x^2\\) and \\(f'(x) = 2x\\)."],
        answer: "\\(x^2 e^x + C\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\int e^x\\left(\\tan^{-1}x + \\dfrac{1}{1 + x^2}\\right)dx\\).",
          answer: "\\(e^x\\tan^{-1}x + C\\)",
        },
        { prompt: "Find \\(\\int \\dfrac{e^x(x + 1)}{(x + 2)^2}\\,dx\\).", answer: "\\(\\dfrac{e^x}{x + 2} + C\\)" },
      ],
      pyqExampleId: "fd0f5b2c-2b8f-4d4a-a283-c76050d6ff14",
      traps: [
        {
          title: "Choosing the derivative as f",
          body: "In \\(e^x(\\sin x + \\cos x)\\), \\(f = \\cos x\\) does not work: its derivative is \\(-\\sin x\\), not \\(+\\sin x\\). Take \\(f = \\sin x\\), whose derivative \\(\\cos x\\) is the other term.",
        },
        {
          title: "Writing eˣ times the derivative",
          body: "The answer is \\(e^x f(x)\\), never \\(e^x f'(x)\\). In \\(\\int e^x(x^2 + 2x)\\,dx\\), an option \\(2x e^x\\) is the hurried pick; the answer is \\(x^2 e^x + C\\).",
        },
        {
          title: "A near miss is not the form",
          body: "\\(e^x(x^2 + 1)\\) is not \\(f + f'\\) for any simple f. By parts gives \\(\\int e^x(x^2 + 1)\\,dx = e^x(x^2 - 2x + 3) + C\\). Check the derivative before you write \\(e^x f(x)\\).",
        },
      ],
    },
  ],
};
