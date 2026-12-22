import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_CC_ISOMERS_NOTE: SubtopicNote = {
  subtopicName: "Isomerism in Coordination Compounds",
  title: "Isomerism in Complexes: Structural and Geometrical",
  oneLineDefinition:
    "Structural isomers of a complex differ in which groups are bonded to the metal (ionisation, hydrate, linkage and coordination isomers); geometrical isomers have the same bonds but a different arrangement of ligands in space (cis and trans, fac and mer).",
  whyItMatters:
    "5 questions: one from 2023, two from 2024 and two from 2026. Written answers define hydrate isomerism (2023) and ionisation isomerism (2024) with an example, list three types of structural isomerism with examples (2026), and explain why a tetrahedral complex shows no geometrical isomerism (2026). A 2024 MCQ asks the isomerism between two cobalt ammine complexes that swap sulphate and chloride.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpccc-structural",
      name: "Four kinds of structural isomerism",
      intuition:
        "Structural isomers have the same formula but the bonds to the metal are different. Ask what has moved: an ion between inside and outside the bracket, water between the metal and the crystal, the donor atom of one ligand, or ligands between two metals.",
      definition:
        "- **Ionisation isomerism:** the counter ion is itself a possible ligand and swaps places with a ligand inside the bracket. The isomers give different ions in water.\n" +
        "- **Solvate (hydrate) isomerism:** a solvent molecule (water, for hydrate isomers) is bonded to the metal in one isomer and is free in the crystal lattice in the other.\n" +
        "- **Linkage isomerism:** an ambidentate ligand binds through a different donor atom, as NO₂⁻ through N or through O.\n" +
        "- **Coordination isomerism:** ligands are exchanged between the cationic and the anionic complex of two different metals.\n" +
        "- Geometrical and optical isomerism are **stereoisomerism**, not structural isomerism.",
      table: {
        columns: ["Kind", "An isomer pair", "How to tell them apart"],
        rows: [
          { cells: ["Ionisation", "[Pt(NH₃)₄Cl₂]Br₂ and [Pt(NH₃)₄Br₂]Cl₂", "One gives Br⁻ in water, the other Cl⁻ (AgNO₃ gives a pale yellow or a white precipitate)"], noteAmber: "Board 2024 asked ionisation isomerism twice: a definition and an MCQ." },
          { cells: ["Hydrate", "[Cr(H₂O)₆]Cl₃ (violet) and [Cr(H₂O)₅Cl]Cl₂·H₂O (grey-green)", "Different colour and a different number of free Cl⁻"], noteAmber: "Board 2023 asked hydrate isomerism with an example." },
          { cells: ["Linkage", "[Co(NH₃)₅(SCN)]²⁺ and [Co(NH₃)₅(NCS)]²⁺", "Thiocyanate bound through S or through N"] },
          { cells: ["Coordination", "[Cu(NH₃)₄][PtCl₄] and [Pt(NH₃)₄][CuCl₄]", "Ammonia and chloride swap between the two metals"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the isomerism between [Co(NH₃)₅(NO₃)]SO₄ and [Co(NH₃)₅(SO₄)]NO₃.", answer: "Ionisation isomerism" },
        { prompt: "Which of NH₃, NO₂⁻ and H₂O can give linkage isomers?", answer: "NO₂⁻, the only ambidentate one" },
        { prompt: "What kind of complex salt is needed for coordination isomerism?", answer: "One in which both the cation and the anion are complexes, of two different metals" },
      ],
      pyqExampleId: "041d6035-30d8-4d49-b62c-336a4c801897",
      traps: [
        {
          title: "Geometrical isomerism listed as structural",
          body: "When a question asks for structural isomerism, cis and trans earn no mark. Give ionisation, hydrate, linkage or coordination, each with a pair of formulas.",
        },
        {
          title: "Hydrate and ionisation isomers mixed up",
          body: "If WATER moves between the metal and the crystal it is hydrate isomerism. If an ION moves between inside and outside the bracket it is ionisation isomerism.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpccc-cis-trans",
      name: "Geometrical isomerism and which shapes show it",
      intuition:
        "Geometrical isomers have the same ligands on the same metal but placed differently. That needs two kinds of position, side by side and opposite. A square or an octahedron has both. In a tetrahedron every corner touches every other corner, so there is only one way to place two ligands.",
      definition:
        "- **Geometrical isomerism** arises in heteroleptic complexes from different possible arrangements of the ligands.\n" +
        "- **cis:** like ligands on adjacent positions. **trans:** like ligands opposite each other.\n" +
        "- **Square planar [MX₂L₂]** shows cis and trans. **Octahedral [MX₂L₄]** and **[MX₂(L-L)₂]** (L-L a didentate ligand such as en) show cis and trans.\n" +
        "- **Octahedral [Ma₃b₃]**: fac (three like donor atoms on one face) and mer (round the meridian).\n" +
        "- **Tetrahedral complexes of unidentate ligands show no geometrical isomerism:** the relative positions of the ligands are the same whichever way they are placed.",
      table: {
        columns: ["Complex type", "Example", "Geometrical isomers"],
        rows: [
          { cells: ["Square planar MX₂L₂", "[Pd(NH₃)₂Cl₂]", "cis and trans"] },
          { cells: ["Octahedral MX₂L₄", "[Co(NH₃)₄Cl₂]⁺", "cis and trans"] },
          { cells: ["Octahedral Ma₃b₃", "[Co(NH₃)₃(NO₂)₃]", "fac and mer"] },
          { cells: ["Tetrahedral, unidentate ligands", "[Zn(NH₃)₂Cl₂]", "None"], noteAmber: "Board 2026 asked why the tetrahedral case has none." },
        ],
      },
      practiceSet: [
        { prompt: "Does square planar [Pt(NH₃)₂Br₂] show geometrical isomerism?", answer: "Yes: cis (the two Br side by side) and trans (opposite)" },
        { prompt: "Name the two geometrical isomers of an octahedral complex of type Ma₃b₃.", answer: "Facial (fac) and meridional (mer)" },
      ],
      pyqExampleId: "0da6663b-445f-4e3f-951c-062d5b4c89f3",
      traps: [
        {
          title: "Every four-coordinate complex treated alike",
          body: "Square planar complexes of four ligands can show cis and trans; tetrahedral ones cannot. Decide the shape before answering.",
        },
      ],
    },
  ],
};
