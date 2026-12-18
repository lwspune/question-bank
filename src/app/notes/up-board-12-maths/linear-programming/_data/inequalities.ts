import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_LP_INEQUALITIES_NOTE: SubtopicNote = {
  subtopicName: "Linear Inequalities and Half-Planes",
  title: "Linear Inequalities and Half-Planes",
  oneLineDefinition:
    "A linear inequality in x and y holds on one side of its boundary line, a half-plane; a system of them holds on the region common to all the half-planes.",
  whyItMatters:
    "2 questions, both in 2023: the one-variable inequality 8x + 4 < 7x + 8, and the region of 3x + 4y ≤ 12, 4x + 3y ≤ 12, x ≥ 0, y ≥ 0. Shading regions like this is the first step of every graphical linear programming problem.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmlp-halfplane",
      name: "Solving inequalities by graph",
      intuition:
        "A line cuts the plane into two halves, and an inequality picks one of them. One test point, usually the origin, tells you which.",
      definition:
        "- **One variable:** solve like an equation, but reverse the sign when you multiply or divide by a negative number.\n" +
        "- **Two variables:** draw the boundary line \\(ax + by = c\\), solid for \\(\\le\\) or \\(\\ge\\), dashed for \\(<\\) or \\(>\\).\n" +
        "- Test (0, 0) in the inequality. If it is true, shade the side containing the origin; if false, the other side. If the line passes through the origin, test another point.\n" +
        "- \\(x \\ge 0\\), \\(y \\ge 0\\) keep the region in the first quadrant.\n" +
        "- For a system, the solution is the region common to all the half-planes; name its corner points.",
      formula: {
        label: "Origin test",
        latex: "ax + by \\le c \\text{ with } c > 0 \\Rightarrow \\text{shade the origin side}",
      },
      authoredExample: {
        prompt: "Solve \\(2x + 7 > 5x - 2\\).",
        steps: [
          "\\(-3x > -9\\).",
          "Divide by −3 and reverse the sign.",
        ],
        answer: "x < 3",
      },
      selfCheckExample: {
        prompt: "Does (1, 1) lie in the region \\(2x + y \\le 6\\), \\(x + 2y \\le 6\\)?",
        steps: ["\\(3 \\le 6\\) and \\(3 \\le 6\\)."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Solve \\(-4x < 12\\).", answer: "x > −3" },
        { prompt: "Is the origin side shaded for \\(x + y \\ge 5\\)?", answer: "No: 0 ≥ 5 is false, so shade the other side" },
      ],
      pyqExampleId: "b128646e-24ee-4ac5-94d8-2bf6c423c118",
      traps: [
        {
          title: "Not reversing the sign",
          body: "Dividing \\(-3x > -9\\) by −3 gives \\(x < 3\\). Keeping \\(>\\) is the most common slip.",
        },
        {
          title: "Solid or dashed",
          body: "Points on the line belong to the region only for \\(\\le\\) and \\(\\ge\\).",
        },
      ],
    },
  ],
};
