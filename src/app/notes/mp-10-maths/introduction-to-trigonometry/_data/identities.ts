import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_IT_IDENTITIES_NOTE: SubtopicNote = {
  subtopicName: "Trigonometric Identities",
  title: "Trigonometric Identities",
  oneLineDefinition:
    "sin²A + cos²A = 1, 1 + tan²A = sec²A and 1 + cot²A = cosec²A are true for every angle where the ratios exist, and they shrink long expressions to a single ratio or a number.",
  whyItMatters:
    "5 questions. Four are the match-the-column question of every paper from 2023 to 2026, where the trigonometry parts ask for 9 sec²A − 9 tan²A, sec²θ − 1, sin²25° + cos²25°, √(1 − sin²θ) and the value of a ratio at a standard angle, mixed in with area and volume parts from other chapters. The fifth is the 2026 OR, a two-mark proof of an identity.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmit-simplify",
      name: "The three identities and simplifying with them",
      intuition:
        "All three identities are Pythagoras in disguise. Take AB² + BC² = AC² in a right triangle and divide it by AC², by AB² or by BC²: each division gives one identity. To simplify, change everything into sin and cos and watch for one of them to appear.",
      definition:
        "- \\(\\sin^2 A + \\cos^2 A = 1\\), so \\(1 - \\sin^2 A = \\cos^2 A\\) and \\(1 - \\cos^2 A = \\sin^2 A\\).\n" +
        "- \\(1 + \\tan^2 A = \\sec^2 A\\), so \\(\\sec^2 A - \\tan^2 A = 1\\) and \\(\\sec^2 A - 1 = \\tan^2 A\\).\n" +
        "- \\(1 + \\cot^2 A = \\operatorname{cosec}^2 A\\), so \\(\\operatorname{cosec}^2 A - \\cot^2 A = 1\\).\n" +
        "- A ratio times its flip is 1: \\(\\sin A \\operatorname{cosec} A = 1\\), \\(\\tan A \\cot A = 1\\).\n" +
        "- **To simplify:** take out any common number, write each ratio in sin and cos, combine, then use an identity.\n" +
        "- **In the match question:** Column B has more entries than Column A, so some are never used. Parts on areas, volumes or distance come from other chapters; answer each part on its own.",
      formula: {
        label: "The three identities",
        latex: "\\sin^2 A + \\cos^2 A = 1, \\quad 1 + \\tan^2 A = \\sec^2 A, \\quad 1 + \\cot^2 A = \\operatorname{cosec}^2 A",
      },
      authoredExample: {
        prompt: "Simplify: (a) \\(5\\operatorname{cosec}^2\\theta - 5\\cot^2\\theta\\); (b) \\(\\sin^2\\theta\\,(1 + \\cot^2\\theta)\\); (c) \\(\\cos\\theta \\tan\\theta\\).",
        steps: [
          "(a) \\(5(\\operatorname{cosec}^2\\theta - \\cot^2\\theta) = 5 \\times 1 = 5\\).",
          "(b) \\(1 + \\cot^2\\theta = \\operatorname{cosec}^2\\theta = \\dfrac{1}{\\sin^2\\theta}\\), so the product is \\(\\sin^2\\theta \\times \\dfrac{1}{\\sin^2\\theta} = 1\\).",
          "(c) \\(\\cos\\theta \\times \\dfrac{\\sin\\theta}{\\cos\\theta} = \\sin\\theta\\).",
        ],
        answer: "(a) 5; (b) 1; (c) \\(\\sin\\theta\\)",
      },
      selfCheckExample: {
        prompt: "Simplify \\(\\tan^2\\theta - \\sec^2\\theta\\).",
        steps: [
          "\\(\\sec^2\\theta = 1 + \\tan^2\\theta\\).",
          "\\(\\tan^2\\theta - (1 + \\tan^2\\theta) = -1\\).",
        ],
        answer: "\\(-1\\)",
      },
      practiceSet: [
        { prompt: "Simplify \\(3\\sin^2 A + 3\\cos^2 A\\).", answer: "\\(3(\\sin^2 A + \\cos^2 A) = 3\\)" },
        { prompt: "Simplify \\((1 - \\cos^2 A)(1 + \\cot^2 A)\\).", answer: "\\(\\sin^2 A \\times \\operatorname{cosec}^2 A = 1\\)" },
        { prompt: "Simplify \\(\\sqrt{\\sec^2\\theta - 1}\\) for an acute angle θ.", answer: "\\(\\sqrt{\\tan^2\\theta} = \\tan\\theta\\)" },
      ],
      pyqExampleId: "d4f539ca-cd19-459d-9511-79176e1af6fa",
      traps: [
        {
          title: "Looking up the angle in sin² + cos²",
          body: "sin² 73° + cos² 73° is 1 straight away, whatever the angle. There is no need to know sin 73°; the identity holds for every angle.",
        },
        {
          title: "Getting the sign wrong",
          body: "sec² θ − tan² θ = 1, but tan² θ − sec² θ = −1. Check which term comes first before you write the answer.",
        },
        {
          title: "Forcing every Column B entry into use",
          body: "Column B carries one or two extra entries. Match each part of Column A to its own answer and leave the extras alone.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmit-prove",
      name: "Proving an identity",
      intuition:
        "A proof is a chain of small, true changes. Begin with the longer side, change it one step at a time, and stop when it has become the other side. Most chains start by writing every ratio in sin and cos.",
      definition:
        "- Begin with the **longer side** (usually the LHS) and change it until it equals the other side. Never move terms across the = sign.\n" +
        "- Write cosec, sec, tan and cot in sin and cos, and take an LCM if there are fractions.\n" +
        "- Look for \\(1 - \\sin^2 A\\) or \\(1 - \\cos^2 A\\) and replace it using \\(\\sin^2 A + \\cos^2 A = 1\\).\n" +
        "- A difference of squares factorises: \\(1 - \\sin^2 A = (1 - \\sin A)(1 + \\sin A)\\). Cancel a common factor only when it multiplies the whole top and the whole bottom.\n" +
        "- Write each step on its own line and finish with **LHS = RHS, hence proved**.",
      formula: {
        label: "Factor a difference of squares",
        latex: "\\cos^2 A = 1 - \\sin^2 A = (1 - \\sin A)\\,(1 + \\sin A)",
      },
      authoredExample: {
        prompt: "Prove that \\(\\dfrac{1 + \\tan^2 A}{1 + \\cot^2 A} = \\tan^2 A\\).",
        steps: [
          "LHS \\(= \\dfrac{\\sec^2 A}{\\operatorname{cosec}^2 A}\\), using the two identities.",
          "\\(= \\dfrac{1/\\cos^2 A}{1/\\sin^2 A} = \\dfrac{\\sin^2 A}{\\cos^2 A}\\).",
          "\\(= \\tan^2 A =\\) RHS.",
        ],
        answer: "LHS = RHS, hence proved",
      },
      selfCheckExample: {
        prompt: "Prove that \\(\\dfrac{\\sin A}{1 + \\cos A} = \\dfrac{1 - \\cos A}{\\sin A}\\).",
        steps: [
          "Multiply the top and bottom of the LHS by \\(1 - \\cos A\\): \\(\\dfrac{\\sin A\\,(1 - \\cos A)}{1 - \\cos^2 A}\\).",
          "\\(1 - \\cos^2 A = \\sin^2 A\\), so LHS \\(= \\dfrac{\\sin A\\,(1 - \\cos A)}{\\sin^2 A}\\).",
          "Cancel one \\(\\sin A\\): \\(\\dfrac{1 - \\cos A}{\\sin A} =\\) RHS.",
        ],
        answer: "LHS = RHS, hence proved",
      },
      practiceSet: [
        { prompt: "Prove that \\(\\tan\\theta + \\cot\\theta = \\sec\\theta \\operatorname{cosec}\\theta\\).", answer: "LHS \\(= \\dfrac{\\sin^2\\theta + \\cos^2\\theta}{\\sin\\theta\\cos\\theta} = \\dfrac{1}{\\sin\\theta\\cos\\theta}\\), which is RHS" },
        { prompt: "Prove that \\((\\sin A + \\cos A)^2 + (\\sin A - \\cos A)^2 = 2\\).", answer: "Expand: \\(2\\sin^2 A + 2\\cos^2 A\\), as the \\(2\\sin A\\cos A\\) terms cancel, and this is \\(2 \\times 1 = 2\\)" },
      ],
      pyqExampleId: "f5395a02-851b-4e5f-bfc3-bb43bf8f2fca",
      traps: [
        {
          title: "Taking 1 − sin²A as a perfect square",
          body: "1 − sin²A is (1 − sin A)(1 + sin A), not (1 − sin A)². Writing it as a square leads to a wrong cancel and a proof that does not close.",
        },
        {
          title: "Working on both sides as if solving",
          body: "Moving a term from one side to the other assumes the very thing you have to prove. Change one side only, or simplify each side on its own until both match.",
        },
        {
          title: "Skipping the steps",
          body: "A two-mark proof earns its marks line by line. Show the change into sin and cos and the identity you used; a proof that jumps from the question to the answer scores little.",
        },
      ],
    },
  ],
};
