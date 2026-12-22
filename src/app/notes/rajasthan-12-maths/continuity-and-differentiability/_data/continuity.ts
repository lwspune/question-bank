import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_CD_CONTINUITY_NOTE: SubtopicNote = {
  subtopicName: "Continuity",
  title: "Continuity of a Function at a Point",
  oneLineDefinition:
    "A function is continuous at x = c when its limit as x approaches c exists and is equal to its value f(c).",
  whyItMatters:
    "3 questions. Two are from 2023: a one-mark very short answer to examine the continuity of 2x² − 1 at x = 3, and a written proof that a function equal to x² + 3 everywhere except 0, where its value is 1, is not continuous at 0. The third is a 2025 MCQ asking for the k that joins 2x − 5 and 2k at x = 3. Each is settled the same way: work out the limit and the value on separate lines, then compare them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmcd-atpoint",
      name: "Limit against value at one point",
      intuition:
        "Walk along the graph towards x = c. The height you are heading for is the limit; the height actually marked at c is the value. The function is continuous at c only when these two heights match, so the graph has no hole and no stray dot there.",
      definition:
        "- **Definition:** a real function f is continuous at a point c of its domain if \\(\\lim_{x \\to c} f(x) = f(c)\\).\n" +
        "- So three things are checked: \\(f(c)\\) is defined, the limit as \\(x \\to c\\) exists, and the two are equal.\n" +
        "- A polynomial is continuous at every real number, so its limit at c is found by putting \\(x = c\\).\n" +
        "- When a function is given by one formula for \\(x \\ne c\\) and by a separate number at \\(x = c\\), it is continuous only if that number equals the limit of the formula.\n" +
        "- If any one of the three checks fails, c is a point of discontinuity.",
      formula: {
        label: "Continuity at x = c",
        latex: "\\lim_{x \\to c} f(x) = f(c)",
      },
      authoredExample: {
        prompt: "Examine the continuity of \\(f(x) = x^3 - 4x + 2\\) at \\(x = -1\\).",
        steps: [
          "Value: \\(f(-1) = (-1)^3 - 4(-1) + 2 = -1 + 4 + 2 = 5\\).",
          "Limit: f is a polynomial, so \\(\\lim_{x \\to -1} f(x) = (-1)^3 - 4(-1) + 2 = 5\\).",
          "The limit and the value are both 5.",
        ],
        answer: "f is continuous at \\(x = -1\\).",
      },
      selfCheckExample: {
        prompt:
          "Is \\(g(x) = \\begin{cases} \\dfrac{x^2 - 16}{x - 4}, & x \\ne 4 \\\\ 6, & x = 4 \\end{cases}\\) continuous at \\(x = 4\\)?",
        steps: ["For \\(x \\ne 4\\), \\(g(x) = x + 4\\), so the limit at 4 is 8. The value is \\(g(4) = 6\\)."],
        answer: "No: \\(8 \\ne 6\\), so g is not continuous at \\(x = 4\\).",
      },
      practiceSet: [
        {
          prompt: "Examine the continuity of \\(f(x) = 5 - 2x^2\\) at \\(x = 2\\).",
          answer: "\\(f(2) = -3\\) and the limit at 2 is \\(-3\\), so f is continuous at \\(x = 2\\)",
        },
        {
          prompt:
            "Show that \\(h(x) = \\begin{cases} 3x + 7, & x \\ne 1 \\\\ 8, & x = 1 \\end{cases}\\) is not continuous at \\(x = 1\\).",
          answer: "The limit at 1 is \\(3 + 7 = 10\\), but \\(h(1) = 8\\), so h is not continuous at \\(x = 1\\)",
        },
      ],
      pyqExampleId: "5a31a03b-8e17-4000-a1f9-164b47f4cca3",
      traps: [
        {
          title: "Writing only the value",
          body: "Finding \\(f(c)\\) alone proves nothing. A written answer needs the limit on its own line, then a sentence saying whether the two are equal.",
        },
        {
          title: "Putting c into the formula when a separate value is given",
          body: "If the question gives f a separate value at \\(x = c\\), then \\(f(c)\\) is that number. The formula is used only to find the limit, never to find \\(f(c)\\).",
        },
        {
          title: "Stopping at 'the limit exists'",
          body: "A limit that exists is not enough. The function is continuous at c only when the limit equals \\(f(c)\\), so end the answer by comparing the two.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmcd-joink",
      name: "Choosing a constant so that two pieces meet",
      intuition:
        "A function given in two pieces is continuous at the joining point only if both pieces arrive at the same height there. If one piece carries an unknown constant, that single condition is an equation, and solving it gives the constant.",
      definition:
        "- For \\(f(x) = \\begin{cases} p(x), & x \\le c \\\\ q(x), & x > c \\end{cases}\\), the left hand limit and \\(f(c)\\) come from p, and the right hand limit comes from q.\n" +
        "- Read the signs \\(\\le\\) and \\(>\\) to see which piece gives \\(f(c)\\).\n" +
        "- Continuity at c needs \\(\\lim_{x \\to c^-} f(x) = \\lim_{x \\to c^+} f(x) = f(c)\\).\n" +
        "- When both pieces are polynomials, put \\(x = c\\) into each piece, set the two results equal and solve for the constant.",
      formula: {
        label: "Two pieces joining at x = c",
        latex: "\\lim_{x \\to c^-} p(x) = \\lim_{x \\to c^+} q(x) = f(c)",
      },
      authoredExample: {
        prompt:
          "Find m if \\(f(x) = \\begin{cases} mx + 4, & x \\le 2 \\\\ x^2 + 2, & x > 2 \\end{cases}\\) is continuous at \\(x = 2\\).",
        steps: [
          "Value and left hand limit (first piece, since \\(x \\le 2\\) includes 2): \\(2m + 4\\).",
          "Right hand limit (second piece): \\(\\lim_{x \\to 2^+}(x^2 + 2) = 4 + 2 = 6\\).",
          "Continuity: \\(2m + 4 = 6\\), so \\(2m = 2\\).",
        ],
        answer: "\\(m = 1\\)",
      },
      selfCheckExample: {
        prompt:
          "Find a if \\(f(x) = \\begin{cases} x^2 + a, & x \\le 3 \\\\ 2x + 1, & x > 3 \\end{cases}\\) is continuous at \\(x = 3\\).",
        steps: ["Left side: \\(9 + a\\). Right side: \\(6 + 1 = 7\\). So \\(9 + a = 7\\)."],
        answer: "\\(a = -2\\)",
      },
      practiceSet: [
        {
          prompt:
            "Find \\(\\lambda\\) if \\(f(x) = \\begin{cases} \\lambda x^2, & x \\le -1 \\\\ 3x + 5, & x > -1 \\end{cases}\\) is continuous at \\(x = -1\\).",
          answer: "\\(\\lambda(-1)^2 = 3(-1) + 5\\), so \\(\\lambda = 2\\)",
        },
        {
          prompt:
            "Find the relation between a and b if \\(f(x) = \\begin{cases} a + 2x, & x \\le 1 \\\\ bx^2, & x > 1 \\end{cases}\\) is continuous at \\(x = 1\\).",
          answer: "\\(a + 2 = b\\)",
        },
      ],
      pyqExampleId: "13c2b74d-7c2e-4f10-8036-cc5ab376b530",
      traps: [
        {
          title: "Stopping one step early",
          body: "If the equation you reach is a multiple of the constant, such as \\(4m = 10\\), divide to find m itself. An MCQ usually lists the unfinished value as one of the wrong options.",
        },
        {
          title: "Checking one side only",
          body: "Work out the limit from the left and the limit from the right. The condition is that they agree with each other and with \\(f(c)\\); a value from one piece alone fixes nothing.",
        },
      ],
    },
  ],
};
