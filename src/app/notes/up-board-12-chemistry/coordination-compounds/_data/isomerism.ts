import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_CC_ISOMERISM_NOTE: SubtopicNote = {
  subtopicName: "Isomerism in Coordination Compounds",
  title: "Isomerism in Complexes: Ionisation, Linkage, Coordination, Geometrical and Optical",
  oneLineDefinition:
    "Structural isomers that differ in their bonds (ionisation, solvate, linkage and coordination) and stereoisomers that differ only in arrangement in space (cis and trans, fac and mer, d and l forms).",
  whyItMatters:
    "12 questions, all from UP Board papers of 2024 to 2026, half of them in 2026. The paper asks ionisation isomers such as [Co(NH₃)₅Cl]SO₄ and [Co(NH₃)₅SO₄]Cl and the tests that tell them apart (2024, 2025, 2026), linkage and coordination isomerism with examples (2024, 2026), the cis and trans structures of [Fe(NH₃)₂(CN)₄]⁻ (2024, 2025, 2026), and stereoisomerism with examples as a 5-mark OR question (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upccc-ionisation",
      name: "Ionisation and solvate isomerism, and the tests that prove them",
      intuition:
        "Two groups swap places across the bracket: a ligand comes out to become the free counter ion, and the old counter ion goes in as a ligand. On paper the formula is the same, but different ions come out in water, so a simple precipitation test tells the two apart.",
      definition:
        "- **Ionisation isomerism** arises when the counter ion of a complex salt can itself act as a ligand and change places with a ligand inside. The isomers give **different ions in solution**.\n" +
        "- Example: \\([\\text{Co}(\\text{NH}_3)_5(\\text{SO}_4)]\\text{Br}\\) and \\([\\text{Co}(\\text{NH}_3)_5\\text{Br}]\\text{SO}_4\\).\n" +
        "- **Tests:** free \\(\\text{SO}_4^{2-}\\) gives a white precipitate of \\(\\text{BaSO}_4\\) with \\(\\text{BaCl}_2\\) solution; free \\(\\text{Cl}^{-}\\) gives a white precipitate of AgCl and free \\(\\text{Br}^{-}\\) a pale yellow precipitate of AgBr with \\(\\text{AgNO}_3\\).\n" +
        "- **Solvate isomerism** is the same idea with the solvent; with water it is called **hydrate isomerism**. Water is a ligand in one isomer and water of crystallisation in the other: \\([\\text{Cr}(\\text{H}_2\\text{O})_6]\\text{Cl}_3\\) (violet) and \\([\\text{Cr}(\\text{H}_2\\text{O})_5\\text{Cl}]\\text{Cl}_2\\cdot\\text{H}_2\\text{O}\\) (grey-green).\n" +
        "- **A 'prove it' answer** writes the ionisation equation of each isomer, then one test, giving the result for both: a precipitate with one, none with the other.",
      authoredExample: {
        prompt: "Write the ionisation isomer of \\([\\text{Pt}(\\text{NH}_3)_4\\text{Cl}_2]\\text{Br}_2\\) and name a reagent whose result differs for the two.",
        steps: [
          "Swap the two chlorido ligands with the two bromide counter ions: \\([\\text{Pt}(\\text{NH}_3)_4\\text{Br}_2]\\text{Cl}_2\\). Platinum is +4 in both.",
          "\\([\\text{Pt}(\\text{NH}_3)_4\\text{Cl}_2]\\text{Br}_2 \\rightarrow [\\text{Pt}(\\text{NH}_3)_4\\text{Cl}_2]^{2+} + 2\\text{Br}^{-}\\): with \\(\\text{AgNO}_3\\) it gives a pale yellow precipitate of AgBr.",
          "\\([\\text{Pt}(\\text{NH}_3)_4\\text{Br}_2]\\text{Cl}_2 \\rightarrow [\\text{Pt}(\\text{NH}_3)_4\\text{Br}_2]^{2+} + 2\\text{Cl}^{-}\\): with \\(\\text{AgNO}_3\\) it gives a white precipitate of AgCl.",
        ],
        answer: "\\([\\text{Pt}(\\text{NH}_3)_4\\text{Br}_2]\\text{Cl}_2\\); silver nitrate gives pale yellow AgBr with the first and white AgCl with the second",
      },
      selfCheckExample: {
        prompt: "Which type of isomerism is shown by \\([\\text{Co}(\\text{NH}_3)_5(\\text{NO}_3)]\\text{SO}_4\\) and \\([\\text{Co}(\\text{NH}_3)_5(\\text{SO}_4)]\\text{NO}_3\\)? Name a reagent that tells them apart.",
        steps: [
          "Nitrate and sulphate change places between the bracket and the counter ion, so the two give different ions in water.",
          "Only the first has free \\(\\text{SO}_4^{2-}\\), so only it gives a white precipitate with \\(\\text{BaCl}_2\\).",
        ],
        answer: "Ionisation isomerism; barium chloride solution",
      },
      practiceSet: [
        {
          prompt: "Which ions does \\([\\text{Co}(\\text{NH}_3)_5\\text{Br}]\\text{SO}_4\\) give in water?",
          answer: "\\([\\text{Co}(\\text{NH}_3)_5\\text{Br}]^{2+}\\) and \\(\\text{SO}_4^{2-}\\)",
        },
        {
          prompt: "What is hydrate isomerism?",
          answer: "Solvate isomerism with water: water is a ligand inside the sphere in one isomer and water of crystallisation outside it in the other",
        },
        {
          prompt: "Which of \\([\\text{Cr}(\\text{NH}_3)_5\\text{SO}_4]\\text{Cl}\\) and \\([\\text{Cr}(\\text{NH}_3)_5\\text{Cl}]\\text{SO}_4\\) gives a precipitate with \\(\\text{BaCl}_2\\)?",
          answer: "\\([\\text{Cr}(\\text{NH}_3)_5\\text{Cl}]\\text{SO}_4\\), the one with sulphate outside the bracket",
        },
      ],
      pyqExampleId: "4d732533-8512-485d-9020-9cef698a156f",
      traps: [
        {
          title: "A test given for one compound only",
          body: "Give the result for both isomers: a white precipitate with \\(\\text{BaCl}_2\\) for the one with sulphate outside, and none for the other. One half of the test leaves the proof unfinished.",
        },
        {
          title: "Mixing up ionisation and coordination isomerism",
          body: "Ionisation isomers swap a ligand with a simple counter ion. Coordination isomers swap ligands between two complex ions, so both ions must be complexes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upccc-linkage",
      name: "Linkage and coordination isomerism",
      intuition:
        "In linkage isomerism the same ligand holds the metal by a different atom, like gripping a hammer by the head instead of the handle. In coordination isomerism the salt has two metals, each in its own complex ion, and the ligands are shared out between them the other way round.",
      definition:
        "- **Linkage isomerism** arises in a complex with an **ambidentate ligand**. The isomers differ in which donor atom is bonded to the metal.\n" +
        "- Example: \\([\\text{Co}(\\text{NH}_3)_5(\\text{NO}_2)]\\text{Cl}_2\\) is **yellow** when nitrite is bonded through nitrogen and **red** when it is bonded through oxygen, written \\([\\text{Co}(\\text{NH}_3)_5(\\text{ONO})]\\text{Cl}_2\\).\n" +
        "- Thiocyanate gives the same kind of pair: bonded through sulphur (written SCN) or through nitrogen (written NCS).\n" +
        "- In names the bonding atom is shown: nitrito-N against nitrito-O, thiocyanato-S against thiocyanato-N.\n" +
        "- **Coordination isomerism** needs a salt in which **both the cation and the anion are complexes**. Ligands change places between the two metals: \\([\\text{Co}(\\text{NH}_3)_6][\\text{Cr}(\\text{CN})_6]\\) and \\([\\text{Cr}(\\text{NH}_3)_6][\\text{Co}(\\text{CN})_6]\\).",
      table: {
        columns: ["Isomerism", "What changes", "What the complex needs", "Example pair"],
        rows: [
          {
            cells: ["Linkage", "The donor atom of one ligand", "An ambidentate ligand (NO₂⁻, SCN⁻)", "[Co(NH₃)₅(NO₂)]Cl₂ (yellow) and [Co(NH₃)₅(ONO)]Cl₂ (red)"],
          },
          {
            cells: ["Coordination", "Which metal holds which ligands", "A complex cation and a complex anion", "[Co(NH₃)₆][Cr(CN)₆] and [Cr(NH₃)₆][Co(CN)₆]"],
            noteAmber: "Board 2026 asked the isomerism of [Cr(NH₃)₆][Co(CN)₆] with its isomers (Q4).",
            pyqExampleId: "1e32f061-007f-46dd-81db-3e861cf8df08",
          },
          { cells: ["Ionisation", "A ligand swaps with the counter ion", "A counter ion that can act as a ligand", "[Co(NH₃)₅SO₄]Br and [Co(NH₃)₅Br]SO₄"] },
          { cells: ["Solvate (hydrate)", "Water inside or outside the sphere", "Water that can be a ligand", "[Cr(H₂O)₆]Cl₃ and [Cr(H₂O)₅Cl]Cl₂·H₂O"] },
        ],
      },
      selfCheckExample: {
        prompt: "Write the coordination isomer of \\([\\text{Cu}(\\text{NH}_3)_4][\\text{PtCl}_4]\\).",
        steps: [
          "Both ions are complexes, so the ammonia and chloride ligands can change metals.",
          "Give the four ammonia molecules to platinum and the four chlorides to copper.",
        ],
        answer: "\\([\\text{Pt}(\\text{NH}_3)_4][\\text{CuCl}_4]\\)",
      },
      practiceSet: [
        {
          prompt: "Which ligand in \\([\\text{Co}(\\text{NH}_3)_5(\\text{SCN})]^{2+}\\) allows linkage isomerism, and through which atoms can it bind?",
          answer: "The thiocyanate ion, through sulphur or through nitrogen",
        },
        {
          prompt: "Can \\([\\text{Co}(\\text{NH}_3)_6]\\text{Cl}_3\\) show coordination isomerism? Why?",
          answer: "No: only its cation is a complex, so there is no second metal to exchange ligands with",
        },
        {
          prompt: "Which complex shows linkage isomerism: \\([\\text{Pt}(\\text{NH}_3)_3(\\text{NO}_2)]\\text{Cl}\\) or \\([\\text{Pt}(\\text{NH}_3)_3\\text{Cl}]\\text{NO}_3\\)?",
          answer: "\\([\\text{Pt}(\\text{NH}_3)_3(\\text{NO}_2)]\\text{Cl}\\): its nitrite ligand is ambidentate",
        },
      ],
      pyqExampleId: "8ddc8d66-3cf9-4b66-85b4-97adc63ecb8e",
      traps: [
        {
          title: "Linkage isomerism from a nitrate counter ion",
          body: "Linkage isomerism needs an ambidentate ligand inside the bracket, such as \\(\\text{NO}_2^{-}\\) or \\(\\text{SCN}^{-}\\). A nitrate outside the bracket can only give ionisation isomers.",
        },
        {
          title: "Coordination isomerism with one complex ion",
          body: "Both the cation and the anion must be complexes, so that ligands can move between two metals.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upccc-geometrical",
      name: "Geometrical isomerism: cis and trans, fac and mer",
      intuition:
        "Put two identical ligands on a square or an octahedron. They can sit side by side or across from each other, and these are two different compounds. Nothing about the bonds changes, only where the ligands sit around the metal.",
      definition:
        "- Geometrical isomerism arises in **heteroleptic** complexes from the different possible arrangements of the ligands. It is found mainly for coordination numbers 4 and 6.\n" +
        "- **Square planar \\([\\text{MX}_2\\text{L}_2]\\):** the two X ligands side by side (**cis**, at 90°) or opposite (**trans**, at 180°), as in \\([\\text{Pt}(\\text{NH}_3)_2\\text{Cl}_2]\\). A square planar \\([\\text{MABXL}]\\) has three isomers, two cis and one trans.\n" +
        "- **Octahedral \\([\\text{MX}_2\\text{L}_4]\\):** cis and trans, as in \\([\\text{Co}(\\text{NH}_3)_4\\text{Cl}_2]^{+}\\). The same happens with two didentate ligands, as in \\([\\text{CoCl}_2(\\text{en})_2]^{+}\\).\n" +
        "- **Octahedral \\([\\text{Ma}_3\\text{b}_3]\\):** **fac** when the three a ligands sit on the corners of one face, **mer** when they lie round a meridian, as in \\([\\text{Co}(\\text{NH}_3)_3(\\text{NO}_2)_3]\\).\n" +
        "- **Tetrahedral complexes show no geometrical isomerism**, because every position is next to every other.\n" +
        "- **Structures must be drawn.** Draw the octahedron with the metal at the centre. For cis, put the two special ligands on neighbouring corners; for trans, one above and one below the metal. Label every corner.",
      table: {
        columns: ["Type", "Shape", "Geometrical isomers", "Example"],
        rows: [
          { cells: ["MX₂L₂", "Square planar", "cis and trans", "[Pt(NH₃)₂Cl₂]"] },
          { cells: ["MX₂L₄", "Octahedral", "cis and trans", "[Co(NH₃)₄Cl₂]⁺, [Fe(NH₃)₂(CN)₄]⁻"] },
          { cells: ["MX₂(AA)₂, AA didentate", "Octahedral", "cis and trans", "[CoCl₂(en)₂]⁺"] },
          { cells: ["Ma₃b₃", "Octahedral", "fac and mer", "[Co(NH₃)₃(NO₂)₃]"] },
        ],
      },
      selfCheckExample: {
        prompt: "How many geometrical isomers does the square planar \\([\\text{Pt}(\\text{NH}_3)_2(\\text{Cl})(\\text{NO}_2)]\\) have? Describe them.",
        steps: [
          "It is of the type \\([\\text{MA}_2\\text{BC}]\\): the two ammonia ligands are the identical pair.",
          "The two ammonia molecules can be on neighbouring corners of the square or on opposite corners.",
        ],
        answer: "Two: cis (the two NH₃ at 90°) and trans (the two NH₃ at 180°)",
      },
      practiceSet: [
        {
          prompt: "Why do tetrahedral complexes not show geometrical isomerism?",
          answer: "All four positions are next to one another, so any two ligands always have the same relative position",
        },
        { prompt: "Name the two geometrical isomers of \\([\\text{Co}(\\text{NH}_3)_3(\\text{NO}_2)_3]\\).", answer: "The fac (facial) and mer (meridional) isomers" },
        {
          prompt: "In the trans isomer of \\([\\text{Co}(\\text{NH}_3)_4\\text{Cl}_2]^{+}\\), what is the angle between the two chloride ligands at cobalt?",
          answer: "180°: they are on opposite corners of the octahedron",
        },
      ],
      pyqExampleId: "43e4ce08-40be-42ec-a4bc-28a27d2c4951",
      traps: [
        {
          title: "cis and trans for a tetrahedral complex",
          body: "A tetrahedral complex has no 'opposite' positions, so it has no cis and trans forms. Check the shape before drawing isomers.",
        },
        {
          title: "A formula instead of a structure",
          body: "'Give the structures' wants two drawings, each with the metal at the centre and every ligand labelled at its corner. Writing cis or trans in front of the formula is not a structure.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upccc-optical",
      name: "Optical isomerism, and stereoisomerism as a whole",
      intuition:
        "Your two hands are mirror images, yet a left glove will not fit the right hand. Some complexes are built the same way: the complex and its mirror image cannot be laid exactly over each other. The pair turn plane polarised light in opposite directions.",
      definition:
        "- **Stereoisomers** have the same formula and the same bonds but a different arrangement in space. They are of two kinds: **geometrical** and **optical**. Structural isomers, by contrast, have different bonds.\n" +
        "- **Optical isomers** are mirror images that cannot be superimposed on each other. They are called **enantiomers**, and such molecules or ions are **chiral**.\n" +
        "- In a polarimeter the **dextro (d)** form rotates plane polarised light to the right and the **laevo (l)** form to the left.\n" +
        "- Optical isomerism is common in **octahedral complexes with didentate ligands**: \\([\\text{Co}(\\text{en})_3]^{3+}\\) has d and l forms.\n" +
        "- In \\([\\text{PtCl}_2(\\text{en})_2]^{2+}\\) only the **cis** isomer is optically active; the trans isomer is not.\n" +
        "- **A 5-mark 'explain stereoisomerism' answer:** define it, then geometrical isomerism (square planar and octahedral cases, fac and mer) and optical isomerism, each with a named example.",
      table: {
        columns: ["Complex", "Geometrical isomers", "Optical isomers"],
        rows: [
          { cells: ["[Co(en)₃]³⁺", "None: all three ligands are alike", "d and l forms"] },
          { cells: ["[PtCl₂(en)₂]²⁺", "cis and trans", "Only the cis form, as d and l"] },
          { cells: ["[CrCl₂(C₂O₄)₂]³⁻", "cis and trans", "Only the cis form is chiral"] },
          { cells: ["[Pt(NH₃)₂Cl₂]", "cis and trans", "None"] },
        ],
      },
      selfCheckExample: {
        prompt: "Is the trans isomer of \\([\\text{CrCl}_2(\\text{C}_2\\text{O}_4)_2]^{3-}\\) optically active? Give the reason.",
        steps: [
          "In the trans form the two chlorides are opposite and the two oxalates lie in one plane.",
          "This form is superimposable on its mirror image, so it is not chiral. Only the cis form is chiral.",
        ],
        answer: "No: the trans isomer is superimposable on its mirror image",
      },
      practiceSet: [
        { prompt: "What are enantiomers?", answer: "Optical isomers: mirror-image forms that cannot be superimposed on each other" },
        { prompt: "In which kind of complex is optical isomerism common?", answer: "Octahedral complexes with didentate ligands" },
        {
          prompt: "How many stereoisomers does \\([\\text{PtCl}_2(\\text{en})_2]^{2+}\\) have in all?",
          answer: "Three: the trans isomer, and the cis isomer as its d and l forms",
        },
      ],
      pyqExampleId: "964af911-3f3c-49a7-9f04-720fdc064382",
      traps: [
        {
          title: "Calling the trans isomer optically active",
          body: "In \\([\\text{PtCl}_2(\\text{en})_2]^{2+}\\) and \\([\\text{CrCl}_2(\\text{C}_2\\text{O}_4)_2]^{3-}\\) only the cis form has d and l forms. The trans form is superimposable on its mirror image.",
        },
        {
          title: "Half an answer on stereoisomerism",
          body: "Stereoisomerism has two kinds. An answer that explains cis and trans but leaves out optical isomerism, or the reverse, covers only half the question.",
        },
      ],
    },
  ],
};
