import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_TD_MEET_NOTE: SubtopicNote = {
  subtopicName: "Intersection and Shortest Distance",
  title: "Intersection and Shortest Distance",
  oneLineDefinition:
    "Finding where two lines meet, when they lie in one plane and how far apart they are.",
  whyItMatters:
    "16 questions, 12 of them MODERATE. Decide first if the lines meet, are parallel or are skew.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemtd-cross",
      name: "Intersection and coplanar lines",
      intuition:
        "At a common point the three coordinates agree. Two of the equations give the two parameters, and the third tells you whether the lines really meet.",
      definition:
        "- Give each line its own parameter, \\(s\\) and \\(t\\).\n" +
        "- Solve two coordinate equations, then check the third.\n" +
        "- Two lines are coplanar when they meet or are parallel: \\((\\vec a_2-\\vec a_1)\\cdot(\\vec b_1\\times\\vec b_2)=0\\).",
      formula: {
        label: "Coplanar lines",
        latex: "\\begin{vmatrix}x_2-x_1&y_2-y_1&z_2-z_1\\\\a_1&b_1&c_1\\\\a_2&b_2&c_2\\end{vmatrix}=0",
      },
      authoredExample: {
        prompt: "Find the common point of \\(\\vec r=(1,2,0)+s(1,1,2)\\) and \\(\\vec r=(5,2,2)+t(1,-1,-1)\\).",
        steps: [
          "\\(1+s=5+t\\) and \\(2+s=2-t\\). Add: \\(3+2s=7\\), so \\(s=2\\) and \\(t=-2\\).",
          "Third coordinate: \\(2s=4\\) and \\(2-t=4\\). They agree.",
        ],
        answer: "\\((3,4,4)\\)",
      },
      selfCheckExample: {
        prompt: "\\(\\dfrac{x-1}{1}=\\dfrac{y}{2}=\\dfrac{z-1}{k}\\) and \\(\\dfrac{x-2}{2}=\\dfrac{y-1}{1}=\\dfrac{z-3}{1}\\) are coplanar. Find \\(k\\).",
        steps: [
          "Rows: \\((1,1,2)\\), \\((1,2,k)\\), \\((2,1,1)\\).",
          "\\((2-k)-(1-2k)+2(1-4)=k-5=0\\).",
        ],
        answer: "5",
      },
      practiceSet: [
        { prompt: "Common point of \\(x=y=z\\) and \\(\\dfrac{x-1}{1}=\\dfrac{y-2}{0}=\\dfrac{z}{2}\\)?", answer: "\\((2,2,2)\\)" },
        { prompt: "Do the \\(x\\)-axis and the line \\(x=0\\), \\(y=1\\) meet?", answer: "No" },
        { prompt: "Parallel lines: coplanar?", answer: "Yes" },
        { prompt: "\\(\\dfrac x1=\\dfrac y2=\\dfrac z3\\) and \\(\\dfrac x4=\\dfrac y5=\\dfrac z6\\) meet at?", answer: "The origin" },
      ],
      pyqExampleId: "9ca1601b-88f3-4a65-ba66-d0699e5049ab",
      traps: [
        {
          title: "Use different letters",
          body: "Writing \\(t\\) for both lines forces the same parameter, and you may miss the common point. Use \\(s\\) and \\(t\\).",
        },
        {
          title: "Check the third equation",
          body: "A 2025 KEAM question printed two lines that agree in \\(x\\) and \\(y\\) but not in \\(z\\). Two equations alone do not prove that lines meet.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemtd-foot",
      name: "Foot of the perpendicular and distance from a line",
      intuition:
        "The shortest path from a point to a line is perpendicular to the line. Write the general point of the line, join it to the given point and set the dot product with the direction to 0.",
      definition:
        "- Take \\(Q\\) = general point with parameter \\(t\\). Solve \\(\\overrightarrow{PQ}\\cdot\\vec b=0\\) for \\(t\\).\n" +
        "- Distance \\(=|\\overrightarrow{PQ}|\\), or directly \\(\\dfrac{|\\overrightarrow{AP}\\times\\vec b|}{|\\vec b|}\\).\n" +
        "- Distance of \\((x,y,z)\\) from the \\(z\\)-axis: \\(\\sqrt{x^2+y^2}\\). Leave out the coordinate of that axis.",
      visualizationSlug: "lines-distance-point-line",
      formula: {
        label: "Distance from a line",
        latex: "d=\\dfrac{|\\overrightarrow{AP}\\times\\vec b|}{|\\vec b|}",
      },
      authoredExample: {
        prompt: "Find the foot of the perpendicular from \\(P(4,4,0)\\) to \\(\\dfrac{x}{1}=\\dfrac{y-1}{2}=\\dfrac{z+2}{1}\\), and the distance.",
        steps: [
          "\\(Q=(t,1+2t,-2+t)\\) and \\(\\overrightarrow{PQ}=(t-4,\\ 2t-3,\\ t-2)\\).",
          "\\((t-4)+2(2t-3)+(t-2)=6t-12=0\\), so \\(t=2\\).",
          "\\(\\overrightarrow{PQ}=(-2,1,0)\\).",
        ],
        answer: "\\((2,5,0)\\), distance \\(\\sqrt5\\)",
      },
      selfCheckExample: {
        prompt: "Find the distance of \\((3,-4,12)\\) from the \\(x\\)-axis.",
        steps: [
          "Leave out \\(x\\): \\(\\sqrt{16+144}\\).",
        ],
        answer: "\\(4\\sqrt{10}\\)",
      },
      practiceSet: [
        { prompt: "Distance of \\((6,8,1)\\) from the \\(z\\)-axis?", answer: "10" },
        { prompt: "Foot of the perpendicular from \\((5,2,7)\\) to the \\(y\\)-axis?", answer: "\\((0,2,0)\\)" },
        { prompt: "Distance of \\((1,1,0)\\) from the line \\(x=y=z\\)?", answer: "\\(\\dfrac{\\sqrt6}{3}\\)" },
        { prompt: "\\(\\overrightarrow{AP}\\parallel\\vec b\\). Distance of \\(P\\) from the line?", answer: "0" },
      ],
      pyqExampleId: "08ca7aa6-c904-4c21-8001-87d08523fa1d",
      traps: [
        {
          title: "Divide by the direction's length",
          body: "\\(|\\overrightarrow{AP}\\times\\vec b|\\) alone is an area. Divide by \\(|\\vec b|\\) to get the height, which is the distance.",
        },
        {
          title: "Answer the question asked",
          body: "The foot is a point, while the line through \\(P\\) has direction \\(\\overrightarrow{PQ}\\). KEAM asks for either, so do not stop at \\(t\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemtd-between",
      name: "Distance between two lines",
      intuition:
        "For parallel lines, take any point of one line and find its distance from the other. For skew lines, measure the joining vector along the common perpendicular.",
      definition:
        "- Parallel, common direction \\(\\vec b\\): \\(d=\\dfrac{|(\\vec a_2-\\vec a_1)\\times\\vec b|}{|\\vec b|}\\).\n" +
        "- Skew: \\(d=\\dfrac{|(\\vec a_2-\\vec a_1)\\cdot(\\vec b_1\\times\\vec b_2)|}{|\\vec b_1\\times\\vec b_2|}\\).\n" +
        "- If the skew formula gives 0, the lines meet.",
      visualizationSlug: "jee-skew-lines-distance",
      formula: {
        label: "Skew lines",
        latex: "d=\\dfrac{|(\\vec a_2-\\vec a_1)\\cdot(\\vec b_1\\times\\vec b_2)|}{|\\vec b_1\\times\\vec b_2|}",
      },
      authoredExample: {
        prompt: "Find the shortest distance between \\(\\vec r=(1,0,2)+s(1,2,2)\\) and \\(\\vec r=(3,3,2)+t(1,0,-1)\\).",
        steps: [
          "\\(\\vec b_1\\times\\vec b_2=(-2-0,\\ 2+1,\\ 0-2)=(-2,3,-2)\\), of length \\(\\sqrt{17}\\).",
          "\\(\\vec a_2-\\vec a_1=(2,3,0)\\), and the dot product is \\(-4+9=5\\).",
        ],
        answer: "\\(\\dfrac{5}{\\sqrt{17}}\\)",
      },
      selfCheckExample: {
        prompt: "Find the distance between \\(\\vec r=t\\hat k\\) and \\(\\vec r=5\\hat i-12\\hat j+s\\hat k\\).",
        steps: [
          "Both are parallel to the \\(z\\)-axis.",
          "\\(\\sqrt{25+144}\\).",
        ],
        answer: "13",
      },
      practiceSet: [
        { prompt: "Shortest distance between the \\(x\\)-axis and the line through \\((0,0,4)\\) along \\(\\hat j\\)?", answer: "4" },
        { prompt: "Intersecting lines: shortest distance?", answer: "0" },
        { prompt: "\\(|(\\vec a_2-\\vec a_1)\\times\\vec b|=12\\), \\(|\\vec b|=3\\). Distance?", answer: "4" },
        { prompt: "Directions \\((1,2,1)\\) and \\((2,4,2)\\): which formula?", answer: "The parallel one" },
      ],
      pyqExampleId: "d93ddeee-d06c-4f5f-b6e5-cb970b218de3",
      traps: [
        {
          title: "Parallel lines need the other formula",
          body: "If \\(\\vec b_1\\parallel\\vec b_2\\), then \\(\\vec b_1\\times\\vec b_2=\\vec0\\) and the skew formula becomes \\(\\dfrac00\\). Compare the directions first.",
        },
        {
          title: "Expand the second line",
          body: "\\((2\\mu+1)\\hat i+(2\\mu-1)\\hat j+(\\mu+1)\\hat k\\) hides its point and direction. Separate it as \\((1,-1,1)+\\mu(2,2,1)\\).",
        },
      ],
    },
  ],
};
