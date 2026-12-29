import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_SL_SLOPE_NOTE: SubtopicNote = {
  subtopicName: "Slope, Perpendicular Lines and Section Formula",
  title: "Slope, Perpendicular Lines and Section Formula",
  oneLineDefinition:
    "Reading a slope, building a perpendicular line, finding an angle between lines, and using a point that divides a segment.",
  whyItMatters:
    "5 questions, one a year. This one page covers all that KCET has asked from the chapter.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmsl-perp",
      name: "Perpendicular lines and intercepts",
      intuition:
        "Slope is rise over run. Turn a line through \\(90^\\circ\\), and rise and run change places while one of them changes sign. That is why the slope is turned over and given the opposite sign.",
      definition:
        "- Slope of \\(ax+by+c=0\\): \\(-\\dfrac ab\\). Slope through two points: \\(\\dfrac{y_2-y_1}{x_2-x_1}\\).\n" +
        "- Parallel: \\(m_1=m_2\\). Perpendicular: \\(m_1m_2=-1\\).\n" +
        "- Line through \\((x_1,y_1)\\): \\(y-y_1=m(x-x_1)\\).\n" +
        "- \\(x\\)-intercept: put \\(y=0\\). \\(y\\)-intercept: put \\(x=0\\).\n" +
        "- A line perpendicular to \\(ax+by=c\\) has the form \\(bx-ay=k\\).",
      formula: {
        label: "Perpendicular to ax + by = c",
        latex: "bx-ay=k",
      },
      authoredExample: {
        prompt: "A line passes through \\((4,-1)\\) and is perpendicular to \\(2x+5y=9\\). Find its \\(x\\)-intercept.",
        steps: [
          "The line is \\(5x-2y=k\\).",
          "At \\((4,-1)\\): \\(k=20+2=22\\).",
          "Put \\(y=0\\): \\(5x=22\\).",
        ],
        answer: "\\(\\dfrac{22}{5}\\)",
      },
      selfCheckExample: {
        prompt: "The line through \\((3,2)\\) and \\((7,\\beta)\\) is perpendicular to \\(4x-y=1\\). Find \\(\\beta\\).",
        steps: [
          "The given slope is 4, so the new slope is \\(-\\dfrac14\\).",
          "\\(\\dfrac{\\beta-2}{4}=-\\dfrac14\\).",
        ],
        answer: "1",
      },
      practiceSet: [
        { prompt: "Slope of \\(3x-7y+2=0\\)?", answer: "\\(\\dfrac37\\)" },
        { prompt: "Slope perpendicular to \\(y=-5x\\)?", answer: "\\(\\dfrac15\\)" },
        { prompt: "\\(y\\)-intercept of \\(4x+3y=24\\)?", answer: "8" },
        { prompt: "\\(x\\)-intercept of \\(y=2x-9\\)?", answer: "\\(\\dfrac92\\)" },
      ],
      pyqExampleId: "d45d25e2-931a-497b-a7d6-17910248f6db",
      traps: [
        {
          title: "Two changes, not one",
          body: "For slope \\(\\dfrac23\\) the perpendicular slope is \\(-\\dfrac32\\). Turning it over without the sign, or changing the sign without turning, are the two usual slips.",
        },
        {
          title: "Which intercept",
          body: "One year asked for the \\(y\\)-intercept and another year for the \\(x\\)-intercept. Underline the letter before you start.",
        },
        {
          title: "Sign of an intercept",
          body: "From \\(3=6x+6\\) you get \\(x=-\\dfrac12\\). The options had \\(\\dfrac12\\) and \\(-\\dfrac12\\), so the last sign is worth a second look.",
        },
        {
          title: "Double negative",
          body: "Through \\((-1,-3)\\) the line is \\(y+3=m(x+1)\\). Writing \\(y-3\\) or \\(x-1\\) moves the point.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmsl-angle",
      name: "Angle between two lines",
      intuition:
        "The slope is the tangent of the angle that a line makes with the \\(x\\)-axis. The angle between two lines is the difference of those two angles, so the formula is the tangent of a difference.",
      definition:
        "- \\(\\tan\\theta=\\left|\\dfrac{m_1-m_2}{1+m_1m_2}\\right|\\) gives the acute angle.\n" +
        "- If \\(1+m_1m_2=0\\), the lines are perpendicular.\n" +
        "- If \\(m_1=m_2\\), the lines are parallel.\n" +
        "- With a vertical line, use the angle with the \\(x\\)-axis: \\(\\theta=90^\\circ-\\alpha\\) for a line at an acute angle \\(\\alpha\\).",
      visualizationSlug: "lines-angle-between-diagram",
      formula: {
        label: "Acute angle between two lines",
        latex: "\\tan\\theta=\\left|\\dfrac{m_1-m_2}{1+m_1m_2}\\right|",
      },
      authoredExample: {
        prompt: "Find the acute angle between \\(y=3x+1\\) and the line joining \\((0,2)\\) and \\((2,3)\\).",
        steps: [
          "Slopes: 3 and \\(\\dfrac12\\).",
          "\\(\\tan\\theta=\\left|\\dfrac{3-\\dfrac12}{1+\\dfrac32}\\right|=1\\).",
        ],
        answer: "\\(45^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "Two lines have slopes 2 and \\(\\dfrac13\\). Find \\(\\tan\\theta\\) for the acute angle.",
        steps: [
          "\\(\\dfrac{2-\\dfrac13}{1+\\dfrac23}=\\dfrac{\\dfrac53}{\\dfrac53}\\).",
        ],
        answer: "1",
      },
      practiceSet: [
        { prompt: "Angle of \\(y=\\sqrt3x\\) with the \\(x\\)-axis?", answer: "\\(60^\\circ\\)" },
        { prompt: "Angle between \\(x=4\\) and \\(y=7\\)?", answer: "\\(90^\\circ\\)" },
        { prompt: "Slopes 5 and \\(-\\dfrac15\\). Angle?", answer: "\\(90^\\circ\\)" },
        { prompt: "Slope of a line at \\(135^\\circ\\) to the \\(x\\)-axis?", answer: "\\(-1\\)" },
      ],
      pyqExampleId: "22e0303c-51ff-4ea0-85ca-553e3c43d7a3",
      traps: [
        {
          title: "The bars matter",
          body: "Without the modulus you can get a negative tangent, and \\(\\tan^{-1}\\left(-\\dfrac17\\right)\\) was printed. The acute angle needs the positive value.",
        },
        {
          title: "Minus on top, product below",
          body: "It is \\(m_1-m_2\\) above and \\(1+m_1m_2\\) below. With slopes \\(-1\\) and \\(-\\dfrac34\\) the product is \\(+\\dfrac34\\).",
        },
        {
          title: "Angle or its tangent",
          body: "The answer was printed as \\(\\tan^{-1}\\) of a number. Do not try to change it into degrees.",
        },
        {
          title: "Slope from two points",
          body: "Subtract in the same order above and below. From \\((1,1)\\) to \\((-3,4)\\) it is \\(\\dfrac{3}{-4}\\), not \\(\\dfrac34\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmsl-section",
      name: "Section formula and the line through the point",
      intuition:
        "A point that divides a segment in the ratio \\(1:3\\) is close to the first end. So its coordinates are an average in which the first end counts three times.",
      definition:
        "- Point dividing \\(A(x_1,y_1)\\) and \\(B(x_2,y_2)\\) in \\(m:n\\) internally: \\(\\left(\\dfrac{mx_2+nx_1}{m+n},\\dfrac{my_2+ny_1}{m+n}\\right)\\).\n" +
        "- Mid-point: \\(m=n\\).\n" +
        "- Line through two points: find the slope, then use one point.\n" +
        "- Check the final equation with both points.",
      visualizationSlug: "section-formula",
      formula: {
        label: "Internal division in m : n",
        latex: "\\left(\\dfrac{mx_2+nx_1}{m+n},\\ \\dfrac{my_2+ny_1}{m+n}\\right)",
      },
      authoredExample: {
        prompt: "A line through \\((1,-3)\\) meets the segment from \\((-2,1)\\) to \\((8,6)\\) at the point dividing it in \\(2:3\\). Find the line.",
        steps: [
          "Point: \\(\\left(\\dfrac{16-6}{5},\\dfrac{12+3}{5}\\right)=(2,3)\\).",
          "Slope: \\(\\dfrac{3+3}{2-1}=6\\).",
          "\\(y+3=6(x-1)\\).",
        ],
        answer: "\\(6x-y-9=0\\)",
      },
      selfCheckExample: {
        prompt: "Find the point that divides the segment from \\((4,-5)\\) to \\((9,10)\\) in the ratio \\(3:2\\).",
        steps: [
          "\\(x=\\dfrac{27+8}{5}=7\\).",
          "\\(y=\\dfrac{30-10}{5}=4\\).",
        ],
        answer: "\\((7,4)\\)",
      },
      practiceSet: [
        { prompt: "Mid-point of \\((-3,4)\\) and \\((5,10)\\)?", answer: "\\((1,7)\\)" },
        { prompt: "Slope through \\((1,2)\\) and \\((4,11)\\)?", answer: "3" },
        { prompt: "Is \\((2,5)\\) on \\(3x-2y+4=0\\)?", answer: "Yes" },
        { prompt: "Line through the origin with slope \\(-4\\)?", answer: "\\(4x+y=0\\)" },
      ],
      pyqExampleId: "194540c0-e6ac-40b7-b274-59eda94a6f49",
      traps: [
        {
          title: "Cross the ratio",
          body: "\\(m\\) goes with the second point and \\(n\\) with the first. Exchanging them gives the point near the wrong end.",
        },
        {
          title: "Test the options",
          body: "All four options have \\(4x\\) and \\(3y\\). Put in \\((3,-1)\\): only \\(4x+3y-9=0\\) gives 0, since \\(12-3-9=0\\).",
        },
        {
          title: "Order of the points",
          body: "\"The segment joining P and Q in the ratio \\(1:3\\)\" measures from P. Start from the point that is named first.",
        },
        {
          title: "Slope and sign",
          body: "From \\((3,-1)\\) to \\((0,3)\\) the line goes left and up, so the slope is negative. A quick sketch removes two options.",
        },
      ],
    },
  ],
};
