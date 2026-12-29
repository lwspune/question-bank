import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_DI_SYMMETRY_NOTE: SubtopicNote = {
  subtopicName: "Odd and Even Functions",
  title: "Odd and Even Functions",
  oneLineDefinition:
    "Using opposite limits to make part of the integral vanish or to double it.",
  whyItMatters:
    "14 questions, 8 from 2024. Opposite limits are the signal.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemdi-odd",
      name: "Odd functions vanish",
      intuition:
        "For an odd function the area on the left has the same size as the area on the right, with the opposite sign. Over \\([-a,a]\\) they cancel.",
      definition:
        "- Odd: \\(f(-x)=-f(x)\\). Examples: \\(x^3\\), \\(\\sin x\\), \\(\\tan x\\), \\(x|x|\\), \\(\\log\\dfrac{c+x}{c-x}\\).\n" +
        "- Odd times even is odd. Odd times odd is even.\n" +
        "- In a sum, drop every odd term and integrate what is left.\n" +
        "- If the limits are not opposite, shift: for \\([-4,-2]\\) put \\(t=x+3\\).",
      visualizationSlug: "even-odd-symmetry",
      formula: {
        label: "Odd function",
        latex: "\\int_{-a}^{a}f(x)\\,dx=0\\quad\\text{if }f(-x)=-f(x)",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int_1^5\\left[(x-3)^5+(x-3)^2\\sin(x-3)+4\\right]dx\\).",
        steps: [
          "Put \\(t=x-3\\): the limits are \\(-2\\) to 2.",
          "\\(t^5\\) and \\(t^2\\sin t\\) are odd. Only 4 is left.",
        ],
        answer: "16",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int_{-3}^{3}(x^7-5x^3+x^2)\\,dx\\).",
        steps: [
          "Only \\(x^2\\) is left: \\(2\\cdot\\dfrac{27}{3}\\).",
        ],
        answer: "18",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int_{-1}^{1}x^4\\sin x\\,dx\\)?", answer: "0" },
        { prompt: "\\(\\displaystyle\\int_{-2}^{2}(\\tan^{-1}x+1)\\,dx\\)?", answer: "4" },
        { prompt: "Is \\(x\\sin x\\) odd or even?", answer: "Even" },
        { prompt: "\\(\\displaystyle\\int_{-1}^{1}\\log\\dfrac{3-x}{3+x}\\,dx\\)?", answer: "0" },
      ],
      pyqExampleId: "6add2032-485b-45a4-abda-ea1e664ca8ff",
      traps: [
        {
          title: "A constant is even",
          body: "In \\(\\displaystyle\\int_{-a}^{a}(x^3+3)\\,dx\\) the constant gives \\(6a\\), not 0 and not \\(3a\\). KEAM printed \\(3a\\).",
        },
        {
          title: "Test the whole product",
          body: "\\(\\sin^9x\\) alone is odd. With \\(\\cos^2x\\) it is still odd, but with another \\(\\sin x\\) it would be even.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemdi-even",
      name: "Even functions and the form with a power below",
      intuition:
        "Replacing \\(x\\) by \\(-x\\) keeps opposite limits. For an even \\(g\\) divided by \\(1+a^x\\), the two versions add up to \\(g\\) alone, and the awkward denominator is gone.",
      definition:
        "- Even: \\(\\displaystyle\\int_{-a}^{a}f(x)\\,dx=2\\int_0^af(x)\\,dx\\).\n" +
        "- \\(\\dfrac{1}{1+a^x}+\\dfrac{1}{1+a^{-x}}=1\\).\n" +
        "- So for even \\(g\\): \\(\\displaystyle\\int_{-c}^{c}\\dfrac{g(x)}{1+a^x}\\,dx=\\int_0^cg(x)\\,dx\\).\n" +
        "- \\(\\cos^{-1}(-y)=\\pi-\\cos^{-1}y\\) works in the same way.",
      formula: {
        label: "Even function over a power",
        latex: "\\int_{-c}^{c}\\dfrac{g(x)}{1+a^x}\\,dx=\\int_0^{c}g(x)\\,dx",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int_{-2}^{2}\\dfrac{x^2}{1+3^x}\\,dx\\).",
        steps: [
          "\\(x^2\\) is even, so the integral is \\(\\displaystyle\\int_0^2x^2\\,dx\\).",
        ],
        answer: "\\(\\dfrac83\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int_{-\\log2}^{\\log2}e^{2|x|}\\,dx\\).",
        steps: [
          "Even: \\(\\displaystyle 2\\int_0^{\\log2}e^{2x}\\,dx=e^{2\\log2}-1\\).",
        ],
        answer: "3",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int_{-1}^{1}\\dfrac{dx}{1+e^x}\\)?", answer: "1" },
        { prompt: "\\(\\displaystyle\\int_{-1}^{1}3x^2\\,dx\\)?", answer: "2" },
        { prompt: "\\(\\displaystyle\\int_{-\\pi/2}^{\\pi/2}\\dfrac{\\cos x}{1+7^x}\\,dx\\)?", answer: "1" },
        { prompt: "\\(\\dfrac{1}{1+5^x}+\\dfrac{1}{1+5^{-x}}\\)?", answer: "1" },
      ],
      pyqExampleId: "8bbf9b10-3a1c-414a-9de1-50b9ab026720",
      traps: [
        {
          title: "Halve only once",
          body: "\\(\\displaystyle 2I=\\int_{-c}^{c}g\\), and this is \\(\\displaystyle 2\\int_0^cg\\). So \\(\\displaystyle I=\\int_0^cg\\). Halving again gives half of the answer.",
        },
        {
          title: "The top must be even",
          body: "The rule fails if \\(g\\) is not even. Check \\(g(-x)=g(x)\\) first.",
        },
      ],
    },
  ],
};
