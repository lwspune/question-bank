import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_II_FORMS_NOTE: SubtopicNote = {
  subtopicName: "Partial Fractions and Standard Forms",
  title: "Partial Fractions and Standard Forms",
  oneLineDefinition:
    "Splitting a fraction with factors below, and completing the square to reach a standard integral.",
  whyItMatters:
    "5 questions, 4 of them MODERATE. Look at the denominator: factors call for a split, a square plus a number calls for a standard form.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmii-partial",
      name: "Partial fractions",
      intuition:
        "Adding two simple fractions gives one complicated fraction. Partial fractions go backwards. The simple ones integrate to logarithms or to \\(\\tan^{-1}\\).",
      definition:
        "- \\(\\dfrac{1}{(x+p)(x+q)}=\\dfrac{1}{q-p}\\left(\\dfrac{1}{x+p}-\\dfrac{1}{x+q}\\right)\\).\n" +
        "- Cover-up rule: for the factor \\(x-a\\), cover it and put \\(x=a\\) in the rest.\n" +
        "- With \\(x^2+1\\) below, the top is \\(Bx+C\\): a log part and a \\(\\tan^{-1}\\) part.\n" +
        "- \\(\\displaystyle\\int\\dfrac{dx}{kx+m}=\\dfrac1k\\log|kx+m|+C\\).\n" +
        "- A function of \\(\\log x\\) with \\(\\dfrac1x\\) outside: put \\(t=\\log x\\) first.",
      formula: {
        label: "Two linear factors",
        latex: "\\int\\dfrac{dx}{(x+p)(x+q)}=\\dfrac{1}{q-p}\\log\\left|\\dfrac{x+p}{x+q}\\right|+C",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{e^x}{(e^x+1)(2e^x+3)}dx\\).",
        steps: [
          "\\(t=e^x\\): \\(\\displaystyle\\int\\dfrac{dt}{(t+1)(2t+3)}\\).",
          "\\(\\dfrac{1}{(t+1)(2t+3)}=\\dfrac{1}{t+1}-\\dfrac{2}{2t+3}\\).",
          "Integrate: \\(\\log|t+1|-\\log|2t+3|\\).",
        ],
        answer: "\\(\\log\\left|\\dfrac{e^x+1}{2e^x+3}\\right|+C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{dx}{(x-1)(x+4)}\\).",
        steps: [
          "\\(\\dfrac15\\left(\\dfrac{1}{x-1}-\\dfrac{1}{x+4}\\right)\\).",
        ],
        answer: "\\(\\dfrac15\\log\\left|\\dfrac{x-1}{x+4}\\right|+C\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int\\dfrac{dx}{5x+2}\\)?", answer: "\\(\\dfrac15\\log|5x+2|+C\\)" },
        { prompt: "\\(\\dfrac{1}{x(x+1)}\\) in parts?", answer: "\\(\\dfrac1x-\\dfrac{1}{x+1}\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{2x+3}{x^2+1}dx\\)?", answer: "\\(\\log(x^2+1)+3\\tan^{-1}x+C\\)" },
        { prompt: "\\(\\dfrac{x}{(x-1)(x-2)}\\): part over \\(x-2\\)?", answer: "2" },
      ],
      pyqExampleId: "64919f53-1ee2-46bc-b226-b299f86c9020",
      traps: [
        {
          title: "Which factor is on top",
          body: "The factor with the plus sign goes on top of the logarithm. The upside-down fraction has the opposite sign, and it was printed.",
        },
        {
          title: "The coefficient of x",
          body: "\\(\\displaystyle\\int\\dfrac{2}{2t+1}dt=\\log|2t+1|\\), because the 2 cancels. So no \\(\\dfrac12\\) is left in front.",
        },
        {
          title: "Half from the log",
          body: "\\(\\displaystyle\\int\\dfrac{x}{x^2+1}dx=\\dfrac12\\log(x^2+1)\\). That is how \\(-\\dfrac15\\) becomes \\(-\\dfrac1{10}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmii-standard",
      name: "Standard forms with squares",
      intuition:
        "A quadratic becomes a square plus or minus a number when you complete the square. A fraction with \\(\\sin^2x\\) and \\(\\cos^2x\\) becomes a quadratic in \\(\\tan x\\) when you divide above and below by \\(\\cos^2x\\).",
      definition:
        "- \\(x^2+px+q=\\left(x+\\dfrac p2\\right)^2+q-\\dfrac{p^2}{4}\\).\n" +
        "- \\(\\displaystyle\\int\\sqrt{u^2+a^2}\\,du=\\dfrac u2\\sqrt{u^2+a^2}+\\dfrac{a^2}{2}\\log\\left|u+\\sqrt{u^2+a^2}\\right|+C\\).\n" +
        "- \\(\\displaystyle\\int\\dfrac{dx}{a\\sin^2x+b\\cos^2x}\\): divide by \\(\\cos^2x\\) and put \\(t=\\tan x\\).\n" +
        "- Write a lone number as \\(\\sin^2x+\\cos^2x\\) first.",
      formula: {
        label: "Root of a square plus a square",
        latex: "\\int\\sqrt{u^2+a^2}\\,du=\\dfrac u2\\sqrt{u^2+a^2}+\\dfrac{a^2}{2}\\log\\left|u+\\sqrt{u^2+a^2}\\right|+C",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{dx}{2+7\\sin^2x+23\\cos^2x}\\).",
        steps: [
          "Denominator: \\(9\\sin^2x+25\\cos^2x\\).",
          "Divide by \\(\\cos^2x\\): \\(\\displaystyle\\int\\dfrac{dt}{9t^2+25}\\) with \\(t=\\tan x\\).",
        ],
        answer: "\\(\\dfrac{1}{15}\\tan^{-1}\\left(\\dfrac{3\\tan x}{5}\\right)+C\\)",
      },
      selfCheckExample: {
        prompt: "Write the first term of \\(\\displaystyle\\int\\sqrt{x^2+6x+13}\\,dx\\).",
        steps: [
          "\\(x^2+6x+13=(x+3)^2+4\\).",
        ],
        answer: "\\(\\dfrac{x+3}{2}\\sqrt{x^2+6x+13}\\)",
      },
      practiceSet: [
        { prompt: "Complete the square: \\(x^2-8x+20\\).", answer: "\\((x-4)^2+4\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{dx}{x^2+16}\\)?", answer: "\\(\\dfrac14\\tan^{-1}\\dfrac x4+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{dx}{\\sqrt{9-x^2}}\\)?", answer: "\\(\\sin^{-1}\\dfrac x3+C\\)" },
        { prompt: "\\(\\dfrac{1}{\\cos^2x}\\)?", answer: "\\(\\sec^2x\\)" },
      ],
      pyqExampleId: "2c0051c5-be6d-4c49-9ee9-ebd4bd3a1de6",
      traps: [
        {
          title: "The 1 is spread over both",
          body: "\\(1+3\\sin^2x+8\\cos^2x\\) becomes \\(4\\sin^2x+9\\cos^2x\\). Forgetting the 1 changes both numbers.",
        },
        {
          title: "Keep the same sign inside",
          body: "For \\((x-1)^2+4\\) every \\(u\\) is \\(x-1\\), in front, in the root and in the logarithm. Each wrong option had one of these places changed.",
        },
        {
          title: "Half of the square",
          body: "The logarithm has \\(\\dfrac{a^2}{2}\\) in front. With \\(a^2=4\\) this is 2, not 4.",
        },
      ],
    },
  ],
};
