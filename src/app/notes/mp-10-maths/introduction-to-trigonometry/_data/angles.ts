import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_IT_ANGLES_NOTE: SubtopicNote = {
  subtopicName: "Trigonometric Ratios of Specific Angles",
  title: "Values at 0°, 30°, 45°, 60° and 90°",
  oneLineDefinition:
    "The six ratios of 0°, 30°, 45°, 60° and 90° have exact values, learnt as one table and put straight into an expression.",
  whyItMatters:
    "3 questions, each the OR of the paper's two-mark trigonometry question. In 2024 the paper asked for sin 60° cos 30° + sin 30° cos 60°, and in 2025 for 2 tan 30° divided by 1 − tan² 30°. In 2023 it asked for sin 18° divided by cos 72°, which needs complementary angles.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtmit-value-table",
      name: "The table of values and evaluating an expression",
      intuition:
        "You only need to remember the sin row. Write 0, 1, 2, 3, 4, take the square root of each and divide by 2: that gives sin of 0°, 30°, 45°, 60° and 90°. The cos row is the same five numbers in reverse, and tan is sin divided by cos.",
      definition:
        "- Between \\(0^\\circ\\) and \\(90^\\circ\\), **sin** climbs from 0 up to 1 while **cos** drops from 1 down to 0.\n" +
        "- \\(\\tan = \\dfrac{\\sin}{\\cos}\\). At \\(90^\\circ\\), cos is 0, so \\(\\tan 90^\\circ\\) is **not defined**.\n" +
        "- cosec, sec and cot are the flips of sin, cos and tan; a flip of 0 is not defined.\n" +
        "- **To evaluate:** write each value from the table in brackets, square where asked, then simplify the fractions.\n" +
        "- Clear a root from the bottom at the end: \\(\\dfrac{3}{\\sqrt{3}} = \\sqrt{3}\\).",
      table: {
        columns: ["Angle", "sin", "cos", "tan", "cosec", "sec", "cot"],
        rows: [
          { cells: ["0°", "0", "1", "0", "not defined", "1", "not defined"] },
          { cells: ["30°", "1/2", "√3/2", "1/√3", "2", "2/√3", "√3"] },
          { cells: ["45°", "1/√2", "1/√2", "1", "√2", "√2", "1"] },
          {
            cells: ["60°", "√3/2", "1/2", "√3", "2/√3", "2", "1/√3"],
            noteAmber: "Board 2024 asked for sin 60° cos 30° + sin 30° cos 60°, which is 3/4 + 1/4 = 1.",
            pyqExampleId: "2fb87ac2-81fd-4157-9e37-5e263f28571d",
          },
          { cells: ["90°", "1", "0", "not defined", "1", "not defined", "0"] },
        ],
      },
      selfCheckExample: {
        prompt: "Find the value of \\(\\tan^2 60^\\circ + 2\\tan^2 45^\\circ\\).",
        steps: [
          "\\(\\tan 60^\\circ = \\sqrt{3}\\), so \\(\\tan^2 60^\\circ = 3\\).",
          "\\(\\tan 45^\\circ = 1\\), so \\(2\\tan^2 45^\\circ = 2\\).",
          "Add: \\(3 + 2\\).",
        ],
        answer: "5",
      },
      practiceSet: [
        { prompt: "Find the value of \\(\\sin^2 60^\\circ + \\cos^2 45^\\circ\\).", answer: "\\(\\dfrac{3}{4} + \\dfrac{1}{2} = \\dfrac{5}{4}\\)" },
        { prompt: "Find the value of \\(3\\tan^2 30^\\circ + \\sec^2 45^\\circ - \\cos 0^\\circ\\).", answer: "\\(1 + 2 - 1 = 2\\)" },
        { prompt: "Find the value of \\(\\dfrac{\\sin 30^\\circ + \\cos 60^\\circ}{\\tan 45^\\circ}\\).", answer: "\\(\\dfrac{\\frac{1}{2} + \\frac{1}{2}}{1} = 1\\)" },
      ],
      pyqExampleId: "4d098b5f-baab-4c05-a78d-514e1170b517",
      traps: [
        {
          title: "sin and cos rows swapped",
          body: "sin 60° = √3/2 and cos 60° = 1/2, not the other way round. Since sin grows with the angle, the bigger angle has the bigger sin.",
        },
        {
          title: "Square the value, not the angle",
          body: "tan² 60° is (tan 60°)², which is (√3)² = 3. It is not tan 3600°. Write the value in brackets first and then square it.",
        },
        {
          title: "Giving a value to tan 90°",
          body: "tan 90° and sec 90° are not defined, because cos 90° = 0 and nothing can be divided by 0. Writing 0 or 1 for them is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmit-complementary",
      name: "Ratios of complementary angles",
      intuition:
        "In a right triangle the two acute angles add up to 90°. The side opposite one of them is the side adjacent to the other, so the sin of one angle is the cos of the other.",
      definition:
        "- Two angles are **complementary** when they add up to \\(90^\\circ\\), like \\(35^\\circ\\) and \\(55^\\circ\\).\n" +
        "- \\(\\sin(90^\\circ - A) = \\cos A\\) and \\(\\cos(90^\\circ - A) = \\sin A\\).\n" +
        "- \\(\\tan(90^\\circ - A) = \\cot A\\) and \\(\\cot(90^\\circ - A) = \\tan A\\).\n" +
        "- \\(\\sec(90^\\circ - A) = \\operatorname{cosec} A\\) and \\(\\operatorname{cosec}(90^\\circ - A) = \\sec A\\).\n" +
        "- **Method:** check that the two angles add to \\(90^\\circ\\), write one ratio as the co-ratio of the other angle, then cancel.\n" +
        "- The 2023 paper asked this, and its match question had \\(\\tan(90^\\circ - A) = \\cot A\\). The present NCERT book has dropped this section, so learn the six lines above and give it little time.",
      formula: {
        label: "A ratio of (90° − A) is the co-ratio of A",
        latex: "\\sin(90^\\circ - A) = \\cos A, \\quad \\tan(90^\\circ - A) = \\cot A, \\quad \\sec(90^\\circ - A) = \\operatorname{cosec} A",
      },
      authoredExample: {
        prompt: "Find the value of \\(\\dfrac{\\tan 65^\\circ}{\\cot 25^\\circ}\\).",
        steps: [
          "\\(65^\\circ + 25^\\circ = 90^\\circ\\), so the angles are complementary.",
          "\\(\\cot 25^\\circ = \\cot(90^\\circ - 65^\\circ) = \\tan 65^\\circ\\).",
          "\\(\\dfrac{\\tan 65^\\circ}{\\cot 25^\\circ} = \\dfrac{\\tan 65^\\circ}{\\tan 65^\\circ} = 1\\).",
        ],
        answer: "1",
      },
      selfCheckExample: {
        prompt: "Find the value of \\(\\cos 48^\\circ - \\sin 42^\\circ\\).",
        steps: [
          "\\(\\sin 42^\\circ = \\sin(90^\\circ - 48^\\circ) = \\cos 48^\\circ\\).",
          "So the expression is \\(\\cos 48^\\circ - \\cos 48^\\circ\\).",
        ],
        answer: "0",
      },
      practiceSet: [
        { prompt: "Find the value of \\(\\dfrac{\\operatorname{cosec} 80^\\circ}{\\sec 10^\\circ}\\).", answer: "\\(\\sec 10^\\circ = \\operatorname{cosec} 80^\\circ\\), so the value is 1" },
        { prompt: "Write \\(\\sin 70^\\circ\\) as a ratio of \\(20^\\circ\\).", answer: "\\(\\cos 20^\\circ\\)" },
      ],
      pyqExampleId: "d1f28aad-3659-4044-9dac-6e3db06de0d1",
      traps: [
        {
          title: "Writing only the final 1",
          body: "In a two-mark answer, the mark is for the step. Write a line such as cos 61° = cos(90° − 29°) = sin 29° on its own before you cancel, or the answer 1 alone may earn half the marks.",
        },
        {
          title: "Using the rule on angles that do not add to 90°",
          body: "sin 40° is not cos 40°. The swap works only for a pair like 40° and 50°, whose sum is 90°.",
        },
      ],
    },
  ],
};
