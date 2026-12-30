import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_IT_SPECIFIC_NOTE: SubtopicNote = {
  subtopicName: "Trigonometric Ratios of Specific Angles",
  title: "Values at 0°, 30°, 45°, 60° and 90°, and Finding Angles",
  oneLineDefinition:
    "sin 0°, 30°, 45°, 60°, 90° are √0/2, √1/2, √2/2, √3/2, √4/2; cos runs the same list backwards, and tan = sin/cos.",
  whyItMatters:
    "137 questions, one hundred and nineteen of them from the board papers. Every year from 2023 to 2026 the board set an expression to evaluate at 30°, 45° and 60°, an equation whose angle had to be spotted from a standard value, and a pair of equations for two angles A and B.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmit-standard",
      name: "The table of standard values",
      intuition:
        "Learn one row and build the rest. The sine row is the square roots of 0, 1, 2, 3, 4 over 2; cosine is the same row read backwards; tangent is sine over cosine.",
      definition:
        "- \\(\\sin\\): \\(0, \\tfrac{1}{2}, \\tfrac{1}{\\sqrt{2}}, \\tfrac{\\sqrt{3}}{2}, 1\\) at \\(0^\\circ, 30^\\circ, 45^\\circ, 60^\\circ, 90^\\circ\\).\n" +
        "- \\(\\cos\\): \\(1, \\tfrac{\\sqrt{3}}{2}, \\tfrac{1}{\\sqrt{2}}, \\tfrac{1}{2}, 0\\).\n" +
        "- \\(\\tan\\): \\(0, \\tfrac{1}{\\sqrt{3}}, 1, \\sqrt{3}\\), not defined at \\(90^\\circ\\).\n" +
        "- Reciprocals: \\(\\operatorname{cosec} 30^\\circ = 2\\), \\(\\sec 30^\\circ = \\tfrac{2}{\\sqrt{3}}\\), \\(\\sec 45^\\circ = \\sqrt{2}\\), \\(\\sec 60^\\circ = 2\\), \\(\\cot 30^\\circ = \\sqrt{3}\\), \\(\\cot 60^\\circ = \\tfrac{1}{\\sqrt{3}}\\).\n" +
        "- Squares save work: \\(\\sin^2 60^\\circ = \\tfrac{3}{4}\\), \\(\\sec^2 30^\\circ = \\tfrac{4}{3}\\), \\(\\cot^2 30^\\circ = 3\\), \\(\\cos^2 45^\\circ = \\tfrac{1}{2}\\).\n" +
        "- Simplify the top and the bottom separately, then divide.",
      formula: {
        label: "Sine row",
        latex: "\\sin\\theta = \\frac{\\sqrt{0}}{2},\\ \\frac{\\sqrt{1}}{2},\\ \\frac{\\sqrt{2}}{2},\\ \\frac{\\sqrt{3}}{2},\\ \\frac{\\sqrt{4}}{2}",
      },
      authoredExample: {
        prompt: "Evaluate \\(4\\sin^2 60^\\circ + 3\\tan^2 30^\\circ - 8\\sin 45^\\circ \\cos 45^\\circ\\).",
        steps: [
          "\\(4 \\times \\dfrac{3}{4} = 3\\), \\(3 \\times \\dfrac{1}{3} = 1\\), \\(8 \\times \\dfrac{1}{\\sqrt{2}} \\times \\dfrac{1}{\\sqrt{2}} = 4\\).",
          "\\(3 + 1 - 4 = 0\\).",
        ],
        answer: "0",
      },
      selfCheckExample: {
        prompt: "Evaluate \\(\\dfrac{\\sin^2 90^\\circ + \\cos^2 0^\\circ + 2}{\\sec^2 45^\\circ}\\).",
        steps: [
          "Top: \\(1 + 1 + 2 = 4\\). Bottom: \\((\\sqrt{2})^2 = 2\\).",
        ],
        answer: "2",
      },
      practiceSet: [
        { prompt: "Evaluate \\(\\cos 60^\\circ \\cos 30^\\circ - \\sin 60^\\circ \\sin 30^\\circ\\).", answer: "√3/4 − √3/4 = 0" },
        { prompt: "Evaluate \\(\\dfrac{2\\tan^2 30^\\circ}{1 - \\tan^2 30^\\circ}\\).", answer: "(2/3)/(2/3) = 1" },
        { prompt: "Evaluate \\((\\sin 45^\\circ + \\cos 45^\\circ)^2\\).", answer: "(√2)² = 2" },
      ],
      pyqExampleId: "88aa12a6-4521-4147-b2e8-baf4510d8771",
      traps: [
        {
          title: "Squares turned upside down",
          body: "sec 30° = 2/√3, so sec² 30° = 4/3, not 3/4. The same expression (5cos² 60° + 4sec² 30° − tan² 45°)/(sin² 30° + cos² 30°) = 67/12 was set in 2023 and again in 2026, and in 2024 with sin² 60° in place of cos² 30°.",
        },
        {
          title: "Missing an identity in a non-standard angle",
          body: "2sin² 50° + 2cos² 50° is not in the table: it is 2(sin² 50° + cos² 50°) = 2 (board 2025).",
        },
        {
          title: "Dropping the minus sign",
          body: "2tan 60°/(1 − tan² 60°) = 2√3/(1 − 3) = −√3, the same as −tan 60° (board 2025 MCQ).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmit-angle-from-value",
      name: "Finding the angle from a value",
      intuition:
        "Read the table backwards. Get the ratio alone on one side, match its value to a standard angle, and only then work out what the question actually asks for.",
      definition:
        "- Make the ratio the subject first: \\(7 + 4\\sin\\theta = 9\\) gives \\(\\sin\\theta = \\tfrac{1}{2}\\), so \\(\\theta = 30^\\circ\\).\n" +
        "- If the angle is a multiple, match the whole thing: \\(\\tan 3\\theta = \\sqrt{3}\\) gives \\(3\\theta = 60^\\circ\\).\n" +
        "- \\(\\sin\\theta = \\cos\\theta\\) means \\(\\tan\\theta = 1\\), so \\(\\theta = 45^\\circ\\).\n" +
        "- \\(\\sin\\theta = 1\\) or \\(\\cos\\theta = 0\\) gives \\(90^\\circ\\); \\(\\sin\\theta = 0\\) gives \\(0^\\circ\\).\n" +
        "- \"For which A is this true?\" Put each option in and check both sides.\n" +
        "- Then answer the question asked: \\(\\tfrac{\\theta}{2}\\), \\(\\sin 3\\alpha\\), \\(\\tan A + \\cot A\\).",
      formula: {
        label: "Read backwards",
        latex: "\\sin\\theta = \\tfrac{1}{2} \\Rightarrow \\theta = 30^\\circ, \\qquad \\tan\\theta = 1 \\Rightarrow \\theta = 45^\\circ",
      },
      authoredExample: {
        prompt: "If \\(2\\cos 3\\theta = 1\\) and \\(3\\theta\\) is acute, find \\(\\theta\\) and \\(\\sin\\dfrac{3\\theta}{2}\\).",
        steps: [
          "\\(\\cos 3\\theta = \\dfrac{1}{2} = \\cos 60^\\circ\\), so \\(3\\theta = 60^\\circ\\) and \\(\\theta = 20^\\circ\\).",
          "\\(\\sin\\dfrac{3\\theta}{2} = \\sin 30^\\circ = \\dfrac{1}{2}\\).",
        ],
        answer: "θ = 20°, value 1/2",
      },
      selfCheckExample: {
        prompt: "If \\(\\sqrt{3}\\tan 2\\theta - 3 = 0\\) and \\(2\\theta\\) is acute, find \\(\\sin\\theta\\).",
        steps: [
          "\\(\\tan 2\\theta = \\sqrt{3}\\), so \\(2\\theta = 60^\\circ\\) and \\(\\theta = 30^\\circ\\).",
        ],
        answer: "1/2",
      },
      practiceSet: [
        { prompt: "If \\(\\sin A = \\cos A\\), find \\(2\\tan A + \\cos^2 A\\).", answer: "A = 45°: 2 + 1/2 = 5/2" },
        { prompt: "Find the acute angle A if \\(2\\sin^2 A = \\dfrac{3}{2}\\).", answer: "sin A = √3/2: A = 60°" },
        { prompt: "If \\(\\cos(A + B) = 0\\) and \\(A = B\\), find A.", answer: "A + B = 90°: A = 45°" },
      ],
      pyqExampleId: "0615edb3-c494-4667-81f7-1ba40ae46baa",
      traps: [
        {
          title: "Stopping at θ",
          body: "tan 3θ = √3 gives θ = 20°, but the question asked for θ/2 = 10° (board 2025 MCQ). sin 4θ = √3/2 gives θ = 15°, and the answer wanted was θ/3 = 5° (board 2025 MCQ).",
        },
        {
          title: "Not checking each option",
          body: "tan 2A = 3 tan A holds at A = 30°: both sides are √3 (board 2025 MCQ). At 45° the left side is tan 90°, which is not defined.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmit-two-angles",
      name: "Two angles from two equations",
      intuition:
        "Each equation hides a standard angle, so each one turns into a simple linear equation in A and B. Solve the pair the way you would in Linear Equations.",
      definition:
        "- Turn each equation into an angle: \\(\\sin(A - B) = \\tfrac{1}{2}\\) gives \\(A - B = 30^\\circ\\).\n" +
        "- The question says which angles are acute (or gives a range): that is what fixes the value.\n" +
        "- For \\(A + B\\) and \\(A - B\\): add for \\(2A\\), subtract for \\(2B\\).\n" +
        "- For \\(2A + B\\) and \\(A + 2B\\): adding gives \\(3(A + B)\\), subtracting gives \\(A - B\\).\n" +
        "- Check both equations with your A and B, then finish anything else the question asks.",
      formula: {
        label: "Sum and difference",
        latex: "A = \\frac{(A + B) + (A - B)}{2}, \\qquad B = \\frac{(A + B) - (A - B)}{2}",
      },
      authoredExample: {
        prompt: "If \\(\\tan(A + B) = 1\\) and \\(\\cos(A - B) = \\dfrac{\\sqrt{3}}{2}\\), with \\(A > B\\) and both sums acute, find A and B.",
        steps: [
          "\\(A + B = 45^\\circ\\) and \\(A - B = 30^\\circ\\).",
          "Adding: \\(2A = 75^\\circ\\), so \\(A = 37.5^\\circ\\) and \\(B = 7.5^\\circ\\).",
        ],
        answer: "A = 37.5°, B = 7.5°",
      },
      selfCheckExample: {
        prompt: "If \\(\\sin(A + B) = 1\\) and \\(\\cos(A - B) = \\dfrac{\\sqrt{3}}{2}\\), find A and B (\\(A > B\\)).",
        steps: [
          "\\(A + B = 90^\\circ\\), \\(A - B = 30^\\circ\\).",
        ],
        answer: "A = 60°, B = 30°",
      },
      practiceSet: [
        { prompt: "\\(\\operatorname{cosec}(A - B) = \\sqrt{2}\\), \\(\\tan(A + B) = \\sqrt{3}\\). Find A and B.", answer: "A − B = 45°, A + B = 60°: A = 52.5°, B = 7.5°" },
        { prompt: "\\(\\sin(2A - B) = 1\\) and \\(A + B = 60^\\circ\\). Find A and B.", answer: "2A − B = 90°: A = 50°, B = 10°" },
        { prompt: "\\(\\cos(A + B) = 0\\) and \\(\\tan(A - B) = 1\\). Find A and B.", answer: "A = 67.5°, B = 22.5°" },
      ],
      pyqExampleId: "8d9790dd-4f81-42de-87d3-cf54e81d6ea1",
      traps: [
        {
          title: "Mixing up which equation is which",
          body: "With 2A + B = 60° and A + 2B = 45°, A = 25° and B = 10° (board 2025). With A + 2B = 60° and 2A + B = 45° the answers swap: A = 10°, B = 25° (board 2026). Write each equation down before solving.",
        },
        {
          title: "Stopping before the last step",
          body: "In 2025 the angles were only the start: the question wanted cot(4A − 7B) = cot 30° = √3.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmit-angle-uses",
      name: "Using the table: formulas, true-false and triangles",
      intuition:
        "The table lets you test a claim with real numbers, use a given formula to reach a new angle, and find the sides of a right triangle from one side and one angle.",
      definition:
        "- To test a claim such as \\(\\sin(A + B) = \\sin A + \\sin B\\), put in standard angles: one failure proves it false.\n" +
        "- A given formula (like \\(\\sin(A - B) = \\sin A\\cos B - \\cos A\\sin B\\)) reaches new angles: \\(15^\\circ = 45^\\circ - 30^\\circ\\).\n" +
        "- \\(\\tan 90^\\circ\\) and \\(\\cot 0^\\circ\\) are not defined because their denominators are 0.\n" +
        "- In a right triangle with one side and one angle known, pick the ratio that links the known side to the side you want.",
      formula: {
        label: "A side from an angle",
        latex: "\\text{opp} = \\text{hyp}\\,\\sin A, \\qquad \\text{adj} = \\text{hyp}\\,\\cos A",
      },
      authoredExample: {
        prompt: "Use \\(\\sin(A + B) = \\sin A\\cos B + \\cos A\\sin B\\) to find \\(\\sin 75^\\circ\\).",
        steps: [
          "\\(\\sin 75^\\circ = \\sin(45^\\circ + 30^\\circ) = \\dfrac{1}{\\sqrt{2}} \\cdot \\dfrac{\\sqrt{3}}{2} + \\dfrac{1}{\\sqrt{2}} \\cdot \\dfrac{1}{2}\\).",
          "\\(= \\dfrac{\\sqrt{3} + 1}{2\\sqrt{2}} = \\dfrac{\\sqrt{6} + \\sqrt{2}}{4}\\).",
        ],
        answer: "(√6 + √2)/4",
      },
      selfCheckExample: {
        prompt: "True or false: \\(\\cos(A + B) = \\cos A + \\cos B\\).",
        steps: [
          "Take \\(A = B = 30^\\circ\\): \\(\\cos 60^\\circ = \\dfrac{1}{2}\\) but \\(2\\cos 30^\\circ = \\sqrt{3}\\).",
        ],
        answer: "False",
      },
      practiceSet: [
        { prompt: "In ΔABC right-angled at C, AC = 6 cm and ∠A = 60°. Find AB and BC.", answer: "AB = AC/cos 60° = 12 cm, BC = 6√3 cm" },
        { prompt: "Is \\(\\tan\\theta\\) defined at \\(\\theta = 90^\\circ\\)?", answer: "No: cos 90° = 0 is in the denominator" },
        { prompt: "What happens to \\(\\cos\\theta\\) as θ goes from 0° to 90°?", answer: "It falls from 1 to 0" },
      ],
      pyqExampleId: "d7411796-8738-400c-8f92-441036f8e6d2",
      traps: [
        {
          title: "A true reason that explains nothing",
          body: "tan 90° is not defined because cos 90° = 0, not because sin 90° ≠ cos 90°. Both statements were true, but the Reason did not explain the Assertion (board 2026 assertion-reason).",
        },
        {
          title: "Splitting a ratio over a sum",
          body: "sin(A + B) is not sin A + sin B: at A = B = 45°, sin 90° = 1 but sin 45° + sin 45° = √2.",
        },
      ],
    },
  ],
};
