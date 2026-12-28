import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_LC_TRIG_NOTE: SubtopicNote = {
  subtopicName: "Trigonometric Limits",
  title: "Trigonometric Limits",
  oneLineDefinition:
    "Limits that rest on sin x over x tending to 1, directly or after an identity.",
  whyItMatters:
    "20 questions, 18 of them EASY and 9 from 2025. Two facts, one for sine and one for the cosine difference, settle nearly all of them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemlc-ratio",
      name: "Replace each sine and tangent by its angle",
      intuition:
        "Near 0, \\(\\sin u\\) and \\(\\tan u\\) are almost equal to \\(u\\). Divide the top and the bottom by the same power of \\(x\\), and each ratio becomes the number in front of \\(x\\).",
      definition:
        "- \\(\\dfrac{\\sin kx}{x}\\to k\\) and \\(\\dfrac{\\tan kx}{x}\\to k\\) as \\(x\\to0\\).\n" +
        "- \\(\\dfrac{\\sin u}{u}\\to1\\) whenever \\(u\\to0\\), so \\(u\\) may be \\(x-2\\) or \\(\\pi\\sin^2x\\).\n" +
        "- A cosine that tends to 1 is only a multiplier. Put the number in.\n" +
        "- Use the same angle on both sides: \\(\\sin x\\cos a-\\cos x\\sin a=\\sin(x-a)\\).",
      formula: {
        label: "Basic limit",
        latex: "\\lim_{u\\to0}\\dfrac{\\sin u}{u}=1,\\qquad\\lim_{x\\to0}\\dfrac{\\sin kx}{x}=k",
      },
      authoredExample: {
        prompt: "Find \\(\\lim_{x\\to0}\\dfrac{\\sin3x+4x}{9x-\\tan2x}\\).",
        steps: [
          "Divide top and bottom by \\(x\\).",
          "Top: \\(3+4=7\\). Bottom: \\(9-2=7\\).",
        ],
        answer: "1",
      },
      selfCheckExample: {
        prompt: "Find \\(\\lim_{x\\to3}\\dfrac{(x^2-9)\\sin(x-3)}{(x-3)^2}\\).",
        steps: [
          "\\(=(x+3)\\cdot\\dfrac{\\sin(x-3)}{x-3}\\).",
        ],
        answer: "6",
      },
      practiceSet: [
        { prompt: "\\(\\lim_{x\\to0}\\dfrac{\\sin7x}{\\sin2x}\\)?", answer: "\\(\\dfrac72\\)" },
        { prompt: "\\(\\lim_{x\\to0}\\dfrac{\\sin(2\\sin^2x)}{x^2}\\)?", answer: "2" },
        { prompt: "\\(\\lim_{x\\to0}\\dfrac{5\\sin^23x}{x^2}\\)?", answer: "45" },
        { prompt: "\\(\\lim_{x\\to0}\\dfrac{(1+\\cos x)\\sin^2x}{x\\tan4x}\\)?", answer: "\\(\\dfrac12\\)" },
      ],
      pyqExampleId: "ec157f6c-bf7b-4b5b-a5fd-5739df4dfeb3",
      traps: [
        {
          title: "Square the number inside",
          body: "\\(\\dfrac{\\sin^22x}{x^2}\\to4\\), not 2. In the KEAM question this made the answer 12, and 6 was printed for those who forget.",
        },
        {
          title: "Only when the angle goes to 0",
          body: "\\(\\dfrac{\\sin x}{x}\\) tends to 1 at \\(x=0\\) only. At \\(x=2\\) you need \\(\\sin(x-2)\\) over \\(x-2\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemlc-identity",
      name: "Use an identity first",
      intuition:
        "\\(1-\\cos\\) of an angle is twice the square of the sine of half the angle. After that change, the limit has only sines, and the method above applies.",
      definition:
        "- \\(1-\\cos2x=2\\sin^2x\\) and \\(1-\\cos x=2\\sin^2\\dfrac x2\\).\n" +
        "- \\(\\dfrac{1-\\cos kx}{x^2}\\to\\dfrac{k^2}{2}\\).\n" +
        "- \\(\\sqrt{\\sin^2x}=|\\sin x|\\).\n" +
        "- \\(3\\sin x-\\sin3x=4\\sin^3x\\).\n" +
        "- \\(\\sec x-\\tan x=\\dfrac{\\cos x}{1+\\sin x}\\).",
      formula: {
        label: "Cosine limit",
        latex: "\\lim_{x\\to0}\\dfrac{1-\\cos kx}{x^2}=\\dfrac{k^2}{2}",
      },
      authoredExample: {
        prompt: "Find \\(\\lim_{x\\to0}\\dfrac{1-\\cos6x}{x\\sin3x}\\).",
        steps: [
          "\\(1-\\cos6x=2\\sin^23x\\).",
          "\\(\\dfrac{2\\sin^23x}{x\\sin3x}=\\dfrac{2\\sin3x}{x}\\).",
        ],
        answer: "6",
      },
      selfCheckExample: {
        prompt: "Find \\(\\lim_{x\\to0}\\dfrac{\\sqrt{1-\\cos4x}}{|x|}\\).",
        steps: [
          "\\(\\sqrt{2\\sin^22x}=\\sqrt2\\,|\\sin2x|\\).",
        ],
        answer: "\\(2\\sqrt2\\)",
      },
      practiceSet: [
        { prompt: "\\(\\lim_{x\\to0}\\dfrac{1-\\cos x}{x^2}\\)?", answer: "\\(\\dfrac12\\)" },
        { prompt: "\\(\\lim_{x\\to0}\\dfrac{\\sin^23x}{1-\\cos3x}\\)?", answer: "2" },
        { prompt: "\\(\\lim_{x\\to0}\\dfrac{3\\sin x-\\sin3x}{x^3}\\)?", answer: "4" },
        { prompt: "\\(\\lim_{x\\to0}\\dfrac{1-\\cos2x}{1-\\cos5x}\\)?", answer: "\\(\\dfrac{4}{25}\\)" },
      ],
      pyqExampleId: "d91eed63-26ba-4e75-b911-f70d818db78d",
      traps: [
        {
          title: "Do not replace single terms in a difference",
          body: "In \\(6\\sin x-2\\sin3x\\) both parts look like \\(6x\\), and the difference looks like 0. KEAM printed 0. The identity shows that \\(8\\sin^3x\\) remains.",
        },
        {
          title: "A root gives a modulus",
          body: "\\(\\sqrt{1-\\cos2x}=\\sqrt2\\,|\\sin x|\\). Over \\(|x|\\) the limit exists. Over \\(x\\) the two sides would differ in sign.",
        },
      ],
    },
  ],
};
