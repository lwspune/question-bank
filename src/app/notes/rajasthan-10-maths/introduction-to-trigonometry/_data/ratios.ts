import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_IT_RATIOS_NOTE: SubtopicNote = {
  subtopicName: "Trigonometric Ratios of an Acute Angle",
  title: "Trigonometric Ratios of an Acute Angle: Six Ratios from One Triangle",
  oneLineDefinition:
    "For an acute angle of a right triangle, the six trigonometric ratios compare its sides two at a time, and knowing one ratio is enough to find all the others.",
  whyItMatters:
    "2 questions, both one-mark MCQs that gave one ratio and asked for another: sin A from cos A (2025) and cos A from sin A (2026). The same skill opens most written answers in the chapter.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmit-side-names",
      name: "The six ratios in a right triangle",
      intuition:
        "Stand at the angle you care about. The side facing you is the opposite side, the side lying next to you is the adjacent side, and the longest side, facing the right angle, is the hypotenuse. Every ratio is one of these sides over another.",
      definition:
        "- In triangle ABC with the right angle at B, for angle A: the **opposite** side is BC, the **adjacent** side is AB and the **hypotenuse** is AC.\n" +
        "- \\(\\sin A = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}\\), \\(\\cos A = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}\\), \\(\\tan A = \\dfrac{\\text{opposite}}{\\text{adjacent}}\\).\n" +
        "- **cosec A**, **sec A** and **cot A** are the flips of sin A, cos A and tan A.\n" +
        "- \\(\\tan A = \\dfrac{\\sin A}{\\cos A}\\) and \\(\\cot A = \\dfrac{\\cos A}{\\sin A}\\).\n" +
        "- The ratios depend only on the angle, not on how big the triangle is.\n" +
        "- The hypotenuse is the longest side, so sin A and cos A of an acute angle are less than 1.",
      formula: {
        label: "The three basic ratios",
        latex: "\\sin A = \\frac{BC}{AC}, \\quad \\cos A = \\frac{AB}{AC}, \\quad \\tan A = \\frac{BC}{AB}",
      },
      authoredExample: {
        prompt: "In triangle PQR, the right angle is at Q, PQ = 8 cm and QR = 15 cm. Find sin P, cos P and tan P.",
        steps: [
          "By Pythagoras, \\(PR = \\sqrt{8^2 + 15^2} = \\sqrt{289} = 17\\) cm.",
          "For angle P, the opposite side is QR = 15 and the adjacent side is PQ = 8.",
          "\\(\\sin P = \\dfrac{15}{17}\\), \\(\\cos P = \\dfrac{8}{17}\\), \\(\\tan P = \\dfrac{15}{8}\\).",
        ],
        answer: "sin P = 15/17, cos P = 8/17, tan P = 15/8",
      },
      selfCheckExample: {
        prompt: "A right triangle has legs 20 cm and 21 cm and hypotenuse 29 cm. For the angle facing the 20 cm side, write sin and cot.",
        steps: [
          "Opposite side 20, adjacent side 21, hypotenuse 29.",
          "\\(\\sin = \\dfrac{20}{29}\\) and \\(\\cot = \\dfrac{\\text{adjacent}}{\\text{opposite}} = \\dfrac{21}{20}\\).",
        ],
        answer: "sin = 20/29, cot = 21/20",
      },
      practiceSet: [
        { prompt: "In a right triangle, \\(\\tan \\theta = \\dfrac{7}{24}\\). Write \\(\\cot \\theta\\).", answer: "\\(\\dfrac{24}{7}\\)" },
        { prompt: "Can sin A be \\(\\dfrac{9}{7}\\) for an acute angle A? Give the reason.", answer: "No. sin A is opposite over hypotenuse, and the hypotenuse is the longest side, so sin A is less than 1." },
      ],
      traps: [
        {
          title: "Keeping the same opposite side for the other angle",
          body: "In the worked example, for angle R the opposite side is PQ = 8, not QR. Name the opposite side again each time the angle changes.",
        },
        {
          title: "Pairing the flips wrongly",
          body: "cosec is the flip of sin and sec is the flip of cos. Writing cosec A = 1/cos A is a common slip.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmit-one-from-another",
      name: "Finding the other ratios from one ratio",
      intuition:
        "One ratio tells you two sides of the triangle, up to a scale. Pythagoras gives the third side. With all three sides in hand, every other ratio can be read straight off.",
      definition:
        "- Write the given ratio as sides: if \\(\\tan A = \\dfrac{p}{q}\\), take opposite \\(= pk\\) and adjacent \\(= qk\\).\n" +
        "- Find the third side by Pythagoras. Add squares for the hypotenuse; subtract squares for a leg.\n" +
        "- Read off the ratio asked. The k cancels in every ratio.\n" +
        "- A quicker route for sin and cos: \\(\\sin^2 A + \\cos^2 A = 1\\), so \\(\\cos A = \\sqrt{1 - \\sin^2 A}\\) for an acute angle.",
      formula: {
        label: "Pythagoras in the triangle",
        latex: "\\text{hypotenuse}^2 = \\text{opposite}^2 + \\text{adjacent}^2",
      },
      authoredExample: {
        prompt: "If \\(\\tan A = \\dfrac{9}{40}\\), find sin A and cos A.",
        steps: [
          "Take opposite \\(= 9k\\) and adjacent \\(= 40k\\).",
          "Hypotenuse \\(= \\sqrt{81k^2 + 1600k^2} = \\sqrt{1681k^2} = 41k\\).",
          "\\(\\sin A = \\dfrac{9k}{41k} = \\dfrac{9}{41}\\) and \\(\\cos A = \\dfrac{40}{41}\\).",
        ],
        answer: "sin A = 9/41, cos A = 40/41",
      },
      selfCheckExample: {
        prompt: "If \\(\\sec \\theta = \\dfrac{25}{7}\\), find sin θ and tan θ.",
        steps: [
          "\\(\\cos \\theta = \\dfrac{7}{25}\\): adjacent \\(= 7k\\), hypotenuse \\(= 25k\\).",
          "Opposite \\(= \\sqrt{625k^2 - 49k^2} = \\sqrt{576k^2} = 24k\\).",
          "\\(\\sin \\theta = \\dfrac{24}{25}\\) and \\(\\tan \\theta = \\dfrac{24}{7}\\).",
        ],
        answer: "sin θ = 24/25, tan θ = 24/7",
      },
      practiceSet: [
        { prompt: "If \\(\\cot B = \\dfrac{20}{21}\\), find cosec B.", answer: "Hypotenuse 29, so \\(\\sin B = \\dfrac{21}{29}\\) and \\(\\operatorname{cosec} B = \\dfrac{29}{21}\\)" },
        { prompt: "If \\(\\cos A = 0.28\\), find sin A.", answer: "\\(\\sqrt{1 - 0.0784} = \\sqrt{0.9216} = 0.96\\)" },
      ],
      pyqExampleId: "bb6d378e-b463-49af-a1ff-ea99813d0c92",
      traps: [
        {
          title: "Adding squares when a leg is missing",
          body: "In the self-check the hypotenuse 25 is known, so the missing leg is \\(\\sqrt{625 - 49}\\). Adding gives \\(\\sqrt{674}\\), which is wrong.",
        },
        {
          title: "An answer bigger than 1",
          body: "An option such as 25/24 for sin θ is the flip. For an acute angle, sin and cos are always below 1, so cross out any option above 1.",
        },
      ],
    },
  ],
};
