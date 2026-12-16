import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_BP_INSERTION_NOTE: SubtopicNote = {
  subtopicName: "Insertion, Expression and Downstream Processing",
  title: "Insertion, Expression and Downstream Processing",
  oneLineDefinition:
    "Transformed cells are picked out with a selectable marker, the foreign gene is expressed as a recombinant protein, the cells are grown in bioreactors, and the product is separated and purified in downstream processing.",
  whyItMatters:
    "13 questions, 9 of them from board papers: one in 2022, two in 2023, one in 2024, three in 2025 and two in 2026. The board asks you to draw and explain a stirred-tank bioreactor and to say what downstream processing includes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbbp-bioreactor",
      name: "Expression and bioreactors",
      intuition:
        "A lab flask gives a little protein; to make it by the tonne the cells must live in a large tank where temperature, pH, food and oxygen are held just right.",
      definition:
        "- Competent cells take up DNA around them. If the recombinant DNA carries an **ampicillin resistance** gene, transformed E. coli become ampicillin-resistant; on ampicillin plates **only transformants grow**. The resistance gene is a **selectable marker**.\n" +
        "- The aim is usually to produce a **desirable protein**, so the recombinant DNA must be **expressed**. A protein from a gene expressed in a **heterologous host** is a **recombinant protein**.\n" +
        "- In a **continuous culture** system, used medium is drained from one side and fresh medium added from the other, keeping cells in the **log (exponential) phase**; this gives more biomass and a higher yield.\n" +
        "- Large quantities need **bioreactors**, which process **100 to 1000 litres** of culture. They provide **optimum growth conditions**: temperature, pH, substrate, salts, vitamins and oxygen.\n" +
        "- The most common bioreactors are of the **stirring type**. A **stirred-tank** reactor is usually **cylindrical or with a curved base**, to help mixing. The **stirrer** gives **even mixing and oxygen** throughout; in a **sparged** stirred-tank reactor, sterile **air bubbles** are sparged through it.\n" +
        "- A bioreactor has an **agitator system**, an **oxygen delivery system**, a **foam control system**, a **temperature control system**, a **pH control system** and **sampling ports** to withdraw small volumes of culture periodically.",
      table: {
        columns: ["Part of a stirred-tank bioreactor", "Job"],
        rows: [
          {
            cells: ["Stirrer (agitator)", "Even mixing and oxygen throughout"],
            pyqExampleId: "8701803b-e901-4d8b-856b-8b1f43d609bf",
            noteAmber: "Board 2024: the stirrer and the shape of the base.",
          },
          { cells: ["Oxygen delivery (or sparger)", "Supplies air; a sparger bubbles sterile air"] },
          { cells: ["Foam control", "Keeps foam down"] },
          { cells: ["Temperature and pH control", "Hold the culture at optimum conditions"] },
          {
            cells: ["Sampling ports", "Withdraw small volumes of culture periodically"],
            pyqExampleId: "dea3f01c-b69e-400a-9a89-b5696634d6d0",
            noteAmber: "Board 2026: the importance of sampling ports.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why do factories grow recombinant cells in continuous culture rather than in a single closed batch?",
        steps: [
          "Draining used medium and adding fresh medium keeps the cells in the log (exponential) phase.",
          "Cells in their most active phase give more biomass and so a higher yield of the protein.",
        ],
        answer: "It keeps the cells in the log phase, giving more biomass and a higher yield",
      },
      practiceSet: [
        { prompt: "What volumes of culture can bioreactors handle?", answer: "100 to 1000 litres" },
        { prompt: "Why is a stirred-tank bioreactor cylindrical or curved at the base?", answer: "To help mix the reactor contents" },
        { prompt: "What is a recombinant protein?", answer: "A protein made by expressing a gene in a heterologous host" },
      ],
      pyqExampleId: "d54445cb-06aa-4830-b9b5-2e4d244e4f79",
      traps: [
        {
          title: "Curved base, not flat",
          body: "A stirred-tank bioreactor is usually cylindrical or has a curved base, to help mixing.",
        },
        {
          title: "Sparging adds sterile air",
          body: "In a sparged stirred-tank bioreactor sterile air bubbles are sparged through the culture. It is still a stirred-tank type.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbbp-downstream",
      name: "Downstream processing",
      intuition:
        "Making the product is only half the job; it must be separated, purified, preserved and tested before anyone can sell it.",
      definition:
        "- After the **biosynthetic stage**, the product goes through a series of processes before it is ready as a finished product.\n" +
        "- These processes, **separation and purification**, are together called **downstream processing**.\n" +
        "- The product is **formulated with suitable preservatives**.\n" +
        "- Drugs need thorough **clinical trials**, and every product needs **strict quality control** testing.\n" +
        "- Downstream processing and quality control **vary from product to product**.",
      table: {
        columns: ["Task after the bioreactor (not in order)", "Why"],
        rows: [
          { cells: ["Quality control", "Check every product"] },
          { cells: ["Formulation with preservatives", "Keep the product stable"] },
          {
            cells: ["Separation and purification", "Get the product out of the culture"],
            pyqExampleId: "058611e5-22a5-489f-afd3-0fcab6157797",
            noteAmber: "Board 2026: match primers, insertional inactivation, bioreactor and downstream processing.",
          },
          { cells: ["Clinical trials (drugs)", "Test safety and effect"] },
        ],
      },
      selfCheckExample: {
        prompt: "A recombinant enzyme for washing powders is pure, but it loses its activity on the shelf within weeks. Which downstream step needs attention?",
        steps: [
          "Purity shows separation and purification worked.",
          "Keeping a product stable is the job of formulation with suitable preservatives.",
        ],
        answer: "Formulation with suitable preservatives",
      },
      practiceSet: [
        { prompt: "What two processes make up downstream processing?", answer: "Separation and purification" },
        { prompt: "Does downstream processing follow the same plan for every product?", answer: "No; it varies from product to product" },
      ],
      pyqExampleId: "c066ca38-72a0-4778-abe0-b78faaf8e3f5",
      traps: [
        {
          title: "Downstream comes after synthesis",
          body: "Downstream processing begins after the biosynthetic stage in the bioreactor. Growing the cells is not part of it.",
        },
        {
          title: "Primers are not a downstream step",
          body: "Primers are synthetic oligonucleotides used in PCR. Downstream processing means separation and purification of the product.",
        },
      ],
    },
  ],
};
