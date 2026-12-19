import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_VA_ADDITION_NOTE: SubtopicNote = {
  subtopicName: "Addition of Vectors",
  title: "Addition of Vectors",
  oneLineDefinition:
    "Vectors are added and scaled component by component, and the vector from point A to point B is the position vector of B minus that of A.",
  whyItMatters:
    "3 questions, all 2-mark answers: two in 2023 and one in 2024. Two ask for the length of a combination, |a + b| = 5 and |2a − 3b + 4c| = √2534. The third gives three position vectors and asks you to prove they form an equilateral triangle, every side being √38.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmva-combine",
      name: "Adding and scaling vectors",
      intuition:
        "Each direction is kept in its own column. Multiply every component by the scalar, then add the i parts, the j parts and the k parts separately.",
      definition:
        "- \\(\\vec{a} + \\vec{b} = (a_1 + b_1)\\hat{i} + (a_2 + b_2)\\hat{j} + (a_3 + b_3)\\hat{k}\\).\n" +
        "- \\(\\lambda\\vec{a} = \\lambda a_1\\hat{i} + \\lambda a_2\\hat{j} + \\lambda a_3\\hat{k}\\).\n" +
        "- For a combination such as \\(2\\vec{a} - 3\\vec{b} + 4\\vec{c}\\), write each scaled vector on its own line with its sign, then add down the columns.\n" +
        "- Its length is found only after the combination is a single vector: \\(|\\vec{a} + \\vec{b}|\\) is not \\(|\\vec{a}| + |\\vec{b}|\\).",
      formula: {
        label: "Component addition",
        latex: "\\lambda\\vec{a} + \\mu\\vec{b} = (\\lambda a_1 + \\mu b_1)\\hat{i} + (\\lambda a_2 + \\mu b_2)\\hat{j} + (\\lambda a_3 + \\mu b_3)\\hat{k}",
      },
      authoredExample: {
        prompt: "If \\(\\vec{a} = 2\\hat{i} + \\hat{j} - \\hat{k}\\) and \\(\\vec{b} = \\hat{i} - 2\\hat{j} + 3\\hat{k}\\), find \\(|3\\vec{a} - 2\\vec{b}|\\).",
        steps: [
          "\\(3\\vec{a} = 6\\hat{i} + 3\\hat{j} - 3\\hat{k}\\) and \\(-2\\vec{b} = -2\\hat{i} + 4\\hat{j} - 6\\hat{k}\\).",
          "Add: \\(3\\vec{a} - 2\\vec{b} = 4\\hat{i} + 7\\hat{j} - 9\\hat{k}\\).",
          "Length: \\(\\sqrt{16 + 49 + 81} = \\sqrt{146}\\).",
        ],
        answer: "\\(\\sqrt{146}\\)",
      },
      selfCheckExample: {
        prompt: "If \\(\\vec{a} = \\hat{i} + 2\\hat{j}\\) and \\(\\vec{b} = 2\\hat{i} - \\hat{j} + 2\\hat{k}\\), find \\(\\vec{a} - \\vec{b}\\).",
        steps: ["Subtract column by column."],
        answer: "\\(-\\hat{i} + 3\\hat{j} - 2\\hat{k}\\)",
      },
      practiceSet: [
        { prompt: "If \\(\\vec{a} = \\hat{i} + \\hat{j} + \\hat{k}\\) and \\(\\vec{b} = \\hat{i} - \\hat{j}\\), find \\(|2\\vec{a} + \\vec{b}|\\).", answer: "\\(\\sqrt{14}\\)" },
        { prompt: "Find \\(x\\) and \\(y\\) if \\(x\\hat{i} + 2\\hat{j} = 3\\hat{i} + y\\hat{j}\\).", answer: "\\(x = 3\\), \\(y = 2\\)" },
      ],
      pyqExampleId: "3cd71fc9-e691-4417-a2a6-7fea971bf6bd",
      traps: [
        {
          title: "Adding the lengths",
          body: "\\(|\\vec{a} + \\vec{b}|\\) is usually less than \\(|\\vec{a}| + |\\vec{b}|\\). Add the vectors first, then measure the one vector you get.",
        },
        {
          title: "Losing a sign when scaling",
          body: "In \\(-3\\vec{b}\\) every component changes sign: \\(-3(8\\hat{i} + 3\\hat{j} - 5\\hat{k}) = -24\\hat{i} - 9\\hat{j} + 15\\hat{k}\\). The k part becomes positive.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmva-sides",
      name: "Position vectors and the sides of a figure",
      intuition:
        "A position vector is the arrow from the origin to a point. To walk from A to B, go back from A to the origin and out again to B: that is B minus A.",
      definition:
        "- If A and B have position vectors \\(\\vec{a}\\) and \\(\\vec{b}\\), then \\(\\overrightarrow{AB} = \\vec{b} - \\vec{a}\\) (end minus start).\n" +
        "- The length of the side AB is \\(|\\overrightarrow{AB}|\\).\n" +
        "- **Equilateral**: all three sides equal. **Isosceles**: two equal. **Right angled**: the squares of two sides add up to the square of the third.\n" +
        "- \\(\\overrightarrow{AB} + \\overrightarrow{BC} + \\overrightarrow{CA} = \\vec{0}\\), a quick check on your three sides.",
      formula: {
        label: "Vector from A to B",
        latex: "\\overrightarrow{AB} = \\vec{b} - \\vec{a}",
      },
      authoredExample: {
        prompt: "Show that the points with position vectors \\(2\\hat{i} - \\hat{j} + \\hat{k}\\), \\(\\hat{i} - 3\\hat{j} - 5\\hat{k}\\) and \\(3\\hat{i} - 4\\hat{j} - 4\\hat{k}\\) form a right angled triangle.",
        steps: [
          "\\(\\overrightarrow{AB} = -\\hat{i} - 2\\hat{j} - 6\\hat{k}\\), length squared \\(1 + 4 + 36 = 41\\).",
          "\\(\\overrightarrow{BC} = 2\\hat{i} - \\hat{j} + \\hat{k}\\), length squared \\(4 + 1 + 1 = 6\\).",
          "\\(\\overrightarrow{CA} = -\\hat{i} + 3\\hat{j} + 5\\hat{k}\\), length squared \\(1 + 9 + 25 = 35\\).",
          "\\(6 + 35 = 41\\), so the angle at C is a right angle.",
        ],
        answer: "Right angled at C, since \\(BC^2 + CA^2 = AB^2\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\overrightarrow{PQ}\\) for \\(P(1, 2, 3)\\) and \\(Q(4, 0, 5)\\).",
        steps: ["End minus start: \\((4 - 1, 0 - 2, 5 - 3)\\)."],
        answer: "\\(3\\hat{i} - 2\\hat{j} + 2\\hat{k}\\)",
      },
      practiceSet: [
        { prompt: "Find the distance between \\(A(1, 1, 1)\\) and \\(B(3, 3, 2)\\).", answer: "3" },
        { prompt: "A and B have position vectors \\(\\hat{i} + 2\\hat{j}\\) and \\(3\\hat{i} + 4\\hat{k}\\). Find \\(|\\overrightarrow{AB}|\\).", answer: "\\(2\\sqrt{6}\\)" },
      ],
      pyqExampleId: "7d1854c6-6694-4d81-bc6b-419eae4a533f",
      traps: [
        {
          title: "Start minus end",
          body: "\\(\\vec{a} - \\vec{b}\\) is \\(\\overrightarrow{BA}\\), not \\(\\overrightarrow{AB}\\). For lengths it does not matter, but for directions it flips every sign.",
        },
        {
          title: "Proving with only two sides",
          body: "Equilateral needs all three sides equal. Two equal sides only make the triangle isosceles, and the answer loses its marks.",
        },
      ],
    },
  ],
};
