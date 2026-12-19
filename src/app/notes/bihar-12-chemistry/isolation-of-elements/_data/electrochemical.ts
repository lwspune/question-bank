import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_GP_ELECTROCHEMICAL_NOTE: SubtopicNote = {
  subtopicName: "Electrochemical Principles of Metallurgy",
  title: "Electrolytic Extraction: Sodium, Aluminium and Cryolite",
  oneLineDefinition:
    "Very reactive metals (Na, Mg, Al) cannot be reduced by carbon and are got by electrolysis of their fused compounds; in aluminium extraction, cryolite lowers the melting point of alumina and makes the melt conduct.",
  whyItMatters:
    "4 questions: two from 2024 and one each from 2025 and 2026. A 2024 short answer asks why cryolite is used in extracting aluminium. The MCQs ask which metal is made by electrometallurgy (2024) and which metal is NOT made by electrolysis (2025 and 2026, iron both times).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcgp-electrolysis",
      name: "Which metals need electrolysis, and the role of cryolite",
      intuition:
        "Sodium, magnesium and aluminium hold oxygen so tightly that carbon cannot take it away. Only an electric current is strong enough to force the electrons back onto their ions.",
      definition:
        "- Metals high in the activity series (Na, K, Ca, Mg, Al) are obtained by **electrolysis of fused** compounds. Iron, zinc and lead are reduced by carbon.\n" +
        "- **Sodium:** electrolysis of fused NaCl (Down's cell).\n" +
        "- **Aluminium (Hall-Héroult):** purified Al₂O₃ dissolved in molten **cryolite Na₃AlF₆** (with some CaF₂); carbon anode and cathode; Al collects at the cathode, O₂ burns the anode to CO and CO₂.\n" +
        "- **Cryolite:** lowers the melting point from about 2323 K to about 1140 K and **raises the conductivity** of the melt.",
      table: {
        columns: ["Metal", "Extracted by"],
        rows: [
          { cells: ["Na", "Electrolysis of fused NaCl"] },
          { cells: ["Mg", "Electrolysis of fused MgCl₂"] },
          { cells: ["Al", "Electrolysis of Al₂O₃ in cryolite"] },
          { cells: ["Fe", "Reduction by coke and CO (blast furnace)"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is the carbon anode replaced from time to time in aluminium extraction?", answer: "Oxygen formed at it burns it away as CO and CO₂" },
        { prompt: "Why can sodium not be got by reducing Na₂O with carbon?", answer: "Sodium binds oxygen more strongly than carbon does" },
        { prompt: "What is the formula of cryolite?", answer: "Na₃AlF₆" },
      ],
      pyqExampleId: "5d167406-406f-4321-8ec7-0a5aa6782afd",
      traps: [
        {
          title: "Electrolysis of aqueous NaCl for sodium",
          body: "Aqueous NaCl gives hydrogen, not sodium, at the cathode. Sodium comes from FUSED NaCl.",
        },
        {
          title: "Iron among the electrolytic metals",
          body: "Iron is reduced by coke in a blast furnace. Na, Mg and Al are the ones made by electrolysis.",
        },
      ],
    },
  ],
};
