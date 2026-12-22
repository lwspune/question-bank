import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_MB_GENOME_NOTE: SubtopicNote = {
  subtopicName: "Human Genome Project",
  title: "Human Genome Project",
  oneLineDefinition:
    "The Human Genome Project (1990 to 2003) sequenced the roughly 3 billion base pairs of human DNA, using ESTs and sequence annotation, BAC and YAC vectors and Sanger's method, and found that under 2 per cent of the genome codes for protein.",
  whyItMatters:
    "2 Karnataka II PUC questions, 5 marks each: 'list any five salient features of the Human Genome Project' in 2024 and 'write any five salient features of human genome' in 2025. The same list of numbers wins both, so learn it exactly.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabmb-hgp",
      name: "The project and the salient features of the human genome",
      intuition:
        "Sequencing every letter of human DNA was so big that it needed its own branch of biology, bioinformatics, just to store and sort the data. What came out was a surprise: far fewer genes than expected, and most of the DNA not coding for protein at all.",
      definition:
        "- **Launched in 1990**, a 13-year mega project coordinated by the U.S. Department of Energy and the National Institute of Health, with the Wellcome Trust (U.K.) as a major partner; **completed in 2003**. It grew together with **bioinformatics**.\n" +
        "- **Goals**: identify all the approximately 20,000 to 25,000 genes; sequence the 3 billion base pairs; store the data in databases; improve tools for analysis; transfer technology to industry; address the **ethical, legal and social issues (ELSI)**.\n" +
        "- **Methods**: **Expressed Sequence Tags (ESTs)** find the genes expressed as RNA; **sequence annotation** sequences the whole genome first and assigns functions later. DNA was cut into random fragments, cloned in bacteria and yeast using **BAC and YAC** vectors, read by automated sequencers based on **Frederick Sanger**'s method, and aligned by computer. Chromosome 1 was finished last, in May 2006.\n" +
        "- **Salient features** follow in the next eight points. Learn any five, each with its number.\n" +
        "- The genome has **3164.7 million bp**.\n" +
        "- The average gene has **3000 bases**; the largest known, **dystrophin**, has **2.4 million bases**.\n" +
        "- About **30,000 genes**, far fewer than the earlier estimates of 80,000 to 1,40,000. **99.9 per cent** of bases are the same in all humans.\n" +
        "- The functions of **over 50 per cent** of the discovered genes are unknown.\n" +
        "- **Less than 2 per cent** of the genome codes for proteins.\n" +
        "- **Repeated sequences** make up a very large portion; they have no direct coding function but shed light on chromosome structure, dynamics and evolution.\n" +
        "- **Chromosome 1** has the most genes (**2968**); the **Y** has the fewest (**231**).\n" +
        "- About **1.4 million SNPs** (single nucleotide polymorphisms, 'snips') have been located.",
      table: {
        columns: ["Salient feature", "Figure to quote"],
        rows: [
          { cells: ["Size of the genome", "3164.7 million bp"] },
          { cells: ["Average gene", "3000 bases"] },
          { cells: ["Largest known gene", "Dystrophin, 2.4 million bases"] },
          { cells: ["Total genes", "About 30,000"] },
          { cells: ["Bases identical in all humans", "99.9 per cent"] },
          { cells: ["Genes of unknown function", "Over 50 per cent"] },
          { cells: ["Share coding for protein", "Less than 2 per cent"] },
          { cells: ["Most and fewest genes", "Chromosome 1 (2968) and Y (231)"] },
          { cells: ["SNPs located", "About 1.4 million"] },
        ],
      },
      selfCheckExample: {
        prompt: "Less than 2 per cent of the 3164.7 million bp of the human genome codes for protein. At most how many million base pairs is that?",
        steps: [
          "2 per cent of 3164.7 million = 0.02 × 3164.7 million.",
          "This is 63.294 million, about 63 million.",
        ],
        answer: "Fewer than about 63 million base pairs",
      },
      practiceSet: [
        { prompt: "Which human chromosome has the fewest genes, and how many?", answer: "The Y chromosome, 231" },
        { prompt: "Expand YAC.", answer: "Yeast artificial chromosome" },
        { prompt: "What is the approach of sequencing the whole genome first and assigning functions later called?", answer: "Sequence annotation" },
      ],
      pyqExampleId: "b86b9f99-0aa1-4fba-97b6-686281903031",
      traps: [
        {
          title: "Goals are not features",
          body: "'Salient features' asks what the project FOUND (3164.7 million bp, about 30,000 genes and so on). Writing its goals or methods instead earns nothing.",
        },
        {
          title: "Quote the numbers exactly",
          body: "Dystrophin has 2.4 million bases, chromosome 1 has 2968 genes, the Y has 231. A feature without its number reads as vague and may not get the mark.",
        },
        {
          title: "Most of the genome does not code",
          body: "Less than 2 per cent codes for protein. Do not write that most of the genome is made of genes.",
        },
      ],
    },
  ],
};
