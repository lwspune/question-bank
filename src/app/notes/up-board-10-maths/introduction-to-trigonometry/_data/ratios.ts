import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_IT_RATIOS_NOTE: SubtopicNote = {
  subtopicName: "Trigonometric Ratios of an Acute Angle",
  title: "The Six Trigonometric Ratios",
  oneLineDefinition:
    "In a right triangle, sin, cos and tan of an acute angle compare the opposite side, adjacent side and hypotenuse; cosec, sec and cot are their reciprocals.",
  whyItMatters:
    "12 questions, all one-mark MCQs. Most give one ratio, such as cot θ = 8/15 or tan A = 7/24, and ask for another. A few ask for an expression in the ratios, or a ratio from the sides of a triangle.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmit-ratios",
      name: "From one ratio to all the others",
      intuition:
        "One ratio tells you two sides of the right triangle up to a scale. Find the third side by Pythagoras, and every other ratio can be read straight off the triangle.",
      definition:
        "- For an acute angle A of a right triangle: \\(\\sin A = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}\\), \\(\\cos A = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}\\), \\(\\tan A = \\dfrac{\\text{opposite}}{\\text{adjacent}}\\).\n" +
        "- **Reciprocals:** \\(\\operatorname{cosec} A = \\dfrac{1}{\\sin A}\\), \\(\\sec A = \\dfrac{1}{\\cos A}\\), \\(\\cot A = \\dfrac{1}{\\tan A}\\).\n" +
        "- Also \\(\\tan A = \\dfrac{\\sin A}{\\cos A}\\) and \\(\\cot A = \\dfrac{\\cos A}{\\sin A}\\).\n" +
        "- **Method:** from the given ratio take the two sides as multiples of k, find the third by Pythagoras, then read off the ratio asked.\n" +
        "- Common triples: 3, 4, 5; 5, 12, 13; 8, 15, 17; 7, 24, 25.",
      formula: {
        label: "The three basic ratios",
        latex: "\\sin A = \\frac{\\text{opp}}{\\text{hyp}}, \\quad \\cos A = \\frac{\\text{adj}}{\\text{hyp}}, \\quad \\tan A = \\frac{\\text{opp}}{\\text{adj}}",
      },
      authoredExample: {
        prompt: "If \\(\\sin A = \\dfrac{20}{29}\\), find \\(\\cos A\\) and \\(\\tan A\\).",
        steps: [
          "Opposite \\(= 20k\\), hypotenuse \\(= 29k\\).",
          "Adjacent \\(= \\sqrt{841k^2 - 400k^2} = \\sqrt{441k^2} = 21k\\).",
          "\\(\\cos A = \\dfrac{21}{29}\\), \\(\\tan A = \\dfrac{20}{21}\\).",
        ],
        answer: "\\(\\cos A = \\dfrac{21}{29}\\), \\(\\tan A = \\dfrac{20}{21}\\)",
      },
      practiceSet: [
        { prompt: "If \\(\\tan A = \\dfrac{5}{12}\\), find \\(\\sin A\\).", answer: "\\(\\dfrac{5}{13}\\)" },
        { prompt: "If \\(\\sec \\theta = \\dfrac{17}{8}\\), find \\(\\tan \\theta\\).", answer: "\\(\\dfrac{15}{8}\\)" },
        { prompt: "In \\(\\triangle PQR\\), \\(\\angle Q = 90^\\circ\\), \\(PQ = 7\\), \\(QR = 24\\). Find \\(\\cos R\\).", answer: "\\(PR = 25\\), \\(\\cos R = \\dfrac{24}{25}\\)" },
      ],
      pyqExampleId: "4dcdfb8b-befb-4f3f-9fc2-5bcb8b285107",
      traps: [
        {
          title: "Opposite of the wrong angle",
          body: "Opposite and adjacent depend on which angle you are at. In △ABC with ∠B = 90°, the side opposite A is BC, and the side opposite C is AB.",
        },
        {
          title: "cot taken as opposite over adjacent",
          body: "cot is adjacent over opposite, the reciprocal of tan. cot θ = 8/15 means the adjacent side is 8 and the opposite side is 15.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmit-ratio-expressions",
      name: "Expressions in the ratios",
      intuition:
        "An expression like (b sin θ − a cos θ)/(b sin θ + a cos θ) looks long, but dividing top and bottom by cos θ turns it into tan θ, which you were given.",
      definition:
        "- Divide numerator and denominator by \\(\\cos\\theta\\) to bring in \\(\\tan\\theta\\), or by \\(\\sin\\theta\\) to bring in \\(\\cot\\theta\\).\n" +
        "- Otherwise find the needed ratios first, then substitute.\n" +
        "- \\(\\dfrac{1 - \\tan^2 A}{1 + \\tan^2 A}\\) needs only \\(\\tan A\\).",
      formula: {
        label: "Divide by cos θ to bring in tan θ",
        latex: "\\frac{p\\sin\\theta + q\\cos\\theta}{r\\sin\\theta + s\\cos\\theta} = \\frac{p\\tan\\theta + q}{r\\tan\\theta + s}",
      },
      authoredExample: {
        prompt: "If \\(\\tan\\theta = 2\\), find \\(\\dfrac{3\\sin\\theta - \\cos\\theta}{\\sin\\theta + \\cos\\theta}\\).",
        steps: [
          "Divide top and bottom by \\(\\cos\\theta\\): \\(\\dfrac{3\\tan\\theta - 1}{\\tan\\theta + 1}\\).",
          "\\(= \\dfrac{6 - 1}{2 + 1}\\).",
        ],
        answer: "\\(\\dfrac{5}{3}\\)",
      },
      practiceSet: [
        { prompt: "If \\(\\cot A = 2\\), find \\(\\dfrac{\\cos A + \\sin A}{\\cos A - \\sin A}\\).", answer: "Divide by \\(\\sin A\\): \\(\\dfrac{2 + 1}{2 - 1} = 3\\)" },
        { prompt: "If \\(\\tan A = \\dfrac{1}{2}\\), find \\(\\dfrac{1 - \\tan^2 A}{1 + \\tan^2 A}\\).", answer: "\\(\\dfrac{3}{5}\\)" },
      ],
      pyqExampleId: "94814955-c089-4ead-90b9-04229f3036d4",
      traps: [
        {
          title: "Dividing only the top",
          body: "Divide every term of the numerator AND the denominator by the same ratio, or the value changes.",
        },
      ],
    },
  ],
};
