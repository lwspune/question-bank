import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_TR_FIGURES_NOTE: SubtopicNote = {
  subtopicName: "Similar Figures",
  title: "Similar Figures: Which Shapes Are Always Similar",
  oneLineDefinition:
    "Similar figures have the same shape but not always the same size: their matching angles are equal and their matching sides are in one ratio.",
  whyItMatters:
    "5 questions, all one-mark parts. A fill in the blank came every year from 2023 to 2026 (all equilateral triangles in 2023 and 2024, all congruent triangles in 2025, all squares in 2026), and a 2023 true or false asked whether the sides of similar triangles are in proportion.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmtr-same-shape",
      name: "Shapes that are always similar",
      intuition:
        "Think of a photo printed small and printed large. Every angle stays the same and every length grows by the same number. Two figures like that are similar.",
      definition:
        "- Two figures with the **same shape** but not always the same size are **similar**.\n" +
        "- Two polygons with the same number of sides are similar when (i) their corresponding **angles are equal** and (ii) their corresponding **sides are in the same ratio**.\n" +
        "- For a polygon you must check **both**. A square and a long rectangle have equal angles, but their sides are not in one ratio.\n" +
        "- **Always similar:** all circles, all squares, all equilateral triangles (each angle is \\(60^\\circ\\)).\n" +
        "- **Not always similar:** isosceles triangles, right triangles, rectangles, rhombuses.",
      formula: {
        label: "Two similar polygons",
        latex: "\\angle A = \\angle P,\\ \\angle B = \\angle Q, \\ldots \\quad \\text{and} \\quad \\frac{AB}{PQ} = \\frac{BC}{QR} = \\cdots",
      },
      authoredExample: {
        prompt: "Is a regular pentagon of side 2 cm similar to a regular pentagon of side 7 cm?",
        steps: [
          "Every angle of a regular pentagon is \\(108^\\circ\\), so the angles match.",
          "Each side of the first is \\(\\dfrac{2}{7}\\) of a side of the second, so the sides are in one ratio.",
          "Both conditions hold.",
        ],
        answer: "Yes, they are similar (but not congruent)",
      },
      selfCheckExample: {
        prompt: "Fill in the blank: All circles are ________. (similar / congruent)",
        steps: [
          "Every circle has the same round shape.",
          "Their radii can differ, so they need not be the same size.",
        ],
        answer: "similar",
      },
      practiceSet: [
        { prompt: "Are two rhombuses always similar?", answer: "No: their sides match in ratio, but their angles can differ" },
        { prompt: "True or false: all right triangles are similar.", answer: "False: only the \\(90^\\circ\\) angle is sure to match" },
        { prompt: "Fill in the blank: All equilateral triangles are ________.", answer: "similar" },
      ],
      pyqExampleId: "ec92a019-40d9-4eaf-bba5-49089e1ff97d",
      traps: [
        {
          title: "Isosceles is the wrong pick",
          body: "The 2023 blank offered isosceles or equilateral. Two isosceles triangles can have very different top angles, so they are not always similar. Equilateral triangles always are.",
        },
        {
          title: "Equal angles alone are not enough for a polygon",
          body: "A square and a rectangle that is not a square have all angles \\(90^\\circ\\), yet they are not similar. A polygon needs equal angles and sides in one ratio.",
        },
        {
          title: "Sides of similar triangles are in proportion",
          body: "The 2023 true or false said the corresponding sides of two similar triangles are in proportion. That is true: write True, not False.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmtr-congruent-similar",
      name: "Congruent figures are similar",
      intuition:
        "Congruent figures are exact copies: same shape and same size. Same shape is all that similar needs, so a congruent pair is always a similar pair, with scale 1.",
      definition:
        "- **Congruent:** same shape and same size. **Similar:** same shape, size may differ.\n" +
        "- All congruent figures are similar, with sides in the ratio 1 : 1.\n" +
        "- The converse is **not** true: similar figures need not be congruent.",
      formula: {
        label: "Congruent means similar with ratio one",
        latex: "\\triangle ABC \\cong \\triangle PQR \\;\\Rightarrow\\; \\triangle ABC \\sim \\triangle PQR, \\quad \\frac{AB}{PQ} = 1",
      },
      authoredExample: {
        prompt: "Triangles LMN and XYZ are congruent, with \\(LM = 6.5\\) cm. Are they similar? What is the ratio of their corresponding sides?",
        steps: [
          "Congruent triangles have equal corresponding angles.",
          "Their corresponding sides are equal, so \\(XY = 6.5\\) cm and each ratio is 1.",
        ],
        answer: "Yes, similar, with ratio 1 : 1",
      },
      selfCheckExample: {
        prompt: "True or false: all similar figures are congruent.",
        steps: [
          "Two circles of radii 2 cm and 9 cm are similar.",
          "They are not the same size, so they are not congruent.",
        ],
        answer: "False",
      },
      practiceSet: [
        { prompt: "Two circles have radii 3 cm and 8 cm. Are they congruent, similar, or both?", answer: "Similar only" },
        { prompt: "Two squares each have side 4 cm. Are they congruent, similar, or both?", answer: "Both" },
      ],
      pyqExampleId: "554a8083-cfdc-4252-a02c-b2eab179b411",
      traps: [
        {
          title: "Reading the statement backwards",
          body: "All congruent figures are similar, but all similar figures are not congruent. Check which way round the sentence is before you write True or False.",
        },
      ],
    },
  ],
};
