import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_HA_PHYSICAL_NOTE: SubtopicNote = {
  subtopicName: "Physical Properties",
  title: "Physical Properties: Dipole Moment, Boiling Point, Solubility",
  oneLineDefinition:
    "The C-X bond is polar, so most haloalkanes have a dipole moment, but a symmetric molecule such as CCl₄ has zero; boiling points rise with molar mass and fall with branching, and haloalkanes barely dissolve in water.",
  whyItMatters:
    "2 questions, both MCQs and both the same: which of CH₃Cl, CH₂Cl₂, CHCl₃ and CCl₄ has zero dipole moment (2023 and 2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcha-dipole",
      name: "Dipole moment and other physical properties",
      intuition:
        "Each C-Cl bond is a small dipole pointing towards chlorine. In CCl₄ four equal dipoles point to the corners of a regular tetrahedron and cancel exactly; take away even one chlorine and the cancellation fails.",
      definition:
        "- Halogen is more electronegative than carbon, so the C-X bond is polar.\n" +
        "- **Net dipole moment** depends on shape: CCl₄ (regular tetrahedron, four equal bonds) has **zero**; CH₃Cl, CH₂Cl₂ and CHCl₃ are polar.\n" +
        "- **Boiling point** rises with size of halogen (RF < RCl < RBr < RI) and falls with branching (more branching, smaller surface).\n" +
        "- **Solubility:** only slightly soluble in water (they cannot form strong hydrogen bonds with it), but soluble in organic solvents.\n" +
        "- **Density:** bromo and iodo compounds and CCl₄ are denser than water.",
      table: {
        columns: ["Compound", "Shape", "Net dipole moment"],
        rows: [
          { cells: ["CH₃Cl", "Distorted tetrahedron", "Not zero"] },
          { cells: ["CH₂Cl₂", "Distorted tetrahedron", "Not zero"] },
          { cells: ["CHCl₃", "Distorted tetrahedron", "Not zero"] },
          { cells: ["CCl₄", "Regular tetrahedron", "Zero"] },
        ],
      },
      practiceSet: [
        { prompt: "Which has the higher boiling point, 1-bromobutane or 2-bromo-2-methylpropane?", answer: "1-Bromobutane: it is unbranched, with a larger surface" },
        { prompt: "Why are haloalkanes only slightly soluble in water?", answer: "They cannot form hydrogen bonds with water strong enough to replace water's own" },
        { prompt: "Does CH₂Cl₂ have a dipole moment?", answer: "Yes: its bond dipoles do not cancel" },
      ],
      pyqExampleId: "938450ed-c81e-479d-8938-9e3b3782266f",
      traps: [
        {
          title: "Polar bonds mean a polar molecule",
          body: "CCl₄ has four polar C-Cl bonds but ZERO net dipole moment, because the symmetric tetrahedron cancels them.",
        },
      ],
    },
  ],
};
