import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_LP_GRAPHICAL_NOTE: SubtopicNote = {
  subtopicName: "Graphical Solution and the Feasible Region",
  title: "Graphical Solution and the Feasible Region",
  oneLineDefinition:
    "Draw every constraint, shade the part of the plane they all allow, list the corners of that region and work out Z at each corner to find the best value.",
  whyItMatters:
    "8 questions, the whole chapter: every MP paper from 2023 to 2026 set Q18 here, a 3-mark graphical problem, and its OR. Six are NCERT's own problems (Examples 1 and 3, Exercise 12.1 Questions 1, 4 and 5), and Example 1 was set in both 2024 and 2026. The other two are Exercise 12.1 Questions 1 and 2 with new numbers. Two have one constraint, four have two constraints that cross, one (2023) has an unbounded region and one (2023 OR) has a tie between two corners.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmlp-triangle",
      name: "The words of the problem and the triangle on the axes",
      intuition:
        "A linear programming problem asks for the biggest or smallest value of a linear expression Z while x and y obey a list of rules. With only one rule \\(ax + by \\leq c\\) and both variables at least 0, the allowed points fill a triangle. Its three corners are the only places you need to try.",
      definition:
        "- **Objective function**: the linear function \\(Z = ax + by\\) to be maximised or minimised. x and y are the **decision variables**.\n" +
        "- **Constraints**: the linear inequalities on x and y. \\(x \\geq 0\\), \\(y \\geq 0\\) are the **non-negative restrictions**.\n" +
        "- **Feasible region**: the common region of all the constraints, including \\(x, y \\geq 0\\). Each of its points is a **feasible solution**.\n" +
        "- **Corner point**: a point of the region where two boundary lines meet.\n" +
        "- **Corner point method**: find the corners, work out Z at each, and on a bounded region the largest is the maximum and the smallest is the minimum.\n" +
        "- For \\(ax + by \\leq c\\), \\(x, y \\geq 0\\) the corners are the origin and the two intercepts of the line.",
      formula: {
        label: "Corners of the triangle ax + by ≤ c, x ≥ 0, y ≥ 0",
        latex: "O(0, 0),\\quad A\\left(\\frac{c}{a}, 0\\right),\\quad B\\left(0, \\frac{c}{b}\\right)",
        symbols: [
          { symbol: "\\(\\frac{c}{a}\\)", meaning: "where the line cuts the x-axis" },
          { symbol: "\\(\\frac{c}{b}\\)", meaning: "where the line cuts the y-axis" },
        ],
      },
      authoredExample: {
        prompt: "Minimise \\(Z = x - 3y\\) subject to \\(7x + 4y \\leq 28\\), \\(x \\geq 0\\), \\(y \\geq 0\\).",
        steps: [
          "Draw \\(7x + 4y = 28\\) through \\((4, 0)\\) and \\((0, 7)\\).",
          "At \\((0, 0)\\): \\(0 \\leq 28\\) is true, so shade the side of the line that holds the origin, in the first quadrant.",
          "The feasible region is the triangle with corners \\((0, 0)\\), \\((4, 0)\\) and \\((0, 7)\\). It is bounded.",
          "\\(Z(0, 0) = 0\\), \\(Z(4, 0) = 4\\), \\(Z(0, 7) = 0 - 21 = -21\\).",
          "The smallest of these is \\(-21\\).",
        ],
        answer: "Minimum \\(Z = -21\\) at \\((0, 7)\\)",
      },
      selfCheckExample: {
        prompt: "Write the corner points of the region \\(4x + 3y \\leq 36\\), \\(x \\geq 0\\), \\(y \\geq 0\\).",
        steps: [
          "x-intercept: \\(36 \\div 4 = 9\\). y-intercept: \\(36 \\div 3 = 12\\).",
        ],
        answer: "\\((0, 0)\\), \\((9, 0)\\) and \\((0, 12)\\)",
      },
      practiceSet: [
        {
          prompt: "Maximise \\(Z = 7x + 2y\\) subject to \\(x + 3y \\leq 15\\), \\(x \\geq 0\\), \\(y \\geq 0\\).",
          answer: "Corners \\((0, 0)\\), \\((15, 0)\\), \\((0, 5)\\) give 0, 105, 10: maximum 105 at \\((15, 0)\\)",
        },
        {
          prompt: "Maximise \\(Z = 2x - y\\) subject to \\(3x + y \\leq 21\\), \\(x \\geq 0\\), \\(y \\geq 0\\).",
          answer: "Corners give 0, 14 and \\(-21\\): maximum 14 at \\((7, 0)\\)",
        },
      ],
      pyqExampleId: "45d90629-279a-44ac-9975-2ff8f44068d9",
      traps: [
        {
          title: "Swapping the intercepts",
          body: "\\(2x + 7y = 28\\) cuts the x-axis at \\((14, 0)\\) and the y-axis at \\((0, 4)\\). Divide c by the coefficient of the variable on THAT axis; swapping them draws the wrong triangle.",
        },
        {
          title: "Calling 0 the minimum when Z has a minus sign",
          body: "For \\(Z = 5x - 4y\\) on \\(2x + y \\leq 10\\), the corner \\((0, 10)\\) gives \\(-40\\), which is less than 0. The origin is the minimum only when both coefficients of Z are positive.",
        },
        {
          title: "A table with no graph",
          body: "The question says graphically. Draw both axes, draw each line from its two intercepts, shade the feasible region and name its corners. A list of Z values with no drawn region is not a graphical solution.",
        },
        {
          title: "An answer line with half the answer",
          body: "End with both the value and the point, such as maximum \\(Z = 105\\) at \\((15, 0)\\). A value with no point, or a point with no value, leaves the answer incomplete.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmlp-crossing",
      name: "Two constraints: the corner where the lines cross",
      intuition:
        "With two \\(\\leq\\) constraints the region has four corners: the origin, one point on each axis, and the point where the two lines cross. On each axis keep the intercept that is nearer the origin, because the farther one breaks the other constraint.",
      definition:
        "- Draw each line from its intercepts and shade its allowed side.\n" +
        "- On the x-axis the corner is the smaller x-intercept; on the y-axis, the smaller y-intercept (for two \\(\\leq\\) constraints with positive coefficients).\n" +
        "- Solve the two line equations together for the fourth corner, then put the point back into both lines.\n" +
        "- Keep any point only if it obeys **every** constraint.\n" +
        "- Write Z at each corner in a table and read off the largest or smallest.",
      formula: {
        label: "Meeting point of two lines",
        latex:
          "a_1x + b_1y = c_1,\\ a_2x + b_2y = c_2 \\Rightarrow x = \\frac{c_1b_2 - c_2b_1}{a_1b_2 - a_2b_1},\\quad y = \\frac{a_1c_2 - a_2c_1}{a_1b_2 - a_2b_1}",
      },
      authoredExample: {
        prompt: "Minimise \\(Z = 2x - 5y\\) subject to \\(2x + y \\leq 10\\), \\(x + 3y \\leq 15\\), \\(x \\geq 0\\), \\(y \\geq 0\\).",
        steps: [
          "Draw \\(2x + y = 10\\) through \\((5, 0)\\) and \\((0, 10)\\), and \\(x + 3y = 15\\) through \\((15, 0)\\) and \\((0, 5)\\). Shade towards the origin for both.",
          "On the axes the corners are \\((5, 0)\\) and \\((0, 5)\\), the nearer intercepts.",
          "From \\(x + 3y = 15\\), \\(x = 15 - 3y\\). Then \\(2(15 - 3y) + y = 10\\), so \\(5y = 20\\), \\(y = 4\\), \\(x = 3\\).",
          "The bounded region has corners \\((0, 0)\\), \\((5, 0)\\), \\((3, 4)\\) and \\((0, 5)\\).",
          "\\(Z\\): \\(0\\), \\(10\\), \\(6 - 20 = -14\\), \\(-25\\).",
        ],
        answer: "Minimum \\(Z = -25\\) at \\((0, 5)\\)",
      },
      selfCheckExample: {
        prompt: "Where do the lines \\(2x + y = 11\\) and \\(x + 3y = 13\\) meet?",
        steps: [
          "\\(x = 13 - 3y\\), so \\(26 - 6y + y = 11\\), \\(5y = 15\\), \\(y = 3\\), \\(x = 4\\).",
          "Check: \\(8 + 3 = 11\\) and \\(4 + 9 = 13\\).",
        ],
        answer: "\\((4, 3)\\)",
      },
      practiceSet: [
        {
          prompt: "A bounded feasible region has corners \\((0, 0)\\), \\((6, 0)\\), \\((4, 4)\\) and \\((0, 7)\\). Find the maximum of \\(Z = 3x + 2y\\).",
          answer: "Z is 0, 18, 20, 14: maximum 20 at \\((4, 4)\\)",
        },
        {
          prompt: "List the corner points of the region \\(x + y \\leq 7\\), \\(x + 4y \\leq 16\\), \\(x \\geq 0\\), \\(y \\geq 0\\).",
          answer: "\\((0, 0)\\), \\((7, 0)\\), \\((4, 3)\\) and \\((0, 4)\\)",
        },
      ],
      pyqExampleId: "58f2651f-a850-4a36-801d-6e4766f2b6c5",
      traps: [
        {
          title: "Using the farther intercept as a corner",
          body: "With \\(x + y \\leq 8\\) and \\(2x + y \\leq 10\\), the point \\((8, 0)\\) on the first line breaks the second, since 16 is more than 10. The corner on the x-axis is \\((5, 0)\\).",
        },
        {
          title: "Assuming the crossing point wins",
          body: "On the same region, for \\(Z = 5x + y\\) the crossing \\((2, 6)\\) gives 16 but \\((5, 0)\\) gives 25. Work out Z at every corner; the answer is often on an axis.",
        },
        {
          title: "Losing the minus sign in Z",
          body: "If the corners are \\((0, 0)\\), \\((6, 0)\\), \\((3, 3)\\) and \\((0, 5)\\), then \\(Z = -3x + 2y\\) is 0, \\(-18\\), \\(-3\\) and 10. The minimum is \\(-18\\) at \\((6, 0)\\), not 0.",
        },
        {
          title: "A crossing point that is not checked",
          body: "For \\(3x + 2y = 16\\) and \\(x + 2y = 8\\), subtracting gives \\(2x = 8\\), so \\((4, 2)\\). Put it back into both lines before using it: one slip in solving moves every Z value after it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmlp-unbounded",
      name: "Greater-than constraints and an unbounded region",
      intuition:
        "A \\(\\geq\\) constraint keeps the side of the line away from the origin, so the region runs on without end. Then the smallest corner value is only a candidate: you must check that no point of the region gives an even smaller Z.",
      definition:
        "- A region is **bounded** if a circle can enclose it; otherwise it is **unbounded**.\n" +
        "- On a bounded region Z always has a maximum and a minimum, each at a corner.\n" +
        "- On an unbounded region a maximum or minimum may not exist, but if it exists it is at a corner.\n" +
        "- Let m be the smallest corner value. m is the minimum if the open half plane \\(ax + by < m\\) has no point in common with the region; otherwise Z has no minimum.\n" +
        "- Let M be the largest corner value. M is the maximum if \\(ax + by > M\\) has no point in common with the region; otherwise Z has no maximum.\n" +
        "- If no point obeys every constraint, there is no feasible region and no feasible solution.",
      formula: {
        label: "Check on an unbounded region",
        latex:
          "m \\text{ is the minimum of } Z \\text{ if } ax + by < m \\text{ shares no point with the region; } M \\text{ is the maximum if } ax + by > M \\text{ shares none}",
      },
      authoredExample: {
        prompt: "Maximise \\(Z = x + 4y\\) subject to \\(x + y \\geq 6\\), \\(2x + y \\geq 8\\), \\(x \\geq 0\\), \\(y \\geq 0\\).",
        steps: [
          "Both lines are \\(\\geq\\): at \\((0, 0)\\), \\(0 \\geq 6\\) is false, so shade away from the origin for each.",
          "On the x-axis \\((4, 0)\\) breaks \\(x + y \\geq 6\\), so the corner is \\((6, 0)\\). On the y-axis \\((0, 6)\\) breaks \\(2x + y \\geq 8\\), so the corner is \\((0, 8)\\).",
          "Subtracting the lines: \\(x = 2\\), then \\(y = 4\\). Corner \\((2, 4)\\).",
          "\\(Z(6, 0) = 6\\), \\(Z(2, 4) = 18\\), \\(Z(0, 8) = 32\\). The region is unbounded, so M = 32 must be checked.",
          "\\((0, 10)\\) is in the region and \\(Z(0, 10) = 40 > 32\\), so the half plane \\(x + 4y > 32\\) meets the region.",
        ],
        answer: "Z has no maximum value",
      },
      selfCheckExample: {
        prompt: "Is the region \\(x + 2y \\geq 6\\), \\(x \\geq 0\\), \\(y \\geq 0\\) bounded?",
        steps: ["Points such as \\((100, 0)\\) and \\((1000, 0)\\) are in it, so no circle can enclose it."],
        answer: "No, it is unbounded",
      },
      practiceSet: [
        {
          prompt: "Does \\(Z = x - y\\) have a minimum on the region \\(x + y \\geq 3\\), \\(x \\geq 0\\), \\(y \\geq 0\\)?",
          answer: "Corners give 3 and \\(-3\\), but \\((0, 10)\\) is in the region with \\(Z = -10\\), so there is no minimum",
        },
        {
          prompt: "On an unbounded region the smallest corner value of \\(Z = 4x + y\\) is 12. What must be checked before calling 12 the minimum?",
          answer: "That the open half plane \\(4x + y < 12\\) has no point in common with the region",
        },
      ],
      pyqExampleId: "8d689620-6acb-4934-9d36-9c14a0a29514",
      traps: [
        {
          title: "Stopping at the smallest corner value",
          body: "On an unbounded region the corner table alone does not prove a minimum. Write the half-plane check as a line of the answer: the region and \\(ax + by < m\\) have no common point, so m is the minimum.",
        },
        {
          title: "Keeping the origin as a corner",
          body: "With \\(x + 2y \\geq 4\\), the origin breaks the constraint because 0 is less than 4. So \\((0, 0)\\) is not in the region and Z cannot be 0 there.",
        },
        {
          title: "Checking the wrong half plane",
          body: "For a minimum test \\(ax + by < m\\); for a maximum test \\(ax + by > M\\). Testing the wrong one proves nothing.",
        },
        {
          title: "Claiming a maximum on an unbounded region",
          body: "When the region runs on without end and Z grows along it, there is no maximum. Answer that Z has no maximum value rather than giving the largest corner value.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmlp-tie",
      name: "Two corners with the same best value",
      intuition:
        "Sometimes two corners give exactly the same best value of Z. That happens when the line of Z runs along an edge of the region, so every point of that edge is just as good.",
      definition:
        "- If two corner points give the same maximum (or minimum), every point on the line segment joining them gives that value too.\n" +
        "- The answer names the value and the whole segment, not one point.\n" +
        "- Two neighbouring corners tie only when Z is a multiple of the expression on their edge, such as \\(Z = 4x + 8y\\) on the edge \\(x + 2y = 6\\). Spot this before you draw.\n" +
        "- A line through the origin, such as \\(y = 2x\\), cannot be tested at \\((0, 0)\\): test another point.",
      formula: {
        label: "Tie between two corners",
        latex:
          "Z(P) = Z(Q) = M \\Rightarrow Z = M \\text{ at every point of the segment } PQ",
      },
      authoredExample: {
        prompt: "Minimise \\(Z = 2x + 4y\\) subject to \\(x + 2y \\geq 8\\), \\(3x + y \\geq 14\\), \\(x \\geq 0\\), \\(y \\geq 0\\).",
        steps: [
          "Shade away from the origin for both lines. The x-axis corner is \\((8, 0)\\) and the y-axis corner is \\((0, 14)\\).",
          "From \\(x = 8 - 2y\\): \\(24 - 6y + y = 14\\), \\(y = 2\\), \\(x = 4\\). Corner \\((4, 2)\\).",
          "\\(Z(8, 0) = 16\\), \\(Z(4, 2) = 16\\), \\(Z(0, 14) = 56\\). So m = 16.",
          "The region is unbounded. \\(2x + 4y < 16\\) means \\(x + 2y < 8\\), which breaks the first constraint, so no point of the region is in it.",
          "Two corners give 16, so the whole segment between them does.",
        ],
        answer: "Minimum \\(Z = 16\\) at every point of the segment joining \\((8, 0)\\) and \\((4, 2)\\)",
      },
      selfCheckExample: {
        prompt: "On a bounded region, \\(Z = x + y\\) is 10 at the corners \\((10, 0)\\) and \\((4, 6)\\) and less at every other corner. Where is Z largest?",
        steps: ["Two corners share the largest value."],
        answer: "At every point of the segment joining \\((10, 0)\\) and \\((4, 6)\\), with \\(Z = 10\\)",
      },
      practiceSet: [
        {
          prompt: "Maximise \\(Z = x + 2y\\) subject to \\(x + 2y \\leq 10\\), \\(x \\leq 6\\), \\(x \\geq 0\\), \\(y \\geq 0\\).",
          answer: "Corners \\((0, 0)\\), \\((6, 0)\\), \\((6, 2)\\), \\((0, 5)\\) give 0, 6, 10, 10: maximum 10 at every point of the segment joining \\((6, 2)\\) and \\((0, 5)\\)",
        },
        {
          prompt: "Does \\(Z = 6x + 9y\\) take one value all along the line \\(2x + 3y = 12\\)?",
          answer: "Yes, \\(6x + 9y = 3(2x + 3y) = 36\\) at every point of it",
        },
      ],
      pyqExampleId: "b6aec52c-9417-4565-a3e3-3a4e1a011a2b",
      traps: [
        {
          title: "Naming one point for a tie",
          body: "When two corners give the same best value, writing only one of them leaves the answer short. Name both and say every point of the segment joining them is optimal.",
        },
        {
          title: "Testing the origin on a line through it",
          body: "\\(x \\geq 3y\\) passes through \\((0, 0)\\), so the origin cannot show the side. Test \\((3, 0)\\): \\(3 \\geq 0\\) is true, so the region lies below the line \\(y = \\dfrac{x}{3}\\).",
        },
      ],
    },
  ],
};
