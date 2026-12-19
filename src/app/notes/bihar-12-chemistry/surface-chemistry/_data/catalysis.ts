import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_SC_CATALYSIS_NOTE: SubtopicNote = {
  subtopicName: "Catalysis",
  title: "Catalysis: Industrial Catalysts and Zeolites",
  oneLineDefinition:
    "A catalyst speeds up a reaction without being used up; in Haber's process iron is the catalyst and molybdenum the promoter; zeolites such as ZSM-5 are shape-selective catalysts that let only molecules of the right size into their pores.",
  whyItMatters:
    "3 questions, all MCQs: the Haber catalyst in both 2024 and 2025 (the same question twice), and a shape-selective catalyst in 2026.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcsc-catalysts",
      name: "Catalysts of the main industrial processes",
      intuition:
        "A promoter is a helper that makes a catalyst work better; a poison does the opposite. A zeolite catalyst works like a sieve with a reaction inside it: only molecules that fit the pores get through.",
      definition:
        "- **Homogeneous** catalyst: same phase as the reactants (NO in the lead chamber process). **Heterogeneous:** different phase (solid Fe with gases).\n" +
        "- **Promoter:** raises a catalyst's activity (Mo for Fe in Haber's process). **Poison:** lowers it.\n" +
        "- **Haber's process:** \\(\\text{N}_2 + 3\\text{H}_2 \\rightleftharpoons 2\\text{NH}_3\\), finely divided **Fe**, promoter **Mo**.\n" +
        "- **Contact process:** SO₂ to SO₃ over V₂O₅ (or Pt). **Ostwald process:** NH₃ to NO over Pt.\n" +
        "- **Shape-selective catalysis:** zeolites (aluminosilicates with honeycomb pores); **ZSM-5** turns alcohols into petrol.",
      table: {
        columns: ["Process", "Product", "Catalyst"],
        rows: [
          { cells: ["Haber", "NH₃", "Fe, with Mo as promoter"] },
          { cells: ["Contact", "H₂SO₄ (via SO₃)", "V₂O₅"] },
          { cells: ["Ostwald", "HNO₃ (via NO)", "Pt gauze"] },
          { cells: ["Zeolite (ZSM-5)", "Petrol from alcohols", "ZSM-5"] },
        ],
      },
      practiceSet: [
        { prompt: "Which catalyst is used in the contact process?", answer: "V₂O₅" },
        { prompt: "What is a promoter?", answer: "A substance that raises the activity of a catalyst" },
        { prompt: "What kind of substance is a zeolite?", answer: "An aluminosilicate with a porous honeycomb structure" },
      ],
      pyqExampleId: "d7ef01ea-7128-4c35-8aea-72f42da6d555",
      traps: [
        {
          title: "Molybdenum as the catalyst",
          body: "In Haber's process IRON is the catalyst; molybdenum is only the promoter. The option 'Fe + Mo' names both.",
        },
        {
          title: "V₂O₅ as shape selective",
          body: "V₂O₅ is the contact process catalyst. The shape-selective catalyst is a zeolite such as ZSM-5.",
        },
      ],
    },
  ],
};
