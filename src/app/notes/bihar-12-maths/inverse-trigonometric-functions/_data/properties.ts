import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_IT_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Properties of Inverse Trigonometric Functions",
  title: "Properties of Inverse Trigonometric Functions",
  oneLineDefinition:
    "A short list of identities, the complementary pairs, the tan⁻¹ addition formula and the double angle forms, turns sums of inverse functions into one angle.",
  whyItMatters:
    "32 questions, the most in this chapter: 9 in 2023, 7 in 2024, 8 in 2025 and 8 in 2026, with 20 MCQs, 8 two-mark answers and 4 five-mark answers, one 5-mark proof every year. Twelve use the complementary pairs (mostly sin⁻¹x + cos⁻¹x = π/2 and tan⁻¹x + cot⁻¹x = π/2), reciprocals or negative inputs. Nine use the tan⁻¹ addition formula, including tan⁻¹1 + tan⁻¹2 + tan⁻¹3 = π (2026) and tan⁻¹2 + tan⁻¹3 = 3π/4 the same year.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmit-complement",
      name: "Complementary pairs, reciprocals and negatives",
      intuition:
        "In a right triangle the two acute angles add to a right angle, and the sine of one is the cosine of the other. So sin⁻¹x and cos⁻¹x of the same number always add to π/2, and the same holds for tan with cot and sec with cosec.",
      definition:
        "- \\(\\sin^{-1}x + \\cos^{-1}x = \\dfrac{\\pi}{2}\\) for \\(|x| \\le 1\\).\n" +
        "- \\(\\tan^{-1}x + \\cot^{-1}x = \\dfrac{\\pi}{2}\\) for every real x.\n" +
        "- \\(\\sec^{-1}x + \\operatorname{cosec}^{-1}x = \\dfrac{\\pi}{2}\\) for \\(|x| \\ge 1\\).\n" +
        "- Reciprocals: \\(\\operatorname{cosec}^{-1}x = \\sin^{-1}\\dfrac{1}{x}\\), \\(\\sec^{-1}x = \\cos^{-1}\\dfrac{1}{x}\\) for \\(|x| \\ge 1\\); \\(\\cot^{-1}x = \\tan^{-1}\\dfrac{1}{x}\\) for \\(x > 0\\).\n" +
        "- Negatives: \\(\\sin^{-1}(-x) = -\\sin^{-1}x\\), \\(\\tan^{-1}(-x) = -\\tan^{-1}x\\).\n" +
        "- So any expression containing \\(\\tan^{-1}x + \\cot^{-1}x\\) is a trig ratio of \\(\\dfrac{\\pi}{2}\\), or of a fraction of it.",
      formula: {
        label: "Complementary pairs",
        latex: "\\sin^{-1}x + \\cos^{-1}x = \\tan^{-1}x + \\cot^{-1}x = \\sec^{-1}x + \\operatorname{cosec}^{-1}x = \\frac{\\pi}{2}",
      },
      authoredExample: {
        prompt: "Solve \\(\\tan^{-1}x - \\cot^{-1}x = \\dfrac{\\pi}{6}\\).",
        steps: [
          "Replace \\(\\cot^{-1}x\\) by \\(\\dfrac{\\pi}{2} - \\tan^{-1}x\\): \\(2\\tan^{-1}x - \\dfrac{\\pi}{2} = \\dfrac{\\pi}{6}\\).",
          "So \\(\\tan^{-1}x = \\dfrac{\\pi}{3}\\).",
        ],
        answer: "\\(x = \\sqrt{3}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\sec^{-1}2 + \\operatorname{cosec}^{-1}2\\).",
        steps: ["It is a complementary pair."],
        answer: "\\(\\dfrac{\\pi}{2}\\)",
      },
      practiceSet: [
        { prompt: "Solve \\(\\cos^{-1}x = \\sin^{-1}x\\).", answer: "\\(x = \\dfrac{1}{\\sqrt{2}}\\)" },
        { prompt: "For \\(x > 0\\), write \\(\\cot^{-1}\\dfrac{1}{x}\\) using tan⁻¹.", answer: "\\(\\tan^{-1}x\\)" },
        { prompt: "Find \\(\\cos\\left(\\sin^{-1}\\dfrac{2}{7} + \\cos^{-1}\\dfrac{2}{7}\\right)\\).", answer: "0" },
      ],
      pyqExampleId: "23d6fabd-5722-494b-9f63-369acd2f136a",
      traps: [
        {
          title: "Pairing the wrong functions",
          body: "\\(\\cot^{-1}x = \\dfrac{\\pi}{2} - \\tan^{-1}x\\), and \\(\\cos^{-1}x = \\dfrac{\\pi}{2} - \\sin^{-1}x\\). The options pair cos⁻¹ with cot⁻¹ and sec⁻¹ to tempt you.",
        },
        {
          title: "Inverting the reciprocal",
          body: "\\(\\operatorname{cosec}^{-1}x = \\sin^{-1}\\dfrac{1}{x}\\), not \\(\\sin^{-1}x\\). The reciprocal goes inside, on the input.",
        },
        {
          title: "Assuming x is positive",
          body: "\\(\\tan^{-1}x + \\tan^{-1}\\dfrac{1}{x} = \\dfrac{\\pi}{2}\\) only for \\(x > 0\\); for \\(x < 0\\) it is \\(-\\dfrac{\\pi}{2}\\). The pair that always gives \\(\\dfrac{\\pi}{2}\\) is \\(\\tan^{-1}x + \\cot^{-1}x\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmit-tansum",
      name: "The tan⁻¹ addition formula",
      intuition:
        "This is tan(A + B) read backwards. Two tan⁻¹ terms combine into one whose input is (x + y)/(1 − xy), and the right side often simplifies to 1, giving π/4.",
      definition:
        "- \\(\\tan^{-1}x + \\tan^{-1}y = \\tan^{-1}\\dfrac{x + y}{1 - xy}\\) when \\(xy < 1\\).\n" +
        "- When \\(x, y > 0\\) and \\(xy > 1\\): \\(\\tan^{-1}x + \\tan^{-1}y = \\pi + \\tan^{-1}\\dfrac{x + y}{1 - xy}\\).\n" +
        "- \\(\\tan^{-1}x - \\tan^{-1}y = \\tan^{-1}\\dfrac{x - y}{1 + xy}\\) when \\(xy > -1\\).\n" +
        "- Change cot⁻¹ of a positive number to tan⁻¹ first: \\(\\cot^{-1}3 = \\tan^{-1}\\dfrac{1}{3}\\).\n" +
        "- Proof: put \\(x = \\tan A\\), \\(y = \\tan B\\) and use \\(\\tan(A + B) = \\dfrac{\\tan A + \\tan B}{1 - \\tan A\\tan B}\\).",
      formula: {
        label: "Sum and difference",
        latex: "\\tan^{-1}x \\pm \\tan^{-1}y = \\tan^{-1}\\frac{x \\pm y}{1 \\mp xy}",
      },
      authoredExample: {
        prompt: "Find \\(\\tan^{-1}\\dfrac{5}{6} + \\tan^{-1}\\dfrac{1}{11}\\).",
        steps: [
          "\\(xy = \\dfrac{5}{66} < 1\\), so the plain formula applies.",
          "\\(\\dfrac{x + y}{1 - xy} = \\dfrac{\\frac{55 + 6}{66}}{\\frac{66 - 5}{66}} = \\dfrac{61}{61} = 1\\).",
        ],
        answer: "\\(\\tan^{-1}1 = \\dfrac{\\pi}{4}\\)",
      },
      selfCheckExample: {
        prompt: "Write \\(\\tan^{-1}3 - \\tan^{-1}2\\) as one tan⁻¹.",
        steps: ["\\(\\dfrac{3 - 2}{1 + 6}\\)."],
        answer: "\\(\\tan^{-1}\\dfrac{1}{7}\\)",
      },
      practiceSet: [
        { prompt: "Write \\(\\tan^{-1}\\dfrac{1}{5} + \\tan^{-1}\\dfrac{1}{8}\\) as one tan⁻¹.", answer: "\\(\\tan^{-1}\\dfrac{1}{3}\\)" },
        { prompt: "Solve \\(\\tan^{-1}2x + \\tan^{-1}3x = \\dfrac{\\pi}{4}\\).", answer: "\\(x = \\dfrac{1}{6}\\) (\\(x = -1\\) makes the left side negative)" },
      ],
      pyqExampleId: "2f2ead1f-9916-420c-bd94-1a88e3adc8b6",
      traps: [
        {
          title: "Missing the π when xy > 1",
          body: "\\(\\tan^{-1}2 + \\tan^{-1}3\\): the formula gives \\(\\tan^{-1}(-1) = -\\dfrac{\\pi}{4}\\), but two positive angles cannot add to a negative one. Since \\(xy = 6 > 1\\), add \\(\\pi\\): the answer is \\(\\dfrac{3\\pi}{4}\\).",
        },
        {
          title: "Adding the inputs",
          body: "\\(\\tan^{-1}x + \\tan^{-1}y\\) is not \\(\\tan^{-1}(x + y)\\). The \\(1 - xy\\) below is the whole point of the formula.",
        },
        {
          title: "The sign in the denominator",
          body: "Sum: \\(1 - xy\\). Difference: \\(1 + xy\\). The denominator's sign is always the opposite of the numerator's.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmit-double",
      name: "Double angle forms",
      intuition:
        "Each double angle formula of trigonometry gives a matching identity: 2tan⁻¹x can be written with tan⁻¹, sin⁻¹ or cos⁻¹, depending on which double angle formula for tan θ you use.",
      definition:
        "- \\(2\\tan^{-1}x = \\tan^{-1}\\dfrac{2x}{1 - x^2}\\) for \\(|x| < 1\\).\n" +
        "- \\(2\\tan^{-1}x = \\sin^{-1}\\dfrac{2x}{1 + x^2}\\) for \\(|x| \\le 1\\).\n" +
        "- \\(2\\tan^{-1}x = \\cos^{-1}\\dfrac{1 - x^2}{1 + x^2}\\) for \\(x \\ge 0\\).\n" +
        "- \\(2\\cos^{-1}x = \\cos^{-1}(2x^2 - 1)\\) for \\(0 \\le x \\le 1\\); \\(2\\sin^{-1}x = \\sin^{-1}\\left(2x\\sqrt{1 - x^2}\\right)\\) for \\(|x| \\le \\dfrac{1}{\\sqrt{2}}\\).\n" +
        "- \\(3\\sin^{-1}x = \\sin^{-1}(3x - 4x^3)\\) for \\(|x| \\le \\dfrac{1}{2}\\).",
      formula: {
        label: "Forms of 2 tan⁻¹ x",
        latex: "2\\tan^{-1}x = \\tan^{-1}\\frac{2x}{1 - x^2} = \\sin^{-1}\\frac{2x}{1 + x^2} = \\cos^{-1}\\frac{1 - x^2}{1 + x^2}",
      },
      authoredExample: {
        prompt: "Find \\(\\sin\\left(2\\tan^{-1}\\dfrac{1}{2}\\right)\\).",
        steps: [
          "Use the sin⁻¹ form: \\(2\\tan^{-1}\\dfrac{1}{2} = \\sin^{-1}\\dfrac{2 \\cdot \\frac{1}{2}}{1 + \\frac{1}{4}} = \\sin^{-1}\\dfrac{4}{5}\\).",
          "Then \\(\\sin\\left(\\sin^{-1}\\dfrac{4}{5}\\right) = \\dfrac{4}{5}\\).",
        ],
        answer: "\\(\\dfrac{4}{5}\\)",
      },
      selfCheckExample: {
        prompt: "Write \\(2\\cos^{-1}\\dfrac{1}{2}\\) as a single cos⁻¹ and find its value.",
        steps: ["\\(2x^2 - 1 = \\dfrac{1}{2} - 1\\)."],
        answer: "\\(\\cos^{-1}\\left(-\\dfrac{1}{2}\\right) = \\dfrac{2\\pi}{3}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(3\\sin^{-1}\\dfrac{1}{2}\\) using the triple angle form.", answer: "\\(\\sin^{-1}1 = \\dfrac{\\pi}{2}\\)" },
        { prompt: "Find \\(\\tan\\left(2\\tan^{-1}\\dfrac{1}{5}\\right)\\).", answer: "\\(\\dfrac{5}{12}\\)" },
      ],
      pyqExampleId: "febbe8e6-9f5a-4cbc-923b-acc8752225f2",
      traps: [
        {
          title: "Doubling the input",
          body: "\\(2\\tan^{-1}x\\) is not \\(\\tan^{-1}2x\\). That is a printed wrong option every time this identity is asked.",
        },
        {
          title: "Mixing up the denominators",
          body: "The tan⁻¹ form has \\(1 - x^2\\) below; the sin⁻¹ form has \\(1 + x^2\\). \\(\\tan^{-1}\\dfrac{2x}{1 + x^2}\\) is a wrong option.",
        },
        {
          title: "Inverting the fraction",
          body: "\\(2\\tan^{-1}\\dfrac{1}{3} = \\tan^{-1}\\dfrac{2/3}{8/9} = \\tan^{-1}\\dfrac{3}{4}\\). Dividing the wrong way gives \\(\\dfrac{4}{3}\\), also printed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmit-substitute",
      name: "Simplifying by substitution",
      intuition:
        "When an expression looks like a trig identity in disguise, rename the variable as a trig function. The square roots collapse, and tan⁻¹(tan θ) or sin⁻¹(sin θ) leaves just θ.",
      definition:
        "- \\(\\sqrt{1 + x^2}\\): put \\(x = \\tan\\theta\\). \\(\\sqrt{1 - x^2}\\): put \\(x = \\sin\\theta\\) or \\(\\cos\\theta\\). \\(\\dfrac{1 - \\cos 2x}{1 + \\cos 2x} = \\tan^2 x\\).\n" +
        "- Simplify with half angle forms: \\(1 - \\cos\\theta = 2\\sin^2\\dfrac{\\theta}{2}\\), \\(\\sin\\theta = 2\\sin\\dfrac{\\theta}{2}\\cos\\dfrac{\\theta}{2}\\).\n" +
        "- Check that the final angle lies in the principal range; if not, the answer depends on the interval of x.\n" +
        "- Sums of sin⁻¹: \\(\\sin^{-1}x + \\sin^{-1}y = \\sin^{-1}\\left(x\\sqrt{1 - y^2} + y\\sqrt{1 - x^2}\\right)\\), when the sum stays in range.",
      formula: {
        label: "Sum of two sin⁻¹",
        latex: "\\sin^{-1}x + \\sin^{-1}y = \\sin^{-1}\\left(x\\sqrt{1 - y^2} + y\\sqrt{1 - x^2}\\right)",
      },
      authoredExample: {
        prompt: "Write \\(\\tan^{-1}\\dfrac{\\cos x - \\sin x}{\\cos x + \\sin x}\\) in the simplest form, for \\(-\\dfrac{\\pi}{4} < x < \\dfrac{3\\pi}{4}\\).",
        steps: [
          "Divide top and bottom by \\(\\cos x\\): \\(\\dfrac{1 - \\tan x}{1 + \\tan x} = \\tan\\left(\\dfrac{\\pi}{4} - x\\right)\\).",
          "For these x, \\(\\dfrac{\\pi}{4} - x\\) lies in \\(\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)\\), so tan⁻¹ undoes tan.",
        ],
        answer: "\\(\\dfrac{\\pi}{4} - x\\)",
      },
      selfCheckExample: {
        prompt: "Simplify \\(\\tan^{-1}\\dfrac{x}{\\sqrt{1 - x^2}}\\) for \\(|x| < 1\\).",
        steps: ["Put \\(x = \\sin\\theta\\): the fraction is \\(\\tan\\theta\\)."],
        answer: "\\(\\sin^{-1}x\\)",
      },
      practiceSet: [
        { prompt: "Write \\(\\sin^{-1}\\dfrac{3}{5} + \\sin^{-1}\\dfrac{8}{17}\\) as one sin⁻¹.", answer: "\\(\\sin^{-1}\\dfrac{77}{85}\\)" },
        { prompt: "Simplify \\(\\tan^{-1}\\sqrt{\\dfrac{1 - \\cos x}{1 + \\cos x}}\\) for \\(0 < x < \\pi\\).", answer: "\\(\\dfrac{x}{2}\\)" },
      ],
      pyqExampleId: "0b8e9d9c-e2a7-4ed8-9afa-9653f04d81bc",
      traps: [
        {
          title: "Wrong signs under the root",
          body: "\\(\\sin^{-1}x + \\sin^{-1}y\\) has \\(\\sqrt{1 - y^2}\\) and \\(\\sqrt{1 - x^2}\\), each root paired with the other letter. The options swap in \\(1 + y^2\\) or a minus between the terms.",
        },
        {
          title: "Ignoring the interval",
          body: "\\(\\tan^{-1}\\sqrt{\\dfrac{1 - \\cos 2x}{1 + \\cos 2x}} = \\tan^{-1}|\\tan x|\\). It is x only for \\(0 < x < \\dfrac{\\pi}{2}\\); for \\(\\dfrac{\\pi}{2} < x < \\pi\\) it is \\(\\pi - x\\).",
        },
      ],
    },
  ],
};
