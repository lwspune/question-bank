import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_AM_CLASSIFICATION_NOTE: SubtopicNote = {
  subtopicName: "Classification",
  title: "Primary, Secondary and Tertiary Amines",
  oneLineDefinition:
    "An amine is primary (-NH₂), secondary (-NH-) or tertiary (N with no H) by how many carbon groups sit on the NITROGEN, whatever kind of carbon they are.",
  whyItMatters:
    "3 questions: one each from 2023, 2024 and 2025. The 2023 MCQ asks the functional group of a secondary amine; 2024 and 2025 both ask what kind of amine (CH₃)₃C-NH₂ is.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcam-degree",
      name: "Counting groups on nitrogen",
      intuition:
        "For alcohols you look at the carbon carrying the OH. For amines you look at the nitrogen itself and count how many carbons it holds. That is why the same word, tertiary, means different things in the two families.",
      definition:
        "- **Primary (1°):** RNH₂, one carbon group on N; functional group **-NH₂** (amino).\n" +
        "- **Secondary (2°):** R₂NH, two carbon groups; functional group **-NH-** (imino).\n" +
        "- **Tertiary (3°):** R₃N, three carbon groups, no H on N.\n" +
        "- **Quaternary ammonium salt:** R₄N⁺X⁻, four groups and a positive charge.\n" +
        "- tert-Butylamine, (CH₃)₃C-NH₂, is a PRIMARY amine: one group on N, even though that group's carbon is tertiary.",
      table: {
        columns: ["Example", "Groups on N", "Class"],
        rows: [
          { cells: ["CH₃NH₂", "1", "Primary"] },
          { cells: ["(CH₃)₃C-NH₂", "1", "Primary"] },
          { cells: ["(CH₃)₂NH", "2", "Secondary"] },
          { cells: ["(CH₃)₃N", "3", "Tertiary"] },
          { cells: ["(CH₃)₄N⁺Cl⁻", "4", "Quaternary salt"] },
        ],
      },
      practiceSet: [
        { prompt: "What kind of amine is C₆H₅NHCH₃?", answer: "Secondary" },
        { prompt: "What kind of amine is CH₃CH(NH₂)CH₃?", answer: "Primary" },
        { prompt: "What is the functional group of a primary amine?", answer: "-NH₂" },
      ],
      pyqExampleId: "59f3a319-b5ec-4b73-8924-dbd86eb7f368",
      traps: [
        {
          title: "Classifying an amine by its carbon",
          body: "(CH₃)₃C-NH₂ sits on a tertiary carbon but has only one group on N, so it is a PRIMARY amine.",
        },
        {
          title: "-NH₂ for a secondary amine",
          body: "-NH₂ is the primary amine group. A secondary amine carries the imino group -NH-.",
        },
      ],
    },
  ],
};
