import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_LP_GRAPHICAL_NOTE: SubtopicNote = {
  subtopicName: "Graphical Solution and the Feasible Region",
  title: "Graphical Solution and the Feasible Region",
  oneLineDefinition:
    "Shade the region every constraint allows, find its corner points, and the largest or smallest value of the objective function occurs at a corner.",
  whyItMatters:
    "18 questions, the whole chapter: 5 in 2023, 4 in 2024, 6 in 2025 and 3 in 2026, nine MCQs, five 2-mark answers and four 5-mark answers. Thirteen have a single constraint, so the region is a triangle on the axes and only three corners need checking. The four 5-mark answers have two or three constraints, and the 2026 one has no feasible region at all.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmlp-terms",
      name: "Objective, constraints and the feasible region",
      intuition:
        "The objective function is what you want to make biggest or smallest; the constraints are the rules. The feasible region is the set of points that obey every rule at once, and it can be empty.",
      definition:
        "- **Objective function**: the linear expression \\(Z = ax + by\\) to be maximised or minimised.\n" +
        "- **Constraints**: the linear inequalities, including \\(x \\geq 0\\), \\(y \\geq 0\\).\n" +
        "- **Feasible region**: the points satisfying all constraints together. Test a point such as (0, 0) to find the side of each line.\n" +
        "- If no point satisfies every constraint, there is no feasible region and no optimal value.\n" +
        "- A region that goes on without end is **unbounded**.",
      formula: {
        label: "Linear programming problem",
        latex: "\\text{Max or min } Z = ax + by \\text{ subject to linear constraints},\\ x, y \\geq 0",
      },
      authoredExample: {
        prompt: "Is there a feasible region for \\(x + y \\geq 6\\), \\(x + y \\leq 4\\), \\(x \\geq 0\\), \\(y \\geq 0\\)?",
        steps: [
          "The first constraint needs \\(x + y\\) at least 6, the second at most 4.",
          "No point can do both.",
        ],
        answer: "No feasible region",
      },
      selfCheckExample: {
        prompt: "A problem reads: maximise \\(Z = 4x + 9y\\) subject to \\(x + 3y \\leq 12\\), \\(x, y \\geq 0\\). Which is the objective function?",
        steps: ["The expression being maximised."],
        answer: "\\(Z = 4x + 9y\\)",
      },
      practiceSet: [
        { prompt: "Is (2, 3) in the region \\(x + y \\leq 6\\), \\(x, y \\geq 0\\)?", answer: "Yes, \\(2 + 3 = 5 \\leq 6\\)" },
        { prompt: "Is the region \\(x + y \\geq 5\\), \\(x, y \\geq 0\\) bounded?", answer: "No, it is unbounded" },
      ],
      pyqExampleId: "a0967983-3d79-44e2-85de-8bc56cc485e1",
      traps: [
        {
          title: "Calling a constraint the objective",
          body: "\\(x \\geq 10\\) and \\(y \\geq 0\\) are constraints. Only the expression to be maximised or minimised, such as \\(z = 7x + 3y\\), is the objective function, so All of these is wrong.",
        },
        {
          title: "Shading the wrong side",
          body: "\\(x - y \\leq -1\\) is \\(y \\geq x + 1\\), above the line. Test (0, 0): \\(0 \\leq -1\\) is false, so the origin is on the wrong side.",
        },
        {
          title: "Giving a value when nothing is feasible",
          body: "With \\(y \\geq x + 1\\) and \\(y \\leq x\\) the lines are parallel and the regions do not meet. The answer is that Z has no maximum, not a number.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmlp-corner",
      name: "One constraint: the triangle on the axes",
      intuition:
        "With one constraint ax + by ≤ c and both variables non-negative, the region is a triangle with corners at the origin and the two intercepts. Work out Z at all three and pick.",
      definition:
        "- Corners of \\(ax + by \\leq c\\), \\(x, y \\geq 0\\): \\((0, 0)\\), \\(\\left(\\dfrac{c}{a}, 0\\right)\\), \\(\\left(0, \\dfrac{c}{b}\\right)\\).\n" +
        "- **Corner point method**: evaluate Z at every corner; the largest is the maximum, the smallest the minimum.\n" +
        "- With positive coefficients the minimum on such a triangle is 0, at the origin.\n" +
        "- If the value you find is not among the options, the answer is none of these.",
      formula: {
        label: "Corners of the triangle",
        latex: "(0, 0),\\quad \\left(\\frac{c}{a}, 0\\right),\\quad \\left(0, \\frac{c}{b}\\right)",
      },
      authoredExample: {
        prompt: "Maximise \\(Z = 4x + 5y\\) subject to \\(2x + y \\leq 10\\), \\(x, y \\geq 0\\).",
        steps: [
          "Corners: (0, 0), (5, 0), (0, 10).",
          "Z there: 0, 20, 50.",
        ],
        answer: "Maximum 50 at (0, 10)",
      },
      selfCheckExample: {
        prompt: "Minimise \\(Z = 2x + 9y\\) subject to \\(x + y \\leq 6\\), \\(x, y \\geq 0\\).",
        steps: ["Positive coefficients: the origin gives the least."],
        answer: "0 at (0, 0)",
      },
      practiceSet: [
        { prompt: "Maximise \\(Z = 5x - 2y\\) subject to \\(x + y \\leq 9\\), \\(x, y \\geq 0\\).", answer: "45 at (9, 0)" },
        { prompt: "Maximise \\(Z = x + 4y\\) subject to \\(x + 2y \\leq 12\\), \\(x, y \\geq 0\\).", answer: "24 at (0, 6)" },
      ],
      pyqExampleId: "d5a75ca5-d8d5-47f2-8661-c087e6e3930d",
      traps: [
        {
          title: "Ignoring a minus sign",
          body: "For \\(Z = x - 3y\\) the corner (0, 13) gives \\(-39\\), the smallest. The maximum is 13 at (13, 0); 39 is printed for anyone who drops the sign.",
        },
        {
          title: "Swapping the intercepts",
          body: "\\(3x + y = 15\\) meets the x-axis at 5 and the y-axis at 15: divide c by the coefficient of that variable. Swapping them moves the corners.",
        },
        {
          title: "Minimum at the far corner",
          body: "With \\(Z = 7x + 8y\\) and \\(3x + 4y \\leq 24\\), the corners give 0, 56 and 48. The minimum is 0 at the origin; 48 is the smaller of the other two.",
        },
        {
          title: "Forcing a listed option",
          body: "For \\(Z = 4x + y\\) on \\(x + y \\leq 50\\) the maximum is 200 at (50, 0). Since 200 is not printed, the answer is none of these.",
        },
        {
          title: "Checking only one corner",
          body: "The corner with the bigger intercept does not always win. For \\(Z = 3x + 2y\\) with \\(3x + y \\leq 15\\), (5, 0) gives 15 but (0, 15) gives 30.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmlp-multi",
      name: "Several constraints: finding the corners",
      intuition:
        "Each corner is where two boundary lines cross. Solve those two equations together, then make sure the point also obeys every other constraint before you use it.",
      definition:
        "- Draw each line from its intercepts and shade the allowed side of each.\n" +
        "- A corner is the meeting point of two boundary lines (an axis counts as a line).\n" +
        "- Keep a crossing point only if it satisfies **all** constraints.\n" +
        "- A \\(\\geq\\) constraint usually cuts the origin out of the region.\n" +
        "- If two corners give the same best value, every point on the segment joining them is optimal.",
      formula: {
        label: "Corner point method",
        latex: "Z_{\\max},\\ Z_{\\min} \\in \\{Z(P) : P \\text{ a corner of the feasible region}\\}",
      },
      authoredExample: {
        prompt: "Maximise \\(Z = 2x + 3y\\) subject to \\(x + y \\leq 5\\), \\(x + 2y \\leq 8\\), \\(x, y \\geq 0\\).",
        steps: [
          "The lines meet where \\(y = 3\\), \\(x = 2\\).",
          "Corners: (0, 0), (5, 0), (2, 3), (0, 4).",
          "Z there: 0, 10, 13, 12.",
        ],
        answer: "Maximum 13 at (2, 3)",
      },
      selfCheckExample: {
        prompt: "Where do \\(x + y = 7\\) and \\(x - y = 1\\) meet?",
        steps: ["Add: \\(2x = 8\\)."],
        answer: "(4, 3)",
      },
      practiceSet: [
        { prompt: "Minimise \\(Z = 3x + y\\) subject to \\(x + y \\geq 4\\), \\(x \\leq 3\\), \\(y \\leq 3\\).", answer: "6 at (1, 3)" },
        { prompt: "Maximise \\(Z = x + y\\) subject to \\(2x + y \\leq 8\\), \\(x + 3y \\leq 9\\), \\(x, y \\geq 0\\).", answer: "5 at (3, 2)" },
      ],
      pyqExampleId: "625dca42-34be-4a2c-9152-85eeb8e90255",
      traps: [
        {
          title: "Keeping the origin with a ≥ constraint",
          body: "With \\(x + y \\geq 1\\) the origin is not feasible, so the minimum of \\(2x + y\\) is 1 at (0, 1), not 0.",
        },
        {
          title: "Using a crossing outside the region",
          body: "Two lines always meet somewhere, but the point counts only if it obeys the remaining constraints. Test it before working out Z.",
        },
        {
          title: "Reporting one point for a tie",
          body: "\\(Z = 5x + 10y\\) is 600 at both (120, 0) and (60, 30), so the maximum is 600 at every point of the segment joining them.",
        },
        {
          title: "Reading x − 2y ≥ 0 the wrong way",
          body: "\\(x - 2y \\geq 0\\) is \\(y \\leq \\dfrac{x}{2}\\): the region below the line through the origin, not above it.",
        },
      ],
    },
  ],
};
