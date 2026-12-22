import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_IT_SPECIFIC_NOTE: SubtopicNote = {
  subtopicName: "Trigonometric Ratios of Specific Angles",
  title: "Ratios of 0°, 30°, 45°, 60° and 90°",
  oneLineDefinition:
    "The ratios of 0°, 30°, 45°, 60° and 90° have exact values that come from half a square and half an equilateral triangle, and they are put straight into an expression or read backwards to find an angle.",
  whyItMatters:
    "14 questions. Thirteen are Section A MCQs: two in 2024, eight in 2025 and three in 2026. They ask for one value (cos 60°, tan 30°), an expression such as sin² 90° − tan² 45°, or the angle from a value (√3 tan θ = 1 and sec θ = cosec θ in 2026). The one short answer, in 2024, asked for 4 tan² 45° + cos² 30° − sin² 60°.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btmit-value-table",
      name: "The table of standard values",
      intuition:
        "You do not have to learn the table as 25 loose numbers. Half a square gives 45°: its two short sides are equal and the long side is √2 times one of them. Cut an equilateral triangle of side 2 down the middle and you get a triangle with sides 1, √3 and 2, which holds both 30° and 60°.",
      definition:
        "- **45°:** a right triangle with equal sides a and a has hypotenuse \\(a\\sqrt{2}\\), so \\(\\sin 45^\\circ = \\cos 45^\\circ = \\dfrac{1}{\\sqrt{2}}\\) and \\(\\tan 45^\\circ = 1\\).\n" +
        "- **30° and 60°:** half of an equilateral triangle of side \\(2a\\) has sides \\(a\\), \\(a\\sqrt{3}\\) and \\(2a\\). The side \\(a\\) faces 30° and the side \\(a\\sqrt{3}\\) faces 60°.\n" +
        "- The **cos** column is the **sin** column read from the bottom up: \\(\\cos 30^\\circ = \\sin 60^\\circ\\), \\(\\cos 60^\\circ = \\sin 30^\\circ\\).\n" +
        "- \\(\\cot\\) is the reciprocal of \\(\\tan\\); \\(\\tan 90^\\circ\\) and \\(\\cot 0^\\circ\\) are **not defined**, since each would divide by 0.\n" +
        "- As the angle grows from \\(0^\\circ\\) to \\(90^\\circ\\), sin and tan grow and cos falls.",
      table: {
        columns: ["Angle", "sin", "cos", "tan", "cot"],
        rows: [
          { cells: ["0°", "0", "1", "0", "not defined"] },
          {
            cells: ["30°", "1/2", "√3/2", "1/√3", "√3"],
            noteAmber: "Board 2025 asked for tan 30°. It is 1/√3; the option √3/2 is cos 30°.",
            pyqExampleId: "2c027e7e-1644-457a-81e6-e7ba92719199",
          },
          { cells: ["45°", "1/√2", "1/√2", "1", "1"] },
          {
            cells: ["60°", "√3/2", "1/2", "√3", "1/√3"],
            noteAmber: "Board 2025 also asked for cos 60°, which is 1/2.",
            pyqExampleId: "191012cd-4c3c-407a-8e19-a33fcd339e2e",
          },
          { cells: ["90°", "1", "0", "not defined", "0"] },
        ],
      },
      selfCheckExample: {
        prompt: "Write the values of \\(\\sec 60^\\circ\\) and \\(\\operatorname{cosec} 45^\\circ\\).",
        steps: [
          "\\(\\cos 60^\\circ = \\dfrac{1}{2}\\), so \\(\\sec 60^\\circ = 2\\).",
          "\\(\\sin 45^\\circ = \\dfrac{1}{\\sqrt{2}}\\), so \\(\\operatorname{cosec} 45^\\circ = \\sqrt{2}\\).",
        ],
        answer: "\\(\\sec 60^\\circ = 2\\), \\(\\operatorname{cosec} 45^\\circ = \\sqrt{2}\\)",
      },
      practiceSet: [
        { prompt: "Write the value of \\(\\cot 60^\\circ\\).", answer: "\\(\\dfrac{1}{\\sqrt{3}}\\)" },
        { prompt: "Find \\(\\sin 90^\\circ + \\cos 0^\\circ\\).", answer: "\\(1 + 1 = 2\\)" },
        { prompt: "Which is larger, \\(\\sin 45^\\circ\\) or \\(\\sin 60^\\circ\\)?", answer: "\\(\\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}\\) is larger than \\(\\dfrac{1}{\\sqrt{2}}\\), since sin grows with the angle" },
      ],
      pyqExampleId: "2c027e7e-1644-457a-81e6-e7ba92719199",
      traps: [
        {
          title: "Mixing up the 30° and 60° rows",
          body: "sin 30° = 1/2 and sin 60° = √3/2. Since sin grows with the angle, the larger angle has the larger sin. If your sin 60° comes out smaller than your sin 30°, the rows are swapped.",
        },
        {
          title: "Writing 0 for tan 90°",
          body: "tan 90° is not 0; it is not defined, because cos 90° = 0 sits in the bottom. It is cot 90° that equals 0.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmit-evaluate",
      name: "Evaluating an expression of standard angles",
      intuition:
        "An expression in standard angles is only arithmetic in disguise. Swap each ratio for its value from the table, in brackets, and what is left is a sum of fractions and roots.",
      definition:
        "- **Step 1:** write every ratio's value in brackets. Keep any power outside the bracket: \\(\\cos^2 30^\\circ = \\left(\\dfrac{\\sqrt{3}}{2}\\right)^2\\).\n" +
        "- **Step 2:** square or multiply inside each term: \\(\\left(\\dfrac{\\sqrt{3}}{2}\\right)^2 = \\dfrac{3}{4}\\), \\(\\left(\\dfrac{1}{\\sqrt{2}}\\right)^2 = \\dfrac{1}{2}\\).\n" +
        "- **Step 3:** add and subtract the fractions over a common bottom.\n" +
        "- If the angle is a sum or difference, such as \\(\\cos(\\alpha - \\beta)\\), work out the angle first and then look up one value. \\(\\cos(\\alpha - \\beta)\\) is not \\(\\cos\\alpha - \\cos\\beta\\).\n" +
        "- \\(\\dfrac{\\pi}{4}\\) means \\(45^\\circ\\), \\(\\dfrac{\\pi}{6}\\) means \\(30^\\circ\\) and \\(\\dfrac{\\pi}{3}\\) means \\(60^\\circ\\).\n" +
        "- In an MCQ that asks which option equals a number, work out every option; do not stop at the first one that looks right.",
      formula: {
        label: "Squares of the values used most",
        latex: "\\sin^2 30^\\circ = \\cos^2 60^\\circ = \\tfrac{1}{4}, \\quad \\sin^2 45^\\circ = \\cos^2 45^\\circ = \\tfrac{1}{2}, \\quad \\sin^2 60^\\circ = \\cos^2 30^\\circ = \\tfrac{3}{4}, \\quad \\tan^2 60^\\circ = 3",
      },
      authoredExample: {
        prompt: "Evaluate \\(6\\tan^2 30^\\circ + \\sec 60^\\circ - 4\\sin 30^\\circ \\cos 60^\\circ\\).",
        steps: [
          "\\(6\\tan^2 30^\\circ = 6 \\times \\left(\\dfrac{1}{\\sqrt{3}}\\right)^2 = 6 \\times \\dfrac{1}{3} = 2\\).",
          "\\(\\sec 60^\\circ = \\dfrac{1}{\\cos 60^\\circ} = 2\\).",
          "\\(4\\sin 30^\\circ \\cos 60^\\circ = 4 \\times \\dfrac{1}{2} \\times \\dfrac{1}{2} = 1\\).",
          "Value \\(= 2 + 2 - 1 = 3\\).",
        ],
        answer: "3",
      },
      selfCheckExample: {
        prompt: "Evaluate \\(\\sin 60^\\circ \\tan 30^\\circ + \\cos 30^\\circ \\cot 60^\\circ\\).",
        steps: [
          "\\(\\sin 60^\\circ \\tan 30^\\circ = \\dfrac{\\sqrt{3}}{2} \\times \\dfrac{1}{\\sqrt{3}} = \\dfrac{1}{2}\\).",
          "\\(\\cos 30^\\circ \\cot 60^\\circ = \\dfrac{\\sqrt{3}}{2} \\times \\dfrac{1}{\\sqrt{3}} = \\dfrac{1}{2}\\).",
          "Add: \\(\\dfrac{1}{2} + \\dfrac{1}{2} = 1\\).",
        ],
        answer: "1",
      },
      practiceSet: [
        { prompt: "Evaluate \\(\\tan^2 60^\\circ - \\sec^2 45^\\circ\\).", answer: "\\(3 - 2 = 1\\)" },
        { prompt: "Evaluate \\(2\\sin 30^\\circ + \\cot^2 30^\\circ\\).", answer: "\\(1 + 3 = 4\\)" },
        { prompt: "Evaluate \\(\\cos 90^\\circ + \\sin 0^\\circ + \\tan 45^\\circ\\).", answer: "\\(0 + 0 + 1 = 1\\)" },
      ],
      pyqExampleId: "b2838261-3479-441f-bd28-430552ae19db",
      traps: [
        {
          title: "Squaring only the top",
          body: "(√3/2)² is 3/4, not √3/4 or 3/2. Square the top and the bottom both.",
        },
        {
          title: "Opening a bracket of angles",
          body: "sin(A + B) is not sin A + sin B. Add the angles first: if A = 20° and B = 70°, sin(A + B) = sin 90° = 1, while sin 20° + sin 70° is a different number.",
        },
        {
          title: "Reading π as 180 inside a ratio",
          body: "sin(π/6) means sin 30°, which is 1/2. Taking π/6 as a plain number near 0.52 and looking for its sine gives none of the options.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmit-find-angle",
      name: "Finding the angle from a value",
      intuition:
        "This is the table read backwards. Get the ratio alone on one side, look along its column for that value, and read the angle at the start of the row.",
      definition:
        "- **Step 1:** make the ratio stand alone: \\(2\\cos\\theta = 1\\) gives \\(\\cos\\theta = \\dfrac{1}{2}\\).\n" +
        "- **Step 2:** find that value in the ratio's own column: \\(\\cos 60^\\circ = \\dfrac{1}{2}\\), so \\(\\theta = 60^\\circ\\).\n" +
        "- If the angle inside is \\(2\\theta\\), \\(3\\theta\\) or \\(A + B\\), first find that whole angle, then work back to θ.\n" +
        "- Two ratios equal to each other: divide one by the other to get a single ratio, such as \\(\\tan\\theta\\).",
      formula: {
        label: "Read the table backwards",
        latex: "\\sin\\theta = \\tfrac{1}{2} \\Rightarrow \\theta = 30^\\circ, \\quad \\tan\\theta = 1 \\Rightarrow \\theta = 45^\\circ, \\quad \\cos\\theta = \\tfrac{1}{2} \\Rightarrow \\theta = 60^\\circ",
      },
      authoredExample: {
        prompt: "If \\(2\\sin 2\\theta = \\sqrt{3}\\) and \\(2\\theta\\) is acute, find \\(\\theta\\) and \\(\\tan\\theta\\).",
        steps: [
          "\\(\\sin 2\\theta = \\dfrac{\\sqrt{3}}{2}\\).",
          "\\(\\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}\\), so \\(2\\theta = 60^\\circ\\).",
          "\\(\\theta = 30^\\circ\\), and \\(\\tan 30^\\circ = \\dfrac{1}{\\sqrt{3}}\\).",
        ],
        answer: "\\(\\theta = 30^\\circ\\), \\(\\tan\\theta = \\dfrac{1}{\\sqrt{3}}\\)",
      },
      selfCheckExample: {
        prompt: "If \\(\\sin(A - B) = \\dfrac{1}{2}\\) and \\(A = 75^\\circ\\), find \\(B\\).",
        steps: [
          "\\(\\sin 30^\\circ = \\dfrac{1}{2}\\), so \\(A - B = 30^\\circ\\).",
          "\\(B = 75^\\circ - 30^\\circ = 45^\\circ\\).",
        ],
        answer: "\\(B = 45^\\circ\\)",
      },
      practiceSet: [
        { prompt: "If \\(\\operatorname{cosec}\\theta = 2\\), find θ.", answer: "\\(\\sin\\theta = \\dfrac{1}{2}\\), so \\(\\theta = 30^\\circ\\)" },
        { prompt: "If \\(\\sin 3\\theta = 1\\), find θ.", answer: "\\(3\\theta = 90^\\circ\\), so \\(\\theta = 30^\\circ\\)" },
        { prompt: "If \\(2\\cos\\theta = 1\\), find θ and \\(\\tan\\theta\\).", answer: "\\(\\theta = 60^\\circ\\) and \\(\\tan\\theta = \\sqrt{3}\\)" },
      ],
      pyqExampleId: "de62e0a1-a6b4-4e0b-a27c-e12399565d06",
      traps: [
        {
          title: "Stopping at 2θ",
          body: "When sin 2θ = √3/2, the table gives 2θ = 60°. The answer asked is θ, which is 30°. Halve before you choose the option.",
        },
        {
          title: "Looking in the wrong column",
          body: "The value √3 is tan 60° but cot 30°. Read the column of the ratio in the question, or you land on the other angle.",
        },
      ],
    },
  ],
};
