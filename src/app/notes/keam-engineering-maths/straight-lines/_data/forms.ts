import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_SL_FORMS_NOTE: SubtopicNote = {
  subtopicName: "Intercept Form and Normal Form",
  title: "Intercept Form and Normal Form",
  oneLineDefinition:
    "Lines described by their cuts on the axes, or by the perpendicular from the origin.",
  whyItMatters:
    "10 questions, 5 from 2026. Change the equation so that the right side is 1 or p.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemsl-intercept",
      name: "Intercepts and triangle area",
      intuition:
        "With 1 on the right side, the numbers under \\(x\\) and \\(y\\) are the cuts on the axes. They are also the legs of a right triangle with the corner at the origin.",
      definition:
        "- \\(\\dfrac xa+\\dfrac yb=1\\) cuts the axes at \\((a,0)\\) and \\((0,b)\\). Its slope is \\(-\\dfrac ba\\).\n" +
        "- Intercepts of \\(px+qy=c\\): put \\(y=0\\), then \\(x=0\\).\n" +
        "- Triangle with the axes: area \\(=\\dfrac12|ab|\\).\n" +
        "- Three lines: find the three corners first. A right angle makes the area quick.",
      formula: {
        label: "Intercept form",
        latex: "\\dfrac xa+\\dfrac yb=1,\\qquad \\text{area}=\\dfrac12|ab|",
      },
      authoredExample: {
        prompt: "The part of a line between the axes has its midpoint at \\((3,-4)\\). Find the line.",
        steps: [
          "Intercepts are twice the coordinates: 6 and \\(-8\\).",
          "\\(\\dfrac x6-\\dfrac y8=1\\).",
        ],
        answer: "\\(4x-3y=24\\)",
      },
      selfCheckExample: {
        prompt: "Find the area of the triangle that \\(3x+4y=24\\) makes with the axes.",
        steps: [
          "Intercepts 8 and 6.",
        ],
        answer: "24",
      },
      practiceSet: [
        { prompt: "\\(x\\)-intercept of \\(5x-2y=20\\)?", answer: "4" },
        { prompt: "Slope of \\(\\dfrac x4+\\dfrac y6=1\\)?", answer: "\\(-\\dfrac32\\)" },
        { prompt: "Line with intercepts 3 and 3?", answer: "\\(x+y=3\\)" },
        { prompt: "Area between the axes and \\(x-y=4\\)?", answer: "8" },
      ],
      pyqExampleId: "2ca7ec17-f927-41d1-8414-f04900589a0c",
      traps: [
        {
          title: "Sign of the slope",
          body: "The slope of \\(\\dfrac xa+\\dfrac yb=1\\) is \\(-\\dfrac ba\\). Without the minus, \\(c\\) comes out as \\(\\dfrac34\\) in place of \\(-\\dfrac34\\), and KEAM printed both.",
        },
        {
          title: "Area is positive",
          body: "A line may cut the axes at negative points. Use \\(|ab|\\), and check that both intercepts belong to the new line and not to the old one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemsl-normal",
      name: "Normal form",
      intuition:
        "A line is fixed by its distance \\(p\\) from the origin and the direction \\(\\alpha\\) of that perpendicular. The coefficients of \\(x\\) and \\(y\\) already point in this direction.",
      definition:
        "- \\(x\\cos\\alpha+y\\sin\\alpha=p\\) with \\(p>0\\).\n" +
        "- From \\(ax+by=c\\) with \\(c>0\\), divide by \\(\\sqrt{a^2+b^2}\\).\n" +
        "- If the constant is negative, change all signs first.\n" +
        "- \\(\\alpha\\) is measured from the \\(x\\)-axis. The angle with the \\(y\\)-axis is \\(90^\\circ-\\alpha\\) for acute \\(\\alpha\\).",
      formula: {
        label: "Normal form",
        latex: "x\\cos\\alpha+y\\sin\\alpha=p,\\quad p>0",
      },
      authoredExample: {
        prompt: "Find \\(\\alpha\\) and \\(p\\) for \\(x-\\sqrt3y+8=0\\).",
        steps: [
          "Make the constant positive: \\(-x+\\sqrt3y=8\\). Divide by 2.",
          "\\(\\cos\\alpha=-\\dfrac12\\), \\(\\sin\\alpha=\\dfrac{\\sqrt3}{2}\\), \\(p=4\\).",
        ],
        answer: "\\(\\alpha=120^\\circ\\), \\(p=4\\)",
      },
      selfCheckExample: {
        prompt: "The perpendicular from the origin has length \\(3\\sqrt2\\) and makes \\(135^\\circ\\) with the \\(x\\)-axis. Find the line.",
        steps: [
          "\\(-\\dfrac{x}{\\sqrt2}+\\dfrac{y}{\\sqrt2}=3\\sqrt2\\).",
        ],
        answer: "\\(x-y+6=0\\)",
      },
      practiceSet: [
        { prompt: "\\(p\\) for \\(5x+12y=26\\)?", answer: "2" },
        { prompt: "\\(\\alpha\\) for \\(x+y=7\\)?", answer: "\\(45^\\circ\\)" },
        { prompt: "\\(\\alpha=0^\\circ\\), \\(p=9\\). The line?", answer: "\\(x=9\\)" },
        { prompt: "\\(\\alpha=90^\\circ\\), \\(p=2\\). The line?", answer: "\\(y=2\\)" },
      ],
      pyqExampleId: "6a5825e1-9b90-4e7b-82f8-be24c0d3baa9",
      traps: [
        {
          title: "Obtuse means a negative cosine",
          body: "\\(\\sin\\alpha=\\dfrac35\\) with \\(\\alpha\\) obtuse gives \\(\\cos\\alpha=-\\dfrac45\\). The acute value leads to a different line.",
        },
        {
          title: "Which axis?",
          body: "The normal to \\(x+\\sqrt3y=10\\) makes \\(60^\\circ\\) with the \\(x\\)-axis and \\(30^\\circ\\) with the \\(y\\)-axis. Both are printed, so read the axis.",
        },
      ],
    },
  ],
};
