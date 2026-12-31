import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_CS_PARABOLA_NOTE: SubtopicNote = {
  subtopicName: "Parabola",
  title: "Parabola",
  oneLineDefinition:
    "Standard form, focus, tangents, normals and common tangents.",
  whyItMatters:
    "4 questions. Shift the parabola to its vertex, and the standard results apply.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmcs-focus",
      name: "Vertex and focus after completing the square",
      intuition:
        "Completing the square moves the origin to the vertex. After that the focus is \\(a\\) units along the axis.",
      definition:
        "- \\((y-k)^2=4a(x-h)\\): vertex \\((h,k)\\), focus \\((h+a,k)\\), directrix \\(x=h-a\\).\n" +
        "- \\((x-h)^2=4a(y-k)\\): vertex \\((h,k)\\), focus \\((h,k+a)\\), directrix \\(y=k-a\\).\n" +
        "- **Latus rectum** has length \\(4|a|\\).\n" +
        "- A negative \\(a\\) means the curve opens left or down.",
      visualizationSlug: "conics-parabola-diagram",
      formula: {
        label: "Shifted parabola",
        latex: "(y-k)^2=4a(x-h)",
      },
      authoredExample: {
        prompt: "Find the focus of \\(x^2-6x-8y+1=0\\).",
        steps: [
          "\\((x-3)^2=8(y+1)\\).",
          "Vertex \\((3,-1)\\) and \\(a=2\\).",
        ],
        answer: "\\((3,1)\\)",
      },
      selfCheckExample: {
        prompt: "Find the focus of \\(y^2+6y-8x+17=0\\).",
        steps: [
          "\\((y+3)^2=8(x-1)\\).",
          "Vertex \\((1,-3)\\) and \\(a=2\\).",
        ],
        answer: "\\((3,-3)\\)",
      },
      practiceSet: [
        { prompt: "Focus of \\(y^2=16x\\)?", answer: "\\((4,0)\\)" },
        { prompt: "Latus rectum of \\(x^2=-12y\\)?", answer: "\\(12\\)" },
        { prompt: "Directrix of \\(y^2=20x\\)?", answer: "\\(x=-5\\)" },
        { prompt: "Vertex of \\((y+1)^2=4(x-5)\\)?", answer: "\\((5,-1)\\)" },
      ],
      pyqExampleId: "ad57ff74-329c-49ee-9650-f369e5c12605",
      traps: [
        {
          title: "Vertex in place of focus",
          body: "The vertex comes straight from the square. Add \\(a\\) along the axis to get the focus.",
        },
        {
          title: "Which coordinate moves",
          body: "If \\(y\\) is squared, only the \\(x\\) coordinate of the focus changes from the vertex.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmcs-tanparab",
      name: "Tangents and normals to a parabola",
      intuition:
        "Knowing the slope fixes one tangent and one normal of a parabola. So slope form is the quickest route.",
      definition:
        "- **Tangent** to \\(y^2=4ax\\): \\(y=mx+\\dfrac{a}{m}\\).\n" +
        "- **Normal**: \\(y=mx-2am-am^3\\), at the point \\((am^2,-2am)\\).\n" +
        "- **Shifted parabola**: replace \\(x\\) by \\(x-h\\) in the formula.\n" +
        "- **Common tangent** with a circle: apply the circle's distance rule to the tangent form.\n" +
        "- A given angle with a horizontal line allows slope \\(\\tan\\theta\\) or \\(-\\tan\\theta\\).",
      formula: {
        label: "Tangent with a given slope",
        latex: "y=mx+\\dfrac{a}{m}",
      },
      authoredExample: {
        prompt: "Find the common tangents of \\(y^2=8x\\) and \\(x^2+y^2=2\\).",
        steps: [
          "Tangent: \\(y=mx+\\dfrac{2}{m}\\).",
          "Distance rule: \\(\\dfrac{4}{m^2}=2(1+m^2)\\).",
          "\\(m^4+m^2-2=0\\), so \\(m^2=1\\).",
        ],
        answer: "\\(y=\\pm(x+2)\\)",
      },
      selfCheckExample: {
        prompt: "Find the foot of the normal of slope \\(1\\) to \\(y^2=4x\\).",
        steps: [
          "\\((am^2,-2am)\\) with \\(a=1\\).",
        ],
        answer: "\\((1,-2)\\)",
      },
      practiceSet: [
        { prompt: "Tangent of slope \\(3\\) to \\(y^2=12x\\)?", answer: "\\(y=3x+1\\)" },
        { prompt: "Normal of slope \\(2\\) to \\(y^2=4x\\)?", answer: "\\(y=2x-12\\)" },
        { prompt: "Tangent of slope \\(1\\) to \\(y^2=4(x-3)\\)?", answer: "\\(y=x-2\\)" },
        { prompt: "Tangent of slope \\(m\\) to \\(x^2=4ay\\)?", answer: "\\(y=mx-am^2\\)" },
      ],
      pyqExampleId: "64d2763b-b4f0-47cc-9287-ef9cfa2135b2",
      traps: [
        {
          title: "Forgetting the shift",
          body: "A shifted parabola changes \\(c\\). Substitute \\(x-h\\) before reading the constant term.",
        },
        {
          title: "Using m for both",
          body: "Common tangents come in a pair of slopes \\(\\pm m\\), so the product of the slopes is negative before you take the modulus.",
        },
      ],
    },
  ],
};
