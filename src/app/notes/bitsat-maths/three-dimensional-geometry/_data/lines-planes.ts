import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_TD_LINES_PLANES_NOTE: SubtopicNote = {
  subtopicName: "Points, Lines and Planes",
  title: "Points, Lines and Planes",
  oneLineDefinition:
    "Using direction vectors and normals to find angles, distances and conditions.",
  whyItMatters:
    "6 questions, 3 of them EASY. Read the direction or normal correctly and the rest is short.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmtd-angle",
      name: "Angle between two planes",
      intuition:
        "The angle between two planes equals the angle between their normals. The normals are the coefficients of \\(x,y,z\\).",
      definition:
        "- Plane \\(ax+by+cz=d\\) has normal \\((a,b,c)\\).\n" +
        "- \\(\\cos\\theta=\\dfrac{|\\vec n_1\\cdot\\vec n_2|}{|\\vec n_1||\\vec n_2|}\\) (acute angle).\n" +
        "- Perpendicular planes: \\(\\vec n_1\\cdot\\vec n_2=0\\).\n" +
        "- Parallel planes: normals are proportional.",
      visualizationSlug: "plane-with-normal",
      formula: {
        label: "Angle from the normals",
        latex: "\\cos\\theta=\\dfrac{|\\vec n_1\\cdot\\vec n_2|}{|\\vec n_1|\\,|\\vec n_2|}",
      },
      authoredExample: {
        prompt: "Find the angle between \\(x+y=1\\) and \\(x=3\\).",
        steps: [
          "Normals \\((1,1,0)\\) and \\((1,0,0)\\).",
          "\\(\\cos\\theta=\\dfrac{1}{\\sqrt2}\\).",
        ],
        answer: "\\(\\dfrac\\pi4\\)",
      },
      selfCheckExample: {
        prompt: "Find the angle between \\(x+2y+2z=1\\) and \\(2x-2y+z=5\\).",
        steps: [
          "Dot: \\(2-4+2=0\\).",
        ],
        answer: "\\(\\dfrac\\pi2\\)",
      },
      practiceSet: [
        { prompt: "Normal of \\(3x-z=2\\)?", answer: "\\((3,0,-1)\\)" },
        { prompt: "\\(|(2,2,1)|\\)?", answer: "\\(3\\)" },
        { prompt: "Angle between \\(z=0\\) and \\(x=0\\)?", answer: "\\(\\dfrac\\pi2\\)" },
        { prompt: "\\(\\cos\\theta=0.5\\), \\(\\theta\\)?", answer: "\\(\\dfrac\\pi3\\)" },
      ],
      pyqExampleId: "004ad561-11ab-42f0-b606-84cedabe83d3",
      traps: [
        {
          title: "Using the constant",
          body: "The number on the right side plays no part in the angle. Only the coefficients do.",
        },
        {
          title: "Missing a coefficient sign",
          body: "A minus sign in front of \\(y\\) belongs to the normal. It changes the dot product.",
        },
        {
          title: "Sine or cosine",
          body: "Between two planes use cosine. Between a line and a plane use sine.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmtd-shortest",
      name: "Shortest distance between skew lines",
      intuition:
        "The shortest segment is perpendicular to both lines. So project any joining vector on the cross product of the two directions.",
      definition:
        "- Lines through \\(\\vec a_1,\\vec a_2\\) with directions \\(\\vec b_1,\\vec b_2\\).\n" +
        "- \\(d=\\dfrac{|(\\vec a_2-\\vec a_1)\\cdot(\\vec b_1\\times\\vec b_2)|}{|\\vec b_1\\times\\vec b_2|}\\).\n" +
        "- \\(d=0\\) means the lines meet.\n" +
        "- Parallel lines need a different formula, since the cross product is zero.",
      visualizationSlug: "jee-skew-lines-distance",
      formula: {
        label: "Shortest distance",
        latex: "d=\\dfrac{\\left|(\\vec a_2-\\vec a_1)\\cdot(\\vec b_1\\times\\vec b_2)\\right|}{\\left|\\vec b_1\\times\\vec b_2\\right|}",
      },
      authoredExample: {
        prompt: "Lines pass through \\((0,0,0)\\) along \\((1,1,0)\\) and through \\((1,0,2)\\) along \\((0,1,1)\\). Find the distance.",
        steps: [
          "Cross: \\((1,-1,1)\\).",
          "Dot with \\((1,0,2)\\): \\(3\\).",
          "\\(d=\\dfrac{3}{\\sqrt3}\\).",
        ],
        answer: "\\(\\sqrt3\\)",
      },
      selfCheckExample: {
        prompt: "One line is the \\(y\\)-axis; another goes through \\((2,0,0)\\) along \\((1,0,1)\\). Distance?",
        steps: [
          "Cross of \\((0,1,0)\\) and \\((1,0,1)\\): \\((1,0,-1)\\).",
          "\\(\\dfrac{|2|}{\\sqrt2}\\).",
        ],
        answer: "\\(\\sqrt2\\)",
      },
      practiceSet: [
        { prompt: "\\(\\hat i\\times\\hat j\\)?", answer: "\\(\\hat k\\)" },
        { prompt: "\\(|(1,-2,2)|\\)?", answer: "\\(3\\)" },
        { prompt: "Point on \\(\\dfrac{x-4}{2}=\\dfrac y1=\\dfrac{z+1}{3}\\)?", answer: "\\((4,0,-1)\\)" },
        { prompt: "Distance between meeting lines?", answer: "\\(0\\)" },
      ],
      pyqExampleId: "8666c354-fc57-4172-bfc9-ce27e81a0667",
      traps: [
        {
          title: "Point read with the wrong sign",
          body: "\\(\\dfrac{x-4}{2}\\) means \\(x_0=4\\), and \\(\\dfrac{z+1}{3}\\) means \\(z_0=-1\\).",
        },
        {
          title: "No division by the length",
          body: "The dot product alone is not the distance. Divide by \\(|\\vec b_1\\times\\vec b_2|\\).",
        },
        {
          title: "Cross product sign slip",
          body: "Check your cross product by dotting it with both directions. Both must give zero.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmtd-projection",
      name: "Projection of a segment on a line",
      intuition:
        "The projection is the length of the segment's shadow along the line. Make both into vectors and dot.",
      definition:
        "- Segment \\(PQ\\): \\(\\vec{PQ}=Q-P\\).\n" +
        "- Line through \\(R,S\\): direction \\(S-R\\).\n" +
        "- Projection \\(=\\dfrac{|\\vec{PQ}\\cdot\\vec d|}{|\\vec d|}\\).\n" +
        "- The result is a length, so take the absolute value.",
      visualizationSlug: "vector-projection",
      formula: {
        label: "Length of the projection",
        latex: "\\dfrac{|\\vec{PQ}\\cdot\\vec d|}{|\\vec d|}",
      },
      authoredExample: {
        prompt: "Project the segment from \\((1,0,2)\\) to \\((3,3,8)\\) on a line with direction \\((1,2,2)\\).",
        steps: [
          "\\(\\vec{PQ}=(2,3,6)\\).",
          "Dot: \\(2+6+12=20\\), \\(|\\vec d|=3\\).",
        ],
        answer: "\\(\\dfrac{20}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Project the segment from the origin to \\((4,0,3)\\) on the line joining the origin and \\((2,1,2)\\).",
        steps: [
          "Dot: \\(14\\), length \\(3\\).",
        ],
        answer: "\\(\\dfrac{14}{3}\\)",
      },
      practiceSet: [
        { prompt: "\\((5,1,0)-(2,1,4)\\)?", answer: "\\((3,0,-4)\\)" },
        { prompt: "\\(|(6,-3,2)|\\)?", answer: "\\(7\\)" },
        { prompt: "Projection of \\((0,0,5)\\) on the \\(z\\)-axis?", answer: "\\(5\\)" },
        { prompt: "Projection of \\((2,0,0)\\) on the \\(y\\)-axis?", answer: "\\(0\\)" },
      ],
      pyqExampleId: "d9b92d13-046c-4294-8e8f-bdf211ebe196",
      traps: [
        {
          title: "Dividing by the segment's length",
          body: "Divide by the length of the line's direction, not of the segment.",
        },
        {
          title: "Mixing the two pairs",
          body: "The first pair of points gives the segment, the second gives the line. Do not swap them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmtd-line-plane",
      name: "A line parallel to a plane",
      intuition:
        "A line parallel to a plane runs at right angles to its normal. So the direction dotted with the normal is zero.",
      definition:
        "- Parallel: \\(\\vec d\\cdot\\vec n=0\\).\n" +
        "- Standard form: the coefficient of \\(x,y,z\\) must be 1 in each numerator.\n" +
        "- A general point of a line: \\((x_0+at,\\,y_0+bt,\\,z_0+ct)\\).\n" +
        "- To meet a second line, join the given point to that general point and apply the plane condition to find \\(t\\).",
      formula: {
        label: "Line parallel to a plane",
        latex: "al+bm+cn=0",
      },
      authoredExample: {
        prompt: "\\(\\dfrac{x-1}{k}=\\dfrac y2=\\dfrac z3\\) is parallel to \\(x-2y+z=4\\). Find \\(k\\).",
        steps: [
          "\\(k-4+3=0\\).",
        ],
        answer: "\\(k=1\\)",
      },
      selfCheckExample: {
        prompt: "A line through \\((1,1,1)\\) is parallel to \\(x+y+z=3\\) and meets \\(x=\\dfrac y2=\\dfrac z3\\). Find its direction.",
        steps: [
          "Point \\((t,2t,3t)\\). Direction \\((t-1,2t-1,3t-1)\\).",
          "Sum is 0: \\(t=\\dfrac12\\).",
        ],
        answer: "\\((-1,0,1)\\)",
      },
      practiceSet: [
        { prompt: "Direction of \\(\\dfrac{2x-1}{4}=\\dfrac y1=\\dfrac z5\\)?", answer: "\\((2,1,5)\\)" },
        { prompt: "Direction of \\(\\dfrac{x}{1}=\\dfrac{2-y}{3}=\\dfrac z1\\)?", answer: "\\((1,-3,1)\\)" },
        { prompt: "Is \\((1,1,0)\\) parallel to the plane \\(x-y=2\\)?", answer: "Yes" },
        { prompt: "Point \\(t=2\\) on \\((1+t,3,2-t)\\)?", answer: "\\((3,3,0)\\)" },
      ],
      pyqExampleId: "58dc7c16-ed76-4b50-8043-e315bd4de60d",
      traps: [
        {
          title: "Line not in standard form",
          body: "Rewrite \\(3x-1\\) as \\(3(x-\\dfrac13)\\) and \\(3-y\\) as \\(-(y-3)\\) before reading the direction.",
        },
        {
          title: "Parallel versus perpendicular",
          body: "Perpendicular to the plane means direction proportional to the normal. Parallel means dot product zero.",
        },
        {
          title: "Point difference in wrong order",
          body: "Keep the subtraction order the same in all three coordinates.",
        },
        {
          title: "Testing only the point",
          body: "An option can pass through the given point and still fail the direction test. Check both.",
        },
      ],
    },
  ],
};
