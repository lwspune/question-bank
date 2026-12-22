import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_IT_COMPLEMENTARY_NOTE: SubtopicNote = {
  subtopicName: "Trigonometric Ratios of Complementary Angles",
  title: "Trigonometric Ratios of Complementary Angles",
  oneLineDefinition:
    "When two angles add up to 90°, each ratio of one angle equals the co-ratio of the other, so sin of one is cos of the other and tan of one is cot of the other.",
  whyItMatters:
    "1 question, a one-mark MCQ in 2024: given tan(90° − θ) = √3, choose the value of cot θ. The present NCERT book has dropped this section, so it is a quick rule to know rather than a topic to spend long on.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmit-co-ratio",
      name: "A ratio of (90° − A) is the co-ratio of A",
      intuition:
        "The two acute angles of a right triangle add up to 90°. The side opposite one of them is adjacent to the other, so the sin of one angle is the cos of the other. The same swap links tan with cot and sec with cosec.",
      definition:
        "- Two angles are **complementary** when their sum is \\(90^\\circ\\), such as \\(28^\\circ\\) and \\(62^\\circ\\).\n" +
        "- \\(\\sin(90^\\circ - A) = \\cos A\\) and \\(\\cos(90^\\circ - A) = \\sin A\\).\n" +
        "- \\(\\tan(90^\\circ - A) = \\cot A\\) and \\(\\cot(90^\\circ - A) = \\tan A\\).\n" +
        "- \\(\\sec(90^\\circ - A) = \\operatorname{cosec} A\\) and \\(\\operatorname{cosec}(90^\\circ - A) = \\sec A\\).\n" +
        "- **Method:** check the two angles add to \\(90^\\circ\\), change one ratio into the co-ratio of the other angle, then cancel or subtract.\n" +
        "- The 2024 Karnataka paper asked this as an MCQ. The present NCERT book leaves the section out, so learn the six lines above and move on.",
      formula: {
        label: "Complementary angle rules",
        latex: "\\sin(90^\\circ - A) = \\cos A, \\quad \\tan(90^\\circ - A) = \\cot A, \\quad \\sec(90^\\circ - A) = \\operatorname{cosec} A",
      },
      authoredExample: {
        prompt: "Find the value of \\(\\sec 31^\\circ - \\operatorname{cosec} 59^\\circ\\).",
        steps: [
          "\\(31^\\circ + 59^\\circ = 90^\\circ\\), so the angles are complementary.",
          "\\(\\operatorname{cosec} 59^\\circ = \\operatorname{cosec}(90^\\circ - 31^\\circ) = \\sec 31^\\circ\\).",
          "\\(\\sec 31^\\circ - \\sec 31^\\circ = 0\\).",
        ],
        answer: "0",
      },
      selfCheckExample: {
        prompt: "If \\(\\cos(90^\\circ - A) = \\dfrac{2}{7}\\), find \\(\\sin A\\).",
        steps: [
          "\\(\\cos(90^\\circ - A) = \\sin A\\).",
          "So \\(\\sin A = \\dfrac{2}{7}\\).",
        ],
        answer: "\\(\\dfrac{2}{7}\\)",
      },
      practiceSet: [
        { prompt: "Find the value of \\(\\tan 15^\\circ \\times \\tan 75^\\circ\\).", answer: "\\(\\tan 75^\\circ = \\cot 15^\\circ\\), so the product is \\(\\tan 15^\\circ \\cot 15^\\circ = 1\\)" },
        { prompt: "If \\(\\sin 2A = \\cos 54^\\circ\\) and \\(2A\\) is acute, find A.", answer: "\\(2A + 54^\\circ = 90^\\circ\\), so \\(2A = 36^\\circ\\) and \\(A = 18^\\circ\\)" },
      ],
      pyqExampleId: "fdf59ad4-5010-449d-8730-344071d20138",
      traps: [
        {
          title: "Keeping the same ratio",
          body: "cot(90° − θ) is tan θ, not cot θ. Each time the angle changes from 90° − θ to θ, the ratio changes to its co-ratio as well.",
        },
        {
          title: "Using the rule when the sum is not 90°",
          body: "sin 20° is not cos 20°. The swap works only for a pair such as 20° and 70°, whose sum is 90°. Add the angles before you write the step.",
        },
      ],
    },
  ],
};
