import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Mathematics, Ch. 5 Linear Inequalities. Checked against the
 * NCERT text (the book's own wording, trimmed). Class 11 has no board papers,
 * so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Mathematics",
  subjectRoute: "mathematics",
  chapterName: "Linear Inequalities",
  chapterSlug: "linear-inequalities",
  source: "NCERT Mathematics (CBSE Class 11), Chapter 5",
  keyPoints: [
    {
      term: "Inequality",
      text: "Two real numbers or two algebraic expressions related by \\(<, >, \\le\\) or \\(\\ge\\) form an inequality. Those with \\(<\\) or \\(>\\) are **strict**; those with \\(\\le\\) or \\(\\ge\\) are **slack**.",
    },
    {
      term: "Solution and solution set",
      text: "A value of the variable that makes the inequality a true statement is a **solution**; the set of all of them is the **solution set**. It depends on the set x is taken from: integers, natural numbers or real numbers.",
    },
    {
      term: "Rule 1",
      text: "Equal numbers may be added to (or subtracted from) both sides of an inequality **without affecting** the sign of inequality.",
    },
    {
      term: "Rule 2",
      text: "Both sides may be multiplied (or divided) by the same **positive** number. When both sides are multiplied or divided by a **negative** number, the sign of inequality is **reversed**.",
    },
    {
      term: "Number line, strict",
      text: "To show \\(x < a\\) (or \\(x > a\\)), put a circle on a (a is not included) and darken the line to the left (or right) of a.",
    },
    {
      term: "Number line, slack",
      text: "To show \\(x \\le a\\) (or \\(x \\ge a\\)), put a **dark circle** on a (a is included) and darken the line to the left (or right) of a.",
    },
    {
      term: "Interval form",
      text: "Over the real numbers the solution set is written as an interval: \\(x < 2\\) is \\((-\\infty, 2)\\); \\(-\\frac{11}{3} \\le x \\le 5\\) is \\([-\\frac{11}{3}, 5]\\).",
    },
    {
      term: "System of inequalities",
      text: "Solve each inequality separately; the solution of the system is the set of values **common to both**, the overlap on the number line.",
    },
  ],
  formulas: [
    { label: "Rule 1", latex: "a < b \\Rightarrow a \\pm c < b \\pm c" },
    { label: "Rule 2, positive multiplier", latex: "a < b,\\ k > 0 \\Rightarrow ka < kb" },
    { label: "Rule 2, negative multiplier", latex: "a < b,\\ k < 0 \\Rightarrow ka > kb" },
  ],
  derivations: [
    {
      title: "Solving 5x − 3 < 3x + 1",
      steps: [
        "Add 3 to both sides (Rule 1): 5x < 3x + 4.",
        "Subtract 3x (Rule 1): 2x < 4.",
        "Divide by 2, a positive number (Rule 2): x < 2.",
        "Over the reals the solution set is (−∞, 2); over the integers it is {..., −1, 0, 1}.",
      ],
    },
    {
      title: "Solving a double inequality −5 ≤ (5 − 3x)/2 ≤ 8",
      steps: [
        "Multiply all three parts by 2: −10 ≤ 5 − 3x ≤ 16.",
        "Subtract 5: −15 ≤ −3x ≤ 11.",
        "Divide by −3 and reverse both signs: 5 ≥ x ≥ −11/3.",
        "So −11/3 ≤ x ≤ 5.",
      ],
    },
  ],
  diagrams: [
    {
      title: "Solutions on a number line",
      labels: [
        "Open circle at a for x < a or x > a",
        "Dark circle at a for x ≤ a or x ≥ a",
        "Line darkened left for less than, right for greater than",
        "For a system, the bold overlap of the two graphs",
      ],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Not reversing the sign",
      body: "Multiplying or dividing by a **negative** number reverses the inequality. Dividing −3x ≤ 11 by −3 gives x ≥ −11/3.",
    },
    {
      title: "Wrong circle",
      body: "Strict (<, >): the end point is **not** included, open circle. Slack (≤, ≥): included, dark circle.",
    },
    {
      title: "Ignoring the set of x",
      body: "Read whether x is a natural number, an integer or a real number. The same inequality has different solution sets.",
    },
    {
      title: "Union instead of overlap",
      body: "For a system, keep only the values common to **both** inequalities.",
    },
  ],
};

export default sheet;
