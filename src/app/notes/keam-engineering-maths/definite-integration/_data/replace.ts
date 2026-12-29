import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_DI_REPLACE_NOTE: SubtopicNote = {
  subtopicName: "Replacing x by a + b − x",
  title: "Replacing x by a + b − x",
  oneLineDefinition:
    "Writing the integral a second time with x reversed, and adding or comparing the two forms.",
  whyItMatters:
    "15 questions, 6 from 2026. Add the limits: the total tells you the replacement.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemdi-flip",
      name: "Reverse to simplify or to get zero",
      intuition:
        "Reading an interval from right to left does not change the area. So \\(x\\) may be replaced by \\(a+b-x\\), and a hard factor can change places with an easy one.",
      definition:
        "- \\(\\displaystyle\\int_a^bf(x)\\,dx=\\int_a^bf(a+b-x)\\,dx\\).\n" +
        "- \\(\\displaystyle\\int_0^1x(1-x)^n\\,dx=\\int_0^1(1-x)x^n\\,dx=\\dfrac{1}{(n+1)(n+2)}\\).\n" +
        "- If the reversed function is \\(-f(x)\\), then \\(I=-I\\) and \\(I=0\\).",
      visualizationSlug: "defint-kings-reflection",
      formula: {
        label: "Reversal",
        latex: "\\int_a^bf(x)\\,dx=\\int_a^bf(a+b-x)\\,dx",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int_0^3x(3-x)^5\\,dx\\).",
        steps: [
          "Reverse: \\(\\displaystyle\\int_0^3(3-x)x^5\\,dx\\).",
          "\\(3\\cdot\\dfrac{3^6}{6}-\\dfrac{3^7}{7}=3^7\\left(\\dfrac16-\\dfrac17\\right)\\).",
        ],
        answer: "\\(\\dfrac{729}{14}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int_0^{\\pi/2}\\log(\\tan x)\\,dx\\).",
        steps: [
          "Replace \\(x\\) by \\(\\dfrac\\pi2-x\\): \\(\\log(\\cot x)=-\\log(\\tan x)\\).",
          "So \\(I=-I\\).",
        ],
        answer: "0",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int_0^1x(1-x)^8\\,dx\\)?", answer: "\\(\\dfrac{1}{90}\\)" },
        { prompt: "\\(\\displaystyle\\int_0^1x^2\\,dx=\\dfrac13\\). \\(\\displaystyle\\int_0^1(1-x)^2\\,dx\\)?", answer: "\\(\\dfrac13\\)" },
        { prompt: "Limits 2 and 7: \\(x\\) becomes?", answer: "\\(9-x\\)" },
        { prompt: "\\(\\displaystyle\\int_0^{\\pi}\\cos^3x\\,dx\\)?", answer: "0" },
      ],
      pyqExampleId: "041d2b69-5424-43f8-9fca-2e0ea129cc9a",
      traps: [
        {
          title: "Limits stay the same",
          body: "After the full replacement the limits are again \\(a\\) and \\(b\\), in the same order. Two changes of sign have cancelled.",
        },
        {
          title: "Do not expand",
          body: "\\((1-x)^{10}\\) has 11 terms. One reversal turns it into \\(x^{10}\\), and two terms are left.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemdi-add",
      name: "Add the two forms",
      intuition:
        "In \\(\\dfrac{P}{P+Q}\\), reversal changes \\(P\\) into \\(Q\\) and \\(Q\\) into \\(P\\). The two fractions add to 1, so twice the integral is just the length of the interval.",
      definition:
        "- If reversal exchanges \\(P\\) and \\(Q\\): \\(\\displaystyle\\int_a^b\\dfrac{P}{P+Q}\\,dx=\\dfrac{b-a}{2}\\).\n" +
        "- With limits that add to \\(\\dfrac\\pi2\\): \\(\\sin\\leftrightarrow\\cos\\) and \\(\\tan\\leftrightarrow\\cot\\).\n" +
        "- \\(\\dfrac{1}{1+\\tan^nx}=\\dfrac{\\cos^nx}{\\sin^nx+\\cos^nx}\\).\n" +
        "- The size of the power does not matter.",
      formula: {
        label: "Half the length",
        latex: "\\int_a^b\\dfrac{f(x)}{f(x)+f(a+b-x)}\\,dx=\\dfrac{b-a}{2}",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int_{\\pi/12}^{5\\pi/12}\\dfrac{dx}{1+\\tan^7x}\\).",
        steps: [
          "\\(\\dfrac{\\pi}{12}+\\dfrac{5\\pi}{12}=\\dfrac\\pi2\\), so \\(\\tan\\) becomes \\(\\cot\\) and the two forms add to 1.",
          "\\(2I=\\dfrac{5\\pi}{12}-\\dfrac{\\pi}{12}=\\dfrac\\pi3\\).",
        ],
        answer: "\\(\\dfrac\\pi6\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int_1^7\\dfrac{\\sqrt x}{\\sqrt x+\\sqrt{8-x}}\\,dx\\).",
        steps: [
          "\\(1+7=8\\), so the parts are exchanged.",
          "Half of \\(7-1\\).",
        ],
        answer: "3",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int_0^{\\pi/2}\\dfrac{\\sin^5x}{\\sin^5x+\\cos^5x}\\,dx\\)?", answer: "\\(\\dfrac\\pi4\\)" },
        { prompt: "\\(\\displaystyle\\int_0^{10}\\dfrac{x^3}{x^3+(10-x)^3}\\,dx\\)?", answer: "5" },
        { prompt: "\\(\\displaystyle\\int_2^3\\dfrac{e^x}{e^x+e^{5-x}}\\,dx\\)?", answer: "\\(\\dfrac12\\)" },
        { prompt: "\\(\\displaystyle\\int_{\\pi/8}^{3\\pi/8}\\dfrac{dx}{1+\\cot^4x}\\)?", answer: "\\(\\dfrac\\pi8\\)" },
      ],
      pyqExampleId: "6ed2c8bd-1ddd-4026-8e3d-ed454ab88839",
      traps: [
        {
          title: "Half the length, not half the upper limit",
          body: "From \\(\\dfrac\\pi6\\) to \\(\\dfrac\\pi3\\) the length is \\(\\dfrac\\pi6\\) and the answer is \\(\\dfrac{\\pi}{12}\\). The full length is also printed in KEAM's options.",
        },
        {
          title: "Check that the parts exchange",
          body: "Put \\(a+b-x\\) into \\(x+8\\) and \\(13-x\\): with \\(a+b=5\\) they become \\(13-x\\) and \\(x+8\\). If they do not exchange, the shortcut is not valid.",
        },
      ],
    },
  ],
};
