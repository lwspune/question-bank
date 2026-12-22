import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_BP_INSERTION_NOTE: SubtopicNote = {
  subtopicName: "Insertion, Expression and Downstream Processing",
  title: "Insertion, Expression and Downstream Processing",
  oneLineDefinition:
    "Recombinant DNA is put into a competent host, the transformed cells are picked out with an antibiotic, grown in a bioreactor so the gene is expressed, and the product is purified by downstream processing.",
  whyItMatters:
    "1 question, a 5-mark question of the 2025 paper: represent recombinant DNA technology as a diagram. The flow chart joins every page of this chapter, so draw it with each step named and labelled.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabbp-flowchart",
      name: "Recombinant DNA technology step by step, to the bioreactor",
      intuition:
        "Cut, paste, deliver, choose, grow, clean. Each step uses one tool you met earlier in the chapter, and the flow chart is just those tools in order.",
      definition:
        "- The steps, in order: **isolate DNA**; **cut it** with a restriction endonuclease (and the vector with the same enzyme); **amplify** the gene of interest by PCR; **ligate** the gene into the vector with DNA ligase; **insert** the recombinant DNA into a competent host; **culture** the host cells on a large scale; **extract and purify** the product.\n" +
        "- **Selection:** when recombinant DNA carrying a gene for resistance to an antibiotic, such as ampicillin, enters E. coli, the cells become **ampicillin-resistant**. Spread on agar with ampicillin, only the **transformants** grow.\n" +
        "- **Expression:** a protein-encoding gene expressed in a **heterologous** host gives a **recombinant protein**. For a large yield the cells are kept in their most active **log (exponential) phase**, as in a **continuous culture**, where used medium drains out from one side while fresh medium is added from the other.\n" +
        "- **Bioreactors** process large volumes, **100 to 1000 litres**, of culture and give the optimal conditions: temperature, pH, substrate, salts, vitamins and oxygen.\n" +
        "- The **stirred-tank bioreactor** is usually cylindrical or has a curved base for mixing; the stirrer mixes the contents and spreads oxygen. In a **sparged** stirred tank, sterile air bubbles are sparged through. It has an **agitator system**, an **oxygen delivery system**, a **foam control system**, **temperature** and **pH control** systems, and **sampling ports**.\n" +
        "- **Downstream processing:** the product is **separated and purified**, formulated with suitable **preservatives**, and, like a drug, put through **clinical trials** and strict **quality control** before it is marketed.",
      table: {
        columns: ["Box in the flow chart", "Tool or label to write"],
        rows: [
          { cells: ["Isolate DNA", "Donor DNA with the gene of interest; a plasmid vector"] },
          { cells: ["Cut", "The same restriction endonuclease for both, giving sticky ends"] },
          { cells: ["Join", "DNA ligase, giving recombinant DNA"] },
          { cells: ["Transfer into host", "Competent E. coli (heat shock), micro-injection or gene gun"] },
          { cells: ["Select and grow", "Antibiotic medium picks transformants; grow them in a bioreactor"] },
          {
            cells: ["Obtain the product", "Downstream processing: separation, purification, formulation"],
            noteAmber: "Board 2025 asked the whole flow chart for 5 marks.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A factory must grow 800 litres of recombinant bacteria that need plenty of oxygen. Which kind of reactor suits it, and how does it keep the culture supplied with oxygen?",
        steps: [
          "800 litres lies in the 100 to 1000 litre range a bioreactor handles.",
          "A stirred-tank bioreactor mixes the contents with its stirrer, which also spreads oxygen.",
          "In the sparged type, sterile air bubbles are sparged through the culture.",
        ],
        answer: "A (sparged) stirred-tank bioreactor; the stirrer and sterile air bubbles keep oxygen available",
      },
      practiceSet: [
        { prompt: "What is a recombinant protein?", answer: "A protein made when its gene is expressed in a heterologous host" },
        { prompt: "What does downstream processing include?", answer: "Separation and purification of the product, then formulation with preservatives" },
        { prompt: "In a continuous culture, how is the medium handled?", answer: "Used medium is drained from one side while fresh medium is added from the other" },
      ],
      pyqExampleId: "96fba8f9-c268-4bcc-bc62-3c3abaedaedf",
      traps: [
        {
          title: "A diagram answer needs labels",
          body: "For a 'represent diagrammatically' question, boxes joined by arrows with each enzyme and step named win the marks. A paragraph with no drawing loses most of them.",
        },
        {
          title: "Downstream processing comes last",
          body: "It begins after the cells have made the product: separation, purification, preservatives, clinical trials. It is not the cutting or joining of DNA.",
        },
        {
          title: "Small cultures do not give enough product",
          body: "Small laboratory cultures cannot yield appreciable quantities of product. Large volumes of 100 to 1000 litres need a bioreactor with control of temperature, pH and oxygen.",
        },
      ],
    },
  ],
};
