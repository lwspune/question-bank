import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_TR_SIMILAR_FIGURES_NOTE: SubtopicNote = {
  subtopicName: "Similar Figures",
  title: "Similar and Congruent Figures",
  oneLineDefinition:
    "Similar figures have the same shape, not necessarily the same size; congruent figures have the same shape and the same size.",
  whyItMatters:
    "2 questions, both one-mark MCQs asking which statement about similar figures is true: all circles, all squares, all equilateral triangles, all rectangles.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmtr-similar-figures",
      name: "When are two figures similar?",
      intuition:
        "A photograph and its enlargement are similar: every length is scaled by the same factor and every angle stays the same. If you can only stretch one way, as with a long thin rectangle and a square, the shape changes and the figures are not similar.",
      definition:
        "- Two **polygons** with the same number of sides are **similar** if their corresponding **angles are equal** and their corresponding **sides are in the same ratio**.\n" +
        "- Both conditions are needed: a square and a rectangle have equal angles but not proportional sides.\n" +
        "- **Always similar:** all circles, all squares, all equilateral triangles, all line segments.\n" +
        "- **Not always similar:** rectangles, rhombuses, isosceles triangles, quadrilaterals, polygons in general.\n" +
        "- **Congruent** figures are always similar (ratio 1), but similar figures need not be congruent.",
      formula: {
        label: "Similar polygons",
        latex: "\\angle A = \\angle P, \\ldots \\quad \\text{and} \\quad \\frac{AB}{PQ} = \\frac{BC}{QR} = \\cdots",
      },
      authoredExample: {
        prompt: "Are a square of side 3 cm and a rhombus of side 3 cm similar?",
        steps: [
          "Their sides are in the same ratio (1 : 1).",
          "But a rhombus that is not a square has angles other than \\(90^\\circ\\), so the angles need not match.",
        ],
        answer: "Not necessarily: equal sides alone are not enough",
      },
      practiceSet: [
        { prompt: "Are all squares similar?", answer: "Yes" },
        { prompt: "Are two isosceles triangles always similar?", answer: "No, their angles can differ" },
        { prompt: "Are two circles of radii 2 cm and 5 cm congruent?", answer: "No, similar but not congruent" },
      ],
      pyqExampleId: "bd198a2f-0b7f-47f4-bdcf-2a2652792212",
      traps: [
        {
          title: "Similar does not mean congruent",
          body: "Congruent figures are always similar, but similar figures can be of different sizes. The statement 'all similar figures are congruent' is false.",
        },
      ],
    },
  ],
};
