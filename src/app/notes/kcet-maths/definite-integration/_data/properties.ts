import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_DI_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Properties of Definite Integrals",
  title: "Properties of Definite Integrals",
  oneLineDefinition:
    "Using symmetry about zero, and replacing x by a + b − x, to get a value without integrating.",
  whyItMatters:
    "7 questions, 1 from 2024 and 2 from 2025. Each takes a few lines once you see the property.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmdi-odd",
      name: "Odd and even functions",
      intuition:
        "The graph of an odd function on the left is the graph on the right turned upside down. So the two areas cancel. For an even function both sides are equal, and one of them is enough.",
      definition:
        "- Odd: \\(f(-x)=-f(x)\\), and \\(\\displaystyle\\int_{-a}^af=0\\).\n" +
        "- Even: \\(f(-x)=f(x)\\), and \\(\\displaystyle\\int_{-a}^af=2\\int_0^af\\).\n" +
        "- Odd times even is odd. Odd times odd is even.\n" +
        "- \\(\\sin x,\\tan x,x^3\\) are odd. \\(\\cos x,x^2,|x|\\) are even.\n" +
        "- \\(\\log\\dfrac{a-x}{a+x}\\) is odd.\n" +
        "- Limits not symmetric: shift the letter so that they become \\(-a\\) and \\(a\\).",
      visualizationSlug: "even-odd-symmetry",
      formula: {
        label: "Symmetric limits",
        latex: "\\int_{-a}^af(x)\\,dx=0\\ \\text{ for odd }f",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int_{-3}^{3}(x^5\\cos x+x^2+4)\\,dx\\).",
        steps: [
          "\\(x^5\\cos x\\) is odd, so it gives 0.",
          "\\(\\displaystyle 2\\int_0^3(x^2+4)dx=2(9+12)\\).",
        ],
        answer: "42",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int_1^5\\left[(x-3)^3+(x-3)+5\\right]dx\\).",
        steps: [
          "\\(t=x-3\\) runs from \\(-2\\) to 2. The odd parts vanish.",
          "\\(\\displaystyle\\int_{-2}^25\\,dt\\).",
        ],
        answer: "20",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int_{-1}^1x^7\\,dx\\)?", answer: "0" },
        { prompt: "\\(\\displaystyle\\int_{-1}^13x^2\\,dx\\)?", answer: "2" },
        { prompt: "Is \\(x\\sin x\\) odd or even?", answer: "Even" },
        { prompt: "\\(\\displaystyle\\int_{-\\pi/4}^{\\pi/4}\\tan^3x\\,dx\\)?", answer: "0" },
      ],
      pyqExampleId: "0c82395a-05e9-4b10-a21e-5455d7a20978",
      traps: [
        {
          title: "Product of two odd functions",
          body: "\\(2x\\tan x\\) is odd times odd, so it is even and its integral is not 0. It was printed as a wrong option.",
        },
        {
          title: "Centre of the interval",
          body: "From \\(-2\\) to 0 the centre is \\(-1\\). So put \\(t=x+1\\). The expression \\(x^3+3x^2+3x+3\\) is then \\(t^3+2\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmdi-king",
      name: "Replacing x by a + b − x",
      intuition:
        "Reading the interval from right to left does not change the area. So you may replace \\(x\\) by \\(a+b-x\\). If the new integrand is the partner of the old one, their sum is simple, often just 1.",
      definition:
        "- \\(\\displaystyle\\int_a^bf(x)\\,dx=\\int_a^bf(a+b-x)\\,dx\\).\n" +
        "- \\(\\displaystyle\\int_a^b\\dfrac{f(x)}{f(x)+f(a+b-x)}dx=\\dfrac{b-a}{2}\\).\n" +
        "- \\(\\displaystyle\\int_0^\\pi x\\,g(\\sin x)\\,dx=\\dfrac\\pi2\\int_0^\\pi g(\\sin x)\\,dx\\).\n" +
        "- If the change gives \\(I=-I\\), then \\(I=0\\).\n" +
        "- \\(\\displaystyle\\int_0^\\pi\\sin^2x\\,dx=\\dfrac\\pi2\\).",
      visualizationSlug: "defint-kings-reflection",
      formula: {
        label: "Half the length of the interval",
        latex: "\\int_a^b\\dfrac{f(x)}{f(x)+f(a+b-x)}\\,dx=\\dfrac{b-a}{2}",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int_1^6\\dfrac{\\sqrt[3]{x}}{\\sqrt[3]{x}+\\sqrt[3]{7-x}}dx\\).",
        steps: [
          "\\(a+b=7\\), so \\(x\\) and \\(7-x\\) are partners.",
          "\\(\\dfrac{6-1}{2}\\).",
        ],
        answer: "2.5",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int_0^\\pi x\\sin x\\,dx\\) with the property.",
        steps: [
          "\\(\\displaystyle \\dfrac\\pi2\\int_0^\\pi\\sin x\\,dx=\\dfrac\\pi2\\cdot2\\).",
        ],
        answer: "\\(\\pi\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int_0^{\\pi/2}\\dfrac{\\sin x}{\\sin x+\\cos x}dx\\)?", answer: "\\(\\dfrac\\pi4\\)" },
        { prompt: "\\(\\displaystyle\\int_0^{\\pi/2}\\log\\tan x\\,dx\\)?", answer: "0" },
        { prompt: "\\(\\displaystyle\\int_3^9f(x)\\,dx=\\int_3^9f(\\ ?\\ )\\,dx\\)", answer: "\\(12-x\\)" },
        { prompt: "\\(\\displaystyle\\int_0^{\\pi/2}\\sin^2x\\,dx\\)?", answer: "\\(\\dfrac\\pi4\\)" },
      ],
      pyqExampleId: "a8d6c3b2-3776-42a3-88a1-a4fe8104be44",
      traps: [
        {
          title: "Check the sum of the limits",
          body: "The property works only if the partner is \\(a+b-x\\). In the 2023 question \\(2+8=10\\), and \\(10-x\\) is there.",
        },
        {
          title: "Simplify the fraction first",
          body: "\\(\\dfrac{\\tan x}{\\sec x\\operatorname{cosec}x}=\\sin^2x\\). Without this step the question looks impossible.",
        },
      ],
    },
  ],
};
