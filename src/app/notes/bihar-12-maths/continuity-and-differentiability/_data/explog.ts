import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_CD_EXPLOG_NOTE: SubtopicNote = {
  subtopicName: "Derivatives of Exponential and Logarithmic Functions",
  title: "Derivatives of Exponential and Logarithmic Functions",
  oneLineDefinition:
    "eˣ is its own derivative, aˣ picks up log a, and log x gives 1/x; use the laws of logs before differentiating.",
  whyItMatters:
    "15 questions, all MCQs: 4 in 2023, 2 in 2024, 7 in 2025 and 2 in 2026. Four ask the log of a power, log xⁿ with n = 9, 100, 2 or n itself, whose derivative is n/x; three ask the log of a product, log 5x or log 10x, or a product of logs equal to 1. The others are log cos x and seven on eˣ and aˣ with the chain rule: e^(−3x), e^(3 − 2x), e^(x²), e^(x − a), 11ˣ and aˣ.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmcd-exp",
      name: "Exponential functions",
      intuition:
        "eˣ does not change when differentiated. Any other exponent brings its own derivative out in front, by the chain rule, and another base brings log a.",
      definition:
        "- \\(\\dfrac{d}{dx}e^x = e^x\\) and \\(\\dfrac{d}{dx}e^{u} = e^{u}\\,u'\\).\n" +
        "- \\(\\dfrac{d}{dx}a^x = a^x\\log a\\) for a constant base \\(a > 0\\).\n" +
        "- Examples: \\(\\dfrac{d}{dx}e^{x^2} = 2xe^{x^2}\\), \\(\\dfrac{d}{dx}e^{x - a} = e^{x - a}\\).",
      formula: {
        label: "Exponentials",
        latex: "\\frac{d}{dx}e^{u} = e^{u}\\frac{du}{dx}, \\qquad \\frac{d}{dx}a^x = a^x\\log a",
      },
      authoredExample: {
        prompt: "Find \\(\\dfrac{d}{dx}(e^{\\sin x} + 7^x)\\).",
        steps: [
          "\\(\\dfrac{d}{dx}e^{\\sin x} = e^{\\sin x}\\cos x\\).",
          "\\(\\dfrac{d}{dx}7^x = 7^x\\log 7\\).",
        ],
        answer: "\\(\\cos x\\,e^{\\sin x} + 7^x\\log 7\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{d}{dx}2^{3x}\\).",
        steps: ["\\(2^{3x}\\log 2 \\cdot 3\\)."],
        answer: "\\(3 \\cdot 2^{3x}\\log 2\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\dfrac{d}{dx}e^{\\sqrt{x}}\\).", answer: "\\(\\dfrac{e^{\\sqrt{x}}}{2\\sqrt{x}}\\)" },
        { prompt: "Find \\(\\dfrac{d}{dx}(x^2e^x)\\).", answer: "\\(e^x(x^2 + 2x)\\)" },
      ],
      pyqExampleId: "5d8ca131-e56f-4dc5-8674-9ff89bc20efd",
      traps: [
        {
          title: "Treating aˣ as a power of x",
          body: "\\(\\dfrac{d}{dx}6^x = 6^x\\log 6\\), not \\(x \\cdot 6^{x-1}\\). The power rule needs x in the base.",
        },
        {
          title: "e^(x²) is not e^(2x)",
          body: "\\(e^{x^2}\\) has exponent \\(x^2\\); its derivative is \\(2xe^{x^2}\\). The option \\(2xe^{2x}\\) mixes up the exponent.",
        },
        {
          title: "The sign of a negative exponent",
          body: "\\(\\dfrac{d}{dx}e^{-4x} = -4e^{-4x}\\). The option \\(\\dfrac{e^{-4x}}{-4}\\) is the integral, not the derivative.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmcd-log",
      name: "Logarithmic functions and the laws of logs",
      intuition:
        "Before differentiating a log, use the laws of logs to break it up: a power comes down in front, a product becomes a sum, and a log of a number is a constant.",
      definition:
        "- \\(\\dfrac{d}{dx}\\log x = \\dfrac{1}{x}\\) and \\(\\dfrac{d}{dx}\\log u = \\dfrac{u'}{u}\\).\n" +
        "- Laws: \\(\\log ab = \\log a + \\log b\\), \\(\\log a^n = n\\log a\\), and \\(\\log 7\\) is a number.\n" +
        "- Change of base: \\(\\log_a x = \\dfrac{\\log x}{\\log a}\\), so \\(\\dfrac{d}{dx}\\log_a x = \\dfrac{1}{x\\log a}\\); also \\(\\log_a b \\times \\log_b a = 1\\).\n" +
        "- \\(\\dfrac{d}{dx}\\log\\cos x = -\\tan x\\) and \\(\\dfrac{d}{dx}\\log\\sin x = \\cot x\\).",
      formula: {
        label: "The log of a function",
        latex: "\\frac{d}{dx}\\log u = \\frac{1}{u}\\frac{du}{dx}",
      },
      authoredExample: {
        prompt: "Find \\(\\dfrac{d}{dx}(\\log_2 x + \\log\\sqrt{x})\\).",
        steps: [
          "\\(\\log_2 x = \\dfrac{\\log x}{\\log 2}\\), with derivative \\(\\dfrac{1}{x\\log 2}\\).",
          "\\(\\log\\sqrt{x} = \\dfrac{1}{2}\\log x\\), with derivative \\(\\dfrac{1}{2x}\\).",
        ],
        answer: "\\(\\dfrac{1}{x\\log 2} + \\dfrac{1}{2x}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{d}{dx}\\log\\sin x\\).",
        steps: ["\\(\\dfrac{1}{\\sin x}\\cdot\\cos x\\)."],
        answer: "\\(\\cot x\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\dfrac{d}{dx}\\log(x^2 + 1)\\).", answer: "\\(\\dfrac{2x}{x^2 + 1}\\)" },
        { prompt: "Find \\(\\dfrac{d}{dx}\\log(xe^x)\\).", answer: "\\(1 + \\dfrac{1}{x}\\)" },
      ],
      pyqExampleId: "d8fb30ed-6d7e-49e4-a5ee-2a882d9ef7fc",
      traps: [
        {
          title: "log of a power",
          body: "\\(\\log x^7 = 7\\log x\\), so the derivative is \\(\\dfrac{7}{x}\\). The option \\(\\dfrac{1}{x^7}\\) treats the log as if it were not there.",
        },
        {
          title: "The number inside a product",
          body: "\\(\\dfrac{d}{dx}\\log 3x = \\dfrac{1}{x}\\), since \\(\\log 3x = \\log 3 + \\log x\\). Neither \\(\\dfrac{1}{3x}\\) nor \\(\\dfrac{3}{x}\\) is right.",
        },
        {
          title: "A log of a constant",
          body: "In \\(\\log x^2 + \\log b^2\\), the second term is a number, so it contributes 0, not \\(\\dfrac{2}{b}\\).",
        },
      ],
    },
  ],
};
