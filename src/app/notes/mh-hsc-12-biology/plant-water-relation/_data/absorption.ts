import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_PW_ABSORPTION_NOTE: SubtopicNote = {
  subtopicName: "Absorption of Water by Roots from Soil",
  title: "Absorption of Water: Imbibition, Diffusion, Osmosis and DPD",
  oneLineDefinition:
    "The three physical processes by which a root hair takes in water, imbibition, diffusion and osmosis, with osmotic pressure, turgor pressure and diffusion pressure deficit.",
  whyItMatters:
    "Nine questions, three from the board: imbibition (2025), the DPD of a fully turgid cell and four factors affecting water absorption (both 2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbpw-imbibition-diffusion",
      name: "Imbibition and diffusion",
      intuition:
        "Dry seeds and wooden doors swell when wet: their walls soak water up. Then water spreads from where there is more of it to where there is less.",
      definition:
        "A root hair absorbs water by three processes in sequence: **imbibition, diffusion, osmosis**.\n\n" +
        "**Imbibition** is the swelling of **hydrophilic colloids** due to **adsorption** of water. The substance that adsorbs is the **imbibant**; the liquid adsorbed is the **imbibate**. The root hair wall (pectin and cellulose) imbibes water first. No solution is formed. Examples: soaking of seeds, swelling of raisins, kneading of flour, wooden doors swelling in the rainy season.\n\n" +
        "**Diffusion** is the movement of molecules from a region of **higher concentration** to a region of **lower concentration**, due to their kinetic energy, until equilibrium. Water passes through the freely permeable cell wall by diffusion. Diffusion creates **diffusion pressure (DP)**, proportional to the number of diffusing particles; pure water has the highest DP.\n\n" +
        "**Facilitated diffusion** is passive movement of solutes helped by membrane proteins (**aquaporins** and ion channels), without energy, along a concentration gradient.",
      table: {
        columns: ["Process", "Example"],
        rows: [
          { cells: ["Imbibition", "Wooden doors swell and stick in the rainy season"], pyqExampleId: "7e7eb66a-575c-47f2-a573-2c9fba0bf0bd" },
          { cells: ["Diffusion", "Fragrance of an incense stick spreads through a room"] },
          { cells: ["Terms: osmosis, diffusion, plasmolysis, imbibition", "Defined across this chapter"], pyqExampleId: "b4787864-b886-441e-bdfa-161509c206fa" },
        ],
      },
      pyqExampleId: "cfe950e0-04f8-4eaf-b521-d81cb080d912",
      selfCheckExample: {
        prompt: "Raisins put in water swell up. Is the first step imbibition or osmosis, and why?",
        steps: ["The dry cell walls are hydrophilic colloids.", "They adsorb water and swell before any water crosses a membrane."],
        answer: "Imbibition first, by the hydrophilic walls; osmosis then fills the cells.",
      },
      practiceSet: [
        { prompt: "What is an imbibant?", answer: "The substance that adsorbs water, e.g. a dry seed" },
        { prompt: "Define diffusion.", answer: "Movement of molecules from a region of higher to lower concentration" },
      ],
      traps: [
        {
          title: "Adsorption, not absorption",
          body: "In imbibition water is **adsorbed** on the surface of colloids, and **no solution** is formed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "hscbpw-osmosis-dpd",
      name: "Osmosis, OP, TP and DPD",
      intuition:
        "Osmosis is water moving through a membrane towards the stronger solution. How thirsty a cell is (its DPD) is its osmotic pull minus how full it already is.",
      definition:
        "**Osmosis** is a special type of diffusion of the **solvent** through a **semipermeable membrane**, from a weaker solution to a stronger one. Water at the wall-membrane interface enters the root hair cytoplasm by osmosis.\n\n" +
        "- **Hypotonic:** low solute concentration (weak solution). **Hypertonic:** high solute concentration. **Isotonic:** no net gain or loss of water.\n" +
        "- **Endosmosis:** water enters, the cell becomes **turgid**. **Exosmosis:** water leaves, the cell becomes **flaccid**.\n" +
        "- **Osmotic pressure (OP):** the pressure that must be applied to a solution to stop solvent entering it across a semipermeable membrane.\n" +
        "- **Turgor pressure (TP):** pressure of the turgid cell sap on the membrane and wall. **Wall pressure (WP):** the equal and opposite pressure of the wall. In a fully turgid cell TP = WP.\n" +
        "- **Diffusion pressure deficit (DPD)** or **suction pressure** (B. S. Meyer, 1938): the difference between the DP of pure water and the DP of water in a solution; the cell's thirst for water.",
      formula: {
        label: "Diffusion pressure deficit",
        latex: "\\text{DPD} = \\text{OP} - \\text{TP}",
        symbols: [
          { symbol: "\\(\\text{DPD}\\)", meaning: "diffusion pressure deficit (suction pressure)" },
          { symbol: "\\(\\text{OP}\\)", meaning: "osmotic pressure of the cell sap" },
          { symbol: "\\(\\text{TP}\\)", meaning: "turgor pressure, equal to wall pressure WP" },
        ],
      },
      authoredExample: {
        prompt: "A cell has OP = 12 atm and TP = 5 atm. Find its DPD. What happens to DPD when the cell becomes fully turgid, and when it is flaccid?",
        steps: [
          "\\(\\text{DPD} = 12 - 5 = 7\\) atm.",
          "Fully turgid: TP = OP, so DPD = 0.",
          "Flaccid: TP = 0, so DPD = OP.",
        ],
        answer: "DPD = 7 atm; zero when fully turgid; equal to OP when flaccid.",
      },
      pyqExampleId: "75584a93-2823-4b83-8b44-36541abc0924",
      selfCheckExample: {
        prompt: "Which way does water move between a cell with DPD 4 atm and its neighbour with DPD 9 atm?",
        steps: ["Water moves to the cell with the higher suction pressure."],
        answer: "Into the cell with DPD 9 atm.",
      },
      practiceSet: [
        { prompt: "Osmosis is a property of the solute, the solvent or the solution?", answer: "The solution" },
        { prompt: "Which solution has a lower level of solutes than the cell sap?", answer: "Hypotonic" },
        { prompt: "What is osmotic pressure?", answer: "The pressure needed to stop solvent entering a solution across a semipermeable membrane" },
      ],
      traps: [
        {
          title: "Fully turgid means DPD zero",
          body: "When TP = WP in a **fully turgid** cell, TP equals OP and the **DPD is zero**: the cell takes in no more water.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbpw-absorption-factors",
      name: "Factors affecting water absorption",
      intuition:
        "A root drinks best from moist, warm, well-aired soil that is not salty, on a day when the leaves are losing water fast.",
      definition:
        "- **Capillary water** must be present in the soil.\n" +
        "- **Soil temperature:** absorption is fastest between **20 °C and 30 °C**.\n" +
        "- **Soil solution:** a high concentration of solutes in soil water **reduces** absorption.\n" +
        "- **Soil aeration:** poorly aerated soil gives poor absorption.\n" +
        "- **Transpiration:** increased transpiration speeds up absorption in irrigated soil.",
      table: {
        columns: ["Factor", "Absorption is better when"],
        rows: [
          { cells: ["Soil water", "Capillary water present"] },
          { cells: ["Temperature", "20 to 30 °C"] },
          { cells: ["Solutes in soil", "Low concentration"] },
          { cells: ["Aeration", "Well aerated"] },
          { cells: ["Transpiration", "High"] },
        ],
      },
      pyqExampleId: "ad55228c-b440-4644-9315-4e6c42bfda8d",
      selfCheckExample: {
        prompt: "Why do crops wilt in salty, waterlogged soil even though the soil is wet?",
        steps: ["Salt makes the soil solution concentrated, so water does not enter the root.", "Waterlogging means poor aeration, so roots respire poorly."],
        answer: "High solute concentration and poor aeration both reduce absorption.",
      },
      practiceSet: [
        { prompt: "At what soil temperature is water absorption maximum?", answer: "Between 20 °C and 30 °C" },
        { prompt: "How does transpiration affect water absorption?", answer: "Increased transpiration speeds up absorption" },
      ],
      traps: [
        {
          title: "Wet soil is not always available water",
          body: "Soil can be wet and still give poor absorption if it is **salty** (high solutes) or **waterlogged** (poorly aerated).",
        },
      ],
    },
  ],
};
