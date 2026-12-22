import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_CC_TERMS_NOTE: SubtopicNote = {
  subtopicName: "Definitions of Some Important Terms Pertaining to Coordination Compounds",
  title: "Ligands, Denticity, Coordination Number and Homoleptic Complexes",
  oneLineDefinition:
    "A ligand donates lone pairs to the central metal, and it is called unidentate, didentate or ambidentate by how many atoms (and which atoms) can bind; the coordination number is the count of donor atoms on the metal; a homoleptic complex carries only one kind of ligand.",
  whyItMatters:
    "6 questions, the largest group in this chapter: one from 2020, one from 2023, two from 2025 and two from 2026, all one-mark parts. Five are MCQs that ask you to pick a didentate ligand (2023), a homoleptic complex (2025), an ambidentate ligand (2026) or the coordination number of chromium (2025) and platinum (2026); the 2020 paper asked for the definition of an ambidentate ligand.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjccc-ligand-kinds",
      name: "Unidentate, didentate and ambidentate ligands",
      intuition:
        "A ligand grips the metal through atoms that carry a spare lone pair. Count how many atoms of ONE ligand grip the metal at the same time: one atom is unidentate, two is didentate. An ambidentate ligand is the odd case: it has two possible gripping atoms but uses only one of them in any one complex.",
      definition:
        "- **Ligand:** an ion or molecule bound to the central atom or ion of a coordination entity.\n" +
        "- **Unidentate:** binds through a single donor atom, such as Cl⁻, Br⁻, H₂O and NH₃.\n" +
        "- **Didentate:** binds through two donor atoms at once. Oxalate, C₂O₄²⁻, uses two O atoms; ethane-1,2-diamine (en) uses two N atoms.\n" +
        "- **Polydentate:** binds through several donor atoms. EDTA⁴⁻ binds through two N and four O atoms, so it is hexadentate.\n" +
        "- **Ambidentate:** a unidentate ligand with two different donor atoms, either of which can bind. NO₂⁻ binds through N or through O; SCN⁻ binds through S or through N.\n" +
        "- **Chelate ligand:** a di- or polydentate ligand that holds one metal ion through two or more atoms, closing a ring.",
      table: {
        columns: ["Ligand", "Donor atoms", "Kind"],
        rows: [
          { cells: ["Br⁻", "Br", "Unidentate"] },
          { cells: ["Pyridine (py)", "N of the ring", "Unidentate"] },
          { cells: ["Oxalate, C₂O₄²⁻", "Two O atoms together", "Didentate"], noteAmber: "Board 2023 asked which ligand is didentate, with SCN⁻, NH₃ and Cl⁻ as the other options." },
          { cells: ["Ethane-1,2-diamine (en)", "Two N atoms together", "Didentate"] },
          { cells: ["EDTA⁴⁻", "Two N and four O atoms", "Hexadentate"] },
          { cells: ["NO₂⁻", "N or O, one at a time", "Ambidentate"], noteAmber: "Board 2020 asked the definition of an ambidentate ligand." },
          { cells: ["SCN⁻", "S or N, one at a time", "Ambidentate"] },
        ],
      },
      practiceSet: [
        { prompt: "How many donor atoms does one ethane-1,2-diamine molecule use when it binds a metal ion?", answer: "Two, both nitrogen atoms, so en is didentate" },
        { prompt: "Name the two possible donor atoms of the thiocyanate ion, SCN⁻.", answer: "Sulphur and nitrogen" },
        { prompt: "Is the oxalate ion ambidentate? Give the reason.", answer: "No. It binds through two O atoms at the same time, so it is didentate (a chelating ligand), not ambidentate" },
      ],
      pyqExampleId: "0b7ebd1f-a6f2-4a98-86ec-278d390b7041",
      traps: [
        {
          title: "SCN⁻ taken as didentate",
          body: "Thiocyanate has two donor atoms, S and N, but it binds through only one of them in a complex. That makes it ambidentate, not didentate.",
        },
        {
          title: "A definition of ambidentate with no example",
          body: "Write the definition, then name one ligand and both its donor atoms (NO₂⁻ through N or through O). The example carries part of the mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjccc-donor-count",
      name: "Counting the coordination number",
      intuition:
        "The coordination number is not the number of ligands. It is the number of atoms touching the metal through σ bonds. A unidentate ligand adds one, a didentate ligand adds two, and anything written outside the square bracket adds nothing.",
      definition:
        "- **Coordination number:** the number of ligand donor atoms directly bonded to the central atom or ion.\n" +
        "- Only σ bonds between the ligand donor atoms and the metal are counted.\n" +
        "- Ions outside the square bracket (counter ions) are not bonded to the metal and do not count.",
      formula: {
        label: "Coordination number from the ligands",
        latex: "\\text{C.N.} = \\sum (\\text{number of each ligand} \\times \\text{its donor atoms})",
        symbols: [
          { symbol: "\\(\\text{C.N.}\\)", meaning: "coordination number of the central atom" },
        ],
      },
      authoredExample: {
        prompt: "Find the coordination number of cobalt in [Co(en)₂(NO₂)Cl]Br.",
        steps: [
          "Ligands inside the bracket: two en, one NO₂⁻ and one Cl⁻. The Br⁻ is outside and is a counter ion.",
          "Each en is didentate: \\(2 \\times 2 = 4\\).",
          "NO₂⁻ and Cl⁻ are unidentate: \\(1 + 1 = 2\\).",
          "Coordination number \\(= 4 + 2 = 6\\).",
        ],
        answer: "6",
      },
      selfCheckExample: {
        prompt: "Find the coordination number of nickel in [Ni(en)₃]Cl₂.",
        steps: ["Three didentate en ligands: \\(3 \\times 2 = 6\\); the two Cl⁻ are outside."],
        answer: "6",
      },
      practiceSet: [
        { prompt: "What is the coordination number of silver in K[Ag(CN)₂]?", answer: "2 (two unidentate CN⁻)" },
        { prompt: "What is the coordination number of cobalt in [Co(C₂O₄)(NH₃)₄]⁺?", answer: "6 (oxalate gives 2, four NH₃ give 4)" },
        { prompt: "What is the coordination number of zinc in [Zn(NH₃)₄]SO₄?", answer: "4 (four NH₃; the sulphate is outside)" },
      ],
      pyqExampleId: "d40fab83-4ebb-4a87-9ce2-cca455c8d88d",
      traps: [
        {
          title: "Counting the counter ions",
          body: "In a salt such as [Cr(NH₃)₆]Cl₃, the three chloride ions are outside the bracket. They do not touch the metal, so the coordination number is 6, not 9.",
        },
        {
          title: "Counting a didentate ligand once",
          body: "Two en ligands give a coordination number of 4, not 2. Multiply each ligand by its donor atoms before adding.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjccc-one-kind",
      name: "Homoleptic and heteroleptic complexes, and the coordination sphere",
      intuition:
        "Look only inside the square bracket and ask how many different kinds of ligand you see. One kind means homoleptic, however many copies there are. Two or more kinds means heteroleptic.",
      definition:
        "- **Coordination entity:** a central metal atom or ion bonded to a fixed number of ions or molecules. A charged one is a **complex ion**.\n" +
        "- **Coordination sphere:** the central atom with its ligands, written inside the square bracket.\n" +
        "- **Counter ions:** the ionisable groups written outside the bracket.\n" +
        "- **Homoleptic complex:** the metal is bound to only one kind of donor group.\n" +
        "- **Heteroleptic complex:** the metal is bound to more than one kind of donor group.",
      table: {
        columns: ["Complex", "Kinds of ligand inside the bracket", "Type"],
        rows: [
          { cells: ["[Fe(CN)₆]⁴⁻", "Cyanide only", "Homoleptic"] },
          { cells: ["[Cu(H₂O)₄]²⁺", "Water only", "Homoleptic"] },
          { cells: ["[Ni(en)₃]²⁺", "en only", "Homoleptic"] },
          { cells: ["[Cr(H₂O)₄Cl₂]⁺", "Water and chloride", "Heteroleptic"] },
          { cells: ["[Pt(NH₃)₃Br]⁺", "Ammonia and bromide", "Heteroleptic"] },
        ],
      },
      practiceSet: [
        { prompt: "Is [Fe(H₂O)₆]³⁺ homoleptic or heteroleptic?", answer: "Homoleptic: all six ligands are water" },
        { prompt: "Is [Co(en)₂Cl₂]⁺ homoleptic or heteroleptic?", answer: "Heteroleptic: it has two kinds of ligand, en and chloride" },
        { prompt: "Name the counter ions in K₄[Fe(CN)₆].", answer: "The four K⁺ ions outside the bracket" },
      ],
      pyqExampleId: "27e55031-6ce6-41d7-add8-987ca70fbdbd",
      traps: [
        {
          title: "Homoleptic read as a single ligand",
          body: "Homoleptic means one kind of ligand, not one ligand. Four identical cyanide ions round nickel still make a homoleptic complex.",
        },
        {
          title: "Counter ions treated as ligands",
          body: "Judge homoleptic or heteroleptic from the bracket only. [Ni(NH₃)₆]Cl₂ is homoleptic: the chloride ions are outside and are not ligands.",
        },
      ],
    },
  ],
};
