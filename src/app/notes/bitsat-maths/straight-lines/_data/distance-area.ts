import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_SL_DISTANCE_AREA_NOTE: SubtopicNote = {
  subtopicName: "Slopes, Distances and Pairs of Lines",
  title: "Slopes, Distances and Pairs of Lines",
  oneLineDefinition:
    "Finding distances and areas from the equations of lines.",
  whyItMatters:
    "5 questions, 4 of them EASY. A small figure with the intercepts helps in most.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmsl-parallel",
      name: "Distance between parallel lines",
      intuition:
        "Parallel lines are the same distance apart everywhere. So the gap depends only on the difference of the constants, scaled by the length of \\((a,b)\\).",
      definition:
        "- Lines \\(ax+by+c_1=0\\) and \\(ax+by+c_2=0\\).\n" +
        "- Distance \\(=\\dfrac{|c_1-c_2|}{\\sqrt{a^2+b^2}}\\).\n" +
        "- The \\(x\\) and \\(y\\) coefficients must be identical first.\n" +
        "- Both constants on the same side of the equation.",
      visualizationSlug: "lines-distance-point-line",
      formula: {
        label: "Gap between parallel lines",
        latex: "d=\\dfrac{|c_1-c_2|}{\\sqrt{a^2+b^2}}",
      },
      authoredExample: {
        prompt: "Find the distance between \\(5x+12y-3=0\\) and \\(5x+12y+23=0\\).",
        steps: [
          "\\(|c_1-c_2|=26\\), \\(\\sqrt{25+144}=13\\).",
        ],
        answer: "\\(2\\)",
      },
      selfCheckExample: {
        prompt: "Find the distance between \\(6x+8y=5\\) and \\(3x+4y=10\\).",
        steps: [
          "Write the first as \\(3x+4y=\\dfrac52\\).",
          "\\(\\dfrac{15/2}{5}\\).",
        ],
        answer: "\\(\\dfrac32\\)",
      },
      practiceSet: [
        { prompt: "\\(\\sqrt{6^2+8^2}\\)?", answer: "\\(10\\)" },
        { prompt: "Gap of \\(x=2\\) and \\(x=9\\)?", answer: "\\(7\\)" },
        { prompt: "Are \\(2x+y=1\\) and \\(4x+2y=5\\) parallel?", answer: "Yes" },
        { prompt: "Gap of \\(y=-1\\) and \\(y=4\\)?", answer: "\\(5\\)" },
      ],
      pyqExampleId: "9ea72188-a084-47c3-adff-e7b4b3eed245",
      traps: [
        {
          title: "Opposite signs of the constants",
          body: "Constants of opposite signs give a difference equal to the sum of their sizes.",
        },
        {
          title: "Not matching coefficients",
          body: "Divide one equation so both have the same \\(x\\) and \\(y\\) coefficients before using the formula.",
        },
        {
          title: "No square root",
          body: "The denominator is the root of the sum of squares, not the sum of squares.",
        },
        {
          title: "Forgetting the division",
          body: "The raw difference of constants is not a distance unless \\((a,b)\\) has length 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmsl-intercepts",
      name: "Areas from the intercepts",
      intuition:
        "A line and the two axes make a right triangle whose legs are the intercepts. Four lines with all sign choices make a rhombus of four such triangles.",
      definition:
        "- \\(x\\) intercept: put \\(y=0\\). \\(y\\) intercept: put \\(x=0\\).\n" +
        "- Triangle area \\(=\\dfrac12\\,|x\\text{ int}|\\,|y\\text{ int}|\\).\n" +
        "- A GP condition: middle term squared equals the product of the other two.\n" +
        "- Rhombus area \\(=\\dfrac12d_1d_2\\), with diagonals from the four intercept points.",
      formula: {
        label: "Triangle cut off by a line",
        latex: "\\text{Area}=\\tfrac12\\,|x_0|\\,|y_0|",
      },
      authoredExample: {
        prompt: "Find the area of the triangle made by \\(3x+4y-24=0\\) and the axes.",
        steps: [
          "Intercepts \\(8\\) and \\(6\\).",
        ],
        answer: "\\(24\\)",
      },
      selfCheckExample: {
        prompt: "Find the area of the rhombus formed by \\(3x\\pm4y\\pm12=0\\).",
        steps: [
          "Vertices \\((\\pm4,0)\\), \\((0,\\pm3)\\).",
          "Diagonals \\(8\\) and \\(6\\).",
        ],
        answer: "\\(24\\)",
      },
      practiceSet: [
        { prompt: "\\(x\\) intercept of \\(2x-5y+10=0\\)?", answer: "\\(-5\\)" },
        { prompt: "Area with intercepts \\(-5\\) and \\(2\\)?", answer: "\\(5\\)" },
        { prompt: "\\(3,6,12\\) in GP: \\(6^2=\\)?", answer: "\\(3\\times12\\)" },
        { prompt: "Area of \\(|x|+|y|=5\\)?", answer: "\\(50\\)" },
      ],
      pyqExampleId: "200efeb6-cc40-4c4c-a37b-616ab9d115f5",
      traps: [
        {
          title: "Negative area",
          body: "An intercept can be negative. Use its size, since an area is positive.",
        },
        {
          title: "Forgetting the half",
          body: "The triangle is half of the rectangle on the intercepts.",
        },
        {
          title: "One triangle instead of four",
          body: "Four lines with both signs enclose a shape in all four quadrants. Use both full diagonals.",
        },
        {
          title: "Using the wrong GP middle term",
          body: "The middle term is the one written second in the GP. Its square equals the product of the other two.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmsl-pair",
      name: "A pair of lines parallel to the axes",
      intuition:
        "With no \\(x^2\\) or \\(y^2\\) term, a pair of lines splits into one line parallel to each axis. With the axes they close a rectangle.",
      definition:
        "- If \\(xy+px+qy+pq=0\\), then it equals \\((x+q)(y+p)=0\\).\n" +
        "- The lines are \\(x=-q\\) and \\(y=-p\\).\n" +
        "- Rectangle with the axes: sides are \\(|q|\\) and \\(|p|\\).\n" +
        "- First divide so that the coefficient of \\(xy\\) is 1.",
      formula: {
        label: "Factorised form",
        latex: "(x+q)(y+p)=0",
      },
      authoredExample: {
        prompt: "Find the area of the rectangle made by \\(2xy-4x+6y-12=0\\) with the axes.",
        steps: [
          "Divide by 2: \\(xy-2x+3y-6=0\\).",
          "\\((x+3)(y-2)=0\\).",
        ],
        answer: "\\(6\\)",
      },
      selfCheckExample: {
        prompt: "Do the same for \\(xy-5x-2y+10=0\\).",
        steps: [
          "\\((x-2)(y-5)=0\\).",
        ],
        answer: "\\(10\\)",
      },
      practiceSet: [
        { prompt: "Lines of \\((x-1)(y+4)=0\\)?", answer: "\\(x=1,\\ y=-4\\)" },
        { prompt: "Rectangle sides of \\(x=3\\), \\(y=-7\\) with axes?", answer: "\\(3,\\,7\\)" },
        { prompt: "Factor \\(xy+x+y+1\\)?", answer: "\\((x+1)(y+1)\\)" },
        { prompt: "Area with sides \\(4,9\\)?", answer: "\\(36\\)" },
      ],
      pyqExampleId: "8f59de28-5761-45c2-b4a7-f227bcb44192",
      traps: [
        {
          title: "Using a triangle",
          body: "Two lines parallel to the axes close a rectangle, not a triangle. There is no factor of half.",
        },
        {
          title: "Not dividing by the xy coefficient",
          body: "Make the coefficient of \\(xy\\) equal to 1 before reading the two lines.",
        },
        {
          title: "Signs of the constants",
          body: "The line from \\((x+q)\\) is \\(x=-q\\). Its distance from the axis is \\(|q|\\).",
        },
        {
          title: "Reading the pair as one line",
          body: "A product equal to zero means either factor is zero, so there are two separate lines.",
        },
      ],
    },
  ],
};
