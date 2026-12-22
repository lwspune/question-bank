import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_IN_PARTICULAR_NOTE: SubtopicNote = {
  subtopicName: "Integrals of Some Particular Functions",
  title: "The Special Standard Integrals",
  oneLineDefinition:
    "Six quotient forms built on x² − a², a² − x² and x² + a², and three square-root forms: learn each exactly, with its constant in front and the order inside the log.",
  whyItMatters:
    "3 questions, all match-the-column questions of seven pairs, one mark a pair: 2024, 2025 and 2026. Each pairs these formulas with near copies, (x − a)/(x + a) against (a + x)/(a − x) and a plus against a minus. 2024 and 2025 also slipped in an inverse trigonometric item: the simplest form of cot⁻¹(1/√(x² − 1)) and of tan⁻¹(1/√(x² − 1)) for x > 1.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmin-quotients",
      name: "The quotient forms with x² − a², a² − x² and x² + a²",
      intuition:
        "Each form comes from partial fractions or from a known inverse trigonometric derivative. The mistakes are in the details, not the method: 1/(2a) or 1/a in front, and which way round the fraction inside the log goes.",
      definition:
        "- \\(\\int \\dfrac{dx}{x^2 - a^2} = \\dfrac{1}{2a}\\log\\left|\\dfrac{x - a}{x + a}\\right| + C\\)\n" +
        "- \\(\\int \\dfrac{dx}{a^2 - x^2} = \\dfrac{1}{2a}\\log\\left|\\dfrac{a + x}{a - x}\\right| + C\\)\n" +
        "- \\(\\int \\dfrac{dx}{x^2 + a^2} = \\dfrac{1}{a}\\tan^{-1}\\dfrac{x}{a} + C\\)\n" +
        "- \\(\\int \\dfrac{dx}{\\sqrt{x^2 - a^2}} = \\log\\left|x + \\sqrt{x^2 - a^2}\\right| + C\\)\n" +
        "- \\(\\int \\dfrac{dx}{\\sqrt{a^2 - x^2}} = \\sin^{-1}\\dfrac{x}{a} + C\\)\n" +
        "- \\(\\int \\dfrac{dx}{\\sqrt{x^2 + a^2}} = \\log\\left|x + \\sqrt{x^2 + a^2}\\right| + C\\)\n" +
        "- With \\(px^2 + q\\), take p out first; with \\(ax^2 + bx + c\\), complete the square.",
      formula: {
        label: "The two log forms",
        latex:
          "\\int \\frac{dx}{x^2 - a^2} = \\frac{1}{2a}\\log\\left|\\frac{x - a}{x + a}\\right| + C, \\qquad \\int \\frac{dx}{a^2 - x^2} = \\frac{1}{2a}\\log\\left|\\frac{a + x}{a - x}\\right| + C",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\dfrac{dx}{25 - 4x^2}\\).",
        steps: [
          "Take 4 out: \\(\\dfrac{1}{4}\\int \\dfrac{dx}{\\frac{25}{4} - x^2}\\), so \\(a = \\dfrac{5}{2}\\).",
          "Use the \\(a^2 - x^2\\) form: \\(\\dfrac{1}{4} \\cdot \\dfrac{1}{2 \\cdot \\frac{5}{2}}\\log\\left|\\dfrac{\\frac{5}{2} + x}{\\frac{5}{2} - x}\\right|\\).",
          "Clear the halves inside the log: \\(\\dfrac{1}{20}\\log\\left|\\dfrac{5 + 2x}{5 - 2x}\\right|\\).",
        ],
        answer: "\\(\\dfrac{1}{20}\\log\\left|\\dfrac{5 + 2x}{5 - 2x}\\right| + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\dfrac{dx}{\\sqrt{x^2 - 16}}\\).",
        steps: ["This is \\(\\dfrac{1}{\\sqrt{x^2 - a^2}}\\) with \\(a = 4\\)."],
        answer: "\\(\\log\\left|x + \\sqrt{x^2 - 16}\\right| + C\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\int \\dfrac{dx}{x^2 + 6x + 13}\\).",
          answer: "\\(\\dfrac{1}{2}\\tan^{-1}\\dfrac{x + 3}{2} + C\\)",
        },
        {
          prompt: "Find \\(\\int \\dfrac{dx}{\\sqrt{4 - 9x^2}}\\).",
          answer: "\\(\\dfrac{1}{3}\\sin^{-1}\\dfrac{3x}{2} + C\\)",
        },
      ],
      pyqExampleId: "d5499e62-d153-437a-aab5-74faa4d3c761",
      traps: [
        {
          title: "Which way round inside the log",
          body: "For \\(x^2 - a^2\\) the log holds \\(\\dfrac{x - a}{x + a}\\); for \\(a^2 - x^2\\) it holds \\(\\dfrac{a + x}{a - x}\\). The match columns print both, so read the denominator before you pick.",
        },
        {
          title: "1/(2a), not 1/a",
          body: "The log forms have \\(\\dfrac{1}{2a}\\) in front; only the \\(\\tan^{-1}\\) form has \\(\\dfrac{1}{a}\\). For \\(\\int \\dfrac{dx}{x^2 - 49}\\) the factor in front is \\(\\dfrac{1}{14}\\).",
        },
        {
          title: "a is the square root",
          body: "In \\(\\int \\dfrac{dx}{x^2 + 36}\\), a is 6, not 36: the answer is \\(\\dfrac{1}{6}\\tan^{-1}\\dfrac{x}{6} + C\\).",
        },
        {
          title: "One over a root is not sec⁻¹x",
          body: "\\(\\int \\dfrac{dx}{\\sqrt{x^2 - a^2}}\\) is a log, \\(\\log\\left|x + \\sqrt{x^2 - a^2}\\right| + C\\). A \\(\\sec^{-1}x\\) in the same column belongs to the inverse trigonometric item, which has no + c.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmin-roots",
      name: "The square-root forms √(x² − a²), √(x² + a²) and √(a² − x²)",
      intuition:
        "NCERT gets these three by integrating by parts with 1 as the second function. Every answer starts with x/2 times the root, then adds or takes away a²/2 times a log, or adds a²/2 times sin⁻¹. Only the sign and the last function change.",
      definition:
        "- \\(\\int \\sqrt{x^2 - a^2}\\,dx = \\dfrac{x}{2}\\sqrt{x^2 - a^2} - \\dfrac{a^2}{2}\\log\\left|x + \\sqrt{x^2 - a^2}\\right| + C\\)\n" +
        "- \\(\\int \\sqrt{x^2 + a^2}\\,dx = \\dfrac{x}{2}\\sqrt{x^2 + a^2} + \\dfrac{a^2}{2}\\log\\left|x + \\sqrt{x^2 + a^2}\\right| + C\\)\n" +
        "- \\(\\int \\sqrt{a^2 - x^2}\\,dx = \\dfrac{x}{2}\\sqrt{a^2 - x^2} + \\dfrac{a^2}{2}\\sin^{-1}\\dfrac{x}{a} + C\\)\n" +
        "- For \\(x^2 \\pm a^2\\), the sign before \\(\\dfrac{a^2}{2}\\) copies the sign inside the root; \\(a^2 - x^2\\) takes \\(\\sin^{-1}\\), not a log.\n" +
        "- For \\(\\sqrt{ax^2 + bx + c}\\), complete the square first.",
      formula: {
        label: "The root of a² − x²",
        latex: "\\int \\sqrt{a^2 - x^2}\\,dx = \\frac{x}{2}\\sqrt{a^2 - x^2} + \\frac{a^2}{2}\\sin^{-1}\\frac{x}{a} + C",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\sqrt{4x^2 + 9}\\,dx\\).",
        steps: [
          "Take 2 out: \\(\\sqrt{4x^2 + 9} = 2\\sqrt{x^2 + \\frac{9}{4}}\\), so \\(a = \\dfrac{3}{2}\\) and \\(\\dfrac{a^2}{2} = \\dfrac{9}{8}\\).",
          "\\(2\\left[\\dfrac{x}{2}\\sqrt{x^2 + \\frac{9}{4}} + \\dfrac{9}{8}\\log\\left|x + \\sqrt{x^2 + \\frac{9}{4}}\\right|\\right]\\).",
          "Tidy: \\(x\\sqrt{x^2 + \\frac{9}{4}} = \\dfrac{x}{2}\\sqrt{4x^2 + 9}\\), and \\(\\log\\left|x + \\sqrt{x^2 + \\frac{9}{4}}\\right| = \\log\\left|2x + \\sqrt{4x^2 + 9}\\right| - \\log 2\\); the constant \\(\\log 2\\) joins C.",
        ],
        answer: "\\(\\dfrac{x}{2}\\sqrt{4x^2 + 9} + \\dfrac{9}{4}\\log\\left|2x + \\sqrt{4x^2 + 9}\\right| + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\sqrt{36 - x^2}\\,dx\\).",
        steps: ["Here \\(a = 6\\), so \\(\\dfrac{a^2}{2} = 18\\)."],
        answer: "\\(\\dfrac{x}{2}\\sqrt{36 - x^2} + 18\\sin^{-1}\\dfrac{x}{6} + C\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\int \\sqrt{x^2 + 2x + 5}\\,dx\\).",
          answer:
            "\\(\\dfrac{x + 1}{2}\\sqrt{x^2 + 2x + 5} + 2\\log\\left|x + 1 + \\sqrt{x^2 + 2x + 5}\\right| + C\\)",
        },
        {
          prompt: "Find \\(\\int \\sqrt{1 - 4x^2}\\,dx\\).",
          answer: "\\(\\dfrac{x}{2}\\sqrt{1 - 4x^2} + \\dfrac{1}{4}\\sin^{-1}2x + C\\)",
        },
      ],
      pyqExampleId: "db392095-dd26-46c1-9ecf-4b2a74744bef",
      traps: [
        {
          title: "The sign before a²/2",
          body: "\\(\\sqrt{x^2 - a^2}\\) takes \\(-\\dfrac{a^2}{2}\\log\\); \\(\\sqrt{x^2 + a^2}\\) takes \\(+\\dfrac{a^2}{2}\\log\\). The column prints both, so match the sign inside the root.",
        },
        {
          title: "The root, or one over the root",
          body: "\\(\\int \\sqrt{x^2 + a^2}\\,dx\\) has two terms; \\(\\int \\dfrac{dx}{\\sqrt{x^2 + a^2}}\\) is the single log \\(\\log\\left|x + \\sqrt{x^2 + a^2}\\right| + C\\). Check whether the root is on top or underneath.",
        },
        {
          title: "Put the number in",
          body: "In \\(\\int \\sqrt{x^2 - 49}\\,dx\\), a is 7 and \\(\\dfrac{a^2}{2} = \\dfrac{49}{2}\\). The answer carries the numbers, not the letter a.",
        },
      ],
    },
  ],
};
