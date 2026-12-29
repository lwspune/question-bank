import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_LP_OPTIMUM_NOTE: SubtopicNote = {
  subtopicName: "Finding the Best Value",
  title: "Finding the Best Value",
  oneLineDefinition:
    "Comparing the objective function at the corner points, and what it means when two corners tie.",
  whyItMatters:
    "5 questions, 4 of them EASY. Work out Z at each corner and compare.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmlp-corner",
      name: "The corner point method",
      intuition:
        "Slide the line \\(ax+by=Z\\) across the region without turning it. The last point it touches is a corner, or a whole edge. So it is enough to check the corners.",
      definition:
        "- Find where each boundary line meets the axes and where the lines cross.\n" +
        "- Keep only the feasible points: these are the corners.\n" +
        "- Work out \\(Z\\) at each corner.\n" +
        "- Bounded region: the largest is the maximum, the smallest is the minimum.\n" +
        "- Unbounded region: the largest corner value may not be a maximum.",
      visualizationSlug: "cet-lpp-corner-points",
      formula: {
        label: "Compare at the corners",
        latex: "Z_{\\max}=\\max\\{Z(\\text{corner points})\\}",
      },
      authoredExample: {
        prompt: "Maximise \\(Z=5x+3y\\) subject to \\(x+y\\le10\\), \\(2x+y\\le16\\), \\(x,y\\ge0\\).",
        steps: [
          "The lines cross at \\((6,4)\\).",
          "Corners: \\((0,0)\\), \\((8,0)\\), \\((6,4)\\), \\((0,10)\\).",
          "\\(Z\\) is 0, 40, 42 and 30.",
        ],
        answer: "42 at \\((6,4)\\)",
      },
      selfCheckExample: {
        prompt: "Minimise \\(Z=2x+5y\\) subject to \\(x+y\\ge6\\), \\(x\\ge2\\), \\(y\\ge1\\).",
        steps: [
          "Corners: \\((2,4)\\) and \\((5,1)\\).",
          "\\(Z\\) is 24 and 15. Both coefficients are positive, so \\(Z\\) only grows away from the corners.",
        ],
        answer: "15 at \\((5,1)\\)",
      },
      practiceSet: [
        { prompt: "\\(Z=2x+3y\\) at \\((3,2)\\)?", answer: "12" },
        { prompt: "Where does \\(2x+5y=20\\) meet the \\(y\\)-axis?", answer: "\\((0,4)\\)" },
        { prompt: "Is the origin in \\(3x+2y\\ge6\\)?", answer: "No" },
        { prompt: "Where do \\(x+y=5\\) and \\(x=2\\) cross?", answer: "\\((2,3)\\)" },
      ],
      pyqExampleId: "dc144ae9-a80d-4e61-894e-5adccfbe46d5",
      traps: [
        {
          title: "Points outside the region",
          body: "\\((0,40)\\) would give \\(Z=160\\), but \\(0+2\\cdot40\\le60\\) is false. Take the smaller intercept on each axis when all signs are \\(\\le\\).",
        },
        {
          title: "Do not stop at the axes",
          body: "The two corners on the axes both give 120, and 120 was printed. The crossing point \\((20,20)\\) gives 140.",
        },
        {
          title: "Find the crossing point first",
          body: "Subtract the equations: \\((x+2y)-(x+y)=20\\) gives \\(y=20\\) at once.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmlp-tie",
      name: "A tie between two corners",
      intuition:
        "If \\(Z\\) is equal at both ends of an edge, the sliding line lies along that edge. So \\(Z\\) has the same value at every point of the edge, and an edge has infinitely many points.",
      definition:
        "- Work out \\(Z\\) at every corner.\n" +
        "- Best value at one corner only: one optimal point.\n" +
        "- Same best value at two neighbouring corners: every point of the segment between them.\n" +
        "- So the number of optimal points is infinite.\n" +
        "- If two corners are said to tie, put their values equal to find the relation between \\(p\\) and \\(q\\).",
      formula: {
        label: "Condition for a tie",
        latex: "px_1+qy_1=px_2+qy_2",
      },
      authoredExample: {
        prompt: "Corners \\((1,6)\\), \\((3,2)\\), \\((8,1)\\), \\((9,9)\\) and \\(Z=2x+y\\). Where is \\(Z\\) smallest?",
        steps: [
          "\\(Z\\) is 8, 8, 17 and 27.",
          "The smallest value 8 is at the first two corners.",
        ],
        answer: "At every point of the segment from \\((1,6)\\) to \\((3,2)\\)",
      },
      selfCheckExample: {
        prompt: "\\(Z=px+qy\\) with \\(p,q>0\\) has its maximum at both \\((12,6)\\) and \\((4,10)\\). Relate \\(p\\) and \\(q\\).",
        steps: [
          "\\(12p+6q=4p+10q\\).",
          "\\(8p=4q\\).",
        ],
        answer: "\\(q=2p\\)",
      },
      practiceSet: [
        { prompt: "Same maximum at two corners. Number of maximum points?", answer: "Infinite" },
        { prompt: "\\(Z=x+y\\) at \\((2,0)\\), \\((1,1)\\) and \\((0,2)\\)?", answer: "2 each time" },
        { prompt: "\\(Z\\) ties at \\((5,0)\\) and \\((0,5)\\). Relation of \\(p\\) and \\(q\\)?", answer: "\\(p=q\\)" },
        { prompt: "A bounded region has one best corner only. Number of best points?", answer: "1" },
      ],
      pyqExampleId: "d5a43195-11d3-477c-873f-ec6ab172057f",
      traps: [
        {
          title: "Two corners, not two points",
          body: "The options \"only two points\" and \"2\" stop at the corners. All the points between them give the same value.",
        },
        {
          title: "The midpoint is only one of them",
          body: "The midpoint of \\((0,2)\\) and \\((3,0)\\) also gives 12, but so does every other point of the segment. The option with only the midpoint is too narrow.",
        },
        {
          title: "Collect p on one side",
          body: "\\(15p+15q=20q\\) gives \\(15p=5q\\), so \\(q=3p\\). Test it with \\(p=1,\\ q=3\\): both corners give 60.",
        },
      ],
    },
  ],
};
