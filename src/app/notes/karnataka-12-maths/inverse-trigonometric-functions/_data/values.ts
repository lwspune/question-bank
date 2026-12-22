import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_IT_VALUES_NOTE: SubtopicNote = {
  subtopicName: "Evaluating Inverse Trigonometric Expressions",
  title: "Evaluating Inverse Trigonometric Expressions",
  oneLineDefinition:
    "To evaluate an expression in inverse trigonometric functions, find each principal value inside its own branch, combine the angles, and then take any outer ratio.",
  whyItMatters:
    "3 questions, all one-mark Part A items: 1 in 2024 and 2 in 2025. The 2025 MCQ asked the principal value of sin⁻¹(1/√2). The other two were fill in the blanks answered from a printed list of numbers: sin(cosec⁻¹2) in 2024 and cos(sec⁻¹2 − sin⁻¹(√3/2)) in 2025.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamit-princval",
      name: "Finding a principal value",
      intuition:
        "Ask the question the other way round. cot⁻¹ of a number is the angle, between 0 and π, whose cot is that number. Find a standard angle with the right ratio, then move it into the branch if it is not there already.",
      definition:
        "- Let the value be \\(y\\). Then \\(\\cot^{-1}x = y\\) means \\(\\cot y = x\\) with \\(y\\) in \\((0, \\pi)\\); the other functions work the same way with their own branches.\n" +
        "- Use the standard angles \\(\\dfrac{\\pi}{6}, \\dfrac{\\pi}{4}, \\dfrac{\\pi}{3}, \\dfrac{\\pi}{2}\\) and check that the angle you pick lies in the branch.\n" +
        "- **Negative input, branch around 0** (sin⁻¹, tan⁻¹, cosec⁻¹): the answer is the negative angle \\(-\\theta\\).\n" +
        "- **Negative input, branch from 0 to π** (cos⁻¹, sec⁻¹, cot⁻¹): the answer is \\(\\pi - \\theta\\), an obtuse angle.\n" +
        "- Give the answer in radians, as the book and the options do.",
      formula: {
        label: "Negative inputs in the 0 to π family",
        latex: "\\cos^{-1}(-x) = \\pi - \\cos^{-1}x,\\qquad \\cot^{-1}(-x) = \\pi - \\cot^{-1}x",
      },
      authoredExample: {
        prompt: "Find the principal value of \\(\\cot^{-1}\\left(-\\sqrt{3}\\right)\\).",
        steps: [
          "Let \\(\\cot^{-1}\\left(-\\sqrt{3}\\right) = y\\). Then \\(\\cot y = -\\sqrt{3}\\), with \\(y\\) in \\((0, \\pi)\\).",
          "\\(\\cot\\dfrac{\\pi}{6} = \\sqrt{3}\\), so \\(-\\sqrt{3} = -\\cot\\dfrac{\\pi}{6} = \\cot\\left(\\pi - \\dfrac{\\pi}{6}\\right) = \\cot\\dfrac{5\\pi}{6}\\).",
          "\\(\\dfrac{5\\pi}{6}\\) lies in \\((0, \\pi)\\), the branch of cot⁻¹.",
        ],
        answer: "\\(\\dfrac{5\\pi}{6}\\)",
      },
      selfCheckExample: {
        prompt: "Find the principal value of \\(\\tan^{-1}\\left(-\\sqrt{3}\\right)\\).",
        steps: ["\\(\\tan\\dfrac{\\pi}{3} = \\sqrt{3}\\), and tan⁻¹ has a branch around 0, so the angle is negative."],
        answer: "\\(-\\dfrac{\\pi}{3}\\)",
      },
      practiceSet: [
        { prompt: "Find the principal value of \\(\\operatorname{cosec}^{-1}(-1)\\).", answer: "\\(-\\dfrac{\\pi}{2}\\), since \\(\\operatorname{cosec}\\left(-\\dfrac{\\pi}{2}\\right) = -1\\)." },
        { prompt: "Find the principal value of \\(\\cos^{-1}\\dfrac{\\sqrt{3}}{2}\\).", answer: "\\(\\dfrac{\\pi}{6}\\)" },
        { prompt: "Which of \\(-\\dfrac{\\pi}{3}\\), \\(\\dfrac{\\pi}{3}\\) and \\(\\dfrac{2\\pi}{3}\\) is the principal value of \\(\\sec^{-1}(-2)\\)?", answer: "\\(\\dfrac{2\\pi}{3}\\): \\(\\cos\\dfrac{2\\pi}{3} = -\\dfrac{1}{2}\\), so \\(\\sec\\dfrac{2\\pi}{3} = -2\\), and it lies in \\([0, \\pi]\\)." },
      ],
      pyqExampleId: "fb9db8b2-57c1-43f3-b3c9-0bde8932ca5d",
      traps: [
        {
          title: "The right ratio in the wrong place",
          body: "\\(\\sin\\dfrac{2\\pi}{3} = \\dfrac{\\sqrt{3}}{2}\\), but \\(\\dfrac{2\\pi}{3}\\) lies outside \\(\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]\\). So \\(\\sin^{-1}\\dfrac{\\sqrt{3}}{2} = \\dfrac{\\pi}{3}\\), the only angle in the branch with that sine.",
        },
        {
          title: "A negative answer from the 0 to π family",
          body: "cos⁻¹, sec⁻¹ and cot⁻¹ never give a negative angle. \\(\\cot^{-1}(-1)\\) is \\(\\pi - \\dfrac{\\pi}{4} = \\dfrac{3\\pi}{4}\\), not \\(-\\dfrac{\\pi}{4}\\). Any negative option on such a question can be crossed out at once.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamit-ratioof",
      name: "A ratio of inverse values",
      intuition:
        "In an expression such as sin(cot⁻¹1 + cos⁻¹0), the inverses inside are just angles in disguise. Turn each into its angle, add or subtract, and then the outer sin or cos is an ordinary value from the table.",
      definition:
        "- Work from the inside out: find each principal value first.\n" +
        "- Add or subtract the angles over a common denominator.\n" +
        "- Take the outer ratio of the angle you get.\n" +
        "- **Reciprocal pairs.** If \\(\\theta = \\operatorname{cosec}^{-1}x\\), then \\(\\operatorname{cosec}\\theta = x\\), so \\(\\sin\\theta = \\dfrac{1}{x}\\). In the same way \\(\\cos(\\sec^{-1}x) = \\dfrac{1}{x}\\) and \\(\\tan(\\cot^{-1}x) = \\dfrac{1}{x}\\) for \\(x > 0\\).\n" +
        "- In a Part A fill in the blank, the answer is one of the printed words or numbers. If your value is not in the list, look again at a branch.",
      formula: {
        label: "Work from the inside out",
        latex: "f\\left(g^{-1}(a) \\pm h^{-1}(b)\\right): \\text{ find the two angles, combine them, then apply } f",
      },
      authoredExample: {
        prompt: "Find the value of \\(\\sin\\left(\\cot^{-1}1 + \\cos^{-1}0\\right)\\).",
        steps: [
          "\\(\\cot\\dfrac{\\pi}{4} = 1\\) and \\(\\dfrac{\\pi}{4}\\) lies in \\((0, \\pi)\\), so \\(\\cot^{-1}1 = \\dfrac{\\pi}{4}\\).",
          "\\(\\cos\\dfrac{\\pi}{2} = 0\\) and \\(\\dfrac{\\pi}{2}\\) lies in \\([0, \\pi]\\), so \\(\\cos^{-1}0 = \\dfrac{\\pi}{2}\\).",
          "The angle is \\(\\dfrac{\\pi}{4} + \\dfrac{\\pi}{2} = \\dfrac{3\\pi}{4}\\).",
          "\\(\\sin\\dfrac{3\\pi}{4} = \\sin\\left(\\pi - \\dfrac{\\pi}{4}\\right) = \\sin\\dfrac{\\pi}{4}\\).",
        ],
        answer: "\\(\\dfrac{1}{\\sqrt{2}}\\)",
      },
      selfCheckExample: {
        prompt: "Find the value of \\(\\tan\\left(\\sec^{-1}(-1)\\right)\\).",
        steps: ["\\(\\sec\\pi = -1\\) and \\(\\pi\\) lies in the branch of sec⁻¹, so \\(\\sec^{-1}(-1) = \\pi\\)."],
        answer: "\\(\\tan\\pi = 0\\)",
      },
      practiceSet: [
        { prompt: "Find the value of \\(\\sin\\left(\\operatorname{cosec}^{-1}\\dfrac{5}{3}\\right)\\).", answer: "\\(\\dfrac{3}{5}\\), the reciprocal of \\(\\dfrac{5}{3}\\)." },
        { prompt: "Find the value of \\(\\cos\\left(\\tan^{-1}1 - \\cot^{-1}(-1)\\right)\\).", answer: "\\(\\dfrac{\\pi}{4} - \\dfrac{3\\pi}{4} = -\\dfrac{\\pi}{2}\\), and \\(\\cos\\left(-\\dfrac{\\pi}{2}\\right) = 0\\)." },
        { prompt: "Fill in the blank: the value of \\(\\sin\\left(\\cos^{-1}(-1) + \\sin^{-1}(-1)\\right)\\) is ________.", answer: "1, since \\(\\pi + \\left(-\\dfrac{\\pi}{2}\\right) = \\dfrac{\\pi}{2}\\) and \\(\\sin\\dfrac{\\pi}{2} = 1\\)." },
      ],
      pyqExampleId: "38bcadac-8b80-492a-a07c-8be4e23b5a6b",
      traps: [
        {
          title: "Cancelling a ratio against a different inverse",
          body: "Only a ratio and its own inverse cancel: \\(\\sin(\\sin^{-1}x) = x\\). With a different pair the answer changes, for example \\(\\sin\\left(\\operatorname{cosec}^{-1}4\\right) = \\dfrac{1}{4}\\), not 4.",
        },
        {
          title: "Taking the outer ratio too early",
          body: "\\(\\sin(A + B)\\) is not \\(\\sin A + \\sin B\\). Combine the two angles first and take the sine once, at the end.",
        },
        {
          title: "A wrong branch hidden in a sum",
          body: "In \\(\\sin\\left(\\tan^{-1}1 - \\cot^{-1}(-1)\\right)\\), the right angles give \\(\\dfrac{\\pi}{4} - \\dfrac{3\\pi}{4} = -\\dfrac{\\pi}{2}\\) and the value \\(-1\\). Taking \\(-\\dfrac{\\pi}{4}\\) for \\(\\cot^{-1}(-1)\\) gives \\(\\dfrac{\\pi}{2}\\) and the value 1, the wrong sign. Put each angle in its own branch before combining.",
        },
      ],
    },
  ],
};
