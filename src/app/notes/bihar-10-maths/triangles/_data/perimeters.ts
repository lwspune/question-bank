import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_TR_PERIMETERS_NOTE: SubtopicNote = {
  subtopicName: "Applications of Similarity",
  title: "Perimeters of Similar Triangles",
  oneLineDefinition:
    "The perimeters of two similar triangles are in the same ratio as their corresponding sides, not in the square of that ratio.",
  whyItMatters:
    "2 questions, both MCQs: a 2024 item asked for the ratio of the perimeters from the ratio of the sides, and a 2026 item found a side from the two perimeters.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmtr-perimeter-ratio",
      name: "Side ratio equals perimeter ratio",
      intuition:
        "Scale every side of a triangle by the same number k. The perimeter is the sum of the sides, so it also grows by k. Nothing gets squared, because a perimeter is a length, not an area.",
      definition:
        "- If \\(\\triangle ABC \\sim \\triangle PQR\\) with \\(\\dfrac{AB}{PQ} = \\dfrac{BC}{QR} = \\dfrac{CA}{RP} = k\\), then \\(AB + BC + CA = k(PQ + QR + RP)\\).\n" +
        "- So the ratio of the perimeters is k, the ratio of any pair of corresponding sides.\n" +
        "- Corresponding altitudes and medians are in the same ratio k as well. Only areas go by \\(k^2\\).\n" +
        "- **Syllabus:** the present NCERT book has no section on perimeters of similar triangles; Bihar asked it in 2024 and 2026. It follows from the side ratio in one line.",
      formula: {
        label: "Perimeters of similar triangles",
        latex: "\\frac{\\text{perimeter of } ABC}{\\text{perimeter of } PQR} = \\frac{AB}{PQ} = \\frac{BC}{QR} = \\frac{CA}{RP}",
      },
      authoredExample: {
        prompt: "\\(\\triangle DEF \\sim \\triangle LMN\\). The perimeter of \\(\\triangle DEF\\) is 45 cm and that of \\(\\triangle LMN\\) is 30 cm. If \\(LM = 8\\) cm, find DE.",
        steps: [
          "\\(\\dfrac{DE}{LM} = \\dfrac{\\text{perimeter of } DEF}{\\text{perimeter of } LMN} = \\dfrac{45}{30} = \\dfrac{3}{2}\\).",
          "\\(DE = \\dfrac{3}{2} \\times 8 = 12\\) cm.",
        ],
        answer: "\\(DE = 12\\) cm",
      },
      selfCheckExample: {
        prompt: "The corresponding sides of two similar triangles are in the ratio 5 : 2. The smaller triangle has perimeter 22 cm. Find the perimeter of the larger one.",
        steps: [
          "The perimeters are in the ratio 5 : 2 as well.",
          "\\(\\dfrac{P}{22} = \\dfrac{5}{2}\\), so \\(P = \\dfrac{5 \\times 22}{2}\\).",
        ],
        answer: "55 cm",
      },
      practiceSet: [
        { prompt: "Each side of one equilateral triangle is 3 times a side of another. How many times the smaller perimeter is the larger perimeter?", answer: "3 times (not 9 times)" },
        { prompt: "Two similar triangles have corresponding altitudes 4 cm and 10 cm. Find the ratio of their perimeters.", answer: "\\(2 : 5\\)" },
      ],
      pyqExampleId: "53ff4def-30ce-46ef-b2e5-23b0c06f2199",
      traps: [
        {
          title: "Squaring the perimeter ratio",
          body: "Perimeters, like sides, follow the plain ratio. In 2024 the option 25 : 36 was the squared ratio, which is the area answer, and it was wrong for perimeters.",
        },
        {
          title: "Turning one ratio upside down",
          body: "Keep the same triangle on top on both sides: perimeter of ABC over perimeter of PQR equals AB over PQ. Swapping one of them gives a wrong value that is often among the options.",
        },
      ],
    },
  ],
};
