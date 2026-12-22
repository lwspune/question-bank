import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_TR_AREAS_NOTE: SubtopicNote = {
  subtopicName: "Areas of Similar Triangles",
  title: "Areas of Similar Triangles",
  oneLineDefinition:
    "The ratio of the areas of two similar triangles equals the square of the ratio of their corresponding sides.",
  whyItMatters:
    "2 questions, both one-mark true or false parts, in 2023 and 2025: is the ratio of the areas equal to the ratio of the sides, and are the areas of similar triangles always equal? Both statements are false.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmtr-area-ratio",
      name: "Square the side ratio",
      intuition:
        "Make every side of a triangle twice as long. The base doubles and the height doubles too, so the area becomes 2 times 2, that is 4 times as big. Area always grows by the square of the side ratio.",
      definition:
        "- **Theorem:** the ratio of the areas of two similar triangles is equal to the square of the ratio of their corresponding sides.\n" +
        "- If \\(\\triangle ABC \\sim \\triangle PQR\\), then \\(\\dfrac{ar(ABC)}{ar(PQR)} = \\left(\\dfrac{AB}{PQ}\\right)^2 = \\left(\\dfrac{BC}{QR}\\right)^2 = \\left(\\dfrac{CA}{RP}\\right)^2\\).\n" +
        "- Similar triangles have **equal areas only when they are congruent** (side ratio 1).\n" +
        "- **Syllabus:** the present NCERT book leaves this theorem out, but the MP Board papers of 2023 and 2025 asked it as a true or false part. Learn the statement and spend little time on its proof.",
      formula: {
        label: "Areas of similar triangles",
        latex: "\\frac{ar(ABC)}{ar(PQR)} = \\left(\\frac{AB}{PQ}\\right)^2 = \\left(\\frac{BC}{QR}\\right)^2 = \\left(\\frac{CA}{RP}\\right)^2",
      },
      authoredExample: {
        prompt: "\\(\\triangle ABC \\sim \\triangle DEF\\) and \\(BC : EF = 2 : 5\\). Find the ratio of their areas.",
        steps: [
          "\\(\\dfrac{ar(ABC)}{ar(DEF)} = \\left(\\dfrac{BC}{EF}\\right)^2 = \\left(\\dfrac{2}{5}\\right)^2\\).",
          "\\(\\left(\\dfrac{2}{5}\\right)^2 = \\dfrac{4}{25}\\).",
        ],
        answer: "\\(4 : 25\\)",
      },
      selfCheckExample: {
        prompt: "The areas of two similar triangles are 49 sq cm and 81 sq cm. Find the ratio of their corresponding sides.",
        steps: [
          "The side ratio is the square root of the area ratio.",
          "\\(\\sqrt{\\dfrac{49}{81}} = \\dfrac{7}{9}\\).",
        ],
        answer: "\\(7 : 9\\)",
      },
      practiceSet: [
        { prompt: "The sides of two similar triangles are in the ratio 3 : 1. The smaller triangle has area 10 sq cm. Find the area of the larger one.", answer: "90 sq cm" },
        { prompt: "True or false: two similar triangles with equal areas are congruent.", answer: "True: equal areas make the side ratio 1" },
      ],
      pyqExampleId: "791f412d-ae16-4651-8d7f-847b33b05ad9",
      traps: [
        {
          title: "Forgetting to square",
          body: "Sides in the ratio 2 : 3 give areas in the ratio 4 : 9, not 2 : 3. The 2023 true or false left out the square, so the statement was false.",
        },
        {
          title: "Similar does not mean equal area",
          body: "Two similar triangles can have different sizes, so their areas are usually different. Areas are equal only when the triangles are congruent.",
        },
      ],
    },
  ],
};
