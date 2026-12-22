import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_IT_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Properties of Inverse Trigonometric Functions",
  title: "Properties of Inverse Trigonometric Functions",
  oneLineDefinition:
    "An inverse function cancels its own ratio when the angle lies in the principal branch, and a substitution or a compound angle formula brings an expression into that cancelling form.",
  whyItMatters:
    "7 questions, the most in this chapter, every one a written proof or simplest form: 2 in 2024, 1 in 2025 and 4 in 2026 (two in each exam). Three carry 2 marks and four carry 3 marks. The multiple angle proofs were sin⁻¹(2x√(1 − x²)) = 2 sin⁻¹x in 2024, then 3 cos⁻¹x and 3 sin⁻¹x in 2026; the simplest forms were tan⁻¹(x/√(a² − x²)) in 2024 and tan⁻¹√((1 − cos x)/(1 + cos x)) in 2026; and two Miscellaneous Exercise proofs added two inverse values, in 2025 and 2026 (Exam 2).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamit-multangle",
      name: "Proving a multiple angle identity",
      intuition:
        "An expression like 2x² − 1 or 3x − 4x³ is a double or triple angle formula with x in place of a ratio. Put x equal to that ratio of θ and the whole expression collapses to one ratio of 2θ or 3θ. The outer inverse then cancels it, but only if 2θ or 3θ sits inside the branch.",
      definition:
        "- **The cancelling rule:** \\(\\sin^{-1}(\\sin\\theta) = \\theta\\) for \\(\\theta \\in \\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]\\), \\(\\cos^{-1}(\\cos\\theta) = \\theta\\) for \\(\\theta \\in [0, \\pi]\\), and \\(\\tan^{-1}(\\tan\\theta) = \\theta\\) for \\(\\theta \\in \\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)\\).\n" +
        "- **Step 1.** Choose the substitution: \\(x = \\sin\\theta\\) for \\(\\sqrt{1 - x^2}\\) or \\(3x - 4x^3\\); \\(x = \\cos\\theta\\) for \\(2x^2 - 1\\) or \\(4x^3 - 3x\\); \\(x = \\tan\\theta\\) for \\(1 + x^2\\) or \\(1 - x^2\\) beside \\(2x\\).\n" +
        "- **Step 2.** From the interval printed for x, write the interval of \\(\\theta\\), then of \\(2\\theta\\) or \\(3\\theta\\).\n" +
        "- **Step 3.** Use the double or triple angle formula to make one ratio.\n" +
        "- **Step 4.** Say that the angle lies in the branch, and cancel.\n" +
        "- **Step 5.** Put \\(\\theta\\) back in terms of x, and end with Hence proved.",
      formula: {
        label: "Double and triple angle forms",
        latex: "\\cos 2\\theta = 2\\cos^2\\theta - 1,\\quad \\sin 2\\theta = \\frac{2\\tan\\theta}{1 + \\tan^2\\theta},\\quad \\tan 3\\theta = \\frac{3\\tan\\theta - \\tan^3\\theta}{1 - 3\\tan^2\\theta}",
      },
      authoredExample: {
        prompt: "Prove that \\(\\cos^{-1}(2x^2 - 1) = 2\\cos^{-1}x\\), \\(0 \\le x \\le 1\\).",
        steps: [
          "Let \\(x = \\cos\\theta\\), so \\(\\theta = \\cos^{-1}x\\).",
          "Since \\(0 \\le x \\le 1\\), \\(0 \\le \\theta \\le \\dfrac{\\pi}{2}\\), so \\(0 \\le 2\\theta \\le \\pi\\).",
          "LHS \\(= \\cos^{-1}(2\\cos^2\\theta - 1) = \\cos^{-1}(\\cos 2\\theta)\\).",
          "\\(2\\theta\\) lies in \\([0, \\pi]\\), the principal branch of cos⁻¹, so \\(\\cos^{-1}(\\cos 2\\theta) = 2\\theta\\).",
          "\\(2\\theta = 2\\cos^{-1}x =\\) RHS.",
        ],
        answer: "\\(\\cos^{-1}(2x^2 - 1) = 2\\cos^{-1}x\\) for \\(0 \\le x \\le 1\\). Hence proved.",
      },
      selfCheckExample: {
        prompt: "If \\(x = \\tan\\theta\\) and \\(-1 < x < 1\\), in which interval does \\(2\\theta\\) lie, and can \\(\\tan^{-1}(\\tan 2\\theta)\\) be replaced by \\(2\\theta\\)?",
        steps: ["\\(-1 < \\tan\\theta < 1\\) gives \\(-\\dfrac{\\pi}{4} < \\theta < \\dfrac{\\pi}{4}\\)."],
        answer: "\\(-\\dfrac{\\pi}{2} < 2\\theta < \\dfrac{\\pi}{2}\\), inside the branch of tan⁻¹, so yes.",
      },
      practiceSet: [
        { prompt: "Prove that \\(\\sin^{-1}\\dfrac{2x}{1 + x^2} = 2\\tan^{-1}x\\), \\(-1 \\le x \\le 1\\).", answer: "Put \\(x = \\tan\\theta\\), so \\(-\\dfrac{\\pi}{4} \\le \\theta \\le \\dfrac{\\pi}{4}\\). Then \\(\\dfrac{2\\tan\\theta}{1 + \\tan^2\\theta} = \\sin 2\\theta\\) and \\(2\\theta \\in \\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]\\), so LHS \\(= 2\\theta = 2\\tan^{-1}x\\)." },
        { prompt: "Is \\(\\cos^{-1}\\left(\\cos\\dfrac{5\\pi}{4}\\right)\\) equal to \\(\\dfrac{5\\pi}{4}\\)? If not, find its value.", answer: "No, \\(\\dfrac{5\\pi}{4}\\) is bigger than \\(\\pi\\). \\(\\cos\\dfrac{5\\pi}{4} = -\\dfrac{1}{\\sqrt{2}} = \\cos\\dfrac{3\\pi}{4}\\), so the value is \\(\\dfrac{3\\pi}{4}\\)." },
        { prompt: "For which values of x does \\(\\tan^{-1}\\dfrac{3x - x^3}{1 - 3x^2} = 3\\tan^{-1}x\\) hold?", answer: "Put \\(x = \\tan\\theta\\). The fraction is \\(\\tan 3\\theta\\), and it cancels when \\(-\\dfrac{\\pi}{2} < 3\\theta < \\dfrac{\\pi}{2}\\), that is \\(-\\dfrac{\\pi}{6} < \\theta < \\dfrac{\\pi}{6}\\). So \\(-\\dfrac{1}{\\sqrt{3}} < x < \\dfrac{1}{\\sqrt{3}}\\)." },
      ],
      pyqExampleId: "dbc92a8e-e5cc-4ba1-9380-b704ea72e0a3",
      traps: [
        {
          title: "No line on where the angle lies",
          body: "The inverse cancels only inside its branch, so the line that gives the interval of \\(\\theta\\) and of \\(2\\theta\\) or \\(3\\theta\\) is a marked step. A proof that cancels without it reads as an assumption.",
        },
        {
          title: "Using the identity outside its interval",
          body: "\\(\\sin^{-1}\\left(2x\\sqrt{1 - x^2}\\right) = 2\\sin^{-1}x\\) holds only for \\(|x| \\le \\dfrac{1}{\\sqrt{2}}\\). At \\(x = 1\\) the right side is \\(2 \\times \\dfrac{\\pi}{2} = \\pi\\) but the left side is \\(\\sin^{-1}0 = 0\\). The printed interval is part of the statement.",
        },
        {
          title: "Stopping at θ",
          body: "The last line must write \\(\\theta\\) back as \\(\\sin^{-1}x\\) or \\(\\cos^{-1}x\\) and match it with the other side. Ending at \\(3\\theta\\) leaves the proof one step short.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamit-simplify",
      name: "Writing an expression in the simplest form",
      intuition:
        "A simplest form question hides one tan of one angle inside a fraction or a root. A substitution for x, or a half angle formula for an expression in cos x, turns the inside into tan of that angle, and tan⁻¹ hands the angle back.",
      definition:
        "- **A root of a² − x².** Put \\(x = a\\sin\\theta\\) or \\(x = a\\cos\\theta\\), so the root becomes \\(a\\cos\\theta\\) or \\(a\\sin\\theta\\).\n" +
        "- **A root of x² − a².** Put \\(x = a\\sec\\theta\\), so the root becomes \\(a\\tan\\theta\\) for \\(\\theta\\) in \\(\\left(0, \\dfrac{\\pi}{2}\\right)\\).\n" +
        "- **An expression in cos x or cos 2x.** Use \\(1 - \\cos 2x = 2\\sin^2 x\\), \\(1 + \\cos 2x = 2\\cos^2 x\\) and \\(\\sin 2x = 2\\sin x\\cos x\\), or the same forms with \\(\\dfrac{x}{2}\\).\n" +
        "- \\(\\sqrt{t^2} = |t|\\). Use the given interval to say the ratio is positive before dropping the root.\n" +
        "- Last step: show the angle is in the branch, cancel, and write the answer in terms of x.",
      formula: {
        label: "Half angle forms",
        latex: "1 - \\cos x = 2\\sin^2\\frac{x}{2},\\qquad 1 + \\cos x = 2\\cos^2\\frac{x}{2},\\qquad \\sin x = 2\\sin\\frac{x}{2}\\cos\\frac{x}{2}",
      },
      authoredExample: {
        prompt: "Write \\(\\tan^{-1}\\left(\\dfrac{1 - \\cos 2x}{\\sin 2x}\\right)\\), \\(0 < x < \\dfrac{\\pi}{2}\\), in the simplest form.",
        steps: [
          "\\(1 - \\cos 2x = 2\\sin^2 x\\) and \\(\\sin 2x = 2\\sin x\\cos x\\).",
          "So \\(\\dfrac{1 - \\cos 2x}{\\sin 2x} = \\dfrac{2\\sin^2 x}{2\\sin x\\cos x} = \\dfrac{\\sin x}{\\cos x} = \\tan x\\).",
          "For \\(0 < x < \\dfrac{\\pi}{2}\\), x lies in \\(\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)\\), so \\(\\tan^{-1}(\\tan x) = x\\).",
        ],
        answer: "\\(x\\)",
      },
      selfCheckExample: {
        prompt: "Write \\(\\tan^{-1}\\dfrac{\\sqrt{9 - x^2}}{x}\\), \\(0 < x < 3\\), in the simplest form.",
        steps: [
          "Put \\(x = 3\\cos\\theta\\) with \\(0 < \\theta < \\dfrac{\\pi}{2}\\); then \\(\\sqrt{9 - x^2} = 3\\sin\\theta\\) and the fraction is \\(\\tan\\theta\\).",
          "\\(\\theta\\) is in the branch of tan⁻¹, so the value is \\(\\theta\\).",
        ],
        answer: "\\(\\cos^{-1}\\dfrac{x}{3}\\)",
      },
      practiceSet: [
        { prompt: "Write \\(\\tan^{-1}\\dfrac{\\cos x}{1 + \\sin x}\\), \\(-\\dfrac{\\pi}{2} < x < \\dfrac{\\pi}{2}\\), in the simplest form.", answer: "\\(\\cos x = \\sin\\left(\\dfrac{\\pi}{2} - x\\right)\\) and \\(1 + \\sin x = 1 + \\cos\\left(\\dfrac{\\pi}{2} - x\\right)\\), so the fraction is \\(\\tan\\left(\\dfrac{\\pi}{4} - \\dfrac{x}{2}\\right)\\). That angle lies in \\(\\left(0, \\dfrac{\\pi}{2}\\right)\\), so the answer is \\(\\dfrac{\\pi}{4} - \\dfrac{x}{2}\\)." },
        { prompt: "Which substitution suits \\(\\sqrt{x^2 - 16}\\), and what does the root become?", answer: "\\(x = 4\\sec\\theta\\); then \\(\\sqrt{16\\sec^2\\theta - 16} = 4\\tan\\theta\\) for \\(\\theta\\) in \\(\\left(0, \\dfrac{\\pi}{2}\\right)\\)." },
      ],
      pyqExampleId: "0e063354-85b4-4d66-98fb-a3254727e9b8",
      traps: [
        {
          title: "Dropping a square root without a reason",
          body: "\\(\\sqrt{t^2}\\) is \\(|t|\\), not always \\(t\\). Write one line on why the ratio is positive in the given interval, for example that the half angle is acute, before you remove the root.",
        },
        {
          title: "Leaving the answer in θ",
          body: "After \\(x = a\\sin\\theta\\), the answer \\(\\theta\\) must be written as \\(\\sin^{-1}\\dfrac{x}{a}\\). The question is about x, so an answer in \\(\\theta\\) is not the simplest form of anything.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamit-addtwo",
      name: "Proving a sum of two inverse values",
      intuition:
        "Each inverse value is an angle in a right triangle with known sides. Find the other ratios of both angles from their triangles, use a compound angle formula for the sum, and the sum comes out as one ratio of one angle.",
      definition:
        "- Name the two angles: \\(x = \\sin^{-1}a\\), \\(y = \\cos^{-1}b\\), and so on.\n" +
        "- From each triangle find the ratios you need, using \\(\\sin^2 + \\cos^2 = 1\\). For a positive input every angle here is acute, so all its ratios are positive.\n" +
        "- Use \\(\\sin(x + y) = \\sin x\\cos y + \\cos x\\sin y\\), \\(\\cos(x + y) = \\cos x\\cos y - \\sin x\\sin y\\) or \\(\\tan(x + y) = \\dfrac{\\tan x + \\tan y}{1 - \\tan x\\tan y}\\).\n" +
        "- Say where \\(x + y\\) lies, so the outer inverse gives back \\(x + y\\). Two acute angles add to something in \\((0, \\pi)\\), the cos⁻¹ branch; for sin⁻¹ or tan⁻¹ you must also show \\(x + y < \\dfrac{\\pi}{2}\\), for example from \\(\\cos(x + y) > 0\\).",
      formula: {
        label: "Compound angle forms",
        latex: "\\sin(x + y) = \\sin x\\cos y + \\cos x\\sin y,\\qquad \\cos(x + y) = \\cos x\\cos y - \\sin x\\sin y",
      },
      authoredExample: {
        prompt: "Prove that \\(\\sin^{-1}\\dfrac{8}{17} + \\cos^{-1}\\dfrac{24}{25} = \\sin^{-1}\\dfrac{297}{425}\\).",
        steps: [
          "Let \\(x = \\sin^{-1}\\dfrac{8}{17}\\): \\(\\sin x = \\dfrac{8}{17}\\), \\(\\cos x = \\sqrt{1 - \\dfrac{64}{289}} = \\dfrac{15}{17}\\).",
          "Let \\(y = \\cos^{-1}\\dfrac{24}{25}\\): \\(\\cos y = \\dfrac{24}{25}\\), \\(\\sin y = \\sqrt{1 - \\dfrac{576}{625}} = \\dfrac{7}{25}\\).",
          "\\(\\sin(x + y) = \\dfrac{8}{17} \\cdot \\dfrac{24}{25} + \\dfrac{15}{17} \\cdot \\dfrac{7}{25} = \\dfrac{192 + 105}{425} = \\dfrac{297}{425}\\).",
          "\\(\\cos(x + y) = \\dfrac{15}{17} \\cdot \\dfrac{24}{25} - \\dfrac{8}{17} \\cdot \\dfrac{7}{25} = \\dfrac{360 - 56}{425} = \\dfrac{304}{425} > 0\\), and x, y are acute, so \\(x + y\\) lies in \\(\\left(0, \\dfrac{\\pi}{2}\\right)\\), inside the branch of sin⁻¹.",
          "So \\(x + y = \\sin^{-1}\\dfrac{297}{425}\\).",
        ],
        answer: "\\(\\sin^{-1}\\dfrac{8}{17} + \\cos^{-1}\\dfrac{24}{25} = \\sin^{-1}\\dfrac{297}{425}\\). Hence proved.",
      },
      selfCheckExample: {
        prompt: "If \\(\\theta = \\sin^{-1}\\dfrac{20}{29}\\), find \\(\\cos\\theta\\) and \\(\\tan\\theta\\).",
        steps: ["\\(\\theta\\) is acute and \\(\\cos\\theta = \\sqrt{1 - \\dfrac{400}{841}} = \\sqrt{\\dfrac{441}{841}}\\)."],
        answer: "\\(\\cos\\theta = \\dfrac{21}{29}\\), \\(\\tan\\theta = \\dfrac{20}{21}\\)",
      },
      practiceSet: [
        { prompt: "Prove that \\(\\tan^{-1}\\dfrac{1}{5} + \\tan^{-1}\\dfrac{2}{3} = \\dfrac{\\pi}{4}\\).", answer: "\\(\\tan(x + y) = \\dfrac{\\frac{1}{5} + \\frac{2}{3}}{1 - \\frac{2}{15}} = \\dfrac{\\frac{13}{15}}{\\frac{13}{15}} = 1\\). Both angles are acute, so \\(x + y\\) lies in \\((0, \\pi)\\) with tan 1, which gives \\(\\dfrac{\\pi}{4}\\)." },
        { prompt: "Find the value of \\(\\cos\\left(\\sin^{-1}\\dfrac{9}{41} - \\cos^{-1}\\dfrac{40}{41}\\right)\\).", answer: "Both are the same acute angle (sine \\(\\dfrac{9}{41}\\), cosine \\(\\dfrac{40}{41}\\)), so the difference is 0 and the value is \\(\\cos 0 = 1\\)." },
      ],
      pyqExampleId: "faea5df3-e0ce-4c2f-bd03-95967ac3e645",
      traps: [
        {
          title: "Stopping at the ratio",
          body: "In the 2025 proof, \\(\\tan(x + y)\\) came out as \\(\\dfrac{63}{16}\\). That alone does not give \\(x + y = \\tan^{-1}\\dfrac{63}{16}\\): say that x and y are acute and \\(\\tan(x + y) > 0\\), so \\(x + y\\) lies in \\(\\left(0, \\dfrac{\\pi}{2}\\right)\\), the branch of tan⁻¹.",
        },
        {
          title: "The wrong sign in cos(x + y)",
          body: "\\(\\cos(x + y) = \\cos x\\cos y - \\sin x\\sin y\\), with a minus. The plus belongs to \\(\\sin(x + y)\\) and to \\(\\cos(x - y)\\).",
        },
        {
          title: "A negative side from the triangle",
          body: "For \\(x = \\sin^{-1}a\\) or \\(\\cos^{-1}b\\) with a positive input, the angle is acute and every ratio of it is positive. Taking the negative root of \\(1 - \\sin^2 x\\) changes the sum.",
        },
      ],
    },
  ],
};
