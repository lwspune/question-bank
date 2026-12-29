import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_AD_RATES_NOTE: SubtopicNote = {
  subtopicName: "Rates of Change and Slopes",
  title: "Rates of Change and Slopes",
  oneLineDefinition:
    "Linking the rates of two quantities, motion along a line or a curve, and using the slope of a tangent.",
  whyItMatters:
    "5 questions, 3 of them from 2023. Differentiate the relation with respect to time, and only then put in the numbers.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmad-rate",
      name: "Related rates and motion",
      intuition:
        "If two quantities are tied by an equation, their speeds are tied too. Differentiate the equation with respect to time, and you get the link between the two speeds.",
      definition:
        "- \\(\\dfrac{dy}{dt}=\\dfrac{dy}{dx}\\cdot\\dfrac{dx}{dt}\\).\n" +
        "- Circle: \\(\\dfrac{dA}{dt}=2\\pi r\\dfrac{dr}{dt}\\). Sphere: \\(\\dfrac{dV}{dt}=4\\pi r^2\\dfrac{dr}{dt}\\).\n" +
        "- Motion: \\(v=\\dfrac{ds}{dt}\\), \\(a=\\dfrac{dv}{dt}\\). At rest means \\(v=0\\).\n" +
        "- \"\\(y\\) changes \\(k\\) times as fast as \\(x\\)\": \\(\\dfrac{dy}{dt}=k\\dfrac{dx}{dt}\\), so the slope is \\(k\\).\n" +
        "- Abscissa is \\(x\\) and ordinate is \\(y\\).",
      formula: {
        label: "Chain rule for rates",
        latex: "\\dfrac{dy}{dt}=\\dfrac{dy}{dx}\\cdot\\dfrac{dx}{dt}",
      },
      authoredExample: {
        prompt: "A point moves on \\(6y=x^3+2\\). At which points does \\(y\\) change 8 times as fast as \\(x\\)?",
        steps: [
          "\\(6\\dfrac{dy}{dt}=3x^2\\dfrac{dx}{dt}\\), so \\(\\dfrac{x^2}{2}=8\\).",
          "\\(x=\\pm4\\).",
          "\\(y=\\dfrac{66}{6}\\) or \\(\\dfrac{-62}{6}\\).",
        ],
        answer: "\\((4,11)\\) and \\(\\left(-4,-\\dfrac{31}{3}\\right)\\)",
      },
      selfCheckExample: {
        prompt: "\\(s=t^3-12t+7\\) metres. Find the acceleration when the particle is at rest.",
        steps: [
          "\\(v=3t^2-12=0\\) gives \\(t=2\\).",
          "\\(a=6t\\).",
        ],
        answer: "\\(12\\) m/s²",
      },
      practiceSet: [
        { prompt: "\\(A=\\pi r^2\\), \\(r=3\\), \\(\\dfrac{dr}{dt}=2\\). \\(\\dfrac{dA}{dt}\\)?", answer: "\\(12\\pi\\)" },
        { prompt: "Square of side 7, side grows at 0.1. Rate of the area?", answer: "1.4" },
        { prompt: "\\(s=5t^2\\). Speed at \\(t=3\\)?", answer: "30" },
        { prompt: "\\(y=x^2\\). Where does \\(y\\) change 6 times as fast as \\(x\\)?", answer: "\\(x=3\\)" },
      ],
      pyqExampleId: "5ccd6cd8-aa06-45d4-9bfc-5854f3ee6ec3",
      traps: [
        {
          title: "Which radius",
          body: "The plate had radius 5 cm at the start, but the rate was asked at 5.2 cm. \\(2\\pi\\times5.2\\times0.05=0.52\\pi\\).",
        },
        {
          title: "Test the pair",
          body: "\\(x=\\pm3\\) in the drone question, but only one printed pair lies on the curve. Check the \\(y\\) value before you mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmad-slope",
      name: "Slope of a tangent",
      intuition:
        "The derivative at a point is the slope of the tangent there. A line equally inclined to both axes makes \\(45^\\circ\\) or \\(135^\\circ\\) with the \\(x\\)-axis, so its slope is \\(1\\) or \\(-1\\).",
      definition:
        "- Slope of the tangent: \\(\\dfrac{dy}{dx}\\) at the point. Slope of the normal: \\(-1\\) divided by it.\n" +
        "- Tangent parallel to the \\(x\\)-axis: slope 0.\n" +
        "- Equally inclined to the axes: slope \\(\\pm1\\).\n" +
        "- \\(\\sqrt x+\\sqrt y=c\\): \\(\\dfrac{dy}{dx}=-\\sqrt{\\dfrac yx}\\), so slope \\(-1\\) needs \\(x=y\\).\n" +
        "- The point must also satisfy the equation of the curve.",
      visualizationSlug: "diff-tangent-slope",
      formula: {
        label: "Equally inclined tangent",
        latex: "\\dfrac{dy}{dx}=\\pm1",
      },
      authoredExample: {
        prompt: "At which point of \\(y=x^2-5x+7\\) is the tangent equally inclined to the axes, with positive slope?",
        steps: [
          "\\(2x-5=1\\) gives \\(x=3\\).",
          "\\(y=9-15+7\\).",
        ],
        answer: "\\((3,1)\\)",
      },
      selfCheckExample: {
        prompt: "Find the slope of the normal to \\(y=x^3\\) at \\(x=2\\).",
        steps: [
          "Slope of the tangent: \\(3\\cdot4=12\\).",
        ],
        answer: "\\(-\\dfrac{1}{12}\\)",
      },
      practiceSet: [
        { prompt: "Slope of \\(y=\\sin x\\) at \\(x=0\\)?", answer: "1" },
        { prompt: "Where is the tangent to \\(y=x^2-8x\\) parallel to the \\(x\\)-axis?", answer: "\\(x=4\\)" },
        { prompt: "Slope of \\(y=\\sqrt x\\) at \\(x=9\\)?", answer: "\\(\\dfrac16\\)" },
        { prompt: "Slope of a line at \\(135^\\circ\\)?", answer: "\\(-1\\)" },
      ],
      pyqExampleId: "68bf64e8-617c-4a53-8747-26c32daf192a",
      traps: [
        {
          title: "On the curve",
          body: "All four options had equal coordinates. Only \\((9,9)\\) satisfies \\(\\sqrt x+\\sqrt y=6\\), since \\(3+3=6\\).",
        },
        {
          title: "Half the sum, then square",
          body: "\\(2\\sqrt x=6\\) gives \\(\\sqrt x=3\\) and \\(x=9\\). The option \\((6,6)\\) mixes up the root and the number.",
        },
      ],
    },
  ],
};
