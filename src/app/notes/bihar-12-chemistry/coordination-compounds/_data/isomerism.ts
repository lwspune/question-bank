import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_CC_ISOMERISM_NOTE: SubtopicNote = {
  subtopicName: "Isomerism in Coordination Compounds",
  title: "Isomerism in Complexes: Ionisation, Linkage and Geometrical",
  oneLineDefinition:
    "Complexes with the same formula can differ in which ion is inside the bracket (ionisation isomers), in which atom of an ambidentate ligand binds (linkage isomers), or in how ligands are arranged in space (cis and trans geometrical isomers).",
  whyItMatters:
    "2 questions, both MCQs: which ligand cannot show linkage isomerism (2025), and how [Co(NH₃)₅Br]SO₄ and [Co(NH₃)₅SO₄]Br are related (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhccc-isomers",
      name: "Kinds of isomerism in complexes",
      intuition:
        "Same atoms, different arrangement. Swap an ion between inside and outside the bracket, flip how a ligand holds on, or move ligands round the metal, and you get a different compound with different properties.",
      definition:
        "- **Ionisation isomers:** an ion inside the coordination sphere changes place with a counter ion outside; they give different ions in water.\n" +
        "- **Linkage isomers:** an ambidentate ligand binds through different atoms: nitrito-N (-NO₂) and nitrito-O (-ONO), thiocyanato-S and -N.\n" +
        "- **Coordination isomers:** ligands are exchanged between a complex cation and a complex anion.\n" +
        "- **Hydrate (solvate) isomers:** water inside the sphere changes place with water of crystallisation.\n" +
        "- **Geometrical isomers:** cis (like ligands side by side) and trans (opposite); found in square planar MA₂B₂ and octahedral MA₄B₂.",
      table: {
        columns: ["Isomerism", "Pair", "How they differ"],
        rows: [
          { cells: ["Ionisation", "[Co(NH₃)₅Cl]SO₄ and [Co(NH₃)₅SO₄]Cl", "SO₄²⁻ or Cl⁻ given in water"] },
          { cells: ["Linkage", "[Co(NH₃)₅(NO₂)]Cl₂ and [Co(NH₃)₅(ONO)]Cl₂", "Bound through N or O"] },
          { cells: ["Coordination", "[Co(NH₃)₆][Cr(CN)₆] and [Cr(NH₃)₆][Co(CN)₆]", "Metals swap ligands"] },
          { cells: ["Geometrical", "cis and trans [Pt(NH₃)₂Cl₂]", "Arrangement in space"] },
        ],
      },
      practiceSet: [
        { prompt: "Which ligand can show linkage isomerism: SCN⁻ or H₂O?", answer: "SCN⁻ (it can bind through S or N)" },
        { prompt: "How can ionisation isomers be told apart in the laboratory?", answer: "By the ions they give in water: one gives a precipitate with BaCl₂ (sulphate), the other with AgNO₃" },
        { prompt: "Name the isomerism shown by cis and trans [Pt(NH₃)₂Cl₂].", answer: "Geometrical isomerism" },
      ],
      pyqExampleId: "35a3649d-f558-457a-bee5-2399bcc95b94",
      traps: [
        {
          title: "NH₃ as ambidentate",
          body: "NH₃ has only one donor atom, N, so it cannot give linkage isomers. NO₂⁻, SCN⁻ and CN⁻ can.",
        },
        {
          title: "Ionisation isomers called linkage isomers",
          body: "If an ION swaps between inside and outside the bracket, they are IONISATION isomers. Linkage isomers keep the same ions.",
        },
      ],
    },
  ],
};
