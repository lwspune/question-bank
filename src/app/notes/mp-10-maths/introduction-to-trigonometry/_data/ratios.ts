import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_IT_RATIOS_NOTE: SubtopicNote = {
  subtopicName: "Trigonometric Ratios of an Acute Angle",
  title: "Trigonometric Ratios of an Acute Angle",
  oneLineDefinition:
    "In a right triangle, each of the six ratios of an acute angle divides one side by another, so knowing two sides, or one ratio, gives you all six.",
  whyItMatters:
    "4 questions, one two-mark written question in each paper from 2023 to 2026. Three of them give one ratio and ask for two others: tan A = 4/3 in 2023, cos A = 3/5 in 2025 and 15 cot A = 8 in 2026. The 2024 paper gave two sides of a right triangle and asked for sin A and cos A.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmit-one-ratio",
      name: "Finding the other ratios from one ratio",
      intuition:
        "A ratio such as tan A = 9/40 does not tell you the real lengths, only their shape. Call the two sides 9k and 40k, get the third side from Pythagoras, and the triangle is complete. Now any ratio can be read off it.",
      definition:
        "- In a right triangle with acute angle A: \\(\\sin A = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}\\), \\(\\cos A = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}\\), \\(\\tan A = \\dfrac{\\text{opposite}}{\\text{adjacent}}\\).\n" +
        "- The other three are their reciprocals: \\(\\operatorname{cosec} A = \\dfrac{1}{\\sin A}\\), \\(\\sec A = \\dfrac{1}{\\cos A}\\), \\(\\cot A = \\dfrac{1}{\\tan A}\\).\n" +
        "- **Step 1:** write the given ratio as a fraction and take its two sides as multiples of k.\n" +
        "- **Step 2:** find the third side by Pythagoras: \\(\\text{hypotenuse}^2 = \\text{opposite}^2 + \\text{adjacent}^2\\).\n" +
        "- **Step 3:** write each ratio asked. The k cancels, so the answer is a plain number.\n" +
        "- If a number multiplies the ratio, as in \\(5\\sin A = 4\\), first divide: \\(\\sin A = \\dfrac{4}{5}\\).",
      formula: {
        label: "The three basic ratios",
        latex: "\\sin A = \\frac{\\text{opposite}}{\\text{hypotenuse}}, \\quad \\cos A = \\frac{\\text{adjacent}}{\\text{hypotenuse}}, \\quad \\tan A = \\frac{\\text{opposite}}{\\text{adjacent}}",
      },
      authoredExample: {
        prompt: "If \\(9\\tan A = 40\\), find \\(\\sin A\\) and \\(\\cos A\\).",
        steps: [
          "\\(\\tan A = \\dfrac{40}{9} = \\dfrac{\\text{opposite}}{\\text{adjacent}}\\). Take opposite \\(= 40k\\), adjacent \\(= 9k\\).",
          "Hypotenuse \\(= \\sqrt{(40k)^2 + (9k)^2} = \\sqrt{1600k^2 + 81k^2} = \\sqrt{1681k^2} = 41k\\).",
          "\\(\\sin A = \\dfrac{40k}{41k} = \\dfrac{40}{41}\\).",
          "\\(\\cos A = \\dfrac{9k}{41k} = \\dfrac{9}{41}\\).",
        ],
        answer: "\\(\\sin A = \\dfrac{40}{41}\\), \\(\\cos A = \\dfrac{9}{41}\\)",
      },
      selfCheckExample: {
        prompt: "If \\(\\operatorname{cosec} A = \\dfrac{13}{12}\\), find \\(\\cos A\\) and \\(\\tan A\\).",
        steps: [
          "\\(\\sin A = \\dfrac{12}{13}\\), so opposite \\(= 12k\\) and hypotenuse \\(= 13k\\).",
          "Adjacent \\(= \\sqrt{169k^2 - 144k^2} = \\sqrt{25k^2} = 5k\\).",
          "\\(\\cos A = \\dfrac{5}{13}\\), \\(\\tan A = \\dfrac{12}{5}\\).",
        ],
        answer: "\\(\\cos A = \\dfrac{5}{13}\\), \\(\\tan A = \\dfrac{12}{5}\\)",
      },
      practiceSet: [
        { prompt: "If \\(\\tan\\theta = \\dfrac{11}{60}\\), find \\(\\sec\\theta\\).", answer: "Hypotenuse \\(= 61k\\), so \\(\\sec\\theta = \\dfrac{61}{60}\\)" },
        { prompt: "If \\(4\\sin A = 3\\), find \\(\\cos A\\) and \\(\\tan A\\).", answer: "Adjacent \\(= \\sqrt{16 - 9} = \\sqrt{7}\\), so \\(\\cos A = \\dfrac{\\sqrt{7}}{4}\\), \\(\\tan A = \\dfrac{3}{\\sqrt{7}}\\)" },
        { prompt: "If \\(\\sec A = 2\\), find \\(\\sin A\\).", answer: "\\(\\cos A = \\dfrac{1}{2}\\), opposite \\(= \\sqrt{4 - 1} = \\sqrt{3}\\), so \\(\\sin A = \\dfrac{\\sqrt{3}}{2}\\)" },
      ],
      pyqExampleId: "ca78b561-2b30-4633-b8ca-deedf29419ca",
      traps: [
        {
          title: "cot read upside down",
          body: "cot A is adjacent over opposite, the flip of tan A. If cot A = 2/7, the adjacent side is 2k and the opposite side is 7k, not the other way round.",
        },
        {
          title: "sec paired with sin",
          body: "sec is 1/cos and cosec is 1/sin. Students who pair sec with sin get every later ratio wrong. Each pair has exactly one co in it: sin with cosec, cos with sec, tan with cot.",
        },
        {
          title: "Writing ratios before the third side",
          body: "Two marks need the working. Show the Pythagoras line for the third side first; an answer that jumps to the ratios loses the step mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmit-from-sides",
      name: "Ratios from the sides of a right triangle",
      intuition:
        "Stand at the angle you are asked about. The longest side, across from the right angle, is always the hypotenuse. The side across from you is the opposite side, and the one that touches you is the adjacent side.",
      definition:
        "- Mark the right angle first. The side facing it is the **hypotenuse**, the longest side.\n" +
        "- For angle A, the side **opposite** A does not touch A; the side **adjacent** to A touches A and is not the hypotenuse.\n" +
        "- If two sides are given, find the third by Pythagoras, then write the ratios.\n" +
        "- Change the angle and the opposite and adjacent sides swap: in △PQR right-angled at Q, the side opposite P is QR and the side opposite R is PQ.\n" +
        "- \\(\\sin A\\) is one symbol, the sine of angle A. It is not sin multiplied by A.",
      formula: {
        label: "Pythagoras for the missing side",
        latex: "\\text{hypotenuse}^2 = \\text{opposite}^2 + \\text{adjacent}^2",
      },
      authoredExample: {
        prompt: "In △XYZ, \\(\\angle Y = 90^\\circ\\), \\(XZ = 65\\) cm and \\(XY = 33\\) cm. Find \\(\\sin Z\\) and \\(\\cos Z\\).",
        steps: [
          "XZ faces the right angle, so it is the hypotenuse.",
          "\\(YZ = \\sqrt{XZ^2 - XY^2} = \\sqrt{4225 - 1089} = \\sqrt{3136} = 56\\) cm.",
          "At Z, the opposite side is XY and the adjacent side is YZ.",
          "\\(\\sin Z = \\dfrac{XY}{XZ} = \\dfrac{33}{65}\\), \\(\\cos Z = \\dfrac{YZ}{XZ} = \\dfrac{56}{65}\\).",
        ],
        answer: "\\(\\sin Z = \\dfrac{33}{65}\\), \\(\\cos Z = \\dfrac{56}{65}\\)",
      },
      selfCheckExample: {
        prompt: "In △PQR, \\(\\angle Q = 90^\\circ\\), \\(PQ = 12\\) cm and \\(QR = 5\\) cm. Find \\(\\sin P\\) and \\(\\tan R\\).",
        steps: [
          "\\(PR = \\sqrt{144 + 25} = \\sqrt{169} = 13\\) cm.",
          "At P the opposite side is QR: \\(\\sin P = \\dfrac{5}{13}\\).",
          "At R the opposite side is PQ and the adjacent side is QR: \\(\\tan R = \\dfrac{12}{5}\\).",
        ],
        answer: "\\(\\sin P = \\dfrac{5}{13}\\), \\(\\tan R = \\dfrac{12}{5}\\)",
      },
      practiceSet: [
        { prompt: "In △ABC, \\(\\angle B = 90^\\circ\\), \\(AB = 24\\) cm and \\(AC = 25\\) cm. Find \\(\\tan C\\).", answer: "\\(BC = \\sqrt{625 - 576} = 7\\) cm, so \\(\\tan C = \\dfrac{AB}{BC} = \\dfrac{24}{7}\\)" },
        { prompt: "In △LMN, \\(\\angle M = 90^\\circ\\) and \\(LM = MN = 6\\) cm. Find \\(\\sin L\\).", answer: "\\(LN = 6\\sqrt{2}\\) cm, so \\(\\sin L = \\dfrac{6}{6\\sqrt{2}} = \\dfrac{1}{\\sqrt{2}}\\)" },
      ],
      pyqExampleId: "b5e93b83-8b62-4764-b94e-b4926d5d594d",
      traps: [
        {
          title: "Opposite side of the other angle",
          body: "Take △DEF with the right angle at E: the side facing D is EF, while the side facing F is DE. Read the angle in the question again before you write the fraction.",
        },
        {
          title: "Adding instead of subtracting",
          body: "When the hypotenuse is given, the missing side is the square root of hypotenuse² minus the other side². Adding the squares gives a side longer than the hypotenuse, which is impossible.",
        },
      ],
    },
  ],
};
