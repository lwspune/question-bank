import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_PB_INTERHALOGEN_NOTE: SubtopicNote = {
  subtopicName: "Interhalogen Compounds",
  title: "Interhalogen Compounds: XX′, XX′₃, XX′₅, XX′₇",
  oneLineDefinition:
    "Interhalogen compounds form when two different halogens combine; their formulas are XX′, XX′₃, XX′₅ and XX′₇, where X is the larger, less electronegative halogen (ClF, BrF₃, IF₅, IF₇).",
  whyItMatters:
    "1 question, a 2026 short answer: what interhalogen compounds are, with examples. Give the definition, the four general formulas and one example of each.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcpb-interhalogen",
      name: "Types and shapes",
      intuition:
        "The bigger halogen sits in the middle and the small, electronegative fluorine atoms gather round it. The bigger the central atom, the more fluorines fit: iodine can hold seven.",
      definition:
        "- **Interhalogen compounds:** compounds of two different halogens.\n" +
        "- General formulas **XX′, XX′₃, XX′₅, XX′₇**; X is the larger, less electronegative halogen.\n" +
        "- Examples: ClF, BrCl, ICl; ClF₃, BrF₃, ICl₃; IF₅, BrF₅; IF₇.\n" +
        "- Shapes: XX′₃ T-shaped (two lone pairs), XX′₅ square pyramidal, IF₇ pentagonal bipyramidal.\n" +
        "- More reactive than the halogens themselves (except F₂), because the X-X′ bond is weaker.",
      table: {
        columns: ["Type", "Examples", "Shape"],
        rows: [
          { cells: ["XX′", "ClF, BrCl, ICl", "Linear"] },
          { cells: ["XX′₃", "ClF₃, BrF₃, ICl₃", "T-shaped"] },
          { cells: ["XX′₅", "IF₅, BrF₅", "Square pyramidal"] },
          { cells: ["XX′₇", "IF₇", "Pentagonal bipyramidal"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the shape of ClF₃?", answer: "T-shaped" },
        { prompt: "Which halogen forms an XX′₇ compound with fluorine?", answer: "Iodine (IF₇)" },
        { prompt: "Why are interhalogens more reactive than Cl₂ or Br₂?", answer: "The bond between two different halogens is weaker" },
      ],
      pyqExampleId: "fe0dadf1-f9bf-4076-8259-803fde4b9887",
      traps: [
        {
          title: "Putting the small halogen in the middle",
          body: "X, the central atom, is the LARGER halogen: IF₇, not FI₇. Fluorine is always the outer atom.",
        },
      ],
    },
  ],
};
