import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_VA_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Types of Vectors",
  title: "Types of Vectors",
  oneLineDefinition:
    "A vector has a length (its magnitude) and a direction; dividing a vector by its own length gives the unit vector that points the same way.",
  whyItMatters:
    "5 MCQs, 3 in 2023 and 2 in 2024. Three ask for a magnitude: |3i − 4j − 5k| = 5√2, |i − 2j + 2k| = 3 and |i − j − k| = √3. Two ask for a unit vector: 3i − 9j divided by √90, and i + j + 2k divided by √6.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmva-magnitude",
      name: "Magnitude of a vector",
      intuition:
        "The magnitude is the length of the arrow. In three dimensions it is Pythagoras used twice: square each component, add, take the square root.",
      definition:
        "- For \\(\\vec{a} = x\\hat{i} + y\\hat{j} + z\\hat{k}\\), the magnitude is \\(|\\vec{a}| = \\sqrt{x^2 + y^2 + z^2}\\).\n" +
        "- A missing component is a 0: \\(3\\hat{i} - 9\\hat{j}\\) has \\(z = 0\\).\n" +
        "- Signs vanish when squared, so \\(|\\hat{i} - \\hat{j}| = |\\hat{i} + \\hat{j}| = \\sqrt{2}\\).\n" +
        "- **Zero vector**: magnitude 0. **Unit vector**: magnitude 1. **Equal vectors**: same magnitude and same direction.",
      formula: {
        label: "Magnitude",
        latex: "|x\\hat{i} + y\\hat{j} + z\\hat{k}| = \\sqrt{x^2 + y^2 + z^2}",
      },
      authoredExample: {
        prompt: "Find \\(|2\\hat{i} + 3\\hat{j} - 6\\hat{k}|\\).",
        steps: [
          "Square the components: \\(4 + 9 + 36 = 49\\).",
          "Take the square root.",
        ],
        answer: "7",
      },
      selfCheckExample: {
        prompt: "Find \\(|-\\hat{i} + 4\\hat{j} + 8\\hat{k}|\\).",
        steps: ["\\(1 + 16 + 64 = 81\\)."],
        answer: "9",
      },
      practiceSet: [
        { prompt: "Find \\(|6\\hat{i} - 2\\hat{j} + 3\\hat{k}|\\).", answer: "7" },
        { prompt: "Find \\(|\\hat{i} + \\hat{j} + \\hat{k}|\\).", answer: "\\(\\sqrt{3}\\)" },
        { prompt: "For which values of \\(p\\) is \\(|p\\hat{i} + 2\\hat{j} + 2\\hat{k}| = 3\\)?", answer: "\\(p = \\pm 1\\)" },
      ],
      pyqExampleId: "f78ceab1-05a8-45f8-a1c7-bea8cf1e6feb",
      traps: [
        {
          title: "Adding the components instead of their squares",
          body: "\\(|\\hat{i} - 2\\hat{j} + 2\\hat{k}|\\) is \\(\\sqrt{1 + 4 + 4} = 3\\), not \\(1 - 2 + 2 = 1\\). Square first, then add.",
        },
        {
          title: "Forgetting the square root",
          body: "\\(|3\\hat{i} - 4\\hat{j} - 5\\hat{k}|^2 = 50\\), so the magnitude is \\(5\\sqrt{2}\\), not 50. The squared value is often printed as a wrong option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmva-unit",
      name: "Unit vector in a given direction",
      intuition:
        "Shrink or stretch the vector until its length is exactly 1, without turning it. That means dividing it by its own length.",
      definition:
        "- The unit vector along \\(\\vec{a}\\) is \\(\\hat{a} = \\dfrac{\\vec{a}}{|\\vec{a}|}\\).\n" +
        "- The divisor is the magnitude, a square root, never the sum of the components.\n" +
        "- A vector of length \\(r\\) along \\(\\vec{a}\\) is \\(r\\hat{a}\\).\n" +
        "- The unit vector in the opposite direction is \\(-\\hat{a}\\).",
      formula: {
        label: "Unit vector",
        latex: "\\hat{a} = \\frac{\\vec{a}}{|\\vec{a}|}",
      },
      authoredExample: {
        prompt: "Find the unit vector in the direction of \\(\\vec{a} = 2\\hat{i} - \\hat{j} + 2\\hat{k}\\).",
        steps: [
          "\\(|\\vec{a}| = \\sqrt{4 + 1 + 4} = 3\\).",
          "Divide each component by 3.",
        ],
        answer: "\\(\\dfrac{2}{3}\\hat{i} - \\dfrac{1}{3}\\hat{j} + \\dfrac{2}{3}\\hat{k}\\)",
      },
      selfCheckExample: {
        prompt: "Find the unit vector along \\(4\\hat{i} - 3\\hat{k}\\).",
        steps: ["The magnitude is \\(\\sqrt{16 + 9} = 5\\)."],
        answer: "\\(\\dfrac{4}{5}\\hat{i} - \\dfrac{3}{5}\\hat{k}\\)",
      },
      practiceSet: [
        { prompt: "Find the unit vector along \\(\\hat{i} + \\hat{j}\\).", answer: "\\(\\dfrac{\\hat{i} + \\hat{j}}{\\sqrt{2}}\\)" },
        { prompt: "Find a vector of magnitude 6 in the direction of \\(\\hat{i} + 2\\hat{j} + 2\\hat{k}\\).", answer: "\\(2\\hat{i} + 4\\hat{j} + 4\\hat{k}\\)" },
      ],
      pyqExampleId: "f4ea40bb-714e-4c1f-9d83-ca65ef01e411",
      traps: [
        {
          title: "Dividing by the sum of the components",
          body: "For \\(3\\hat{i} - 9\\hat{j}\\) the divisor is \\(\\sqrt{9 + 81} = \\sqrt{90}\\). The options also offer \\(-6\\) and \\(6\\), which come from adding \\(3 - 9\\).",
        },
        {
          title: "Changing the vector on top",
          body: "The numerator stays exactly \\(\\vec{a}\\). An option with \\(\\hat{i} + \\hat{j} + \\hat{k}\\) on top for \\(\\vec{a} = \\hat{i} + \\hat{j} + 2\\hat{k}\\) is wrong whatever its divisor.",
        },
      ],
    },
  ],
};
