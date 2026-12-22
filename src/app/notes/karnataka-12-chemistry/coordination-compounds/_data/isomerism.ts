import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_CC_ISOMERISM_NOTE: SubtopicNote = {
  subtopicName: "Isomerism in Coordination Compounds",
  title: "Isomerism: Structural, Geometrical and Optical",
  oneLineDefinition:
    "Isomers of a complex share one formula; structural isomers (linkage, coordination, ionisation, solvate) have different bonds, while stereoisomers (geometrical cis/trans or fac/mer, and optical) have the same bonds arranged differently in space.",
  whyItMatters:
    "5 questions. Each year a written answer asked you to draw or write isomers: cis and trans [CoCl₂(en)₂] in 2024, fac and mer [Co(NH₃)₃(NO₂)₃] in 2025, and the geometrical isomers of [MX₂(L-L)₂] with the optically inactive one in 2026. Part A asked which type is not structural (2025) and the colour of a linkage isomer (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kaccc-structural-types",
      name: "Structural isomerism and its four kinds",
      intuition:
        "Two complexes with the same formula can differ in WHAT is joined to WHAT, or only in WHERE things sit. If even one bond is different (a ligand swaps with a counter ion, or binds through another atom), the pair are structural isomers. If every bond is the same and only the arrangement in space changes, they are stereoisomers. Geometrical isomers fall in the second group.",
      definition:
        "- **Stereoisomers:** same formula and same bonds, different arrangement in space. Two kinds: geometrical and optical.\n" +
        "- **Structural isomers:** same formula, different bonds. Four kinds: linkage, coordination, ionisation and solvate.\n" +
        "- **Linkage isomerism** needs an ambidentate ligand. Jørgensen found [Co(NH₃)₅(NO₂)]Cl₂ in a red form (bound through O, written ONO) and a yellow form (bound through N, written NO₂).\n" +
        "- **Coordination isomerism** needs a complex cation AND a complex anion, so ligands can swap between the two metals.\n" +
        "- **Ionisation isomerism:** the counter ion is itself a possible ligand and swaps places with a ligand, so the two isomers give different ions in water.\n" +
        "- **Solvate (hydrate) isomerism:** a solvent molecule such as water is bound to the metal in one isomer and free in the crystal in the other.",
      table: {
        columns: ["Kind", "What changes", "Example pair"],
        rows: [
          { cells: ["Linkage", "Donor atom of an ambidentate ligand", "Red \\([\\text{Co}(\\text{NH}_3)_5(\\text{ONO})]\\text{Cl}_2\\) and yellow \\([\\text{Co}(\\text{NH}_3)_5(\\text{NO}_2)]\\text{Cl}_2\\)"] },
          { cells: ["Coordination", "Ligands swap between cation and anion", "\\([\\text{Co}(\\text{NH}_3)_6][\\text{Cr}(\\text{CN})_6]\\) and \\([\\text{Cr}(\\text{NH}_3)_6][\\text{Co}(\\text{CN})_6]\\)"] },
          { cells: ["Ionisation", "Counter ion swaps with a ligand", "\\([\\text{Co}(\\text{NH}_3)_5(\\text{SO}_4)]\\text{Br}\\) and \\([\\text{Co}(\\text{NH}_3)_5\\text{Br}]\\text{SO}_4\\)"] },
          { cells: ["Solvate (hydrate)", "Water bound to the metal or free in the crystal", "Violet \\([\\text{Cr}(\\text{H}_2\\text{O})_6]\\text{Cl}_3\\) and grey-green \\([\\text{Cr}(\\text{H}_2\\text{O})_5\\text{Cl}]\\text{Cl}_2\\cdot\\text{H}_2\\text{O}\\)"] },
          {
            cells: ["Geometrical (a stereoisomerism)", "Only the positions of the ligands in space", "cis and trans \\([\\text{Pt}(\\text{NH}_3)_2\\text{Cl}_2]\\)"],
            noteAmber: "Board 2025 asked which of four types is NOT structural isomerism: geometrical, because no bond changes.",
            pyqExampleId: "97d735fc-b8f2-4d77-952f-3aeb8227af04",
          },
        ],
      },
      practiceSet: [
        { prompt: "Name the isomerism shown by \\([\\text{Co}(\\text{en})_3][\\text{Cr}(\\text{C}_2\\text{O}_4)_3]\\) and \\([\\text{Cr}(\\text{en})_3][\\text{Co}(\\text{C}_2\\text{O}_4)_3]\\).", answer: "Coordination isomerism: the en and oxalate ligands have swapped metals" },
        { prompt: "Name the isomerism shown by \\([\\text{Cr}(\\text{H}_2\\text{O})_6]\\text{Cl}_3\\) and \\([\\text{Cr}(\\text{H}_2\\text{O})_4\\text{Cl}_2]\\text{Cl}\\cdot 2\\text{H}_2\\text{O}\\).", answer: "Solvate (hydrate) isomerism" },
        { prompt: "Name the two broad classes of isomerism in coordination compounds.", answer: "Stereoisomerism and structural isomerism" },
      ],
      pyqExampleId: "424c3fb3-0ad3-4707-bca4-20372eacf0aa",
      traps: [
        {
          title: "Swapping the two colours",
          body: "Bound through oxygen (nitrito-O) the cobalt pentaammine complex is RED; bound through nitrogen (nitrito-N) it is YELLOW. A hurried student picks orange, which is neither.",
        },
        {
          title: "Filing geometrical isomerism under structural",
          body: "Cis and trans isomers have exactly the same bonds, so they are stereoisomers. Linkage, coordination, ionisation and solvate are the structural kinds.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kaccc-cis-trans-fac-mer",
      name: "Geometrical and optical isomers of octahedral complexes",
      intuition:
        "Picture the octahedron as a metal with six arms: up, down and four round the middle. Two ligands of one kind can sit on neighbouring arms (cis, 90° apart) or on opposite arms (trans, 180° apart). Three of a kind can sit on one triangular face (fac) or run round a belt through the metal (mer). A didentate ligand is short, so it can only span two neighbouring arms. When the shape has no mirror plane, its mirror image will not fit on it, and the two forms are optical isomers.",
      definition:
        "- **[MX₂L₄] and [MX₂(L-L)₂]:** cis (X ligands 90° apart) and trans (X ligands 180° apart).\n" +
        "- **[Ma₃b₃]:** fac (three a on the corners of one face) and mer (three a round a meridian; two of them trans to each other).\n" +
        "- **Optical isomers (enantiomers):** mirror images that cannot be superimposed; they rotate plane polarised light right (d) or left (l). Common in octahedral complexes with didentate ligands.\n" +
        "- In **[MX₂(L-L)₂]** the trans isomer has a plane of symmetry and is optically inactive; the cis isomer has none and exists as a d and l pair.\n" +
        "- Tetrahedral complexes show no geometrical isomerism. A square planar [MX₂L₂] shows cis and trans.\n" +
        "- In a drawing, put the metal at the centre and label every ligand; state the angle (90° or 180°) for cis and trans.",
      formula: {
        label: "Angles between two ligands in an octahedron",
        latex: "\\text{cis} = 90^\\circ \\qquad \\text{trans} = 180^\\circ",
      },
      authoredExample: {
        prompt: "Describe the geometrical isomers of the octahedral ion \\([\\text{Cr}(\\text{NH}_3)_4\\text{Br}_2]^+\\) and say whether either of them is optically active.",
        steps: [
          "The ion is of the type \\([\\text{MX}_2\\text{L}_4]\\) with only unidentate ligands.",
          "cis isomer: the two \\(\\text{Br}^-\\) on neighbouring corners, \\(90^\\circ\\) apart; the four \\(\\text{NH}_3\\) take the other corners.",
          "trans isomer: the two \\(\\text{Br}^-\\) on opposite corners, \\(180^\\circ\\) apart, above and below the plane of the four \\(\\text{NH}_3\\).",
          "Each isomer has a mirror plane through the metal and both Br, so each is the same as its mirror image.",
        ],
        answer: "Two geometrical isomers, cis and trans; neither is optically active",
      },
      selfCheckExample: {
        prompt: "In the octahedral complex \\([\\text{Cr}(\\text{H}_2\\text{O})_3\\text{Cl}_3]\\), which isomer has two of its Cl ligands trans to each other?",
        steps: [
          "fac: the three Cl on one face are all cis (\\(90^\\circ\\)) to one another.",
          "mer: the three Cl run round a meridian, so the two end ones are \\(180^\\circ\\) apart.",
        ],
        answer: "The mer isomer",
      },
      practiceSet: [
        { prompt: "How many geometrical isomers does the octahedral ion \\([\\text{Co}(\\text{NH}_3)_5\\text{Cl}]^{2+}\\) have?", answer: "None: one Cl among five NH₃ can sit in only one kind of position" },
        { prompt: "Is \\([\\text{Co}(\\text{en})_3]^{3+}\\) optically active?", answer: "Yes: it exists as d and l forms, mirror images that cannot be superimposed" },
        { prompt: "What is the angle between two ligands that are cis to each other in an octahedral complex?", answer: "90°" },
      ],
      pyqExampleId: "09965ee2-acd8-46eb-9c8c-786697798011",
      traps: [
        {
          title: "Calling the trans form optically active",
          body: "In a bis(didentate) complex it is the CIS form that has optical isomers. The trans form has a mirror plane, so it is optically inactive. Name the inactive form when the question asks for it.",
        },
        {
          title: "Stretching a didentate ligand across the metal",
          body: "Ethane-1,2-diamine and oxalate are too short to reach opposite corners. Draw each one spanning two neighbouring (cis) positions in both isomers.",
        },
        {
          title: "Dropping the easy last part",
          body: "A drawing question often ends with a short extra part, such as the coordination number or an ambidentate ligand. That mark is easy: the coordination number of an octahedral complex is 6.",
        },
      ],
    },
  ],
};
