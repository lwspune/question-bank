import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_IT_ANGLES_NOTE: SubtopicNote = {
  subtopicName: "Trigonometric Ratios of Specific Angles",
  title: "Values at 0°, 30°, 45°, 60° and 90°",
  oneLineDefinition:
    "The ratios of 0°, 30°, 45°, 60° and 90° have exact values; learn them as one table, put them into an expression, or read an angle back from a value.",
  whyItMatters:
    "4 questions. Three are the OR of the paper's trigonometry proof: in 2024 a two-mark proof built from sin 30°, cos 60°, cosec 30° and cot 45°, in 2025 a three-mark fraction with squares of cos 60°, sec 30° and tan 45°, and in 2026 a three-mark proof using six different ratios. The fourth is a one-mark question in 2024: read the angle θ off a right triangle.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktmit-value-table",
      name: "The table of standard values",
      intuition:
        "Learn one row and build the rest. For sin, write 0, 1, 2, 3, 4 under the five angles, divide each by 4 and take the square root. cos is the same row read backwards, tan is sin divided by cos, and sec is 1 over cos.",
      definition:
        "- As the angle grows from \\(0^\\circ\\) to \\(90^\\circ\\), sin rises from 0 to 1 and cos falls from 1 to 0.\n" +
        "- \\(\\tan = \\dfrac{\\sin}{\\cos}\\). Since \\(\\cos 90^\\circ = 0\\), \\(\\tan 90^\\circ\\) and \\(\\sec 90^\\circ\\) are **not defined**.\n" +
        "- cosec is 1 over sin: \\(\\operatorname{cosec} 30^\\circ = 2\\), \\(\\operatorname{cosec} 45^\\circ = \\sqrt{2}\\), \\(\\operatorname{cosec} 60^\\circ = \\dfrac{2}{\\sqrt{3}}\\), \\(\\operatorname{cosec} 90^\\circ = 1\\); \\(\\operatorname{cosec} 0^\\circ\\) is not defined.\n" +
        "- cot is 1 over tan: \\(\\cot 30^\\circ = \\sqrt{3}\\), \\(\\cot 45^\\circ = 1\\), \\(\\cot 60^\\circ = \\dfrac{1}{\\sqrt{3}}\\), \\(\\cot 90^\\circ = 0\\).\n" +
        "- **To evaluate:** write every value in brackets, square the value (not the angle), then work the top and the bottom of a fraction separately.\n" +
        "- **To prove:** work out LHS and RHS on their own lines and finish with LHS = RHS.",
      table: {
        columns: ["Angle", "sin", "cos", "tan", "sec"],
        rows: [
          { cells: ["0°", "0", "1", "0", "1"] },
          {
            cells: ["30°", "1/2", "√3/2", "1/√3", "2/√3"],
            noteAmber: "Board 2024 asked this as a proof: put sin 30°, cos 60°, cosec 30° and cot 45° into a fraction and show it equals sin 90°.",
            pyqExampleId: "62713c99-2b1b-40ad-9715-ac8b7e16b153",
          },
          {
            cells: ["45°", "1/√2", "1/√2", "1", "√2"],
            noteAmber: "Board 2026 asked a proof with sec 60°, cot 45°, sin 90°, cos 0°, tan 45° and cosec 30° on one side and squares of 45° ratios on the other; both sides came to 1/2.",
            pyqExampleId: "50dfae47-6f31-4db3-bb71-f72c4d914c35",
          },
          { cells: ["60°", "√3/2", "1/2", "√3", "2"] },
          { cells: ["90°", "1", "0", "not defined", "not defined"] },
        ],
      },
      selfCheckExample: {
        prompt: "Find the value of \\(2\\sin^2 45^\\circ + 3\\cot^2 60^\\circ - \\sec^2 0^\\circ\\).",
        steps: [
          "\\(\\sin 45^\\circ = \\dfrac{1}{\\sqrt{2}}\\), so \\(2\\sin^2 45^\\circ = 2 \\times \\dfrac{1}{2} = 1\\).",
          "\\(\\cot 60^\\circ = \\dfrac{1}{\\sqrt{3}}\\), so \\(3\\cot^2 60^\\circ = 3 \\times \\dfrac{1}{3} = 1\\).",
          "\\(\\sec 0^\\circ = 1\\), so \\(\\sec^2 0^\\circ = 1\\).",
          "Value \\(= 1 + 1 - 1\\).",
        ],
        answer: "1",
      },
      practiceSet: [
        { prompt: "Find the value of \\(8\\cos^2 30^\\circ - \\operatorname{cosec}^2 45^\\circ\\).", answer: "\\(8 \\times \\dfrac{3}{4} - 2 = 6 - 2 = 4\\)" },
        { prompt: "Find the value of \\(\\sec^2 30^\\circ + \\tan^2 30^\\circ\\).", answer: "\\(\\dfrac{4}{3} + \\dfrac{1}{3} = \\dfrac{5}{3}\\)" },
        { prompt: "Find the value of \\(\\tan 60^\\circ \\times \\cot 30^\\circ\\).", answer: "\\(\\sqrt{3} \\times \\sqrt{3} = 3\\)" },
      ],
      pyqExampleId: "4ebd8cc1-666d-4750-a67a-1599ade75e72",
      traps: [
        {
          title: "Writing sec 30° as √3/2",
          body: "√3/2 is cos 30°. sec 30° is its reciprocal, 2/√3. Write cos first, then turn it over.",
        },
        {
          title: "cosec 30° taken as 1/2",
          body: "sin 30° is 1/2, so cosec 30° is 2. Putting 1/2 in place of cosec 30° changes the whole fraction.",
        },
        {
          title: "Adding fractions by adding tops and bottoms",
          body: "1/4 + 2/3 is not 3/7. Take the common denominator 12: 3/12 + 8/12 = 11/12. Most lost marks in these questions are in the fractions, not the table.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmit-find-angle",
      name: "Finding an angle from a ratio",
      intuition:
        "The table can be read backwards. Work out one ratio of the angle from the sides or from an equation, then look for that value in the table: the angle above it is your answer.",
      definition:
        "- From a triangle: pick the ratio whose two sides are known, work out its value, and match it with the table.\n" +
        "- From an equation such as \\(2\\cos\\theta = 1\\): get the ratio alone first, \\(\\cos\\theta = \\dfrac{1}{2}\\), then match it: \\(\\theta = 60^\\circ\\).\n" +
        "- Once one acute angle of a right triangle is known, the other is \\(90^\\circ\\) minus it.\n" +
        "- Give the answer as an angle with its degree sign, not as the value of the ratio.",
      formula: {
        label: "Read the table backwards",
        latex: "\\tan\\theta = \\sqrt{3} \\Rightarrow \\theta = 60^\\circ, \\quad \\cos\\theta = \\frac{1}{\\sqrt{2}} \\Rightarrow \\theta = 45^\\circ",
      },
      authoredExample: {
        prompt: "In △PQR, \\(\\angle Q = 90^\\circ\\), \\(PQ = 5\\) cm and \\(QR = 5\\sqrt{3}\\) cm. Find \\(\\angle P\\) and \\(\\angle R\\).",
        steps: [
          "At P the opposite side is QR and the adjacent side is PQ, both known, so use tan.",
          "\\(\\tan P = \\dfrac{QR}{PQ} = \\dfrac{5\\sqrt{3}}{5} = \\sqrt{3}\\).",
          "From the table, \\(\\tan 60^\\circ = \\sqrt{3}\\), so \\(\\angle P = 60^\\circ\\).",
          "\\(\\angle R = 90^\\circ - 60^\\circ = 30^\\circ\\).",
        ],
        answer: "\\(\\angle P = 60^\\circ\\), \\(\\angle R = 30^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "If \\(2\\cos\\theta = \\sqrt{2}\\) and θ is acute, find θ.",
        steps: [
          "\\(\\cos\\theta = \\dfrac{\\sqrt{2}}{2} = \\dfrac{1}{\\sqrt{2}}\\).",
          "From the table, \\(\\cos 45^\\circ = \\dfrac{1}{\\sqrt{2}}\\).",
        ],
        answer: "\\(\\theta = 45^\\circ\\)",
      },
      practiceSet: [
        { prompt: "If \\(\\sqrt{3}\\operatorname{cosec}\\theta = 2\\) and θ is acute, find θ.", answer: "\\(\\sin\\theta = \\dfrac{\\sqrt{3}}{2}\\), so \\(\\theta = 60^\\circ\\)" },
        { prompt: "In △XYZ, \\(\\angle Y = 90^\\circ\\) and \\(XY = YZ\\). Find \\(\\angle X\\).", answer: "\\(\\tan X = \\dfrac{YZ}{XY} = 1\\), so \\(\\angle X = 45^\\circ\\)" },
      ],
      pyqExampleId: "069b73e0-012a-43f0-8127-5f5531804dbf",
      traps: [
        {
          title: "Stopping at the value",
          body: "If the question asks for θ, the answer is an angle such as 45°, not the value 1/√2. Write the last line as θ = ... with the degree sign.",
        },
        {
          title: "Matching with the wrong row",
          body: "cos 30° = √3/2 but sin 60° = √3/2 as well. Check which ratio you worked out before you read the angle, or you may answer 30° when it should be 60°.",
        },
      ],
    },
  ],
};
