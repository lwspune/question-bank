import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_TR_FIGURES_NOTE: SubtopicNote = {
  subtopicName: "Similar Figures",
  title: "Similar Figures: Same Shape, Any Size",
  oneLineDefinition:
    "Figures are similar when one is an exact enlargement or reduction of the other; for polygons with equal numbers of sides, that means matching angles equal and matching sides in one fixed ratio.",
  whyItMatters:
    "1 question: the 2023 paper asked, for one mark, to define similar figures. The answer is the book's own sentence, so learn it word for word.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtmtr-similar-def",
      name: "What makes two figures similar",
      intuition:
        "A photo and its enlargement show the same thing, only bigger. Every length is stretched by the same amount and no angle changes. That is what similar means: same shape, size free.",
      definition:
        "- **Similar figures:** two figures having the **same shape** but **not necessarily the same size**.\n" +
        "- **Congruent** figures have the same shape **and** the same size. So every pair of congruent figures is similar, but similar figures need not be congruent.\n" +
        "- For two **polygons** with as many sides each, similarity needs **both** of these: every angle equals its matching angle, and every side divided by its matching side gives the **same number**.\n" +
        "- The common ratio of the sides is called the **scale factor**, which is how maps and building plans are drawn.",
      table: {
        columns: ["Pair of figures", "Always similar?", "Reason"],
        rows: [
          { cells: ["Any two circles", "Yes", "Only the radius changes, never the shape"] },
          { cells: ["Any two squares", "Yes", "All angles are 90° and all sides are equal"] },
          { cells: ["Any two equilateral triangles", "Yes", "All angles are 60° and all sides are equal"] },
          { cells: ["A square and a rectangle", "No", "Angles are equal but the sides are not in one ratio"] },
          { cells: ["A square and a rhombus", "No", "All sides match in one ratio, yet the angles can differ"] },
        ],
      },
      selfCheckExample: {
        prompt: "Two rhombuses have sides 5 cm and 8 cm. Must they be similar?",
        steps: [
          "Their sides are in one ratio, \\(5 : 8\\), because all four sides of a rhombus are equal.",
          "But the angles of one rhombus need not equal the angles of the other, and both conditions are needed.",
        ],
        answer: "No, not unless their angles are also equal",
      },
      practiceSet: [
        { prompt: "True or false: two congruent triangles are always similar.", answer: "True. They have the same shape, with every side ratio equal to 1." },
        { prompt: "Are any two rectangles similar? Give a reason.", answer: "Not always: their angles are all 90°, but a 2 cm by 3 cm rectangle and a 2 cm by 5 cm rectangle do not have their sides in one ratio." },
      ],
      pyqExampleId: "9c580bbf-127b-4565-b297-0f4e033b927e",
      traps: [
        {
          title: "\"Same size\" put into the definition",
          body: "Similarity asks only for the shape to match; the sizes may differ. A figure that matches in both shape and size is called congruent.",
        },
        {
          title: "Only one condition checked for polygons",
          body: "Equal angles alone, or sides in one ratio alone, is not enough for polygons in general. A 4 cm square and a 4 cm by 6 cm rectangle both have four right angles, yet they are not similar.",
        },
      ],
    },
  ],
};
