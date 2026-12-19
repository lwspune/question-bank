import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_CC_NOMENCLATURE_NOTE: SubtopicNote = {
  subtopicName: "Nomenclature of Coordination Compounds",
  title: "IUPAC Names and Formulas of Complexes",
  oneLineDefinition:
    "Name the cation first; inside the complex, name ligands alphabetically before the metal, give the metal's oxidation state in Roman numerals, and end an anionic complex in -ate (ferrate, cuprate, argentate).",
  whyItMatters:
    "5 questions: three from 2025 and one each from 2024 and 2026. Short answers ask the formula of tetraammineaquachloridocobalt(III) chloride and the name of K₃[Cr(C₂O₄)₃] (2025), and the names of [Co(NH₃)₅Cl]Cl₂ and K₃[Fe(C₂O₄)₃] (2026). The MCQs ask the IUPAC names of K₃[Fe(CN)₆] (2024) and [Co(NH₃)₆]Cl₃ (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhccc-naming",
      name: "Naming a complex compound",
      intuition:
        "A complex's name is built like a sentence in a fixed order: who is outside, then the ligands in alphabetical order, then the metal with its charge. Once you know the pattern, every name is the same exercise.",
      definition:
        "- **Cation first, anion second**, as in any salt.\n" +
        "- **Inside the complex:** ligands in alphabetical order, then the metal, then its oxidation state in Roman numerals in brackets.\n" +
        "- **Ligand names:** anions end in -o (chlorido, cyanido, oxalato, hydroxido); neutral ligands keep special names: NH₃ ammine, H₂O aqua, CO carbonyl, en ethane-1,2-diamine.\n" +
        "- **Prefixes:** di, tri, tetra, penta, hexa; for ligands with a number in their name, bis, tris.\n" +
        "- **Anionic complex:** the metal ends in -ate, with Latin roots for some: ferrate (Fe), cuprate (Cu), argentate (Ag), aurate (Au), plumbate (Pb).",
      table: {
        columns: ["Formula", "IUPAC name"],
        rows: [
          { cells: ["[Cu(NH₃)₄]SO₄", "Tetraamminecopper(II) sulphate"] },
          { cells: ["K₄[Fe(CN)₆]", "Potassium hexacyanoferrate(II)"] },
          { cells: ["[Co(NH₃)₄Cl₂]Cl", "Tetraamminedichloridocobalt(III) chloride"] },
          { cells: ["K₂[Zn(OH)₄]", "Potassium tetrahydroxidozincate(II)"] },
          { cells: ["[Pt(NH₃)₂Cl₂]", "Diamminedichloridoplatinum(II)"] },
        ],
      },
      practiceSet: [
        { prompt: "Name [Cr(H₂O)₆]Cl₃.", answer: "Hexaaquachromium(III) chloride" },
        { prompt: "Name K₂[PtCl₆].", answer: "Potassium hexachloridoplatinate(IV)" },
        { prompt: "What ending does the metal take in an anionic complex?", answer: "-ate (for example ferrate, cobaltate)" },
      ],
      pyqExampleId: "8600c888-95ce-4ccc-98b1-536f41b7c003",
      traps: [
        {
          title: "Common name for the IUPAC name",
          body: "'Potassium ferricyanide' is a common name. The IUPAC name is potassium hexacyanoferrate(III).",
        },
        {
          title: "No -ate on an anionic complex",
          body: "In K₃[Fe(C₂O₄)₃] the complex is an anion, so iron is 'ferrate': potassium trioxalatoferrate(III).",
        },
        {
          title: "Counter ions named as ligands",
          body: "Ions OUTSIDE the bracket are named separately: [Co(NH₃)₆]Cl₃ is hexaamminecobalt(III) chloride, not a trichlorido complex.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhccc-formula",
      name: "Writing the formula from a name",
      intuition:
        "Work in reverse: put the metal and its ligands inside the bracket, add up their charges to get the charge on the complex ion, then add just enough counter ions to make the compound neutral.",
      definition:
        "- Write the metal first inside the square bracket, then the ligands (anionic before neutral is common; any consistent order is accepted).\n" +
        "- **Charge of the complex ion** = oxidation state of the metal + sum of ligand charges.\n" +
        "- Add counter ions outside the bracket to balance that charge.",
      formula: {
        label: "Charge of the complex ion",
        latex: "\\text{charge} = \\text{oxidation state of metal} + \\sum(\\text{ligand charges})",
      },
      authoredExample: {
        prompt: "Write the formula of pentaamminenitrito-N-cobalt(III) sulphate.",
        steps: [
          "Ligands: five NH₃ (0) and one NO₂⁻ (−1) bound through N; metal Co(III).",
          "Charge = +3 + 0 − 1 = +2.",
          "One SO₄²⁻ balances it: [Co(NH₃)₅(NO₂)]SO₄.",
        ],
        answer: "[Co(NH₃)₅(NO₂)]SO₄",
      },
      selfCheckExample: {
        prompt: "Write the formula of potassium tetracyanidonickelate(II).",
        steps: ["Ni²⁺ + 4CN⁻ gives [Ni(CN)₄]²⁻; two K⁺ balance it."],
        answer: "K₂[Ni(CN)₄]",
      },
      practiceSet: [
        { prompt: "Write the formula of hexaamminechromium(III) chloride.", answer: "[Cr(NH₃)₆]Cl₃" },
        { prompt: "What is the charge on the complex ion in dichloridobis(ethane-1,2-diamine)cobalt(III)?", answer: "+1 (+3 − 2)" },
      ],
      pyqExampleId: "bdb7444a-2830-4b5a-9710-b7a816237130",
      traps: [
        {
          title: "Counter ions from the metal's charge alone",
          body: "Subtract the anionic ligands first: Co(III) with one chlorido ligand makes a 2+ complex ion, needing two Cl⁻ outside, not three.",
        },
      ],
    },
  ],
};
