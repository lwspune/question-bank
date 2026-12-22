import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_CC_LIGANDS_NOTE: SubtopicNote = {
  subtopicName: "Definitions of Some Important Terms Pertaining to Coordination Compounds",
  title: "Ligands, Oxidation Number and Coordination Number",
  oneLineDefinition:
    "A ligand gives the central metal one or more electron pairs; ligands are unidentate, didentate, polydentate or ambidentate, a complex with one kind of donor group is homoleptic, and every complex has an oxidation number and a coordination number you can read off its formula.",
  whyItMatters:
    "4 questions, all from 2026: a Part A MCQ asking which complex is homoleptic, a two-statement MCQ on ambidentate ligands, a fill in the blank on the oxidation state of nickel in [Ni(CO)₄], and a 3-mark question asking the oxidation state, coordination number and moles of AgNO₃ for one complex.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kaccc-ligand-kinds",
      name: "Kinds of ligand and kinds of complex",
      intuition:
        "Sort a ligand by how many hands it holds the metal with. One donor atom is one hand (unidentate); ethane-1,2-diamine has two (didentate) and wraps round the metal to make a ring. An ambidentate ligand has two different atoms that could be its hand, but it uses only one at a time. Then look at the whole complex: one kind of ligand only makes it homoleptic, two or more kinds make it heteroleptic.",
      definition:
        "- **Ligand:** an ion or molecule bound to the central atom or ion through a donor atom that gives a lone pair.\n" +
        "- **Denticity:** the number of donor atoms a ligand uses on one metal ion.\n" +
        "- **Chelate ligand:** a di- or polydentate ligand that binds one metal ion through two or more donor atoms at once, closing a ring. Chelate complexes are more stable than similar complexes of unidentate ligands.\n" +
        "- **Ambidentate ligand:** a ligand with two different donor atoms that can bind through either one, but through one only at a time.\n" +
        "- **Homoleptic complex:** the metal is bound to one kind of donor group only. **Heteroleptic:** more than one kind.",
      table: {
        columns: ["Term", "What it means", "Example"],
        rows: [
          { cells: ["Unidentate", "One donor atom", "\\(\\text{Cl}^-\\), \\(\\text{H}_2\\text{O}\\), \\(\\text{NH}_3\\)"] },
          { cells: ["Didentate", "Two donor atoms on one metal", "Ethane-1,2-diamine (two N), oxalate \\(\\text{C}_2\\text{O}_4^{2-}\\) (two O)"] },
          { cells: ["Hexadentate", "Six donor atoms", "\\(\\text{EDTA}^{4-}\\): two N and four O"] },
          {
            cells: ["Ambidentate", "Two different donor atoms, one used at a time", "\\(\\text{NO}_2^-\\) (through N or O), \\(\\text{SCN}^-\\) (through S or N)"],
            noteAmber: "Board 2026 asked whether NO₂⁻ and SCN⁻ bind only through N. They do not: binding through either atom is what ambidentate means.",
          },
          {
            cells: ["Homoleptic", "Only one kind of ligand on the metal", "\\([\\text{Fe}(\\text{CN})_6]^{4-}\\), \\([\\text{Ni}(\\text{CO})_4]\\)"],
            noteAmber: "Board 2026 asked which of four cobalt ammine complexes is homoleptic: the one with six NH₃ and nothing else inside the bracket.",
            pyqExampleId: "c0afa50a-b2a6-4ef4-bdc3-ce868a3a0c5c",
          },
          { cells: ["Heteroleptic", "Two or more kinds of ligand", "\\([\\text{Co}(\\text{NH}_3)_4\\text{Cl}_2]^+\\)"] },
        ],
      },
      practiceSet: [
        { prompt: "Is \\([\\text{PtCl}_2(\\text{NH}_3)_2]\\) homoleptic or heteroleptic?", answer: "Heteroleptic: it carries two kinds of ligand, Cl⁻ and NH₃" },
        { prompt: "How many donor atoms does one oxalate ion use on a metal ion?", answer: "Two (both are oxygen atoms), so it is didentate" },
        { prompt: "Which of \\(\\text{NH}_3\\), ethane-1,2-diamine and \\(\\text{Cl}^-\\) can act as a chelating ligand?", answer: "Ethane-1,2-diamine, the only one with two donor atoms" },
      ],
      pyqExampleId: "c5251ea1-dc8e-42f1-80bb-ee464a69e081",
      traps: [
        {
          title: "Counting counter ions when deciding homoleptic",
          body: "Look only inside the square bracket. [Cr(NH₃)₆]Cl₃ is homoleptic even though chloride is present, because the chloride is a counter ion, not a ligand.",
        },
        {
          title: "Mixing up ambidentate and didentate",
          body: "A didentate ligand uses two donor atoms AT THE SAME TIME. An ambidentate ligand has two possible donor atoms but uses only ONE of them in a given complex.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kaccc-oxidation-coordination",
      name: "Oxidation number, coordination number and counter ions",
      intuition:
        "Three numbers come out of one formula. The oxidation number balances charges: the metal plus its ligands must add up to the charge on the bracket. The coordination number counts donor atoms, not ligands, so a didentate ligand counts twice. The counter ions outside the bracket are the only ions free to react with a reagent such as silver nitrate.",
      definition:
        "- **Oxidation number:** the charge the central atom would carry if every ligand were removed with its electron pair. Neutral ligands (\\(\\text{NH}_3\\), \\(\\text{H}_2\\text{O}\\), CO, en) count 0; \\(\\text{Cl}^-\\), \\(\\text{CN}^-\\), \\(\\text{NO}_2^-\\) count −1; oxalate counts −2.\n" +
        "- **Coordination number:** the number of donor atoms directly bound to the metal. Each didentate ligand adds 2.\n" +
        "- **Counter ions:** the ions outside the square bracket. With excess \\(\\text{AgNO}_3\\), each chloride counter ion gives one AgCl, so moles of \\(\\text{AgNO}_3\\) used = moles of chloride outside the bracket.\n" +
        "- In a metal carbonyl CO is neutral, so in a neutral carbonyl the metal is in the **zero** oxidation state.",
      formula: {
        label: "Charge balance on the coordination entity",
        latex: "x + \\sum(\\text{ligand charges}) = \\text{charge on the coordination entity}",
        symbols: [{ symbol: "\\(x\\)", meaning: "oxidation number of the central metal" }],
      },
      authoredExample: {
        prompt:
          "For \\([\\text{Pt}(\\text{en})_2]\\text{Cl}_2\\), find (a) the oxidation state of platinum, (b) its coordination number and (c) the moles of \\(\\text{AgNO}_3\\) that react with one mole of the complex.",
        steps: [
          "Two \\(\\text{Cl}^-\\) outside the bracket, so the complex ion is \\([\\text{Pt}(\\text{en})_2]^{2+}\\).",
          "(a) en is neutral: \\(x + 2(0) = +2\\), so \\(x = +2\\).",
          "(b) Each en gives two N donor atoms: \\(2 \\times 2 = 4\\).",
          "(c) Both chlorides are counter ions, so 2 mol of \\(\\text{Cl}^-\\) react with 2 mol of \\(\\text{AgNO}_3\\).",
        ],
        answer: "(a) +2 (b) 4 (c) 2 mol of AgNO₃",
      },
      selfCheckExample: {
        prompt: "Find the oxidation number and the coordination number of copper in \\([\\text{Cu}(\\text{C}_2\\text{O}_4)_2]^{2-}\\).",
        steps: [
          "Oxalate is −2: \\(x + 2(-2) = -2\\), so \\(x = +2\\).",
          "Each oxalate is didentate: \\(2 \\times 2 = 4\\).",
        ],
        answer: "Oxidation number +2; coordination number 4",
      },
      practiceSet: [
        { prompt: "What is the oxidation state of manganese in \\([\\text{Mn}_2(\\text{CO})_{10}]\\)?", answer: "Zero: CO is neutral and the carbonyl carries no charge" },
        { prompt: "How many moles of AgCl does 1 mol of \\([\\text{Co}(\\text{NH}_3)_5(\\text{NO}_2)]\\text{Cl}_2\\) give with excess \\(\\text{AgNO}_3\\)?", answer: "2 mol: both chlorides are outside the bracket" },
        { prompt: "What is the coordination number of nickel in \\([\\text{Ni}(\\text{en})_3]^{2+}\\)?", answer: "6: three didentate en ligands give six N donor atoms" },
      ],
      pyqExampleId: "3b9c0b7d-826d-4ac9-8fc9-13a1f28662f5",
      traps: [
        {
          title: "Counting ligands instead of donor atoms",
          body: "The coordination number counts donor atoms. In [Fe(C₂O₄)₃]³⁻ the three oxalate ions are three ligands but six donor atoms, so the coordination number is 6, not 3.",
        },
        {
          title: "Counting chloride inside the bracket as free",
          body: "A chloride bound to the metal inside the bracket gives no AgCl. Only the chloride ions written outside the bracket react with silver nitrate.",
        },
        {
          title: "Giving nickel a charge in its carbonyl",
          body: "The blank wants the word zero. CO is a neutral ligand and [Ni(CO)₄] is a neutral molecule, so nickel is in the 0 state, not +2 or +4.",
        },
      ],
    },
  ],
};
