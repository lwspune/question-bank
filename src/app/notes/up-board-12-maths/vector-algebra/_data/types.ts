import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_VA_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Types of Vectors",
  title: "Types of Vectors",
  oneLineDefinition:
    "A vector has a magnitude and a direction; two vectors are equal only when both match, which means every component matches.",
  whyItMatters:
    "1 question, in 2025: for î + 2ĵ and 2î + ĵ, are the magnitudes equal, and are the vectors equal? It tests the difference between equal length and equal vectors.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmva-types",
      name: "Equal, unit, zero and collinear vectors",
      intuition:
        "Two arrows of the same length can still point different ways. Equal vectors must agree in length and in direction, so in components they agree entry by entry.",
      definition:
        "- **Zero vector:** magnitude 0, no definite direction.\n" +
        "- **Unit vector:** magnitude 1.\n" +
        "- **Equal vectors:** same magnitude and same direction. In components, \\(a_1\\hat{i} + a_2\\hat{j} + a_3\\hat{k} = b_1\\hat{i} + b_2\\hat{j} + b_3\\hat{k}\\) only when \\(a_1 = b_1\\), \\(a_2 = b_2\\), \\(a_3 = b_3\\).\n" +
        "- **Collinear (parallel) vectors:** one is a scalar multiple of the other, \\(\\vec{b} = \\lambda\\vec{a}\\).\n" +
        "- **Negative of a vector:** same magnitude, opposite direction.",
      formula: {
        label: "Magnitude",
        latex: "|a_1\\hat{i} + a_2\\hat{j} + a_3\\hat{k}| = \\sqrt{a_1^2 + a_2^2 + a_3^2}",
      },
      authoredExample: {
        prompt: "Let \\(\\vec{a} = 3\\hat{i} + 4\\hat{j}\\) and \\(\\vec{b} = 5\\hat{j}\\). Do they have equal magnitudes? Are they equal?",
        steps: [
          "\\(|\\vec{a}| = \\sqrt{9 + 16} = 5\\) and \\(|\\vec{b}| = 5\\).",
          "The \\(\\hat{i}\\) components are 3 and 0, so the vectors differ.",
        ],
        answer: "Equal magnitudes, but not equal vectors",
      },
      selfCheckExample: {
        prompt: "Are \\(2\\hat{i} - 4\\hat{j}\\) and \\(-\\hat{i} + 2\\hat{j}\\) collinear?",
        steps: ["\\(2\\hat{i} - 4\\hat{j} = -2(-\\hat{i} + 2\\hat{j})\\)."],
        answer: "Yes, opposite in direction",
      },
      practiceSet: [
        { prompt: "Find x and y if \\(x\\hat{i} + 2\\hat{j} = 3\\hat{i} + y\\hat{j}\\).", answer: "x = 3, y = 2" },
        { prompt: "Is \\(\\dfrac{1}{3}(2\\hat{i} + 2\\hat{j} + \\hat{k})\\) a unit vector?", answer: "Yes, its magnitude is 1" },
      ],
      pyqExampleId: "bd0a1367-086d-490e-89cf-b2774dea2ceb",
      traps: [
        {
          title: "Equal length is not equality",
          body: "\\(|\\vec{a}| = |\\vec{b}|\\) says nothing about direction. Compare the components.",
        },
        {
          title: "Collinear is not equal",
          body: "Collinear vectors may differ in length and may point opposite ways.",
        },
      ],
    },
  ],
};
