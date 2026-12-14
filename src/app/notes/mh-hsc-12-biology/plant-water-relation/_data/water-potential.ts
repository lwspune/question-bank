import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_PW_WATER_POTENTIAL_NOTE: SubtopicNote = {
  subtopicName: "Water Potential",
  title: "Water Potential: Psi, Osmotic Potential and Pressure Potential",
  oneLineDefinition:
    "Water potential (psi), the free energy of water: zero for pure water, negative in solutions, and water always flows from higher to lower water potential.",
  whyItMatters:
    "Three questions: the 2024 board paper asked the factors affecting water absorption (taught in this section of the book); the exercise asks what moves water between cells and what pressure does to water potential.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbpw-water-potential",
      name: "Water potential",
      intuition:
        "Pure water has the most freedom to move, so its water potential is set at zero. Dissolve anything in it and that freedom drops below zero. Water slides downhill, from less negative to more negative.",
      definition:
        "Every component of a system has free energy. Free energy per molecule is its **chemical potential**; the chemical potential of water is **water potential**, written **psi (Ψ)**, measured in bars, pascals or atmospheres.\n\n" +
        "- Water potential of **pure water is zero**. Adding solute **lowers** it, so the water potential of a solution or of protoplasm is **negative**.\n" +
        "- Water potential is **equal but opposite in sign to DPD**.\n" +
        "- Modern terms: **DPD** is now **water potential**; **OP** is now **osmotic (solute) potential**; **TP** is now **pressure potential**, which is always **positive**.\n" +
        "- Water always flows from **less negative to more negative** water potential, that is from **high to low** water potential. The difference between neighbouring cells decides water movement through **plasmodesmata**.\n" +
        "- Applying a pressure greater than atmospheric pressure to water or a solution **raises** its water potential.",
      table: {
        columns: ["Old term", "Modern term"],
        rows: [
          { cells: ["Diffusion pressure deficit (DPD)", "Water potential"] },
          { cells: ["Osmotic pressure (OP)", "Osmotic potential"] },
          { cells: ["Turgor pressure (TP)", "Pressure potential"], pyqExampleId: "55b7097e-ba6e-4d97-bbec-dd262967cb0c" },
        ],
      },
      pyqExampleId: "653ed2ce-8bbf-4e89-8bfd-36e8c88f8166",
      selfCheckExample: {
        prompt: "Cell X has a water potential of −2 bars and cell Y −6 bars. Which way does water flow?",
        steps: ["Water flows from higher (less negative) to lower (more negative) water potential.", "−2 is higher than −6."],
        answer: "From X to Y.",
      },
      practiceSet: [
        { prompt: "What is the water potential of pure water?", answer: "Zero" },
        { prompt: "Which pressure always has a positive value?", answer: "Pressure potential (turgor pressure)" },
        { prompt: "Water movement between cells is due to ...", answer: "DPD (difference in water potential)" },
      ],
      traps: [
        {
          title: "Higher DPD means lower water potential",
          body: "Water potential is **opposite in sign** to DPD. The cell with the **higher DPD** has the **more negative** water potential, and water moves **into** it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbpw-wp-factors",
      name: "Factors affecting water absorption",
      intuition:
        "The book lists the factors right after water potential, because each one changes how steep the water potential slope from soil to root is.",
      definition:
        "- **Capillary water** must be present.\n" +
        "- Absorption is maximum at a **soil temperature of 20 °C to 30 °C**.\n" +
        "- A **high solute concentration** in soil water reduces absorption (it lowers the soil's water potential).\n" +
        "- **Poorly aerated** soil gives a poor absorption rate.\n" +
        "- **Increased transpiration** speeds up absorption in irrigated soil.",
      table: {
        columns: ["Factor", "Effect on absorption"],
        rows: [
          { cells: ["Capillary water", "Needed"] },
          { cells: ["Soil temperature 20 to 30 °C", "Maximum"] },
          { cells: ["High solutes in soil", "Reduces"] },
          { cells: ["Poor aeration", "Reduces"] },
          { cells: ["High transpiration", "Increases"] },
        ],
      },
      pyqExampleId: "8930fd6f-d976-4c1e-af38-b37edeeae492",
      selfCheckExample: {
        prompt: "Why does adding too much fertilizer to dry soil make a plant wilt?",
        steps: ["Fertilizer raises the solute concentration of the soil water.", "The soil's water potential falls below the root's, so water does not enter."],
        answer: "High solute concentration in soil reduces water absorption.",
      },
      practiceSet: [
        { prompt: "Name four factors affecting water absorption.", answer: "Any four: capillary water, soil temperature, solute concentration, aeration, transpiration" },
      ],
      traps: [
        {
          title: "Cold soil also cuts absorption",
          body: "Absorption is best at **20 to 30 °C**. Cold soil slows it, even when water is present.",
        },
      ],
    },
  ],
};
