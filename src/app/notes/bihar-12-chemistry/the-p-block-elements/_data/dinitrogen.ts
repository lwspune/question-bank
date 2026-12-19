import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_PB_DINITROGEN_NOTE: SubtopicNote = {
  subtopicName: "Dinitrogen",
  title: "Dinitrogen: Why N₂ Is So Unreactive",
  oneLineDefinition:
    "Dinitrogen is held by a short, very strong triple bond (one σ, two π; about 941 kJ/mol), so it is inert at room temperature and reacts only at high temperature.",
  whyItMatters:
    "1 question, a 2025 short answer: why the nitrogen molecule is less reactive. Name the triple bond and its very high bond enthalpy.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcpb-n2",
      name: "The N≡N bond and its reactions",
      intuition:
        "Before N₂ can react, its triple bond has to be broken, and that costs a huge amount of energy. So at ordinary temperatures it simply sits there; only heat, a catalyst or lightning can make it react.",
      definition:
        "- N≡N: one σ and two π bonds; very short; bond enthalpy about **941.4 kJ/mol**.\n" +
        "- Inert at room temperature; at high temperature it combines with some metals (Li₃N, Mg₃N₂) and with O₂ (NO, about 2000 K, or lightning).\n" +
        "- With H₂ at 773 K, 200 atm, Fe catalyst: NH₃ (Haber's process).\n" +
        "- Lab preparation: heating NH₄Cl with NaNO₂: \\(\\text{NH}_4\\text{Cl} + \\text{NaNO}_2 \\rightarrow \\text{N}_2 + 2\\text{H}_2\\text{O} + \\text{NaCl}\\).",
      table: {
        columns: ["Reacts with", "Condition", "Product"],
        rows: [
          { cells: ["Mg", "Heat", "Mg₃N₂"] },
          { cells: ["O₂", "About 2000 K or lightning", "NO"] },
          { cells: ["H₂", "773 K, 200 atm, Fe", "NH₃"] },
        ],
      },
      practiceSet: [
        { prompt: "How many σ and π bonds are there in N₂?", answer: "One σ and two π" },
        { prompt: "How is dinitrogen made in the laboratory?", answer: "By heating ammonium chloride with sodium nitrite" },
        { prompt: "What does magnesium give when heated in nitrogen?", answer: "Magnesium nitride, Mg₃N₂" },
      ],
      pyqExampleId: "763d66d9-3725-416e-b4eb-1f68a0a388d8",
      traps: [
        {
          title: "Calling the N₂ bond a double bond",
          body: "N₂ has a TRIPLE bond. O₂ is the one with a double bond.",
        },
      ],
    },
  ],
};
