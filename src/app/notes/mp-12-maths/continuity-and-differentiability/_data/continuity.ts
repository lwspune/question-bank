import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_CD_CONTINUITY_NOTE: SubtopicNote = {
  subtopicName: "Continuity",
  title: "Continuity at a Point",
  oneLineDefinition:
    "A function is continuous at a point when its left hand limit, its right hand limit and its value there are all equal.",
  whyItMatters:
    "4 questions. Three are written answers: the proof that a function differentiable at a point is continuous there (2023), the relation between a and b that makes ax + 1 and bx + 3 meet at x = 3 (2024, an OR), and the value of K that makes K cos x/(π − 2x) continuous at π/2 (2025, an OR). Each one is won by writing the three parts of the definition on separate lines. The fourth, a 2026 true or false part, said every differentiable function is continuous but the converse is not true (true).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmcd-point",
      name: "Continuity at a point and joining two pieces",
      intuition:
        "A function is continuous at a point when you can draw its graph through that point without lifting the pen. In symbols, the value the function comes close to from each side must equal the value it actually takes there.",
      definition:
        "- **Definition:** f is continuous at c if \\(\\lim_{x \\to c} f(x) = f(c)\\).\n" +
        "- In full: the left hand limit, the right hand limit and \\(f(c)\\) all exist and are equal.\n" +
        "- If they are not all equal, f is discontinuous at c, and c is called a point of discontinuity.\n" +
        "- For a function given in two pieces, \\(f(c)\\) comes from the piece whose condition includes c. Each one-sided limit comes from the piece on that side.\n" +
        "- To make two pieces meet, set the left hand limit equal to the right hand limit. One unknown gives its value; two unknowns give a relation between them.",
      formula: {
        label: "Continuity at x = c",
        latex: "\\lim_{x \\to c^-} f(x) = \\lim_{x \\to c^+} f(x) = f(c)",
      },
      authoredExample: {
        prompt:
          "Check whether \\(f(x) = \\begin{cases} x + 4, & x \\le 2 \\\\ 4x - 2, & x > 2 \\end{cases}\\) is continuous at \\(x = 2\\).",
        steps: [
          "Value: \\(f(2) = 2 + 4 = 6\\), from the first piece, since \\(x \\le 2\\) includes 2.",
          "Left hand limit: \\(\\lim_{x \\to 2^-}(x + 4) = 6\\).",
          "Right hand limit: \\(\\lim_{x \\to 2^+}(4x - 2) = 8 - 2 = 6\\).",
          "All three are equal to 6.",
        ],
        answer: "f is continuous at \\(x = 2\\).",
      },
      selfCheckExample: {
        prompt:
          "Is \\(f(x) = \\begin{cases} 5x - 4, & x \\le 2 \\\\ x^2 + 1, & x > 2 \\end{cases}\\) continuous at \\(x = 2\\)?",
        steps: ["Left hand limit and \\(f(2)\\): \\(10 - 4 = 6\\). Right hand limit: \\(4 + 1 = 5\\)."],
        answer: "No: \\(6 \\ne 5\\), so f is discontinuous at \\(x = 2\\).",
      },
      practiceSet: [
        {
          prompt:
            "Find k if \\(f(x) = \\begin{cases} kx^2, & x \\le 2 \\\\ 3, & x > 2 \\end{cases}\\) is continuous at \\(x = 2\\).",
          answer: "\\(4k = 3\\), so \\(k = \\dfrac{3}{4}\\)",
        },
        {
          prompt:
            "A function has \\(f(x) = x + 1\\) for \\(x \\ne 2\\) and \\(f(2) = 4\\). Is it continuous at \\(x = 2\\)?",
          answer: "No: the limit at 2 is 3, but \\(f(2) = 4\\)",
        },
      ],
      pyqExampleId: "284521df-52b6-43a4-b099-70f992384b99",
      traps: [
        {
          title: "Equal limits are not enough",
          body: "The two one-sided limits can agree while f is still discontinuous, if \\(f(c)\\) is given as a different number. Write all three on separate lines: left hand limit, right hand limit and \\(f(c)\\).",
        },
        {
          title: "Two unknowns give a relation, not values",
          body: "When both pieces carry a constant, continuity gives one equation, such as \\(2p + 5 = 2q - 1\\). That is the relation asked for; do not try to find p and q separately.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmcd-limitk",
      name: "A limit that fixes a constant",
      intuition:
        "Sometimes the formula cannot be used at the point itself because it becomes 0 over 0. Then find the limit as x comes close to the point. The function is continuous only if its given value there equals that limit.",
      definition:
        "- If f is given by a formula for \\(x \\ne c\\) and by a number at \\(x = c\\), continuity needs \\(\\lim_{x \\to c} f(x) = f(c)\\).\n" +
        "- Cancel a common factor first: \\(\\dfrac{x^2 - c^2}{x - c} = x + c\\) for \\(x \\ne c\\).\n" +
        "- For a trigonometric 0 over 0, use \\(\\lim_{h \\to 0}\\dfrac{\\sin h}{h} = 1\\). If the point is not 0, put \\(x = c + h\\), so that \\(h \\to 0\\).\n" +
        "- Rewrite every term in h before cancelling: \\(\\cos\\left(\\dfrac{\\pi}{2} + h\\right) = -\\sin h\\) and \\(\\sin\\left(\\dfrac{\\pi}{2} + h\\right) = \\cos h\\).",
      formula: {
        label: "The standard trigonometric limit",
        latex: "\\lim_{h \\to 0}\\frac{\\sin h}{h} = 1",
      },
      authoredExample: {
        prompt:
          "Is \\(f(x) = \\begin{cases} \\dfrac{\\sin 4x}{x}, & x \\ne 0 \\\\ 4, & x = 0 \\end{cases}\\) continuous at \\(x = 0\\)?",
        steps: [
          "\\(\\lim_{x \\to 0}\\dfrac{\\sin 4x}{x} = \\lim_{x \\to 0} 4\\cdot\\dfrac{\\sin 4x}{4x}\\).",
          "As \\(x \\to 0\\), \\(4x \\to 0\\), so \\(\\dfrac{\\sin 4x}{4x} \\to 1\\) and the limit is 4.",
          "\\(f(0) = 4\\), the same as the limit.",
        ],
        answer: "Yes, f is continuous at \\(x = 0\\).",
      },
      selfCheckExample: {
        prompt:
          "Find k so that \\(f(x) = \\dfrac{x^2 - 25}{x - 5}\\) for \\(x \\ne 5\\), with \\(f(5) = k\\), is continuous at \\(x = 5\\).",
        steps: ["For \\(x \\ne 5\\), \\(f(x) = x + 5\\), so the limit at 5 is 10."],
        answer: "\\(k = 10\\)",
      },
      practiceSet: [
        {
          prompt:
            "Find k if \\(f(x) = \\dfrac{\\sin 5x}{4x}\\) for \\(x \\ne 0\\), with \\(f(0) = k\\), is continuous at \\(x = 0\\).",
          answer: "\\(k = \\dfrac{5}{4}\\)",
        },
        {
          prompt:
            "Find k if \\(f(x) = \\dfrac{1 - \\cos x}{x^2}\\) for \\(x \\ne 0\\), with \\(f(0) = k\\), is continuous at \\(x = 0\\). Use \\(1 - \\cos x = 2\\sin^2\\dfrac{x}{2}\\).",
          answer: "\\(k = \\dfrac{1}{2}\\)",
        },
      ],
      pyqExampleId: "150693db-cf30-4e73-8cc4-a352bf3399a6",
      traps: [
        {
          title: "Putting the point straight into the formula",
          body: "At the point itself the formula gives \\(\\dfrac{0}{0}\\), which is not a value. Work out the limit first, then set it equal to the given \\(f(c)\\).",
        },
        {
          title: "A lost minus sign after the substitution",
          body: "After putting \\(x = c + h\\), rewrite every term in h before cancelling. A cosine just past a right angle is negative, and dropping that minus sign gives the constant the wrong sign.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmcd-theorem",
      name: "Differentiable at a point means continuous there",
      intuition:
        "If a function has a derivative at c, its graph has a definite slope there, and a graph with a jump or a gap cannot have one. So differentiability forces continuity. The reverse fails: a sharp corner is joined up but has no single slope.",
      definition:
        "**Theorem.** If f is differentiable at a point c, then it is also continuous at c. The proof, one step a line:\n" +
        "- Since f is differentiable at c, \\(\\lim_{x \\to c}\\dfrac{f(x) - f(c)}{x - c} = f'(c)\\).\n" +
        "- For \\(x \\ne c\\), \\(f(x) - f(c) = \\dfrac{f(x) - f(c)}{x - c}\\cdot(x - c)\\).\n" +
        "- So \\(\\lim_{x \\to c}[f(x) - f(c)] = \\lim_{x \\to c}\\dfrac{f(x) - f(c)}{x - c}\\cdot\\lim_{x \\to c}(x - c) = f'(c)\\cdot 0 = 0\\).\n" +
        "- Hence \\(\\lim_{x \\to c} f(x) = f(c)\\), and f is continuous at c.\n" +
        "- **Corollary:** every differentiable function is continuous. The converse is not true: \\(|x|\\) is continuous at 0 but not differentiable there.",
      formula: {
        label: "The step that makes the proof work",
        latex: "f(x) - f(c) = \\frac{f(x) - f(c)}{x - c}\\cdot(x - c), \\quad x \\ne c",
      },
      authoredExample: {
        prompt: "Show that \\(f(x) = |x|\\) is continuous at \\(x = 0\\) but not differentiable there.",
        steps: [
          "Continuity: \\(\\lim_{x \\to 0^-}(-x) = 0\\), \\(\\lim_{x \\to 0^+} x = 0\\) and \\(f(0) = 0\\). All are equal, so f is continuous at 0.",
          "Left hand derivative: \\(\\lim_{h \\to 0^-}\\dfrac{|h| - 0}{h} = \\lim_{h \\to 0^-}\\dfrac{-h}{h} = -1\\).",
          "Right hand derivative: \\(\\lim_{h \\to 0^+}\\dfrac{|h| - 0}{h} = \\lim_{h \\to 0^+}\\dfrac{h}{h} = 1\\).",
          "\\(-1 \\ne 1\\), so the derivative at 0 does not exist.",
        ],
        answer: "Continuous at 0 but not differentiable at 0, so the converse of the theorem is false.",
      },
      selfCheckExample: {
        prompt:
          "A function g is differentiable at \\(x = 2\\) and \\(g(2) = 7\\). Find \\(\\lim_{x \\to 2} g(x)\\).",
        steps: ["Differentiable at 2 means continuous at 2, so the limit equals the value."],
        answer: "7",
      },
      practiceSet: [
        {
          prompt: "True or false: if a function is not continuous at c, it cannot be differentiable at c.",
          answer: "True: if it were differentiable at c, it would be continuous at c",
        },
        {
          prompt:
            "Is \\(f(x) = \\begin{cases} x + 1, & x < 0 \\\\ x, & x \\ge 0 \\end{cases}\\) differentiable at \\(x = 0\\)?",
          answer: "No: the left hand limit is 1 but \\(f(0) = 0\\), so f is not even continuous at 0",
        },
      ],
      pyqExampleId: "c573baf4-a853-4d23-ac78-b96412d499cc",
      traps: [
        {
          title: "Skipping the x ≠ c line",
          body: "The written proof needs the step \\(f(x) - f(c) = \\dfrac{f(x) - f(c)}{x - c}\\cdot(x - c)\\) with the condition \\(x \\ne c\\). Without the condition the division by \\(x - c\\) is not allowed, and this line carries marks.",
        },
        {
          title: "Trying to prove the converse",
          body: "Do not try to show that a continuous function is differentiable. It is false, and \\(|x|\\) at 0 is the example to quote.",
        },
      ],
    },
  ],
};
