import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_IT_VALUES_NOTE: SubtopicNote = {
  subtopicName: "Evaluating Inverse Trigonometric Expressions",
  title: "Evaluating Inverse Trigonometric Expressions",
  oneLineDefinition:
    "To find the value of an expression in inverse trigonometric functions, find each principal value on its own, then add, multiply or feed it into the next function.",
  whyItMatters:
    "5 questions: 1 in 2023, 2 in 2025 and 2 in 2026, two MCQs and three written answers. tan⁻¹√3 − sec⁻¹(−2) = −π/3 was a 2023 MCQ and came back as a 2025 written question, and 2025 also set cos⁻¹(−1/√2) as an MCQ. The 2026 paper asked tan⁻¹[2 cos(2 sin⁻¹ 1/2)], with cos⁻¹(1/2) + 2 sin⁻¹(1/2) as its OR.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmit-sums",
      name: "Adding and subtracting principal values",
      intuition:
        "An expression like cos⁻¹a + sin⁻¹b is just two angles added. Find each angle in its own branch first, write both over one denominator, and only then add. Almost every wrong option comes from one term taken with the wrong sign.",
      definition:
        "- Find each principal value separately, with the branch of its own function.\n" +
        "- A number in front multiplies the angle: \\(3\\tan^{-1}1 = 3 \\times \\dfrac{\\pi}{4}\\).\n" +
        "- Negative numbers: sin⁻¹ and tan⁻¹ give a negative angle; cos⁻¹, sec⁻¹ and cot⁻¹ give an angle between \\(\\dfrac{\\pi}{2}\\) and \\(\\pi\\).\n" +
        "- Write the angles over a common denominator (6 or 12 when sixths, quarters and thirds mix) and add.",
      formula: {
        label: "Standard values to know",
        latex: "\\sin^{-1}\\frac{1}{\\sqrt{2}} = \\frac{\\pi}{4},\\; \\cos^{-1}\\frac{\\sqrt{3}}{2} = \\frac{\\pi}{6},\\; \\tan^{-1}\\sqrt{3} = \\frac{\\pi}{3},\\; \\cot^{-1}1 = \\frac{\\pi}{4}",
      },
      authoredExample: {
        prompt: "Find the value of \\(\\sin^{-1}\\left(-\\dfrac{\\sqrt{3}}{2}\\right) + \\cot^{-1}(-1)\\).",
        steps: [
          "\\(\\sin\\left(-\\dfrac{\\pi}{3}\\right) = -\\dfrac{\\sqrt{3}}{2}\\) and \\(-\\dfrac{\\pi}{3}\\) lies in \\(\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]\\), so \\(\\sin^{-1}\\left(-\\dfrac{\\sqrt{3}}{2}\\right) = -\\dfrac{\\pi}{3}\\).",
          "\\(\\cot\\dfrac{3\\pi}{4} = -1\\) and \\(\\dfrac{3\\pi}{4}\\) lies in \\((0, \\pi)\\), so \\(\\cot^{-1}(-1) = \\dfrac{3\\pi}{4}\\).",
          "\\(-\\dfrac{\\pi}{3} + \\dfrac{3\\pi}{4} = \\dfrac{-4\\pi + 9\\pi}{12}\\).",
        ],
        answer: "\\(\\dfrac{5\\pi}{12}\\)",
      },
      selfCheckExample: {
        prompt: "Find the value of \\(\\tan^{-1}1 + \\cos^{-1}(-1)\\).",
        steps: ["\\(\\tan^{-1}1 = \\dfrac{\\pi}{4}\\) and \\(\\cos^{-1}(-1) = \\pi\\)."],
        answer: "\\(\\dfrac{5\\pi}{4}\\)",
      },
      practiceSet: [
        { prompt: "Find the value of \\(3\\tan^{-1}\\dfrac{1}{\\sqrt{3}} - \\sin^{-1}1\\).", answer: "\\(3 \\times \\dfrac{\\pi}{6} - \\dfrac{\\pi}{2} = 0\\)" },
        { prompt: "Find the value of \\(\\cos^{-1}\\left(-\\dfrac{\\sqrt{3}}{2}\\right) - \\sin^{-1}\\dfrac{\\sqrt{3}}{2}\\).", answer: "\\(\\dfrac{5\\pi}{6} - \\dfrac{\\pi}{3} = \\dfrac{\\pi}{2}\\)" },
        { prompt: "Find the value of \\(\\sec^{-1}\\sqrt{2} + \\operatorname{cosec}^{-1}\\left(-\\sqrt{2}\\right)\\).", answer: "\\(\\dfrac{\\pi}{4} - \\dfrac{\\pi}{4} = 0\\)" },
      ],
      pyqExampleId: "b0b79901-3308-4e8f-aebe-7e1de682f284",
      traps: [
        {
          title: "sec⁻¹ of a negative number",
          body: "\\(\\sec^{-1}(-2) = \\pi - \\dfrac{\\pi}{3} = \\dfrac{2\\pi}{3}\\), so \\(\\tan^{-1}\\sqrt{3} - \\sec^{-1}(-2) = -\\dfrac{\\pi}{3}\\). Taking \\(-\\dfrac{\\pi}{3}\\) for sec⁻¹ gives \\(\\dfrac{2\\pi}{3}\\), a printed wrong option in 2023.",
        },
        {
          title: "Doubling the number instead of the angle",
          body: "A 2 in front doubles the angle: \\(2\\tan^{-1}\\dfrac{1}{\\sqrt{3}} = 2 \\times \\dfrac{\\pi}{6} = \\dfrac{\\pi}{3}\\). It is not \\(\\tan^{-1}\\dfrac{2}{\\sqrt{3}}\\).",
        },
        {
          title: "cos⁻¹ of a negative fraction",
          body: "\\(\\cos^{-1}\\left(-\\dfrac{1}{\\sqrt{2}}\\right) = \\pi - \\dfrac{\\pi}{4} = \\dfrac{3\\pi}{4}\\). A negative option such as \\(-\\dfrac{\\pi}{3}\\) can be crossed out at once, since cos⁻¹ never gives a negative angle.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmit-nested",
      name: "An inverse inside a ratio inside an inverse",
      intuition:
        "Read a stacked expression like a set of boxes, one inside the next. Open the innermost box first: it is a standard angle. Each step outwards is then an ordinary trigonometric ratio, until the last inverse turns a number back into an angle.",
      definition:
        "- Start with the innermost inverse function and find its principal value.\n" +
        "- Multiply by any number in front, then take the trigonometric ratio of that angle.\n" +
        "- Multiply by any number outside the ratio, then take the outer inverse.\n" +
        "- The final answer must lie in the branch of the outer function.\n" +
        "- When the inner value is not a standard angle, draw a right triangle: \\(\\cos^{-1}\\dfrac{8}{17} = \\theta\\) gives adjacent side 8, hypotenuse 17 and opposite side 15, so \\(\\sin\\theta = \\dfrac{15}{17}\\).",
      formula: {
        label: "Work from the inside out",
        latex: "f\\left(g^{-1}(a)\\right): \\text{ first } \\theta = g^{-1}(a), \\text{ then } f(\\theta)",
      },
      authoredExample: {
        prompt: "Find the value of \\(\\cos\\left(\\tan^{-1}\\dfrac{5}{12}\\right)\\).",
        steps: [
          "Let \\(\\theta = \\tan^{-1}\\dfrac{5}{12}\\), so \\(\\tan\\theta = \\dfrac{5}{12}\\) and \\(\\theta\\) lies between 0 and \\(\\dfrac{\\pi}{2}\\).",
          "Draw a right triangle with opposite side 5 and adjacent side 12. The hypotenuse is \\(\\sqrt{25 + 144} = 13\\).",
          "\\(\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}\\), and it is positive because \\(\\theta\\) is acute.",
        ],
        answer: "\\(\\dfrac{12}{13}\\)",
      },
      selfCheckExample: {
        prompt: "Find the value of \\(\\cos\\left(2\\tan^{-1}\\sqrt{3}\\right)\\).",
        steps: ["\\(\\tan^{-1}\\sqrt{3} = \\dfrac{\\pi}{3}\\), so the angle is \\(\\dfrac{2\\pi}{3}\\)."],
        answer: "\\(-\\dfrac{1}{2}\\)",
      },
      practiceSet: [
        { prompt: "Find the value of \\(\\tan\\left(\\cos^{-1}0 - \\sin^{-1}\\dfrac{\\sqrt{3}}{2}\\right)\\).", answer: "\\(\\tan\\left(\\dfrac{\\pi}{2} - \\dfrac{\\pi}{3}\\right) = \\tan\\dfrac{\\pi}{6} = \\dfrac{1}{\\sqrt{3}}\\)" },
        { prompt: "Find the value of \\(\\tan\\left(\\cos^{-1}\\dfrac{8}{17}\\right)\\).", answer: "\\(\\dfrac{15}{8}\\)" },
        { prompt: "Find the value of \\(\\sin^{-1}\\left[\\sin\\left(\\cos^{-1}(-1)\\right)\\right]\\).", answer: "\\(\\cos^{-1}(-1) = \\pi\\) and \\(\\sin\\pi = 0\\), so the value is 0." },
      ],
      pyqExampleId: "5408fde9-5005-457c-b00e-8eb603eed6b1",
      traps: [
        {
          title: "Starting from the outside",
          body: "An outer inverse cannot cancel an inner ratio of a different function, and it cannot be worked before the inside is known. Find the innermost principal value first, every time.",
        },
        {
          title: "An outer answer outside its branch",
          body: "\\(\\cos^{-1}\\left[\\cos\\dfrac{4\\pi}{3}\\right]\\) is not \\(\\dfrac{4\\pi}{3}\\), which is bigger than \\(\\pi\\). \\(\\cos\\dfrac{4\\pi}{3} = -\\dfrac{1}{2}\\), so the value is \\(\\dfrac{2\\pi}{3}\\).",
        },
      ],
    },
  ],
};
