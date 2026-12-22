import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_CC_TERMS_NOTE: SubtopicNote = {
  subtopicName: "Definitions of Some Important Terms Pertaining to Coordination Compounds",
  title: "Ligands, Coordination Number, Oxidation Number and Other Terms",
  oneLineDefinition:
    "A ligand gives lone pairs to the central metal; the coordination number counts the donor atoms bonded to the metal; the oxidation number is the metal's charge once every ligand is taken away with its shared pair; and words like counter ion, homoleptic and heteroleptic name the parts and kinds of a complex.",
  whyItMatters:
    "10 questions: five from 2023, two from 2024 and three from 2025, half of them written. The written ones ask you to define coordination number and the oxidation number of the central atom (2023), a complex ion (2024), and homoleptic and heteroleptic complexes as an OR pair (2025). The one-mark parts ask the full name of EDTA (2023), that EDTA is hexadentate (2024), the oxidation number of Fe in an iron cyanide (2023), and match items on primary valence (2023) and counter ions (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpccc-donor-count",
      name: "Ligands, denticity and coordination number",
      intuition:
        "Think of each ligand as holding the metal with one or more hands, each hand a donor atom with a lone pair. The coordination number does not count ligands. It counts hands.",
      definition:
        "- **Ligand:** an ion or molecule bound to the central atom or ion in a coordination entity.\n" +
        "- **Unidentate:** binds through one donor atom (Cl⁻, H₂O, NH₃).\n" +
        "- **Didentate** (also called bidentate): binds through two donor atoms, as ethane-1,2-diamine (en, two N) and oxalate C₂O₄²⁻ (two O).\n" +
        "- **Polydentate:** several donor atoms. **EDTA⁴⁻ (ethylenediaminetetraacetate)** is hexadentate: two N and four O.\n" +
        "- **Ambidentate:** can bind through either of two different atoms, as NO₂⁻ (N or O) and SCN⁻ (S or N).\n" +
        "- **Chelate:** the ring formed when a di- or polydentate ligand holds one metal through two or more donor atoms.\n" +
        "- **Coordination number:** the number of ligand donor atoms directly bonded to the metal. Only σ bonds are counted.",
      table: {
        columns: ["Complex", "Ligands", "Coordination number"],
        rows: [
          { cells: ["[Ag(NH₃)₂]⁺", "Two unidentate NH₃", "2"] },
          { cells: ["[Cu(C₂O₄)₂]²⁻", "Two didentate oxalate ions", "4"] },
          { cells: ["[Fe(en)₂Cl₂]⁺", "Two didentate en and two Cl⁻", "6"] },
          { cells: ["[Ca(EDTA)]²⁻", "One hexadentate EDTA⁴⁻", "6"], noteAmber: "Board 2023 asked EDTA's full name and 2024 asked its denticity, both as fill in the blanks." },
        ],
      },
      practiceSet: [
        { prompt: "Find the coordination number of Cr in [Cr(C₂O₄)₂(H₂O)₂]⁻.", answer: "6 (two oxalates give 4 donor atoms, two water molecules give 2)" },
        { prompt: "Name one ambidentate ligand and its two donor atoms.", answer: "NO₂⁻, through N or through O (or SCN⁻, through S or through N)" },
        { prompt: "Through which atoms does EDTA⁴⁻ bind a metal ion?", answer: "Two nitrogen and four oxygen atoms" },
      ],
      pyqExampleId: "4e5f1ee9-543c-4043-ae4c-a7e6e953b101",
      traps: [
        {
          title: "Counting ligands instead of donor atoms",
          body: "Two oxalate ions make a coordination number of 4, not 2: each oxalate holds the metal with two O atoms.",
        },
        {
          title: "A definition with no example",
          body: "\"Define with example\" carries a mark for the example. Give one complex and its coordination number, worked out from the donor atoms.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpccc-metal-charge",
      name: "Oxidation number of the central atom",
      intuition:
        "Pull every ligand off the metal, each taking back the electron pair it shared. Whatever charge the metal is left with is its oxidation number. In practice you just make the charges add up.",
      definition:
        "- **Oxidation number of the central atom:** the charge it would carry if all the ligands were removed along with the electron pairs they share with it. It is written as a Roman numeral in brackets, as cobalt(III).\n" +
        "- Neutral ligands count 0: NH₃, H₂O, CO, en. Anionic ligands count their charge: Cl⁻, CN⁻, NO₂⁻, OH⁻ are −1; C₂O₄²⁻, SO₄²⁻, CO₃²⁻ are −2.\n" +
        "- First find the charge on the complex ion from the counter ions, then solve for the metal.",
      formula: {
        label: "Charge balance on the complex ion",
        latex: "x + \\sum(\\text{charges of the ligands}) = \\text{charge on the coordination entity}",
        symbols: [
          { symbol: "\\(x\\)", meaning: "oxidation number of the central metal" },
        ],
      },
      authoredExample: {
        prompt: "Find the oxidation number of platinum in [PtCl₂(en)₂]Cl₂.",
        steps: [
          "Two Cl⁻ are outside the bracket, so the complex ion is \\([\\text{PtCl}_2(\\text{en})_2]^{2+}\\).",
          "en is neutral; each chlorido ligand is −1.",
          "\\(x + 2(-1) + 2(0) = +2\\).",
          "\\(x = +4\\), written Pt(IV).",
        ],
        answer: "+4",
      },
      selfCheckExample: {
        prompt: "Find the oxidation number of cobalt in [Co(NH₃)₄(H₂O)Cl]Cl₂.",
        steps: ["Complex ion is 2+; NH₃ and H₂O are neutral: \\(x - 1 = +2\\)."],
        answer: "+3",
      },
      practiceSet: [
        { prompt: "What is the oxidation number of Mn in [Mn(CN)₆]⁴⁻?", answer: "+2 (x − 6 = −4)" },
        { prompt: "What is the oxidation number of Fe in Na₃[Fe(C₂O₄)₃]?", answer: "+3 (x − 6 = −3)" },
      ],
      pyqExampleId: "ea58b470-e051-49bc-9e1d-9a3745ad5616",
      traps: [
        {
          title: "Using the number of ligands as the charge",
          body: "Four neutral NH₃ add nothing. Only anionic ligands and the counter ions decide the metal's oxidation number.",
        },
        {
          title: "Leaving out the counter ions",
          body: "In a salt such as K₃[Fe(CN)₆], first use the three K⁺ to fix the complex ion's charge at 3−, then solve: Fe is +3.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpccc-entity-words",
      name: "Complex ion, counter ions, homoleptic and heteroleptic",
      intuition:
        "A coordination compound has an inside and an outside. Inside the square bracket is the metal with its ligands, held by coordinate bonds and moving as one unit. Outside are the counter ions that only balance the charge.",
      definition:
        "- **Coordination entity:** a central metal atom or ion bonded to a fixed number of ions or molecules. When it carries a charge it is a **complex ion**.\n" +
        "- **Coordination sphere:** the central atom and its ligands, written inside the square bracket.\n" +
        "- **Counter ions:** the ionisable groups written outside the bracket.\n" +
        "- **Coordination polyhedron:** the shape made by the donor atoms round the metal (octahedral, square planar, tetrahedral).\n" +
        "- **Homoleptic:** the metal is bound to only one kind of donor group.\n" +
        "- **Heteroleptic:** the metal is bound to more than one kind of donor group.",
      table: {
        columns: ["Term", "Example", "What to point at"],
        rows: [
          { cells: ["Complex ion", "[Ag(NH₃)₂]⁺", "A charged unit of Ag⁺ and two NH₃ held by coordinate bonds"], noteAmber: "Board 2024 asked the definition of a complex ion." },
          { cells: ["Counter ions", "K₃[Al(C₂O₄)₃]", "The three K⁺ outside the bracket"] },
          { cells: ["Coordination polyhedron", "[Co(NH₃)₆]³⁺", "Octahedral"] },
          { cells: ["Homoleptic", "[Ni(CN)₄]²⁻", "Only cyanide ligands"] },
          { cells: ["Heteroleptic", "[Pt(NH₃)₂Cl₂]", "Ammonia and chloride ligands"], noteAmber: "Board 2025 set homoleptic and heteroleptic as the two halves of an OR question." },
        ],
      },
      practiceSet: [
        { prompt: "Name the counter ion in [Cu(NH₃)₄]SO₄.", answer: "The sulphate ion, SO₄²⁻" },
        { prompt: "Is [Fe(H₂O)₅(SCN)]²⁺ homoleptic or heteroleptic? Give the reason.", answer: "Heteroleptic: it has two kinds of ligand, water and thiocyanate" },
        { prompt: "Which part of a coordination compound is called the coordination sphere?", answer: "The central atom with its ligands, the part inside the square bracket" },
      ],
      pyqExampleId: "2d45a595-b326-4641-aa52-23754b4263fc",
      traps: [
        {
          title: "Homoleptic read as one ligand",
          body: "Homoleptic means one KIND of ligand, not one ligand. Six identical cyanide ions still make a homoleptic complex.",
        },
        {
          title: "Counter ions placed inside the sphere",
          body: "Counter ions are outside the bracket and ionise in water. In a match item, K⁺ of a potassium complex pairs with counter ions, not with ligands.",
        },
      ],
    },
  ],
};
