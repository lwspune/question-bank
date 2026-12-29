import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_TE_INTERVAL_NOTE: SubtopicNote = {
  subtopicName: "Equations with One Function",
  title: "Equations with One Function",
  oneLineDefinition:
    "One function equal to a number, with the angle limited to a given interval.",
  whyItMatters:
    "4 questions, 3 from 2024. Move the interval to the angle inside the function.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemte-sine",
      name: "Sine or cosine of a shifted angle",
      intuition:
        "The function sees the whole inside, not \\(x\\). So the interval must be changed in the same way as \\(x\\) is changed.",
      definition:
        "- From \\(p<x<q\\) find the range of the inside.\n" +
        "- Sine is positive in quadrants 1 and 2, cosine in 1 and 4.\n" +
        "- \\(\\sin\\theta=\\sin\\alpha\\): \\(\\theta=\\alpha\\) or \\(\\pi-\\alpha\\), plus multiples of \\(2\\pi\\).\n" +
        "- \\(\\cos\\theta=\\cos\\alpha\\): \\(\\theta=\\pm\\alpha\\), plus multiples of \\(2\\pi\\).",
      visualizationSlug: "cet-unit-circle-solutions",
      formula: {
        label: "General solution for sine",
        latex: "\\sin\\theta=\\sin\\alpha\\ \\Rightarrow\\ \\theta=k\\pi+(-1)^k\\alpha",
      },
      authoredExample: {
        prompt: "Solve \\(2\\cos\\left(x+\\dfrac{\\pi}{12}\\right)=\\sqrt2\\) for \\(0<x<\\dfrac\\pi2\\).",
        steps: [
          "The inside lies between \\(\\dfrac{\\pi}{12}\\) and \\(\\dfrac{7\\pi}{12}\\).",
          "Only \\(\\dfrac\\pi4\\) has cosine \\(\\dfrac{1}{\\sqrt2}\\) there.",
        ],
        answer: "\\(\\dfrac\\pi6\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(\\sin2x=\\dfrac{\\sqrt3}{2}\\) for \\(0<x<\\dfrac\\pi2\\).",
        steps: [
          "\\(0<2x<\\pi\\), so \\(2x=\\dfrac\\pi3\\) or \\(\\dfrac{2\\pi}{3}\\).",
        ],
        answer: "\\(\\dfrac\\pi6\\) and \\(\\dfrac\\pi3\\)",
      },
      practiceSet: [
        { prompt: "\\(\\sin x=1\\), \\(0\\le x\\le2\\pi\\)?", answer: "\\(\\dfrac\\pi2\\)" },
        { prompt: "\\(\\cos x=\\dfrac12\\), \\(0\\le x\\le2\\pi\\)?", answer: "\\(\\dfrac\\pi3,\\ \\dfrac{5\\pi}{3}\\)" },
        { prompt: "\\(\\sin x=-\\dfrac12\\), \\(-\\dfrac\\pi2\\le x\\le0\\)?", answer: "\\(-\\dfrac\\pi6\\)" },
        { prompt: "\\(\\cos3x=0\\), \\(0<x<\\dfrac\\pi3\\)?", answer: "\\(\\dfrac\\pi6\\)" },
      ],
      pyqExampleId: "492d34bf-04be-4923-9005-897d32d09934",
      traps: [
        {
          title: "Minus in front of x",
          body: "In \\(\\dfrac\\pi3-2x=\\dfrac\\pi6\\), \\(2x=\\dfrac\\pi6\\) and \\(x=\\dfrac{\\pi}{12}\\). Stopping at \\(\\dfrac\\pi6\\) gives a printed wrong option.",
        },
        {
          title: "Second angle of the sine",
          body: "\\(\\dfrac{5\\pi}{6}\\) also has sine \\(\\dfrac12\\). It is rejected only because it lies outside the range of the inside.",
        },
        {
          title: "Add the shift back",
          body: "\\(\\alpha-\\dfrac{\\pi}{12}=\\dfrac\\pi6\\) gives \\(\\alpha=\\dfrac\\pi4\\). The angle \\(\\dfrac\\pi6\\) alone is not the answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemte-tangent",
      name: "Tangent equal to a number",
      intuition:
        "Tangent repeats after \\(\\pi\\). So in an interval of length less than \\(\\pi\\), inside one branch, it has only one solution.",
      definition:
        "- \\(\\tan\\theta=\\tan\\alpha\\): \\(\\theta=\\alpha+k\\pi\\).\n" +
        "- \\(\\tan30^\\circ=\\dfrac{1}{\\sqrt3}\\), \\(\\tan45^\\circ=1\\), \\(\\tan60^\\circ=\\sqrt3\\).\n" +
        "- With roots in the denominator, rationalise first.\n" +
        "- Take reciprocals of both sides when \\(\\tan\\) is below.",
      formula: {
        label: "General solution for tangent",
        latex: "\\tan\\theta=\\tan\\alpha\\ \\Rightarrow\\ \\theta=k\\pi+\\alpha",
      },
      authoredExample: {
        prompt: "Solve \\(\\dfrac{12}{7-\\tan^2x}=3\\) for \\(\\pi<x<\\dfrac{3\\pi}{2}\\).",
        steps: [
          "\\(7-\\tan^2x=4\\), so \\(\\tan x=\\pm\\sqrt3\\).",
          "In quadrant 3 the tangent is positive: \\(x=\\pi+\\dfrac\\pi3\\).",
        ],
        answer: "\\(\\dfrac{4\\pi}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(\\tan\\left(x+\\dfrac\\pi6\\right)=\\sqrt3\\) for \\(0<x<\\dfrac\\pi2\\).",
        steps: [
          "The inside is between \\(\\dfrac\\pi6\\) and \\(\\dfrac{2\\pi}{3}\\), so it is \\(\\dfrac\\pi3\\).",
        ],
        answer: "\\(\\dfrac\\pi6\\)",
      },
      practiceSet: [
        { prompt: "\\(\\tan x=1\\), \\(0\\le x\\le2\\pi\\)?", answer: "\\(\\dfrac\\pi4,\\ \\dfrac{5\\pi}{4}\\)" },
        { prompt: "\\(\\tan x=-1\\), \\(0\\le x\\le\\pi\\)?", answer: "\\(\\dfrac{3\\pi}{4}\\)" },
        { prompt: "\\(\\tan2x=0\\), \\(0<x<\\pi\\)?", answer: "\\(\\dfrac\\pi2\\)" },
        { prompt: "\\(\\dfrac{1}{\\sqrt3-1}\\) rationalised?", answer: "\\(\\dfrac{\\sqrt3+1}{2}\\)" },
      ],
      pyqExampleId: "ba90b607-683e-404f-b2cd-be5f0994b1fd",
      traps: [
        {
          title: "Rationalise with the other sign",
          body: "\\(\\dfrac{2}{3+\\sqrt3}\\) is multiplied by \\(3-\\sqrt3\\) above and below. The result is \\(1-\\dfrac{1}{\\sqrt3}\\), and the answer can be read from it.",
        },
        {
          title: "30° or 60°",
          body: "\\(\\dfrac{1}{\\sqrt3}\\) belongs to \\(\\dfrac\\pi6\\) and \\(\\sqrt3\\) to \\(\\dfrac\\pi3\\). Both angles are among the options.",
        },
        {
          title: "Whole interval",
          body: "On \\([0,2\\pi]\\) a tangent equation has two solutions. On \\(\\left[0,\\dfrac\\pi2\\right)\\) it has at most one.",
        },
      ],
    },
  ],
};
