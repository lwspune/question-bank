import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_IT_IDENTITIES_NOTE: SubtopicNote = {
  subtopicName: "Trigonometric Identities",
  title: "Trigonometric Identities: Using and Proving Them",
  oneLineDefinition:
    "A trigonometric identity is an equation true for every angle where both sides are defined, and the three Pythagorean identities are the tools for simplifying an expression and for proving one side equal to the other.",
  whyItMatters:
    "12 questions, the biggest page of the chapter. Every paper from 2023 to 2026 set a written proof with an OR, and the 2026 pair repeated the 2023 pair word for word: the square root of (1 − cos A)/(1 + cos A), and two squared brackets adding up to 7 + tan² A + cot² A. The one-mark parts used an identity directly: cosec² − cot² at 45° (2025) and 60° (2026), √(1 − cos² θ) at 60° (2023) and sin A cosec A + sec A cos A (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmit-three-identities",
      name: "The three identities and their direct use",
      intuition:
        "Pythagoras says the two legs squared add up to the hypotenuse squared. Divide that one fact by each side squared in turn and you get three identities. They let you swap one expression for a simpler one in a single step.",
      definition:
        "- \\(\\sin^2 A + \\cos^2 A = 1\\), for every A from \\(0^\\circ\\) to \\(90^\\circ\\).\n" +
        "- \\(1 + \\tan^2 A = \\sec^2 A\\), for \\(0^\\circ \\le A < 90^\\circ\\).\n" +
        "- \\(1 + \\cot^2 A = \\operatorname{cosec}^2 A\\), for \\(0^\\circ < A \\le 90^\\circ\\).\n" +
        "- Rearranged: \\(\\sec^2 A - \\tan^2 A = 1\\), \\(\\operatorname{cosec}^2 A - \\cot^2 A = 1\\), \\(1 - \\cos^2 A = \\sin^2 A\\).\n" +
        "- A ratio times its flip is 1: \\(\\sin A \\operatorname{cosec} A = \\cos A \\sec A = \\tan A \\cot A = 1\\).\n" +
        "- So an expression like these has the same value at every angle; you need no table.",
      formula: {
        label: "The three identities",
        latex: "\\sin^2 A + \\cos^2 A = 1, \\quad 1 + \\tan^2 A = \\sec^2 A, \\quad 1 + \\cot^2 A = \\operatorname{cosec}^2 A",
      },
      authoredExample: {
        prompt: "Find the value of \\(6\\sec^2 35^\\circ - 6\\tan^2 35^\\circ\\).",
        steps: [
          "Take 6 out: \\(6(\\sec^2 35^\\circ - \\tan^2 35^\\circ)\\).",
          "\\(\\sec^2 A - \\tan^2 A = 1\\) for every A.",
          "So the value is \\(6 \\times 1\\).",
        ],
        answer: "6",
      },
      selfCheckExample: {
        prompt: "Simplify \\((1 - \\sin A)(1 + \\sin A)\\sec^2 A\\).",
        steps: [
          "\\((1 - \\sin A)(1 + \\sin A) = 1 - \\sin^2 A = \\cos^2 A\\).",
          "\\(\\cos^2 A \\times \\sec^2 A = 1\\).",
        ],
        answer: "1",
      },
      practiceSet: [
        { prompt: "Find the value of \\(\\sec A \\cos A + \\cot A \\tan A\\).", answer: "\\(1 + 1 = 2\\)" },
        { prompt: "Find the value of \\(5\\cot^2\\theta - 5\\operatorname{cosec}^2\\theta\\).", answer: "\\(5(\\cot^2\\theta - \\operatorname{cosec}^2\\theta) = 5 \\times (-1) = -5\\)" },
        { prompt: "Write \\(\\cos^2\\theta\\) in terms of \\(\\sin\\theta\\).", answer: "\\(1 - \\sin^2\\theta\\)" },
      ],
      pyqExampleId: "7081aacd-d6b4-4a8e-8739-f060a78b700b",
      traps: [
        {
          title: "Getting the order of subtraction wrong",
          body: "\\(\\operatorname{cosec}^2 A - \\cot^2 A = 1\\), but \\(\\cot^2 A - \\operatorname{cosec}^2 A = -1\\). Check which term comes first, as in the practice rep with 5.",
        },
        {
          title: "Reading sin² A as sin A²",
          body: "\\(\\sin^2 A\\) means \\((\\sin A)^2\\), the ratio squared. The angle is not squared.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmit-sincos-route",
      name: "Proving by turning everything into sin and cos",
      intuition:
        "tan, cot, sec and cosec are all built from sin and cos. Write them that way, put the fractions over one denominator, and an identity usually finishes the job.",
      definition:
        "- Start with the side that looks harder (usually the LHS). Never move terms across the = sign as in an equation.\n" +
        "- Change \\(\\tan A = \\dfrac{\\sin A}{\\cos A}\\), \\(\\cot A = \\dfrac{\\cos A}{\\sin A}\\), \\(\\sec A = \\dfrac{1}{\\cos A}\\), \\(\\operatorname{cosec} A = \\dfrac{1}{\\sin A}\\).\n" +
        "- Add fractions over a common denominator; \\((1 + x)(1 - x) = 1 - x^2\\) often turns it into \\(\\cos^2\\) or \\(\\sin^2\\).\n" +
        "- Take out a common factor: \\(\\cos A\\sin^2 A + \\cos^3 A = \\cos A(\\sin^2 A + \\cos^2 A)\\).\n" +
        "- Finish with \"= RHS\". Each step on its own line earns its mark.",
      authoredExample: {
        prompt: "Prove that \\(\\operatorname{cosec}\\theta\\,(1 - \\cos\\theta)(\\operatorname{cosec}\\theta + \\cot\\theta) = 1\\).",
        steps: [
          "\\(\\operatorname{cosec}\\theta + \\cot\\theta = \\dfrac{1 + \\cos\\theta}{\\sin\\theta}\\).",
          "LHS \\(= \\dfrac{1}{\\sin\\theta} \\times (1 - \\cos\\theta) \\times \\dfrac{1 + \\cos\\theta}{\\sin\\theta}\\).",
          "\\(= \\dfrac{1 - \\cos^2\\theta}{\\sin^2\\theta} = \\dfrac{\\sin^2\\theta}{\\sin^2\\theta}\\).",
          "\\(= 1\\) = RHS.",
        ],
        answer: "LHS = 1 = RHS",
      },
      selfCheckExample: {
        prompt: "Prove that \\(\\tan A + \\cot A = \\sec A \\operatorname{cosec} A\\).",
        steps: [
          "LHS \\(= \\dfrac{\\sin A}{\\cos A} + \\dfrac{\\cos A}{\\sin A} = \\dfrac{\\sin^2 A + \\cos^2 A}{\\sin A \\cos A}\\).",
          "\\(= \\dfrac{1}{\\sin A \\cos A} = \\dfrac{1}{\\cos A} \\times \\dfrac{1}{\\sin A}\\).",
        ],
        answer: "sec A cosec A = RHS",
      },
      practiceSet: [
        { prompt: "Prove that \\(\\sin\\theta \\cot\\theta = \\cos\\theta\\).", answer: "\\(\\sin\\theta \\times \\dfrac{\\cos\\theta}{\\sin\\theta} = \\cos\\theta\\)" },
        { prompt: "Prove that \\(\\operatorname{cosec}\\theta - \\sin\\theta = \\cos\\theta \\cot\\theta\\).", answer: "\\(\\dfrac{1 - \\sin^2\\theta}{\\sin\\theta} = \\dfrac{\\cos^2\\theta}{\\sin\\theta} = \\cos\\theta \\times \\dfrac{\\cos\\theta}{\\sin\\theta}\\)" },
      ],
      pyqExampleId: "8048d73c-bdbc-46eb-a3e2-cd4365589989",
      traps: [
        {
          title: "Treating the proof as an equation",
          body: "Do not take a term to the other side or cross-multiply the two sides. Work on one side until it becomes the other.",
        },
        {
          title: "Adding fractions by adding the bottoms",
          body: "\\(\\dfrac{1}{\\sin A} + \\dfrac{1}{\\cos A}\\) is \\(\\dfrac{\\cos A + \\sin A}{\\sin A \\cos A}\\), not \\(\\dfrac{2}{\\sin A + \\cos A}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmit-expand-square",
      name: "Proving by opening the brackets",
      intuition:
        "When the LHS is a bracket squared, open it with the usual algebra. The middle terms often become plain numbers, because a ratio times its flip is 1, and the squared terms turn into the RHS by an identity.",
      definition:
        "- Use \\((a + b)^2 = a^2 + 2ab + b^2\\) and \\((a - b)^2 = a^2 - 2ab + b^2\\). Do not drop the middle term.\n" +
        "- \\(2\\sin A\\operatorname{cosec} A = 2\\) and \\(2\\cos A\\sec A = 2\\).\n" +
        "- Group \\(\\sin^2 A + \\cos^2 A\\) to make 1.\n" +
        "- Swap \\(\\sec^2 A = 1 + \\tan^2 A\\) and \\(\\operatorname{cosec}^2 A = 1 + \\cot^2 A\\) when the RHS has tan and cot.",
      authoredExample: {
        prompt: "Prove that \\((\\sin A + \\cos A)^2 + (\\sin A - \\cos A)^2 = 2\\).",
        steps: [
          "First bracket: \\(\\sin^2 A + 2\\sin A\\cos A + \\cos^2 A = 1 + 2\\sin A\\cos A\\).",
          "Second bracket: \\(\\sin^2 A - 2\\sin A\\cos A + \\cos^2 A = 1 - 2\\sin A\\cos A\\).",
          "LHS \\(= 1 + 2\\sin A\\cos A + 1 - 2\\sin A\\cos A = 2\\) = RHS.",
        ],
        answer: "LHS = 2 = RHS",
      },
      selfCheckExample: {
        prompt: "Prove that \\((\\tan\\theta + \\cot\\theta)^2 = \\sec^2\\theta + \\operatorname{cosec}^2\\theta\\).",
        steps: [
          "LHS \\(= \\tan^2\\theta + 2\\tan\\theta\\cot\\theta + \\cot^2\\theta = \\tan^2\\theta + 2 + \\cot^2\\theta\\).",
          "\\(= (1 + \\tan^2\\theta) + (1 + \\cot^2\\theta)\\).",
        ],
        answer: "sec² θ + cosec² θ = RHS",
      },
      practiceSet: [
        { prompt: "Simplify \\((\\operatorname{cosec} A + 1)(\\operatorname{cosec} A - 1)\\).", answer: "\\(\\operatorname{cosec}^2 A - 1 = \\cot^2 A\\)" },
        { prompt: "Prove that \\((\\sec A - \\tan A)(\\sec A + \\tan A) = 1\\).", answer: "\\(\\sec^2 A - \\tan^2 A = 1\\)" },
      ],
      pyqExampleId: "adae753c-8d1d-4769-a88b-711b0f0dceb3",
      traps: [
        {
          title: "Forgetting the 2ab term",
          body: "\\((\\tan\\theta + \\cot\\theta)^2\\) is not \\(\\tan^2\\theta + \\cot^2\\theta\\). The middle term \\(2\\tan\\theta\\cot\\theta = 2\\) is what makes the proof work.",
        },
        {
          title: "Counting the 1s",
          body: "In a long expansion, a 1 comes from each identity and a 2 from each middle term. Write every number down and add them in one line at the end.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmit-conjugate",
      name: "Proofs with a square root or a 1 ± ratio denominator",
      intuition:
        "A bottom like \\(1 + \\cos A\\) has a partner \\(1 - \\cos A\\). Multiply top and bottom by the partner and the bottom becomes \\(1 - \\cos^2 A\\), which is a perfect square. Then a square root comes off cleanly.",
      definition:
        "- Multiply top and bottom by the partner (conjugate) of the denominator: \\(1 + x\\) pairs with \\(1 - x\\).\n" +
        "- The bottom becomes \\(1 - \\sin^2 A = \\cos^2 A\\) or \\(1 - \\cos^2 A = \\sin^2 A\\).\n" +
        "- Under a root, make the top a perfect square too, then take the root of top and bottom: \\(\\sqrt{\\dfrac{p^2}{q^2}} = \\dfrac{p}{q}\\) for an acute angle.\n" +
        "- Split the last fraction into two to reach the RHS, for example \\(\\dfrac{1 - \\cos A}{\\sin A} = \\operatorname{cosec} A - \\cot A\\).",
      authoredExample: {
        prompt: "Prove that \\(\\dfrac{\\sin A}{1 - \\cos A} = \\dfrac{1 + \\cos A}{\\sin A}\\).",
        steps: [
          "Multiply top and bottom of the LHS by \\(1 + \\cos A\\).",
          "LHS \\(= \\dfrac{\\sin A(1 + \\cos A)}{1 - \\cos^2 A} = \\dfrac{\\sin A(1 + \\cos A)}{\\sin^2 A}\\).",
          "\\(= \\dfrac{1 + \\cos A}{\\sin A}\\) = RHS.",
        ],
        answer: "LHS = RHS",
      },
      selfCheckExample: {
        prompt: "Prove that \\(\\sqrt{\\dfrac{1 - \\sin\\theta}{1 + \\sin\\theta}} = \\sec\\theta - \\tan\\theta\\).",
        steps: [
          "Multiply top and bottom inside the root by \\(1 - \\sin\\theta\\): \\(\\sqrt{\\dfrac{(1 - \\sin\\theta)^2}{1 - \\sin^2\\theta}} = \\sqrt{\\dfrac{(1 - \\sin\\theta)^2}{\\cos^2\\theta}}\\).",
          "\\(= \\dfrac{1 - \\sin\\theta}{\\cos\\theta} = \\dfrac{1}{\\cos\\theta} - \\dfrac{\\sin\\theta}{\\cos\\theta}\\).",
        ],
        answer: "sec θ − tan θ = RHS",
      },
      practiceSet: [
        { prompt: "Simplify \\((1 + \\sec A)(1 - \\sec A)\\).", answer: "\\(1 - \\sec^2 A = -\\tan^2 A\\)" },
        { prompt: "Show that \\(\\dfrac{1}{\\operatorname{cosec}\\theta - \\cot\\theta} = \\operatorname{cosec}\\theta + \\cot\\theta\\).", answer: "Multiply by \\(\\operatorname{cosec}\\theta + \\cot\\theta\\): the bottom becomes \\(\\operatorname{cosec}^2\\theta - \\cot^2\\theta = 1\\)." },
      ],
      pyqExampleId: "5c1a0ba1-8301-4331-a72f-b1e82be0ac42",
      traps: [
        {
          title: "Taking the root too early",
          body: "\\(\\sqrt{\\dfrac{1 - \\sin\\theta}{1 + \\sin\\theta}}\\) is not \\(\\dfrac{\\sqrt{1} - \\sqrt{\\sin\\theta}}{\\sqrt{1} + \\sqrt{\\sin\\theta}}\\). Make the top and bottom perfect squares first.",
        },
        {
          title: "Multiplying the bottom only",
          body: "Multiplying only the denominator by \\(1 + \\cos A\\) changes the value. Multiply the top by the same thing.",
        },
      ],
    },
  ],
};
