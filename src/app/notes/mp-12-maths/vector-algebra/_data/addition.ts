import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_VA_ADDITION_NOTE: SubtopicNote = {
  subtopicName: "Addition of Vectors",
  title: "Addition of Vectors",
  oneLineDefinition:
    "Two vectors are added by placing the start of the second at the end of the first; the sum runs from the first start to the last end.",
  whyItMatters:
    "1 question, a one-mark blank: the vector sum of the three sides of a triangle taken in order. It was printed in 2023 and again in 2025, and the answer is the zero vector.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmva-trianglelaw",
      name: "Triangle law and parallelogram law",
      intuition:
        "Walk from A to B, then from B to C. However you went, you are now at C, so the two walks together equal the single walk from A to C. Walk on from C back to A and you are home: the total is no movement at all.",
      definition:
        "- **Triangle law**: \\(\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}\\). Put the second vector's start on the first vector's end.\n" +
        "- Going all the way round a triangle, \\(\\overrightarrow{AB} + \\overrightarrow{BC} + \\overrightarrow{CA} = \\vec{0}\\), the zero vector.\n" +
        "- **Parallelogram law**: if \\(\\vec{a}\\) and \\(\\vec{b}\\) are two sides of a parallelogram from one corner, \\(\\vec{a} + \\vec{b}\\) is the diagonal from that corner. The two laws say the same thing.\n" +
        "- **Difference**: \\(\\vec{a} - \\vec{b} = \\vec{a} + (-\\vec{b})\\), adding the negative of \\(\\vec{b}\\).\n" +
        "- Addition is commutative, \\(\\vec{a} + \\vec{b} = \\vec{b} + \\vec{a}\\), and associative, and \\(\\vec{a} + \\vec{0} = \\vec{a}\\).",
      formula: {
        label: "Triangle law",
        latex: "\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}, \\quad \\overrightarrow{AB} + \\overrightarrow{BC} + \\overrightarrow{CA} = \\vec{0}",
      },
      authoredExample: {
        prompt: "In quadrilateral PQRS, simplify \\(\\overrightarrow{PQ} + \\overrightarrow{QR} + \\overrightarrow{RS}\\).",
        steps: [
          "Triangle law on the first two: \\(\\overrightarrow{PQ} + \\overrightarrow{QR} = \\overrightarrow{PR}\\).",
          "Again: \\(\\overrightarrow{PR} + \\overrightarrow{RS} = \\overrightarrow{PS}\\).",
        ],
        answer: "\\(\\overrightarrow{PS}\\)",
      },
      selfCheckExample: {
        prompt: "If \\(\\overrightarrow{AB} = 2\\hat{i} + \\hat{j}\\) and \\(\\overrightarrow{BC} = \\hat{i} - 3\\hat{j} + \\hat{k}\\), find \\(\\overrightarrow{AC}\\).",
        steps: ["\\(\\overrightarrow{AC} = \\overrightarrow{AB} + \\overrightarrow{BC}\\); add the components."],
        answer: "\\(3\\hat{i} - 2\\hat{j} + \\hat{k}\\)",
      },
      practiceSet: [
        { prompt: "In parallelogram OACB, \\(\\overrightarrow{OA} = \\vec{a}\\) and \\(\\overrightarrow{OB} = \\vec{b}\\). Write \\(\\overrightarrow{OC}\\).", answer: "\\(\\vec{a} + \\vec{b}\\)" },
        { prompt: "Simplify \\(\\overrightarrow{AB} - \\overrightarrow{CB}\\).", answer: "\\(\\overrightarrow{AC}\\), since \\(-\\overrightarrow{CB} = \\overrightarrow{BC}\\)" },
      ],
      pyqExampleId: "fcae6e28-d17e-462e-b29a-bb88cb55ff03",
      traps: [
        {
          title: "Writing the number 0",
          body: "A sum of vectors is a vector. The blank wants the zero vector \\(\\vec{0}\\) (also called the null vector), not the number 0.",
        },
        {
          title: "Ending at the wrong point",
          body: "\\(\\overrightarrow{AB} + \\overrightarrow{BC}\\) is \\(\\overrightarrow{AC}\\), from the first start to the last end. Writing \\(\\overrightarrow{CA}\\) reverses it.",
        },
        {
          title: "Adding the lengths",
          body: "\\(|\\overrightarrow{AB} + \\overrightarrow{BC}|\\) is the length of AC, which is less than AB + BC unless A, B, C lie on one line in that order.",
        },
      ],
    },
  ],
};
