import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_IT_RATIOS_NOTE: SubtopicNote = {
  subtopicName: "Trigonometric Ratios of an Acute Angle",
  title: "The Six Ratios and Finding Them from One",
  oneLineDefinition:
    "In a right triangle, sin A = opposite/hypotenuse, cos A = adjacent/hypotenuse and tan A = opposite/adjacent; cosec, sec and cot are their reciprocals.",
  whyItMatters:
    "56 questions, thirty-three of them from the board papers. Every year from 2023 to 2026 the board gave one ratio and asked for another, most often as a one-mark MCQ; some years it asked for the value of a whole expression built from that one ratio.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmit-ratios",
      name: "The six ratios from one given ratio",
      intuition:
        "One ratio fixes the shape of the right triangle. Write it as two sides, find the third by Pythagoras, and every other ratio can be read off the same triangle.",
      definition:
        "- For angle A in a right triangle: **opposite** is the side facing A, **adjacent** is the side next to A (not the hypotenuse).\n" +
        "- \\(\\sin A = \\dfrac{\\text{opp}}{\\text{hyp}}\\), \\(\\cos A = \\dfrac{\\text{adj}}{\\text{hyp}}\\), \\(\\tan A = \\dfrac{\\text{opp}}{\\text{adj}} = \\dfrac{\\sin A}{\\cos A}\\).\n" +
        "- \\(\\operatorname{cosec} A = \\dfrac{1}{\\sin A}\\), \\(\\sec A = \\dfrac{1}{\\cos A}\\), \\(\\cot A = \\dfrac{1}{\\tan A} = \\dfrac{\\cos A}{\\sin A}\\).\n" +
        "- Given one ratio as \\(\\dfrac{p}{q}\\): take the two sides as \\(pk\\) and \\(qk\\), find the third side by Pythagoras, then write the rest.\n" +
        "- Clear the equation first: \\(2\\tan A = 3\\) means \\(\\tan A = \\dfrac{3}{2}\\); \\(15\\cot A = 8\\) means \\(\\cot A = \\dfrac{8}{15}\\).\n" +
        "- The ratios of the **other** acute angle swap: \\(\\sin C = \\cos A\\), \\(\\tan C = \\cot A\\).",
      formula: {
        label: "Third side",
        latex: "\\text{hyp}^2 = \\text{opp}^2 + \\text{adj}^2",
      },
      authoredExample: {
        prompt: "Given \\(\\sin A = \\dfrac{9}{41}\\), find \\(\\cos A\\) and \\(\\tan A\\).",
        steps: [
          "Opposite \\(= 9k\\), hypotenuse \\(= 41k\\).",
          "Adjacent \\(= \\sqrt{41^2 - 9^2}\\,k = \\sqrt{1600}\\,k = 40k\\).",
          "\\(\\cos A = \\dfrac{40}{41}\\), \\(\\tan A = \\dfrac{9}{40}\\).",
        ],
        answer: "cos A = 40/41, tan A = 9/40",
      },
      selfCheckExample: {
        prompt: "If \\(3\\sec A = 5\\), find \\(\\sin A\\) and \\(\\tan A\\).",
        steps: [
          "\\(\\sec A = \\dfrac{5}{3}\\), so \\(\\cos A = \\dfrac{3}{5}\\): adjacent 3, hypotenuse 5, opposite 4.",
        ],
        answer: "sin A = 4/5, tan A = 4/3",
      },
      practiceSet: [
        { prompt: "If \\(\\cot\\theta = \\dfrac{11}{60}\\), find \\(\\sin\\theta\\).", answer: "Hypotenuse 61: sin θ = 60/61" },
        { prompt: "If \\(\\tan A = \\dfrac{p}{q}\\), find \\(\\sin A\\).", answer: "p/√(p² + q²)" },
        { prompt: "In ΔPQR right-angled at Q, PQ = 12 and PR = 13. Find tan R.", answer: "QR = 5, so tan R = PQ/QR = 12/5" },
      ],
      pyqExampleId: "22d6510d-0779-4f5d-b2e2-ae982656a645",
      traps: [
        {
          title: "Subtracting sides instead of using Pythagoras",
          body: "For sin A = 2/3 the third side is √(9 − 4) = √5, so cot A = √5/2, not 1/2 (board 2024 MCQ).",
        },
        {
          title: "Not dividing out the number in front",
          body: "2 tan A = 3 gives tan A = 3/2, then sec A = √(1 + 9/4) = √13/2 (board 2026 MCQ). Taking tan A = 3 gives √10.",
        },
        {
          title: "Opposite and adjacent swapped",
          body: "Opposite and adjacent depend on which angle you stand at. In ΔABC right-angled at B, the side opposite A is BC, but the side opposite C is AB.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmit-ratio-expr",
      name: "Values of expressions from one ratio",
      intuition:
        "If the expression has sin and cos in every term of the top and the bottom, divide through by cos and it turns into tan alone. Otherwise find the ratios it needs and substitute.",
      definition:
        "- For \\(\\dfrac{a\\sin\\theta + b\\cos\\theta}{c\\sin\\theta + d\\cos\\theta}\\), divide top and bottom by \\(\\cos\\theta\\): \\(\\dfrac{a\\tan\\theta + b}{c\\tan\\theta + d}\\).\n" +
        "- If the expression uses \\(\\sec\\theta\\) or \\(\\operatorname{cosec}\\theta\\) and you are given \\(\\cos\\theta\\) or \\(\\sin\\theta\\), take the reciprocal first.\n" +
        "- Products like \\((1 + \\sin\\theta)(1 - \\sin\\theta)\\) are \\(1 - \\sin^2\\theta = \\cos^2\\theta\\): simplify before substituting.\n" +
        "- Keep the signs: a denominator such as \\(\\sin\\theta - \\cos\\theta\\) can be negative.",
      formula: {
        label: "Divide by cos",
        latex: "\\frac{a\\sin\\theta + b\\cos\\theta}{c\\sin\\theta + d\\cos\\theta} = \\frac{a\\tan\\theta + b}{c\\tan\\theta + d}",
      },
      authoredExample: {
        prompt: "If \\(\\tan A = \\dfrac{4}{3}\\), find \\(\\dfrac{2\\sin A + \\cos A}{2\\sin A - \\cos A}\\).",
        steps: [
          "Divide top and bottom by \\(\\cos A\\): \\(\\dfrac{2\\tan A + 1}{2\\tan A - 1}\\).",
          "\\(= \\dfrac{\\frac{8}{3} + 1}{\\frac{8}{3} - 1} = \\dfrac{11/3}{5/3} = \\dfrac{11}{5}\\).",
        ],
        answer: "11/5",
      },
      selfCheckExample: {
        prompt: "If \\(\\sec\\theta = \\dfrac{5}{4}\\), find \\(\\dfrac{1 - \\tan\\theta}{1 + \\tan\\theta}\\).",
        steps: [
          "\\(\\cos\\theta = \\dfrac{4}{5}\\), so \\(\\tan\\theta = \\dfrac{3}{4}\\).",
          "\\(\\dfrac{1/4}{7/4} = \\dfrac{1}{7}\\).",
        ],
        answer: "1/7",
      },
      practiceSet: [
        { prompt: "If \\(\\tan\\theta = \\dfrac{1}{2}\\), find \\(\\dfrac{\\sin\\theta + \\cos\\theta}{\\sin\\theta - \\cos\\theta}\\).", answer: "(1/2 + 1)/(1/2 − 1) = −3" },
        { prompt: "If \\(\\sin\\theta = \\dfrac{3}{5}\\), find \\(\\tan\\theta + \\sec\\theta\\).", answer: "3/4 + 5/4 = 2" },
        { prompt: "If \\(4\\tan\\theta = 3\\), find \\(\\dfrac{4\\sin\\theta - \\cos\\theta}{4\\sin\\theta + \\cos\\theta}\\).", answer: "(3 − 1)/(3 + 1) = 1/2" },
      ],
      pyqExampleId: "f8a43079-2604-4cfe-ac67-9019ec30217c",
      traps: [
        {
          title: "Losing the minus sign",
          body: "For tan θ = 5/12, (sin θ + cos θ)/(sin θ − cos θ) = (5 + 12)/(5 − 12) = −17/7; the option 17/7 is there to catch a dropped sign (board 2023 MCQ).",
        },
        {
          title: "Forgetting the reciprocal",
          body: "cos θ = 1/8 means sec θ = 8, so 8 sec θ = 64 and the value is 65/63 (board 2026 MCQ). The same shape came with sin θ = 1/9 and cosec θ in 2026.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmit-ratio-facts",
      name: "What values a ratio can take",
      intuition:
        "The hypotenuse is the longest side. So any ratio with the hypotenuse on the bottom is at most 1, and any ratio with it on top is at least 1.",
      definition:
        "- For an acute angle: \\(0 < \\sin A < 1\\) and \\(0 < \\cos A < 1\\).\n" +
        "- So \\(\\operatorname{cosec} A > 1\\) and \\(\\sec A > 1\\).\n" +
        "- \\(\\tan A\\) and \\(\\cot A\\) can be any positive number: \\(\\tan 60^\\circ = \\sqrt{3} > 1\\).\n" +
        "- As A grows from \\(0^\\circ\\) to \\(90^\\circ\\), \\(\\sin A\\) and \\(\\tan A\\) increase and \\(\\cos A\\) decreases.\n" +
        "- \\(\\cos A\\) is the **cosine** of A (cosecant is cosec A), and \\(\\cot A\\) is one symbol, not cot times A.\n" +
        "- For acute angles, equal ratios mean equal angles: \\(\\sin B = \\sin Q\\) gives \\(B = Q\\).",
      formula: {
        label: "Ranges for an acute angle",
        latex: "0 < \\sin A,\\ \\cos A < 1, \\qquad \\sec A,\\ \\operatorname{cosec} A > 1",
      },
      authoredExample: {
        prompt: "True or false: \\(\\sec A = 0.8\\) for some acute angle A.",
        steps: [
          "\\(\\sec A = \\dfrac{\\text{hyp}}{\\text{adj}}\\) and the hypotenuse is longer than the adjacent side.",
          "So \\(\\sec A > 1\\), and 0.8 is not possible.",
        ],
        answer: "False",
      },
      selfCheckExample: {
        prompt: "Which is larger: \\(\\tan 25^\\circ\\) or \\(\\tan 65^\\circ\\)? \\(\\cos 35^\\circ\\) or \\(\\cos 55^\\circ\\)?",
        steps: [
          "tan increases with the angle; cos decreases.",
        ],
        answer: "tan 65° and cos 35°",
      },
      practiceSet: [
        { prompt: "Can \\(\\tan A = 2.5\\) for an acute angle A?", answer: "Yes: tan takes every positive value" },
        { prompt: "Can \\(\\operatorname{cosec} A = 0.9\\)?", answer: "No: cosec A > 1 for an acute angle" },
        { prompt: "A and B are acute and \\(\\tan A = \\tan B\\). Must A = B?", answer: "Yes: equal ratios give equal acute angles" },
      ],
      pyqExampleId: "e65c98a4-52bf-473e-9e86-dc85415d4dfa",
      traps: [
        {
          title: "Thinking cos grows with the angle",
          body: "cos falls as the angle grows, so cos 20° > cos 70° (board 2025 MCQ). sin and tan rise.",
        },
        {
          title: "Thinking tan is less than 1",
          body: "Only sin and cos are capped at 1. tan 60° = √3 is more than 1.",
        },
      ],
    },
  ],
};
