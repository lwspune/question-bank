import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_TR_FIGURES_NOTE: SubtopicNote = {
  subtopicName: "Similar Figures",
  title: "Similar Figures: Same Shape, Any Size",
  oneLineDefinition:
    "Two figures are similar when they have the same shape but not necessarily the same size; two polygons with the same number of sides are similar when their angles match and their sides are in one ratio.",
  whyItMatters:
    "1 question, a one-mark MCQ in 2025 that asked which pair of shapes is always similar.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktmtr-always-similar",
      name: "Which pairs are always similar",
      intuition:
        "A photo and its enlargement are similar: everything grows by the same factor and nothing gets bent. For two polygons this needs two things at once, equal angles and sides in one fixed ratio. If either fails, the pair is not always similar.",
      definition:
        "- **Similar figures** have the same shape but not necessarily the same size.\n" +
        "- Two polygons with the same number of sides are similar if (i) their corresponding angles are equal and (ii) their corresponding sides are in the same ratio.\n" +
        "- Both conditions are needed. Passing one test alone is not enough.\n" +
        "- Congruent figures (same shape and same size) are always similar, but similar figures need not be congruent.\n" +
        "- A shape whose angles and side ratios are fixed by its name (every circle, square or equilateral triangle) is always similar to another of its kind.",
      table: {
        columns: ["Pair of figures", "Always similar?", "Reason"],
        rows: [
          { cells: ["Any two circles", "Yes", "Every circle has the same shape; only the radius changes."] },
          { cells: ["Any two squares", "Yes", "All angles are \\(90^\\circ\\) and all four sides are equal in each square."] },
          {
            cells: ["Any two equilateral triangles", "Yes", "All angles are \\(60^\\circ\\) and the sides are in the ratio \\(1 : 1 : 1\\)."],
            noteAmber: "Board 2025 asked this as an MCQ.",
          },
          { cells: ["A square and a rectangle", "No", "Angles match, but the length and breadth of a rectangle need not be in the ratio \\(1 : 1\\)."] },
          { cells: ["A square and a rhombus", "No", "Sides are in one ratio, but the angles of a rhombus need not be \\(90^\\circ\\)."] },
          { cells: ["Any two right triangles", "No", "One angle is \\(90^\\circ\\), but the other two angles can differ."] },
        ],
      },
      practiceSet: [
        { prompt: "A rectangle is 4 cm by 6 cm and another is 6 cm by 9 cm. Are they similar? Give a reason.", answer: "Yes. All angles are \\(90^\\circ\\) and \\(\\dfrac{4}{6} = \\dfrac{6}{9} = \\dfrac{2}{3}\\), so the sides are in one ratio." },
        { prompt: "Fill in the blank: All congruent figures are ________, but similar figures need not be congruent.", answer: "similar" },
      ],
      pyqExampleId: "f91f1b36-acbf-4132-aba4-8ae1ff9bb570",
      traps: [
        {
          title: "One test passed is not enough",
          body: "A square and a rectangle have equal angles, and a square and a rhombus have sides in one ratio. Each pair passes only one test, so neither pair is always similar.",
        },
        {
          title: "Similar is not the same as congruent",
          body: "Two similar triangles can be of very different sizes. Congruent means same shape and same size; similar asks only for the same shape.",
        },
      ],
    },
  ],
};
