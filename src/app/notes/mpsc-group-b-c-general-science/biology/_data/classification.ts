import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_BI_CLASSIFICATION_NOTE: SubtopicNote = {
  subtopicName: "Classifying Living Things",
  title: "Classifying Living Things",
  oneLineDefinition:
    "The five kingdoms, who gave the natural system of plant classification, type specimens, the first botanical congress, a few plant families and words, and the smallest flowering plant.",
  whyItMatters:
    "Ten questions in the bank, two of them asking who gave the natural system. That answer is Bentham and Hooker both times.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgbicl-systems",
      name: "Systems and names",
      intuition:
        "Classification grew from naming rules to whole systems; each fact here is one name, date or rule.",
      definition:
        "- The **five kingdoms**: **Monera, Protista, Fungi, Plantae, Animalia**.\n" +
        "- **Bentham and Hooker** gave the **natural system** of plant classification; Linnaeus's was artificial.\n" +
        "- The **first International Botanical Congress** was held in **Paris in 1867**.\n" +
        "- Number, shape, size and aberrations of **chromosomes** all help classify plants.\n" +
        "- **Type specimens**: **holotype** the original; **lectotype** chosen when the holotype is missing; **neotype** when all original material is missing; **isotype** a duplicate of the holotype.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["The five kingdoms", "Monera, Protista, Fungi, Plantae, Animalia"], pyqExampleId: "908ea4b6-3309-4d0c-8512-db855ba10330" },
          { cells: ["Natural system of plant classification", "Bentham and Hooker"], pyqExampleId: "aa184992-95fc-479a-a52e-02aeba304e45" },
          { cells: ["Who discovered the natural classification system", "Bentham and Hooker"], pyqExampleId: "0b970a5d-8348-4f50-9d73-77aa779466ff" },
          { cells: ["First International Botanical Congress", "Paris, 1867"], pyqExampleId: "f2b4c510-fea4-4345-9436-e006c2b62698" },
          { cells: ["Chromosome characters used in classification", "Number, morphology, size, aberrations: all four"], pyqExampleId: "440846e8-4e12-4523-883b-5c863180b94b" },
          { cells: ["Holotype, lectotype, neotype, isotype", "Original, holotype missing, type missing, duplicate"], pyqExampleId: "e787d3c2-8d8e-45a8-bf54-0d2e046d898f" },
        ],
      },
      pyqExampleId: "908ea4b6-3309-4d0c-8512-db855ba10330",
      selfCheckExample: {
        prompt: "In which of the five kingdoms are bacteria?",
        steps: ["Bacteria have no nucleus.", "Organisms without a nucleus form Monera."],
        answer: "Monera.",
      },
      practiceSet: [
        { prompt: "Who gave the natural system of classification?", answer: "Bentham and Hooker" },
        { prompt: "Where was the first International Botanical Congress held?", answer: "Paris, 1867" },
      ],
      traps: [
        {
          title: "Mammalia and Annelida are not kingdoms",
          body: "The wrong lists slip in a class or a phylum. The five are **Monera, Protista, Fungi, Plantae, Animalia**.",
        },
        {
          title: "Paris, not Vienna",
          body: "Vienna 1867 sits beside the right answer with the same year. The first congress was in **Paris**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgbicl-plants",
      name: "Plant families and plant words",
      intuition:
        "A few named plants and terms recur: learn the one fact each question wants.",
      definition:
        "- ***Wolffia*** is the **smallest flowering plant**.\n" +
        "- ***Mirabilis jalapa*** (four o'clock) is in **Nyctaginaceae**.\n" +
        "- **Acarpous**: bearing **no fruit**. Apocarpous: free carpels. Parthenocarpy: fruit without seed.\n" +
        "- **Dodder** (*Cuscuta*) is a **total stem parasite**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Smallest angiosperm", "Wolffia"], pyqExampleId: "bc20a92f-ef59-42f4-8ec9-974ba13554db" },
          { cells: ["Family of Mirabilis jalapa", "Nyctaginaceae"], pyqExampleId: "dc67bd7f-28f0-4d9a-a07d-f373034a04bb" },
          { cells: ["A plant that bears no fruit", "Acarpous"], pyqExampleId: "6024d2f0-d6f8-45aa-b3f0-54d2685dd1d5" },
          { cells: ["Dodder (Cuscuta reflexa) is a", "Total stem parasite"], pyqExampleId: "9f0c474c-d9b9-4b09-bb5a-dd08cb6bb5a3" },
        ],
      },
      pyqExampleId: "9f0c474c-d9b9-4b09-bb5a-dd08cb6bb5a3",
      selfCheckExample: {
        prompt: "A banana fruit forms without seeds. What is this called?",
        steps: ["Fruit without fertilised seeds is not acarpous; there is a fruit.", "It is parthenocarpy."],
        answer: "Parthenocarpy.",
      },
      practiceSet: [{ prompt: "Which is the smallest flowering plant?", answer: "Wolffia" }],
      traps: [
        {
          title: "Apocarpous still bears fruit",
          body: "**Apocarpous** describes free carpels in a flower that does fruit. Only **acarpous** means no fruit.",
        },
        {
          title: "Dodder is a parasite, not a saprophyte",
          body: "A saprophyte feeds on dead matter. Dodder takes all its food from a **living host**, so it is a **total stem parasite**.",
        },
      ],
    },
  ],
};
