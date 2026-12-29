import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_LP_OPTIMUM_NOTE: SubtopicNote = {
  subtopicName: "Greatest and Least Values",
  title: "Greatest and Least Values",
  oneLineDefinition:
    "Comparing the objective at the corners, including open regions and ties.",
  whyItMatters:
    "8 questions, 5 from 2025. Make a list of the corners and the value of z at each.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemlp-max",
      name: "Greatest value at a corner",
      intuition:
        "Lines \\(z=\\) constant are parallel. When such a line moves outward, the last point it touches is a corner.",
      definition:
        "- Find all corners, put each into \\(z\\), and take the largest.\n" +
        "- The point is the optimal solution, and \\(z\\) is the optimal value.\n" +
        "- With only \\(x+y\\) type constraints and positive coefficients, the origin gives the least value.",
      formula: {
        label: "Corner point theorem",
        latex: "z_{\\max}=\\text{largest value of }z\\text{ at the corners}",
      },
      authoredExample: {
        prompt: "Corners: \\((0,0),(6,0),(4,3),(0,5)\\). Find the greatest value of \\(z=4x+5y\\).",
        steps: [
          "Values: \\(0,\\ 24,\\ 31,\\ 25\\).",
        ],
        answer: "31 at \\((4,3)\\)",
      },
      selfCheckExample: {
        prompt: "Maximise \\(z=2x+3y\\) for \\(x+2y\\le10\\), \\(3x+y\\le15\\), \\(x,y\\ge0\\).",
        steps: [
          "Corners \\((5,0),(4,3),(0,5)\\): \\(10,17,15\\).",
        ],
        answer: "17 at \\((4,3)\\)",
      },
      practiceSet: [
        { prompt: "\\(z=x+y\\) at \\((2,9)\\)?", answer: "11" },
        { prompt: "Max of \\(z=5x\\) with \\(0\\le x\\le3\\), \\(0\\le y\\le8\\)?", answer: "15" },
        { prompt: "Max of \\(z=x+4y\\), corners \\((0,0),(7,0),(0,2)\\)?", answer: "8" },
        { prompt: "Max of \\(z=3x-y\\), corners \\((0,0),(2,0),(2,5)\\)?", answer: "6" },
      ],
      pyqExampleId: "2673a100-1919-4f9b-995f-021007e3905b",
      traps: [
        {
          title: "Value or point",
          body: "\"Optimal solution\" is the point, such as \\((3,2)\\). \"Optimal value\" is the number \\(z\\). Read which one is asked.",
        },
        {
          title: "Test all the corners",
          body: "The corner far along one axis is not always best. For \\(x+2y\\) on \\(2x+3y\\le12\\), \\((0,4)\\) gives 8 and \\((6,0)\\) gives only 6.",
        },
        {
          title: "Corner, not centre",
          body: "The best point is never found only in the middle of the region. If an inner point is best, \\(z\\) is constant everywhere.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemlp-min",
      name: "Least value in an open region",
      intuition:
        "Constraints with \\(\\ge\\) give a region that goes on without end. With positive coefficients there is still a least value, near the origin.",
      definition:
        "- Corners: the feasible axis cuts and the meeting point of the lines.\n" +
        "- On each axis take the cut that is farther from the origin.\n" +
        "- Compare \\(z\\) at the corners and take the smallest.\n" +
        "- With positive coefficients in \\(z\\) there is no greatest value in such a region.",
      formula: {
        label: "Feasible axis cut for two constraints",
        latex: "x\\ge\\max\\left(\\dfrac{c_1}{a_1},\\dfrac{c_2}{a_2}\\right)\\ \\text{ when }y=0",
      },
      authoredExample: {
        prompt: "Minimise \\(z=3x+4y\\) for \\(x+y\\ge5\\), \\(x\\ge1\\), \\(y\\ge0\\).",
        steps: [
          "Corners \\((5,0)\\) and \\((1,4)\\): \\(15\\) and \\(19\\).",
        ],
        answer: "15 at \\((5,0)\\)",
      },
      selfCheckExample: {
        prompt: "Minimise \\(z=5x+2y\\) for \\(x+y\\ge4\\), \\(x,y\\ge0\\).",
        steps: [
          "\\((4,0)\\): 20. \\((0,4)\\): 8.",
        ],
        answer: "8 at \\((0,4)\\)",
      },
      practiceSet: [
        { prompt: "Min of \\(x+y\\) for \\(x\\ge2\\), \\(y\\ge3\\)?", answer: "5" },
        { prompt: "Max of \\(x+y\\) in that region?", answer: "None" },
        { prompt: "\\(x+y\\ge3\\) and \\(x+3y\\ge6\\): smallest feasible \\(x\\) on the \\(x\\)-axis?", answer: "6" },
        { prompt: "Same two: where do the lines meet?", answer: "\\(\\left(\\dfrac32,\\dfrac32\\right)\\)" },
      ],
      pyqExampleId: "1dcd6fce-7a94-4c0b-b758-e43e17487d1e",
      traps: [
        {
          title: "Nearer cut is not feasible",
          body: "\\((3,0)\\) satisfies \\(x+y\\ge3\\) but not \\(x+2y\\ge4\\). It is printed as an option, and it would give a smaller, false minimum.",
        },
        {
          title: "Smallest, not zero",
          body: "The origin is not in the region, so the least value is not 0. KEAM printed 0 as an option.",
        },
        {
          title: "Both axes",
          body: "Test the corner on each axis. In \\(x+y\\) with \\(2x+3y\\ge6\\) the two give 3 and 2.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemlp-tie",
      name: "Two best points",
      intuition:
        "If two corners give the same best value, every point of the edge between them gives it too. The objective is then parallel to this edge.",
      definition:
        "- Set \\(z\\) equal at the two corners and solve for the unknown.\n" +
        "- Or compare slopes: \\(\\dfrac{p}{q}=\\dfrac{a}{b}\\) for \\(z=px+qy\\) and the edge \\(ax+by=c\\).\n" +
        "- Such a problem has infinitely many optimal solutions.",
      formula: {
        label: "Objective parallel to an edge",
        latex: "\\dfrac pq=\\dfrac ab",
      },
      authoredExample: {
        prompt: "\\(z=px+8y\\) is greatest at both \\((6,2)\\) and \\((2,5)\\). Find \\(p\\).",
        steps: [
          "\\(6p+16=2p+40\\).",
        ],
        answer: "6",
      },
      selfCheckExample: {
        prompt: "\\(z=ax+by\\) has equal values at \\((3,4)\\) and \\((6,0)\\). Find the relation.",
        steps: [
          "\\(3a+4b=6a\\).",
        ],
        answer: "\\(3a=4b\\)",
      },
      practiceSet: [
        { prompt: "\\(z=2x+ky\\) is parallel to \\(x+3y=9\\). \\(k\\)?", answer: "6" },
        { prompt: "\\(z\\) is equal at \\((0,4)\\) and \\((4,0)\\). \\(z=ax+by\\)?", answer: "\\(a=b\\)" },
        { prompt: "Two best corners: number of best points?", answer: "Infinitely many" },
        { prompt: "\\(z=x+y\\) at \\((1,5)\\) and \\((4,2)\\): equal?", answer: "Yes" },
      ],
      pyqExampleId: "5f164f0b-2e55-4ce2-b048-529c405f51b2",
      traps: [
        {
          title: "Same order in the ratio",
          body: "\\(\\dfrac{\\alpha}{6}=\\dfrac32\\) gives 9. If you turn one side over, you get 4, which is an option.",
        },
        {
          title: "Both ends count",
          body: "Use the two given points and no others. Setting \\(z\\) equal at one of them and the origin has no meaning here.",
        },
      ],
    },
  ],
};
