import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_BP_INSERTION_NOTE: SubtopicNote = {
  subtopicName: "Insertion, Expression and Downstream Processing",
  title: "Insertion, Expression and Downstream Processing",
  oneLineDefinition:
    "Transformed cells are picked out with a selectable marker, the foreign gene is expressed as a recombinant protein, cells are grown in bioreactors of 100 to 1000 litres, and downstream processing turns the product into something fit to sell.",
  whyItMatters:
    "1 Bihar Board question on this page: an MCQ in the 2026 paper on the vessel in which large volumes of culture are processed to give appreciable amounts of product (the bioreactor).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbbp-bigtank",
      name: "From transformed cell to finished product",
      intuition:
        "A flask of bacteria makes a spoonful of protein. To make enough for a whole country you need a big, controlled tank, and after that a clean-up line before the product can be sold.",
      definition:
        "- **Selecting transformants**: spread the cells on agar with **ampicillin**. Only cells that took up a vector carrying ampicillin resistance grow; the rest die. That resistance gene is the **selectable marker**.\n" +
        "- **Expression**: the aim is usually a protein, so the cloned gene must be **expressed**. A protein made when a gene is expressed in a **heterologous host** is a **recombinant protein**.\n" +
        "- **Continuous culture**: used medium is drained from one side while fresh medium enters from the other, keeping cells in the **log (exponential) phase**. This gives more biomass and a higher yield.\n" +
        "- **Bioreactors** process **100 to 1000 litres** of culture, because small cultures cannot give appreciable amounts. They hold the best **temperature, pH, substrate, salts, vitamins and oxygen**.\n" +
        "- The most used kind is the **stirred-tank** bioreactor: cylindrical or with a curved base for mixing, a **stirrer** for even mixing and oxygen, or sterile **air bubbles sparged** through it. It has agitator, oxygen delivery, foam control, temperature control and pH control systems, and **sampling ports**.\n" +
        "- **Downstream processing**: **separation and purification** of the product, its **formulation** with preservatives, **clinical trials** for drugs and strict **quality control** testing.",
      table: {
        columns: ["Stage", "Key point"],
        rows: [
          { cells: ["Selection", "Ampicillin plate: only transformants grow"] },
          { cells: ["Expression", "Gene in a heterologous host gives a recombinant protein"] },
          { cells: ["Large-scale culture", "Bioreactor of 100 to 1000 litres with controlled conditions"] },
          { cells: ["Downstream processing", "Separation, purification, formulation, quality control"] },
        ],
      },
      selfCheckExample: {
        prompt: "A company has grown its recombinant cells and collected the broth. Name the two processes that together make up downstream processing, and one more step a drug must pass before sale.",
        steps: [
          "Downstream processing is separation and purification of the product.",
          "A drug formulation must also pass clinical trials and quality control testing.",
        ],
        answer: "Separation and purification; a drug also needs clinical trials (and quality control)",
      },
      practiceSet: [
        { prompt: "What volume of culture can a bioreactor process?", answer: "100 to 1000 litres" },
        { prompt: "Why is a stirred-tank bioreactor given a curved base?", answer: "To help mix the contents" },
        { prompt: "Why does continuous culture give a higher yield?", answer: "It keeps the cells in the log phase, so more biomass forms" },
      ],
      pyqExampleId: "9f2c9387-5b44-4867-a754-69d84500ccac",
      traps: [
        {
          title: "Bioreactor, not a PCR machine",
          body: "PCR makes copies of DNA and an electrophoresis unit sorts it. The vessel that processes large volumes of culture for product is the bioreactor.",
        },
        {
          title: "Downstream comes after the bioreactor",
          body: "Separation and purification are done after the biosynthetic stage is over, not inside the bioreactor.",
        },
      ],
    },
  ],
};
