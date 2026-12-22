import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_LP_GRAPHICAL_NOTE: SubtopicNote = {
  subtopicName: "Graphical Solution and the Feasible Region",
  title: "Graphical Solution and the Feasible Region",
  oneLineDefinition:
    "Plot each constraint as a line, keep the part of the first quadrant that obeys all of them, then test Z at every corner of that part to find its largest and smallest values.",
  whyItMatters:
    "5 questions, the whole chapter. The 2024 paper asked in Part A which pair of inequalities are the non-negative constraints. Each of the four papers then set one graphical problem as the OR choice of the first Part E question: NCERT Example 1 in 2024, Exercise 12.1 Question 7 (a minimum and a maximum, with two corners tied) in 2025, the furniture dealer problem that opens the chapter in 2026 Exam 1, and Example 1 with its first constraint turned into a greater-than one in 2026 Exam 2.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamlp-words",
      name: "The vocabulary of the problem and the corner point method",
      intuition:
        "Every linear programming problem has the same three parts: a linear expression Z that you want as large or as small as possible, a list of linear rules on x and y, and the rule that x and y cannot be negative. The allowed points form a region, and the best value of Z always turns up at one of its corners.",
      definition:
        "- **Objective function**: the linear function \\(Z = ax + by\\) that has to be maximised or minimised. Its variables x and y are the **decision variables**.\n" +
        "- **Constraints**: the linear inequalities (or equations) the variables must obey.\n" +
        "- **Non-negative constraints** (also called non-negative restrictions): \\(x \\geq 0\\) and \\(y \\geq 0\\). Together they keep the region in the first quadrant, axes included.\n" +
        "- **Feasible region**: the common region of all the constraints, the non-negative ones included. Every point in it or on its boundary is a **feasible solution**; a point outside is an infeasible solution.\n" +
        "- **Optimal solution**: a feasible point that gives the maximum or minimum value of Z.\n" +
        "- **Corner point**: a point of the region where two of its boundary lines meet.\n" +
        "- **Corner point method**: find the region and its corners, work out Z at each corner, and on a bounded region the largest value M is the maximum and the smallest value m is the minimum.",
      formula: {
        label: "Corner point method on a bounded region",
        latex:
          "\\max Z = M = \\text{largest } Z \\text{ at a corner},\\qquad \\min Z = m = \\text{smallest } Z \\text{ at a corner}",
      },
      authoredExample: {
        prompt:
          "In the problem maximise \\(Z = 6x + 5y\\) subject to \\(x + y \\leq 9\\), \\(x \\geq 0\\), \\(y \\geq 0\\), name the objective function and the constraints, then solve it graphically.",
        steps: [
          "Objective function: \\(Z = 6x + 5y\\), with decision variables x and y.",
          "Constraints: \\(x + y \\leq 9\\), and the non-negative constraints \\(x \\geq 0\\), \\(y \\geq 0\\).",
          "Draw \\(x + y = 9\\) through \\((9, 0)\\) and \\((0, 9)\\). The origin gives \\(0 \\leq 9\\), which is true, so shade the side holding the origin, inside the first quadrant.",
          "The feasible region is the triangle with corners \\((0, 0)\\), \\((9, 0)\\) and \\((0, 9)\\), and it is bounded.",
          "\\(Z(0, 0) = 0\\), \\(Z(9, 0) = 54\\), \\(Z(0, 9) = 45\\).",
        ],
        answer: "Maximum \\(Z = 54\\) at \\((9, 0)\\)",
      },
      selfCheckExample: {
        prompt:
          "Which of the points \\((4, 5)\\), \\((6, 3)\\) and \\((-1, 2)\\) is a feasible solution of \\(x + 2y \\leq 12\\), \\(x \\geq 0\\), \\(y \\geq 0\\)?",
        steps: [
          "\\((4, 5)\\): \\(4 + 10 = 14\\), more than 12, so it breaks the first constraint.",
          "\\((6, 3)\\): \\(6 + 6 = 12\\), and both coordinates are at least 0.",
          "\\((-1, 2)\\): x is negative, so it breaks \\(x \\geq 0\\).",
        ],
        answer: "Only \\((6, 3)\\), a point on the boundary line",
      },
      practiceSet: [
        {
          prompt: "Minimise \\(Z = 2x + 3y\\) subject to \\(3x + 4y \\leq 24\\), \\(x \\geq 0\\), \\(y \\geq 0\\).",
          answer: "Corners \\((0, 0)\\), \\((8, 0)\\), \\((0, 6)\\) give 0, 16, 18: minimum 0 at \\((0, 0)\\)",
        },
        {
          prompt:
            "A bounded feasible region has corners \\((0, 0)\\), \\((5, 0)\\) and \\((0, 8)\\). Find the maximum of \\(Z = 4x + 3y\\).",
          answer: "Z is 0, 20 and 24: maximum 24 at \\((0, 8)\\)",
        },
      ],
      pyqExampleId: "f90d0566-8ace-486a-9822-40cedef88790",
      traps: [
        {
          title: "Reading non-negative as less than zero",
          body: "Non-negative means zero or more, so the restrictions are \\(x \\geq 0\\) and \\(y \\geq 0\\). An option with a \\(\\leq\\) sign on either variable lets that variable go negative and is wrong.",
        },
        {
          title: "Leaving the boundary out",
          body: "A point on a boundary line, such as \\((6, 3)\\) on \\(x + 2y = 12\\), obeys the constraint with equality. It is a feasible solution, and the corners themselves all lie on boundaries.",
        },
        {
          title: "Calling any boundary point a corner",
          body: "A corner point is where two boundary lines meet. A point in the middle of an edge is feasible but is not a corner, so it does not go in the table of Z values.",
        },
        {
          title: "Values with no graph",
          body: "The question says solve graphically, so the graph earns marks. Draw and label the axes, draw every line from its intercepts, shade the feasible region and letter its corners before the table of Z.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamlp-crossing",
      name: "Two less-than constraints and the corner where they cross",
      intuition:
        "Two less-than lines with positive coefficients cut out a four-cornered region: the origin, a corner on each axis and the point where the lines cross. On each axis the nearer intercept is the corner, because the farther one already breaks the other rule.",
      definition:
        "- If a constraint has a common factor, divide the whole inequality by it first: \\(6x + 9y \\leq 54\\) becomes \\(2x + 3y \\leq 18\\). The line and its side do not change.\n" +
        "- Draw each line through its two intercepts and shade the side that holds the origin (the origin obeys a \\(\\leq\\) constraint whose right side is positive).\n" +
        "- Each axis corner is the intercept nearer the origin on that axis.\n" +
        "- The fourth corner comes from eliminating one variable between the two equations; substitute it back into both as a check.\n" +
        "- Make a table of Z at all four corners. The region is bounded, so the largest entry is the maximum.",
      formula: {
        label: "Crossing point of two lines, by elimination",
        latex:
          "a_1x + b_1y = c_1,\\ \\ a_2x + b_2y = c_2 \\ \\Rightarrow\\ x = \\frac{c_1b_2 - c_2b_1}{a_1b_2 - a_2b_1},\\ \\ y = \\frac{a_1c_2 - a_2c_1}{a_1b_2 - a_2b_1}",
      },
      authoredExample: {
        prompt:
          "Maximise \\(Z = 2x + 5y\\) subject to \\(x + y \\leq 12\\), \\(x + 3y \\leq 18\\), \\(x \\geq 0\\), \\(y \\geq 0\\).",
        steps: [
          "\\(x + y = 12\\) passes through \\((12, 0)\\) and \\((0, 12)\\); \\(x + 3y = 18\\) passes through \\((18, 0)\\) and \\((0, 6)\\). Shade towards the origin for both.",
          "Axis corners: \\((12, 0)\\) on the x-axis and \\((0, 6)\\) on the y-axis, the nearer intercepts.",
          "Subtract the first equation from the second: \\(2y = 6\\), so \\(y = 3\\) and \\(x = 9\\). Check: \\(9 + 3 = 12\\), \\(9 + 9 = 18\\).",
          "The bounded region has corners \\((0, 0)\\), \\((12, 0)\\), \\((9, 3)\\), \\((0, 6)\\).",
          "Z at these corners: 0, 24, \\(18 + 15 = 33\\), 30.",
        ],
        answer: "Maximum \\(Z = 33\\) at \\((9, 3)\\)",
      },
      selfCheckExample: {
        prompt: "Find the point where the lines \\(3x + y = 21\\) and \\(x + 2y = 12\\) meet.",
        steps: [
          "From the second line \\(x = 12 - 2y\\), so \\(36 - 6y + y = 21\\), \\(5y = 15\\), \\(y = 3\\), \\(x = 6\\).",
          "Check: \\(18 + 3 = 21\\) and \\(6 + 6 = 12\\).",
        ],
        answer: "\\((6, 3)\\)",
      },
      practiceSet: [
        {
          prompt: "Write the corner points of the region \\(x + y \\leq 10\\), \\(4x + y \\leq 16\\), \\(x \\geq 0\\), \\(y \\geq 0\\).",
          answer: "\\((0, 0)\\), \\((4, 0)\\), \\((2, 8)\\) and \\((0, 10)\\)",
        },
        {
          prompt:
            "Maximise \\(Z = 5x + 2y\\) on the region \\(x + y \\leq 10\\), \\(4x + y \\leq 16\\), \\(x \\geq 0\\), \\(y \\geq 0\\).",
          answer: "Z at the four corners is 0, 20, 26 and 20: maximum 26 at \\((2, 8)\\)",
        },
      ],
      pyqExampleId: "ac07c116-95c2-40c4-89b4-eda9ad269d96",
      traps: [
        {
          title: "Taking the farther intercept",
          body: "With \\(x + 2y \\leq 14\\) and \\(3x + y \\leq 12\\), the point \\((14, 0)\\) breaks the second rule since \\(42 > 12\\). The x-axis corner is \\((4, 0)\\), the nearer intercept.",
        },
        {
          title: "Expecting the crossing point to win",
          body: "In that same region the lines cross at \\((2, 6)\\), where \\(Z = 4x + y\\) is 14, but \\((4, 0)\\) gives 16. Fill in Z at every corner before you decide.",
        },
        {
          title: "Dividing only one side",
          body: "To simplify \\(6x + 9y \\leq 54\\), divide every term by 3 to get \\(2x + 3y \\leq 18\\). Dividing the left side alone gives a different line and moves the crossing point.",
        },
        {
          title: "An answer line with half the answer",
          body: "Finish with the value and the point together, such as maximum \\(Z = 33\\) at \\((9, 3)\\). Either one alone leaves the last step of the answer incomplete.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamlp-greater",
      name: "Greater-than constraints: regions away from the origin",
      intuition:
        "A greater-than constraint with a positive right side throws the origin out, so the region sits on the far side of that line. It may still be closed in by a less-than line, or it may run on for ever, and an endless region needs one extra check before you name a best value.",
      definition:
        "- For \\(ax + by \\geq c\\) with \\(c > 0\\), the origin gives \\(0 \\geq c\\), which is false: shade the side away from the origin.\n" +
        "- On each axis, keep only the stretch that obeys every constraint; its ends are the axis corners. If no stretch survives, that axis has no corner.\n" +
        "- Two lines may cross outside the first quadrant. Such a point is not a corner.\n" +
        "- A region is **bounded** if a circle can enclose it, and **unbounded** if it runs on without end in some direction.\n" +
        "- On a bounded region Z has both a maximum and a minimum, each at a corner. On an unbounded region either may fail to exist, but if one exists it is at a corner.\n" +
        "- Unbounded region: the smallest corner value m is the minimum only if the open half plane \\(ax + by < m\\) shares no point with the region; the largest M is the maximum only if \\(ax + by > M\\) shares none. Otherwise there is no minimum (or maximum).\n" +
        "- If no point obeys all the constraints, there is no feasible region and no feasible solution.",
      formula: {
        label: "Extra check on an unbounded region",
        latex:
          "\\min Z = m \\text{ only if } \\{ax + by < m\\} \\cap R = \\varnothing,\\qquad \\max Z = M \\text{ only if } \\{ax + by > M\\} \\cap R = \\varnothing",
      },
      authoredExample: {
        prompt:
          "Maximise and minimise \\(Z = 3x + 2y\\) subject to \\(x + y \\geq 8\\), \\(2x + y \\leq 18\\), \\(x \\geq 0\\), \\(y \\geq 0\\).",
        steps: [
          "\\(x + y = 8\\) passes through \\((8, 0)\\) and \\((0, 8)\\); shade away from the origin. \\(2x + y = 18\\) passes through \\((9, 0)\\) and \\((0, 18)\\); shade towards the origin.",
          "On the x-axis x must lie from 8 to 9, giving corners \\((8, 0)\\) and \\((9, 0)\\). On the y-axis y must lie from 8 to 18, giving \\((0, 8)\\) and \\((0, 18)\\).",
          "Solving the two lines gives \\(x = 10\\), \\(y = -2\\), outside the first quadrant, so it is not a corner. The region is bounded.",
          "Z at \\((8, 0)\\), \\((9, 0)\\), \\((0, 18)\\), \\((0, 8)\\): 24, 27, 36, 16.",
        ],
        answer: "Maximum \\(Z = 36\\) at \\((0, 18)\\); minimum \\(Z = 16\\) at \\((0, 8)\\)",
      },
      selfCheckExample: {
        prompt: "Does the origin satisfy \\(2x + 3y \\geq 12\\)? Which side of the line do you shade?",
        steps: ["At \\((0, 0)\\) the left side is 0, and \\(0 \\geq 12\\) is false."],
        answer: "No: shade the side of \\(2x + 3y = 12\\) away from the origin",
      },
      practiceSet: [
        {
          prompt: "Minimise \\(Z = 3x + 2y\\) subject to \\(x + y \\geq 5\\), \\(x \\geq 0\\), \\(y \\geq 0\\).",
          answer:
            "Corners \\((5, 0)\\) and \\((0, 5)\\) give 15 and 10. The region is unbounded, but \\(3x + 2y < 10\\) shares no point with it, so the minimum is 10 at \\((0, 5)\\)",
        },
        {
          prompt: "Does \\(Z = x + y\\) have a maximum on the region \\(x + 2y \\geq 4\\), \\(x \\geq 0\\), \\(y \\geq 0\\)?",
          answer:
            "Corners give 4 and 2, but \\((10, 0)\\) is in the region with \\(Z = 10\\), so \\(x + y > 4\\) meets it and Z has no maximum",
        },
      ],
      pyqExampleId: "a48cf590-bad1-4287-94d1-066d66196790",
      traps: [
        {
          title: "Keeping the origin as a corner",
          body: "With \\(x + y \\geq 8\\) the origin is outside the region, since 0 is less than 8. Putting \\((0, 0)\\) in the table gives a false minimum of 0.",
        },
        {
          title: "Using a crossing point outside the first quadrant",
          body: "The lines \\(x + y = 8\\) and \\(2x + y = 18\\) meet at \\((10, -2)\\). A negative y breaks \\(y \\geq 0\\), so this point is not a corner and its Z value is ignored.",
        },
        {
          title: "Trusting the table on an unbounded region",
          body: "When the region runs on without end, the smallest corner value is only a candidate. Write the half plane check as a line of the answer before you call it the minimum.",
        },
        {
          title: "Testing the wrong half plane",
          body: "For a minimum test \\(ax + by < m\\); for a maximum test \\(ax + by > M\\). Checking the other one says nothing about the value you want.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamlp-tie",
      name: "A line through the origin and two corners that tie",
      intuition:
        "A constraint such as \\(y \\leq 2x\\) is a line through the origin, so the usual origin test cannot tell you its side. And when Z is a multiple of the expression along one edge, both ends of that edge give the same best value, so the whole edge is optimal.",
      definition:
        "- A line with no constant term, such as \\(x - 2y = 0\\), passes through \\((0, 0)\\). Test a point off the line instead, like \\((1, 0)\\) or \\((0, 1)\\).\n" +
        "- Two of its points are enough to draw it, for example \\((0, 0)\\) and \\((2, 1)\\) for \\(x - 2y = 0\\).\n" +
        "- If two corner points give the same maximum (or the same minimum), every point of the line segment joining them gives that value too. These are multiple optimal solutions.\n" +
        "- A tie between neighbouring corners happens when Z is a multiple of their edge's expression, for example \\(Z = 3x + 3y\\) on an edge of \\(x + y = 9\\).\n" +
        "- When the question says minimise and maximise, give both, each with its point or segment.",
      formula: {
        label: "Two corners with the same best value",
        latex: "Z(P) = Z(Q) = \\text{best value} \\ \\Rightarrow\\ \\text{every point of segment } PQ \\text{ is optimal}",
      },
      authoredExample: {
        prompt:
          "Maximise and minimise \\(Z = 3x + 3y\\) subject to \\(x + y \\leq 9\\), \\(y \\leq 2x\\), \\(x \\leq 7\\), \\(y \\geq 0\\).",
        steps: [
          "\\(y = 2x\\) passes through \\((0, 0)\\) and \\((3, 6)\\). Test \\((1, 0)\\): \\(0 \\leq 2\\) is true, so the region lies on the side of \\((1, 0)\\), below the line.",
          "\\(x = 7\\) meets \\(x + y = 9\\) at \\((7, 2)\\); \\(y = 2x\\) meets \\(x + y = 9\\) where \\(3x = 9\\), at \\((3, 6)\\).",
          "The bounded region has corners \\((0, 0)\\), \\((7, 0)\\), \\((7, 2)\\) and \\((3, 6)\\).",
          "Z at these corners: 0, 21, 27, 27.",
          "\\((7, 2)\\) and \\((3, 6)\\) both give 27, the largest value.",
        ],
        answer:
          "Maximum \\(Z = 27\\) at every point of the segment joining \\((7, 2)\\) and \\((3, 6)\\); minimum \\(Z = 0\\) at \\((0, 0)\\)",
      },
      selfCheckExample: {
        prompt: "Which side of the line \\(y = 3x\\) holds the region \\(3x - y \\leq 0\\)?",
        steps: [
          "The line passes through the origin, so test \\((0, 1)\\): \\(0 - 1 = -1\\), and \\(-1 \\leq 0\\) is true.",
        ],
        answer: "The side holding \\((0, 1)\\), above the line \\(y = 3x\\)",
      },
      practiceSet: [
        {
          prompt:
            "A bounded feasible region has corners \\((0, 0)\\), \\((7, 0)\\), \\((4, 3)\\) and \\((0, 5)\\). Find the maximum of \\(Z = 2x + 2y\\) and say where it occurs.",
          answer:
            "Z is 0, 14, 14 and 10: maximum 14 at every point of the segment joining \\((7, 0)\\) and \\((4, 3)\\)",
        },
        {
          prompt: "Which of \\(Z = 2x + 3y\\) and \\(Z = x + 2y\\) takes the same value at \\((2, 6)\\) and \\((5, 4)\\)?",
          answer: "\\(Z = 2x + 3y\\): it is 22 at both points (the other gives 14 and 13)",
        },
      ],
      pyqExampleId: "8e4e8ba5-8364-4e94-bd31-4a1107c52db5",
      traps: [
        {
          title: "Naming one point for a tie",
          body: "When two corners share the best value, an answer that names only one of them is short. Name both and state that every point of the segment joining them gives that value.",
        },
        {
          title: "Testing the origin on a line through it",
          body: "For \\(y \\leq 4x\\) the origin lies on the line, so \\(0 \\leq 0\\) tells you nothing. Test \\((1, 0)\\): \\(0 \\leq 4\\) is true, so the region is on the side below the line.",
        },
        {
          title: "Answering only half of minimise and maximise",
          body: "When both are asked, the last lines must give the minimum with its point and the maximum with its point or segment. Stopping after one loses the marks for the other.",
        },
      ],
    },
  ],
};
