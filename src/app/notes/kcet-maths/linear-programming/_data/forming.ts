import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_LP_FORMING_NOTE: SubtopicNote = {
  subtopicName: "Terms and Constraints",
  title: "Terms and Constraints",
  oneLineDefinition:
    "The words used in linear programming, and turning a story about units and limits into inequalities.",
  whyItMatters:
    "2 questions. The words at least and at most decide the direction of every inequality.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmlp-terms",
      name: "Terms of an LPP",
      intuition:
        "We want the best value of something, such as profit, but there are limits, such as time or money. The thing to be made best is the objective function. The limits are the constraints. In a linear programme both have only first powers.",
      definition:
        "- Objective function: \\(Z=ax+by\\), to be made largest or smallest.\n" +
        "- Constraints: the linear inequalities or equations on \\(x\\) and \\(y\\).\n" +
        "- \\(x\\ge0,\\ y\\ge0\\): non-negative constraints.\n" +
        "- Feasible region: all points that satisfy every constraint. It is convex.\n" +
        "- Optimal solution: a feasible point where \\(Z\\) is best.",
      visualizationSlug: "cet-lpp-half-plane",
      formula: {
        label: "General form",
        latex: "Z=ax+by,\\qquad a_1x+b_1y\\le c_1,\\quad x,y\\ge0",
      },
      authoredExample: {
        prompt: "In \"maximise \\(5x+2y\\) subject to \\(x+y\\le9\\), \\(x\\le6\\), \\(x,y\\ge0\\)\", name the objective function, and say if \\((7,1)\\) is feasible.",
        steps: [
          "The objective function is \\(Z=5x+2y\\).",
          "\\(7+1\\le9\\) is true, but \\(7\\le6\\) is false.",
        ],
        answer: "\\(Z=5x+2y\\); \\((7,1)\\) is not feasible",
      },
      selfCheckExample: {
        prompt: "\\((1,2)\\) and \\((5,4)\\) are feasible. Must \\((3,3)\\) be feasible?",
        steps: [
          "\\((3,3)\\) is the midpoint of the two points.",
          "A feasible region is convex, so it contains the whole segment.",
        ],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Can \\(Z=xy\\) be the objective function of an LPP?", answer: "No" },
        { prompt: "What are \\(x\\ge0,\\ y\\ge0\\) called?", answer: "Non-negative constraints" },
        { prompt: "Is \\((2,3)\\) feasible for \\(x+y\\le4\\)?", answer: "No" },
        { prompt: "Region that satisfies all the constraints?", answer: "The feasible region" },
      ],
      pyqExampleId: "10d5608a-9aab-463b-b1a1-c89a4a0a04ca",
      traps: [
        {
          title: "Both statements are definitions",
          body: "The objective function is linear, and the linear inequalities are called constraints. If both sentences repeat the textbook, both are true.",
        },
        {
          title: "Feasible is not optimal",
          body: "Every point of the region is feasible. Only the best one, or the best ones, are optimal.",
        },
        {
          title: "All constraints together",
          body: "A point that breaks one single inequality is outside the region, even if it satisfies all the others.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmlp-story",
      name: "Constraints from a story",
      intuition:
        "Make a small table: one row for each product and one column for each limited thing. Each column of the table becomes one inequality.",
      definition:
        "- Let \\(x\\) and \\(y\\) be the numbers of packets or articles.\n" +
        "- At least 240: \\(\\ge240\\). At most 300: \\(\\le300\\).\n" +
        "- One inequality for each limited thing.\n" +
        "- Corner points: solve the lines two at a time.\n" +
        "- Keep only the points that satisfy all the other inequalities.",
      formula: {
        label: "At least and at most",
        latex: "\\text{at least }k:\\ \\ge k\\qquad\\text{at most }k:\\ \\le k",
      },
      authoredExample: {
        prompt: "Article A needs 2 h of cutting and 1 h of polishing, B needs 1 h and 3 h. There are at most 70 h for cutting and 90 h for polishing. The profit is Rs 40 on A and Rs 50 on B. Find the greatest profit.",
        steps: [
          "\\(2x+y\\le70\\), \\(x+3y\\le90\\), \\(x,y\\ge0\\).",
          "The lines cross at \\((24,22)\\). The other corners are \\((0,0)\\), \\((35,0)\\) and \\((0,30)\\).",
          "\\(40x+50y\\) is 2060, 0, 1400 and 1500.",
        ],
        answer: "Rs 2060",
      },
      selfCheckExample: {
        prompt: "A shop keeps at least twice as many chairs (\\(x\\)) as tables (\\(y\\)). Write the constraint.",
        steps: [
          "Twice the tables is \\(2y\\). The chairs are not fewer than that.",
        ],
        answer: "\\(x\\ge2y\\)",
      },
      practiceSet: [
        { prompt: "Not more than 50 articles in all?", answer: "\\(x+y\\le50\\)" },
        { prompt: "2 and 3 units a packet, at least 8 units needed?", answer: "\\(2x+3y\\ge8\\)" },
        { prompt: "Rs 5 and Rs 4 each, Rs 200 to spend?", answer: "\\(5x+4y\\le200\\)" },
        { prompt: "Where do \\(x+y=7\\) and \\(x-y=1\\) cross?", answer: "\\((4,3)\\)" },
      ],
      pyqExampleId: "e2e71dc3-a268-44d2-adcf-32e227fc2656",
      traps: [
        {
          title: "Test the odd point",
          body: "Three options contain \\((0,23)\\) or \\((115,0)\\). \\((0,23)\\) has only 69 units of calcium, and \\((115,0)\\) has 690 units of cholesterol. Both break a condition, so those options go out.",
        },
        {
          title: "Not every crossing is a corner",
          body: "A crossing of a line with an axis is a corner only if it satisfies all the other conditions.",
        },
        {
          title: "Read at most again",
          body: "Calcium and iron have a minimum, cholesterol has a maximum. If you treat all three alike, the region is wrong.",
        },
      ],
    },
  ],
};
