import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_TR_AREAS_NOTE: SubtopicNote = {
  subtopicName: "Areas of Similar Triangles",
  title: "Areas of Similar Triangles: The Square of the Side Ratio",
  oneLineDefinition:
    "For two similar triangles, one area divided by the other gives the square of the ratio of any pair of matching sides.",
  whyItMatters:
    "1 question: a 2-mark proof in the 2023 paper, that two similar triangles with equal areas are congruent. The current NCERT textbook no longer has this theorem, and no paper since 2023 has asked it, so learn the statement and this one proof and spend little time beyond them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmtr-area-ratio",
      name: "Squaring the side ratio",
      intuition:
        "Double every side of a triangle and both its base and its height double, so its area becomes 2 × 2 = 4 times as much. Area grows by the square of the factor that stretches the sides.",
      definition:
        "- **Theorem:** if \\(\\triangle ABC \\sim \\triangle PQR\\), then \\(\\dfrac{ar(ABC)}{ar(PQR)} = \\left(\\dfrac{AB}{PQ}\\right)^2 = \\left(\\dfrac{BC}{QR}\\right)^2 = \\left(\\dfrac{CA}{RP}\\right)^2\\).\n" +
        "- Given the sides, **square** their ratio to get the areas. Given the areas, the side ratio is the **square root** of their ratio.\n" +
        "- If the area ratio is 1, every side ratio is 1, so the sides are equal and the triangles are **congruent** (SSS).\n" +
        "- **Syllabus:** the present NCERT book does not include this theorem; the Rajasthan Board paper of 2023 asked it.",
      formula: {
        label: "Areas of similar triangles",
        latex: "\\frac{ar(ABC)}{ar(PQR)} = \\left(\\frac{AB}{PQ}\\right)^2 = \\left(\\frac{BC}{QR}\\right)^2 = \\left(\\frac{CA}{RP}\\right)^2",
      },
      authoredExample: {
        prompt: "\\(\\triangle LMN \\sim \\triangle XYZ\\) and \\(MN : YZ = 3 : 4\\). If the area of \\(\\triangle XYZ\\) is 64 sq cm, find the area of \\(\\triangle LMN\\).",
        steps: [
          "\\(\\dfrac{ar(LMN)}{ar(XYZ)} = \\left(\\dfrac{3}{4}\\right)^2 = \\dfrac{9}{16}\\).",
          "\\(ar(LMN) = \\dfrac{9}{16} \\times 64 = 36\\) sq cm.",
        ],
        answer: "36 sq cm",
      },
      selfCheckExample: {
        prompt: "The areas of two similar triangles are 25 sq cm and 144 sq cm. A side of the smaller one is 10 cm. Find the corresponding side of the larger one.",
        steps: [
          "Side ratio \\(= \\sqrt{\\dfrac{25}{144}} = \\dfrac{5}{12}\\).",
          "\\(\\dfrac{10}{s} = \\dfrac{5}{12}\\), so \\(s = 24\\) cm.",
        ],
        answer: "24 cm",
      },
      practiceSet: [
        { prompt: "Two similar triangles have corresponding sides in the ratio \\(2 : 7\\). Find the ratio of their areas.", answer: "\\(4 : 49\\)" },
        { prompt: "True or false: if two triangles are similar, their areas are in the same ratio as their sides.", answer: "False. The areas are in the ratio of the squares of the sides." },
      ],
      pyqExampleId: "327adde4-b8b9-48f6-b124-c31c706b709c",
      traps: [
        {
          title: "The side ratio used as the area ratio",
          body: "A side ratio of \\(3 : 4\\) means an area ratio of \\(9 : 16\\). Always square the side ratio first.",
        },
        {
          title: "Squaring when going from areas to sides",
          body: "Going the other way, from areas to sides, take the square root. Areas \\(25 : 144\\) give sides \\(5 : 12\\).",
        },
        {
          title: "The congruence proof stopped at equal ratios",
          body: "In the proof that equal areas mean congruent, finish the chain: each ratio is 1, so each pair of sides is equal, so the triangles are congruent by SSS. Name the test.",
        },
      ],
    },
  ],
};
