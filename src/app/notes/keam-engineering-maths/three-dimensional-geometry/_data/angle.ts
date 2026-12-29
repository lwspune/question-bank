import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_TD_ANGLE_NOTE: SubtopicNote = {
  subtopicName: "Angle Between Two Lines",
  title: "Angle Between Two Lines",
  oneLineDefinition:
    "Using the dot product of two directions to find an angle or an unknown for perpendicular lines.",
  whyItMatters:
    "14 questions, 12 of them EASY. Only the directions matter, so ignore the points.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemtd-find",
      name: "Finding the angle",
      intuition:
        "Two lines have the same angle as their direction vectors. The base points move the lines, but do not turn them.",
      definition:
        "- \\(\\cos\\theta=\\dfrac{a_1a_2+b_1b_2+c_1c_2}{\\sqrt{a_1^2+b_1^2+c_1^2}\\sqrt{a_2^2+b_2^2+c_2^2}}\\).\n" +
        "- For the acute angle, take the modulus of the top.\n" +
        "- Reduce each direction to its smallest numbers first: \\((6,8,10)\\) to \\((3,4,5)\\).\n" +
        "- Lengths that are whole numbers: \\((1,2,2)\\to3\\), \\((2,3,6)\\to7\\).",
      visualizationSlug: "angle-between-lines-3d",
      formula: {
        label: "Angle between lines",
        latex: "\\cos\\theta=\\dfrac{|a_1a_2+b_1b_2+c_1c_2|}{\\sqrt{\\sum a_1^2}\\sqrt{\\sum a_2^2}}",
      },
      authoredExample: {
        prompt: "Find the angle between \\(\\dfrac{x-2}{4}=\\dfrac{2y+1}{8}=\\dfrac{z}{2}\\) and \\(\\vec r=\\lambda(3\\hat i+4\\hat k)\\).",
        steps: [
          "Second numerator: \\(\\dfrac{y+\\dfrac12}{4}\\), so the direction is \\((4,4,2)\\), or \\((2,2,1)\\).",
          "\\((2,2,1)\\cdot(3,0,4)=10\\), and the lengths are 3 and 5.",
        ],
        answer: "\\(\\cos^{-1}\\dfrac23\\)",
      },
      selfCheckExample: {
        prompt: "Find the angle between lines with directions \\((1,0,1)\\) and \\((0,1,1)\\).",
        steps: [
          "\\(\\cos\\theta=\\dfrac{1}{\\sqrt2\\sqrt2}\\).",
        ],
        answer: "\\(60^\\circ\\)",
      },
      practiceSet: [
        { prompt: "Angle between directions \\((3,1,-2)\\) and \\((1,1,2)\\)?", answer: "\\(90^\\circ\\)" },
        { prompt: "Length of \\((2,6,9)\\)?", answer: "11" },
        { prompt: "Angle between directions \\((1,1,1)\\) and \\((2,2,2)\\)?", answer: "\\(0^\\circ\\)" },
        { prompt: "\\(\\cos\\theta\\) for \\((1,2,2)\\) and \\((2,1,2)\\)?", answer: "\\(\\dfrac89\\)" },
      ],
      pyqExampleId: "5065f9af-250a-42b7-8972-1a59f7d20014",
      traps: [
        {
          title: "A number in front of y",
          body: "\\(\\dfrac{2y+3}{4}=\\dfrac{y+\\dfrac32}{2}\\), so the ratio is 2, not 4. KEAM used this trick in two of the angle questions.",
        },
        {
          title: "When the options have a minus",
          body: "Usually the acute angle is taken. In 2026 KEAM printed \\(\\cos^{-1}\\left(-\\dfrac{4}{21}\\right)\\) and no positive form, so read the options before you drop the sign.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemtd-perp",
      name: "Perpendicular and parallel lines",
      intuition:
        "A right angle makes the dot product zero, which is one equation. Parallel lines have proportional directions, which is two.",
      definition:
        "- Perpendicular: \\(a_1a_2+b_1b_2+c_1c_2=0\\).\n" +
        "- Parallel: \\(\\dfrac{a_1}{a_2}=\\dfrac{b_1}{b_2}=\\dfrac{c_1}{c_2}\\).\n" +
        "- If the lines are given by points, subtract to get the directions first.",
      formula: {
        label: "Perpendicular lines",
        latex: "a_1a_2+b_1b_2+c_1c_2=0",
      },
      authoredExample: {
        prompt: "\\(\\dfrac{x-1}{p}=\\dfrac{4-y}{2}=\\dfrac{z}{3}\\) and \\(\\dfrac{x}{1}=\\dfrac{y+2}{p}=\\dfrac{z-5}{4}\\) are perpendicular. Find \\(p\\).",
        steps: [
          "Directions: \\((p,-2,3)\\) and \\((1,p,4)\\).",
          "\\(p-2p+12=0\\).",
        ],
        answer: "12",
      },
      selfCheckExample: {
        prompt: "Directions \\((6,a,-4)\\) and \\((b,5,2)\\) are parallel. Find \\(a\\) and \\(b\\).",
        steps: [
          "The ratio is \\(\\dfrac{-4}{2}=-2\\).",
        ],
        answer: "\\(a=-10\\), \\(b=-3\\)",
      },
      practiceSet: [
        { prompt: "\\((2,k,1)\\perp(1,1,-7)\\). \\(k\\)?", answer: "5" },
        { prompt: "\\((1,2,3)\\parallel(3,6,m)\\). \\(m\\)?", answer: "9" },
        { prompt: "\\((k,k,2)\\perp(1,3,-8)\\). \\(k\\)?", answer: "4" },
        { prompt: "Is the line through \\((1,1,1)\\) and \\((2,3,1)\\) perpendicular to the \\(z\\)-axis?", answer: "Yes" },
      ],
      pyqExampleId: "78becc59-419e-4b02-b1d4-d52abfce905f",
      traps: [
        {
          title: "Tidy the numerator first",
          body: "\\(\\dfrac{3-y}{1}=\\dfrac{y-3}{-1}\\). Using \\(+1\\) in the dot product gives a different value of \\(a\\).",
        },
        {
          title: "The point does not matter here",
          body: "Only denominators enter the condition. If a point is used, the question must be about meeting or distance.",
        },
      ],
    },
  ],
};
