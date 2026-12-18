import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_LP_GRAPHICAL_NOTE: SubtopicNote = {
  subtopicName: "Graphical Solution and the Feasible Region",
  title: "Graphical Solution and the Feasible Region",
  oneLineDefinition:
    "Shade the feasible region, list its corner points and evaluate Z at each; on a bounded region the largest and smallest values are the maximum and minimum.",
  whyItMatters:
    "27 questions: 7 each in 2023, 2024 and 2025, and 6 in 2026, all solved on a graph. Z = 200x + 500y with x + 2y ≥ 10 and 3x + 4y ≤ 24 came in 2023 and 2026 (and in 2025 with the first constraint printed as x + 2y ≥ 0); Z = 8000x + 12000y with 3x + 4y ≤ 60 and x + 3y ≤ 30 came in 2023 and 2024. Three questions have no feasible region at all (2023, 2025, 2026), and four have an unbounded region, where the smallest corner value is the minimum only after a check.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmlp-corner",
      name: "The corner point method",
      intuition:
        "Z = ax + by changes steadily as you move in a straight line, so on a closed polygon it is largest and smallest at corners. Testing the corners is enough.",
      definition:
        "- Draw each constraint's boundary line and shade its half-plane; the common region is the **feasible region**.\n" +
        "- **Corner points:** the axis intercepts that lie on the region, and the intersections of pairs of boundary lines. Solve each pair of equations.\n" +
        "- Evaluate \\(Z = ax + by\\) at every corner point.\n" +
        "- If the region is **bounded**, the largest value is the maximum and the smallest is the minimum.\n" +
        "- Write the answer with the point: Z = value at x = …, y = ….",
      formula: {
        label: "Objective function",
        latex: "Z = ax + by, \\quad \\text{optimum at a corner point}",
      },
      authoredExample: {
        prompt: "Maximise \\(Z = 2x + 3y\\) subject to \\(x + y \\le 6\\), \\(x + 2y \\le 8\\), \\(x \\ge 0\\), \\(y \\ge 0\\).",
        steps: [
          "The lines meet where \\(y = 2\\), \\(x = 4\\). Corners: (0, 0), (6, 0), (4, 2), (0, 4).",
          "Z: 0, 12, 14, 12.",
        ],
        answer: "Maximum Z = 14 at x = 4, y = 2",
      },
      selfCheckExample: {
        prompt: "List the corner points of \\(x + y \\le 3\\), \\(x \\ge 0\\), \\(y \\ge 0\\).",
        steps: ["The axes and the line's two intercepts."],
        answer: "(0, 0), (3, 0), (0, 3)",
      },
      practiceSet: [
        { prompt: "Maximise \\(Z = x + 4y\\) subject to \\(x + y \\le 5\\), \\(x, y \\ge 0\\).", answer: "Z = 20 at (0, 5)" },
        { prompt: "Minimise \\(Z = 2x + y\\) subject to \\(x + y \\ge 2\\), \\(x \\le 3\\), \\(y \\le 3\\), \\(x, y \\ge 0\\).", answer: "Z = 2 at (0, 2)" },
      ],
      pyqExampleId: "1acb8a4e-63f2-42f2-b9c0-7c03bd2243fb",
      traps: [
        {
          title: "A missing corner",
          body: "The meeting point of two constraint lines is the corner most often missed. Solve every pair whose lines bound the region.",
        },
        {
          title: "Shading the wrong side",
          body: "A \\(\\ge\\) constraint with a positive right side usually shades away from the origin. Test (0, 0) every time.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmlp-unbounded",
      name: "Unbounded feasible regions",
      intuition:
        "When the region runs off to infinity, Z may keep falling (or rising) forever. A corner value is the true minimum only if nothing in the region does better.",
      definition:
        "- Find the corners and the smallest corner value m, as usual.\n" +
        "- Draw the open half-plane \\(ax + by < m\\). If it has **no point** in common with the region, m is the minimum.\n" +
        "- If it does share points, Z has **no minimum**.\n" +
        "- For a maximum, use the half-plane \\(ax + by > M\\) with the largest corner value M in the same way.\n" +
        "- Regions made of \\(\\ge\\) constraints in the first quadrant are usually unbounded: they can have a minimum but no maximum.",
      formula: {
        label: "The check for a minimum",
        latex: "\\{ax + by < m\\} \\cap \\text{region} = \\varnothing \\Rightarrow Z_{\\min} = m",
      },
      authoredExample: {
        prompt: "Minimise \\(Z = x + y\\) subject to \\(x + 2y \\ge 4\\), \\(3x + y \\ge 6\\), \\(x, y \\ge 0\\).",
        steps: [
          "Corners: (0, 6), \\(\\left(\\dfrac{8}{5}, \\dfrac{6}{5}\\right)\\), (4, 0), with Z = 6, \\(\\dfrac{14}{5}\\), 4.",
          "The half-plane \\(x + y < \\dfrac{14}{5}\\) has no point in common with the region.",
        ],
        answer: "Minimum Z = 14/5 at x = 8/5, y = 6/5",
      },
      selfCheckExample: {
        prompt: "In the same problem, does Z = x + y have a maximum?",
        steps: ["The region is unbounded and Z grows without limit along it."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Minimise \\(Z = 2x + 3y\\) subject to \\(x + y \\ge 3\\), \\(x, y \\ge 0\\).", answer: "Z = 6 at (3, 0)" },
        { prompt: "Minimise \\(Z = x - y\\) subject to \\(x + y \\ge 2\\), \\(x, y \\ge 0\\).", answer: "No minimum: the region has points with x − y < −2, such as (0, 5)" },
      ],
      pyqExampleId: "9344ef2e-6ca5-42cc-aeca-bd7e9af4d98c",
      traps: [
        {
          title: "Skipping the check",
          body: "On an unbounded region, write the half-plane check. Without it the smallest corner value is not proved to be the minimum.",
        },
        {
          title: "Claiming a maximum",
          body: "If Z can grow along the unbounded part, there is no maximum, even though one corner has the largest value.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmlp-special",
      name: "No solution, or many solutions",
      intuition:
        "Two things can go wrong with the corner table. The constraints may have no common region at all; or Z may be parallel to an edge, so two corners tie and the whole edge is optimal.",
      definition:
        "- **No feasible region:** the shaded half-planes have no common point. Then Z has no maximum or minimum; say so.\n" +
        "- Quick test: if one constraint forces, say, \\(x + y \\le 5\\) while another needs \\(x + y \\ge 8\\), they cannot both hold.\n" +
        "- **Many optimal points:** if two adjacent corners give the same best value, every point of the edge joining them is optimal.\n" +
        "- This happens when Z is a multiple of the left side of a boundary constraint, so the Z-lines run parallel to that edge.",
      formula: {
        label: "A tie at two corners",
        latex: "Z(P) = Z(Q) = \\text{optimum} \\Rightarrow \\text{every point of } PQ \\text{ is optimal}",
      },
      authoredExample: {
        prompt: "Maximise \\(Z = 2x + 4y\\) subject to \\(x + 2y \\le 8\\), \\(x, y \\ge 0\\).",
        steps: [
          "Corners: (0, 0), (8, 0), (0, 4), with Z = 0, 16, 16.",
          "\\(Z = 2(x + 2y)\\), parallel to the edge \\(x + 2y = 8\\).",
        ],
        answer: "Maximum Z = 16 at every point of the segment joining (8, 0) and (0, 4)",
      },
      selfCheckExample: {
        prompt: "Can a point satisfy \\(x + y \\le 2\\) and \\(x + y \\ge 5\\)?",
        steps: ["A number cannot be at most 2 and at least 5."],
        answer: "No: there is no feasible region",
      },
      practiceSet: [
        { prompt: "Maximise \\(Z = 3x + 3y\\) subject to \\(x + y \\le 4\\), \\(x \\le 3\\), \\(x, y \\ge 0\\).", answer: "Z = 12 on the segment joining (3, 1) and (0, 4)" },
        { prompt: "Is there a feasible region for \\(x + y \\ge 6\\), \\(2x + y \\le 4\\), \\(x, y \\ge 0\\)?", answer: "No: with x ≥ 0, x + y ≤ 2x + y ≤ 4" },
      ],
      pyqExampleId: "63b032d1-1903-486f-990f-b1b571458232",
      traps: [
        {
          title: "Inventing an answer",
          body: "If the region is empty, there is nothing to evaluate. The correct answer is that Z has no optimal value.",
        },
        {
          title: "Naming only one point",
          body: "When two corners tie for the best value, give the whole segment between them.",
        },
      ],
    },
  ],
};
