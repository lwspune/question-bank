import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_PW_PATH_NOTE: SubtopicNote = {
  subtopicName: "Path of Water Across the Root",
  title: "Path of Water Across the Root: Soil to Metaxylem, Apoplast and Symplast",
  oneLineDefinition:
    "The order of tissues water crosses from soil to xylem, why the cortical cell draws water from the root hair, and the apoplast and symplast routes with the gap at secondary roots.",
  whyItMatters:
    "6 questions: five from 2026 and one from 2025. The papers ask the full sequence from soil to metaxylem, which statements about turgor and the DPD gradient across the root hold, why the cortical cell absorbs water from the root hair (more OP and more DPD), and the apoplast pathway, including the extra apoplastic route along secondary roots, asked twice with different reasons on offer.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbpw-root-route",
      name: "From soil to metaxylem, cell by cell",
      intuition:
        "Water is passed inward like a bucket along a line of people, each one thirstier than the one before. The thirst (DPD) rises step by step from the root hair to the centre of the root.",
      definition:
        "- The root hair takes in water by imbibition, diffusion and osmosis, becomes **turgid**, and its **DPD falls**.\n" +
        "- The cortical cell just inside it has a **higher OP** and so a **higher DPD**; it draws water from the root hair, becomes turgid, and passes water to the next inner cell.\n" +
        "- A **gradient of suction pressure (DPD)** thus runs inward. Water crosses the loosely packed **cortex**, the **passage cells of the endodermis** (in monocot roots) and the **pericycle**.\n" +
        "- The **protoxylem** lies close to the pericycle, so water reaches the protoxylem first and then the **metaxylem**.\n" +
        "- Root pressure then forces water from the pericycle into the xylem and up the stem.",
      table: {
        columns: ["Order", "Tissue the water reaches"],
        rows: [
          { cells: ["1", "Soil"] },
          { cells: ["2", "Root hair (epiblema)"] },
          { cells: ["3", "Cortex"], pyqExampleId: "a6c8e8ff-e7d4-48f7-9bb9-67b339c9fa24" },
          { cells: ["4", "Endodermis (passage cells)"] },
          { cells: ["5", "Pericycle"] },
          { cells: ["6", "Protoxylem"] },
          { cells: ["7", "Metaxylem"] },
        ],
      },
      pyqExampleId: "e395d9e6-1151-4421-a619-4cb30525f909",
      selfCheckExample: {
        prompt: "Of two neighbouring root cells, cell M has a DPD of 4 bars and cell N a DPD of 7 bars. Which cell gives water to the other?",
        steps: [
          "Water moves towards the cell with the higher DPD (the thirstier cell).",
          "N has the higher DPD, so N draws water from M.",
        ],
        answer: "M gives water to N.",
      },
      practiceSet: [
        { prompt: "Which xylem lies close to the pericycle in a root?", answer: "Protoxylem" },
        { prompt: "Which cells of the monocot endodermis let water through?", answer: "Passage cells" },
        { prompt: "Which tissue does water cross just after the endodermis?", answer: "Pericycle" },
        { prompt: "Along the root, in which direction does DPD increase?", answer: "Inward, from the epiblema towards the xylem" },
      ],
      traps: [
        {
          title: "More OP and more DPD, both",
          body: "Options mix 'more OP, less DPD' and 'less OP, more DPD'. The cortical cell draws water because its OP is **higher**, which makes its DPD **higher** too.",
        },
        {
          title: "Pericycle before xylem",
          body: "A shuffled sequence may put the pericycle at the start or the cortex before the root hair. The order is fixed: soil, root hair, cortex, endodermis, pericycle, protoxylem, metaxylem.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbpw-apoplast-symplast",
      name: "Apoplast, symplast and the gap at secondary roots",
      intuition:
        "Water can walk through the walls and spaces of the root like a corridor outside the rooms (apoplast), or pass from room to room through connecting doors (symplast). The endodermis puts a locked gate across the corridor.",
      definition:
        "- **Apoplast pathway:** water moves through the **cell walls and intercellular spaces** of the cortex, a non-living route. It runs **up to the endodermis**.\n" +
        "- The endodermis carries the **Casparian strip**, a **suberized** layer that forces water into the symplast before it can enter the vascular tissue.\n" +
        "- **Additional apoplastic route:** **secondary roots develop from the pericycle**, a layer just inside the endodermis. As they **grow through the endodermis**, their margins give a direct path to the **xylem and phloem** that **bypasses the Casparian strip**.\n" +
        "- **Symplast pathway:** water passes from one living cell to the next through **plasmodesmata**. It is also called the **transmembrane pathway**.",
      table: {
        columns: ["Pathway", "Route", "Living or non-living"],
        rows: [
          { cells: ["Apoplast", "Cell walls and intercellular spaces, up to the endodermis", "Non-living"] },
          { cells: ["Extra apoplastic route", "Margins of secondary roots, which arise from the pericycle", "Non-living"], pyqExampleId: "569cf017-5937-4ec3-97c3-87e413f3c40f" },
          { cells: ["Symplast (transmembrane)", "Living cell to living cell through plasmodesmata", "Living"] },
        ],
      },
      pyqExampleId: "ec6b76e3-c074-4a52-9e2f-7499376b5107",
      selfCheckExample: {
        prompt: "Water moving in the apoplast reaches the endodermis. What stops it there, and what must it do to go on?",
        steps: [
          "The suberized Casparian strip of the endodermis blocks the wall route.",
          "Water has to cross into the living cells, the symplast, to enter the vascular tissue.",
        ],
        answer: "The Casparian strip stops it; it must pass through the symplast.",
      },
      practiceSet: [
        { prompt: "Through which structures does water pass in the symplast pathway?", answer: "Plasmodesmata" },
        { prompt: "What substance makes up the Casparian strip?", answer: "Suberin (it is a suberized layer)" },
        { prompt: "What is the other name of the symplast pathway?", answer: "The transmembrane pathway" },
        { prompt: "From which tissue do secondary roots develop?", answer: "The pericycle" },
      ],
      traps: [
        {
          title: "The reason is their origin",
          body: "The extra apoplastic route exists because secondary roots **arise from the pericycle** and **push through the endodermis**. 'They have plasmodesmata' describes the symplast, and 'non-living cells' does not describe a secondary root.",
        },
        {
          title: "Apoplast stops at the endodermis",
          body: "The apoplast is the wall route **up to the endodermis**. Do not stretch it to the xylem except at the margins of secondary roots.",
        },
      ],
    },
  ],
};
