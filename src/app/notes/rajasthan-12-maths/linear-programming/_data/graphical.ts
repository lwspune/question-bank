import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_LP_GRAPHICAL_NOTE: SubtopicNote = {
  subtopicName: "Graphical Solution and the Feasible Region",
  title: "Graphical Solution and the Feasible Region",
  oneLineDefinition:
    "Turn every constraint into a shaded half plane, find the corners of the region they all share, and compare Z at those corners to get the best value.",
  whyItMatters:
    "8 questions, the whole chapter, two from each Rajasthan Board paper of 2020, 2023, 2025 and 2026. Seven ask you to solve a problem graphically: 2023, 2025 and 2026 each set one as a long answer with its OR, and 2020 set one as a 3-mark answer. The eighth, from 2020, asked for the meaning of a feasible solution in one mark. Four are NCERT's own problems: Example 1 (2026), Example 2 (both 2023 and 2026) and Exercise 12.1 Question 3 (2023). Every region set so far is bounded, three of them lie off the origin, and the 2020 problem has a tie along an edge.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmlp-terms",
      name: "The vocabulary of an LPP and the corner point theorems",
      intuition:
        "Every word in a linear programming problem names one piece of the picture. The constraints cut the plane down to one region, every point left in it is allowed, and the theorems promise that the best point is always found at a corner. So the whole method is: draw, find corners, compare.",
      definition:
        "- **Objective function**: the linear function \\(Z = ax + by\\) that is to be maximised or minimised. x and y are the **decision variables**.\n" +
        "- **Constraints**: the linear inequalities (or equations) the variables must obey. \\(x \\geq 0\\), \\(y \\geq 0\\) are the **non-negative restrictions**.\n" +
        "- **Feasible region**: the region common to all the constraints, the non-negative ones included. Everything outside it is the infeasible region.\n" +
        "- **Feasible solution**: any point inside the feasible region or on its boundary. A point outside it is an **infeasible solution**.\n" +
        "- **Optimal solution**: a point of the feasible region that gives the maximum or minimum value of Z.\n" +
        "- **Bounded region**: one that a circle can enclose. Otherwise it is unbounded.\n" +
        "- **Theorem 1**: if Z has an optimal value, it occurs at a corner point of the feasible region.\n" +
        "- **Theorem 2**: if the region is bounded, Z has both a maximum and a minimum, each at a corner point.\n" +
        "- On an unbounded region a maximum or minimum may not exist; if one exists it is still at a corner, and the open half plane test decides it.",
      formula: {
        label: "Theorem 2, the corner point rule on a bounded region",
        latex:
          "R \\text{ bounded} \\Rightarrow \\max Z \\text{ and } \\min Z \\text{ both occur at corner points of } R",
      },
      authoredExample: {
        prompt:
          "The constraints of a problem are \\(x + 2y \\leq 12\\), \\(3x + y \\leq 15\\), \\(x \\geq 0\\), \\(y \\geq 0\\). Which of \\((2, 4)\\), \\((4, 5)\\) and \\((5, 0)\\) are feasible solutions?",
        steps: [
          "Put each point into every constraint, the non-negative ones too.",
          "\\((2, 4)\\): \\(2 + 8 = 10 \\leq 12\\) and \\(6 + 4 = 10 \\leq 15\\). Both hold.",
          "\\((4, 5)\\): \\(4 + 10 = 14\\), which is more than 12. The first constraint fails.",
          "\\((5, 0)\\): \\(5 \\leq 12\\) and \\(15 + 0 = 15 \\leq 15\\). Both hold; the point sits on the boundary line \\(3x + y = 15\\).",
        ],
        answer: "\\((2, 4)\\) and \\((5, 0)\\) are feasible; \\((4, 5)\\) is infeasible",
      },
      selfCheckExample: {
        prompt:
          "Is \\((3, 3)\\) a feasible solution of \\(2x + 3y \\leq 18\\), \\(x - y \\geq 1\\), \\(x \\geq 0\\), \\(y \\geq 0\\)?",
        steps: [
          "\\(6 + 9 = 15 \\leq 18\\) holds.",
          "\\(3 - 3 = 0\\), and 0 is less than 1, so the second constraint fails.",
        ],
        answer: "No, it is an infeasible solution",
      },
      practiceSet: [
        {
          prompt:
            "Maximise \\(Z = 40x + 25y\\) subject to \\(x + y \\leq 30\\), \\(2x + y \\leq 45\\), \\(x \\geq 0\\), \\(y \\geq 0\\). Name the objective function, the decision variables and the non-negative restrictions.",
          answer:
            "Objective function \\(Z = 40x + 25y\\); decision variables x and y; non-negative restrictions \\(x \\geq 0\\), \\(y \\geq 0\\)",
        },
        {
          prompt:
            "Give the corner points of the region \\(3x + 2y \\leq 12\\), \\(x \\geq 0\\), \\(y \\geq 0\\), and say whether it is bounded.",
          answer: "\\((0, 0)\\), \\((4, 0)\\) and \\((0, 6)\\); it is a triangle, so it is bounded",
        },
      ],
      pyqExampleId: "325ba88c-c44c-4172-ba21-b8dc11b0c00d",
      traps: [
        {
          title: "Leaving out the boundary",
          body: "A feasible solution is any point inside the region or on its edge. A point that makes a constraint exactly equal, such as \\((5, 0)\\) on \\(3x + y = 15\\), is still feasible.",
        },
        {
          title: "Forgetting x and y must be at least 0",
          body: "\\((-1, 2)\\) satisfies \\(x + 2y \\leq 12\\) but breaks \\(x \\geq 0\\), so it is not feasible. The definition of the feasible region must mention the non-negative restrictions.",
        },
        {
          title: "Mixing up feasible and optimal",
          body: "A feasible solution only obeys the constraints. An optimal solution is a feasible solution that also gives the best value of Z. Most feasible points are not optimal.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmlp-fourcorners",
      name: "Two less-than constraints: four corners and a maximum",
      intuition:
        "Two lines with the region on the origin side cut out a four-cornered patch: the origin, one point on each axis, and the point where the lines cross. Each axis corner is the intercept nearer the origin, because the farther one lies outside the other line.",
      definition:
        "- Draw each line from its two intercepts.\n" +
        "- **Side test**: put \\((0, 0)\\) into the inequality. True means the region is on the origin's side; false means the far side. Decide by the test, not by the look of the sign: \\(x - y + 3 \\geq 0\\) is true at the origin.\n" +
        "- On each axis, keep the intercept that obeys both constraints (the nearer one when both lines are \\(\\leq\\) with positive coefficients).\n" +
        "- Find the fourth corner by solving the two line equations together, and put the answer back into both.\n" +
        "- Make a table of Z at every corner. The region is bounded, so the largest entry is the maximum.\n" +
        "- Keep fractions as fractions until the last line.",
      formula: {
        label: "Corners of the region a₁x + b₁y ≤ c₁, a₂x + b₂y ≤ c₂, x ≥ 0, y ≥ 0",
        latex:
          "O(0, 0),\\quad \\left(\\min(p_1, p_2),\\ 0\\right),\\quad P,\\quad \\left(0,\\ \\min(q_1, q_2)\\right)",
        symbols: [
          { symbol: "\\(p_1, p_2\\)", meaning: "the x-intercepts of the two lines" },
          { symbol: "\\(q_1, q_2\\)", meaning: "the y-intercepts of the two lines" },
          { symbol: "\\(P\\)", meaning: "the point where the two lines cross, when it lies in the first quadrant" },
        ],
      },
      authoredExample: {
        prompt:
          "Maximise \\(Z = 2x + 5y\\) subject to \\(x + y \\leq 9\\), \\(x + 3y \\leq 15\\), \\(x \\geq 0\\), \\(y \\geq 0\\).",
        steps: [
          "Draw \\(x + y = 9\\) through \\((9, 0)\\) and \\((0, 9)\\), and \\(x + 3y = 15\\) through \\((15, 0)\\) and \\((0, 5)\\).",
          "At \\((0, 0)\\) both inequalities are true, so shade towards the origin in the first quadrant.",
          "Axis corners: \\((9, 0)\\) and \\((0, 5)\\), the nearer intercepts.",
          "Subtract the first line from the second: \\(2y = 6\\), so \\(y = 3\\) and \\(x = 6\\). Check: \\(6 + 3 = 9\\), \\(6 + 9 = 15\\).",
          "Corners \\((0, 0)\\), \\((9, 0)\\), \\((6, 3)\\), \\((0, 5)\\) give \\(Z = 0\\), \\(18\\), \\(12 + 15 = 27\\), \\(25\\).",
        ],
        answer: "Maximum \\(Z = 27\\) at \\((6, 3)\\)",
      },
      selfCheckExample: {
        prompt: "Where do the lines \\(4x + 3y = 24\\) and \\(x + 3y = 15\\) meet?",
        steps: [
          "Subtract: \\(3x = 9\\), so \\(x = 3\\). Then \\(3y = 12\\), \\(y = 4\\).",
          "Check: \\(12 + 12 = 24\\) and \\(3 + 12 = 15\\).",
        ],
        answer: "\\((3, 4)\\)",
      },
      practiceSet: [
        {
          prompt:
            "Maximise \\(Z = x + 4y\\) subject to \\(2x + y \\leq 12\\), \\(x + 2y \\leq 9\\), \\(x \\geq 0\\), \\(y \\geq 0\\).",
          answer:
            "Corners \\((0, 0)\\), \\((6, 0)\\), \\((5, 2)\\), \\((0, 4.5)\\) give 0, 6, 13, 18: maximum 18 at \\((0, 4.5)\\)",
        },
        {
          prompt:
            "List the corner points of the region \\(3x + 2y \\leq 12\\), \\(x + 4y \\leq 8\\), \\(x \\geq 0\\), \\(y \\geq 0\\).",
          answer: "\\((0, 0)\\), \\((4, 0)\\), \\(\\left(\\dfrac{16}{5}, \\dfrac{6}{5}\\right)\\) and \\((0, 2)\\)",
        },
      ],
      pyqExampleId: "6b1a18db-dc9f-4a42-9302-2b181eec42ae",
      traps: [
        {
          title: "Judging the side by the sign",
          body: "A \\(\\geq\\) sign does not always mean the side away from the origin. For \\(x - 2y + 4 \\geq 0\\), the origin gives \\(4 \\geq 0\\), which is true, so the region is on the origin's side.",
        },
        {
          title: "Keeping the farther intercept",
          body: "With \\(3x + y \\leq 18\\) and \\(x + y \\leq 10\\), the point \\((10, 0)\\) gives \\(30 > 18\\), so it breaks the first constraint. The corner on the x-axis is \\((6, 0)\\).",
        },
        {
          title: "Expecting the crossing point to win",
          body: "On that same region the lines cross at \\((4, 6)\\). For \\(Z = 5x + y\\) it gives 26, but \\((6, 0)\\) gives 30. Fill in the whole table; the best corner is often on an axis.",
        },
        {
          title: "Rounding a fractional corner",
          body: "\\(2x + 3y = 12\\) and \\(3x + 2y = 11\\) meet at \\(\\left(\\dfrac{9}{5}, \\dfrac{14}{5}\\right)\\). Rounding to \\((2, 3)\\) gives \\(6 + 6 = 12 > 11\\), a point outside the region. Keep the fractions.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmlp-mixedsigns",
      name: "Greater-than and less-than together: a region off the origin",
      intuition:
        "A greater-than constraint pushes the region away from the origin, and a less-than constraint holds it in. Together they trap a strip or triangle that does not touch the origin. The corners come from the same steps, but some intercepts drop out because they break one of the two rules.",
      definition:
        "- For \\(ax + by \\geq c\\) with c positive, the origin fails the test, so shade the far side of the line.\n" +
        "- The origin is then not a corner, and Z cannot be 0 there.\n" +
        "- On each axis, keep only the stretch allowed by both constraints. If the \\(\\geq\\) intercept lies beyond the \\(\\leq\\) one, that axis has no corner at all.\n" +
        "- A line through the origin, such as \\(x = y\\), cannot be tested at \\((0, 0)\\): test a point like \\((1, 0)\\).\n" +
        "- If the region is bounded, say so in the answer: then the smallest corner value is the minimum and the largest is the maximum.",
      formula: {
        label: "Side test with a point (x₀, y₀) not on the line",
        latex:
          "ax_0 + by_0 \\geq c \\text{ true} \\Rightarrow \\text{shade the side of } ax + by = c \\text{ that holds } (x_0, y_0)",
      },
      authoredExample: {
        prompt:
          "Minimise \\(Z = 50x + 80y\\) subject to \\(x + 3y \\geq 9\\), \\(x + y \\leq 7\\), \\(x \\geq 0\\), \\(y \\geq 0\\).",
        steps: [
          "Draw \\(x + 3y = 9\\) through \\((9, 0)\\) and \\((0, 3)\\), and \\(x + y = 7\\) through \\((7, 0)\\) and \\((0, 7)\\).",
          "At \\((0, 0)\\): \\(0 \\geq 9\\) is false, so shade above the first line; \\(0 \\leq 7\\) is true, so shade below the second.",
          "x-axis: x would need to be at least 9 and at most 7, so there is no corner there. y-axis: \\((0, 3)\\) and \\((0, 7)\\).",
          "Subtract the lines: \\(2y = 2\\), so \\(y = 1\\), \\(x = 6\\). Check: \\(6 + 3 = 9\\), \\(6 + 1 = 7\\).",
          "The bounded triangle has corners \\((0, 3)\\), \\((6, 1)\\), \\((0, 7)\\), giving \\(Z = 240\\), \\(300 + 80 = 380\\), \\(560\\).",
        ],
        answer: "Minimum \\(Z = 240\\) at \\((0, 3)\\)",
      },
      selfCheckExample: {
        prompt:
          "Find the corner points of the region \\(2x + y \\geq 8\\), \\(x + y \\leq 6\\), \\(x \\geq 0\\), \\(y \\geq 0\\).",
        steps: [
          "x-axis: x from 4 to 6, so \\((4, 0)\\) and \\((6, 0)\\). y-axis: y would need to be at least 8 and at most 6, so no corner.",
          "Subtract the lines: \\(x = 2\\), then \\(y = 4\\).",
        ],
        answer: "\\((4, 0)\\), \\((6, 0)\\) and \\((2, 4)\\)",
      },
      practiceSet: [
        {
          prompt:
            "Minimise \\(Z = x + 2y\\) subject to \\(x \\geq 2y\\), \\(x + y \\geq 3\\), \\(x \\leq 6\\), \\(y \\geq 0\\).",
          answer:
            "Corners \\((3, 0)\\), \\((6, 0)\\), \\((6, 3)\\), \\((2, 1)\\) give 3, 6, 12, 4: minimum 3 at \\((3, 0)\\)",
        },
        {
          prompt: "On which side of the line \\(y = 2x\\) does the region \\(2x \\geq y\\) lie?",
          answer: "Test \\((1, 0)\\): \\(2 \\geq 0\\) is true, so the region is the side holding \\((1, 0)\\), below the line",
        },
      ],
      pyqExampleId: "7f077489-9a80-4fa5-8e1b-fab942ab9e72",
      traps: [
        {
          title: "Shading a greater-than constraint towards the origin",
          body: "For \\(x + 3y \\geq 9\\) the origin gives \\(0 \\geq 9\\), which is false. The region is on the far side of the line, and shading the near side gives a different set of corners.",
        },
        {
          title: "An axis corner that breaks the other rule",
          body: "\\((7, 0)\\) lies on \\(x + y = 7\\), but \\(7 + 0 = 7\\) is less than 9, so it breaks \\(x + 3y \\geq 9\\). Check every candidate corner against every constraint before using it.",
        },
        {
          title: "Counting the origin as a corner",
          body: "When a constraint reads \\(ax + by \\geq c\\) with c positive, \\((0, 0)\\) is not in the region. A minimum of 0 from the origin is then wrong.",
        },
        {
          title: "A boundary line that passes through the origin",
          body: "For \\(x \\geq 4y\\) the origin lies on the line \\(x = 4y\\), so it shows nothing. Test \\((4, 0)\\): \\(4 \\geq 0\\) is true, so the region lies below the line.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmlp-edge",
      name: "A tie along an edge: infinitely many optimal points",
      intuition:
        "If the line of Z is parallel to one edge of the region, Z has the same value all along that edge. Then the two corners at its ends tie, and every point between them is just as good.",
      definition:
        "- If two corner points give the same maximum (or the same minimum), every point of the segment joining them gives it too. The problem has **multiple optimal solutions**.\n" +
        "- Spot it early: Z is a tie candidate when it is a multiple of the left side of a constraint, such as \\(Z = 9x + 6y = 3(3x + 2y)\\).\n" +
        "- The optimal VALUE is still one number; only the optimal point is not unique.\n" +
        "- The last line names the value, both corners and the segment between them.",
      formula: {
        label: "Z a multiple of an edge's expression",
        latex:
          "Z = k(ax + by),\\ \\text{edge on } ax + by = c \\Rightarrow Z = kc \\text{ at every point of that edge}",
      },
      authoredExample: {
        prompt:
          "Maximise \\(Z = 6x + 4y\\) subject to \\(3x + 2y \\leq 24\\), \\(x + 2y \\leq 16\\), \\(x \\geq 0\\), \\(y \\geq 0\\).",
        steps: [
          "Draw \\(3x + 2y = 24\\) through \\((8, 0)\\) and \\((0, 12)\\), and \\(x + 2y = 16\\) through \\((16, 0)\\) and \\((0, 8)\\). Shade towards the origin.",
          "Axis corners: \\((8, 0)\\) and \\((0, 8)\\). Subtract the lines: \\(2x = 8\\), so \\(x = 4\\), \\(y = 6\\).",
          "Corners \\((0, 0)\\), \\((8, 0)\\), \\((4, 6)\\), \\((0, 8)\\) give \\(Z = 0\\), \\(48\\), \\(24 + 24 = 48\\), \\(32\\).",
          "Two corners share the largest value, as expected: \\(6x + 4y = 2(3x + 2y)\\), and their edge lies on \\(3x + 2y = 24\\).",
        ],
        answer:
          "Maximum \\(Z = 48\\) at every point of the segment joining \\((8, 0)\\) and \\((4, 6)\\)",
      },
      selfCheckExample: {
        prompt:
          "A bounded region has corners \\((0, 0)\\), \\((8, 0)\\), \\((3, 5)\\) and \\((0, 6)\\). Maximise \\(Z = 2x + 2y\\).",
        steps: ["Z is 0, 16, 16 and 12. Two corners share the largest value."],
        answer: "Maximum \\(Z = 16\\) at every point of the segment joining \\((8, 0)\\) and \\((3, 5)\\)",
      },
      practiceSet: [
        {
          prompt:
            "Minimise \\(Z = 2x + 6y\\) subject to \\(x + 3y \\geq 6\\), \\(x + y \\leq 6\\), \\(x \\geq 0\\), \\(y \\geq 0\\).",
          answer:
            "Corners \\((6, 0)\\), \\((0, 2)\\), \\((0, 6)\\) give 12, 12, 36: minimum 12 at every point of the segment joining \\((6, 0)\\) and \\((0, 2)\\)",
        },
        {
          prompt: "Does \\(Z = 5x + 15y\\) take one value all along the line \\(x + 3y = 9\\)?",
          answer: "Yes: \\(5x + 15y = 5(x + 3y) = 45\\) at every point of it",
        },
      ],
      pyqExampleId: "5b8fa8ac-d832-4ce3-80b6-315d59d06931",
      traps: [
        {
          title: "Naming one corner for a tie",
          body: "When two corners give the same best value, an answer with only one of them is incomplete. Write both corners, then add that the whole segment between them is optimal.",
        },
        {
          title: "Thinking a tie means no answer",
          body: "Infinitely many optimal points does not mean the problem has no solution. The maximum (or minimum) value is still a single number; write it.",
        },
        {
          title: "Expecting ties only for a maximum",
          body: "A minimum can tie as well. On the region \\(x + 3y \\geq 6\\), \\(x + y \\leq 6\\), the function \\(2x + 6y\\) is 12 at both \\((6, 0)\\) and \\((0, 2)\\).",
        },
        {
          title: "Missing the parallel edge",
          body: "Before drawing, compare Z with each constraint. If Z is a multiple of one of them, such as \\(4x + 10y = 2(2x + 5y)\\), expect a tie along that edge and check both of its corners carefully.",
        },
      ],
    },
  ],
};
