import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_SS_CLASSIFICATION_NOTE: SubtopicNote = {
  subtopicName: "Classification of Crystalline Solids",
  title: "Molecular, Ionic, Metallic and Covalent Solids",
  oneLineDefinition:
    "Crystalline solids are of four kinds by the particles and forces holding them: molecular (weak intermolecular forces), ionic (ions, electrostatic forces), metallic (ions in a sea of electrons) and covalent or network solids (atoms joined by covalent bonds throughout).",
  whyItMatters:
    "4 questions: one from 2023, two from 2024 and one from 2026. A 2026 long answer asks the types of crystals, a 2024 short answer asks what network solids are, and two MCQs ask what kind of solid diamond is (2023 and 2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcss-solid-types",
      name: "The four kinds of crystalline solid",
      intuition:
        "Ask what sits at each point of the crystal and what holds it there. Weak forces between molecules give soft, low-melting solids; covalent bonds running through the whole crystal give the hardest solids known.",
      definition:
        "- **Molecular:** molecules held by dispersion forces (I₂, CH₄), dipole forces (solid HCl, SO₂) or hydrogen bonds (ice). Soft, low melting, insulators.\n" +
        "- **Ionic:** ions held by electrostatic forces (NaCl, MgO). Hard, brittle, high melting; conduct only when molten or dissolved.\n" +
        "- **Metallic:** positive ions in a sea of delocalised electrons (Fe, Cu). Malleable, ductile, lustrous, good conductors.\n" +
        "- **Covalent or network:** atoms joined by covalent bonds in one giant network (**diamond**, quartz SiO₂, SiC). Very hard, very high melting, insulators; **graphite** conducts because of its free electrons.",
      table: {
        columns: ["Type", "Particles", "Force", "Example"],
        rows: [
          { cells: ["Molecular", "Molecules", "Dispersion, dipole, H-bond", "I₂, ice"] },
          { cells: ["Ionic", "Ions", "Electrostatic", "NaCl, MgO"] },
          { cells: ["Metallic", "Metal ions + electrons", "Metallic bond", "Cu, Fe"] },
          { cells: ["Covalent (network)", "Atoms", "Covalent bonds", "Diamond, SiO₂, SiC"] },
        ],
      },
      practiceSet: [
        { prompt: "What kind of solid is ice?", answer: "A molecular solid held by hydrogen bonds" },
        { prompt: "Why does an ionic solid conduct when molten but not as a solid?", answer: "Its ions are fixed in the solid and free to move in the melt" },
        { prompt: "Which network solid conducts electricity?", answer: "Graphite" },
      ],
      pyqExampleId: "586a0cc6-a5a9-40cd-9f4f-11ae45d5b11b",
      traps: [
        {
          title: "Diamond as a molecular crystal",
          body: "Diamond is one giant network of covalent bonds: a COVALENT crystal, not a molecular one.",
        },
        {
          title: "Every covalent solid as an insulator",
          body: "Graphite is a covalent (network) solid that DOES conduct, because one electron per carbon is free to move.",
        },
      ],
    },
  ],
};
