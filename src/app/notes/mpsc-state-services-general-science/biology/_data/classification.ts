import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_BI_CLASSIFICATION_NOTE: SubtopicNote = {
  subtopicName: "Classification and Microbes",
  title: "Classification and Microbes",
  oneLineDefinition:
    "Linnaeus and binomial names, the order of taxa, the fathers of biology, botany, medicine and genetics, applied biology, viruses, viroids and chemosynthetic bacteria.",
  whyItMatters:
    "Eight questions in the bank, two of them asking who gave the binomial system. Learn the taxa in order.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsbicl-naming",
      name: "Naming and classifying",
      intuition: "Every organism gets a two-part name and a place in a ladder of seven ranks.",
      definition:
        "- **Carolus Linnaeus** gave **binomial nomenclature**.\n" +
        "- Taxa: **Kingdom, Phylum, Class, Order, Family, Genus, Species**.\n" +
        "- Fathers: **Aristotle** biology, **Theophrastus** botany, **Hippocrates** medicine, **Mendel** genetics.\n" +
        "- Applied biology: agriculture, pharmacy, medical science.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Botanist who introduced binomial nomenclature", "Carolus Linnaeus"], pyqExampleId: "f1e4f920-e67d-426b-9d2e-662cf808ec57" },
          { cells: ["Binomial system of classification given by", "Carolus Linnaeus"], pyqExampleId: "5edfd82d-7e0d-43a4-8eb2-ce6f4f64131e" },
          { cells: ["Order of taxa for animals", "Kingdom, phylum, class, order, family, genus, species"], pyqExampleId: "81ccdb73-ea57-49b5-8c8c-f6e0f671a566" },
          { cells: ["Aristotle, Theophrastus, Hippocrates, Mendel", "Biology, botany, medicine, genetics"], pyqExampleId: "0e3f714c-9c10-428a-ac5f-4fd6e520c26d" },
          { cells: ["Branches of applied biology", "Agriculture, pharmacy, medical science"], pyqExampleId: "c9d7e183-f7a8-4400-8f57-0b9cbdd0abf8" },
        ],
      },
      pyqExampleId: "81ccdb73-ea57-49b5-8c8c-f6e0f671a566",
      selfCheckExample: {
        prompt: "Which rank comes between class and family?",
        steps: ["Write the ladder: kingdom, phylum, class, ..., family, genus, species.", "The missing rank fills the gap."],
        answer: "Order.",
      },
      practiceSet: [{ prompt: "Who is the father of botany?", answer: "Theophrastus" }],
      traps: [
        {
          title: "Theophrastus is botany, not naming",
          body: "Theophrastus is the father of botany; Bentham and Hooker classified plants. Binomial names are **Linnaeus**.",
        },
        {
          title: "Microbiology is basic science",
          body: "Agriculture, pharmacy and medicine put biology to use. **Microbiology** studies microbes for their own sake.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsbicl-microbes",
      name: "Viruses, viroids and bacteria",
      intuition: "Viruses are not cells at all; viroids are even simpler, naked RNA.",
      definition:
        "- **Viruses** are **non-cellular**: nucleic acid in a protein coat.\n" +
        "- **Viroids** are smaller than viruses, a **circular RNA** with **no protein coat**, and infect **plants**.\n" +
        "- **Chemosynthetic bacteria** get energy by oxidising **inorganic** compounds.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Viruses are", "Non-cellular"], pyqExampleId: "822f4c0a-19ed-464e-b0fa-adc69a8bf47e" },
          { cells: ["Chemosynthetic bacteria oxidise", "Inorganic compounds"], pyqExampleId: "59d212c5-8018-4e22-93da-4270f043cac4" },
          { cells: ["Three features of viroids", "Smaller than viruses, circular RNA, infect plants"], pyqExampleId: "60ea838a-f3ac-4a01-9649-1ca817079c2d" },
        ],
      },
      pyqExampleId: "60ea838a-f3ac-4a01-9649-1ca817079c2d",
      selfCheckExample: {
        prompt: "Does a virus have a protein coat?",
        steps: ["A virus is nucleic acid packed inside a capsid.", "The capsid is made of protein."],
        answer: "Yes.",
      },
      practiceSet: [{ prompt: "Are viruses unicellular?", answer: "No, they are non-cellular" }],
      traps: [
        {
          title: "Viroids are naked",
          body: "A virus has a protein coat; a **viroid** does not. Statement (c) is the one to leave out.",
        },
        {
          title: "Inorganic fuel",
          body: "Chemosynthetic bacteria oxidise ammonia, nitrite or hydrogen sulphide, all **inorganic**. Organic food is for heterotrophs.",
        },
      ],
    },
  ],
};
