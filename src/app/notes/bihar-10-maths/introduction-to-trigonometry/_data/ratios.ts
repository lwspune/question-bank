import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_IT_RATIOS_NOTE: SubtopicNote = {
  subtopicName: "Trigonometric Ratios of an Acute Angle",
  title: "Trigonometric Ratios of an Acute Angle",
  oneLineDefinition:
    "Each of the six ratios of an acute angle in a right triangle is one side divided by another, so one known ratio is enough to build the triangle and read off the other five.",
  whyItMatters:
    "7 questions: four Section A MCQs from 2024 to 2026 and three Section B short answers. The short answers each gave one ratio and asked for more: cos A = 4/5 for cot A and cosec A (2025), tan θ = 5/12 for sin θ + cos θ (2025) and 4 tan θ = 3 for sin θ cos θ (2026). The MCQs ask for sin θ from tan θ, cos θ from sin θ, or tan θ when cos θ = x.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmit-one-ratio",
      name: "From one ratio to the others",
      intuition:
        "A ratio fixes the shape of the triangle, not its size. If tan θ is 84/13, the triangle could be 84 cm by 13 cm or 168 cm by 26 cm; the angle is the same. So take the sides as 84k and 13k, find the third side, and every ratio follows.",
      definition:
        "- For acute angle A in a right triangle: \\(\\sin A = \\dfrac{\\text{side opposite A}}{\\text{hypotenuse}}\\), \\(\\cos A = \\dfrac{\\text{side adjacent to A}}{\\text{hypotenuse}}\\), \\(\\tan A = \\dfrac{\\text{opposite}}{\\text{adjacent}}\\).\n" +
        "- cosec A, sec A and cot A are the reciprocals of sin A, cos A and tan A, in that order.\n" +
        "- **Step 1:** if a number multiplies the ratio, divide it across first, so that the ratio stands alone as a fraction.\n" +
        "- **Step 2:** name the two sides that fraction gives, as multiples of k.\n" +
        "- **Step 3:** find the third side by Pythagoras. Show this line: it carries a mark.\n" +
        "- **Step 4:** write each ratio asked for. The k cancels every time.",
      formula: {
        label: "The basic ratios and their reciprocals",
        latex: "\\sin A = \\frac{\\text{opp}}{\\text{hyp}}, \\quad \\cos A = \\frac{\\text{adj}}{\\text{hyp}}, \\quad \\tan A = \\frac{\\text{opp}}{\\text{adj}}, \\quad \\operatorname{cosec} A = \\frac{1}{\\sin A}, \\quad \\sec A = \\frac{1}{\\cos A}, \\quad \\cot A = \\frac{1}{\\tan A}",
      },
      authoredExample: {
        prompt: "If \\(13\\tan\\theta = 84\\), find \\(\\sin\\theta\\), \\(\\cos\\theta\\) and \\(\\sin\\theta + \\cos\\theta\\).",
        steps: [
          "Divide by 13: \\(\\tan\\theta = \\dfrac{84}{13} = \\dfrac{\\text{opposite}}{\\text{adjacent}}\\). Take opposite \\(= 84k\\) and adjacent \\(= 13k\\).",
          "Hypotenuse \\(= \\sqrt{(84k)^2 + (13k)^2} = \\sqrt{7056k^2 + 169k^2} = \\sqrt{7225k^2} = 85k\\).",
          "\\(\\sin\\theta = \\dfrac{84k}{85k} = \\dfrac{84}{85}\\) and \\(\\cos\\theta = \\dfrac{13k}{85k} = \\dfrac{13}{85}\\).",
          "\\(\\sin\\theta + \\cos\\theta = \\dfrac{84 + 13}{85} = \\dfrac{97}{85}\\).",
        ],
        answer: "\\(\\sin\\theta = \\dfrac{84}{85}\\), \\(\\cos\\theta = \\dfrac{13}{85}\\), \\(\\sin\\theta + \\cos\\theta = \\dfrac{97}{85}\\)",
      },
      selfCheckExample: {
        prompt: "If \\(\\sec A = \\dfrac{89}{39}\\), find \\(\\tan A\\) and \\(\\sin A\\).",
        steps: [
          "\\(\\cos A = \\dfrac{39}{89}\\), so adjacent \\(= 39k\\) and hypotenuse \\(= 89k\\).",
          "Opposite \\(= \\sqrt{7921k^2 - 1521k^2} = \\sqrt{6400k^2} = 80k\\).",
          "\\(\\tan A = \\dfrac{80}{39}\\) and \\(\\sin A = \\dfrac{80}{89}\\).",
        ],
        answer: "\\(\\tan A = \\dfrac{80}{39}\\), \\(\\sin A = \\dfrac{80}{89}\\)",
      },
      practiceSet: [
        { prompt: "If \\(\\sin A = \\dfrac{48}{73}\\), find \\(\\cot A\\).", answer: "Adjacent \\(= \\sqrt{5329 - 2304} = \\sqrt{3025} = 55\\), so \\(\\cot A = \\dfrac{55}{48}\\)" },
        { prompt: "If \\(\\tan A = \\dfrac{65}{72}\\), find \\(\\cos A\\).", answer: "Hypotenuse \\(= \\sqrt{4225 + 5184} = \\sqrt{9409} = 97\\), so \\(\\cos A = \\dfrac{72}{97}\\)" },
        { prompt: "If \\(60\\cot\\theta = 91\\), find \\(\\operatorname{cosec}\\theta\\) and \\(\\sec\\theta\\).", answer: "Adjacent \\(91k\\), opposite \\(60k\\), hypotenuse \\(\\sqrt{8281 + 3600}\\,k = 109k\\), so \\(\\operatorname{cosec}\\theta = \\dfrac{109}{60}\\), \\(\\sec\\theta = \\dfrac{109}{91}\\)" },
      ],
      pyqExampleId: "c9861712-ec0a-42c9-a881-f85d08f99bee",
      traps: [
        {
          title: "Dividing the wrong way",
          body: "13 tan θ = 84 gives tan θ = 84/13, not 13/84. Move the number that multiplies the ratio to the bottom of the other side.",
        },
        {
          title: "Adding the sides instead of their squares",
          body: "The hypotenuse is the square root of opposite² plus adjacent². Adding 84 and 13 straight gives 97, which is not a side of this triangle at all.",
        },
        {
          title: "cot taken as opposite over adjacent",
          body: "cot is adjacent over opposite, the upside-down of tan. With cot θ = 91/60 the adjacent side is 91k. Swapping them makes every later ratio wrong.",
        },
        {
          title: "Picking the MCQ option that is the given ratio flipped",
          body: "Options often include the tan value turned over, or the right sides in the wrong order. Find the third side and write the ratio from its definition; do not guess from the look of the fraction.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmit-sin-to-cos",
      name: "Getting cos from sin, and ratios in letters",
      intuition:
        "sin² A + cos² A = 1 is Pythagoras written with ratios. So when sin A is known, cos A comes from one square root, with no triangle drawn. The same line works when the ratio is a letter such as x, which is how many MCQs set it.",
      definition:
        "- \\(\\cos A = \\sqrt{1 - \\sin^2 A}\\) and \\(\\sin A = \\sqrt{1 - \\cos^2 A}\\). For an acute angle both are positive, so take the positive root.\n" +
        "- Then \\(\\tan A = \\dfrac{\\sin A}{\\cos A}\\) and \\(\\cot A = \\dfrac{\\cos A}{\\sin A}\\).\n" +
        "- **With a fraction:** square the top and the bottom, subtract from 1 over the same bottom, then take the root of top and bottom.\n" +
        "- **With a letter:** if \\(\\sin A = m\\), then \\(\\cos A = \\sqrt{1 - m^2}\\) and \\(\\tan A = \\dfrac{m}{\\sqrt{1 - m^2}}\\).",
      formula: {
        label: "cos from sin for an acute angle",
        latex: "\\cos A = \\sqrt{1 - \\sin^2 A}, \\qquad \\tan A = \\frac{\\sin A}{\\sqrt{1 - \\sin^2 A}}",
      },
      authoredExample: {
        prompt: "If \\(\\sin A = \\dfrac{36}{85}\\), find \\(\\cos A\\) without drawing a triangle.",
        steps: [
          "\\(\\sin^2 A = \\dfrac{1296}{7225}\\).",
          "\\(\\cos^2 A = 1 - \\dfrac{1296}{7225} = \\dfrac{7225 - 1296}{7225} = \\dfrac{5929}{7225}\\).",
          "\\(\\cos A = \\sqrt{\\dfrac{5929}{7225}} = \\dfrac{77}{85}\\), taking the positive root as A is acute.",
        ],
        answer: "\\(\\cos A = \\dfrac{77}{85}\\)",
      },
      selfCheckExample: {
        prompt: "If \\(\\sin\\theta = m\\) for an acute angle θ, write \\(\\cos\\theta\\) and \\(\\cot\\theta\\) in terms of \\(m\\).",
        steps: [
          "\\(\\cos\\theta = \\sqrt{1 - \\sin^2\\theta} = \\sqrt{1 - m^2}\\).",
          "\\(\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta} = \\dfrac{\\sqrt{1 - m^2}}{m}\\).",
        ],
        answer: "\\(\\cos\\theta = \\sqrt{1 - m^2}\\), \\(\\cot\\theta = \\dfrac{\\sqrt{1 - m^2}}{m}\\)",
      },
      practiceSet: [
        { prompt: "If \\(\\cos A = \\dfrac{20}{101}\\), find \\(\\sin A\\).", answer: "\\(\\sin A = \\sqrt{1 - \\dfrac{400}{10201}} = \\sqrt{\\dfrac{9801}{10201}} = \\dfrac{99}{101}\\)" },
        { prompt: "If \\(\\operatorname{cosec} A = y\\) for an acute angle A, write \\(\\sin A\\) and \\(\\cos A\\) in terms of \\(y\\).", answer: "\\(\\sin A = \\dfrac{1}{y}\\) and \\(\\cos A = \\sqrt{1 - \\dfrac{1}{y^2}} = \\dfrac{\\sqrt{y^2 - 1}}{y}\\)" },
      ],
      pyqExampleId: "c7daaf9b-4cfa-4e3b-bc79-eaf1a2230467",
      traps: [
        {
          title: "Taking the root of each term",
          body: "√(1 − sin² A) is not 1 − sin A. Work out 1 − sin² A as one number first, then take its square root.",
        },
        {
          title: "Choosing cot when tan was asked",
          body: "If cos θ = x, then tan θ is √(1 − x²) divided by x. The option x divided by √(1 − x²) is cot θ, the upside-down answer.",
        },
      ],
    },
  ],
};
