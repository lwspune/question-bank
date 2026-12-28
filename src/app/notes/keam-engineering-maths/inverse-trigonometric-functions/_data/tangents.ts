import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_IT_TANGENTS_NOTE: SubtopicNote = {
  subtopicName: "Sums and Differences of Inverse Tangents",
  title: "Sums and Differences of Inverse Tangents",
  oneLineDefinition:
    "Combining inverse tangents into one with the tangent of a sum or a difference.",
  whyItMatters:
    "11 questions, 4 of them MODERATE. The fractions are chosen so that the result is a familiar angle.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemit-sum",
      name: "Adding inverse tangents",
      intuition:
        "If \\(A=\\tan^{-1}x\\) and \\(B=\\tan^{-1}y\\), then \\(\\tan(A+B)\\) needs only \\(x\\) and \\(y\\).",
      definition:
        "- \\(\\tan^{-1}x+\\tan^{-1}y=\\tan^{-1}\\dfrac{x+y}{1-xy}\\) when \\(xy<1\\).\n" +
        "- If \\(x,y>0\\) and \\(xy>1\\), add \\(\\pi\\).\n" +
        "- \\(\\cot^{-1}x=\\tan^{-1}\\dfrac1x\\) for \\(x>0\\).\n" +
        "- \\(\\tan^{-1}x+\\tan^{-1}\\dfrac1x=\\dfrac\\pi2\\) for \\(x>0\\).",
      formula: {
        label: "Sum",
        latex: "\\tan^{-1}x+\\tan^{-1}y=\\tan^{-1}\\dfrac{x+y}{1-xy},\\quad xy<1",
      },
      authoredExample: {
        prompt: "Find \\(\\tan^{-1}\\dfrac14+\\tan^{-1}\\dfrac35\\).",
        steps: [
          "\\(x+y=\\dfrac{17}{20}\\) and \\(1-xy=1-\\dfrac{3}{20}=\\dfrac{17}{20}\\).",
          "The ratio is 1.",
        ],
        answer: "\\(\\dfrac\\pi4\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(\\tan^{-1}4x+\\tan^{-1}6x=\\dfrac\\pi4\\).",
        steps: [
          "\\(10x=1-24x^2\\), so \\((12x-1)(2x+1)=0\\).",
          "\\(x=-\\dfrac12\\) makes both angles negative.",
        ],
        answer: "\\(\\dfrac{1}{12}\\)",
      },
      practiceSet: [
        { prompt: "\\(\\tan\\left(\\tan^{-1}2+\\tan^{-1}5\\right)\\)?", answer: "\\(-\\dfrac79\\)" },
        { prompt: "\\(\\cot^{-1}5+\\cot^{-1}\\dfrac15\\)?", answer: "\\(\\dfrac\\pi2\\)" },
        { prompt: "\\(\\tan^{-1}\\dfrac15+\\tan^{-1}\\dfrac23\\)?", answer: "\\(\\dfrac\\pi4\\)" },
        { prompt: "\\(\\tan^{-1}2+\\tan^{-1}3\\)?", answer: "\\(\\dfrac{3\\pi}{4}\\)" },
      ],
      pyqExampleId: "c870cd4d-a138-40e3-9b50-66862c3bae2b",
      traps: [
        {
          title: "Product above 1",
          body: "\\(\\tan^{-1}2+\\tan^{-1}3\\) is \\(\\pi+\\tan^{-1}(-1)=\\dfrac{3\\pi}{4}\\). Two positive angles cannot add to \\(-\\dfrac\\pi4\\).",
        },
        {
          title: "Reject the false root",
          body: "The quadratic from \\(\\tan^{-1}2x+\\tan^{-1}3x=\\dfrac\\pi4\\) also gives \\(x=-1\\). Put each root back into the sum of angles.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemit-difference",
      name: "Subtracting inverse tangents",
      intuition:
        "For a difference both signs change: minus above and plus below. The number 1 may be written as \\(\\tan\\dfrac\\pi4\\), which hides many of these questions.",
      definition:
        "- \\(\\tan^{-1}x-\\tan^{-1}y=\\tan^{-1}\\dfrac{x-y}{1+xy}\\) when \\(xy>-1\\).\n" +
        "- Read \\(\\dfrac{a-b\\tan x}{b+a\\tan x}\\) as \\(\\tan\\) of a difference after dividing by \\(b\\).\n" +
        "- \\(\\dfrac{1-\\tan x}{1+\\tan x}=\\tan\\left(\\dfrac\\pi4-x\\right)\\).",
      formula: {
        label: "Difference",
        latex: "\\tan^{-1}x-\\tan^{-1}y=\\tan^{-1}\\dfrac{x-y}{1+xy},\\quad xy>-1",
      },
      authoredExample: {
        prompt: "Find \\(\\tan^{-1}5-\\tan^{-1}\\dfrac23\\).",
        steps: [
          "\\(5-\\dfrac23=\\dfrac{13}{3}\\) and \\(1+\\dfrac{10}{3}=\\dfrac{13}{3}\\).",
        ],
        answer: "\\(\\dfrac\\pi4\\)",
      },
      selfCheckExample: {
        prompt: "Simplify \\(\\tan^{-1}\\dfrac{\\cos x-\\sin x}{\\cos x+\\sin x}\\) for \\(0<x<\\dfrac\\pi2\\).",
        steps: [
          "Divide by \\(\\cos x\\): \\(\\tan\\left(\\dfrac\\pi4-x\\right)\\).",
          "\\(\\dfrac\\pi4-x\\) is inside the range.",
        ],
        answer: "\\(\\dfrac\\pi4-x\\)",
      },
      practiceSet: [
        { prompt: "\\(\\tan^{-1}7-\\tan^{-1}\\dfrac34\\)?", answer: "\\(\\dfrac\\pi4\\)" },
        { prompt: "\\(\\tan\\left(\\tan^{-1}4-\\tan^{-1}2\\right)\\)?", answer: "\\(\\dfrac29\\)" },
        { prompt: "\\(\\tan^{-1}x=\\tan^{-1}5-\\dfrac\\pi4\\). \\(x\\)?", answer: "\\(\\dfrac23\\)" },
        { prompt: "\\(\\tan^{-1}\\sqrt3-\\tan^{-1}\\dfrac{1}{\\sqrt3}\\)?", answer: "\\(\\dfrac\\pi6\\)" },
      ],
      pyqExampleId: "5b78a271-adc8-4808-be20-85277594356d",
      traps: [
        {
          title: "Plus in the denominator",
          body: "For \\(\\dfrac43\\) and \\(\\dfrac13\\) the denominator is \\(1+\\dfrac49=\\dfrac{13}{9}\\). With a minus you get \\(\\dfrac95\\) instead of \\(\\dfrac{9}{13}\\).",
        },
        {
          title: "Simplify the small fraction",
          body: "\\(\\dfrac{2}0\\) is \\(\\dfrac{1}0\\). After this the top and the bottom of the large fraction are equal, so no long division is needed.",
        },
      ],
    },
  ],
};
