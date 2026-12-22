import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_IT_BRANCHES_NOTE: SubtopicNote = {
  subtopicName: "Domains, Ranges and Principal Value Branches",
  title: "Domains, Ranges and Principal Value Branches",
  oneLineDefinition:
    "Every inverse trigonometric function gives back one angle from a fixed interval, its principal value branch, and the principal value is the angle in that interval with the given ratio.",
  whyItMatters:
    "8 questions, all one-mark objective parts: 1 in 2023, 3 in 2024, 2 in 2025 and 2 in 2026. The principal value of sin⁻¹(1/√2) was a one-line answer in 2023 and an MCQ in 2026, sin⁻¹(−1/2) was a 2024 MCQ and cos⁻¹(−1/√2) a 2025 MCQ. The ranges of sin⁻¹, tan⁻¹ and cot⁻¹ came as one-line answers or a true or false item from 2024 to 2026, and a 2024 blank wanted the word principal.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpmit-ranges",
      name: "Domains and principal value branches of the six functions",
      intuition:
        "Many angles share one sine, so the angle whose sine is a given number needs a rule to pick just one. Each inverse function has its own fixed interval for that. Learn the six intervals as a table and the one-mark questions on ranges are pure recall.",
      definition:
        "- The **principal value** of an inverse trigonometric function is its value that lies in the range of its principal value branch.\n" +
        "- When no branch is mentioned, the principal value branch is meant.\n" +
        "- \\(\\sin^{-1}x\\) is not \\((\\sin x)^{-1}\\). In fact \\((\\sin x)^{-1} = \\dfrac{1}{\\sin x}\\).\n" +
        "- The branches of sin⁻¹, tan⁻¹ and cosec⁻¹ sit around 0. The branches of cos⁻¹, sec⁻¹ and cot⁻¹ run from 0 to π.\n" +
        "- A round bracket means the end is left out: tan is not defined at \\(\\pm\\dfrac{\\pi}{2}\\), and cot is not defined at 0 and \\(\\pi\\).",
      table: {
        columns: ["Function", "Domain", "Range (principal value branch)"],
        rows: [
          {
            cells: ["\\(\\sin^{-1}x\\)", "\\([-1, 1]\\)", "\\(\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]\\)"],
            pyqExampleId: "b48ab66b-2a2e-4679-becc-7669e234fcc9",
            noteAmber: "Board 2026 asked for this range as a one-line answer.",
          },
          { cells: ["\\(\\cos^{-1}x\\)", "\\([-1, 1]\\)", "\\([0, \\pi]\\)"] },
          {
            cells: ["\\(\\tan^{-1}x\\)", "\\(\\mathbb{R}\\)", "\\(\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)\\)"],
            pyqExampleId: "fbcebcc6-6ee3-4fe1-bef9-2e8451cd58b5",
            noteAmber: "Board 2025 asked for this range. Both brackets are round.",
          },
          {
            cells: ["\\(\\cot^{-1}x\\)", "\\(\\mathbb{R}\\)", "\\((0, \\pi)\\)"],
            pyqExampleId: "14d7f2e1-b455-44d2-9c75-26bb74f74113",
            noteAmber: "Board 2024: true or false, the range of cot⁻¹ is (0, π). It is true.",
          },
          { cells: ["\\(\\sec^{-1}x\\)", "\\(\\mathbb{R} - (-1, 1)\\)", "\\([0, \\pi] - \\left\\{\\dfrac{\\pi}{2}\\right\\}\\)"] },
          { cells: ["\\(\\operatorname{cosec}^{-1}x\\)", "\\(\\mathbb{R} - (-1, 1)\\)", "\\(\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right] - \\{0\\}\\)"] },
        ],
      },
      practiceSet: [
        { prompt: "Write the domain of \\(\\cos^{-1}x\\).", answer: "\\([-1, 1]\\)" },
        { prompt: "True or false: \\(\\dfrac{\\pi}{2}\\) lies in the range of the principal value branch of \\(\\sec^{-1}x\\).", answer: "False. The branch is \\([0, \\pi]\\) with \\(\\dfrac{\\pi}{2}\\) taken out, because \\(\\cos\\dfrac{\\pi}{2} = 0\\) and sec is not defined there." },
        { prompt: "Fill in the blank: when no branch of an inverse trigonometric function is mentioned, we mean its ________ branch.", answer: "principal value" },
      ],
      pyqExampleId: "b48ab66b-2a2e-4679-becc-7669e234fcc9",
      traps: [
        {
          title: "Square brackets on tan⁻¹",
          body: "The range of \\(\\tan^{-1}x\\) is \\(\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)\\), with round brackets, because tan has no value at \\(\\pm\\dfrac{\\pi}{2}\\). Writing square brackets costs the mark. sin⁻¹ is the one with square brackets.",
        },
        {
          title: "Swapping the cot⁻¹ and tan⁻¹ ranges",
          body: "A true or false item may give cot⁻¹ the range \\(\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)\\). That is the range of tan⁻¹ and the statement is false. cot⁻¹ runs from 0 to \\(\\pi\\), like cos⁻¹, with both ends left out.",
        },
        {
          title: "Reading sin⁻¹ x as a reciprocal",
          body: "\\(\\sin^{-1}x\\) is an angle. The reciprocal \\(\\dfrac{1}{\\sin x}\\) is written \\((\\sin x)^{-1}\\), and the two are different.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmit-pvalue",
      name: "Finding a principal value",
      intuition:
        "Turn the question round. To find cos⁻¹ of a number, ask which angle in 0 to π has that cosine. The table of standard angles gives a first answer; then make sure it sits inside the right branch.",
      definition:
        "- Let the value be \\(y\\). Then \\(\\sin^{-1}x = y\\) means \\(\\sin y = x\\), with \\(y\\) in \\(\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]\\).\n" +
        "- Find the standard angle with that ratio, and check that it lies in the branch.\n" +
        "- **A negative number, branch around 0** (sin⁻¹, tan⁻¹, cosec⁻¹): use \\(\\sin(-\\theta) = -\\sin\\theta\\), so the answer is the negative angle \\(-\\theta\\).\n" +
        "- **A negative number, branch from 0 to π** (cos⁻¹, sec⁻¹, cot⁻¹): use \\(\\cos(\\pi - \\theta) = -\\cos\\theta\\), so the answer is \\(\\pi - \\theta\\). The book writes \\(\\cot\\left(-\\dfrac{\\pi}{3}\\right) = \\cot\\dfrac{2\\pi}{3}\\) to get \\(\\cot^{-1}\\left(-\\dfrac{1}{\\sqrt{3}}\\right) = \\dfrac{2\\pi}{3}\\).",
      formula: {
        label: "Turning the question round",
        latex: "\\cos^{-1}x = y \\;\\text{ means }\\; \\cos y = x,\\quad y \\in [0, \\pi]",
      },
      authoredExample: {
        prompt: "Find the principal value of \\(\\sec^{-1}\\left(-\\dfrac{2}{\\sqrt{3}}\\right)\\).",
        steps: [
          "Let \\(\\sec^{-1}\\left(-\\dfrac{2}{\\sqrt{3}}\\right) = y\\). Then \\(\\sec y = -\\dfrac{2}{\\sqrt{3}}\\), so \\(\\cos y = -\\dfrac{\\sqrt{3}}{2}\\).",
          "\\(\\cos\\dfrac{\\pi}{6} = \\dfrac{\\sqrt{3}}{2}\\), so \\(-\\dfrac{\\sqrt{3}}{2} = -\\cos\\dfrac{\\pi}{6} = \\cos\\left(\\pi - \\dfrac{\\pi}{6}\\right) = \\cos\\dfrac{5\\pi}{6}\\).",
          "\\(\\dfrac{5\\pi}{6}\\) lies in \\([0, \\pi] - \\left\\{\\dfrac{\\pi}{2}\\right\\}\\), the branch of sec⁻¹.",
        ],
        answer: "\\(\\dfrac{5\\pi}{6}\\)",
      },
      selfCheckExample: {
        prompt: "Find the principal value of \\(\\cos^{-1}(-1)\\).",
        steps: ["\\(\\cos\\pi = -1\\), and \\(\\pi\\) is the right end of \\([0, \\pi]\\)."],
        answer: "\\(\\pi\\)",
      },
      practiceSet: [
        { prompt: "Find the principal value of \\(\\tan^{-1}\\dfrac{1}{\\sqrt{3}}\\).", answer: "\\(\\dfrac{\\pi}{6}\\)" },
        { prompt: "Find the principal value of \\(\\operatorname{cosec}^{-1}\\left(-\\dfrac{2}{\\sqrt{3}}\\right)\\).", answer: "\\(-\\dfrac{\\pi}{3}\\)" },
        { prompt: "Find the principal value of \\(\\sin^{-1}\\dfrac{\\sqrt{3}}{2}\\).", answer: "\\(\\dfrac{\\pi}{3}\\)" },
      ],
      pyqExampleId: "eae8686b-986e-4a98-9ea6-7ce32fd33850",
      traps: [
        {
          title: "The right ratio, the wrong branch",
          body: "In the 2024 MCQ on \\(\\sin^{-1}\\left(-\\dfrac{1}{2}\\right)\\), one option was \\(\\dfrac{4\\pi}{3}\\). Its sine is \\(-\\dfrac{1}{2}\\), but it lies outside \\(\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]\\). The answer is \\(-\\dfrac{\\pi}{6}\\).",
        },
        {
          title: "A negative angle from cos⁻¹",
          body: "Only sin⁻¹, tan⁻¹ and cosec⁻¹ turn a negative number into a negative angle. \\(\\cos^{-1}\\left(-\\dfrac{\\sqrt{3}}{2}\\right)\\) is \\(\\pi - \\dfrac{\\pi}{6} = \\dfrac{5\\pi}{6}\\); the angle \\(-\\dfrac{\\pi}{6}\\) is not even in \\([0, \\pi]\\).",
        },
      ],
    },
  ],
};
