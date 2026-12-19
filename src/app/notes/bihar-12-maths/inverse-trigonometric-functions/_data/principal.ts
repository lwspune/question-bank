import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_IT_PRINCIPAL_NOTE: SubtopicNote = {
  subtopicName: "Domains, Ranges and Principal Value Branches",
  title: "Domains, Ranges and Principal Value Branches",
  oneLineDefinition:
    "Each inverse trigonometric function returns one angle from a fixed interval, its principal value branch, and a negative input decides which end of that interval the answer sits in.",
  whyItMatters:
    "5 questions: 1 in 2024, 3 in 2025 and 1 in 2026, four MCQs and one 2-mark answer. Each asks for a principal value: cos⁻¹(−1/2) = 2π/3, tan⁻¹(−√3) = −π/3, tan⁻¹(−1/√3) = −π/6, the written cosec⁻¹2 = π/6, and tan⁻¹√3 − cot⁻¹(−√3) = −π/2. Four of the five have a negative input.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmit-branch",
      name: "Principal values of sin⁻¹, cos⁻¹ and tan⁻¹",
      intuition:
        "sin, cos and tan repeat forever, so to undo them you must pick one stretch of angles. sin⁻¹ and tan⁻¹ pick the stretch around 0; cos⁻¹ picks 0 to π, so it never gives a negative angle.",
      definition:
        "- \\(\\sin^{-1}x\\): domain \\([-1, 1]\\), range \\(\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]\\).\n" +
        "- \\(\\cos^{-1}x\\): domain \\([-1, 1]\\), range \\([0, \\pi]\\).\n" +
        "- \\(\\tan^{-1}x\\): domain all real x, range \\(\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)\\).\n" +
        "- Negative inputs: \\(\\sin^{-1}(-x) = -\\sin^{-1}x\\) and \\(\\tan^{-1}(-x) = -\\tan^{-1}x\\), but \\(\\cos^{-1}(-x) = \\pi - \\cos^{-1}x\\).\n" +
        "- Method: find the acute angle for the positive input, then apply the rule for the sign.",
      formula: {
        label: "Negative inputs",
        latex: "\\sin^{-1}(-x) = -\\sin^{-1}x,\\; \\tan^{-1}(-x) = -\\tan^{-1}x,\\; \\cos^{-1}(-x) = \\pi - \\cos^{-1}x",
      },
      authoredExample: {
        prompt: "Find the principal value of \\(\\sin^{-1}\\left(-\\dfrac{\\sqrt{3}}{2}\\right)\\).",
        steps: [
          "For the positive input, \\(\\sin^{-1}\\dfrac{\\sqrt{3}}{2} = \\dfrac{\\pi}{3}\\).",
          "sin⁻¹ keeps the minus sign outside.",
        ],
        answer: "\\(-\\dfrac{\\pi}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\cos^{-1}\\dfrac{1}{\\sqrt{2}}\\).",
        steps: ["\\(\\cos\\dfrac{\\pi}{4} = \\dfrac{1}{\\sqrt{2}}\\), and \\(\\dfrac{\\pi}{4}\\) is in \\([0, \\pi]\\)."],
        answer: "\\(\\dfrac{\\pi}{4}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\cos^{-1}\\left(-\\dfrac{\\sqrt{3}}{2}\\right)\\).", answer: "\\(\\dfrac{5\\pi}{6}\\)" },
        { prompt: "Find \\(\\sin^{-1}(-1)\\).", answer: "\\(-\\dfrac{\\pi}{2}\\)" },
        { prompt: "Find \\(\\tan^{-1}1 + \\tan^{-1}(-1)\\).", answer: "0" },
      ],
      pyqExampleId: "63306229-8cf7-445b-a509-7f6694b7db34",
      traps: [
        {
          title: "A negative cos⁻¹",
          body: "\\(\\cos^{-1}\\left(-\\dfrac{1}{2}\\right)\\) is \\(\\pi - \\dfrac{\\pi}{3} = \\dfrac{2\\pi}{3}\\), never \\(-\\dfrac{\\pi}{3}\\). cos⁻¹ only gives angles from 0 to π.",
        },
        {
          title: "Shifting tan⁻¹ by π",
          body: "\\(\\tan^{-1}(-\\sqrt{3}) = -\\dfrac{\\pi}{3}\\). The option \\(\\dfrac{2\\pi}{3}\\) has the right tangent but lies outside \\(\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmit-recipbranch",
      name: "Principal values of cosec⁻¹, sec⁻¹ and cot⁻¹",
      intuition:
        "Each reciprocal inverse copies the range of its partner: cosec⁻¹ copies sin⁻¹ and sec⁻¹ copies cos⁻¹, each with the one angle removed where the function is not defined. cot⁻¹ runs from 0 to π, like cos⁻¹.",
      definition:
        "- \\(\\operatorname{cosec}^{-1}x\\): \\(|x| \\ge 1\\), range \\(\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right] - \\{0\\}\\).\n" +
        "- \\(\\sec^{-1}x\\): \\(|x| \\ge 1\\), range \\([0, \\pi] - \\left\\{\\dfrac{\\pi}{2}\\right\\}\\).\n" +
        "- \\(\\cot^{-1}x\\): all real x, range \\((0, \\pi)\\).\n" +
        "- Negative inputs: \\(\\operatorname{cosec}^{-1}(-x) = -\\operatorname{cosec}^{-1}x\\); \\(\\sec^{-1}(-x) = \\pi - \\sec^{-1}x\\); \\(\\cot^{-1}(-x) = \\pi - \\cot^{-1}x\\).\n" +
        "- Turn the question round: \\(\\operatorname{cosec}^{-1}2 = y\\) means \\(\\sin y = \\dfrac{1}{2}\\).",
      formula: {
        label: "Negative inputs, reciprocal functions",
        latex: "\\operatorname{cosec}^{-1}(-x) = -\\operatorname{cosec}^{-1}x,\\; \\sec^{-1}(-x) = \\pi - \\sec^{-1}x,\\; \\cot^{-1}(-x) = \\pi - \\cot^{-1}x",
      },
      authoredExample: {
        prompt: "Find the principal value of \\(\\sec^{-1}(-\\sqrt{2})\\).",
        steps: [
          "\\(\\sec^{-1}\\sqrt{2} = \\dfrac{\\pi}{4}\\), since \\(\\cos\\dfrac{\\pi}{4} = \\dfrac{1}{\\sqrt{2}}\\).",
          "sec⁻¹ of a negative input is \\(\\pi\\) minus that angle.",
        ],
        answer: "\\(\\dfrac{3\\pi}{4}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\cot^{-1}1\\).",
        steps: ["\\(\\cot\\dfrac{\\pi}{4} = 1\\)."],
        answer: "\\(\\dfrac{\\pi}{4}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\operatorname{cosec}^{-1}(-2)\\).", answer: "\\(-\\dfrac{\\pi}{6}\\)" },
        { prompt: "Find \\(\\cot^{-1}(-1)\\).", answer: "\\(\\dfrac{3\\pi}{4}\\)" },
        { prompt: "Find \\(\\sec^{-1}2\\).", answer: "\\(\\dfrac{\\pi}{3}\\)" },
      ],
      pyqExampleId: "fe57f038-2fe4-4089-bd3e-62d3f852fdb7",
      traps: [
        {
          title: "A negative cot⁻¹",
          body: "\\(\\cot^{-1}(-\\sqrt{3}) = \\pi - \\dfrac{\\pi}{6} = \\dfrac{5\\pi}{6}\\), not \\(-\\dfrac{\\pi}{6}\\). Using \\(-\\dfrac{\\pi}{6}\\) turns \\(\\dfrac{\\pi}{3} - \\cot^{-1}(-\\sqrt{3})\\) into \\(\\dfrac{\\pi}{2}\\), a wrong option, instead of \\(-\\dfrac{\\pi}{2}\\).",
        },
        {
          title: "Confusing cosec with cos",
          body: "\\(\\operatorname{cosec}^{-1}2\\) means sin y = 1/2, so \\(y = \\dfrac{\\pi}{6}\\). Reading it as cos y = 1/2 gives \\(\\dfrac{\\pi}{3}\\).",
        },
      ],
    },
  ],
};
