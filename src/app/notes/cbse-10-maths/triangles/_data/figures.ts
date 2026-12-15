import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_TR_FIGURES_NOTE: SubtopicNote = {
  subtopicName: "Similar Figures",
  title: "Similar Figures: Same Shape, Any Size",
  oneLineDefinition:
    "Two figures are similar when they have the same shape: for polygons with the same number of sides, the corresponding angles are equal and the corresponding sides are in the same ratio.",
  whyItMatters:
    "11 questions, four of them from the board papers. The board's items are one-mark MCQs: which pairs of figures are always similar, and which angle or ratio follows when ΔABC ~ ΔPQR is written in a given order.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmtr-similar-figures",
      name: "When are two figures similar?",
      intuition:
        "Similar means one figure is an exact enlargement or reduction of the other. Angles survive an enlargement unchanged; lengths all grow by the same factor.",
      definition:
        "- Two polygons with the same number of sides are **similar** if (i) their corresponding **angles are equal** and (ii) their corresponding **sides are in the same ratio**.\n" +
        "- For polygons other than triangles you need **both** conditions: a square and a rhombus have proportional sides but different angles; a square and a rectangle have equal angles but sides out of proportion.\n" +
        "- **Always similar:** all circles, all squares, all equilateral triangles, all regular polygons with the same number of sides.\n" +
        "- **Not always similar:** isosceles triangles, right triangles, rectangles, rhombuses.\n" +
        "- **Congruent** figures are similar (ratio 1), but similar figures need not be congruent.",
      formula: {
        label: "Similar polygons",
        latex: "\\angle A = \\angle P,\\ \\angle B = \\angle Q, \\ldots \\quad \\text{and} \\quad \\frac{AB}{PQ} = \\frac{BC}{QR} = \\cdots",
      },
      authoredExample: {
        prompt: "Are two rectangles of sides 4 cm × 6 cm and 6 cm × 9 cm similar? Are rectangles 4 cm × 6 cm and 5 cm × 7 cm similar?",
        steps: [
          "All angles are 90°, so only the sides need checking.",
          "\\(\\dfrac{4}{6} = \\dfrac{6}{9} = \\dfrac{2}{3}\\): similar.",
          "\\(\\dfrac{4}{5} \\neq \\dfrac{6}{7}\\): not similar.",
        ],
        answer: "First pair similar; second pair not",
      },
      selfCheckExample: {
        prompt: "Fill in: all regular hexagons are ______ (similar, congruent).",
        steps: [
          "Their angles are all 120°, and their sides are in one ratio, but the sizes can differ.",
        ],
        answer: "similar",
      },
      practiceSet: [
        { prompt: "Are two isosceles triangles always similar?", answer: "No: the apex angles can differ" },
        { prompt: "Give a pair of figures with equal angles that are not similar.", answer: "A square and a non-square rectangle" },
        { prompt: "True or false: two similar figures are always congruent.", answer: "False" },
      ],
      pyqExampleId: "82bed8b3-700c-4987-983f-eae1364a9d8c",
      traps: [
        {
          title: "One right angle is not enough",
          body: "Two right triangles share only the 90° angle; their other angles can differ, so they are not always similar (board 2025 MCQ).",
        },
        {
          title: "Equal sides or equal area do not make figures similar",
          body: "A square and a rhombus of the same side, or the same area, are not similar: the rhombus's angles are not 90° (board 2025 MCQ).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmtr-correspondence",
      name: "Reading ΔABC ~ ΔPQR in order",
      intuition:
        "The order of the letters is the matching. First letter goes with first letter, second with second, third with third, and everything else follows from that.",
      definition:
        "- \\(\\Delta ABC \\sim \\Delta PQR\\) means \\(A \\leftrightarrow P\\), \\(B \\leftrightarrow Q\\), \\(C \\leftrightarrow R\\).\n" +
        "- So \\(\\angle A = \\angle P\\), \\(\\angle B = \\angle Q\\), \\(\\angle C = \\angle R\\).\n" +
        "- And \\(\\dfrac{AB}{PQ} = \\dfrac{BC}{QR} = \\dfrac{CA}{RP}\\): each side is named by two matching letters.\n" +
        "- The ratio of **perimeters** is the same as the ratio of sides.\n" +
        "- When writing a similarity yourself, put the vertices in matching order.",
      formula: {
        label: "Matching order",
        latex: "\\Delta ABC \\sim \\Delta PQR \\Rightarrow \\frac{AB}{PQ} = \\frac{BC}{QR} = \\frac{CA}{RP}",
      },
      authoredExample: {
        prompt: "\\(\\Delta XYZ \\sim \\Delta LMN\\), \\(\\angle X = 50^\\circ\\) and \\(\\angle N = 70^\\circ\\). Find \\(\\angle Y\\), and \\(\\angle M + \\angle Z\\).",
        steps: [
          "\\(\\angle L = \\angle X = 50^\\circ\\) and \\(\\angle Z = \\angle N = 70^\\circ\\).",
          "\\(\\angle Y = 180^\\circ - 50^\\circ - 70^\\circ = 60^\\circ\\), and \\(\\angle M = \\angle Y = 60^\\circ\\).",
          "\\(\\angle M + \\angle Z = 60^\\circ + 70^\\circ = 130^\\circ\\).",
        ],
        answer: "∠Y = 60°; ∠M + ∠Z = 130°",
      },
      selfCheckExample: {
        prompt: "\\(\\Delta DEF \\sim \\Delta RST\\). Which side matches EF?",
        steps: [
          "E ↔ S and F ↔ T.",
        ],
        answer: "ST",
      },
      practiceSet: [
        { prompt: "\\(\\Delta ABC \\sim \\Delta QRP\\), AB = 6 cm, BC = 4 cm, RP = 10 cm. Find QR.", answer: "AB/QR = BC/RP: QR = 15 cm" },
        { prompt: "Similar triangles have perimeters 30 cm and 45 cm. A side of the smaller is 8 cm. Find the matching side.", answer: "12 cm" },
        { prompt: "\\(\\Delta PQR \\sim \\Delta KLM\\). Is \\(\\angle P = \\angle L\\)?", answer: "No: ∠P = ∠K" },
      ],
      pyqExampleId: "be8a2abe-3c3e-498c-921e-75227107cd00",
      traps: [
        {
          title: "Matching by alphabet instead of by position",
          body: "If ΔABC ~ ΔEDF, then ∠A = ∠E and ∠B = ∠D; the statement ∠A = ∠D is the false one (board 2026 MCQ).",
        },
        {
          title: "Adding the wrong pair of angles",
          body: "With ΔABC ~ ΔPQR, ∠A = 30° and ∠Q = 90°: ∠B = 90° and ∠R = ∠C = 60°, so ∠R + ∠B = 150° (board 2025 MCQ).",
        },
      ],
    },
  ],
};
