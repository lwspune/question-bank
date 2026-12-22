import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_IT_RATIOS_NOTE: SubtopicNote = {
  subtopicName: "Trigonometric Ratios of an Acute Angle",
  title: "Trigonometric Ratios of an Acute Angle",
  oneLineDefinition:
    "Each trigonometric ratio of an acute angle in a right triangle is one side divided by another, so two known sides or one known ratio fix all six ratios.",
  whyItMatters:
    "4 questions. Three are a two-mark question with a labelled right triangle, set in 2023, 2025 and 2026: two angles are marked and you write one ratio of each. The fourth is a one-mark MCQ in 2026 that gives cosec θ and asks for sin θ.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmit-one-ratio",
      name: "One ratio gives all the others",
      intuition:
        "A ratio tells you the shape of the triangle, not its size. Write the two sides it names as multiples of k, find the third side with Pythagoras, and every other ratio can be read straight off the triangle. A reciprocal ratio is even quicker: just turn the fraction over.",
      definition:
        "- For an acute angle A in a right triangle: \\(\\sin A = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}\\), \\(\\cos A = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}\\), \\(\\tan A = \\dfrac{\\text{opposite}}{\\text{adjacent}}\\).\n" +
        "- **cosec**, **sec** and **cot** are the reciprocals of sin, cos and tan. Each pair has one \"co\" in it: sin with cosec, cos with sec, tan with cot.\n" +
        "- If the reciprocal is given, turn it over: from \\(\\sec A\\) you get \\(\\cos A\\) at once.\n" +
        "- For any other ratio: take the two sides named as multiples of k, find the third side by Pythagoras, then write the ratio asked. The k cancels.\n" +
        "- For an acute angle, sin and cos always lie between 0 and 1, because the hypotenuse is the longest side.",
      formula: {
        label: "The reciprocal ratios",
        latex: "\\operatorname{cosec} A = \\frac{1}{\\sin A}, \\quad \\sec A = \\frac{1}{\\cos A}, \\quad \\cot A = \\frac{1}{\\tan A}",
      },
      authoredExample: {
        prompt: "If \\(\\sec A = \\dfrac{17}{8}\\), find \\(\\sin A\\) and \\(\\tan A\\).",
        steps: [
          "\\(\\cos A = \\dfrac{1}{\\sec A} = \\dfrac{8}{17} = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}\\). Take adjacent \\(= 8k\\) and hypotenuse \\(= 17k\\).",
          "Opposite \\(= \\sqrt{(17k)^2 - (8k)^2} = \\sqrt{289k^2 - 64k^2} = \\sqrt{225k^2} = 15k\\).",
          "\\(\\sin A = \\dfrac{15k}{17k} = \\dfrac{15}{17}\\).",
          "\\(\\tan A = \\dfrac{15k}{8k} = \\dfrac{15}{8}\\).",
        ],
        answer: "\\(\\sin A = \\dfrac{15}{17}\\), \\(\\tan A = \\dfrac{15}{8}\\)",
      },
      selfCheckExample: {
        prompt: "If \\(7\\cot\\theta = 24\\), find \\(\\sin\\theta\\) and \\(\\cos\\theta\\).",
        steps: [
          "\\(\\cot\\theta = \\dfrac{24}{7} = \\dfrac{\\text{adjacent}}{\\text{opposite}}\\): adjacent \\(= 24k\\), opposite \\(= 7k\\).",
          "Hypotenuse \\(= \\sqrt{576k^2 + 49k^2} = \\sqrt{625k^2} = 25k\\).",
          "\\(\\sin\\theta = \\dfrac{7}{25}\\), \\(\\cos\\theta = \\dfrac{24}{25}\\).",
        ],
        answer: "\\(\\sin\\theta = \\dfrac{7}{25}\\), \\(\\cos\\theta = \\dfrac{24}{25}\\)",
      },
      practiceSet: [
        { prompt: "If \\(\\sin A = \\dfrac{20}{29}\\), find \\(\\cos A\\).", answer: "Adjacent \\(= \\sqrt{841 - 400} = \\sqrt{441} = 21\\), so \\(\\cos A = \\dfrac{21}{29}\\)" },
        { prompt: "If \\(\\operatorname{cosec} A = 2\\), find \\(\\cot A\\).", answer: "\\(\\sin A = \\dfrac{1}{2}\\): opposite 1, hypotenuse 2, adjacent \\(\\sqrt{3}\\), so \\(\\cot A = \\sqrt{3}\\)" },
        { prompt: "If \\(\\tan\\theta = 1\\), find \\(\\sin\\theta\\).", answer: "Opposite = adjacent = k, hypotenuse \\(= \\sqrt{2}k\\), so \\(\\sin\\theta = \\dfrac{1}{\\sqrt{2}}\\)" },
      ],
      pyqExampleId: "0b8280af-14e6-4f8c-8527-9db28a803bf3",
      traps: [
        {
          title: "Turning over the wrong ratio",
          body: "cosec is the reciprocal of sin, not of cos. From sec A you get cos A, and from cot A you get tan A. Match each ratio with the one that differs from it by \"co\".",
        },
        {
          title: "A sin or cos bigger than 1",
          body: "For an acute angle, sin and cos can never be more than 1, since the hypotenuse is the longest side. If your work gives sin A = 7/4, you have turned a fraction over by mistake.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmit-read-figure",
      name: "Reading two ratios off a labelled triangle",
      intuition:
        "The Karnataka paper marks two different angles on one right triangle and asks one ratio of each. The sides do not change, but what counts as opposite and adjacent does. Stand at each angle in turn and name the sides again.",
      definition:
        "- First find the right angle. The side facing it is the **hypotenuse**, the longest side.\n" +
        "- At the angle you are asked about, the **opposite** side is the one that does not touch it, and the **adjacent** side is the other side that touches it.\n" +
        "- When you move to the second angle, the opposite and adjacent sides swap. The hypotenuse stays the same.\n" +
        "- If only two sides are printed, find the third by Pythagoras first.\n" +
        "- **Answer layout:** name the angle's vertex, write the ratio as letters (such as \\(\\dfrac{AB}{AC}\\)), then put in the numbers.",
      formula: {
        label: "Pythagoras for the third side",
        latex: "\\text{hypotenuse}^2 = \\text{opposite}^2 + \\text{adjacent}^2",
      },
      authoredExample: {
        prompt: "In △PQR, \\(\\angle Q = 90^\\circ\\), \\(PQ = 8\\) cm, \\(QR = 15\\) cm and \\(PR = 17\\) cm. Angle α is at P and angle β is at R. Find \\(\\cos\\alpha\\) and \\(\\tan\\beta\\).",
        steps: [
          "PR faces the right angle at Q, so PR is the hypotenuse.",
          "At P: the adjacent side is PQ. \\(\\cos\\alpha = \\dfrac{PQ}{PR} = \\dfrac{8}{17}\\).",
          "At R: the opposite side is PQ and the adjacent side is QR. \\(\\tan\\beta = \\dfrac{PQ}{QR} = \\dfrac{8}{15}\\).",
        ],
        answer: "\\(\\cos\\alpha = \\dfrac{8}{17}\\), \\(\\tan\\beta = \\dfrac{8}{15}\\)",
      },
      selfCheckExample: {
        prompt: "In △LMN, \\(\\angle M = 90^\\circ\\), \\(LM = 20\\) cm and \\(MN = 21\\) cm. Find LN, \\(\\sin N\\) and \\(\\cos L\\).",
        steps: [
          "\\(LN = \\sqrt{400 + 441} = \\sqrt{841} = 29\\) cm.",
          "At N the opposite side is LM: \\(\\sin N = \\dfrac{20}{29}\\).",
          "At L the adjacent side is LM: \\(\\cos L = \\dfrac{20}{29}\\).",
        ],
        answer: "\\(LN = 29\\) cm, \\(\\sin N = \\cos L = \\dfrac{20}{29}\\)",
      },
      practiceSet: [
        { prompt: "In △ABC, \\(\\angle B = 90^\\circ\\), \\(AB = 12\\) cm and \\(AC = 37\\) cm. Find \\(\\tan A\\).", answer: "\\(BC = \\sqrt{1369 - 144} = \\sqrt{1225} = 35\\) cm, so \\(\\tan A = \\dfrac{BC}{AB} = \\dfrac{35}{12}\\)" },
        { prompt: "In △DEF, \\(\\angle E = 90^\\circ\\), \\(DE = 2\\) cm, \\(EF = 2\\sqrt{3}\\) cm and \\(DF = 4\\) cm. Find \\(\\sin D\\) and \\(\\cos F\\).", answer: "Both use EF over DF: \\(\\sin D = \\cos F = \\dfrac{2\\sqrt{3}}{4} = \\dfrac{\\sqrt{3}}{2}\\)" },
      ],
      pyqExampleId: "92cc72ad-e97d-4f42-9d1c-cfcb2d561df8",
      traps: [
        {
          title: "Keeping the same opposite side for both angles",
          body: "In △XYZ right-angled at Y, the side opposite X is YZ but the side opposite Z is XY. Name the sides again at the second angle, or half the answer is wrong.",
        },
        {
          title: "Calling a shorter side the hypotenuse",
          body: "The hypotenuse is always the side facing the right angle. A ratio such as sin with a shorter side at the bottom gives a value above 1, which cannot happen.",
        },
      ],
    },
  ],
};
