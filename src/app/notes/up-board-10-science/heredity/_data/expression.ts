import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_HE_EXPRESSION_NOTE: SubtopicNote = {
  subtopicName: "Expression of Traits",
  title: "How Traits are Expressed",
  oneLineDefinition:
    "A gene is a section of DNA that carries the information for making one protein, and that protein controls a trait, such as how tall a plant grows.",
  whyItMatters:
    "1 question: a 2025 MCQ naming the section of DNA that codes for a protein. It is the link between Mendel's \"factors\" and chemistry.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "utshe-genes",
      name: "Genes, proteins and traits",
      intuition:
        "DNA is a recipe book; a gene is one recipe; the protein is the dish it makes. Change the recipe and the dish changes, and so does the trait it controls.",
      definition:
        "- **Gene:** a section of DNA that provides the information for one protein.\n" +
        "- **Example:** plant height depends on a growth hormone. An efficient enzyme makes plenty of hormone and the plant is tall; a gene change that makes the enzyme less efficient gives less hormone and a dwarf plant.\n" +
        "- Genes sit on **chromosomes**. Each cell has two copies of every chromosome, one from each parent; each germ cell gets one copy, so the chromosome number stays the same from generation to generation.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["DNA", "The chemical that carries information for making proteins"] },
          { cells: ["Gene", "A section of DNA for one protein"] },
          { cells: ["Chromosome", "A thread of DNA carrying many genes"] },
          { cells: ["Trait", "A characteristic, such as height or seed colour"] },
        ],
      },
      practiceSet: [
        { prompt: "What is a gene?", answer: "A section of DNA that carries the information for one protein" },
        { prompt: "How can a gene control plant height?", answer: "It codes for an enzyme that makes a growth hormone" },
        { prompt: "How many copies of each chromosome does a germ cell have?", answer: "One" },
      ],
      pyqExampleId: "715959f3-6baa-493e-ab77-bc9ff464e820",
      traps: [
        {
          title: "Trait and gene confused",
          body: "The TRAIT is what is seen (tallness); the GENE is the DNA section behind it.",
        },
        {
          title: "Genotype as a section of DNA",
          body: "A genotype is the PAIR of factors an organism carries (Tt), not a piece of DNA.",
        },
      ],
    },
  ],
};
