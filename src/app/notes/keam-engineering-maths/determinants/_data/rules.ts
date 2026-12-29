import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_DT_RULES_NOTE: SubtopicNote = {
  subtopicName: "Determinants of Products, Inverses and Adjoints",
  title: "Determinants of Products, Inverses and Adjoints",
  oneLineDefinition:
    "Values that follow from |A| and the order, without knowing the entries.",
  whyItMatters:
    "13 questions, 4 from 2025. Write |A| and the order first. Then apply one rule at a time.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemdt-product",
      name: "Multiples, powers, products and inverses",
      intuition:
        "The determinant of a product is the product of the determinants. From this one fact come the rules for powers and inverses.",
      definition:
        "- \\(|AB|=|A||B|\\) and \\(|A^m|=|A|^m\\).\n" +
        "- \\(|A^{-1}|=\\dfrac{1}{|A|}\\) and \\(|A^T|=|A|\\).\n" +
        "- \\(|kA|=k^m|A|\\) for order \\(m\\): one \\(k\\) from each row.\n" +
        "- \\(|QPQ^{-1}|=|P|\\).",
      formula: {
        label: "Scalar multiple",
        latex: "|kA|=k^m|A|\\quad(\\text{order }m)",
      },
      authoredExample: {
        prompt: "\\(A\\) has order 3 and \\(|A|=4\\). Find \\(|2A^{-1}|\\).",
        steps: [
          "\\(2^3\\cdot\\dfrac14\\).",
        ],
        answer: "2",
      },
      selfCheckExample: {
        prompt: "\\(A\\) has order 2 and \\(|A|=3\\). Find \\(|5A^2|\\).",
        steps: [
          "\\(5^2\\cdot3^2\\).",
        ],
        answer: "225",
      },
      practiceSet: [
        { prompt: "\\(|A|=-3\\). \\(|A^4|\\)?", answer: "81" },
        { prompt: "\\(|A|=6\\), \\(|B|=\\dfrac12\\). \\(|AB|\\)?", answer: "3" },
        { prompt: "Order 3, \\(|A|=1\\). \\(|-A|\\)?", answer: "\\(-1\\)" },
        { prompt: "\\(|A^2|=49\\). \\(|A|\\)?", answer: "\\(\\pm7\\)" },
      ],
      pyqExampleId: "94e17398-0ba5-4a65-9479-ae005102786d",
      traps: [
        {
          title: "The power is the order",
          body: "\\(\\left|\\dfrac19A\\right|\\) for order 3 is \\(\\dfrac{1}{729}|A|\\). With \\(|A|=9\\) this is \\(\\dfrac{1}{81}\\), not 1.",
        },
        {
          title: "Odd powers keep the sign",
          body: "\\((-2)^5=-32\\). An even power would lose the minus. Find \\(|A|\\) with its sign first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemdt-adjoint",
      name: "Determinant of the adjoint",
      intuition:
        "\\(A\\,\\mathrm{adj}A=|A|I\\). Taking determinants of both sides gives \\(|\\mathrm{adj}A|\\) as a power of \\(|A|\\).",
      definition:
        "- Order \\(m\\): \\(|\\mathrm{adj}A|=|A|^{m-1}\\). For order 3 it is \\(|A|^2\\).\n" +
        "- \\(|\\mathrm{adj}(\\mathrm{adj}A)|=|A|^{(m-1)^2}\\). For order 3 it is \\(|A|^4\\).\n" +
        "- For \\(\\mathrm{adj}(kA)\\), treat \\(kA\\) as the new matrix.\n" +
        "- \\(A(\\mathrm{adj}A)=(\\mathrm{adj}A)A=|A|I\\).",
      formula: {
        label: "Adjoint",
        latex: "|\\mathrm{adj}A|=|A|^{m-1}",
      },
      authoredExample: {
        prompt: "\\(A\\) has order 3 and \\(|A|=3\\). Find \\(|\\mathrm{adj}(2A)|\\).",
        steps: [
          "\\(|2A|=8\\cdot3=24\\).",
          "\\(24^2\\).",
        ],
        answer: "576",
      },
      selfCheckExample: {
        prompt: "\\(A\\) has order 4 and \\(|A|=2\\). Find \\(|\\mathrm{adj}A|\\).",
        steps: [
          "\\(2^{3}\\).",
        ],
        answer: "8",
      },
      practiceSet: [
        { prompt: "Order 3, \\(|\\mathrm{adj}A|=36\\). \\(|A|\\)?", answer: "\\(\\pm6\\)" },
        { prompt: "Order 3, \\(|A|=2\\). \\(|\\mathrm{adj}(\\mathrm{adj}A)|\\)?", answer: "16" },
        { prompt: "Order 2, \\(|A|=7\\). \\(|\\mathrm{adj}A|\\)?", answer: "7" },
        { prompt: "\\(|A|=5\\). \\(A(\\mathrm{adj}A)\\)?", answer: "\\(5I\\)" },
      ],
      pyqExampleId: "406acf84-7ad2-4af8-be54-e5da80e951ca",
      traps: [
        {
          title: "Order matters twice",
          body: "For \\(B=3A\\) of order 3, \\(|B|=27|A|\\) and \\(|\\mathrm{adj}B|=|B|^2\\). Using \\(3|A|\\) for \\(|B|\\) gives a wrong answer that looks simple.",
        },
        {
          title: "Given matrix is the adjoint",
          body: "If \\(B=\\mathrm{adj}A\\), then \\(|B|=|A|^2\\). With \\(|A|=4\\) the determinant of \\(B\\) is 16, not 4.",
        },
      ],
    },
  ],
};
