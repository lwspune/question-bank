import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_MB_GENOME_NOTE: SubtopicNote = {
  subtopicName: "Human Genome Project",
  title: "Human Genome Project: Goals and Salient Features",
  oneLineDefinition:
    "The Human Genome Project (1990 to 2003) set out to find every human gene and the sequence of all three billion base pairs; it found about 30,000 genes, less than 2 per cent of the genome coding for protein, and about 1.4 million SNPs.",
  whyItMatters:
    "2 questions on this page, both two-mark short answers: the goals of the project (2024) and four salient features of the human genome (2026). A two-mark answer here is four short, exact points, each with its number where the book gives one.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbmb-aims",
      name: "Goals of the Human Genome Project",
      intuition:
        "If two people differ, their DNA must differ somewhere. Reading the whole human DNA sequence was the way to find out where, and the data was so large that it needed computers, which grew into bioinformatics.",
      definition:
        "- The Human Genome Project (**HGP**) was a **13-year** project, begun in **1990** and completed in **2003**, coordinated by the **U.S. Department of Energy** and the **National Institute of Health**; the **Wellcome Trust (U.K.)** became a major partner.\n" +
        "- It was a mega project: the cost of sequencing was about **US $3 per base pair**, and the data needed fast computers, giving rise to **bioinformatics**.\n" +
        "- The sequence of **chromosome 1** was completed only in **May 2006**, the last of the 24 human chromosomes (22 autosomes, X and Y).\n" +
        "- Its goals are listed in the table.",
      table: {
        columns: ["Goal", "In short"],
        rows: [
          { cells: ["Identify all the approximately 20,000-25,000 genes in human DNA", "Find the genes"] },
          { cells: ["Determine the sequences of the 3 billion chemical base pairs of human DNA", "Read the whole sequence"] },
          { cells: ["Store this information in databases", "Keep the data"] },
          { cells: ["Improve tools for data analysis", "Better software"] },
          { cells: ["Transfer related technologies to other sectors, such as industries", "Share the methods"] },
          { cells: ["Address the ethical, legal and social issues (ELSI) that may arise", "Handle the human questions"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why did the Human Genome Project need high-speed computers from the start?",
        steps: [
          "Three billion base pairs make an enormous amount of sequence data.",
          "Storing, retrieving and analysing so much data is only possible with fast computers.",
        ],
        answer: "The sequence data was too large to store and analyse without them, which is how bioinformatics grew",
      },
      practiceSet: [
        { prompt: "What does ELSI stand for in the goals of the HGP?", answer: "Ethical, legal and social issues" },
        { prompt: "In which year was the Human Genome Project completed?", answer: "2003" },
        { prompt: "Name the British partner that joined the project early on.", answer: "The Wellcome Trust" },
      ],
      pyqExampleId: "dd25390e-fc17-4d60-a675-1517f8584f60",
      traps: [
        {
          title: "The goal said 20,000-25,000 genes",
          body: "The goal was to identify the approximately 20,000-25,000 genes. The estimate of 30,000 is a finding, listed among the salient features. Keep goals and findings apart.",
        },
        {
          title: "Goals are aims, not results",
          body: "A goals answer starts each point with what the project set out to do: identify, determine, store, improve, transfer, address. Writing findings such as 'less than 2 per cent codes for protein' answers a different question.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbmb-findings",
      name: "Salient features of the human genome",
      intuition:
        "The big surprise was how little of our DNA spells out proteins. Most of it is repeats and stretches whose job is still unknown, and two people's DNA is almost exactly the same.",
      definition:
        "- The human genome contains **3164.7 million bp**.\n" +
        "- The average gene has **3000 bases**, but sizes vary greatly; the largest known human gene, **dystrophin**, has **2.4 million bases**.\n" +
        "- The total number of genes is about **30,000**, much lower than the earlier estimates of 80,000 to 1,40,000.\n" +
        "- **99.9 per cent** of nucleotide bases are exactly the same in all humans.\n" +
        "- The functions of **over 50 per cent** of the discovered genes are unknown.\n" +
        "- **Less than 2 per cent** of the genome codes for proteins.\n" +
        "- **Repeated sequences** make up a very large part of the genome; they have no direct coding role but tell us about chromosome structure, dynamics and evolution.\n" +
        "- **Chromosome 1** has the most genes (**2968**) and the **Y** the fewest (**231**).\n" +
        "- About **1.4 million** places where a single base differs between people (**SNPs**, single nucleotide polymorphisms) have been found.",
      table: {
        columns: ["Feature", "Figure"],
        rows: [
          { cells: ["Total size", "3164.7 million bp"] },
          { cells: ["Estimated number of genes", "About 30,000"] },
          { cells: ["Largest known gene", "Dystrophin, 2.4 million bases"] },
          { cells: ["Share coding for proteins", "Less than 2 per cent"] },
          { cells: ["Bases the same in all humans", "99.9 per cent"] },
          { cells: ["Most and fewest genes", "Chromosome 1 (2968) and Y (231)"] },
          { cells: ["SNP locations found", "About 1.4 million"] },
        ],
      },
      selfCheckExample: {
        prompt: "Take the human genome as about \\(3 \\times 10^{9}\\) bp. If 99.9 per cent of bases are the same in all people, in how many base pairs do two people differ?",
        steps: [
          "The bases that differ are 0.1 per cent of the genome.",
          "0.1 per cent of \\(3 \\times 10^{9}\\) = \\(3 \\times 10^{6}\\).",
        ],
        answer: "About \\(3 \\times 10^{6}\\) bp",
      },
      practiceSet: [
        { prompt: "Which human chromosome carries the fewest genes?", answer: "The Y chromosome" },
        { prompt: "What does SNP stand for?", answer: "Single nucleotide polymorphism" },
        { prompt: "Name the largest known human gene.", answer: "Dystrophin" },
      ],
      pyqExampleId: "2d55b9b9-5732-4ee7-b6ff-5d8410ec7be4",
      traps: [
        {
          title: "Less than 2 per cent codes for protein",
          body: "Most of the genome does not code for protein. Writing that most of it does, or mixing up 2 per cent with 99.9 per cent, is the usual slip.",
        },
        {
          title: "Chromosome 1 most, Y fewest",
          body: "Chromosome 1 has the most genes and the Y the fewest. The X chromosome is the distractor.",
        },
      ],
    },
  ],
};
