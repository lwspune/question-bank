import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_OE_CHEMICAL_NOTE: SubtopicNote = {
  subtopicName: "Chemical Evolution of Life",
  title: "Chemical Evolution of Life: Oparin-Haldane and the Urey-Miller Experiment",
  oneLineDefinition:
    "Theories of the origin of life, the steps of chemical evolution from simple gases to the first cells, the Urey-Miller experiment and the RNA world.",
  whyItMatters:
    "Six questions. The 2024 board paper asked the gas ratio in Urey and Miller's experiment, and 2026 asked a labelled drawing of the apparatus. The exercise asks Oparin and Haldane, the sequence of origin and coacervates.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscboe-chemical-steps",
      name: "Theories of origin and the steps of chemical evolution",
      intuition:
        "Before life there was chemistry. Lightning and ultraviolet light on a young Earth turned simple gases into the building blocks of life, these collected in the seas, joined into bigger molecules and finally into droplets that behaved a little like cells.",
      definition:
        "**Theories of the origin of life:**\n" +
        "- **Special creation:** created by a supernatural power; no scientific proof.\n" +
        "- **Cosmozoic (panspermia):** life came from other planets as spores.\n" +
        "- **Spontaneous generation (abiogenesis):** life from non-living matter; disproved by **Louis Pasteur**.\n" +
        "- **Biogenesis:** life only from pre-existing life; cannot explain the first life.\n\n" +
        "**Chemical evolution (self-assembly theory)**, developed by **A. I. Oparin (1924)** and **J. B. S. Haldane (1929)**: life arose from non-living organic molecules.\n" +
        "- Earth formed about **4.6 billion** years ago; H₂ reacted to form **CH₄, NH₃, H₂O, H₂S**.\n" +
        "- With **UV rays**, lightning and volcanic energy (no ozone layer, no free oxygen), simple organic molecules formed: sugars, amino acids, bases, fatty acids. Haldane called this the **hot dilute soup**.\n" +
        "- They polymerized into proteins, polysaccharides and **nucleic acids**, which could self-replicate.\n" +
        "- They aggregated into **protobionts**: Oparin's **coacervates** (colloidal aggregates of hydrophobic proteins and lipids, which grew and split) and Sidney Fox's more stable **microspheres** (protenoids).\n" +
        "- The first cell was **anaerobic and heterotrophic**.\n\n" +
        "**RNA world hypothesis** (Woese, Crick, Orgel, 1960): early life was based on RNA. Supported by **ribozymes** (Altman and Cech, Nobel 1989).",
      table: {
        columns: ["Stage", "What formed"],
        rows: [
          { cells: ["Inorganic molecules", "CH₄, NH₃, H₂O, H₂S"] },
          { cells: ["Simple organic molecules", "Amino acids, sugars, bases"], pyqExampleId: "226bc3e1-c9ac-48e1-9889-93af41cdb028" },
          { cells: ["Complex organic molecules", "Proteins, nucleic acids"] },
          { cells: ["Colloidal aggregates", "Coacervates, microspheres"] },
          { cells: ["Eobiont to cell", "First anaerobic heterotrophic cell"] },
          { cells: ["Proposed by", "Oparin (1924) and Haldane (1929)"], pyqExampleId: "65ef2205-2593-4a98-88b9-ed5c27ea9856" },
        ],
      },
      pyqExampleId: "aaf9012d-d75b-4e6d-a3cf-633bb95779b6",
      selfCheckExample: {
        prompt: "Why could organic molecules collect in the early seas without breaking down?",
        steps: ["Today, oxygen and microbes' enzymes degrade organic matter.", "The early atmosphere had no free oxygen and there were no enzymes."],
        answer: "There was no free oxygen and no enzymes to degrade them.",
      },
      practiceSet: [
        { prompt: "What are coacervates?", answer: "Colloidal aggregates of hydrophobic proteins and lipids, named by Oparin" },
        { prompt: "Who disproved spontaneous generation?", answer: "Louis Pasteur" },
        { prompt: "What did Haldane call the early ocean rich in organic molecules?", answer: "The hot dilute soup (primitive broth)" },
        { prompt: "What kind of cell was the first cell?", answer: "Anaerobic and heterotrophic" },
      ],
      traps: [
        {
          title: "Inorganic first, cell last",
          body: "The sequence runs **inorganic, organic, colloidal aggregates, eobiont, cell**. Options that start with organic materials, or put the eobiont before the aggregates, are wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscboe-urey-miller",
      name: "Urey and Miller's experiment",
      intuition:
        "Miller rebuilt the young Earth in a flask: the gases, boiling water for the sea, sparks for lightning. In a week, the water turned brown with amino acids.",
      definition:
        "**Stanley Miller** and **Harold Urey** gave the first experimental evidence for Oparin's theory, using a **spark-discharge apparatus**.\n" +
        "- The apparatus was sterilized and evacuated.\n" +
        "- **Methane, ammonia and hydrogen** were pumped into a glass chamber in the ratio **1 : 2 : 2**, with water vapour from a boiling flask.\n" +
        "- **Electric sparks** from electrodes mimicked lightning; a **heating mantle** and a **condenser** mimicked evaporation and rain.\n" +
        "- After several days the liquid in the **U-tube** turned brown and contained **amino acids, urea, lactic acid** and other simple organic compounds.\n\n" +
        "**Conclusion:** simple molecules of the early atmosphere could form the organic building blocks of life.",
      table: {
        columns: ["Part of apparatus", "What it mimics"],
        rows: [
          { cells: ["Chamber with CH₄, NH₃, H₂ (1 : 2 : 2)", "Primitive atmosphere"] },
          { cells: ["Electrodes giving sparks", "Lightning"], pyqExampleId: "25ff52f8-9e56-4e9a-9c9b-d75494a850fc" },
          { cells: ["Boiling water, heating mantle", "Oceans and evaporation"] },
          { cells: ["Condenser", "Rain"] },
          { cells: ["U-tube trap", "Collects the products"], pyqExampleId: "4970e075-494a-4115-8fea-f473fe8cdc67" },
        ],
      },
      pyqExampleId: "69122d3c-f49d-496a-9526-b73441eaf6d0",
      selfCheckExample: {
        prompt: "In Miller's experiment, what supplied the energy for reactions, and what natural source did it copy?",
        steps: ["Electrodes passed electric sparks through the gas mixture.", "Sparks imitate lightning in the early atmosphere."],
        answer: "Electric sparks, copying lightning.",
      },
      practiceSet: [
        { prompt: "In what ratio were methane, ammonia and hydrogen used?", answer: "1 : 2 : 2" },
        { prompt: "Name two products found in the U-tube.", answer: "Any two: amino acids, urea, lactic acid" },
        { prompt: "Which part of the apparatus mimicked rain?", answer: "The condenser" },
      ],
      traps: [
        {
          title: "No oxygen in the flask",
          body: "The gases were **CH₄, NH₃ and H₂** with water vapour. Adding oxygen would be wrong: the early atmosphere was **reducing**, without free oxygen.",
        },
      ],
    },
  ],
};
