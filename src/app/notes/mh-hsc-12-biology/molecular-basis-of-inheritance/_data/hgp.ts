import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_MB_HGP_NOTE: SubtopicNote = {
  subtopicName: "Human Genome Project",
  title: "The Human Genome Project",
  oneLineDefinition:
    "The international project of 1990 to 2003 that sequenced the 3 billion base pairs of human DNA: its aims, partners and what it showed.",
  whyItMatters:
    "One exercise question: a note on the Human Genome Project. Learn the dates, the five aims and the link with bioinformatics.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbmb-hgp",
      name: "Human Genome Project",
      intuition:
        "The project read every letter of the human instruction book, about 3 billion of them, so scientists could start finding which parts do what.",
      definition:
        "The **Human Genome Project (HGP)** was a multinational project to find the genomic structure of humans, under **HUGO** (Human Genome Organisation). It was coordinated by the **US Department of Energy** and the **National Institutes of Health**, with partners including the UK, France, Germany, Japan, **India** and China. It began in **1990** and was completed in **2003**.\n\n" +
        "**Aims:**\n" +
        "- Map the entire human genome at the level of nucleotide sequence (about **3 billion** base pairs).\n" +
        "- Store the information in databases.\n" +
        "- Develop tools to analyse the data.\n" +
        "- Transfer the technologies to private industry.\n" +
        "- Address the **legal, ethical and social issues** it raises.\n\n" +
        "It drove the growth of **bioinformatics**. Humans share many genes with flies, worms and mice; our complexity may lie less in the number of genes than in how we use them.",
      table: {
        columns: ["Item", "Fact"],
        rows: [
          { cells: ["Began", "1990"] },
          { cells: ["Completed", "2003"] },
          { cells: ["Administered by", "HUGO"] },
          { cells: ["Size of genome", "About 3 billion base pairs"] },
        ],
      },
      pyqExampleId: "94577d51-d2f1-4a84-ab39-e6b74aae7015",
      selfCheckExample: {
        prompt: "Which new branch of biology grew alongside the HGP, and why?",
        steps: ["The HGP produced enormous amounts of sequence data.", "Storing and analysing it needed computers."],
        answer: "Bioinformatics, to store and analyse the sequence data.",
      },
      practiceSet: [
        { prompt: "When did the HGP begin and end?", answer: "1990 to 2003" },
        { prompt: "Give two aims of the HGP.", answer: "Any two: sequence the whole genome, store data in databases, develop analysis tools, transfer technology, address ethical issues" },
      ],
      traps: [
        {
          title: "India was a partner",
          body: "The HGP was **international**: alongside the USA were the UK, France, Germany, Japan, **India** and China.",
        },
      ],
    },
  ],
};
