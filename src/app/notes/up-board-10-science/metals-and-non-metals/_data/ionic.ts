import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_MN_IONIC_NOTE: SubtopicNote = {
  subtopicName: "Ionic Compounds and their Properties",
  title: "Ionic Compounds: Formation by Electron Transfer",
  oneLineDefinition:
    "A metal gives electrons to a non-metal, the two become oppositely charged ions, and their attraction holds an ionic compound together, giving it its typical properties.",
  whyItMatters:
    "1 question: a short note on the formation of compounds by electron transfer (2026). It is the one way this chapter tests atomic structure, so learn the sodium chloride example with electron arrangements.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utsmn-ionic",
      name: "Formation of ionic compounds and their properties",
      intuition:
        "Sodium has one electron more than a stable noble-gas arrangement; chlorine has one electron fewer. Sodium hands its extra electron to chlorine. Now both are stable, but sodium is positive and chlorine negative, and opposite charges pull hard on each other. That pull is the ionic bond.",
      definition:
        "- **Ionic (electrovalent) compound:** formed by the transfer of electrons from a metal to a non-metal.\n" +
        "- The metal atom loses electrons and becomes a positive ion (cation); the non-metal atom gains them and becomes a negative ion (anion). Both reach a noble-gas arrangement.\n" +
        "- The strong attraction between the oppositely charged ions is the **ionic bond**.\n" +
        "- **Properties:** hard, brittle solids; high melting and boiling points (much energy is needed to break the strong attraction); soluble in water but not in kerosene or petrol; conduct electricity when molten or dissolved, because the ions can then move, but not as solids.",
      formula: {
        label: "Sodium chloride",
        latex: "\\text{Na} \\rightarrow \\text{Na}^+ + e^-;\\quad \\text{Cl} + e^- \\rightarrow \\text{Cl}^-;\\quad \\text{Na}^+ + \\text{Cl}^- \\rightarrow \\text{NaCl}",
      },
      authoredExample: {
        prompt: "Show the formation of magnesium oxide by electron transfer. Magnesium is 2, 8, 2 and oxygen is 2, 6.",
        steps: [
          "Magnesium loses its two outer electrons: \\(\\text{Mg} \\rightarrow \\text{Mg}^{2+} + 2e^-\\) (now 2, 8).",
          "Oxygen gains two electrons: \\(\\text{O} + 2e^- \\rightarrow \\text{O}^{2-}\\) (now 2, 8).",
          "The ions attract: \\(\\text{Mg}^{2+} + \\text{O}^{2-} \\rightarrow \\text{MgO}\\). Both ions have the neon arrangement.",
        ],
        answer: "Mg gives 2 electrons to O; Mg²⁺ and O²⁻ form MgO",
      },
      practiceSet: [
        { prompt: "Why does solid sodium chloride not conduct electricity, though its solution does?", answer: "In the solid the ions are fixed in place; in solution they are free to move" },
        { prompt: "Why do ionic compounds have high melting points?", answer: "A lot of energy is needed to overcome the strong attraction between the ions" },
        { prompt: "Write the electron arrangements of Na⁺ and Cl⁻.", answer: "Na⁺: 2, 8; Cl⁻: 2, 8, 8" },
      ],
      pyqExampleId: "72cdd860-834a-4f5e-942e-b70e2c9224d8",
      traps: [
        {
          title: "Electrons going the wrong way",
          body: "The METAL loses electrons and the non-metal gains them. Writing Cl → Cl⁺ is the commonest slip.",
        },
        {
          title: "A note with no example",
          body: "\"Formation by electron transfer\" needs an example with electron arrangements, such as sodium (2, 8, 1) giving one electron to chlorine (2, 8, 7).",
        },
      ],
    },
  ],
};
