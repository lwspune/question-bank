import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_SL_EQUATION_NOTE: SubtopicNote = {
  subtopicName: "Slope and Equation of a Line",
  title: "Slope and Equation of a Line",
  oneLineDefinition:
    "Finding a slope from two points, testing collinear points and writing the equation of a line.",
  whyItMatters:
    "12 questions, 11 of them EASY. A slope and one point are enough.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemsl-slope",
      name: "Slope and collinear points",
      intuition:
        "Three points lie on one line when the slope between any two of them is the same.",
      definition:
        "- Slope through \\((x_1,y_1)\\) and \\((x_2,y_2)\\): \\(\\dfrac{y_2-y_1}{x_2-x_1}\\).\n" +
        "- Collinear: find the slope from the two complete points, then use the third point.\n" +
        "- If the equation is given, put the point into it. No slope is needed.",
      formula: {
        label: "Slope",
        latex: "m=\\dfrac{y_2-y_1}{x_2-x_1}=\\tan\\theta",
      },
      authoredExample: {
        prompt: "\\((1,2)\\), \\((4,k)\\) and \\((6,12)\\) are collinear. Find \\(k\\).",
        steps: [
          "Slope \\(=\\dfrac{12-2}{6-1}=2\\).",
          "\\(\\dfrac{k-2}{3}=2\\).",
        ],
        answer: "8",
      },
      selfCheckExample: {
        prompt: "The slope of the line through \\((-1,5)\\) and \\((3,a)\\) is \\(\\dfrac34\\). Find \\(a\\).",
        steps: [
          "\\(\\dfrac{a-5}{4}=\\dfrac34\\).",
        ],
        answer: "8",
      },
      practiceSet: [
        { prompt: "Slope through \\((2,1)\\) and \\((5,10)\\)?", answer: "3" },
        { prompt: "Slope of \\(4x-2y=9\\)?", answer: "2" },
        { prompt: "\\((5,a)\\) lies on \\(2x+y=6\\). \\(a\\)?", answer: "\\(-4\\)" },
        { prompt: "Slope of a line at \\(135^\\circ\\) to the \\(x\\)-axis?", answer: "\\(-1\\)" },
      ],
      pyqExampleId: "b2650e15-a523-47aa-ad4f-a4c877b211c4",
      traps: [
        {
          title: "Keep the same order",
          body: "Subtract in the same order above and below. \\(\\dfrac{a-4}{-2-3}\\) has \\(-5\\) below, and losing this minus gives the wrong \\(a\\).",
        },
        {
          title: "Choose the complete points",
          body: "Work out the slope from the two points without an unknown. Then only one short equation is left.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemsl-write",
      name: "Equation from given facts",
      intuition:
        "Each question hides the two facts in a different way: a midpoint, the centre of a circle, an angle, or an intercept. Find them first and write the line last.",
      definition:
        "- Point and slope: \\(y-y_1=m(x-x_1)\\).\n" +
        "- Slope and \\(y\\)-intercept \\(c\\): \\(y=mx+c\\).\n" +
        "- An angle \\(\\phi\\) with the \\(y\\)-axis means \\(90^\\circ\\pm\\phi\\) with the \\(x\\)-axis.\n" +
        "- If \\(pa+qb+rc=0\\), the line \\(ax+by+c=0\\) passes through \\(\\left(\\dfrac pr,\\dfrac qr\\right)\\).\n" +
        "- \"Passes through the intersection\": solve for the point, then test the options.",
      formula: {
        label: "Point and slope",
        latex: "y-y_1=m(x-x_1)",
      },
      authoredExample: {
        prompt: "Find the line through \\((2,-1)\\) that bisects the segment from \\((1,7)\\) to \\((5,3)\\).",
        steps: [
          "Midpoint: \\((3,5)\\). Slope \\(=\\dfrac{5+1}{3-2}=6\\).",
          "\\(y+1=6(x-2)\\).",
        ],
        answer: "\\(6x-y-13=0\\)",
      },
      selfCheckExample: {
        prompt: "\\(5a-3b+2c=0\\). Through which point does \\(ax+by+c=0\\) always pass?",
        steps: [
          "Divide by 2: \\(\\dfrac52a-\\dfrac32b+c=0\\).",
        ],
        answer: "\\(\\left(\\dfrac52,-\\dfrac32\\right)\\)",
      },
      practiceSet: [
        { prompt: "Line with slope 3 and \\(y\\)-intercept \\(-2\\)?", answer: "\\(y=3x-2\\)" },
        { prompt: "\\(y\\)-intercept of the line through \\((1,4)\\) and \\((2,7)\\)?", answer: "1" },
        { prompt: "Line through \\((3,8)\\) and \\((3,-1)\\)?", answer: "\\(x=3\\)" },
        { prompt: "\\(x+y=6\\) and \\(x-y=2\\) meet at?", answer: "\\((4,2)\\)" },
      ],
      pyqExampleId: "7455eb43-db83-47b9-95dd-7defc863fbcd",
      traps: [
        {
          title: "Angle with the other axis",
          body: "\\(60^\\circ\\) with the \\(y\\)-axis gives slope \\(\\pm\\dfrac{1}{\\sqrt3}\\), not \\(\\sqrt3\\). KEAM printed the versions with \\(\\sqrt3x\\) too.",
        },
        {
          title: "Which side of the axis?",
          body: "With \\(y\\)-intercept 5 and a crossing on the negative \\(x\\)-axis, the line rises. So its slope is positive.",
        },
      ],
    },
  ],
};
