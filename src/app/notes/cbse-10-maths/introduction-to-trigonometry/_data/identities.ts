import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_IT_IDENTITIES_NOTE: SubtopicNote = {
  subtopicName: "Trigonometric Identities",
  title: "The Three Identities and Proving Identities",
  oneLineDefinition:
    "sin²A + cos²A = 1, 1 + tan²A = sec²A and 1 + cot²A = cosec²A hold for every angle where both sides are defined; every proof in this chapter is built from them.",
  whyItMatters:
    "167 questions, one hundred and forty-nine of them from the board papers, the most of any part of this chapter. Every year from 2023 to 2026 the board set an identity to prove, a one-mark item that needed one of the three identities, and a relation given in one form to be turned into another.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmit-three",
      name: "The three identities",
      intuition:
        "All three are Pythagoras. Divide sin²A + cos²A = 1 by cos²A and you get the sec-tan one; divide by sin²A and you get the cosec-cot one.",
      definition:
        "- \\(\\sin^2 A + \\cos^2 A = 1\\).\n" +
        "- \\(1 + \\tan^2 A = \\sec^2 A\\), so \\(\\sec^2 A - \\tan^2 A = 1\\).\n" +
        "- \\(1 + \\cot^2 A = \\operatorname{cosec}^2 A\\), so \\(\\operatorname{cosec}^2 A - \\cot^2 A = 1\\).\n" +
        "- Each can be rearranged: \\(1 - \\cos^2 A = \\sin^2 A\\), \\(\\sec^2 A - 1 = \\tan^2 A\\), \\(\\operatorname{cosec}^2 A - 1 = \\cot^2 A\\).\n" +
        "- To write every ratio in terms of one, use these with the right sign: for an acute angle every ratio is positive.\n" +
        "- A mix of \\(\\sin^2\\) and \\(\\cos^2\\) with different numbers: split off a full \\(\\sin^2 + \\cos^2\\). \\(7\\cos^2\\theta + 3\\sin^2\\theta = 3 + 4\\cos^2\\theta\\).",
      formula: {
        label: "The three identities",
        latex: "\\sin^2 A + \\cos^2 A = 1, \\quad 1 + \\tan^2 A = \\sec^2 A, \\quad 1 + \\cot^2 A = \\operatorname{cosec}^2 A",
      },
      authoredExample: {
        prompt: "Express \\(\\sin A\\) and \\(\\tan A\\) in terms of \\(\\cos A\\), for an acute angle A.",
        steps: [
          "\\(\\sin^2 A = 1 - \\cos^2 A\\), and \\(\\sin A > 0\\), so \\(\\sin A = \\sqrt{1 - \\cos^2 A}\\).",
          "\\(\\tan A = \\dfrac{\\sin A}{\\cos A} = \\dfrac{\\sqrt{1 - \\cos^2 A}}{\\cos A}\\).",
        ],
        answer: "sin A = √(1 − cos²A), tan A = √(1 − cos²A)/cos A",
      },
      selfCheckExample: {
        prompt: "Simplify \\((1 + \\cot^2 A)\\sin^2 A\\).",
        steps: [
          "\\(1 + \\cot^2 A = \\operatorname{cosec}^2 A = \\dfrac{1}{\\sin^2 A}\\).",
        ],
        answer: "1",
      },
      practiceSet: [
        { prompt: "Find the acute angle θ if \\(5\\sin^2\\theta + 3\\cos^2\\theta = 4\\).", answer: "3 + 2sin²θ = 4: sin²θ = 1/2, θ = 45°" },
        { prompt: "Simplify \\(\\cos^4 A - \\sin^4 A + 1\\).", answer: "(cos²A − sin²A)(1) + 1 = 2cos²A" },
        { prompt: "Simplify \\(4\\operatorname{cosec}^2 A - 4\\cot^2 A\\).", answer: "4" },
      ],
      pyqExampleId: "9a7bf53a-4708-43f4-b002-f9b4e1422ff0",
      traps: [
        {
          title: "A sign flipped inside an identity",
          body: "sec²θ = 1 + tan²θ, not 1 − tan²θ: an assertion-reason item built its false Reason on exactly that (board 2025). tan²θ − sec²θ is −1, not 1 (board 2023 MCQ).",
        },
        {
          title: "A negative root for an acute angle",
          body: "sin θ = 3/5 gives cos θ = 4/5, not −4/5: for an acute angle every ratio is positive (board 2025 assertion-reason).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmit-prove",
      name: "Proving an identity",
      intuition:
        "Start from the messier side and change it, one line at a time, until it becomes the other side. When nothing else suggests itself, write everything in sin and cos.",
      definition:
        "- Work on **one side** (usually the more complicated one) and reach the other side. Never move terms across the equals sign.\n" +
        "- If stuck, change every ratio to \\(\\sin\\) and \\(\\cos\\), then add fractions with a common denominator.\n" +
        "- Look for the three identities and for algebra: \\(a^2 - b^2\\), \\(a^3 - b^3 = (a - b)(a^2 + ab + b^2)\\), \\((a + b)^2\\).\n" +
        "- If both sides are messy, simplify each to the same expression and say so.\n" +
        "- Write LHS, the steps, and end with \"= RHS\".",
      formula: {
        label: "Cubes",
        latex: "a^3 - b^3 = (a - b)(a^2 + ab + b^2)",
      },
      authoredExample: {
        prompt: "Prove that \\(\\dfrac{\\sin A}{1 - \\cos A} - \\cot A = \\operatorname{cosec} A\\).",
        steps: [
          "Multiply the first term above and below by \\(1 + \\cos A\\): \\(\\dfrac{\\sin A(1 + \\cos A)}{1 - \\cos^2 A} = \\dfrac{\\sin A(1 + \\cos A)}{\\sin^2 A} = \\dfrac{1 + \\cos A}{\\sin A}\\).",
          "LHS \\(= \\dfrac{1 + \\cos A}{\\sin A} - \\dfrac{\\cos A}{\\sin A} = \\dfrac{1}{\\sin A} = \\operatorname{cosec} A =\\) RHS.",
        ],
        answer: "Proved",
      },
      selfCheckExample: {
        prompt: "Prove that \\(\\sec^4 A - \\sec^2 A = \\tan^4 A + \\tan^2 A\\).",
        steps: [
          "LHS \\(= \\sec^2 A(\\sec^2 A - 1) = (1 + \\tan^2 A)\\tan^2 A = \\tan^2 A + \\tan^4 A =\\) RHS.",
        ],
        answer: "Proved",
      },
      practiceSet: [
        { prompt: "Prove \\(\\sin^2 A\\cot^2 A + \\cos^2 A\\tan^2 A = 1\\).", answer: "cos²A + sin²A = 1" },
        { prompt: "Prove \\(\\cot A - \\tan A = \\dfrac{2\\cos^2 A - 1}{\\sin A\\cos A}\\).", answer: "(cos²A − sin²A)/(sin A cos A), and sin²A = 1 − cos²A" },
        { prompt: "Prove \\(\\sin A(1 + \\tan A) + \\cos A(1 + \\cot A) = \\sec A + \\operatorname{cosec} A\\).", answer: "sin A + cos²A/sin A = 1/sin A and cos A + sin²A/cos A = 1/cos A" },
      ],
      pyqExampleId: "12ba09f3-0bf6-4b05-9b69-af84ec232a3e",
      traps: [
        {
          title: "Missing a repeated identity",
          body: "tan θ/(1 − cot θ) + cot θ/(1 − tan θ) = 1 + sec θ cosec θ was set twice in 2024 and again in 2025. In 2026 the right side was printed as 1 + tan θ + cot θ, which is the same thing, since tan θ + cot θ = sec θ cosec θ.",
        },
        {
          title: "Losing the sign when flipping a bracket",
          body: "In that proof, 1 − tan θ = −(sin θ − cos θ)/cos θ. Keep the minus, so the two fractions share sin θ − cos θ, then factor sin³θ − cos³θ.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmit-conjugate",
      name: "sec ± tan, cosec ± cot and 1 ± sin",
      intuition:
        "sec A − tan A and sec A + tan A multiply to 1, and so do cosec A − cot A and cosec A + cot A. Multiplying by the partner bracket clears roots and fractions in one step.",
      definition:
        "- \\((\\sec A - \\tan A)(\\sec A + \\tan A) = 1\\), so each is the reciprocal of the other.\n" +
        "- \\((\\operatorname{cosec} A - \\cot A)(\\operatorname{cosec} A + \\cot A) = 1\\).\n" +
        "- \\((1 - \\sin A)(1 + \\sin A) = \\cos^2 A\\) and \\((1 - \\cos A)(1 + \\cos A) = \\sin^2 A\\).\n" +
        "- For \\(\\sqrt{\\dfrac{1 + \\sin A}{1 - \\sin A}}\\), multiply inside by \\(\\dfrac{1 + \\sin A}{1 + \\sin A}\\): it becomes \\(\\dfrac{1 + \\sin A}{\\cos A} = \\sec A + \\tan A\\).\n" +
        "- For \\(\\dfrac{\\sin\\theta - \\cos\\theta + 1}{\\sin\\theta + \\cos\\theta - 1}\\): divide by \\(\\cos\\theta\\), then replace the 1 in the top by \\(\\sec^2\\theta - \\tan^2\\theta\\) and factor.",
      formula: {
        label: "Reciprocal pairs",
        latex: "\\sec A + \\tan A = \\frac{1}{\\sec A - \\tan A}, \\qquad \\operatorname{cosec} A + \\cot A = \\frac{1}{\\operatorname{cosec} A - \\cot A}",
      },
      authoredExample: {
        prompt: "If \\(\\operatorname{cosec}\\theta + \\cot\\theta = 3\\), find \\(\\operatorname{cosec}\\theta - \\cot\\theta\\) and \\(\\sin\\theta\\).",
        steps: [
          "\\(\\operatorname{cosec}\\theta - \\cot\\theta = \\dfrac{1}{3}\\).",
          "Adding: \\(2\\operatorname{cosec}\\theta = \\dfrac{10}{3}\\), so \\(\\operatorname{cosec}\\theta = \\dfrac{5}{3}\\) and \\(\\sin\\theta = \\dfrac{3}{5}\\).",
        ],
        answer: "1/3, and sin θ = 3/5",
      },
      selfCheckExample: {
        prompt: "If \\(\\sec\\theta + \\tan\\theta = 2\\), find \\(\\sec\\theta\\).",
        steps: [
          "\\(\\sec\\theta - \\tan\\theta = \\dfrac{1}{2}\\). Adding: \\(2\\sec\\theta = \\dfrac{5}{2}\\).",
        ],
        answer: "5/4",
      },
      practiceSet: [
        { prompt: "If \\(\\operatorname{cosec}\\theta - \\cot\\theta = \\dfrac{1}{4}\\), find \\(\\operatorname{cosec}\\theta + \\cot\\theta\\).", answer: "4" },
        { prompt: "Prove \\(\\dfrac{1 - \\sin A}{1 + \\sin A} = (\\sec A - \\tan A)^2\\).", answer: "RHS = (1 − sin A)²/cos²A = (1 − sin A)²/((1 − sin A)(1 + sin A))" },
        { prompt: "Prove \\(\\dfrac{\\sec A - 1}{\\sec A + 1} = \\dfrac{1 - \\cos A}{1 + \\cos A}\\).", answer: "Multiply top and bottom by cos A" },
      ],
      pyqExampleId: "6a7a47d7-7db8-4ccf-aa48-c6fc290dd2b1",
      traps: [
        {
          title: "Subtracting instead of taking the reciprocal",
          body: "sec θ − tan θ = 1/3 gives sec θ + tan θ = 3 (board 2023 MCQ); sec θ − tan θ = m gives 1/m (board 2024 MCQ). Nothing is subtracted from 1.",
        },
        {
          title: "Not spotting the 1 to replace",
          body: "(sin θ − cos θ + 1)/(sin θ + cos θ − 1) = 1/(sec θ − tan θ) was set in 2024 and 2026 and is an NCERT exercise. After dividing by cos θ, the 1 must be written as sec²θ − tan²θ before anything factors.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmit-given",
      name: "Using a given relation",
      intuition:
        "When a relation is given, square it, add it, or multiply it by a partner so that sin² + cos² (or sec² − tan²) appears and collapses to 1.",
      definition:
        "- Squaring \\(\\sin\\theta + \\cos\\theta = p\\) gives \\(1 + 2\\sin\\theta\\cos\\theta = p^2\\).\n" +
        "- Squaring \\(\\tan A + \\cot A = k\\) gives \\(\\tan^2 A + \\cot^2 A + 2 = k^2\\), since \\(\\tan A\\cot A = 1\\).\n" +
        "- With \\(x = a\\cos\\theta\\), \\(y = b\\sin\\theta\\): \\(\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1\\). Get the ratio alone, then square and add.\n" +
        "- Two relations \\(m\\) and \\(n\\): find \\(m^2 - n^2\\) and \\(mn\\) separately and compare.\n" +
        "- \\(\\sin\\theta + \\cos\\theta\\) is never more than \\(\\sqrt{2}\\), so a condition like \\(\\sin\\theta + \\cos\\theta = \\sqrt{3}\\) fits no real angle. Do the algebra the question asks for.",
      formula: {
        label: "Square the sum",
        latex: "(\\sin\\theta + \\cos\\theta)^2 = 1 + 2\\sin\\theta\\cos\\theta",
      },
      authoredExample: {
        prompt: "If \\(\\tan A - \\cot A = 3\\), find \\(\\tan^2 A + \\cot^2 A\\).",
        steps: [
          "Square: \\(\\tan^2 A - 2\\tan A\\cot A + \\cot^2 A = 9\\).",
          "\\(\\tan A\\cot A = 1\\), so \\(\\tan^2 A + \\cot^2 A = 9 + 2 = 11\\).",
        ],
        answer: "11",
      },
      selfCheckExample: {
        prompt: "If \\(x = 3\\sec\\theta\\) and \\(y = 3\\tan\\theta\\), find \\(x^2 - y^2\\).",
        steps: [
          "\\(x^2 - y^2 = 9(\\sec^2\\theta - \\tan^2\\theta)\\).",
        ],
        answer: "9",
      },
      practiceSet: [
        { prompt: "If \\(\\sin\\theta - \\cos\\theta = \\dfrac{1}{2}\\), find \\(\\sin\\theta\\cos\\theta\\).", answer: "1 − 2 sin θ cos θ = 1/4: 3/8" },
        { prompt: "If \\(x = a\\sec\\theta\\) and \\(y = b\\tan\\theta\\), show \\(\\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1\\).", answer: "sec²θ − tan²θ = 1" },
        { prompt: "If \\(\\cos\\theta + \\sin\\theta = 1.4\\), find \\(\\sin\\theta\\cos\\theta\\).", answer: "1 + 2 sin θ cos θ = 1.96: 0.48" },
      ],
      pyqExampleId: "67e9ed39-e61b-4ade-b4dd-8c0de9a0a66a",
      traps: [
        {
          title: "Forgetting the middle term",
          body: "(tan A + cot A)² is tan²A + cot²A + 2, not tan²A + cot²A. With tan A + cot A = 6 that gives 34, and the asked value 34 − 4 = 30 (board 2025).",
        },
        {
          title: "A condition no angle meets",
          body: "sin θ + cos θ = √3 (board 2023 and 2026) is impossible for a real angle, since the sum is at most √2. The algebra still works: squaring gives sin θ cos θ = 1.",
        },
      ],
    },
  ],
};
