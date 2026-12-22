import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_MB_GENOMICS_NOTE: SubtopicNote = {
  subtopicName: "Genomics",
  title: "Genomics: Genomes of Model Organisms",
  oneLineDefinition:
    "What a genome is, what genomics studies, its two branches and its uses, and the chromosome numbers, gene numbers and genome sizes of humans and the model organisms sequenced alongside them.",
  whyItMatters:
    "One question, from 21 April 2026 Shift II: a match of four organisms (mouse, human, Arabidopsis, E. coli) to their chromosome numbers. The comparison table is the whole page for the CET, so learn its numbers in rows.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbmb-genome-sizes",
      name: "Genome, genomics and the model organisms",
      intuition:
        "A genome is one full set of an organism's genetic instructions. Scientists sequence small, fast breeding organisms such as yeast, flies, worms, mice and a little weed alongside humans, because many of our genes are shared with them and are easier to study there.",
      definition:
        "- **Genome** (term by **H. Winkler, 1920**): the total genetic constitution of an organism; one complete (haploid) set of its chromosomes.\n" +
        "- **Genomics** (term by **T.H. Roderick, 1986**): the study of genomes by analysis, sequencing and mapping of genes, with the study of their functions.\n" +
        "- **Structural genomics:** mapping, sequencing and analysis of the genome.\n" +
        "- **Functional genomics:** the functions of all gene sequences and their expression.\n\n" +
        "**Uses of genomics:**\n" +
        "- In **agriculture**, to develop **transgenic crops** with more desirable characters.\n" +
        "- **Genetic markers** from genomics are used in **forensic analysis**.\n" +
        "- New genes can be put into **microbes** to make enzymes, therapeutic proteins and even **biofuels**.\n" +
        "- Treating genetic disorders through **gene therapy**.\n\n" +
        "Our complexity may lie less in the number of our genes than in how we use them.",
      table: {
        columns: ["Organism", "Chromosome number", "Estimated genes", "Genome size (bp)"],
        rows: [
          { cells: ["Human (Homo sapiens)", "46", "33,000", "3 billion"] },
          { cells: ["Mouse (Mus musculus)", "40", "25,000", "2.9 billion"] },
          { cells: ["Fruit fly (Drosophila melanogaster)", "8", "13,000", "165 million"] },
          { cells: ["Plant (Arabidopsis thaliana)", "10", "25,000", "157 million"] },
          { cells: ["Roundworm (Caenorhabditis elegans)", "12", "19,000", "97 million"] },
          { cells: ["Yeast (Saccharomyces cerevisiae)", "32", "6,000", "12 million"] },
          { cells: ["Bacterium (Escherichia coli)", "1 (circular)", "4,400", "4.6 million"] },
        ],
      },
      pyqExampleId: "35088748-be82-440f-8605-ce1dee01b616",
      selfCheckExample: {
        prompt: "Of the fruit fly, the roundworm and yeast, which has the most chromosomes and which has the fewest genes?",
        steps: [
          "Chromosome numbers: fruit fly 8, roundworm 12, yeast 32.",
          "Gene numbers: fruit fly 13,000, roundworm 19,000, yeast 6,000.",
        ],
        answer: "Yeast has the most chromosomes (32) and also the fewest genes (6,000).",
      },
      practiceSet: [
        { prompt: "Who coined the term genomics, and in which year?", answer: "T.H. Roderick, 1986" },
        { prompt: "Which branch of genomics studies the functions of genes and their expression?", answer: "Functional genomics" },
        { prompt: "What is the chromosome number of the fruit fly Drosophila melanogaster?", answer: "8" },
        { prompt: "How many base pairs does the E. coli genome have?", answer: "About 4.6 million" },
      ],
      traps: [
        {
          title: "Mouse 40, human 46",
          body: "The two big numbers in the table sit close together. **Mouse 40, human 46.** A hurried student swaps them, and that swapped option is always offered.",
        },
        {
          title: "More genes does not mean more chromosomes",
          body: "Yeast has 32 chromosomes but only about 6,000 genes; the fruit fly has 8 chromosomes and about 13,000. Read the column the question asks for.",
        },
      ],
    },
  ],
};
