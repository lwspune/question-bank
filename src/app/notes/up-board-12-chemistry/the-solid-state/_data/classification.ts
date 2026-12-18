import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_SS_CLASSIFICATION_NOTE: SubtopicNote = {
  subtopicName: "Classification of Crystalline Solids",
  title: "Classification of Crystalline Solids",
  oneLineDefinition:
    "The four kinds of crystalline solid (molecular, ionic, metallic and covalent or network), the particles and forces in each, and the properties that tell them apart.",
  whyItMatters:
    "3 questions, all from the 2023 UP Board paper: classify seven solids as ionic, metallic or molecular, and two MCQs, one asking what kind of solid potassium sulphate is and one naming the solid that conducts and is ductile. All three are answered from one table: what the particles are and what holds them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcss-solid-types",
      name: "Molecular, ionic, metallic and covalent solids",
      intuition:
        "Ask two questions about any solid: what are its particles, and what holds them together? Molecules held by weak forces give soft, low-melting solids. Ions held by strong electrostatic attraction give hard, brittle, high-melting solids. Metal atoms in a sea of free electrons give conducting, malleable solids. Atoms joined by covalent bonds in an endless network give the hardest solids of all.",
      definition:
        "- **Molecular solids:** molecules held by dispersion (London), dipole-dipole or hydrogen-bond forces. Soft, low melting, insulators. Examples: I₂, P₄, P₄O₁₀, solid CO₂, ice, H₂, Ar.\n" +
        "- **Ionic solids:** cations and anions held by strong electrostatic (coulombic) forces. Hard and brittle, high melting; insulators as solids but conduct when molten or dissolved. Examples: NaCl, LiBr, K₂SO₄, (NH₄)₃PO₄.\n" +
        "- **Metallic solids:** positive metal ions in a sea of delocalised electrons. Good conductors of heat and electricity, malleable and ductile, lustrous. Examples: Fe, Cu, Rb and alloys such as brass.\n" +
        "- **Covalent or network solids:** atoms joined by covalent bonds throughout the crystal. Very hard (graphite is the soft exception), very high melting, insulators (graphite again conducts). Examples: diamond, SiO₂ (quartz), SiC.\n" +
        "- A compound ion such as NH₄⁺ or SO₄²⁻ still makes an **ionic** solid; an oxide made of discrete molecules such as P₄O₁₀ is **molecular**.",
      table: {
        columns: ["Type", "Particles and force", "Properties", "Examples"],
        rows: [
          { cells: ["Molecular", "Molecules; dispersion, dipole or hydrogen-bond forces", "Soft, low melting, insulators", "I₂, P₄, P₄O₁₀, ice, solid CO₂"] },
          {
            cells: ["Ionic", "Ions; electrostatic attraction", "Hard, brittle, high melting; conduct only when molten or in solution", "NaCl, LiBr, K₂SO₄, (NH₄)₃PO₄"],
            pyqExampleId: "ba3a2c47-4dd2-4db8-8e5f-57d3143d4bc3",
            noteAmber: "UP Board 2023 MCQ: potassium sulphate is an ionic solid.",
          },
          {
            cells: ["Metallic", "Metal ions in a sea of delocalised electrons", "Conduct, malleable, ductile, lustrous", "Fe, Cu, Rb, brass"],
            pyqExampleId: "f7e96aa1-2fa4-430d-aecf-aa753d2848bc",
            noteAmber: "UP Board 2023 MCQ: the conducting, ductile solid is a metallic solid.",
          },
          { cells: ["Covalent (network)", "Atoms; covalent bonds through the whole crystal", "Very hard, very high melting, insulators", "Diamond, quartz, SiC"] },
        ],
      },
      practiceSet: [
        { prompt: "Classify as ionic, metallic, molecular or covalent: SiC, Zn, CO₂(s), KNO₃.", answer: "SiC covalent, Zn metallic, CO₂ molecular, KNO₃ ionic" },
        { prompt: "Why does an ionic solid conduct electricity when molten but not as a solid?", answer: "In the solid the ions are fixed in place; when molten they are free to move" },
        { prompt: "Which kind of solid is graphite, and why is it unusual in that group?", answer: "Covalent (network); unlike other covalent solids it is soft and conducts electricity" },
      ],
      pyqExampleId: "26afc963-91ca-4e8c-b9d0-00d6e313b485",
      traps: [
        {
          title: "Brass is not a compound",
          body: "Brass is an alloy of copper and zinc, so it is a metallic solid. Do not call it ionic because it has two elements.",
        },
        {
          title: "P₄O₁₀ looks like a network",
          body: "Tetraphosphorus decaoxide is made of separate P₄O₁₀ molecules, so it is a molecular solid, like P₄ and I₂.",
        },
      ],
    },
  ],
};
