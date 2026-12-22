import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_IT_IDENTITIES_NOTE: SubtopicNote = {
  subtopicName: "Trigonometric Identities",
  title: "Trigonometric Identities",
  oneLineDefinition:
    "sin²A + cos²A = 1, 1 + tan²A = sec²A and 1 + cot²A = cosec²A hold for every angle where the ratios are defined, and they turn a long expression into one ratio or a number.",
  whyItMatters:
    "6 questions. Every paper from 2023 to 2026 set a proof of an identity: three marks in 2023 (both the question and its OR), 2025 and 2026, and two marks in 2024. The 2024 paper also had a one-mark MCQ on sin²θ + cos²θ = 1. The usual proof adds two fractions, or turns every ratio into sin and cos.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmit-three-identities",
      name: "The three identities and how to use them",
      intuition:
        "All three come from Pythagoras. In a right triangle, opposite² + adjacent² = hypotenuse². Divide both sides by hypotenuse², by adjacent² or by opposite², and you get the three identities one after another.",
      definition:
        "- \\(\\sin^2 A + \\cos^2 A = 1\\), so \\(1 - \\cos^2 A = \\sin^2 A\\) and \\(1 - \\sin^2 A = \\cos^2 A\\).\n" +
        "- \\(1 + \\tan^2 A = \\sec^2 A\\), so \\(\\sec^2 A - 1 = \\tan^2 A\\) and \\(\\sec^2 A - \\tan^2 A = 1\\).\n" +
        "- \\(1 + \\cot^2 A = \\operatorname{cosec}^2 A\\), so \\(\\operatorname{cosec}^2 A - 1 = \\cot^2 A\\).\n" +
        "- \\(\\sin^2 A\\) means \\((\\sin A)^2\\).\n" +
        "- For an acute angle every ratio is positive, so \\(\\sqrt{\\sin^2 A} = \\sin A\\).\n" +
        "- **To simplify:** take out a common number, spot one of the forms above, and replace it.",
      formula: {
        label: "The three identities",
        latex: "\\sin^2 A + \\cos^2 A = 1, \\quad 1 + \\tan^2 A = \\sec^2 A, \\quad 1 + \\cot^2 A = \\operatorname{cosec}^2 A",
      },
      authoredExample: {
        prompt: "Simplify: (a) \\(6 - 6\\sin^2 A\\); (b) \\((1 + \\tan^2\\theta)\\cos^2\\theta\\); (c) \\(\\sqrt{\\operatorname{cosec}^2\\theta - 1}\\) for an acute angle θ.",
        steps: [
          "(a) \\(6(1 - \\sin^2 A) = 6\\cos^2 A\\).",
          "(b) \\(1 + \\tan^2\\theta = \\sec^2\\theta = \\dfrac{1}{\\cos^2\\theta}\\), so the product is \\(\\dfrac{1}{\\cos^2\\theta} \\times \\cos^2\\theta = 1\\).",
          "(c) \\(\\operatorname{cosec}^2\\theta - 1 = \\cot^2\\theta\\), and \\(\\sqrt{\\cot^2\\theta} = \\cot\\theta\\) since θ is acute.",
        ],
        answer: "(a) \\(6\\cos^2 A\\); (b) 1; (c) \\(\\cot\\theta\\)",
      },
      selfCheckExample: {
        prompt: "If \\(\\sec\\theta = \\dfrac{13}{5}\\) and θ is acute, find \\(\\tan\\theta\\) using \\(1 + \\tan^2\\theta = \\sec^2\\theta\\).",
        steps: [
          "\\(\\tan^2\\theta = \\sec^2\\theta - 1 = \\dfrac{169}{25} - 1 = \\dfrac{144}{25}\\).",
          "θ is acute, so \\(\\tan\\theta\\) is positive.",
        ],
        answer: "\\(\\tan\\theta = \\dfrac{12}{5}\\)",
      },
      practiceSet: [
        { prompt: "Simplify \\((\\sec\\theta - \\tan\\theta)(\\sec\\theta + \\tan\\theta)\\).", answer: "\\(\\sec^2\\theta - \\tan^2\\theta = 1\\)" },
        { prompt: "Simplify \\(2\\operatorname{cosec}^2\\theta - 2\\cot^2\\theta + 1\\).", answer: "\\(2(\\operatorname{cosec}^2\\theta - \\cot^2\\theta) + 1 = 2 + 1 = 3\\)" },
        { prompt: "Simplify \\(\\cot\\theta \\sin\\theta\\).", answer: "\\(\\dfrac{\\cos\\theta}{\\sin\\theta} \\times \\sin\\theta = \\cos\\theta\\)" },
      ],
      pyqExampleId: "efc745c5-c4e3-472d-b180-7dfdf9b71c3f",
      traps: [
        {
          title: "Taking the root term by term",
          body: "√(sec²θ − 1) is √(tan²θ) = tan θ. It is not sec θ − 1: a square root cannot be split across a minus sign.",
        },
        {
          title: "The sign of a rearranged identity",
          body: "cosec²A − cot²A = 1, but cot²A − cosec²A = −1. Read which term comes first before you replace it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmit-two-fractions",
      name: "Proving an identity by adding two fractions",
      intuition:
        "Many Karnataka proofs add a fraction to its own upside-down partner. Put them over one common denominator, expand the square on top, and an identity appears that makes the top a multiple of the bottom. Then cancel.",
      definition:
        "- Start from the harder side, usually the LHS, and never move terms across the equals sign.\n" +
        "- **Step 1:** take the product of the two denominators as the common denominator.\n" +
        "- **Step 2:** expand the square on top: \\((1 + x)^2 = 1 + 2x + x^2\\).\n" +
        "- **Step 3:** replace a pair such as \\(\\sin^2 A + \\cos^2 A\\) by 1, or \\(\\tan^2 A\\) by \\(\\sec^2 A - 1\\).\n" +
        "- **Step 4:** take the common factor out of the top, cancel it with the same factor below, and write = RHS.",
      formula: {
        label: "Adding two fractions",
        latex: "\\frac{a}{b} + \\frac{b}{a} = \\frac{a^2 + b^2}{ab}",
      },
      authoredExample: {
        prompt: "Prove that \\(\\dfrac{\\tan A}{1 + \\sec A} + \\dfrac{1 + \\sec A}{\\tan A} = 2\\operatorname{cosec} A\\).",
        steps: [
          "LHS \\(= \\dfrac{\\tan^2 A + (1 + \\sec A)^2}{\\tan A(1 + \\sec A)} = \\dfrac{\\tan^2 A + 1 + 2\\sec A + \\sec^2 A}{\\tan A(1 + \\sec A)}\\).",
          "\\(\\tan^2 A + 1 = \\sec^2 A\\), so the top is \\(2\\sec^2 A + 2\\sec A = 2\\sec A(\\sec A + 1)\\).",
          "LHS \\(= \\dfrac{2\\sec A(1 + \\sec A)}{\\tan A(1 + \\sec A)} = \\dfrac{2\\sec A}{\\tan A}\\).",
          "\\(\\dfrac{2\\sec A}{\\tan A} = \\dfrac{2}{\\cos A} \\times \\dfrac{\\cos A}{\\sin A} = \\dfrac{2}{\\sin A} = 2\\operatorname{cosec} A =\\) RHS.",
        ],
        answer: "LHS = RHS, so the identity is proved.",
      },
      selfCheckExample: {
        prompt: "Prove that \\(\\dfrac{1}{1 + \\sin A} + \\dfrac{1}{1 - \\sin A} = 2\\sec^2 A\\).",
        steps: [
          "LHS \\(= \\dfrac{(1 - \\sin A) + (1 + \\sin A)}{(1 + \\sin A)(1 - \\sin A)} = \\dfrac{2}{1 - \\sin^2 A}\\).",
          "\\(1 - \\sin^2 A = \\cos^2 A\\), so LHS \\(= \\dfrac{2}{\\cos^2 A} = 2\\sec^2 A =\\) RHS.",
        ],
        answer: "LHS = RHS",
      },
      practiceSet: [
        { prompt: "Prove that \\(\\dfrac{\\cos A}{1 - \\sin A} - \\dfrac{\\cos A}{1 + \\sin A} = 2\\tan A\\).", answer: "Top \\(= \\cos A(1 + \\sin A) - \\cos A(1 - \\sin A) = 2\\sin A\\cos A\\), bottom \\(= \\cos^2 A\\), so LHS \\(= \\dfrac{2\\sin A}{\\cos A} = 2\\tan A\\)" },
        { prompt: "Prove that \\(\\dfrac{1}{\\sec A - 1} + \\dfrac{1}{\\sec A + 1} = 2\\operatorname{cosec} A\\cot A\\).", answer: "LHS \\(= \\dfrac{2\\sec A}{\\sec^2 A - 1} = \\dfrac{2\\sec A}{\\tan^2 A} = \\dfrac{2}{\\cos A} \\times \\dfrac{\\cos^2 A}{\\sin^2 A} = \\dfrac{2\\cos A}{\\sin^2 A} = 2\\operatorname{cosec} A\\cot A\\)" },
      ],
      pyqExampleId: "3fb0fd0a-3090-45c8-8832-d550f2b788d3",
      traps: [
        {
          title: "Squaring a bracket without the middle term",
          body: "(1 + sec A)² is 1 + 2 sec A + sec²A. Dropping the 2 sec A term leaves nothing to cancel later, and the proof stalls.",
        },
        {
          title: "Working on both sides at once",
          body: "Do not cross-multiply the two sides of what you are asked to prove. Simplify one side until it becomes the other, and end with = RHS; that last line carries a mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmit-convert",
      name: "Proving by sin and cos, or by a conjugate",
      intuition:
        "When an identity mixes cosec, sec, tan and cot, write every one in sin and cos: the expression usually falls apart into something simple. Under a square root, multiply top and bottom by the conjugate so that the bottom becomes a perfect square.",
      definition:
        "- **Change to sin and cos:** \\(\\tan A = \\dfrac{\\sin A}{\\cos A}\\), \\(\\sec A = \\dfrac{1}{\\cos A}\\), and so on, then combine.\n" +
        "- **Take a factor out:** in \\(\\sin A + \\sin A\\cos A\\), take \\(\\sin A\\) out to get \\(\\sin A(1 + \\cos A)\\), then cancel factors, never single terms.\n" +
        "- **Divide top and bottom** by the same ratio to bring in the RHS's ratios: dividing \\(1 + \\cos A\\) by \\(\\cos A\\) gives \\(\\sec A + 1\\).\n" +
        "- **Root of a fraction:** multiply top and bottom by the conjugate (\\(1 - \\sin A\\) for \\(1 + \\sin A\\)); the bottom becomes \\(1 - \\sin^2 A = \\cos^2 A\\), a perfect square.\n" +
        "- If both sides are long, simplify LHS and RHS on separate lines to the same expression, then write LHS = RHS.",
      formula: {
        label: "Conjugate pairs",
        latex: "(1 - \\sin A)(1 + \\sin A) = \\cos^2 A, \\quad (\\sec A - 1)(\\sec A + 1) = \\tan^2 A",
      },
      authoredExample: {
        prompt: "Prove that \\((\\sec A - \\tan A)(1 + \\sin A) = \\cos A\\).",
        steps: [
          "\\(\\sec A - \\tan A = \\dfrac{1}{\\cos A} - \\dfrac{\\sin A}{\\cos A} = \\dfrac{1 - \\sin A}{\\cos A}\\).",
          "LHS \\(= \\dfrac{(1 - \\sin A)(1 + \\sin A)}{\\cos A} = \\dfrac{1 - \\sin^2 A}{\\cos A}\\).",
          "\\(1 - \\sin^2 A = \\cos^2 A\\), so LHS \\(= \\dfrac{\\cos^2 A}{\\cos A} = \\cos A =\\) RHS.",
        ],
        answer: "LHS = RHS, so the identity is proved.",
      },
      selfCheckExample: {
        prompt: "Prove that \\(\\sqrt{\\dfrac{\\sec A - 1}{\\sec A + 1}} = \\dfrac{\\sec A - 1}{\\tan A}\\) for an acute angle A.",
        steps: [
          "Multiply top and bottom under the root by \\(\\sec A - 1\\): \\(\\sqrt{\\dfrac{(\\sec A - 1)^2}{\\sec^2 A - 1}}\\).",
          "\\(\\sec^2 A - 1 = \\tan^2 A\\), so this is \\(\\sqrt{\\dfrac{(\\sec A - 1)^2}{\\tan^2 A}} = \\dfrac{\\sec A - 1}{\\tan A}\\) = RHS.",
        ],
        answer: "LHS = RHS",
      },
      practiceSet: [
        { prompt: "Prove that \\(\\dfrac{\\sin\\theta + \\sin\\theta\\cos\\theta}{\\sin\\theta - \\sin\\theta\\cos\\theta} = \\dfrac{\\sec\\theta + 1}{\\sec\\theta - 1}\\).", answer: "Take \\(\\sin\\theta\\) out: \\(\\dfrac{1 + \\cos\\theta}{1 - \\cos\\theta}\\). Divide top and bottom by \\(\\cos\\theta\\): \\(\\dfrac{\\sec\\theta + 1}{\\sec\\theta - 1}\\)" },
        { prompt: "Prove that \\((\\operatorname{cosec}\\theta - \\cot\\theta)(1 + \\cos\\theta) = \\sin\\theta\\).", answer: "\\(\\dfrac{1 - \\cos\\theta}{\\sin\\theta}(1 + \\cos\\theta) = \\dfrac{1 - \\cos^2\\theta}{\\sin\\theta} = \\dfrac{\\sin^2\\theta}{\\sin\\theta} = \\sin\\theta\\)" },
      ],
      pyqExampleId: "7aa3554d-6a22-4c88-adc7-32bb05f1e83d",
      traps: [
        {
          title: "Cancelling a term instead of a factor",
          body: "In (sin A + sin A cos A)/sin A you may not strike out one sin A on top. Take sin A out of both terms first; then it cancels as a factor and leaves 1 + cos A.",
        },
        {
          title: "Multiplying only the bottom",
          body: "Under a root, the conjugate goes on top and bottom together. Multiplying the bottom alone changes the value of the fraction.",
        },
        {
          title: "Forgetting to write the last line",
          body: "When LHS and RHS are simplified on separate lines to the same thing, write LHS = RHS at the end. Without it the proof is not finished.",
        },
      ],
    },
  ],
};
