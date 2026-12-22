import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_MB_HGP_NOTE: SubtopicNote = {
  subtopicName: "Human Genome Project",
  title: "Human Genome Project: Facts and Aims",
  oneLineDefinition:
    "The Human Genome Project in numbers and names: when it began and ended, who coordinated it, how many base pairs and genes it found, and its five aims.",
  whyItMatters:
    "Four questions, all from the 2026 shifts. Two test the facts (the false statement about who coordinated it, and the estimated human gene number) and two test the aims (one asks which is NOT an aim, one is a two statement item on technology transfer and ethical issues).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbmb-hgp-facts",
      name: "The Human Genome Project in facts",
      intuition:
        "The HGP was a worldwide effort to read every letter of human DNA, about three billion of them. The CET asks its dates, its coordinators and its headline numbers, so this page is a short list to learn exactly.",
      definition:
        "- The **Human Genome Project (HGP)** is a **multinational research project** to determine the genomic structure of humans.\n" +
        "- It was **initiated in 1990** under the international administration of **HUGO** (Human Genome Organization) and **completed in 2003**.\n" +
        "- It was **coordinated by the US Department of Energy and the National Institutes of Health**.\n" +
        "- Partners included the United Kingdom, France, Germany, Japan, **India** and China.\n" +
        "- It gave the sequence of about **3 billion base pairs** of the human genome, with about **33,000 genes** estimated.\n" +
        "- Genomes of model organisms (*E. coli*, *C. elegans*, yeast, *Drosophila*, rice, *Arabidopsis*, mouse) were sequenced too, for comparison.\n" +
        "- The HGP grew together with a new branch of biology, **bioinformatics**.",
      table: {
        columns: ["Fact", "Value"],
        rows: [
          { cells: ["Started", "1990"] },
          { cells: ["Completed", "2003"] },
          { cells: ["Coordinated by", "US Department of Energy and the National Institutes of Health"] },
          { cells: ["Administered by", "HUGO (Human Genome Organization)"] },
          { cells: ["Base pairs in the human genome", "About 3 billion"] },
          { cells: ["Estimated human gene number", "About 33,000"], pyqExampleId: "3b91be23-9965-41e9-ac01-6f3b24d3decb" },
        ],
      },
      pyqExampleId: "24238de2-1bb9-45cf-b044-eb73eaeb1492",
      selfCheckExample: {
        prompt: "How many years did the Human Genome Project take from its start to its completion?",
        steps: ["It began in 1990.", "It was completed in 2003.", "2003 minus 1990."],
        answer: "13 years.",
      },
      practiceSet: [
        { prompt: "Which organisation administered the Human Genome Project internationally?", answer: "HUGO, the Human Genome Organization" },
        { prompt: "About how many base pairs make up the human genome?", answer: "About 3 billion" },
        { prompt: "Name the new branch of biology that developed rapidly with the HGP.", answer: "Bioinformatics" },
        { prompt: "Was India one of the international partners of the HGP?", answer: "Yes" },
      ],
      traps: [
        {
          title: "Department of Energy, not biotechnology",
          body: "The HGP was coordinated by the **US Department of Energy** and the **National Institutes of Health**. A statement naming a US department of biotechnology sounds right and is the false one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbmb-hgp-aims",
      name: "The five aims of the HGP",
      intuition:
        "The aims go in a natural order: read the genome, store what you read, build tools to make sense of it, share the technology with industry, and think about what all this means for people.",
      definition:
        "The main aims of the Human Genome Project:\n" +
        "- **Mapping** the entire human genome at the level of **nucleotide sequences**.\n" +
        "- **Storing** the information collected in **databases**.\n" +
        "- **Developing tools and techniques** for analysis of the data.\n" +
        "- **Transfer** of the related technologies to the **private sectors**, such as industries.\n" +
        "- **Taking care of the legal, ethical and social issues** which may arise from the project.\n\n" +
        "It also aimed to find the estimated number of human genes and to sequence several other organisms. Its findings are expected to change medicine, biotechnology and the life sciences.",
      table: {
        columns: ["Aim", "Key word"],
        rows: [
          { cells: ["Map the whole genome", "Nucleotide sequences"] },
          { cells: ["Store the information", "Databases"] },
          { cells: ["Develop tools for analysis", "Tools and techniques"] },
          { cells: ["Transfer technology", "To private sectors such as industries"], pyqExampleId: "57de0f2f-de43-41e3-80d5-115bf3217a9f" },
          { cells: ["Address wider issues", "Legal, ethical and social"] },
        ],
      },
      pyqExampleId: "9d17d897-b46d-44fe-9332-f56cadcff1cf",
      selfCheckExample: {
        prompt: "A statement says the HGP aimed to keep its data out of public databases. Is it true?",
        steps: [
          "One aim was to store the information in databases.",
          "Another was to develop tools for analysing that data.",
        ],
        answer: "False. Storing the data in databases was one of its aims.",
      },
      practiceSet: [
        { prompt: "At what level did the HGP aim to map the human genome?", answer: "At the level of nucleotide sequences" },
        { prompt: "Where was the information from the HGP to be stored?", answer: "In databases" },
        { prompt: "Which three kinds of issue arising from the project did the HGP aim to take care of?", answer: "Legal, ethical and social issues" },
        { prompt: "Name one aim of the HGP about analysing the data.", answer: "To develop tools and techniques for analysis of the data" },
      ],
      traps: [
        {
          title: "Transfer, never prevent",
          body: "Every aim is about **doing** something: mapping, storing, developing, transferring, taking care. A statement with \"prevent\" or \"does not consider\" turns an aim upside down and is the false one.",
        },
      ],
    },
  ],
};
