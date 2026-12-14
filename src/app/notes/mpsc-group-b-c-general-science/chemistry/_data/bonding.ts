import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_CH_BONDING_NOTE: SubtopicNote = {
  subtopicName: "Chemical Bonding and Solids",
  title: "Chemical Bonding and Solids",
  oneLineDefinition:
    "Ionic and covalent bonds, sigma bonds, hybridisation and the expanded octet, dipole moments, hydrogen bonding, molecular orbitals, and the properties of crystals.",
  whyItMatters:
    "Twelve questions in the bank, two of them on dipole moment. Learn why a symmetric shape cancels its bond dipoles and both are quick marks.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgchbo-bonds",
      name: "Kinds of bond and their shapes",
      intuition:
        "Atoms either hand over electrons and attract as ions, or share them; how many pairs sit round the central atom decides its shape.",
      definition:
        "- **Ionic bond**: electrons pass from metal to non-metal, as in **calcium chloride**.\n" +
        "- Every single bond is one **sigma** bond; a double bond adds one pi bond. **Ethylene** \\(\\text{C}_2\\text{H}_4\\) has **5 sigma** bonds.\n" +
        "- **\\(\\text{PCl}_5\\)**: five bond pairs, **\\(sp^3d\\)** hybridisation (संकरण), trigonal bipyramid.\n" +
        "- An **expanded octet** has more than 8 electrons round the central atom: \\(\\text{BrF}_3\\) and \\(\\text{BrF}_5\\) both have one.\n" +
        "- In a **bonding molecular orbital** the electron density between the nuclei is **high**; antibonding orbitals lie higher in energy and carry an asterisk.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Bond in calcium chloride", "Ionic"], pyqExampleId: "49c4a501-7777-4d05-9b87-f4b28caed988" },
          { cells: ["Sigma bonds in ethylene", "5"], pyqExampleId: "89eaa619-ce80-463a-83dc-5a93c7634764" },
          { cells: ["Hybridisation in \\(\\text{PCl}_5\\)", "\\(sp^3d\\)"], pyqExampleId: "3e4e35b8-60a0-4c36-a67f-57e02a6f83ad" },
          { cells: ["Expanded octet: \\(\\text{BrF}_3\\), \\(\\text{BrF}_5\\)", "Both"], pyqExampleId: "e0a9b95e-bcb2-4464-bbab-2e1a7a03cd9c" },
          { cells: ["Incorrect statement on molecular orbitals", "Low electron density between nuclei in a bonding orbital"], pyqExampleId: "593ab171-da26-43df-a49b-f9426a2c878a" },
        ],
      },
      pyqExampleId: "89eaa619-ce80-463a-83dc-5a93c7634764",
      selfCheckExample: {
        prompt: "How many sigma bonds are in ethane, \\(\\text{C}_2\\text{H}_6\\)?",
        steps: ["Six C-H bonds and one C-C bond, all single.", "Each single bond is one sigma bond: \\(6 + 1 = 7\\)."],
        answer: "7.",
      },
      practiceSet: [
        { prompt: "What hybridisation gives five bond pairs and no lone pair?", answer: "\\(sp^3d\\)" },
        { prompt: "Is the bond in calcium chloride ionic or covalent?", answer: "Ionic" },
      ],
      traps: [
        {
          title: "Count the C-C bond too",
          body: "Ethylene's four C-H bonds are only part of it; the C=C contributes **one** sigma bond more, so the answer is **5**, not 4 or 3.",
        },
        {
          title: "Five pairs is \\(sp^3d\\), six is \\(sp^3d^2\\)",
          body: "\\(\\text{PCl}_5\\) has **five** bond pairs. \\(sp^3d^2\\) is the six-pair shape of \\(\\text{SF}_6\\).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgchbo-polarity",
      name: "Dipole moment and hydrogen bonding",
      intuition:
        "Each polar bond is an arrow; a symmetric molecule's arrows cancel, a lopsided one's add up.",
      definition:
        "- \\(\\text{CCl}_4\\) and \\(\\text{CH}_4\\) are **regular tetrahedra**, so their bond dipoles cancel to **zero**.\n" +
        "- \\(\\text{CHCl}_3\\) is lopsided and has the **largest dipole** of \\(\\text{CH}_4\\), \\(\\text{CHCl}_3\\), \\(\\text{CCl}_4\\), \\(\\text{CHI}_3\\).\n" +
        "- Water is a **liquid** while \\(\\text{H}_2\\text{S}\\), \\(\\text{H}_2\\text{Se}\\) and \\(\\text{H}_2\\text{Te}\\) are gases because oxygen is **more electronegative**, which gives **hydrogen bonding** and **association** of water molecules.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Why \\(\\text{CCl}_4\\) has zero dipole", "Regular tetrahedral shape"], pyqExampleId: "10e89e26-5681-45f3-9e6a-f0285cf4205e" },
          { cells: ["Largest dipole moment", "\\(\\text{CHCl}_3\\)"], pyqExampleId: "8bd4046a-8c63-4bc8-8742-8b170c04a187" },
          { cells: ["Why water is liquid and \\(\\text{H}_2\\text{S}\\) a gas", "All three: electronegativity, hydrogen bonding, association"], pyqExampleId: "6cfdc381-5ab3-49df-b0a6-caf9b9a731d4" },
        ],
      },
      pyqExampleId: "10e89e26-5681-45f3-9e6a-f0285cf4205e",
      selfCheckExample: {
        prompt: "Does methane, \\(\\text{CH}_4\\), have a net dipole moment?",
        steps: ["Methane is a regular tetrahedron.", "Its four equal C-H dipoles cancel."],
        answer: "No, it is zero.",
      },
      practiceSet: [{ prompt: "Which has a dipole moment: \\(\\text{CCl}_4\\) or \\(\\text{CHCl}_3\\)?", answer: "\\(\\text{CHCl}_3\\)" }],
      traps: [
        {
          title: "Tetrahedral, not planar",
          body: "\\(\\text{CCl}_4\\) is **not** planar. Its dipoles cancel because the shape is a **regular tetrahedron**.",
        },
        {
          title: "Iodine pulls less than chlorine",
          body: "\\(\\text{CHI}_3\\) looks like \\(\\text{CHCl}_3\\), but iodine is far less electronegative, so its dipole is smaller.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgchbo-solids",
      name: "Crystals and solids",
      intuition:
        "A crystal is atoms in a repeating pattern, so it has a fixed shape, melts at one temperature and behaves differently along different directions.",
      definition:
        "- A **crystalline solid** has a **definite geometry**, a **sharp melting point** and is **anisotropic**.\n" +
        "- **Diamond** is a **covalent** (network) crystal.\n" +
        "- **Miller indices**: take the reciprocals of the intercepts and clear the fractions. Intercepts \\(2a, 3b, 4c\\) give \\((6, 4, 3)\\).",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Properties of a crystalline solid", "Definite geometry, sharp melting point, anisotropic: all three"], pyqExampleId: "9f017674-f062-4e16-9bdb-177db74132d6" },
          { cells: ["Kind of crystal diamond is", "Covalent"], pyqExampleId: "5e4ce72c-3d6f-4d2e-be56-68abc03c0340" },
          { cells: ["Miller indices for intercepts \\(2a, 3b, 4c\\)", "6, 4, 3"], pyqExampleId: "791accb4-dbb6-4b17-90a3-e3e128247eee" },
        ],
      },
      pyqExampleId: "5e4ce72c-3d6f-4d2e-be56-68abc03c0340",
      selfCheckExample: {
        prompt: "What are the Miller indices of a face with intercepts \\(a, 2b, 2c\\)?",
        steps: ["Reciprocals: \\(1, \\frac{1}{2}, \\frac{1}{2}\\).", "Multiply by 2: \\(2, 1, 1\\)."],
        answer: "(2, 1, 1).",
      },
      practiceSet: [{ prompt: "Is a crystalline solid isotropic or anisotropic?", answer: "Anisotropic" }],
      traps: [
        {
          title: "Take reciprocals, do not copy the intercepts",
          body: "The option **2, 3, 4** just repeats the intercepts and 4, 6, 8 doubles them. The indices come from **reciprocals**: 6, 4, 3.",
        },
        {
          title: "Diamond is covalent, not molecular",
          body: "Every carbon in diamond is bonded to four others in one network. A **molecular** crystal is held by weak forces between separate molecules.",
        },
      ],
    },
  ],
};
