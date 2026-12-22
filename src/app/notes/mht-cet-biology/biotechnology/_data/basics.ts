import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_BI_BASICS_NOTE: SubtopicNote = {
  subtopicName: "Biotechnology",
  title: "Biotechnology: Traditional and Modern",
  oneLineDefinition:
    "What biotechnology means, how the old fermentation craft differs from modern biotechnology built on rDNA technology, and what genetic engineering can do to a gene.",
  whyItMatters:
    "2 questions, one from a 2025 shift and one from 2026, both EASY. One asks the name for making curd, cheese and wine by fermentation, the other which technology removes a defective gene and inserts a healthy one.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbbiba-kinds",
      name: "Traditional and modern biotechnology",
      intuition:
        "Indian kitchens made curd and ghee long before anyone knew a microbe did the work: that is the old, traditional biotechnology. The new kind began in the 1970s, when scientists learned to change the genes themselves. The test of which kind you are looking at is simple: are the genes changed or not?",
      definition:
        "- The word **biotechnology** was first used by **Karl Ereky in 1919**. It is the development and use of biological forms, products or processes for the greatest benefit to man and other forms of life.\n" +
        "- **Traditional (old) biotechnology** was based on **fermentation** by microorganisms: **curd, ghee, soma, vinegar, yoghurt, cheese and wine**. It was more an art than a science.\n" +
        "- **Modern (new) biotechnology** grew from **recombinant DNA technology**, developed in the 1970s and established by **Stanley Cohen and Herbert Boyer in 1973**. It can **change the genetic material** to get new products, through rDNA technology, PCR, microarrays, cell culture and fusion.\n" +
        "- **Genetic engineering** is the manipulation of genetic material towards a desired end, in a directed and predetermined way, **in vitro**. It covers repairing defective genes, **replacing defective genes with healthy ones**, making a new gene, moving genes into a new organism and gene cloning.\n" +
        "- So genetic engineering is also called **recombinant DNA technology** or **gene cloning**.",
      table: {
        columns: ["Point", "Traditional biotechnology", "Modern biotechnology"],
        rows: [
          { cells: ["Based on", "Fermentation by microorganisms", "rDNA technology (genetic engineering)"] },
          { cells: ["Examples", "Curd, ghee, vinegar, cheese, wine", "Insulin from bacteria, Bt crops, gene therapy"] },
          {
            cells: ["Genes changed?", "No, microbes used as they are", "Yes, genes cut, joined, moved or replaced"],
            pyqExampleId: "eed5f84b-563b-4735-b9cb-595132aa2a6c",
          },
          { cells: ["Began", "As old as human civilisation", "1970s; rDNA technology established in 1973"] },
        ],
      },
      pyqExampleId: "b71f95fb-5f48-4c7e-bb7d-c85a39bc54db",
      selfCheckExample: {
        prompt: "Name the two core techniques that modern biotechnology is based on, and say what each one does.",
        steps: [
          "One technique works on the genes themselves.",
          "The other keeps the conditions clean for making products in bulk.",
        ],
        answer: "Genetic engineering alters the genetic material (DNA and RNA); chemical engineering keeps a sterile environment for manufacturing the products.",
      },
      practiceSet: [
        { prompt: "Who first used the word biotechnology, and in which year?", answer: "Karl Ereky, in 1919" },
        { prompt: "Who established recombinant DNA technology in 1973?", answer: "Stanley Cohen and Herbert Boyer" },
        { prompt: "Give two other names for genetic engineering.", answer: "Recombinant DNA technology and gene cloning" },
        { prompt: "Is making vinegar by fermentation traditional or modern biotechnology?", answer: "Traditional biotechnology" },
      ],
      traps: [
        {
          title: "Fermentation is traditional biotechnology",
          body: "Curd, ghee, cheese and wine are **traditional biotechnology**. \"Microbiology\" and \"dairy farming\" are real words but not the name the book gives this craft, and \"modern biotechnology\" needs changed genes.",
        },
        {
          title: "Swapping a gene is rDNA technology",
          body: "Removing a defective gene and inserting a healthy one is **rDNA technology** (genetic engineering). Cytogenetics studies chromosomes; it does not replace genes.",
        },
      ],
    },
  ],
};
