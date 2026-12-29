import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_AI_UNDER_NOTE: SubtopicNote = {
  subtopicName: "Area under a Curve",
  title: "Area under a Curve",
  oneLineDefinition:
    "Finding the area between a curve and an axis, with vertical or horizontal strips, and recognising a circle.",
  whyItMatters:
    "5 questions, 2 of them from 2026. Choose the strips first: standing on the x-axis or lying from the y-axis.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmai-xaxis",
      name: "Area with the x-axis",
      intuition:
        "Cut the region into thin standing strips. A strip has height \\(y\\) and width \\(dx\\), so its area is \\(y\\,dx\\). The integral adds all strips from the left line to the right line.",
      definition:
        "- Area \\(\\displaystyle =\\int_a^by\\,dx\\) when the curve is above the axis.\n" +
        "- Below the axis the integral is negative: take the modulus.\n" +
        "- If the curve crosses the axis between \\(a\\) and \\(b\\), split there.\n" +
        "- \\(\\displaystyle\\int\\tan x\\,dx=\\log|\\sec x|\\) and \\(\\displaystyle\\int\\sin kx\\,dx=-\\dfrac{\\cos kx}{k}\\).\n" +
        "- If a line or an axis is not named, look for it: \\(y=\\tan x\\) starts at \\(x=0\\).",
      visualizationSlug: "aoi-area-under-curve-region",
      formula: {
        label: "Area above the x-axis",
        latex: "\\int_a^by\\,dx",
      },
      authoredExample: {
        prompt: "Find the area under \\(y=\\sin\\dfrac x4\\) from \\(x=0\\) to \\(x=4\\pi\\).",
        steps: [
          "\\(\\dfrac x4\\) runs from 0 to \\(\\pi\\), so the curve is above the axis.",
          "\\(\\left[-4\\cos\\dfrac x4\\right]_0^{4\\pi}=4+4\\).",
        ],
        answer: "8 sq. units",
      },
      selfCheckExample: {
        prompt: "Find the area bounded by \\(y=2x+3\\), the \\(x\\)-axis, \\(x=1\\) and \\(x=4\\).",
        steps: [
          "\\(\\left[x^2+3x\\right]_1^4=28-4\\).",
        ],
        answer: "24 sq. units",
      },
      practiceSet: [
        { prompt: "Under \\(y=x^2\\) from 0 to 3?", answer: "9" },
        { prompt: "Under \\(y=\\cos x\\) from 0 to \\(\\dfrac\\pi2\\)?", answer: "1" },
        { prompt: "Under \\(y=\\dfrac1x\\) from 1 to \\(e^2\\)?", answer: "2" },
        { prompt: "\\(\\displaystyle\\int_0^{\\pi/4}\\tan x\\,dx\\)?", answer: "\\(\\dfrac12\\log2\\)" },
      ],
      pyqExampleId: "0e912df7-2cd8-45e3-9802-17da6c6986ca",
      traps: [
        {
          title: "Divide by the inner number",
          body: "\\(\\displaystyle\\int\\sin\\dfrac x3\\,dx=-3\\cos\\dfrac x3\\). The factor is 3, not \\(\\dfrac13\\), because dividing by \\(\\dfrac13\\) means multiplying by 3.",
        },
        {
          title: "An area is not negative",
          body: "\\(-\\log2\\) and \\(\\log\\dfrac12\\) are the same negative number, and both were printed. Remove them at once.",
        },
        {
          title: "A trapezium",
          body: "Under a straight line you can use geometry. For \\(y=x+1\\) from 3 to 5 the heights are 4 and 6, so the area is \\(\\dfrac{4+6}{2}\\cdot2=10\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmai-yaxis",
      name: "Area with the y-axis, and the circle",
      intuition:
        "If the lines are horizontal, such as \\(y=1\\) and \\(y=8\\), turn the picture. Now the strips lie flat, with length \\(x\\) and thickness \\(dy\\). So write \\(x\\) in terms of \\(y\\) and integrate in \\(y\\).",
      definition:
        "- Area \\(\\displaystyle =\\int_c^dx\\,dy\\) with \\(x\\) written in \\(y\\).\n" +
        "- \\(y^2=x^3\\) gives \\(x=y^{2/3}\\).\n" +
        "- \\(\\displaystyle\\int y^k\\,dy=\\dfrac{y^{k+1}}{k+1}\\), also for fractions.\n" +
        "- \\(x=a\\cos\\theta\\), \\(y=a\\sin\\theta\\): circle of radius \\(a\\) and area \\(\\pi a^2\\).\n" +
        "- \\(x=a\\cos\\theta\\), \\(y=b\\sin\\theta\\): ellipse with area \\(\\pi ab\\).",
      formula: {
        label: "Area from the y-axis",
        latex: "\\int_c^dx\\,dy",
      },
      authoredExample: {
        prompt: "Find the area bounded by \\(y=x^2\\) for \\(x\\ge0\\), the \\(y\\)-axis, \\(y=1\\) and \\(y=9\\).",
        steps: [
          "\\(x=\\sqrt y\\).",
          "\\(\\dfrac23\\left[y^{3/2}\\right]_1^9=\\dfrac23(27-1)\\).",
        ],
        answer: "\\(\\dfrac{52}{3}\\) sq. units",
      },
      selfCheckExample: {
        prompt: "Find the area enclosed by \\(x=5\\cos\\theta\\), \\(y=2\\sin\\theta\\).",
        steps: [
          "Ellipse with \\(a=5\\) and \\(b=2\\).",
        ],
        answer: "\\(10\\pi\\) sq. units",
      },
      practiceSet: [
        { prompt: "\\(x=4\\cos\\theta,\\ y=4\\sin\\theta\\). Area?", answer: "\\(16\\pi\\)" },
        { prompt: "\\(8^{2/3}\\)?", answer: "4" },
        { prompt: "\\(\\displaystyle\\int_0^1y^{1/2}dy\\)?", answer: "\\(\\dfrac23\\)" },
        { prompt: "\\(x=y\\) from \\(y=0\\) to \\(y=6\\), area with the \\(y\\)-axis?", answer: "18" },
      ],
      pyqExampleId: "84bed234-48bf-46eb-89c2-27d033361eb4",
      traps: [
        {
          title: "Square the radius",
          body: "The radius is \\(\\sqrt3\\), so the area is \\(3\\pi\\). \\(\\sqrt3\\pi\\) uses the radius itself, and \\(9\\pi\\) squares it twice. Both were printed.",
        },
        {
          title: "Do not lose the fraction",
          body: "\\(\\dfrac{1}{5/3}=\\dfrac35\\). So the area is \\(\\dfrac35\\cdot31=\\dfrac{93}5\\). The options 93 and 155 miss a factor.",
        },
        {
          title: "Which variable",
          body: "If the lines are \\(y=1\\) and \\(y=8\\), the limits belong to \\(y\\). Putting them into \\(\\displaystyle\\int y\\,dx\\) mixes two pictures.",
        },
      ],
    },
  ],
};
