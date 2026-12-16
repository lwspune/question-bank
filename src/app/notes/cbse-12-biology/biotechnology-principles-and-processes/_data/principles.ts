import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_BP_PRINCIPLES_NOTE: SubtopicNote = {
  subtopicName: "Principles of Biotechnology",
  title: "Principles of Biotechnology",
  oneLineDefinition:
    "Modern biotechnology rests on genetic engineering and bioprocess engineering; Cohen and Boyer made the first recombinant DNA in 1972 by joining an antibiotic resistance gene to a plasmid of Salmonella typhimurium.",
  whyItMatters:
    "16 questions, 15 of them from board papers: one in 2022, one in 2023, six in 2024, two in 2025 and five in 2026. The board asks for the two core techniques, and for the plasmid, enzymes and host Cohen and Boyer used for the first recombinant DNA.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbbp-core",
      name: "Core techniques of biotechnology",
      intuition:
        "Genetic engineering decides what DNA a cell carries; bioprocess engineering grows that cell, and only that cell, in large amounts.",
      definition:
        "- **Biotechnology** deals with techniques of using **live organisms or enzymes** from organisms to produce products and processes useful to humans. Today it refers mainly to processes using **genetically modified organisms** on a large scale.\n" +
        "- The **European Federation of Biotechnology (EFB)** defines it as 'the integration of natural science and organisms, cells, parts thereof, and molecular analogues for products and services'.\n" +
        "- Two core techniques: **genetic engineering**, techniques to **alter the chemistry of genetic material** (DNA and RNA), introduce it into host organisms and so **change the phenotype** of the host; and **bioprocess engineering**, maintenance of a **sterile** (microbial contamination-free) ambience so that **only the desired microbe or eukaryotic cell** grows in large quantities, for antibiotics, vaccines, enzymes, etc.\n" +
        "- Traditional hybridisation often carries **undesirable genes** along with desired ones. Genetic engineering (recombinant DNA, gene cloning, gene transfer) lets us introduce **only the desirable genes**.\n" +
        "- A piece of alien DNA usually cannot multiply in the progeny cells. It multiplies only when it becomes part of a chromosome, which has a specific sequence called the **origin of replication**. So alien DNA is linked with an origin of replication; making many identical copies of a template DNA is **cloning**.\n" +
        "- Three basic steps in genetically modifying an organism: **identification of DNA with desirable genes**; **introduction of the identified DNA into the host**; **maintenance of the introduced DNA in the host and transfer to its progeny**.",
      table: {
        columns: ["Core technique", "What it does"],
        rows: [
          {
            cells: ["Genetic engineering", "Alters DNA or RNA and introduces it into a host, changing its phenotype"],
            pyqExampleId: "0f1f73d5-74e9-45b3-831c-c328b9db22b0",
            noteAmber: "Board 2026: the core technique that alters genetic material.",
          },
          { cells: ["Bioprocess engineering", "Keeps a sterile ambience so only the desired cell grows in large amounts"] },
        ],
      },
      selfCheckExample: {
        prompt: "A plant breeder wants one disease resistance gene from a wild plant, without its many poor traits. Why is genetic engineering better here than hybridisation?",
        steps: [
          "Hybridisation brings in and multiplies undesirable genes along with the desired one.",
          "Genetic engineering lets one isolate and introduce only the desired gene.",
        ],
        answer: "It transfers only the desirable gene, while hybridisation also carries undesirable genes",
      },
      practiceSet: [
        { prompt: "Name the two core techniques of modern biotechnology.", answer: "Genetic engineering and bioprocess engineering" },
        { prompt: "List the three basic steps of genetically modifying an organism.", answer: "Identify DNA with desirable genes; introduce it into the host; maintain it in the host and transfer it to the progeny" },
      ],
      pyqExampleId: "b979050e-6928-4ee7-a438-dfaa185b4b42",
      traps: [
        {
          title: "Sterility is the point of bioprocess engineering",
          body: "Bioprocess engineering is about a contamination-free ambience so that only the desired cell grows. It does not alter genes.",
        },
        {
          title: "Alien DNA needs an origin of replication",
          body: "A free piece of DNA does not multiply in a host. It must be linked with an origin of replication.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbbp-cohen",
      name: "The first recombinant DNA",
      intuition:
        "Cut a resistance gene out with molecular scissors, paste it into a plasmid with ligase, put the plasmid in E. coli, and the bacterium copies it.",
      definition:
        "- **Stanley Cohen and Herbert Boyer**, in **1972**, made the first artificial recombinant DNA by linking a gene for **antibiotic resistance** with a **native plasmid of Salmonella typhimurium**.\n" +
        "- A **plasmid** is **autonomously replicating circular extra-chromosomal DNA**, found in **bacteria**.\n" +
        "- The antibiotic resistance gene was **cut out** from a plasmid with **restriction enzymes**, the 'molecular scissors'.\n" +
        "- The plasmid acts as a **vector**, delivering the alien DNA into the host, as a mosquito carries the malarial parasite.\n" +
        "- The gene was joined to the plasmid by **DNA ligase**, which acts on cut DNA molecules and **joins their ends**. The circular, autonomously replicating DNA so made in vitro is **recombinant DNA**.\n" +
        "- Transferred into **Escherichia coli**, a bacterium closely related to Salmonella, it replicated using the **new host's DNA polymerase**. This was the **cloning of the antibiotic resistance gene in E. coli**.",
      table: {
        columns: ["Step", "What Cohen and Boyer used"],
        rows: [
          {
            cells: ["Vector", "Native plasmid of Salmonella typhimurium"],
            pyqExampleId: "3e14c8b7-907d-4d54-b238-068b26d8c30c",
            noteAmber: "Board 2024: the native plasmid used.",
          },
          { cells: ["Gene", "An antibiotic resistance gene, cut out by restriction enzymes"] },
          {
            cells: ["Joining", "DNA ligase"],
            pyqExampleId: "d1443823-4168-44de-9dd8-fb1f0ab0dda5",
            noteAmber: "Board 2024: the enzyme that linked the gene and the plasmid.",
          },
          {
            cells: ["Host", "Escherichia coli, which copied it with its own DNA polymerase"],
            pyqExampleId: "7627e416-9ad2-4f7b-af61-73c6b710e073",
            noteAmber: "Board 2024: whose DNA polymerase replicated the first recombinant DNA.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why was E. coli a good host for a plasmid taken from Salmonella?",
        steps: [
          "E. coli is a bacterium closely related to Salmonella.",
          "The recombinant plasmid could replicate in it using the host's DNA polymerase.",
        ],
        answer: "E. coli is closely related to Salmonella, so the plasmid replicated with E. coli's DNA polymerase",
      },
      practiceSet: [
        { prompt: "In which year was the first recombinant DNA made?", answer: "1972" },
        { prompt: "What are restriction enzymes popularly called?", answer: "Molecular scissors" },
        { prompt: "Which enzyme joins the ends of cut DNA?", answer: "DNA ligase" },
      ],
      pyqExampleId: "222c74f1-3c6d-4d87-8d0c-bc70d33c4ebf",
      traps: [
        {
          title: "Plasmids are found in bacteria",
          body: "The plasmid Cohen and Boyer used came from Salmonella typhimurium, a bacterium. Do not call plasmids typical of eukaryotic cells.",
        },
        {
          title: "Salmonella gave the plasmid, E. coli was the host",
          body: "The native plasmid came from Salmonella typhimurium; the recombinant DNA was cloned in E. coli.",
        },
      ],
    },
  ],
};
