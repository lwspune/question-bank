import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_IT_ANGLES_NOTE: SubtopicNote = {
  subtopicName: "Trigonometric Ratios of Specific Angles",
  title: "Trigonometric Ratios of Specific Angles: The Table and How to Use It",
  oneLineDefinition:
    "The ratios of 0°, 30°, 45°, 60° and 90° have exact values that you learn as one table, put into an expression and simplify, or read backwards to find an angle.",
  whyItMatters:
    "10 questions. Seven were one-mark parts that put table values into a short expression: cos² 45° (2023), 3 sec 45° cos 45° (2023), 2 sin 45° cos 45° (2024), cos² 60° − sin² 60° (2024), 2 tan 30° over 1 − tan² 30° (2023) and products with cosec and sec (2025), plus a 2025 MCQ on when sin 2A = 2 sin A. The written ones evaluated a longer expression (2025 and 2026) and found 2 sin A cos A from tan A = 1 (2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtmit-value-chart",
      name: "The table of values",
      intuition:
        "The sin row follows a pattern: the square roots of 0, 1, 2, 3 and 4, each halved, give sin of 0°, 30°, 45°, 60° and 90° in turn. The cos row is the sin row read from the far end. Every other ratio is built from these two rows.",
      definition:
        "- From \\(0^\\circ\\) to \\(90^\\circ\\), sin rises from 0 to 1 and cos falls from 1 to 0.\n" +
        "- \\(\\tan A = \\dfrac{\\sin A}{\\cos A}\\). Since \\(\\cos 90^\\circ = 0\\), tan 90° is **not defined**.\n" +
        "- cosec, sec and cot are the flips of sin, cos and tan: \\(\\operatorname{cosec} 30^\\circ = 2\\), \\(\\sec 60^\\circ = 2\\), \\(\\sec 45^\\circ = \\sqrt{2}\\). The flip of 0 is not defined.\n" +
        "- A ratio times its own flip at the same angle is 1: \\(\\sin 30^\\circ \\operatorname{cosec} 30^\\circ = 1\\).",
      table: {
        columns: ["Angle", "sin", "cos", "tan", "sec"],
        rows: [
          { cells: ["0°", "0", "1", "0", "1"] },
          { cells: ["30°", "1/2", "√3/2", "1/√3", "2/√3"] },
          {
            cells: ["45°", "1/√2", "1/√2", "1", "√2"],
            noteAmber: "Board 2023 asked the value of cos² 45°: (1/√2)² = 1/2.",
            pyqExampleId: "3e85064d-57dd-45e5-b439-647f3f62d1a0",
          },
          {
            cells: ["60°", "√3/2", "1/2", "√3", "2"],
            noteAmber: "Board 2024 asked cos² 60° − sin² 60°, which is 1/4 − 3/4 = −1/2.",
            pyqExampleId: "02b84619-334a-4b06-9013-42ef98ff266f",
          },
          { cells: ["90°", "1", "0", "not defined", "not defined"] },
        ],
      },
      selfCheckExample: {
        prompt: "Find the value of \\(\\tan^2 30^\\circ + \\sin^2 45^\\circ\\).",
        steps: [
          "\\(\\tan^2 30^\\circ = \\left(\\dfrac{1}{\\sqrt{3}}\\right)^2 = \\dfrac{1}{3}\\).",
          "\\(\\sin^2 45^\\circ = \\left(\\dfrac{1}{\\sqrt{2}}\\right)^2 = \\dfrac{1}{2}\\).",
          "\\(\\dfrac{1}{3} + \\dfrac{1}{2} = \\dfrac{5}{6}\\).",
        ],
        answer: "5/6",
      },
      practiceSet: [
        { prompt: "Find the value of \\(\\cos 0^\\circ + \\sin 90^\\circ + \\tan 0^\\circ\\).", answer: "\\(1 + 1 + 0 = 2\\)" },
        { prompt: "Find the value of \\(\\sec^2 30^\\circ\\).", answer: "\\(\\left(\\dfrac{2}{\\sqrt{3}}\\right)^2 = \\dfrac{4}{3}\\)" },
        { prompt: "Find the value of \\(6\\cos^2 30^\\circ - 2\\sin^2 45^\\circ\\).", answer: "\\(\\dfrac{9}{2} - 1 = \\dfrac{7}{2}\\)" },
      ],
      pyqExampleId: "2cd2c7d8-609e-4e57-a9cf-c75d5ad9fb17",
      traps: [
        {
          title: "Swapping the sin and cos rows",
          body: "sin 30° = 1/2 and cos 30° = √3/2. sin grows with the angle, so the larger angle always has the larger sin.",
        },
        {
          title: "Taking sec as the flip of sin",
          body: "sec 60° is the flip of cos 60° = 1/2, so it is 2. The flip of sin 60° is cosec 60° = 2/√3.",
        },
        {
          title: "Writing a value for tan 90°",
          body: "cos 90° = 0 and nothing can be divided by 0, so tan 90° and sec 90° are not defined. Do not write 0 or 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmit-evaluate",
      name: "Evaluating an expression at the standard angles",
      intuition:
        "Each ratio in the expression is just a number in disguise. Swap every ratio for its value from the table, and what is left is ordinary arithmetic with fractions and roots.",
      definition:
        "- Write the value of each ratio on a line of its own first.\n" +
        "- Put each value in brackets, then square where the expression squares: \\(\\sin^2 60^\\circ = \\left(\\dfrac{\\sqrt{3}}{2}\\right)^2 = \\dfrac{3}{4}\\).\n" +
        "- A number in front multiplies the squared value: \\(2\\sin^2 45^\\circ = 2 \\times \\dfrac{1}{2} = 1\\).\n" +
        "- Simplify the top and the bottom of a fraction separately, then divide.\n" +
        "- Clear a root from the bottom at the end: \\(\\dfrac{6}{\\sqrt{3}} = 2\\sqrt{3}\\).",
      authoredExample: {
        prompt: "Find the value of \\(\\dfrac{\\cos^2 30^\\circ + 2\\tan^2 60^\\circ}{\\sin 90^\\circ + \\cot^2 45^\\circ}\\).",
        steps: [
          "\\(\\cos^2 30^\\circ = \\dfrac{3}{4}\\), \\(2\\tan^2 60^\\circ = 2 \\times 3 = 6\\).",
          "\\(\\sin 90^\\circ = 1\\), \\(\\cot^2 45^\\circ = 1\\).",
          "Top \\(= \\dfrac{3}{4} + 6 = \\dfrac{27}{4}\\); bottom \\(= 1 + 1 = 2\\).",
          "Value \\(= \\dfrac{27}{4} \\div 2 = \\dfrac{27}{8}\\).",
        ],
        answer: "27/8",
      },
      selfCheckExample: {
        prompt: "Find the value of \\(2\\cos^2 45^\\circ + 3\\cot^2 60^\\circ - \\sin 90^\\circ\\).",
        steps: [
          "\\(2 \\times \\dfrac{1}{2} = 1\\).",
          "\\(\\cot 60^\\circ = \\dfrac{1}{\\sqrt{3}}\\), so \\(3 \\times \\dfrac{1}{3} = 1\\).",
          "\\(1 + 1 - 1\\).",
        ],
        answer: "1",
      },
      practiceSet: [
        { prompt: "Find the value of \\(\\dfrac{1 + \\tan^2 60^\\circ}{\\sec^2 45^\\circ}\\).", answer: "\\(\\dfrac{4}{2} = 2\\)" },
        { prompt: "Find the value of \\(4\\sin 30^\\circ \\cos 30^\\circ \\tan 60^\\circ\\).", answer: "\\(4 \\times \\dfrac{1}{2} \\times \\dfrac{\\sqrt{3}}{2} \\times \\sqrt{3} = 3\\)" },
        { prompt: "Find the value of \\(\\dfrac{\\tan 60^\\circ}{1 + \\tan^2 30^\\circ}\\).", answer: "\\(\\dfrac{\\sqrt{3}}{\\frac{4}{3}} = \\dfrac{3\\sqrt{3}}{4}\\)" },
      ],
      pyqExampleId: "94c601bf-2a70-4e27-92b6-855fcef9c5cd",
      traps: [
        {
          title: "Squaring the number in front",
          body: "\\(3\\tan^2 30^\\circ\\) is \\(3 \\times \\dfrac{1}{3} = 1\\), not \\(\\left(3 \\times \\dfrac{1}{\\sqrt{3}}\\right)^2 = 3\\). Square the value only, then multiply.",
        },
        {
          title: "Dividing a fraction by a fraction",
          body: "In the worked example, 27/4 divided by 2 is 27/4 × 1/2 = 27/8. Multiplying the top by 2 instead gives 27/2, which is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmit-angle-back",
      name: "From a value back to the angle",
      intuition:
        "The table works in both directions. If a ratio equals a value in the table, the angle is the one in that column. Then you can find any other ratio of it.",
      definition:
        "- For an acute angle, read the table backwards: \\(\\tan A = 1\\) means \\(A = 45^\\circ\\); \\(\\cos A = \\dfrac{1}{2}\\) means \\(A = 60^\\circ\\).\n" +
        "- Then put that angle into the expression asked.\n" +
        "- To test a statement such as \\(\\sin 2A = 2\\sin A\\), work out both sides at each angle offered and keep the one where they match.\n" +
        "- \\(\\sin 2A\\) is the sin of double the angle. It is not \\(2 \\sin A\\).",
      authoredExample: {
        prompt: "If \\(\\sin A = \\dfrac{\\sqrt{3}}{2}\\) and A is acute, find \\(\\tan A + \\cos A\\).",
        steps: [
          "\\(\\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}\\), so \\(A = 60^\\circ\\).",
          "\\(\\tan 60^\\circ = \\sqrt{3}\\) and \\(\\cos 60^\\circ = \\dfrac{1}{2}\\).",
          "\\(\\tan A + \\cos A = \\sqrt{3} + \\dfrac{1}{2}\\).",
        ],
        answer: "√3 + 1/2",
      },
      selfCheckExample: {
        prompt: "If \\(2\\cos\\theta = 1\\) and θ is acute, find θ and \\(\\sin^2\\theta\\).",
        steps: [
          "\\(\\cos\\theta = \\dfrac{1}{2}\\), so \\(\\theta = 60^\\circ\\).",
          "\\(\\sin^2 60^\\circ = \\dfrac{3}{4}\\).",
        ],
        answer: "θ = 60°, sin² θ = 3/4",
      },
      practiceSet: [
        { prompt: "If \\(\\sqrt{3}\\tan\\theta = 1\\), find the acute angle θ.", answer: "\\(\\tan\\theta = \\dfrac{1}{\\sqrt{3}}\\), so \\(\\theta = 30^\\circ\\)" },
        { prompt: "Of 0°, 30° and 45°, which value of A makes \\(\\tan 2A = 2\\tan A\\) true?", answer: "0°: both sides are 0. At 30°, \\(\\sqrt{3} \\ne \\dfrac{2}{\\sqrt{3}}\\); at 45°, tan 90° is not defined." },
        { prompt: "If \\(\\sin(A + B) = 1\\) and \\(\\cos(A - B) = 1\\) for acute A and B, find A and B.", answer: "\\(A + B = 90^\\circ\\) and \\(A - B = 0^\\circ\\), so \\(A = B = 45^\\circ\\)" },
      ],
      pyqExampleId: "0cc49aa5-359e-47e4-aeff-1b8cee0368be",
      traps: [
        {
          title: "Treating sin 2A as 2 sin A",
          body: "At A = 30°, sin 2A = sin 60° = √3/2 but 2 sin A = 1. The two are equal only at A = 0° among the standard angles.",
        },
        {
          title: "Stopping at the angle",
          body: "Finding A is only the first step. The question wants the value of the expression, so finish by putting A in.",
        },
      ],
    },
  ],
};
