import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_GP_THERMODYNAMIC_NOTE: SubtopicNote = {
  subtopicName: "Thermodynamic Principles of Metallurgy",
  title: "Choosing a Reducing Agent: Ellingham Ideas and Thermite",
  oneLineDefinition:
    "A metal oxide is reduced only if ΔG of the reduction is negative: a metal whose oxide has the more negative ΔG°f (lower on the Ellingham diagram) reduces the oxide of a metal above it, which is why aluminium reduces Fe₂O₃ and Cr₂O₃ (thermite process).",
  whyItMatters:
    "1 question, a 2026 MCQ: the reducing agent in the thermite process.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcgp-thermite",
      name: "Ellingham diagram and the thermite reaction",
      intuition:
        "A reduction is a tug of war for oxygen. The element that binds oxygen more tightly, the one whose oxide has the more negative free energy of formation, wins and takes the oxygen away.",
      definition:
        "- Reduction works when \\(\\Delta G = \\Delta H - T\\Delta S\\) is **negative**.\n" +
        "- **Ellingham diagram:** ΔG° of oxide formation plotted against T; a metal lower on the diagram reduces the oxide of a metal above it.\n" +
        "- Carbon's line slopes downward (2C + O₂ → 2CO gains entropy), so at high temperature carbon reduces many oxides, such as ZnO and FeO.\n" +
        "- **Thermite process:** \\(\\text{Fe}_2\\text{O}_3 + 2\\text{Al} \\rightarrow \\text{Al}_2\\text{O}_3 + 2\\text{Fe}\\); so much heat that the iron melts (welding rails). Cr₂O₃ is reduced the same way.",
      table: {
        columns: ["Oxide", "Reducing agent", "Process"],
        rows: [
          { cells: ["Fe₂O₃ (blast furnace)", "C and CO", "Smelting"] },
          { cells: ["Fe₂O₃ or Cr₂O₃", "Al", "Thermite (aluminothermy)"] },
          { cells: ["ZnO", "C", "Smelting"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the thermite reaction used for?", answer: "Welding railway tracks and broken machine parts" },
        { prompt: "On an Ellingham diagram, which metal can reduce the oxide of another?", answer: "The one whose line lies lower" },
        { prompt: "Why does carbon become a better reducing agent at high temperature?", answer: "ΔG for forming CO falls as temperature rises" },
      ],
      pyqExampleId: "e9171471-9251-4ff8-b8ce-d60d30a1f2ec",
      traps: [
        {
          title: "Carbon in the thermite process",
          body: "The thermite reducing agent is ALUMINIUM. Carbon is the reducing agent in smelting.",
        },
      ],
    },
  ],
};
