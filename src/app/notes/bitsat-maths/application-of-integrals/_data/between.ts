import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_AI_BETWEEN_NOTE: SubtopicNote = {
  subtopicName: "Area between Curves",
  title: "Area between Curves",
  oneLineDefinition:
    "Top minus bottom, splitting at crossing points and integrating along the Y-axis.",
  whyItMatters:
    "6 questions. The meeting points give the limits.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmai-two",
      name: "Top curve minus bottom curve",
      intuition:
        "Each thin vertical strip has a height equal to the upper value minus the lower value.",
      definition:
        "- Solve the two equations for the limits.\n" +
        "- Test one point inside to see which is on top.\n" +
        "- \\(\\displaystyle A=\\int_a^b(\\text{top}-\\text{bottom})\\,dx\\).\n" +
        "- Between \\(0\\) and \\(1\\), a lower power of \\(x\\) lies above a higher power.",
      visualizationSlug: "aoi-area-between-curves-region",
      formula: {
        label: "Area between curves",
        latex: "A=\\int_a^b\\big(f(x)-g(x)\\big)\\,dx",
      },
      authoredExample: {
        prompt: "Find the area between \\(y=x\\) and \\(y=x^2\\).",
        steps: [
          "They meet at \\(0\\) and \\(1\\).",
          "\\(\\displaystyle\\int_0^1(x-x^2)\\,dx=\\dfrac12-\\dfrac13\\).",
        ],
        answer: "\\(\\dfrac16\\)",
      },
      selfCheckExample: {
        prompt: "Find the area between \\(y=x^2\\) and \\(y=\\sqrt{x}\\).",
        steps: [
          "\\(\\dfrac23-\\dfrac13\\).",
        ],
        answer: "\\(\\dfrac13\\)",
      },
      practiceSet: [
        { prompt: "Area between \\(y=x\\) and \\(y=x^3\\) on \\([0,1]\\)?", answer: "\\(\\dfrac14\\)" },
        { prompt: "Area between \\(y=2x\\) and \\(y=x^2\\)?", answer: "\\(\\dfrac43\\)" },
        { prompt: "Where do \\(y=x^2\\) and \\(y=3x\\) meet?", answer: "\\(x=0,3\\)" },
        { prompt: "\\(\\displaystyle\\int_0^1\\sqrt{x}\\,dx\\)?", answer: "\\(\\dfrac23\\)" },
      ],
      pyqExampleId: "a3bea449-a01d-4916-a565-1e82de235c57",
      traps: [
        {
          title: "Fractional power rule",
          body: "The integral of \\(x^{p}\\) is \\(\\dfrac{x^{p+1}}{p+1}\\). Divide by the new power, not the old.",
        },
        {
          title: "Order of subtraction",
          body: "If the answer comes out negative, the curves were taken in the wrong order.",
        },
        {
          title: "Meeting points skipped",
          body: "Take the limits from the intersection of the curves, not from guessed round numbers.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmai-split",
      name: "Regions that must be split",
      intuition:
        "The boundary may switch from one curve to another. Cut the region there and add.",
      definition:
        "- A **modulus** changes its formula where its inside is zero.\n" +
        "- With several boundaries, the region lies under the **lower** of the two upper curves.\n" +
        "- Find the crossing point before writing limits.\n" +
        "- \\(\\cos x-\\sin x\\) changes sign at \\(\\dfrac\\pi4\\).\n" +
        "- \\(e^{|u|}\\) forms: treat \\(u<0\\) and \\(u>0\\) apart.",
      formula: {
        label: "Adding two parts",
        latex: "A=\\int_a^c g_1\\,dx+\\int_c^b g_2\\,dx",
      },
      authoredExample: {
        prompt: "Find the area under both \\(y=x^2\\) and \\(y=2-x\\), above the X-axis, from \\(0\\) to \\(2\\).",
        steps: [
          "They meet at \\(x=1\\).",
          "\\(\\displaystyle\\int_0^1x^2\\,dx+\\int_1^2(2-x)\\,dx\\).",
        ],
        answer: "\\(\\dfrac56\\)",
      },
      selfCheckExample: {
        prompt: "Find the area between \\(y=\\sin x\\) and \\(y=\\cos x\\) on \\(\\left[0,\\dfrac\\pi2\\right]\\).",
        steps: [
          "Twice \\(\\displaystyle\\int_0^{\\pi/4}(\\cos x-\\sin x)\\,dx\\).",
        ],
        answer: "\\(2(\\sqrt2-1)\\)",
      },
      practiceSet: [
        { prompt: "Area under \\(|x-1|\\) from \\(0\\) to \\(2\\)?", answer: "\\(1\\)" },
        { prompt: "Where does \\(|\\cos x-\\sin x|\\) change formula in \\([0,\\dfrac\\pi2]\\)?", answer: "At \\(\\dfrac\\pi4\\)" },
        { prompt: "\\(e^{x-1}-e^{-|x-1|}\\) for \\(x<1\\)?", answer: "\\(0\\)" },
        { prompt: "Lower of \\(x+1\\) and \\(x^2+1\\) on \\((0,1)\\)?", answer: "\\(x^2+1\\)" },
      ],
      pyqExampleId: "e0e2349c-08de-4c97-be67-0ec2192aff04",
      traps: [
        {
          title: "One formula for all",
          body: "Using one curve over the whole interval counts area outside the region. Split at the crossing.",
        },
        {
          title: "Which curve bounds",
          body: "When the region touches the X-axis, the nearer upper curve is the boundary.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmai-alongy",
      name: "Strips along the Y-axis",
      intuition:
        "When a parabola opens sideways, \\(x\\) is a single function of \\(y\\). Horizontal strips then need one integral.",
      definition:
        "- Write every boundary as \\(x=h(y)\\).\n" +
        "- \\(\\displaystyle A=\\int_c^d(\\text{right}-\\text{left})\\,dy\\).\n" +
        "- The limits are \\(y\\) values.\n" +
        "- **Tangent** to a sideways parabola: find \\(\\dfrac{dx}{dy}\\) at the point.",
      formula: {
        label: "Area using horizontal strips",
        latex: "A=\\int_c^d\\big(x_{\\text{right}}-x_{\\text{left}}\\big)\\,dy",
      },
      authoredExample: {
        prompt: "Find the area bounded by \\(x=y^2+1\\), its tangent at \\((2,1)\\) and the X-axis.",
        steps: [
          "\\(\\dfrac{dx}{dy}=2\\), so the tangent is \\(x=2y\\).",
          "\\(\\displaystyle\\int_0^1(y^2+1-2y)\\,dy\\).",
        ],
        answer: "\\(\\dfrac13\\)",
      },
      selfCheckExample: {
        prompt: "Find the area between \\(x=y^2\\) and \\(x=2y\\).",
        steps: [
          "\\(\\displaystyle\\int_0^2(2y-y^2)\\,dy\\).",
        ],
        answer: "\\(\\dfrac43\\)",
      },
      practiceSet: [
        { prompt: "Area between \\(x=y^2\\), the Y-axis and \\(y=2\\)?", answer: "\\(\\dfrac83\\)" },
        { prompt: "Area between \\(x=y^2\\) and \\(x=4\\)?", answer: "\\(\\dfrac{32}{3}\\)" },
        { prompt: "Tangent to \\(x=y^2\\) at \\((1,1)\\)?", answer: "\\(x=2y-1\\)" },
        { prompt: "Right curve of \\(x=2\\) and \\(x=y^2\\) for \\(|y|<1\\)?", answer: "\\(x=2\\)" },
      ],
      pyqExampleId: "33bef0ba-df07-4977-8802-73ada5dbf117",
      traps: [
        {
          title: "Limits in x",
          body: "An integral in \\(y\\) takes limits in \\(y\\). Read them from the points.",
        },
        {
          title: "Tangent slope",
          body: "Implicit differentiation gives \\(\\dfrac{dy}{dx}\\). Turn it over if you write \\(x\\) in terms of \\(y\\).",
        },
      ],
    },
  ],
};
