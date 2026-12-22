import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_CD_EXPLOG_NOTE: SubtopicNote = {
  subtopicName: "Derivatives of Exponential and Logarithmic Functions",
  title: "Derivatives of eˣ and log x",
  oneLineDefinition:
    "eˣ is its own derivative and log x has derivative 1/x; because e and log undo each other, an expression that mixes them often simplifies before you differentiate.",
  whyItMatters:
    "1 question so far: a 2026 Exam 2 MCQ asking the derivative of e raised to 2 log x. It is a one-mark part, and it is won in one line by simplifying the power before differentiating.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamcd-explog",
      name: "Exponential and logarithmic derivatives, and simplifying first",
      intuition:
        "The exponential and the natural logarithm are inverse functions: one undoes the other. So e raised to a log, or the log of an e power, collapses to something plain. Spot that collapse first and the derivative is often a one-line job.",
      definition:
        "- \\(\\dfrac{d}{dx}e^x = e^x\\) and, with an inside function, \\(\\dfrac{d}{dx}e^u = e^u\\dfrac{du}{dx}\\).\n" +
        "- \\(\\dfrac{d}{dx}\\log x = \\dfrac{1}{x}\\) for \\(x > 0\\), and \\(\\dfrac{d}{dx}\\log u = \\dfrac{1}{u}\\dfrac{du}{dx}\\). In this chapter log means the logarithm to base e.\n" +
        "- For a constant base \\(a > 0\\): \\(\\dfrac{d}{dx}a^x = a^x\\log a\\).\n" +
        "- **Simplify first:** \\(e^{\\log u} = u\\) for \\(u > 0\\), \\(e^{n\\log x} = e^{\\log x^n} = x^n\\), and \\(\\log e^u = u\\).\n" +
        "- Laws of logs: \\(\\log(pq) = \\log p + \\log q\\), \\(\\log\\dfrac{p}{q} = \\log p - \\log q\\), \\(\\log p^n = n\\log p\\).",
      formula: {
        label: "Exponential and log",
        latex: "\\frac{d}{dx}e^{u} = e^{u}\\frac{du}{dx}, \\qquad \\frac{d}{dx}\\log u = \\frac{1}{u}\\frac{du}{dx}",
      },
      authoredExample: {
        prompt: "Find \\(\\dfrac{d}{dx}\\left(e^x\\log x\\right)\\), \\(x > 0\\).",
        steps: [
          "Product rule: \\(\\dfrac{d}{dx}(e^x)\\cdot\\log x + e^x\\cdot\\dfrac{d}{dx}(\\log x)\\).",
          "\\(\\dfrac{d}{dx}e^x = e^x\\) and \\(\\dfrac{d}{dx}\\log x = \\dfrac{1}{x}\\).",
          "So the derivative is \\(e^x\\log x + \\dfrac{e^x}{x}\\).",
        ],
        answer: "\\(e^x\\left(\\log x + \\dfrac{1}{x}\\right)\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{d}{dx}5^x\\).",
        steps: ["The base 5 is a constant, so a factor \\(\\log 5\\) appears."],
        answer: "\\(5^x\\log 5\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\dfrac{d}{dx}\\log(\\cos x)\\).", answer: "\\(\\dfrac{-\\sin x}{\\cos x} = -\\tan x\\)" },
        { prompt: "Find \\(\\dfrac{d}{dx}e^{\\sin 2x}\\).", answer: "\\(2\\cos 2x\\,e^{\\sin 2x}\\)" },
      ],
      pyqExampleId: "dce00692-3a80-4da7-8aae-5833e6eaf758",
      traps: [
        {
          title: "Giving back the function itself",
          body: "Only \\(e^x\\) is its own derivative. When the power is not plain x, the function itself is not the answer: simplify or use the chain rule, and an option that repeats the question is the hurried pick.",
        },
        {
          title: "Not spotting that e and log cancel",
          body: "\\(e^{n\\log x}\\) is just \\(x^n\\). Differentiating it with the chain rule works too, but you must then simplify \\(e^{n\\log x}\\cdot\\dfrac{n}{x}\\) back to \\(nx^{n - 1}\\); stopping before that leaves an answer that matches no option.",
        },
        {
          title: "The power rule on aˣ",
          body: "\\(\\dfrac{d}{dx}a^x\\) is \\(a^x\\log a\\), not \\(x\\,a^{x - 1}\\). The power rule needs x in the base and a fixed power; here x is in the power.",
        },
      ],
    },
  ],
};
