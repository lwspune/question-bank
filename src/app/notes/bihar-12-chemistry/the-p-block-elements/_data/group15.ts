import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_PB_GROUP15_NOTE: SubtopicNote = {
  subtopicName: "Group 15 Elements",
  title: "Group 15: Configuration, Hydrides, Oxides and Covalency",
  oneLineDefinition:
    "Group 15 (N, P, As, Sb, Bi) has the valence configuration ns²np³; basic strength of the hydrides and acidity of the oxides both fall down the group; nitrogen has no d orbitals, so its covalency stops at 4 while phosphorus can form five bonds.",
  whyItMatters:
    "5 questions: one from 2024, three from 2025 and one from 2026. A 2025 short answer asks why PCl₅ exists but the nitrogen pentachloride does not. The MCQs ask which element is 1s² 2s² 2p³ (2024), the strongest base among the hydrides and the maximum covalency of nitrogen (2025), and the most acidic pentoxide (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcpb-g15-trends",
      name: "Trends in hydrides and oxides",
      intuition:
        "Going down the group the atom grows. A bigger atom spreads its lone pair thinly, so its hydride is a weaker base; it is also more metallic, so its oxide is less acidic.",
      definition:
        "- Valence shell **ns²np³**; nitrogen is 1s² 2s² 2p³ (three half-filled 2p orbitals).\n" +
        "- **Hydrides:** NH₃ > PH₃ > AsH₃ > SbH₃ in basic strength (lone pair less available down the group). Thermal stability falls the same way.\n" +
        "- **Oxides (same oxidation state):** acidity falls down the group: N₂O₅ > P₂O₅ > As₂O₅ > Sb₂O₅. Bi₂O₃ is basic.\n" +
        "- Metallic character rises: N, P non-metals; As, Sb metalloids; Bi a metal.",
      table: {
        columns: ["Property", "Trend down the group"],
        rows: [
          { cells: ["Basic strength of hydrides", "NH₃ > PH₃ > AsH₃ > SbH₃"] },
          { cells: ["Acidity of +5 oxides", "N₂O₅ > P₂O₅ > As₂O₅ > Sb₂O₅"] },
          { cells: ["Metallic character", "Increases"] },
        ],
      },
      practiceSet: [
        { prompt: "Which group 15 hydride is the least basic: NH₃, PH₃ or BiH₃?", answer: "BiH₃" },
        { prompt: "Is Bi₂O₃ acidic or basic?", answer: "Basic" },
        { prompt: "What is the valence shell configuration of phosphorus?", answer: "3s² 3p³" },
      ],
      pyqExampleId: "e5110db2-411a-4bd4-b49b-421d03360859",
      traps: [
        {
          title: "Basicity rising down the group",
          body: "Basic strength of the hydrides FALLS down the group: NH₃ is the strongest base, not SbH₃.",
        },
        {
          title: "P₂O₅ as the most acidic",
          body: "Acidity falls down the group, so N₂O₅, at the top, is more acidic than P₂O₅.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcpb-g15-covalency",
      name: "Why nitrogen stops at four bonds",
      intuition:
        "Nitrogen has only four valence orbitals (2s and three 2p), so it can never hold more than four bonds. Phosphorus has empty 3d orbitals next door and can open them up to make five.",
      definition:
        "- Nitrogen: **no d orbitals** in its valence shell; maximum covalency **4** (as in NH₄⁺: three bonds plus one coordinate bond).\n" +
        "- Phosphorus: one 3s electron can move to a 3d orbital, giving 5 unpaired electrons and **sp³d** hybridisation: PCl₅ exists.\n" +
        "- So NCl₃ and PCl₃ both exist, but only phosphorus forms a pentachloride; NCl₅ is unknown.\n" +
        "- Nitrogen also forms strong pπ-pπ multiple bonds (N≡N), which P and below do not.",
      table: {
        columns: ["Element", "d orbitals in valence shell?", "Maximum covalency", "Pentachloride?"],
        rows: [
          { cells: ["N", "No", "4", "No (NCl₅ unknown)"] },
          { cells: ["P", "Yes (3d)", "6", "Yes (PCl₅)"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the hybridisation of P in PCl₅?", answer: "sp³d" },
        { prompt: "Which ion shows nitrogen's maximum covalency?", answer: "NH₄⁺" },
        { prompt: "Why does nitrogen exist as N₂ while phosphorus exists as P₄?", answer: "N forms strong pπ-pπ triple bonds; P does not" },
      ],
      pyqExampleId: "ed792d7a-9d70-4e6d-a352-650308637e4a",
      traps: [
        {
          title: "Maximum covalency 5 for nitrogen",
          body: "Nitrogen has no d orbitals, so it cannot form five bonds: its maximum covalency is 4.",
        },
      ],
    },
  ],
};
