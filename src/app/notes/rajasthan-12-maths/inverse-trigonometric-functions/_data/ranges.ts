import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_IT_RANGES_NOTE: SubtopicNote = {
  subtopicName: "Domains, Ranges and Principal Value Branches",
  title: "Domains, Ranges and Principal Value Branches",
  oneLineDefinition:
    "Each inverse trigonometric function takes numbers from its own domain and answers with a single angle chosen from its principal value branch, the one angle in that stretch whose ratio matches.",
  whyItMatters:
    "5 questions, all one-mark objective parts: 1 in 2023, 2 in 2025 and 2 in 2026. A principal value came every year: sin⁻¹(−1/2) as a 2023 very short answer, cos⁻¹(−1/2) as a 2025 MCQ, sin⁻¹(√3/2) as a 2025 blank and sin⁻¹(1/√2) as a 2026 MCQ. A 2026 blank asked for the domain of sin⁻¹x.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjmit-domain",
      name: "Domain and principal branch of each function",
      intuition:
        "A sine graph keeps rising and falling, so a number like 0.8 is the sine of many angles. For the inverse to give back exactly one angle, the book keeps only one stretch of each graph. That stretch is the principal value branch. Its inputs form the domain and its angles form the range, and these six pairs are worth learning as one table.",
      definition:
        "- The **domain** of an inverse function is the set of numbers you may put in. For sin⁻¹ and cos⁻¹ it is \\([-1, 1]\\), because a sine or cosine never goes beyond 1 in size.\n" +
        "- The **range** is the interval of angles it gives back, its principal value branch.\n" +
        "- Unless a question says otherwise, always work in the principal value branch.\n" +
        "- \\(\\sin^{-1}x\\) means an angle. It is not \\(\\dfrac{1}{\\sin x}\\); that reciprocal is written \\((\\sin x)^{-1}\\).\n" +
        "- tan⁻¹ and cot⁻¹ accept every real number, so their domain is \\(\\mathbb{R}\\). sec⁻¹ and cosec⁻¹ accept only numbers of size 1 or more.",
      table: {
        columns: ["Function", "Domain", "Principal value branch"],
        rows: [
          {
            cells: ["\\(\\sin^{-1}x\\)", "\\([-1, 1]\\)", "\\(\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]\\)"],
            pyqExampleId: "ea080b19-61b9-4779-ad2d-85eb444e199a",
            noteAmber: "Board 2026 asked for this domain as a fill in the blank.",
          },
          { cells: ["\\(\\cos^{-1}x\\)", "\\([-1, 1]\\)", "\\([0, \\pi]\\)"] },
          { cells: ["\\(\\tan^{-1}x\\)", "\\(\\mathbb{R}\\)", "\\(\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)\\)"] },
          { cells: ["\\(\\cot^{-1}x\\)", "\\(\\mathbb{R}\\)", "\\((0, \\pi)\\)"] },
          { cells: ["\\(\\sec^{-1}x\\)", "\\(\\mathbb{R} - (-1, 1)\\)", "\\([0, \\pi] - \\left\\{\\dfrac{\\pi}{2}\\right\\}\\)"] },
          { cells: ["\\(\\operatorname{cosec}^{-1}x\\)", "\\(\\mathbb{R} - (-1, 1)\\)", "\\(\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right] - \\{0\\}\\)"] },
        ],
      },
      practiceSet: [
        { prompt: "Write the range of the principal value branch of \\(\\cos^{-1}x\\).", answer: "\\([0, \\pi]\\)" },
        { prompt: "Is \\(\\sin^{-1}2\\) defined? Give a reason.", answer: "No. The domain of \\(\\sin^{-1}\\) is \\([-1, 1]\\), and 2 lies outside it: no angle has sine 2." },
        { prompt: "Fill in the blank: the domain of \\(\\sec^{-1}x\\) is ________.", answer: "\\(\\mathbb{R} - (-1, 1)\\), that is, every real x with \\(|x| \\ge 1\\)." },
      ],
      pyqExampleId: "ea080b19-61b9-4779-ad2d-85eb444e199a",
      traps: [
        {
          title: "Writing the range when the domain is asked",
          body: "The domain is the set of inputs, \\([-1, 1]\\) for sin⁻¹. The range is the set of answers, \\(\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]\\). A blank that asks for one and gets the other scores nothing, so read the word before you write.",
        },
        {
          title: "Closed brackets on tan⁻¹",
          body: "tan has no value at \\(\\pm\\dfrac{\\pi}{2}\\), so the tan⁻¹ branch is the open interval \\(\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)\\). In the same way cot⁻¹ leaves out both 0 and \\(\\pi\\). Only sin⁻¹ and cos⁻¹ have both ends included.",
        },
        {
          title: "Reading the index as a power",
          body: "The small −1 in \\(\\sin^{-1}x\\) does not mean one over. \\(\\sin^{-1}x\\) is an angle, while \\((\\sin x)^{-1}\\) is the number \\(\\dfrac{1}{\\sin x}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmit-standard",
      name: "Principal value of a positive input",
      intuition:
        "Ask the question backwards. For cot⁻¹ of a number, look for the angle between 0 and π whose cotangent is that number. For a positive input the answer is always a first quadrant angle, so the table of standard angles from Class 11 gives it at once.",
      definition:
        "- Put the value equal to \\(y\\). Then \\(\\sin^{-1}x = y\\) means \\(\\sin y = x\\) with \\(y\\) in the branch of sin⁻¹; the other five work the same way.\n" +
        "- For a positive input, find the standard angle between 0 and \\(\\dfrac{\\pi}{2}\\) with that ratio.\n" +
        "- That angle lies in every one of the six branches, so it is the principal value.\n" +
        "- Write the answer in radians, as the branch is given in radians.",
      formula: {
        label: "Reading the inverse backwards",
        latex: "\\sin^{-1}x = y \\;\\text{ means }\\; \\sin y = x,\\quad -\\frac{\\pi}{2} \\le y \\le \\frac{\\pi}{2}",
      },
      authoredExample: {
        prompt: "Find the principal value of \\(\\cot^{-1}\\sqrt{3}\\).",
        steps: [
          "Let \\(\\cot^{-1}\\sqrt{3} = y\\). Then \\(\\cot y = \\sqrt{3}\\), that is, \\(\\tan y = \\dfrac{1}{\\sqrt{3}}\\).",
          "\\(\\tan\\dfrac{\\pi}{6} = \\dfrac{1}{\\sqrt{3}}\\), so \\(y = \\dfrac{\\pi}{6}\\).",
          "\\(\\dfrac{\\pi}{6}\\) lies in \\((0, \\pi)\\), the branch of cot⁻¹.",
        ],
        answer: "\\(\\dfrac{\\pi}{6}\\)",
      },
      selfCheckExample: {
        prompt: "Find the principal value of \\(\\sec^{-1}2\\).",
        steps: ["\\(\\sec y = 2\\) means \\(\\cos y = \\dfrac{1}{2}\\), and \\(\\cos\\dfrac{\\pi}{3} = \\dfrac{1}{2}\\) with \\(\\dfrac{\\pi}{3}\\) in \\([0, \\pi] - \\left\\{\\dfrac{\\pi}{2}\\right\\}\\)."],
        answer: "\\(\\dfrac{\\pi}{3}\\)",
      },
      practiceSet: [
        { prompt: "Find the principal value of \\(\\cos^{-1}\\dfrac{\\sqrt{3}}{2}\\).", answer: "\\(\\dfrac{\\pi}{6}\\)" },
        { prompt: "Find the principal value of \\(\\tan^{-1}1\\).", answer: "\\(\\dfrac{\\pi}{4}\\)" },
        { prompt: "Find the value of \\(\\sin^{-1}1 + \\cos^{-1}1\\).", answer: "\\(\\dfrac{\\pi}{2} + 0 = \\dfrac{\\pi}{2}\\)" },
      ],
      pyqExampleId: "4fe39721-95dc-4c9b-bae7-dd48718be495",
      traps: [
        {
          title: "Turning cot into tan the wrong way",
          body: "\\(\\cot y = \\sqrt{3}\\) means \\(\\tan y = \\dfrac{1}{\\sqrt{3}}\\), so y is \\(\\dfrac{\\pi}{6}\\), not \\(\\dfrac{\\pi}{3}\\). Take the reciprocal before you look up the angle.",
        },
        {
          title: "Answering in degrees",
          body: "An MCQ lists its options in radians, and a blank should be filled the same way. Learn the standard angles as \\(\\dfrac{\\pi}{6}\\), \\(\\dfrac{\\pi}{4}\\), \\(\\dfrac{\\pi}{3}\\) and \\(\\dfrac{\\pi}{2}\\) so you can match them at sight.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmit-negative",
      name: "Principal value of a negative input",
      intuition:
        "A negative input pushes the angle out of the first quadrant, and where it goes depends on the branch. A branch that sits around 0 simply takes the negative angle. A branch that runs from 0 to π cannot hold a negative angle, so the answer moves to the second quadrant instead.",
      definition:
        "- First find the angle \\(\\theta\\) between 0 and \\(\\dfrac{\\pi}{2}\\) for the number without its minus sign.\n" +
        "- **sin⁻¹, tan⁻¹ and cosec⁻¹** (branch around 0): the answer is \\(-\\theta\\). For example \\(\\sin(-\\theta) = -\\sin\\theta\\).\n" +
        "- **cos⁻¹, sec⁻¹ and cot⁻¹** (branch from 0 to \\(\\pi\\)): the answer is \\(\\pi - \\theta\\). For example \\(\\cos(\\pi - \\theta) = -\\cos\\theta\\).\n" +
        "- So \\(\\sin^{-1}(-x) = -\\sin^{-1}x\\), while \\(\\cos^{-1}(-x) = \\pi - \\cos^{-1}x\\) and \\(\\cot^{-1}(-x) = \\pi - \\cot^{-1}x\\).\n" +
        "- Last line of the answer: say that the angle lies in the branch.",
      formula: {
        label: "The two rules for a minus sign",
        latex: "\\tan^{-1}(-x) = -\\tan^{-1}x,\\qquad \\cot^{-1}(-x) = \\pi - \\cot^{-1}x",
      },
      authoredExample: {
        prompt: "Find the principal value of \\(\\cot^{-1}(-1)\\).",
        steps: [
          "Without the sign, \\(\\cot\\dfrac{\\pi}{4} = 1\\), so \\(\\theta = \\dfrac{\\pi}{4}\\).",
          "The branch of cot⁻¹ is \\((0, \\pi)\\), so the answer is \\(\\pi - \\theta\\).",
          "\\(\\pi - \\dfrac{\\pi}{4} = \\dfrac{3\\pi}{4}\\), and \\(\\cot\\dfrac{3\\pi}{4} = -1\\) with \\(\\dfrac{3\\pi}{4}\\) inside \\((0, \\pi)\\).",
        ],
        answer: "\\(\\dfrac{3\\pi}{4}\\)",
      },
      selfCheckExample: {
        prompt: "Find the principal value of \\(\\operatorname{cosec}^{-1}(-2)\\).",
        steps: [
          "\\(\\operatorname{cosec}\\dfrac{\\pi}{6} = 2\\), so \\(\\theta = \\dfrac{\\pi}{6}\\).",
          "The branch of cosec⁻¹ sits around 0, so the answer is the negative angle.",
        ],
        answer: "\\(-\\dfrac{\\pi}{6}\\)",
      },
      practiceSet: [
        { prompt: "Find the principal value of \\(\\tan^{-1}\\left(-\\dfrac{1}{\\sqrt{3}}\\right)\\).", answer: "\\(-\\dfrac{\\pi}{6}\\)" },
        { prompt: "Find the principal value of \\(\\sec^{-1}\\left(-\\sqrt{2}\\right)\\).", answer: "\\(\\pi - \\dfrac{\\pi}{4} = \\dfrac{3\\pi}{4}\\)" },
        { prompt: "Find the value of \\(\\sin^{-1}\\left(-\\dfrac{\\sqrt{3}}{2}\\right) + \\cos^{-1}(-1)\\).", answer: "\\(-\\dfrac{\\pi}{3} + \\pi = \\dfrac{2\\pi}{3}\\)" },
      ],
      pyqExampleId: "3c07a742-74f8-4f5b-a892-2377464c1460",
      traps: [
        {
          title: "Using π − θ for sin⁻¹",
          body: "For sin⁻¹ of a negative number, an angle such as \\(\\dfrac{5\\pi}{6}\\) or \\(\\dfrac{7\\pi}{6}\\) has the right size of sine but lies outside \\(\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]\\). The answer is always the negative acute angle.",
        },
        {
          title: "A negative answer from cos⁻¹",
          body: "cos⁻¹, sec⁻¹ and cot⁻¹ never give a negative angle, because their branches start at 0. In an MCQ on one of them, any negative option can be crossed out at once.",
        },
      ],
    },
  ],
};
