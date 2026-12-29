import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_UM_MEASURE_NOTE: SubtopicNote = {
  subtopicName: "Accuracy, Precision and Least Count",
  title: "Accuracy, Precision and Least Count",
  oneLineDefinition:
    "How close a reading is to the true value, how fine it is, and how a vernier scale makes it finer.",
  whyItMatters:
    "2 questions, both EASY. Compare the reading with the true value first, then count its decimal places.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpum-accuracy",
      name: "Accuracy and precision",
      intuition:
        "Think of darts. Accurate means close to the centre. Precise means that the throw is controlled finely. A reading can have one quality without the other.",
      definition:
        "- Accuracy: how close the reading is to the true value.\n" +
        "- Precision: how fine the reading is, that is, the smallest step of the instrument.\n" +
        "- Absolute error \\(=|\\text{true value}-\\text{reading}|\\).\n" +
        "- More decimal places in the same unit mean more precision.\n" +
        "- Relative error \\(=\\dfrac{\\Delta a}{a}\\).",
      formula: {
        label: "Percentage error",
        latex: "\\dfrac{\\Delta a}{a}\\times100\\%",
      },
      authoredExample: {
        prompt: "A rod is 8.254 cm long. P reads 8.2 cm and Q reads 7.96 cm. Which is more accurate, and which is more precise?",
        steps: [
          "Errors: 0.054 cm for P and 0.294 cm for Q, so P is more accurate.",
          "P reads to 0.1 cm and Q to 0.01 cm, so Q is more precise.",
        ],
        answer: "P is more accurate, Q is more precise",
      },
      selfCheckExample: {
        prompt: "The period of a pendulum is measured as \\(2.0\\pm0.1\\) s. Find the percentage error.",
        steps: [
          "\\(\\dfrac{0.1}{2.0}\\times100\\).",
        ],
        answer: "5%",
      },
      practiceSet: [
        { prompt: "Which is more precise: 4.1 cm or 4.12 cm?", answer: "4.12 cm" },
        { prompt: "True 5.00 g, reading 5.03 g. Absolute error?", answer: "0.03 g" },
        { prompt: "An instrument always reads 2 mm too much. Kind of error?", answer: "Systematic" },
        { prompt: "Error of 1% in \\(a\\). Error in \\(a^2\\)?", answer: "2%" },
      ],
      pyqExampleId: "6f7e701e-9022-46d8-ac6f-ccc08e56261c",
      traps: [
        {
          title: "Two decimals can still be wrong",
          body: "3.38 cm looks careful, but it is 0.298 cm away from 3.678 cm. The reading 3.5 cm is only 0.178 cm away.",
        },
        {
          title: "Two separate answers",
          body: "Judge accuracy by the error and precision by the decimal places. Three of the four options mix up these two tests.",
        },
        {
          title: "Same unit first",
          body: "35 mm and 3.5 cm have the same precision. Change both readings to one unit before you count the decimals.",
        },
        {
          title: "Repeating does not cure a shifted zero",
          body: "An average of many readings makes random errors small. A zero error stays in every reading.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpum-vernier",
      name: "Least count of a vernier scale",
      intuition:
        "One vernier division is a little shorter than one main scale division. That small difference is the finest length that the instrument can show.",
      definition:
        "- Least count \\(=1\\text{ MSD}-1\\text{ VSD}\\).\n" +
        "- If \\(n\\) VSD \\(=(n-1)\\) MSD, then least count \\(=\\dfrac{1\\text{ MSD}}n\\).\n" +
        "- Reading \\(=\\) main scale reading \\(+\\) (matching division \\(\\times\\) least count).\n" +
        "- Screw gauge: least count \\(=\\dfrac{\\text{pitch}}{N}\\), where \\(N\\) is the number of divisions on the circular scale.\n" +
        "- Positive zero error is subtracted.",
      visualizationSlug: "umd-least-count-ruler",
      formula: {
        label: "Least count of a vernier",
        latex: "\\text{LC}=\\dfrac{1\\text{ MSD}}n",
      },
      authoredExample: {
        prompt: "20 vernier divisions equal 19 main scale divisions of 1 mm. The main scale shows 32 mm and the 7th vernier division matches. Find the reading.",
        steps: [
          "\\(\\text{LC}=\\dfrac{1}{20}=0.05\\) mm.",
          "\\(32+7\\times0.05\\).",
        ],
        answer: "32.35 mm",
      },
      selfCheckExample: {
        prompt: "A screw gauge has a pitch of 1 mm and 100 divisions on the circular scale. Find the least count in cm.",
        steps: [
          "\\(\\dfrac{1}{100}=0.01\\) mm.",
        ],
        answer: "0.001 cm",
      },
      practiceSet: [
        { prompt: "10 VSD = 9 MSD, 1 MSD = 1 mm. LC?", answer: "0.1 mm" },
        { prompt: "LC 0.02 mm, 15th division matches. Vernier part?", answer: "0.30 mm" },
        { prompt: "Zero error +0.03 mm, reading 5.48 mm. True value?", answer: "5.45 mm" },
        { prompt: "Pitch 0.5 mm, 50 divisions. LC?", answer: "0.01 mm" },
      ],
      pyqExampleId: "5046366f-b6fa-4a25-b260-412488f2b99a",
      traps: [
        {
          title: "Millimetre or centimetre",
          body: "0.01 mm and 0.01 cm were both printed. The main division is given in mm, so the answer is in mm.",
        },
        {
          title: "The main division is not the least count",
          body: "0.5 mm is only one main scale division. The vernier makes the reading 50 times finer.",
        },
        {
          title: "Divide by the vernier divisions",
          body: "Use 50, not 49. The rule is one main division over the number of vernier divisions.",
        },
        {
          title: "Not every vernier is of this kind",
          body: "If \\(n\\) VSD are not equal to \\((n-1)\\) MSD, go back to \\(1\\text{ MSD}-1\\text{ VSD}\\).",
        },
      ],
    },
  ],
};
