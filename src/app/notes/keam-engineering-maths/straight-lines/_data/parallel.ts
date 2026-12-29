import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_SL_PARALLEL_NOTE: SubtopicNote = {
  subtopicName: "Parallel, Perpendicular and Inclined Lines",
  title: "Parallel, Perpendicular and Inclined Lines",
  oneLineDefinition:
    "Using equal slopes, slopes with product −1, and the angle between two lines.",
  whyItMatters:
    "11 questions, 6 from 2024. Most of them ask for the line through a point, perpendicular to a given line.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemsl-copy",
      name: "Parallel and perpendicular lines",
      intuition:
        "Parallel lines have the same coefficients. For a perpendicular line, exchange the coefficients and change one sign. Only the constant is left to find.",
      definition:
        "- Parallel to \\(ax+by=c\\): \\(ax+by=k\\).\n" +
        "- Perpendicular to \\(ax+by=c\\): \\(bx-ay=k\\).\n" +
        "- Slopes: equal for parallel, product \\(-1\\) for perpendicular.\n" +
        "- \\(a_1x+b_1y=c_1\\) and \\(a_2x+b_2y=c_2\\) are perpendicular when \\(a_1a_2+b_1b_2=0\\).",
      formula: {
        label: "Perpendicular lines",
        latex: "m_1m_2=-1,\\qquad a_1a_2+b_1b_2=0",
      },
      authoredExample: {
        prompt: "Find the line through \\((4,-3)\\) perpendicular to \\(2x+3y=8\\).",
        steps: [
          "Form: \\(3x-2y=k\\).",
          "\\(k=12+6=18\\).",
        ],
        answer: "\\(3x-2y=18\\)",
      },
      selfCheckExample: {
        prompt: "Find the line through \\((3,2)\\) parallel to \\(4x-7y=1\\).",
        steps: [
          "\\(4x-7y=12-14\\).",
        ],
        answer: "\\(4x-7y+2=0\\)",
      },
      practiceSet: [
        { prompt: "Slope perpendicular to \\(y=-4x+1\\)?", answer: "\\(\\dfrac14\\)" },
        { prompt: "\\(3x+ky=5\\) and \\(6x-2y=1\\) are perpendicular. \\(k\\)?", answer: "9" },
        { prompt: "Slope parallel to \\(x+3y=0\\)?", answer: "\\(-\\dfrac13\\)" },
        { prompt: "Line through the origin perpendicular to \\(x-2y=9\\)?", answer: "\\(2x+y=0\\)" },
      ],
      pyqExampleId: "6dde8703-6473-47c7-ab0c-ba548ba3c87d",
      traps: [
        {
          title: "Move the constant with its sign",
          body: "\\(5x+7y=-28\\) becomes \\(5x+7y+28=0\\). KEAM printed \\(5x+7y-28=0\\) beside it.",
        },
        {
          title: "Slope of the given line first",
          body: "For the perpendicular to \\(PQ\\), find the slope of \\(PQ\\), turn it over and change its sign. Turning it over alone gives only half of the rule.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemsl-angle",
      name: "Angle between lines and rotation",
      intuition:
        "The angle between two lines is the difference of their inclinations. So the formula for \\(\\tan(A-B)\\) gives it from the slopes.",
      definition:
        "- \\(\\tan\\theta=\\left|\\dfrac{m_1-m_2}{1+m_1m_2}\\right|\\).\n" +
        "- The modulus gives two possible slopes, and for \\(45^\\circ\\) they are perpendicular to each other.\n" +
        "- Rotation about a point on the line: add the angle to the inclination and keep the point.",
      formula: {
        label: "Angle between two lines",
        latex: "\\tan\\theta=\\left|\\dfrac{m_1-m_2}{1+m_1m_2}\\right|",
      },
      authoredExample: {
        prompt: "A line makes \\(45^\\circ\\) with a line of slope 2. Find its slope.",
        steps: [
          "\\(m-2=1+2m\\) gives \\(m=-3\\).",
          "\\(m-2=-(1+2m)\\) gives \\(m=\\dfrac13\\).",
        ],
        answer: "\\(-3\\) or \\(\\dfrac13\\)",
      },
      selfCheckExample: {
        prompt: "The line through \\((2,1)\\) with slope \\(\\dfrac{1}{\\sqrt3}\\) is turned \\(30^\\circ\\) anticlockwise about that point. Find its new equation.",
        steps: [
          "Inclination: \\(30^\\circ+30^\\circ=60^\\circ\\).",
        ],
        answer: "\\(y-1=\\sqrt3(x-2)\\)",
      },
      practiceSet: [
        { prompt: "Angle between \\(y=x\\) and the \\(x\\)-axis?", answer: "\\(45^\\circ\\)" },
        { prompt: "Angle between lines of slope 2 and \\(-\\dfrac12\\)?", answer: "\\(90^\\circ\\)" },
        { prompt: "\\(\\tan\\theta\\) for slopes 3 and 1?", answer: "\\(\\dfrac12\\)" },
        { prompt: "Inclination \\(20^\\circ\\), turned clockwise by \\(20^\\circ\\). New slope?", answer: "0" },
      ],
      pyqExampleId: "95df4a5c-12a1-49fd-a705-081bd983a5f0",
      traps: [
        {
          title: "Two answers",
          body: "Drop the modulus with both signs. One sign gives only one of the two slopes, and an option with the wrong partner may look right.",
        },
        {
          title: "Rotate the angle, not the slope",
          body: "Slope 1 turned by \\(15^\\circ\\) is \\(\\tan60^\\circ=\\sqrt3\\). You cannot add \\(\\tan15^\\circ\\) to 1.",
        },
      ],
    },
  ],
};
