import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_CD_CONTINUITY_NOTE: SubtopicNote = {
  subtopicName: "Continuity",
  title: "Continuity at a Point",
  oneLineDefinition:
    "A function is continuous at a point when the value it approaches from the left, the value it approaches from the right and the value it takes there are one and the same number.",
  whyItMatters:
    "4 questions, and every one is the OR of the compulsory Part E question. The value of K that joins Kx + 1 to cos x at x = π came in 2024 and again in 2026 Exam 2; the value of k that makes k cos x/(π − 2x) equal 3 at π/2 came in 2025; and the two constants a and b that join 5, ax + b and 21 came in 2026 Exam 1. Write the left hand limit, the right hand limit and the value on separate lines, then solve.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamcd-join",
      name: "Making the pieces of a function meet",
      intuition:
        "Think of a road built in sections. The road is unbroken at a joint only if the end of one section sits at exactly the height where the next one starts, and the joint itself is at that height too. For a function given in pieces, each joint is a point you must check.",
      definition:
        "- **Definition:** f is continuous at \\(x = c\\) when \\(\\lim_{x \\to c} f(x)\\) exists and equals \\(f(c)\\).\n" +
        "- Written out: the left hand limit, the right hand limit and \\(f(c)\\) are all equal.\n" +
        "- Polynomials, sine and cosine are continuous everywhere, so a function built from such pieces can break only where one piece hands over to the next.\n" +
        "- \\(f(c)\\) comes from the piece whose condition contains c (look for the \\(\\le\\) or \\(\\ge\\) sign). Each one-sided limit comes from the piece on that side.\n" +
        "- One joint gives one equation. A function in three pieces has two joints, so it gives two equations, enough for two unknown constants.",
      formula: {
        label: "Continuity at x = c",
        latex: "\\lim_{x \\to c^-} f(x) = \\lim_{x \\to c^+} f(x) = f(c)",
      },
      authoredExample: {
        prompt:
          "Find p so that \\(f(x) = \\begin{cases} px + 2, & x \\le 3 \\\\ x^2 - 1, & x > 3 \\end{cases}\\) is continuous at \\(x = 3\\).",
        steps: [
          "Polynomial pieces are continuous on their own sides, so only \\(x = 3\\) needs checking.",
          "Value and left hand limit (first piece, since \\(x \\le 3\\) includes 3): \\(f(3) = 3p + 2\\).",
          "Right hand limit: \\(\\lim_{x \\to 3^+}(x^2 - 1) = 9 - 1 = 8\\).",
          "For continuity: \\(3p + 2 = 8\\), so \\(3p = 6\\).",
        ],
        answer: "\\(p = 2\\)",
      },
      selfCheckExample: {
        prompt:
          "Find m so that \\(f(x) = \\begin{cases} mx^2, & x \\le 1 \\\\ 4x - 1, & x > 1 \\end{cases}\\) is continuous at \\(x = 1\\).",
        steps: ["Left side and value: \\(m\\). Right hand limit: \\(4 - 1 = 3\\)."],
        answer: "\\(m = 3\\)",
      },
      practiceSet: [
        {
          prompt:
            "Find p and q so that \\(f(x) = \\begin{cases} 1, & x \\le 0 \\\\ px + q, & 0 < x < 4 \\\\ 9, & x \\ge 4 \\end{cases}\\) is continuous.",
          answer: "At 0: \\(q = 1\\). At 4: \\(4p + q = 9\\), so \\(p = 2\\)",
        },
        {
          prompt:
            "Find c so that \\(f(x) = \\begin{cases} 2\\cos x, & x \\le 0 \\\\ x + c, & x > 0 \\end{cases}\\) is continuous at \\(x = 0\\).",
          answer: "\\(f(0) = 2\\cos 0 = 2\\) and the right hand limit is c, so \\(c = 2\\)",
        },
      ],
      pyqExampleId: "80c57616-7d9f-4641-8237-a8d58c224b28",
      traps: [
        {
          title: "Taking f(c) from the wrong piece",
          body: "The point itself belongs to the piece whose condition carries the equals sign. In a function split as \\(x \\le c\\) and \\(x > c\\), \\(f(c)\\) comes from the first piece, never the second.",
        },
        {
          title: "Checking only one joint",
          body: "A function in three pieces has two joints. Each one gives its own equation; with only one of them you cannot find two constants.",
        },
        {
          title: "The value of cos π",
          body: "\\(\\cos\\pi = -1\\), not 1 and not 0. A joint at \\(x = \\pi\\) with a cosine piece turns on this one value, and a wrong sign here gives the wrong constant.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamcd-limitk",
      name: "A limit of the form 0 over 0 that fixes a constant",
      intuition:
        "Sometimes the formula breaks down at the very point you care about: putting the point in gives 0 over 0. The function then gets a separate value there, and it is continuous only if that value matches what the formula approaches nearby. So work out the limit first, then match it.",
      definition:
        "- If \\(f(x)\\) is a formula for \\(x \\ne c\\) and a number at \\(x = c\\), continuity needs \\(\\lim_{x \\to c} f(x) = f(c)\\).\n" +
        "- An algebraic 0 over 0: factorise and cancel, as in \\(\\dfrac{x^3 - 8}{x - 2} = x^2 + 2x + 4\\) for \\(x \\ne 2\\).\n" +
        "- A trigonometric 0 over 0: use \\(\\lim_{h \\to 0}\\dfrac{\\sin h}{h} = 1\\).\n" +
        "- If the point is not 0, shift it: put \\(x = c + h\\), so \\(h \\to 0\\), and rewrite every term in h before cancelling. For example \\(\\sin(\\pi + h) = -\\sin h\\).",
      formula: {
        label: "The standard trigonometric limit",
        latex: "\\lim_{h \\to 0}\\frac{\\sin h}{h} = 1",
      },
      authoredExample: {
        prompt:
          "Find k so that \\(f(x) = \\begin{cases} \\dfrac{\\sin x}{\\pi - x}, & x \\ne \\pi \\\\ k, & x = \\pi \\end{cases}\\) is continuous at \\(x = \\pi\\).",
        steps: [
          "At \\(x = \\pi\\) the formula gives \\(\\dfrac{0}{0}\\), so find the limit.",
          "Put \\(x = \\pi + h\\); as \\(x \\to \\pi\\), \\(h \\to 0\\).",
          "\\(\\sin(\\pi + h) = -\\sin h\\) and \\(\\pi - x = -h\\).",
          "\\(\\lim_{h \\to 0}\\dfrac{-\\sin h}{-h} = \\lim_{h \\to 0}\\dfrac{\\sin h}{h} = 1\\).",
          "Continuity needs this limit to equal \\(f(\\pi) = k\\).",
        ],
        answer: "\\(k = 1\\)",
      },
      selfCheckExample: {
        prompt:
          "Find k so that \\(f(x) = \\dfrac{x^3 - 8}{x - 2}\\) for \\(x \\ne 2\\), with \\(f(2) = k\\), is continuous at \\(x = 2\\).",
        steps: ["For \\(x \\ne 2\\), \\(f(x) = x^2 + 2x + 4\\), which tends to \\(4 + 4 + 4\\)."],
        answer: "\\(k = 12\\)",
      },
      practiceSet: [
        {
          prompt:
            "Find k so that \\(f(x) = \\dfrac{\\tan 2x}{5x}\\) for \\(x \\ne 0\\), with \\(f(0) = k\\), is continuous at \\(x = 0\\). Use \\(\\lim_{h \\to 0}\\dfrac{\\tan h}{h} = 1\\).",
          answer: "\\(\\dfrac{\\tan 2x}{5x} = \\dfrac{2}{5}\\cdot\\dfrac{\\tan 2x}{2x}\\), so \\(k = \\dfrac{2}{5}\\)",
        },
        {
          prompt:
            "Find k so that \\(f(x) = \\dfrac{1 - \\cos 4x}{8x^2}\\) for \\(x \\ne 0\\), with \\(f(0) = k\\), is continuous at \\(x = 0\\). Use \\(1 - \\cos 4x = 2\\sin^2 2x\\).",
          answer: "\\(\\dfrac{2\\sin^2 2x}{8x^2} = \\dfrac{1}{4}\\left(\\dfrac{\\sin 2x}{x}\\right)^2 \\to \\dfrac{1}{4}\\cdot 4\\), so \\(k = 1\\)",
        },
      ],
      pyqExampleId: "66c916b7-7faa-4357-8fcb-d450c6ed5590",
      traps: [
        {
          title: "Putting the point straight in",
          body: "When the formula gives \\(\\dfrac{0}{0}\\) at the point, that is not a value and not a reason to say 'not continuous'. Find the limit, then set it equal to the given value.",
        },
        {
          title: "A sign lost in the shift",
          body: "After putting \\(x = c + h\\), both the top and the bottom may pick up a minus sign. Write each one in h on its own line; the two minus signs cancel only if you have written both.",
        },
      ],
    },
  ],
};
