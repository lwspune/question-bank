import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_AI_BETWEEN_NOTE: SubtopicNote = {
  subtopicName: "Area between Curves",
  title: "Area between Curves",
  oneLineDefinition:
    "Finding where two curves meet and integrating upper minus lower, and regions whose top changes from one curve to another.",
  whyItMatters:
    "4 questions, 3 of them EASY. The meeting points are the limits, so solve for them first.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmai-line",
      name: "A curve and a line",
      intuition:
        "At each \\(x\\) the strip runs from the lower curve to the upper one. So its height is upper minus lower. It does not matter where the \\(x\\)-axis is.",
      definition:
        "- Meeting points: put the two values of \\(y\\) equal.\n" +
        "- Area \\(\\displaystyle =\\int_a^b(\\text{upper}-\\text{lower})\\,dx\\).\n" +
        "- \\(y=x^2\\) and \\(y=k\\): \\(\\dfrac43k\\sqrt k\\).\n" +
        "- \\(y=mx\\) and \\(y=x^2\\): \\(\\dfrac{m^3}{6}\\).\n" +
        "- Symmetric regions: find one half and double it.\n" +
        "- If the curves cross again inside, split there.",
      visualizationSlug: "aoi-area-between-curves-region",
      formula: {
        label: "Parabola y = x² cut by y = k",
        latex: "\\int_{-\\sqrt k}^{\\sqrt k}(k-x^2)\\,dx=\\dfrac43k\\sqrt k",
      },
      authoredExample: {
        prompt: "Find the area between \\(y=x^2\\) and \\(y=9\\).",
        steps: [
          "They meet at \\(x=\\pm3\\).",
          "\\(\\displaystyle 2\\int_0^3(9-x^2)dx=2(27-9)\\).",
        ],
        answer: "36 sq. units",
      },
      selfCheckExample: {
        prompt: "Find the area between \\(y=6x\\) and \\(y=x^2\\).",
        steps: [
          "Meet at 0 and 6.",
          "\\(\\dfrac{6^3}{6}\\).",
        ],
        answer: "36 sq. units",
      },
      practiceSet: [
        { prompt: "Where do \\(y=x\\) and \\(y=x^2\\) meet?", answer: "\\(x=0\\) and 1" },
        { prompt: "Area between \\(y=x\\) and \\(y=x^2\\)?", answer: "\\(\\dfrac16\\)" },
        { prompt: "Where do \\(y=4x\\) and \\(y=x^3\\) meet?", answer: "\\(x=-2,0,2\\)" },
        { prompt: "Area between \\(y=x^2\\) and \\(y=1\\)?", answer: "\\(\\dfrac43\\)" },
      ],
      pyqExampleId: "37ab85df-d54e-4730-8129-11d40ae28e82",
      traps: [
        {
          title: "Two halves",
          body: "\\(\\displaystyle\\int_0^4(16-x^2)dx=\\dfrac{128}{3}\\) is only the right half. It was printed. The full region is \\(\\dfrac{256}3\\).",
        },
        {
          title: "The line and the cubic",
          body: "\\(y=x\\) and \\(y=x^3\\) enclose two pieces. Integrating from \\(-1\\) to 1 in one go gives 0, because the pieces cancel. Take one piece and double it.",
        },
        {
          title: "Outside and inside",
          body: "The region is closed between the line and the curve. The area under the parabola from \\(-4\\) to 4 is a different region.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmai-two",
      name: "Two curves over the x-axis",
      intuition:
        "Sometimes a region stands on the \\(x\\)-axis and its roof is made of two curves. Up to the meeting point one curve is the roof, and after it the other one is. So the area is a sum of two integrals.",
      definition:
        "- Find the meeting point of the two curves.\n" +
        "- The roof is the lower of the two curves at each \\(x\\).\n" +
        "- \\(\\displaystyle\\int\\tan x\\,dx=\\log\\sec x\\) and \\(\\displaystyle\\int\\cot x\\,dx=\\log\\sin x\\).\n" +
        "- \\(\\tan x\\) and \\(\\cot x\\) meet at \\(\\dfrac\\pi4\\), and the picture is symmetric about that line.\n" +
        "- \\(\\log\\sqrt2=\\dfrac12\\log2\\).",
      formula: {
        label: "Roof of two pieces",
        latex: "\\int_a^mf(x)\\,dx+\\int_m^bg(x)\\,dx",
      },
      authoredExample: {
        prompt: "Find the area bounded by \\(y=x\\), \\(y=6-x\\) and the \\(x\\)-axis.",
        steps: [
          "They meet at \\(x=3\\).",
          "\\(\\displaystyle\\int_0^3x\\,dx+\\int_3^6(6-x)\\,dx=\\dfrac92+\\dfrac92\\).",
        ],
        answer: "9 sq. units",
      },
      selfCheckExample: {
        prompt: "Find the area bounded by \\(y=\\sin x\\), \\(y=\\cos x\\) and the \\(x\\)-axis in \\(\\left[0,\\dfrac\\pi2\\right]\\), under both curves.",
        steps: [
          "The roof is \\(\\sin x\\) up to \\(\\dfrac\\pi4\\), then \\(\\cos x\\).",
          "\\(2\\left(1-\\dfrac{1}{\\sqrt2}\\right)\\).",
        ],
        answer: "\\(2-\\sqrt2\\) sq. units",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int_{\\pi/4}^{\\pi/2}\\cot x\\,dx\\)?", answer: "\\(\\dfrac12\\log2\\)" },
        { prompt: "Where do \\(\\sin x\\) and \\(\\cos x\\) meet in \\(\\left(0,\\dfrac\\pi2\\right)\\)?", answer: "\\(\\dfrac\\pi4\\)" },
        { prompt: "\\(\\tan\\dfrac\\pi6\\) or \\(\\cot\\dfrac\\pi6\\): which is lower?", answer: "\\(\\tan\\dfrac\\pi6\\)" },
        { prompt: "\\(\\log\\sec\\dfrac\\pi4\\)?", answer: "\\(\\dfrac12\\log2\\)" },
      ],
      pyqExampleId: "37bff3c8-5617-4eb0-8089-8de0719c5036",
      traps: [
        {
          title: "Between them, or under both",
          body: "\"Between the curves and the \\(x\\)-axis\" means under both. It is not \\(\\displaystyle\\int(\\cot x-\\tan x)dx\\), which would not even be finite near 0.",
        },
        {
          title: "Add, do not multiply",
          body: "Two halves of \\(\\dfrac12\\log2\\) give \\(\\log2\\). The options \\(2\\log2\\), \\(3\\log2\\) and \\(4\\log2\\) are only there to test this last step.",
        },
        {
          title: "Use the symmetry",
          body: "Because \\(\\cot x=\\tan\\left(\\dfrac\\pi2-x\\right)\\), the second piece equals the first. Work out one and double it.",
        },
      ],
    },
  ],
};
