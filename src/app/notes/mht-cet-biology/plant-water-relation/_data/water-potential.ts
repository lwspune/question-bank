import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_PW_WATER_POTENTIAL_NOTE: SubtopicNote = {
  subtopicName: "Water Potential",
  title: "Water Potential: Diffusion Pressure, DPD and Which Way Water Flows",
  oneLineDefinition:
    "Diffusion pressure and its deficit (DPD), the three kinds of solution, the relation DPD = OP minus TP, and water potential with the direction water moves.",
  whyItMatters:
    "7 questions, all from the 2026 shifts, three of them MODERATE. The papers set statement lists on diffusion and diffusion pressure, the meaning of a hypotonic solution, the fully turgid cell (TP = OP), the other name for water potential (suction pressure), and what adding solute does to water potential.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbpw-diffusion-pressure",
      name: "Diffusion pressure, DPD and the three solutions",
      intuition:
        "Pure water is the most restless form of water: its molecules push outward hardest. Dissolve sugar in it and that push weakens. The shortfall is the DPD, a measure of how thirsty the solution is.",
      definition:
        "- **Diffusion:** movement of ions, atoms or molecules from the region of their **higher** concentration to the region of their **lower** concentration, driven by kinetic energy, until equilibrium.\n" +
        "- Diffusion gives rise to **diffusion pressure (DP)**, which is **directly proportional** to the number of diffusing particles.\n" +
        "- The DP of **pure water** is **always more** than the DP of water in a solution.\n" +
        "- The difference between the two is the **Diffusion Pressure Deficit (DPD)**, also called **Suction Pressure (SP)**; the term was coined by **B. S. Meyer (1938)**.\n" +
        "- **Hypotonic:** a weak solution (strong solvent) with **low osmotic concentration**. **Hypertonic:** a strong solution (weak solvent) with **high osmotic concentration**. **Isotonic:** the same concentration inside and outside, so no net gain or loss of water.",
      table: {
        columns: ["Statement", "True or false"],
        rows: [
          { cells: ["Diffusion runs from higher to lower concentration", "True"] },
          { cells: ["Diffusion pressure is directly proportional to the number of diffusing particles", "True"], pyqExampleId: "832fa587-5e2c-4545-8d98-54def171fcd8" },
          { cells: ["DP of pure water is less than DP of water in a solution", "False: it is more"] },
          { cells: ["DPD is the difference between the DP of pure solvent and of solvent in a solution", "True"] },
          {
            cells: ["A hypotonic solution has a high osmotic concentration", "False: it has a low one"],
            noteAmber: "22 April 2026 Shift I: a hypotonic solution is NOT one with high osmotic concentration.",
            pyqExampleId: "99d9537a-0b43-44c3-b878-3d5ecf41f197",
          },
        ],
      },
      pyqExampleId: "e9226072-0895-415e-bb07-5af588e57942",
      selfCheckExample: {
        prompt: "Beaker P holds pure water and beaker Q holds a salt solution. In which is the diffusion pressure of water higher, and which one has a DPD?",
        steps: [
          "Pure water always has the higher diffusion pressure.",
          "DPD is the shortfall of a solution's water below pure water, so only the solution has one.",
        ],
        answer: "Diffusion pressure is higher in P; Q has the DPD.",
      },
      practiceSet: [
        { prompt: "Who coined the term DPD?", answer: "B. S. Meyer (1938)" },
        { prompt: "A strong solution with a weak solvent is called ...", answer: "Hypertonic" },
        { prompt: "What is the other name of DPD?", answer: "Suction pressure (SP)" },
        { prompt: "In an isotonic solution, does a cell gain or lose water?", answer: "Neither; there is no net gain or loss" },
      ],
      traps: [
        {
          title: "Directly, not inversely",
          body: "A statement 'diffusion pressure is **inversely** proportional to the number of diffusing particles' is false. More diffusing particles, more diffusion pressure.",
        },
        {
          title: "Pure water pushes hardest",
          body: "The statement 'DP of pure water is always **less** than in a solution' is a reversal. Pure water has the **highest** diffusion pressure.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cetbpw-dpd-relation",
      name: "DPD equals OP minus TP",
      intuition:
        "Osmotic pressure is the cell's pull for water; turgor pressure is the push back once the cell fills. The pull left over is the DPD. A limp cell pulls hardest; a fully swollen cell pulls not at all.",
      definition:
        "- **Osmotic pressure (OP):** the pressure that must be applied to a solution to stop solvent entering it across a semipermeable membrane.\n" +
        "- **Turgor pressure (TP):** the pressure of the swollen cell sap on the membrane and wall. The rigid wall presses back with an equal **wall pressure (WP)**, so TP = WP.\n" +
        "- **DPD = OP − TP** (or OP − WP).\n" +
        "- **Flaccid cell:** TP = 0, so **DPD = OP**.\n" +
        "- **Fully turgid cell:** TP = OP, so **DPD = 0**.\n" +
        "- A cell in a **hypotonic** solution takes in water, so its TP **rises** and its DPD falls.",
      formula: {
        label: "Diffusion pressure deficit of a cell",
        latex: "\\text{DPD} = \\text{OP}-\\text{TP}",
        symbols: [
          { symbol: "DPD", meaning: "diffusion pressure deficit (suction pressure)" },
          { symbol: "OP", meaning: "osmotic pressure of the cell sap" },
          { symbol: "TP", meaning: "turgor pressure, equal to wall pressure" },
        ],
      },
      authoredExample: {
        prompt: "A cell has an osmotic pressure of 14 bars and a turgor pressure of 5 bars. Find its DPD. What would its DPD be when it becomes fully turgid?",
        steps: [
          "DPD = OP − TP = 14 − 5 = 9 bars.",
          "When fully turgid, TP rises until it equals OP, that is 14 bars.",
          "Then DPD = 14 − 14 = 0.",
        ],
        answer: "9 bars now; 0 when fully turgid.",
      },
      pyqExampleId: "db2d9fd4-c172-4373-9899-16d788622623",
      selfCheckExample: {
        prompt: "A flaccid cell has an osmotic pressure of 11 bars. What are its turgor pressure and its DPD?",
        steps: ["A flaccid cell has no turgor, so TP = 0.", "DPD = OP − TP = 11 − 0 = 11 bars."],
        answer: "TP = 0 and DPD = 11 bars.",
      },
      practiceSet: [
        { prompt: "Cell X: OP 16 bars, TP 6 bars. What is its DPD?", answer: "10 bars" },
        { prompt: "Cell Y has OP 9 bars and DPD 2 bars. What is its TP?", answer: "7 bars" },
        { prompt: "In a fully turgid cell, what is the value of DPD?", answer: "Zero" },
        { prompt: "Which pressure, exerted by the wall, is equal and opposite to turgor pressure?", answer: "Wall pressure (WP)" },
      ],
      traps: [
        {
          title: "Turgid means TP equals OP, not exceeds it",
          body: "The option 'in a fully turgid cell TP > OP' is wrong. TP climbs only until it **equals** OP; then DPD is **zero**, not equal to OP.",
        },
        {
          title: "Hypotonic raises turgor",
          body: "A cell in a **hypotonic** (weaker) solution gains water, so its turgor pressure **increases**. 'Turgor decreases in hypotonic solution' is the reversal to avoid.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbpw-psi",
      name: "Water potential and the direction of flow",
      intuition:
        "Water potential is water's free energy, its ability to move. Pure water has the most and is set at zero; anything dissolved in it drags the value below zero. Water always rolls downhill, from the higher value to the lower one.",
      definition:
        "- The free energy per molecule of a substance is its **chemical potential**; the chemical potential of water is **water potential**, written **ψ** (psi), measured in bars, pascals or atmospheres.\n" +
        "- **Water potential of pure water is zero.** Adding any solute **lowers** it, so a solution's water potential is **negative**.\n" +
        "- The water potential of protoplasm is **equal to DPD but opposite in sign**. The old term **DPD (suction pressure)** is now replaced by **water potential**; **OP** is now **osmotic potential** and **TP** is now **pressure potential** (always positive).\n" +
        "- Water flows from **less negative** to **more negative** water potential, that is from high to low water potential.\n" +
        "- The **difference in water potential of neighbouring cells** decides the movement of water through plasmodesmata.",
      table: {
        columns: ["Old term", "New term", "Sign"],
        rows: [
          { cells: ["DPD (suction pressure)", "Water potential", "Negative (zero for pure water)"], pyqExampleId: "28624352-054e-45da-8988-7229d8275863" },
          { cells: ["Osmotic pressure", "Osmotic potential", "Negative"] },
          { cells: ["Turgor pressure", "Pressure potential", "Always positive"] },
        ],
        caption: "Water moves from the cell with the less negative water potential to the cell with the more negative one.",
      },
      pyqExampleId: "ed825ac4-87f9-4172-81a2-2870ffa85d2a",
      selfCheckExample: {
        prompt: "Cell A has a water potential of −4 bars and cell B, next to it, −9 bars. Which way does water move through the plasmodesmata?",
        steps: [
          "Water moves from the less negative to the more negative water potential.",
          "−4 is less negative than −9.",
        ],
        answer: "From A to B.",
      },
      practiceSet: [
        { prompt: "What is the water potential of pure water?", answer: "Zero" },
        { prompt: "Which Greek letter stands for water potential?", answer: "ψ (psi)" },
        { prompt: "Turgor pressure is now called ...", answer: "Pressure potential" },
        { prompt: "Cell P is at −7 bars and cell Q at −3 bars. Which cell receives water?", answer: "Cell P" },
      ],
      traps: [
        {
          title: "High to low, not low to high",
          body: "'Water always flows from a low water potential area to a higher one' is a reversal. Water goes from **high** (less negative) to **low** (more negative) water potential.",
        },
        {
          title: "Solute lowers, never raises",
          body: "Adding solute to pure water **decreases** its water potential below zero. 'Increased' and 'no change' are the tempting wrong options.",
        },
      ],
    },
  ],
};
