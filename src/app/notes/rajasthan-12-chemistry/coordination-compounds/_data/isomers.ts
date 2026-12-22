import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_CC_ISOMERS_NOTE: SubtopicNote = {
  subtopicName: "Isomerism in Coordination Compounds",
  title: "Geometrical Isomerism: cis and trans, fac and mer",
  oneLineDefinition:
    "Geometrical isomers of a heteroleptic complex carry the same ligands on the same metal but in different places: cis when like ligands sit side by side, trans when they sit opposite, and fac or mer for three like ligands in an octahedron.",
  whyItMatters:
    "1 question, a 2023 written answer: draw the two geometrical isomers of a square planar platinum complex with two water and two bromido ligands and name each arrangement. The marks go to two clear drawings, each labelled cis or trans.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjccc-cis-trans",
      name: "cis and trans isomers of square planar and octahedral complexes",
      intuition:
        "Picture the metal at the centre of a square, with a ligand at each corner. Two like ligands can share an edge of the square or sit at opposite corners, and these are two different compounds. An octahedron gives the same two choices. A tetrahedron does not, because every corner is next to every other corner.",
      definition:
        "- **Isomers** have the same formula but a different arrangement of atoms. Complexes show **stereoisomerism** (geometrical and optical) and **structural isomerism** (linkage, coordination, ionisation, solvate).\n" +
        "- **Geometrical isomerism** arises in heteroleptic complexes from the different possible arrangements of the ligands.\n" +
        "- **cis:** like ligands on adjacent positions, 90° apart. **trans:** like ligands on opposite positions, 180° apart.\n" +
        "- **Square planar [MX₂L₂]** gives cis and trans. **Square planar [MABXL]** gives three isomers, two cis and one trans.\n" +
        "- **Octahedral [MX₂L₄]** and **[MX₂(L-L)₂]** give cis and trans. **Octahedral [Ma₃b₃]** gives facial (fac, three like ligands on one face) and meridional (mer, three like ligands round a meridian).\n" +
        "- **Tetrahedral complexes** of unidentate ligands show no geometrical isomerism.\n" +
        "- To answer \"draw the isomers\", draw the square (or octahedron) twice, place the ligands, and label each drawing cis or trans.",
      table: {
        columns: ["Type", "Example", "Geometrical isomers"],
        rows: [
          { cells: ["Square planar MX₂L₂", "[Pt(NH₃)₂Cl₂]", "cis and trans"], noteAmber: "Board 2023 asked the two isomers of a square planar platinum complex of this type, with water and bromido ligands." },
          { cells: ["Square planar MABXL", "[Pt(NH₃)(Br)(Cl)(py)]", "Three: two cis, one trans"] },
          { cells: ["Octahedral MX₂L₄", "[Co(NH₃)₄Cl₂]⁺", "cis and trans"] },
          { cells: ["Octahedral MX₂(L-L)₂", "[CoCl₂(en)₂]⁺", "cis and trans"] },
          { cells: ["Octahedral Ma₃b₃", "[Co(NH₃)₃(NO₂)₃]", "fac and mer"] },
          { cells: ["Tetrahedral, unidentate ligands", "[Zn(NH₃)₂Cl₂]", "None"] },
        ],
      },
      practiceSet: [
        { prompt: "In trans-[Pd(NH₃)₂Cl₂], what is the angle between the two Cl atoms at palladium?", answer: "180°: the two Cl atoms sit at opposite corners of the square" },
        { prompt: "How many geometrical isomers does octahedral [Cr(NH₃)₃Cl₃] have? Name them.", answer: "Two: facial (fac) and meridional (mer)" },
        { prompt: "Why does tetrahedral [Zn(NH₃)₂Cl₂] show no cis and trans forms?", answer: "In a tetrahedron every position is next to every other one, so the two Cl atoms can only be arranged one way" },
      ],
      pyqExampleId: "8d2212dc-b6d0-4ad7-84f9-931a92ac205b",
      traps: [
        {
          title: "Drawings with no labels",
          body: "A board answer that draws two squares but does not write cis under one and trans under the other loses marks. Label each drawing and name which like ligands are side by side.",
        },
        {
          title: "Isomers looked for in a tetrahedral complex",
          body: "Check the shape first. A four-coordinate complex shows cis and trans only when it is square planar; a tetrahedral one has no geometrical isomers.",
        },
      ],
    },
  ],
};
