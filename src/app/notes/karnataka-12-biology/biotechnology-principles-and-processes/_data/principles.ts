import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_BP_PRINCIPLES_NOTE: SubtopicNote = {
  subtopicName: "Principles of Biotechnology",
  title: "Principles of Biotechnology",
  oneLineDefinition:
    "Modern biotechnology stands on two techniques, genetic engineering and bioprocess engineering, and its research aims at a better catalyst, the best conditions for it, and purifying what it makes.",
  whyItMatters:
    "1 question, a 3-mark short answer of the 2024 paper that asked for the three critical research areas of biotechnology. The two core techniques and the first recombinant DNA are the base for every later page of the chapter.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kabbp-geneng",
      name: "Genetic engineering, bioprocess engineering and the first recombinant DNA",
      intuition:
        "One technique decides which genes a cell carries. The other grows that one cell type, and nothing else, in huge numbers.",
      definition:
        "- **Biotechnology** uses **live organisms or enzymes** from organisms to make products and processes useful to humans. The **European Federation of Biotechnology (EFB)** calls it the integration of natural science and organisms, cells, parts thereof and molecular analogues for products and services.\n" +
        "- **Genetic engineering** changes the chemistry of the genetic material (DNA and RNA), puts it into a host organism and so **changes the phenotype** of the host.\n" +
        "- **Bioprocess engineering** keeps a **sterile** ambience so that only the desired microbe or eukaryotic cell grows in large quantity, to make antibiotics, vaccines or enzymes.\n" +
        "- Hybridisation in breeding often brings in and multiplies **undesirable genes** with the wanted one. Genetic engineering moves **only the desirable genes**.\n" +
        "- A piece of alien DNA does not multiply in a cell on its own. It must be joined to an **origin of replication**, the sequence where replication starts. Making many identical copies of a template DNA this way is **cloning**.\n" +
        "- In **1972 Stanley Cohen and Herbert Boyer** made the first recombinant DNA: an **antibiotic resistance gene** was cut out with restriction enzymes, joined by **DNA ligase** to a native **plasmid of Salmonella typhimurium**, and the plasmid was put into **Escherichia coli**, where the host's DNA polymerase copied it.\n" +
        "- Three basic steps make a genetically modified organism: **identify** the DNA with the desirable genes, **introduce** it into the host, and **maintain** it in the host and pass it to the progeny.",
      authoredExample: {
        prompt:
          "A scientist puts a short piece of DNA carrying a pest resistance gene into a bacterium. It is lost after a few divisions. The same gene joined to a plasmid stays in every daughter cell. Explain the difference.",
        steps: [
          "A loose piece of alien DNA has no origin of replication, so the host does not copy it and it is diluted out as the cells divide.",
          "A plasmid carries an origin of replication, so the gene joined to it is copied each time the plasmid replicates.",
          "Copying the gene into many identical copies in this way is cloning.",
        ],
        answer: "The plasmid gives the gene an origin of replication; the loose piece has none, so it cannot multiply",
      },
      selfCheckExample: {
        prompt:
          "In Cohen and Boyer's experiment, name the source of the plasmid, the enzyme that joined the gene to it, and the bacterium in which it was copied.",
        steps: [
          "The plasmid was a native plasmid of Salmonella typhimurium.",
          "DNA ligase joined the cut gene to the plasmid.",
          "The recombinant plasmid was copied in Escherichia coli.",
        ],
        answer: "Salmonella typhimurium plasmid; DNA ligase; Escherichia coli",
      },
      practiceSet: [
        { prompt: "What does bioprocess engineering keep sterile, and why?", answer: "The culture ambience, so that only the desired microbe or cell grows in large quantity" },
        { prompt: "Why is genetic engineering preferred over hybridisation for moving one gene?", answer: "Hybridisation carries undesirable genes too; genetic engineering moves only the desirable gene" },
        { prompt: "In which year was the first recombinant DNA made, and by whom?", answer: "1972, by Stanley Cohen and Herbert Boyer" },
      ],
      traps: [
        {
          title: "Bioprocess engineering does not change genes",
          body: "Its job is a contamination-free culture of the wanted cell in large amounts. Changing the DNA is genetic engineering.",
        },
        {
          title: "Two bacteria in the Cohen and Boyer story",
          body: "The plasmid came from Salmonella typhimurium; the host that copied it was Escherichia coli. Swapping them costs the mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabbp-catalyst",
      name: "The three critical research areas",
      intuition:
        "Every biotechnology product needs a good worker (the organism or enzyme), a good workplace (the right conditions) and a clean-up at the end (purification).",
      definition:
        "- Biotechnology works through a **catalyst**: an improved organism, usually a **microbe**, or a **pure enzyme**.\n" +
        "- Its three critical research areas are: **providing the best catalyst** (an improved organism or a pure enzyme); **creating optimal conditions**, through engineering, for the catalyst to act; and **downstream processing** technologies to purify the protein or organic compound.\n" +
        "- A 3-mark answer names all three and says what each one does. A bare list of three words loses marks.",
      table: {
        columns: ["Research area", "What it works on"],
        rows: [
          { cells: ["Best catalyst", "An improved organism, usually a microbe, or a pure enzyme"] },
          { cells: ["Optimal conditions", "Engineering the right conditions for the catalyst to act"] },
          {
            cells: ["Downstream processing", "Technologies that purify the protein or organic compound made"],
            noteAmber: "Board 2024 asked all three areas for 3 marks.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A company's yeast strain makes a useful enzyme, but the enzyme in the tank breaks down because the tank gets too warm. Which research area should the company work on?",
        steps: [
          "The catalyst (the yeast) is fine; the problem is the conditions it works in.",
          "Engineering the right temperature and other conditions is the research area of optimal conditions.",
        ],
        answer: "Creating optimal conditions, through engineering, for the catalyst to act",
      },
      practiceSet: [
        { prompt: "Name the two core techniques of modern biotechnology.", answer: "Genetic engineering and bioprocess engineering" },
        { prompt: "What form does the catalyst of biotechnology usually take?", answer: "An improved organism, usually a microbe, or a pure enzyme" },
      ],
      pyqExampleId: "5865da23-fb0a-4826-a70c-2a3b65fad498",
      traps: [
        {
          title: "Downstream processing is a research area, not a step to skip",
          body: "Purifying the product is one of the three critical areas. An answer that names only the catalyst and the conditions is incomplete.",
        },
      ],
    },
  ],
};
