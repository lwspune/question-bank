import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_IT_IDENTITIES_NOTE: SubtopicNote = {
  subtopicName: "Properties of Inverse Trigonometric Functions",
  title: "Properties of Inverse Trigonometric Functions",
  oneLineDefinition:
    "An inverse function cancels its own ratio inside the principal branch, and a well chosen substitution turns a long expression into that cancelling form, which proves an identity or gives its simplest form.",
  whyItMatters:
    "9 questions, the most in this chapter: 4 in 2023, 1 in 2024, 2 in 2025 and 2 in 2026. Six are written proofs or simplifications and three are one-mark parts. The 2023 paper asked old-syllabus identities: sin⁻¹x + cos⁻¹x = π/2, sin⁻¹(−x) = −sin⁻¹x, sec⁻¹x + cosec⁻¹x and the tan⁻¹ sum. Since 2024 every proof is from the present book: tan⁻¹√x = ½ cos⁻¹((1 − x)/(1 + x)) in 2024, 3 cos⁻¹x = cos⁻¹(4x³ − 3x) in 2025, and sin⁻¹(2x√(1 − x²)) = 2 sin⁻¹x in 2026, with a simplest form question as its OR.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmit-undoproof",
      name: "Proving an identity by substitution",
      intuition:
        "Expressions like 4x³ − 3x or 2x√(1 − x²) are a triple or double angle formula in disguise. Put x equal to a trigonometric ratio of θ, the expression becomes a single ratio of 2θ or 3θ, and the outer inverse cancels it, as long as that angle lies in the branch.",
      definition:
        "- **The cancelling rule:** \\(\\sin(\\sin^{-1}x) = x\\) for \\(x \\in [-1, 1]\\), and \\(\\sin^{-1}(\\sin\\theta) = \\theta\\) for \\(\\theta \\in \\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]\\). The other functions follow the same rule with their own branches.\n" +
        "- Step 1: put \\(x = \\sin\\theta\\) when \\(\\sqrt{1 - x^2}\\) or \\(3x - 4x^3\\) appears, \\(x = \\cos\\theta\\) for \\(4x^3 - 3x\\) or \\(2x^2 - 1\\), \\(x = \\tan\\theta\\) for \\(\\dfrac{1 - x}{1 + x}\\) or \\(1 + x^2\\), and \\(x = \\tan^2\\theta\\) for \\(\\sqrt{x}\\) beside \\(\\dfrac{1 - x}{1 + x}\\).\n" +
        "- Step 2: from the interval given for x, write the interval of \\(\\theta\\).\n" +
        "- Step 3: use a double or triple angle formula to write the expression as one ratio of \\(2\\theta\\) or \\(3\\theta\\).\n" +
        "- Step 4: show that \\(2\\theta\\) or \\(3\\theta\\) lies in the branch of the outer inverse function, so the inverse cancels.\n" +
        "- Step 5: write \\(\\theta\\) back in terms of x and compare the two sides.",
      formula: {
        label: "The cancelling rule",
        latex: "\\cos^{-1}(\\cos\\theta) = \\theta \\;\\text{ for }\\; 0 \\le \\theta \\le \\pi,\\qquad \\tan^{-1}(\\tan\\theta) = \\theta \\;\\text{ for }\\; -\\frac{\\pi}{2} < \\theta < \\frac{\\pi}{2}",
      },
      authoredExample: {
        prompt: "Prove that \\(\\tan^{-1}\\dfrac{1 - x}{1 + x} = \\dfrac{\\pi}{4} - \\tan^{-1}x\\) for \\(x > -1\\).",
        steps: [
          "Let \\(x = \\tan\\theta\\), so \\(\\theta = \\tan^{-1}x\\). For \\(x > -1\\), \\(-\\dfrac{\\pi}{4} < \\theta < \\dfrac{\\pi}{2}\\).",
          "\\(\\dfrac{1 - x}{1 + x} = \\dfrac{1 - \\tan\\theta}{1 + \\tan\\theta} = \\tan\\left(\\dfrac{\\pi}{4} - \\theta\\right)\\), using \\(\\tan\\dfrac{\\pi}{4} = 1\\).",
          "From the interval of \\(\\theta\\), \\(-\\dfrac{\\pi}{4} < \\dfrac{\\pi}{4} - \\theta < \\dfrac{\\pi}{2}\\), which lies inside \\(\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)\\).",
          "So \\(\\tan^{-1}\\left(\\tan\\left(\\dfrac{\\pi}{4} - \\theta\\right)\\right) = \\dfrac{\\pi}{4} - \\theta = \\dfrac{\\pi}{4} - \\tan^{-1}x\\).",
        ],
        answer: "\\(\\tan^{-1}\\dfrac{1 - x}{1 + x} = \\dfrac{\\pi}{4} - \\tan^{-1}x\\) for \\(x > -1\\).",
      },
      selfCheckExample: {
        prompt: "If \\(x = \\sin\\theta\\) and \\(-\\dfrac{1}{2} \\le x \\le \\dfrac{1}{2}\\), in which interval does \\(3\\theta\\) lie, and can \\(\\sin^{-1}(\\sin 3\\theta)\\) be replaced by \\(3\\theta\\)?",
        steps: ["\\(-\\dfrac{1}{2} \\le \\sin\\theta \\le \\dfrac{1}{2}\\) gives \\(-\\dfrac{\\pi}{6} \\le \\theta \\le \\dfrac{\\pi}{6}\\)."],
        answer: "\\(-\\dfrac{\\pi}{2} \\le 3\\theta \\le \\dfrac{\\pi}{2}\\), inside the branch of sin⁻¹, so yes.",
      },
      practiceSet: [
        { prompt: "Find \\(\\cos\\left(\\cos^{-1}\\dfrac{2}{7}\\right)\\).", answer: "\\(\\dfrac{2}{7}\\), since \\(\\dfrac{2}{7}\\) lies in \\([-1, 1]\\)." },
        { prompt: "Is \\(\\sin^{-1}\\left(\\sin\\dfrac{2\\pi}{3}\\right)\\) equal to \\(\\dfrac{2\\pi}{3}\\)? If not, find its value.", answer: "No, \\(\\dfrac{2\\pi}{3}\\) is outside \\(\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]\\). \\(\\sin\\dfrac{2\\pi}{3} = \\sin\\dfrac{\\pi}{3}\\), so the value is \\(\\dfrac{\\pi}{3}\\)." },
        { prompt: "Which substitution suits \\(\\sin^{-1}(3x - 4x^3)\\), and what does \\(3x - 4x^3\\) become?", answer: "\\(x = \\sin\\theta\\); then \\(3x - 4x^3 = 3\\sin\\theta - 4\\sin^3\\theta = \\sin 3\\theta\\)." },
      ],
      pyqExampleId: "05237f7d-ffd2-4cc5-b23e-89a36353c942",
      traps: [
        {
          title: "Leaving out the interval step",
          body: "The inverse cancels only when the multiple angle lies in its branch, so a full-marks proof says where \\(\\theta\\) and \\(2\\theta\\) (or \\(3\\theta\\)) lie. In \\(3\\cos^{-1}x\\), the condition \\(x \\ge \\dfrac{1}{2}\\) is what keeps \\(3\\theta\\) at most \\(\\pi\\).",
        },
        {
          title: "Cancelling outside the domain",
          body: "\\(\\sin(\\sin^{-1}x) = x\\) needs \\(-1 \\le x \\le 1\\): \\(\\sin^{-1}3\\) has no meaning. And \\(\\sin^{-1}(\\sin\\theta) = \\theta\\) needs \\(\\theta\\) in \\(\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]\\).",
        },
        {
          title: "Putting x = tan θ for a root of x",
          body: "When \\(\\sqrt{x}\\) sits beside \\(\\dfrac{1 - x}{1 + x}\\), put \\(x = \\tan^2\\theta\\). Then \\(\\sqrt{x} = \\tan\\theta\\) and \\(\\dfrac{1 - \\tan^2\\theta}{1 + \\tan^2\\theta} = \\cos 2\\theta\\). With \\(x = \\tan\\theta\\) neither side simplifies.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmit-simplest",
      name: "Writing an expression in the simplest form",
      intuition:
        "A simplest form question hides one trigonometric ratio of one angle inside a fraction. Divide through, or use a half angle formula, until the fraction is a single tan of some angle; then tan⁻¹ hands back that angle.",
      definition:
        "- Divide the top and bottom by \\(\\cos x\\) to bring in \\(\\tan x\\), and use \\(\\dfrac{1 - \\tan x}{1 + \\tan x} = \\tan\\left(\\dfrac{\\pi}{4} - x\\right)\\) or \\(\\dfrac{1 + \\tan x}{1 - \\tan x} = \\tan\\left(\\dfrac{\\pi}{4} + x\\right)\\).\n" +
        "- Or use the half angle forms \\(1 + \\cos x = 2\\cos^2\\dfrac{x}{2}\\), \\(1 - \\cos x = 2\\sin^2\\dfrac{x}{2}\\) and \\(\\sin x = 2\\sin\\dfrac{x}{2}\\cos\\dfrac{x}{2}\\).\n" +
        "- A root like \\(\\sqrt{x^2 - 1}\\) calls for \\(x = \\sec\\theta\\); the book writes \\(\\cot^{-1}\\dfrac{1}{\\sqrt{x^2 - 1}} = \\sec^{-1}x\\) for \\(x > 1\\) this way.\n" +
        "- Last step: show that the final angle lies in the branch for the given interval of x, then the inverse cancels.",
      formula: {
        label: "Half angle and π/4 forms",
        latex: "\\frac{\\sin x}{1 + \\cos x} = \\tan\\frac{x}{2},\\qquad \\frac{1 - \\tan x}{1 + \\tan x} = \\tan\\left(\\frac{\\pi}{4} - x\\right)",
      },
      authoredExample: {
        prompt: "Write \\(\\tan^{-1}\\left(\\dfrac{\\sin x}{1 + \\cos x}\\right)\\), \\(-\\pi < x < \\pi\\), in the simplest form.",
        steps: [
          "\\(\\sin x = 2\\sin\\dfrac{x}{2}\\cos\\dfrac{x}{2}\\) and \\(1 + \\cos x = 2\\cos^2\\dfrac{x}{2}\\).",
          "So \\(\\dfrac{\\sin x}{1 + \\cos x} = \\dfrac{\\sin\\frac{x}{2}}{\\cos\\frac{x}{2}} = \\tan\\dfrac{x}{2}\\).",
          "For \\(-\\pi < x < \\pi\\), \\(-\\dfrac{\\pi}{2} < \\dfrac{x}{2} < \\dfrac{\\pi}{2}\\), so \\(\\tan^{-1}\\left(\\tan\\dfrac{x}{2}\\right) = \\dfrac{x}{2}\\).",
        ],
        answer: "\\(\\dfrac{x}{2}\\)",
      },
      selfCheckExample: {
        prompt: "Write \\(\\cos^{-1}\\sqrt{1 - x^2}\\), \\(0 \\le x \\le 1\\), in the simplest form.",
        steps: [
          "Put \\(x = \\sin\\theta\\) with \\(0 \\le \\theta \\le \\dfrac{\\pi}{2}\\); then \\(\\sqrt{1 - x^2} = \\cos\\theta\\).",
          "\\(\\theta\\) lies in \\([0, \\pi]\\), so \\(\\cos^{-1}(\\cos\\theta) = \\theta\\).",
        ],
        answer: "\\(\\sin^{-1}x\\)",
      },
      practiceSet: [
        { prompt: "Write \\(\\tan^{-1}\\sqrt{\\dfrac{1 + \\cos x}{1 - \\cos x}}\\), \\(0 < x < \\pi\\), in the simplest form.", answer: "\\(\\tan^{-1}\\left(\\cot\\dfrac{x}{2}\\right) = \\tan^{-1}\\left(\\tan\\left(\\dfrac{\\pi}{2} - \\dfrac{x}{2}\\right)\\right) = \\dfrac{\\pi}{2} - \\dfrac{x}{2}\\)" },
        { prompt: "Write \\(\\sin^{-1}\\dfrac{x}{\\sqrt{1 + x^2}}\\) in the simplest form, for every real x.", answer: "\\(\\tan^{-1}x\\) (put \\(x = \\tan\\theta\\); then \\(\\dfrac{x}{\\sqrt{1 + x^2}} = \\sin\\theta\\))" },
      ],
      pyqExampleId: "c29fe03a-f631-47c7-a883-999a2dc53170",
      traps: [
        {
          title: "No word on the interval",
          body: "\\(\\tan^{-1}(\\tan\\phi) = \\phi\\) only when \\(\\phi\\) lies in \\(\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)\\). The interval printed with the question is there so you can show this; leaving it out of the answer loses a step mark.",
        },
        {
          title: "Swapping the half angle forms",
          body: "\\(1 + \\cos x = 2\\cos^2\\dfrac{x}{2}\\) and \\(1 - \\cos x = 2\\sin^2\\dfrac{x}{2}\\). Swapping them turns \\(\\tan\\dfrac{x}{2}\\) into \\(\\cot\\dfrac{x}{2}\\), and the final angle comes out wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmit-pairs",
      name: "Complementary pairs and negative inputs (old syllabus)",
      intuition:
        "In a right triangle the two acute angles add to a right angle, and the sine of one is the cosine of the other. So sin⁻¹x and cos⁻¹x of the same number always add to π/2. A negative input works like a mirror: sin⁻¹ of −x is the same angle turned below the axis.",
      definition:
        "- **Asked in 2023, not in the present book.** The older NCERT book listed these properties; the present book drops them, and MP's 2024 to 2026 papers did not ask them. Learn the statements and the two short proofs, and give them less time.\n" +
        "- \\(\\sin^{-1}x + \\cos^{-1}x = \\dfrac{\\pi}{2}\\) for \\(x \\in [-1, 1]\\); \\(\\tan^{-1}x + \\cot^{-1}x = \\dfrac{\\pi}{2}\\) for every real x; \\(\\sec^{-1}x + \\operatorname{cosec}^{-1}x = \\dfrac{\\pi}{2}\\) for \\(|x| \\ge 1\\).\n" +
        "- Proof of the first: let \\(\\sin^{-1}x = \\theta\\), with \\(\\theta \\in \\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]\\). Then \\(x = \\sin\\theta = \\cos\\left(\\dfrac{\\pi}{2} - \\theta\\right)\\).\n" +
        "- Since \\(\\dfrac{\\pi}{2} - \\theta\\) lies in \\([0, \\pi]\\), \\(\\cos^{-1}x = \\dfrac{\\pi}{2} - \\theta\\), and adding gives \\(\\dfrac{\\pi}{2}\\).\n" +
        "- Negative inputs: \\(\\sin^{-1}(-x) = -\\sin^{-1}x\\), \\(\\tan^{-1}(-x) = -\\tan^{-1}x\\), \\(\\cos^{-1}(-x) = \\pi - \\cos^{-1}x\\).\n" +
        "- Proof of \\(\\sin^{-1}(-x) = -\\sin^{-1}x\\): let \\(\\sin^{-1}(-x) = \\theta\\), so \\(x = -\\sin\\theta = \\sin(-\\theta)\\); as \\(-\\theta\\) also lies in the branch, \\(\\sin^{-1}x = -\\theta\\).",
      formula: {
        label: "Complementary pairs",
        latex: "\\sin^{-1}x + \\cos^{-1}x = \\tan^{-1}x + \\cot^{-1}x = \\sec^{-1}x + \\operatorname{cosec}^{-1}x = \\frac{\\pi}{2}",
      },
      authoredExample: {
        prompt: "If \\(\\sin^{-1}x = \\dfrac{\\pi}{5}\\), find \\(\\cos^{-1}x\\).",
        steps: [
          "\\(\\sin^{-1}x + \\cos^{-1}x = \\dfrac{\\pi}{2}\\).",
          "\\(\\cos^{-1}x = \\dfrac{\\pi}{2} - \\dfrac{\\pi}{5} = \\dfrac{5\\pi - 2\\pi}{10}\\).",
        ],
        answer: "\\(\\dfrac{3\\pi}{10}\\)",
      },
      selfCheckExample: {
        prompt: "Find the value of \\(\\sin\\left(\\tan^{-1}7 + \\cot^{-1}7\\right)\\).",
        steps: ["The angles are a complementary pair, so they add to \\(\\dfrac{\\pi}{2}\\)."],
        answer: "\\(\\sin\\dfrac{\\pi}{2} = 1\\)",
      },
      practiceSet: [
        { prompt: "If \\(\\cot^{-1}x = \\dfrac{2\\pi}{7}\\), find \\(\\tan^{-1}x\\).", answer: "\\(\\dfrac{\\pi}{2} - \\dfrac{2\\pi}{7} = \\dfrac{3\\pi}{14}\\)" },
        { prompt: "Find the value of \\(\\sin^{-1}\\left(-\\dfrac{2}{9}\\right) + \\sin^{-1}\\dfrac{2}{9}\\).", answer: "0" },
        { prompt: "Find the value of \\(\\cos^{-1}\\left(-\\dfrac{3}{10}\\right) + \\cos^{-1}\\dfrac{3}{10}\\).", answer: "\\(\\pi\\)" },
      ],
      pyqExampleId: "89841145-a462-4f6b-a3c5-3c4446002aae",
      traps: [
        {
          title: "Pairing the wrong functions",
          body: "sin⁻¹ pairs with cos⁻¹, tan⁻¹ with cot⁻¹, and sec⁻¹ with cosec⁻¹. \\(\\sin^{-1}x + \\operatorname{cosec}^{-1}x\\) is not \\(\\dfrac{\\pi}{2}\\).",
        },
        {
          title: "A proof with no branch line",
          body: "The step that says \\(\\dfrac{\\pi}{2} - \\theta\\) lies in \\([0, \\pi]\\) is what allows \\(\\cos^{-1}x = \\dfrac{\\pi}{2} - \\theta\\). Without it the proof has a gap and loses its mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmit-addition",
      name: "The tan⁻¹ sum formula (old syllabus)",
      intuition:
        "This is the formula for tan(A + B) read backwards. Two tan⁻¹ terms join into one, and the denominator 1 − xy is the part a hurried student forgets.",
      definition:
        "- **Asked in 2023 as a true or false item; the present NCERT book drops it.** Give it less time, but know it well enough to say why a statement is false.\n" +
        "- \\(\\tan^{-1}x + \\tan^{-1}y = \\tan^{-1}\\dfrac{x + y}{1 - xy}\\) when \\(xy < 1\\).\n" +
        "- \\(\\tan^{-1}x - \\tan^{-1}y = \\tan^{-1}\\dfrac{x - y}{1 + xy}\\) when \\(xy > -1\\).\n" +
        "- Where it comes from: put \\(x = \\tan A\\), \\(y = \\tan B\\) and use \\(\\tan(A + B) = \\dfrac{\\tan A + \\tan B}{1 - \\tan A\\tan B}\\).\n" +
        "- For a true or false item, work out the correct single tan⁻¹ and compare it with the one printed.",
      formula: {
        label: "Sum and difference",
        latex: "\\tan^{-1}x \\pm \\tan^{-1}y = \\tan^{-1}\\frac{x \\pm y}{1 \\mp xy}",
      },
      authoredExample: {
        prompt: "Write \\(\\tan^{-1}\\dfrac{1}{7} + \\tan^{-1}\\dfrac{1}{13}\\) as one tan⁻¹.",
        steps: [
          "\\(xy = \\dfrac{1}{91} < 1\\), so the sum formula applies.",
          "\\(x + y = \\dfrac{13 + 7}{91} = \\dfrac{20}{91}\\) and \\(1 - xy = \\dfrac{90}{91}\\).",
          "\\(\\dfrac{x + y}{1 - xy} = \\dfrac{20}{90} = \\dfrac{2}{9}\\).",
        ],
        answer: "\\(\\tan^{-1}\\dfrac{2}{9}\\)",
      },
      selfCheckExample: {
        prompt: "Write \\(\\tan^{-1}2 - \\tan^{-1}1\\) as one tan⁻¹.",
        steps: ["\\(\\dfrac{2 - 1}{1 + 2 \\times 1} = \\dfrac{1}{3}\\)."],
        answer: "\\(\\tan^{-1}\\dfrac{1}{3}\\)",
      },
      practiceSet: [
        { prompt: "Find x if \\(\\tan^{-1}x + \\tan^{-1}\\dfrac{1}{5} = \\tan^{-1}\\dfrac{7}{9}\\).", answer: "\\(\\dfrac{5x + 1}{5 - x} = \\dfrac{7}{9}\\) gives \\(52x = 26\\), so \\(x = \\dfrac{1}{2}\\)." },
        { prompt: "Write \\(\\tan^{-1}\\dfrac{3}{4} - \\tan^{-1}\\dfrac{1}{7}\\) as one tan⁻¹.", answer: "\\(\\tan^{-1}\\dfrac{17}{31}\\)" },
      ],
      pyqExampleId: "4db609e9-37eb-4510-891d-81bb323e93d1",
      traps: [
        {
          title: "Adding the inputs",
          body: "\\(\\tan^{-1}x + \\tan^{-1}y\\) is not \\(\\tan^{-1}(x + y)\\). The \\(1 - xy\\) in the denominator is the heart of the formula.",
        },
        {
          title: "Mixing the two signs",
          body: "The signs in the top and bottom are always opposite: a sum has \\(x + y\\) over \\(1 - xy\\), a difference has \\(x - y\\) over \\(1 + xy\\). Taking \\(x - y\\) over \\(1 - xy\\) gives a value that belongs to neither.",
        },
      ],
    },
  ],
};
