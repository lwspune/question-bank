import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_CC_NAMING_NOTE: SubtopicNote = {
  subtopicName: "Nomenclature of Coordination Compounds",
  title: "IUPAC Names and Formulas of Coordination Compounds",
  oneLineDefinition:
    "To name a complex, name the cation first, list the ligands in alphabetical order before the metal, give the metal's oxidation state in Roman numerals, and add -ate to the metal when the complex is an anion; to write a formula, reverse the steps and balance the charge with counter ions.",
  whyItMatters:
    "7 questions, set in every year from 2023 to 2026, all of them written but one. They ask IUPAC names of salts such as [Co(NH₃)₆]Cl₃ and K₂[Ni(CN)₄] (2023), K₂[HgI₄] and [Cr(H₂O)₆]Cl₃ (2024) and K₂[PdCl₄] (2025), and formulas from names: a zincate and tetracarbonylnickel(0) (2024), a carbonato cobalt complex (2025), a nitrito-O complex and an oxalato chromate (2026), and Prussian blue as a one-mark part (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpccc-formula-to-name",
      name: "From formula to IUPAC name",
      intuition:
        "An IUPAC name is read in a fixed order, like an address. Who is the cation? Which ligands, in alphabetical order? Which metal, with what charge? Answer those three and the name writes itself.",
      definition:
        "- **Cation first, then anion,** whether the complex is the cation or the anion.\n" +
        "- **Ligands in alphabetical order before the metal.** Prefixes di, tri, tetra do not count for the order: triammine sorts under a, dichlorido under c.\n" +
        "- **Ligand names:** anionic ligands end in -o (chlorido, cyanido, hydroxido, oxalato, carbonato, nitrito-N, nitrito-O). Neutral ligands keep their names except aqua (H₂O), ammine (NH₃), carbonyl (CO) and nitrosyl (NO).\n" +
        "- **Bis, tris, tetrakis** for a ligand whose name already has a number in it, as bis(ethane-1,2-diamine).\n" +
        "- **Oxidation state** in Roman numerals in brackets after the metal, (0) for zero.\n" +
        "- **Anionic complex:** the metal ends in -ate (cobaltate, nickelate, zincate, palladate), with Latin roots for some: ferrate (Fe), cuprate (Cu), argentate (Ag), aurate (Au), plumbate (Pb), stannate (Sn).",
      table: {
        columns: ["Formula", "IUPAC name"],
        rows: [
          { cells: ["[Co(NH₃)₅Cl]Cl₂", "Pentaamminechloridocobalt(III) chloride"] },
          { cells: ["K₃[Fe(CN)₆]", "Potassium hexacyanidoferrate(III)"] },
          { cells: ["K[Ag(CN)₂]", "Potassium dicyanidoargentate(I)"] },
          { cells: ["[CoCl₂(en)₂]Cl", "Dichloridobis(ethane-1,2-diamine)cobalt(III) chloride"] },
          { cells: ["[Pt(NH₃)₂Cl(NO₂)]", "Diamminechloridonitrito-N-platinum(II)"] },
        ],
      },
      practiceSet: [
        { prompt: "Write the IUPAC name of [Ni(NH₃)₆]Cl₂.", answer: "Hexaamminenickel(II) chloride" },
        { prompt: "Write the IUPAC name of Na₃[AlF₆].", answer: "Sodium hexafluoridoaluminate(III)" },
        { prompt: "Write the IUPAC name of [Cu(H₂O)₄]SO₄.", answer: "Tetraaquacopper(II) sulphate" },
      ],
      pyqExampleId: "c25a4622-7dda-4c97-9fd9-7987dca04eb2",
      traps: [
        {
          title: "Ammine spelt amine",
          body: "Coordinated NH₃ is ammine, with two m. Amine (one m) is an organic NH₂ compound. Water is aqua, not aquo.",
        },
        {
          title: "No -ate on an anionic complex",
          body: "When the complex is the anion the metal takes -ate: in a potassium salt nickel becomes nickelate and mercury becomes mercurate. A cationic complex keeps the plain metal name.",
        },
        {
          title: "Leaving out the Roman numeral",
          body: "The oxidation state in brackets carries the mark. Work it out from the charges every time; for a neutral carbonyl it is (0).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpccc-name-to-formula",
      name: "From IUPAC name to formula",
      intuition:
        "Run the name backwards. Build the bracket from the metal and its ligands, add up the charges to see what charge the bracket carries, and then add just enough counter ions to make the whole compound neutral.",
      definition:
        "- Inside the bracket: the central atom first, then the ligands in alphabetical order. Polyatomic ligands go in round brackets, as (NO₂), (en), (C₂O₄).\n" +
        "- Charge on the bracket = oxidation state of the metal + charges of the anionic ligands.\n" +
        "- Balance that charge with the counter ions named in the compound.\n" +
        "- Nitrito-N is written (NO₂), bound through N; nitrito-O is written (ONO), bound through O.\n" +
        "- In a name such as iron(III) hexacyanidoferrate(II), the cation is the simple Fe³⁺ ion and the anion is the complex [Fe(CN)₆]⁴⁻. Take the smallest whole numbers that balance 3+ against 4−: four cations, three anions.",
      formula: {
        label: "Charge on the bracket",
        latex: "\\text{charge} = \\text{oxidation state of the metal} + \\sum(\\text{charges of the anionic ligands})",
      },
      authoredExample: {
        prompt: "Write the formula of dichloridobis(ethane-1,2-diamine)platinum(IV) nitrate.",
        steps: [
          "Metal Pt(IV); ligands two Cl⁻ and two neutral en.",
          "Charge on the bracket: \\(+4 + 2(-1) = +2\\).",
          "Nitrate is \\(\\text{NO}_3^-\\), so two are needed outside.",
          "Formula: \\([\\text{PtCl}_2(\\text{en})_2](\\text{NO}_3)_2\\).",
        ],
        answer: "[PtCl₂(en)₂](NO₃)₂",
      },
      selfCheckExample: {
        prompt: "Write the formula of potassium hexacyanidocobaltate(III).",
        steps: ["\\(+3 + 6(-1) = -3\\), so three K⁺ go outside."],
        answer: "K₃[Co(CN)₆]",
      },
      practiceSet: [
        { prompt: "Write the formula of tetraamminecopper(II) sulphate.", answer: "[Cu(NH₃)₄]SO₄" },
        { prompt: "Write the formula of sodium hexanitrito-N-cobaltate(III).", answer: "Na₃[Co(NO₂)₆]" },
      ],
      pyqExampleId: "d4c9741d-89a9-4823-96c4-5c683eaf309b",
      traps: [
        {
          title: "Counter ions from the metal's charge alone",
          body: "Take away the anionic ligands' charge first. Co(III) with one carbonato ligand, CO₃²⁻, makes a complex ion of charge +1, so only one chloride goes outside.",
        },
        {
          title: "Nitrito-N and nitrito-O written the same way",
          body: "The name tells you the donor atom. Bound through N, write (NO₂); bound through O, write (ONO). Mixing them describes the other linkage isomer.",
        },
      ],
    },
  ],
};
