import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_TR_AREAS_NOTE: SubtopicNote = {
  subtopicName: "Areas of Similar Triangles",
  title: "Areas of Similar Triangles: Square the Side Ratio",
  oneLineDefinition:
    "The ratio of the areas of two similar triangles equals the square of the ratio of their corresponding sides.",
  whyItMatters:
    "2 questions, both of one mark. In 2023 you found a side from the areas of two similar triangles; in 2024 you found the ratio of the areas from a ratio of sides. The present NCERT book leaves this theorem out, but Karnataka's papers still ask it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmtr-area-ratio",
      name: "From sides to areas and back",
      intuition:
        "Area is length times length. If every side of a triangle grows 3 times, the base grows 3 times and the height grows 3 times, so the area grows \\(3 \\times 3 = 9\\) times.",
      definition:
        "- **Theorem:** the ratio of the areas of two similar triangles is equal to the square of the ratio of their corresponding sides.\n" +
        "- For \\(\\triangle ABC \\sim \\triangle PQR\\): \\(\\dfrac{\\text{ar}(ABC)}{\\text{ar}(PQR)} = \\left(\\dfrac{AB}{PQ}\\right)^2 = \\left(\\dfrac{BC}{QR}\\right)^2 = \\left(\\dfrac{CA}{RP}\\right)^2\\).\n" +
        "- **Sides to areas:** square the side ratio.\n" +
        "- **Areas to sides:** take the square root of the area ratio.\n" +
        "- If two similar triangles have equal areas, their sides are equal too, so they are congruent.\n" +
        "- This theorem was in the older NCERT book. Karnataka asked it in 2023 and 2024, so keep it, but give it less time than the theorems still in the book.",
      formula: {
        label: "Areas of similar triangles",
        latex: "\\dfrac{\\text{ar}(\\triangle ABC)}{\\text{ar}(\\triangle PQR)} = \\left(\\dfrac{AB}{PQ}\\right)^2",
      },
      authoredExample: {
        prompt: "\\(\\triangle ABC \\sim \\triangle DEF\\) with \\(BC = 5\\) cm and \\(EF = 7\\) cm. Find the ratio of their areas.",
        steps: [
          "\\(\\dfrac{\\text{ar}(ABC)}{\\text{ar}(DEF)} = \\left(\\dfrac{BC}{EF}\\right)^2\\).",
          "\\(= \\left(\\dfrac{5}{7}\\right)^2 = \\dfrac{25}{49}\\).",
        ],
        answer: "\\(25 : 49\\)",
      },
      selfCheckExample: {
        prompt: "The corresponding sides of two similar triangles are in the ratio \\(3 : 5\\). The area of the smaller triangle is 27 cm². Find the area of the larger one.",
        steps: [
          "\\(\\dfrac{27}{\\text{ar(larger)}} = \\left(\\dfrac{3}{5}\\right)^2 = \\dfrac{9}{25}\\).",
          "\\(\\text{ar(larger)} = \\dfrac{27 \\times 25}{9} = 75\\).",
        ],
        answer: "75 cm²",
      },
      practiceSet: [
        { prompt: "Every side of a triangle is doubled to make a similar triangle. How many times the old area is the new area?", answer: "4 times" },
        { prompt: "Two similar triangles have equal areas. What else is true of them?", answer: "Their corresponding sides are equal, so they are congruent." },
      ],
      pyqExampleId: "95a00e48-2063-46df-a898-0b29332dd3cc",
      traps: [
        {
          title: "Using the side ratio as the area ratio",
          body: "Sides in the ratio \\(5 : 7\\) give areas in the ratio \\(25 : 49\\), not \\(5 : 7\\). Square before you write the answer.",
        },
        {
          title: "No square root on the way back",
          body: "When the areas are given and a side is asked, take the square root of the area ratio first. Then use that side ratio to find the length.",
        },
      ],
    },
  ],
};
