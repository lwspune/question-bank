import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_KT_PATH_NOTE: SubtopicNote = {
  subtopicName: "Mean Free Path",
  title: "Mean Free Path",
  oneLineDefinition:
    "The average distance between two collisions and what makes it longer or shorter.",
  whyItMatters:
    "6 questions, none from KEAM Pharmacy, 4 of them EASY. One formula, read in different ways.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepkt-path",
      name: "What the mean free path depends on",
      intuition:
        "A molecule travels freely until it meets another. Many molecules or large molecules make this distance short.",
      definition:
        "- \\(\\lambda=\\dfrac{1}{\\sqrt2\\,\\pi d^2n}\\), with \\(n\\) molecules per unit volume and \\(d\\) the diameter.\n" +
        "- \\(\\lambda\\propto\\dfrac1n\\) and \\(\\lambda\\propto\\dfrac{1}{d^2}\\).\n" +
        "- With \\(n=\\dfrac{P}{k_BT}\\): \\(\\lambda=\\dfrac{k_BT}{\\sqrt2\\,\\pi d^2P}\\).\n" +
        "- Constant pressure: \\(\\lambda\\propto T\\). Constant volume: \\(\\lambda\\) does not change with \\(T\\).",
      formula: {
        label: "Mean free path",
        latex: "\\lambda=\\dfrac{1}{\\sqrt2\\,\\pi d^2n}",
      },
      authoredExample: {
        prompt: "The mean free path is \\(3\\times10^{-7}\\) m. The number density becomes 1.5 times. Find the new mean free path.",
        steps: [
          "\\(\\lambda\\propto\\dfrac1n\\).",
        ],
        answer: "\\(2\\times10^{-7}\\) m",
      },
      selfCheckExample: {
        prompt: "Molecular diameters are in the ratio \\(2:1\\) and the number densities are equal. Find the ratio of the mean free paths.",
        steps: [
          "\\(\\lambda\\propto\\dfrac{1}{d^2}\\).",
        ],
        answer: "\\(1:4\\)",
      },
      practiceSet: [
        { prompt: "Diameter doubled: mean free path?", answer: "\\(\\dfrac14\\)" },
        { prompt: "Pressure doubled, same T: mean free path?", answer: "halved" },
        { prompt: "300 K to 450 K at constant pressure: mean free path?", answer: "1.5 times" },
        { prompt: "Closed rigid vessel is heated: mean free path?", answer: "unchanged" },
      ],
      pyqExampleId: "ede3603e-243a-436e-8cf7-448e3728df38",
      traps: [
        {
          title: "Square of the diameter",
          body: "\\(\\dfrac1d\\) and \\(\\dfrac{1}{d^2}\\) are both offered. The target area is a circle, so \\(d\\) is squared.",
        },
        {
          title: "Is the pressure constant?",
          body: "The mean free path grows with temperature only if the pressure is fixed. KEAM did not say this in one stem, but its key used it.",
        },
        {
          title: "Inverse ratio",
          body: "The gas with the smaller molecules has the longer path. Put the larger number first when the smaller diameter comes first.",
        },
      ],
    },
  ],
};
