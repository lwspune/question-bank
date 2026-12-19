import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_PB_AMMONIA_NOTE: SubtopicNote = {
  subtopicName: "Ammonia",
  title: "Ammonia: Haber's Process, Drying and Reaction with CuSO₄",
  oneLineDefinition:
    "Ammonia is made by Haber's process (N₂ + 3H₂, about 200 atm and 700 K, iron catalyst with Mo promoter); being basic it is dried over quicklime, and with CuSO₄ solution it gives a deep blue [Cu(NH₃)₄]²⁺ solution.",
  whyItMatters:
    "3 questions: one each from 2023, 2024 and 2025. A 2024 long answer asks the principle of Haber's process and ammonia's reaction with CuSO₄. The MCQs ask the Haber catalyst (2023) and which substance dries ammonia (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcpb-haber",
      name: "Haber's process and properties of ammonia",
      intuition:
        "The reaction makes fewer gas molecules and gives out heat, so Le Chatelier says high pressure and low temperature help. Too low a temperature is too slow, so a middle temperature and an iron catalyst are the compromise.",
      definition:
        "- \\(\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g)\\), ΔH = -46.1 kJ/mol per mole of NH₃.\n" +
        "- Conditions: high pressure (about 200 atm), about 700 K, catalyst **finely divided iron** with **molybdenum** (or K₂O and Al₂O₃) as promoter; NH₃ is liquefied and removed.\n" +
        "- **Drying:** ammonia is basic, so it is dried over **quicklime (CaO)**. P₄O₁₀ and conc. H₂SO₄ are acidic and react with it; CaCl₂ absorbs it (CaCl₂·8NH₃).\n" +
        "- **With CuSO₄:** a pale blue Cu(OH)₂ precipitate, which dissolves in excess ammonia to a **deep blue** solution: \\(\\text{Cu}^{2+} + 4\\text{NH}_3 \\rightarrow [\\text{Cu(NH}_3)_4]^{2+}\\).",
      table: {
        columns: ["Factor", "Choice", "Why"],
        rows: [
          { cells: ["Pressure", "About 200 atm", "Fewer gas moles on the product side"] },
          { cells: ["Temperature", "About 700 K", "Fair yield at a fair rate"] },
          { cells: ["Catalyst", "Fe, Mo as promoter", "Speeds up reaching equilibrium"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is a very low temperature not used in Haber's process?", answer: "The reaction would be too slow" },
        { prompt: "What colour is the solution when excess ammonia is added to CuSO₄?", answer: "Deep blue" },
        { prompt: "Why can conc. H₂SO₄ not dry ammonia?", answer: "It is an acid and reacts with ammonia" },
      ],
      pyqExampleId: "7577b6aa-e768-4ad0-b383-f4f171a829f7",
      traps: [
        {
          title: "Drying ammonia with an acidic agent",
          body: "Ammonia is a base: P₄O₁₀ and conc. H₂SO₄ react with it, and CaCl₂ absorbs it. Only quicklime (CaO) dries it.",
        },
        {
          title: "Molybdenum or platinum as the Haber catalyst",
          body: "The catalyst is finely divided IRON. Molybdenum is its promoter; platinum is the Ostwald catalyst.",
        },
      ],
    },
  ],
};
