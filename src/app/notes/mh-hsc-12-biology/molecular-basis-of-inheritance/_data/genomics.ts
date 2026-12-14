import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_MB_GENOMICS_NOTE: SubtopicNote = {
  subtopicName: "Genomics",
  title: "Genome and Genomics",
  oneLineDefinition:
    "What a genome is, what genomics studies, its structural and functional branches, and its uses in medicine, farming and forensics.",
  whyItMatters:
    "One exercise question: what is a genome. Learn the definition with the two branches of genomics.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbmb-genome",
      name: "Genome and genomics",
      intuition:
        "A genome is the full instruction book of an organism. Genomics reads the book, maps where each instruction sits, and works out what each one does.",
      definition:
        "**Genome** (term by **H. Winkler, 1920**) is the **total genetic constitution** of an organism: a complete copy of its DNA, or one complete (**haploid**) set of chromosomes.\n\n" +
        "**Genomics** (term by **T. H. Roderick, 1986**) is the study of genomes by sequencing and mapping genes and studying their functions.\n" +
        "- **Structural genomics:** mapping and sequencing of genomes.\n" +
        "- **Functional genomics:** the functions and expression of all gene sequences.\n\n" +
        "**Uses:** gene therapy for genetic disorders; transgenic crops; genetic markers in forensics; microbes made to produce enzymes, therapeutic proteins and biofuels. Yeast, *Drosophila* and mouse genomes were sequenced for comparison with humans.",
      table: {
        columns: ["Term", "Coined by"],
        rows: [
          { cells: ["Genome", "H. Winkler, 1920"] },
          { cells: ["Genomics", "T. H. Roderick, 1986"] },
        ],
      },
      pyqExampleId: "fb237ac4-6d19-456a-b2cf-ce30bf3970c2",
      selfCheckExample: {
        prompt: "A lab finds what job each gene of the rice genome does. Which branch of genomics is this?",
        steps: ["Mapping and sequencing is structural genomics.", "Finding gene functions is functional genomics."],
        answer: "Functional genomics.",
      },
      practiceSet: [
        { prompt: "What is a genome?", answer: "The total genetic constitution of an organism; one complete haploid set of its chromosomes" },
        { prompt: "Name the two branches of genomics.", answer: "Structural and functional genomics" },
      ],
      traps: [
        {
          title: "Genome is one set",
          body: "The genome is **one** complete set of chromosomes (haploid), not the diploid pair in a body cell.",
        },
      ],
    },
  ],
};
