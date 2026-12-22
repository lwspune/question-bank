import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_IT_BRANCHES_NOTE: SubtopicNote = {
  subtopicName: "Domains, Ranges and Principal Value Branches",
  title: "Domains, Ranges and Principal Value Branches",
  oneLineDefinition:
    "Each inverse trigonometric function takes its input from a fixed domain and returns one angle from a fixed interval, called its principal value branch.",
  whyItMatters:
    "4 questions, all one-mark MCQs in Part A: 1 in 2024, 1 in 2025 and 2 in 2026. The 2024 paper asked for the branch of sin⁻¹x, the 2025 paper set a match list on the domain of sin⁻¹x and the ranges of tan⁻¹x and cos⁻¹x, and 2026 asked the domain of tan⁻¹x in Exam 1 and the branch of sec⁻¹x in Exam 2.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kamit-sixbranches",
      name: "The six domains and principal value branches",
      intuition:
        "A trigonometric ratio repeats, so a number like 0.5 is the sine of endless angles. To make an inverse that gives just one answer, the book cuts each ratio down to one stretch of angles where every value turns up exactly once. That stretch is the principal value branch, and the six of them are worth learning as one table.",
      definition:
        "- The **principal value branch** of an inverse trigonometric function is the interval its values are taken from. A value inside that interval is a **principal value**.\n" +
        "- If a question names no branch, the principal value branch is meant.\n" +
        "- **Two families.** sin⁻¹, tan⁻¹ and cosec⁻¹ have branches centred on 0, from \\(-\\dfrac{\\pi}{2}\\) to \\(\\dfrac{\\pi}{2}\\). cos⁻¹, sec⁻¹ and cot⁻¹ have branches from 0 to \\(\\pi\\).\n" +
        "- **The holes.** sec is not defined at \\(\\dfrac{\\pi}{2}\\), so that point is taken out of the sec⁻¹ branch. cosec is not defined at 0, so 0 is taken out of the cosec⁻¹ branch.\n" +
        "- **Round or square brackets.** A round bracket leaves the end out. tan has no value at \\(\\pm\\dfrac{\\pi}{2}\\) and cot has none at 0 and \\(\\pi\\), so those branches have round brackets.\n" +
        "- \\(\\sin^{-1}x\\) is an angle, while \\((\\sin x)^{-1}\\) means \\(\\dfrac{1}{\\sin x}\\).",
      table: {
        columns: ["Function", "Domain", "Principal value branch"],
        rows: [
          {
            cells: ["\\(\\sin^{-1}x\\)", "\\([-1, 1]\\)", "\\(\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]\\)"],
            pyqExampleId: "b0bcb188-21a5-4ac1-80cd-39008caabce3",
            noteAmber: "Board 2024 asked for this branch as an MCQ.",
          },
          { cells: ["\\(\\cos^{-1}x\\)", "\\([-1, 1]\\)", "\\([0, \\pi]\\)"] },
          { cells: ["\\(\\tan^{-1}x\\)", "\\(\\mathbb{R}\\)", "\\(\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)\\)"] },
          { cells: ["\\(\\cot^{-1}x\\)", "\\(\\mathbb{R}\\)", "\\((0, \\pi)\\)"] },
          {
            cells: ["\\(\\sec^{-1}x\\)", "\\(\\mathbb{R} - (-1, 1)\\)", "\\([0, \\pi] - \\left\\{\\dfrac{\\pi}{2}\\right\\}\\)"],
            pyqExampleId: "4180abb1-3928-4974-b2a5-34c7e5dd117a",
            noteAmber: "Board 2026 (Exam 2) asked for this branch. Both ends 0 and π stay in.",
          },
          { cells: ["\\(\\operatorname{cosec}^{-1}x\\)", "\\(\\mathbb{R} - (-1, 1)\\)", "\\(\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right] - \\{0\\}\\)"] },
        ],
      },
      practiceSet: [
        { prompt: "Write the principal value branch of \\(\\operatorname{cosec}^{-1}x\\).", answer: "\\(\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right] - \\{0\\}\\)" },
        { prompt: "Does the angle 0 belong to the principal value branch of \\(\\cot^{-1}x\\)? Give a reason.", answer: "No. The branch is \\((0, \\pi)\\), and 0 is left out because cot is not defined at 0." },
        { prompt: "Write the domain of \\(\\sec^{-1}x\\).", answer: "\\(\\mathbb{R} - (-1, 1)\\), that is \\(x \\le -1\\) or \\(x \\ge 1\\)." },
      ],
      pyqExampleId: "4180abb1-3928-4974-b2a5-34c7e5dd117a",
      traps: [
        {
          title: "Giving sec⁻¹ the cosec⁻¹ branch",
          body: "sec is the reciprocal of cos, so sec⁻¹ belongs to the cos⁻¹ family and runs from 0 to \\(\\pi\\). The interval \\(\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right] - \\{0\\}\\) is the cosec⁻¹ branch, and it is printed as a wrong option for that reason.",
        },
        {
          title: "Taking out the ends instead of the hole",
          body: "sec is defined at 0 and at \\(\\pi\\) (its values there are 1 and \\(-1\\)), so both ends stay in the sec⁻¹ branch with square brackets. Only the single point \\(\\dfrac{\\pi}{2}\\) is removed.",
        },
        {
          title: "Reading sin⁻¹ x as one over sin x",
          body: "The \\(-1\\) in \\(\\sin^{-1}x\\) is not a power. The reciprocal is written \\((\\sin x)^{-1}\\) or \\(\\operatorname{cosec}x\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamit-swapsides",
      name: "Domain and range swap places",
      intuition:
        "An inverse function runs the original one backwards. What went in to the restricted ratio now comes out of the inverse, and what came out now goes in. So you never need to learn a domain and a range separately: read one off the other.",
      definition:
        "- Restrict the ratio to its branch first. Its values there form the **domain** of the inverse, and the branch itself is the **range** of the inverse.\n" +
        "- sin and cos take values only from \\(-1\\) to 1, so sin⁻¹ and cos⁻¹ have domain \\([-1, 1]\\).\n" +
        "- tan and cot take every real value on their branches, so tan⁻¹ and cot⁻¹ have domain \\(\\mathbb{R}\\), which is \\((-\\infty, \\infty)\\).\n" +
        "- sec and cosec never lie strictly between \\(-1\\) and 1, so sec⁻¹ and cosec⁻¹ have domain \\(\\mathbb{R} - (-1, 1)\\).\n" +
        "- For \\(\\sin^{-1}(f(x))\\) or \\(\\cos^{-1}(f(x))\\), the inside must obey \\(-1 \\le f(x) \\le 1\\).",
      formula: {
        label: "An inverse swaps domain and range",
        latex: "\\tan : \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right) \\to \\mathbb{R} \\quad\\text{gives}\\quad \\tan^{-1} : \\mathbb{R} \\to \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)",
      },
      authoredExample: {
        prompt: "Use the restricted cot function to write the domain and the range of \\(\\cot^{-1}x\\).",
        steps: [
          "cot is restricted to \\((0, \\pi)\\). As the angle moves from just above 0 to just below \\(\\pi\\), \\(\\cot\\) falls from very large positive values to very large negative values, taking every real value once.",
          "So the values of the restricted cot fill \\(\\mathbb{R}\\). This is the domain of \\(\\cot^{-1}x\\).",
          "The angles used, \\((0, \\pi)\\), are the range of \\(\\cot^{-1}x\\).",
        ],
        answer: "Domain \\(\\mathbb{R}\\), range \\((0, \\pi)\\).",
      },
      selfCheckExample: {
        prompt: "Which of \\([-1, 1]\\) and \\([0, \\pi]\\) is the domain of \\(\\cos^{-1}x\\), and which is its range?",
        steps: ["cos on \\([0, \\pi]\\) takes the values from \\(-1\\) to 1."],
        answer: "Domain \\([-1, 1]\\), range \\([0, \\pi]\\).",
      },
      practiceSet: [
        { prompt: "Match (a) the domain of \\(\\operatorname{cosec}^{-1}x\\) and (b) the range of \\(\\cot^{-1}x\\) with (i) \\((0, \\pi)\\) and (ii) \\(\\mathbb{R} - (-1, 1)\\).", answer: "(a) with (ii), (b) with (i)." },
        { prompt: "Find the domain of \\(\\sin^{-1}(x - 2)\\).", answer: "\\(-1 \\le x - 2 \\le 1\\), so \\(1 \\le x \\le 3\\), that is \\([1, 3]\\)." },
        { prompt: "Explain why \\(\\cos^{-1}4\\) has no value.", answer: "The domain of \\(\\cos^{-1}x\\) is \\([-1, 1]\\), and 4 lies outside it: no angle has cosine 4." },
      ],
      pyqExampleId: "eb888a13-9362-481a-999f-7cb64374d4b0",
      traps: [
        {
          title: "Giving the range when the domain is asked",
          body: "The 2026 Exam 1 MCQ on the domain of tan⁻¹x printed \\(\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)\\) as an option. That interval is its range. A domain is a set of numbers you may put in; for tan⁻¹ that is every real number.",
        },
        {
          title: "Writing [−1, 1] for every inverse",
          body: "Only sin⁻¹ and cos⁻¹ are limited to \\([-1, 1]\\). tan⁻¹ and cot⁻¹ accept every real number, and sec⁻¹ and cosec⁻¹ accept exactly the numbers outside \\((-1, 1)\\).",
        },
      ],
    },
  ],
};
