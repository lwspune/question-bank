import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_CC_NAMING_NOTE: SubtopicNote = {
  subtopicName: "Nomenclature of Coordination Compounds",
  title: "IUPAC Names of Complex Cations, Anions and Their Salts",
  oneLineDefinition:
    "An IUPAC name gives the cation before the anion; inside the complex the ligands come first in alphabetical order, then the metal with its oxidation state in Roman numerals, and the metal name ends in -ate when the complex is an anion.",
  whyItMatters:
    "3 questions, one each in 2023, 2025 and 2026, and every one asks IUPAC names. The 2023 paper asked three at once (a copper aqua ion, a cobalt ammine bromide and a cyanide ferrate ion), 2025 asked one potassium oxalato salt, and 2026 asked a chlorido cobalt ammine salt and another potassium oxalato salt. Each name is a mark if the order, the ligand names and the Roman numeral are all right.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjccc-name-order",
      name: "Naming a cationic or neutral complex",
      intuition:
        "Read the formula in a fixed order. First find the charge on the metal. Then write the ligands alphabetically with their number prefixes, then the plain metal name with the charge in brackets, and last the anion outside the bracket.",
      definition:
        "- **Cation first, then anion**, for every salt.\n" +
        "- **Ligands before the metal, in alphabetical order.** The prefixes di, tri, tetra, penta, hexa are ignored when sorting: pentaammine sorts under a.\n" +
        "- **Neutral ligands** keep their own names, except aqua (H₂O), ammine (NH₃), carbonyl (CO) and nitrosyl (NO).\n" +
        "- **Anionic ligands** end in -o or -ido: chlorido, bromido, cyanido, hydroxido, oxalato, nitrito-N.\n" +
        "- A ligand whose name already holds a number, such as ethane-1,2-diamine, takes bis, tris, tetrakis, with the name in brackets.\n" +
        "- **Oxidation state** of the metal follows its name in Roman numerals in brackets. A cationic or neutral complex keeps the plain metal name.",
      formula: {
        label: "Order of an IUPAC name",
        latex: "\\text{cation} \\to \\text{ligands (alphabetical, with prefixes)} \\to \\text{metal(oxidation state)} \\to \\text{anion}",
      },
      authoredExample: {
        prompt: "Write the IUPAC name of [Cr(NH₃)₄Br₂]NO₃.",
        steps: [
          "One NO₃⁻ outside, so the complex ion is \\([\\text{Cr(NH}_3)_4\\text{Br}_2]^{+}\\).",
          "NH₃ is neutral, each bromido is \\(-1\\): \\(x + 0 + 2(-1) = +1\\), so \\(x = +3\\).",
          "Ligands in order, prefixes ignored: ammine (a) before bromido (b), giving tetraamminedibromido.",
          "The complex is a cation, so the metal stays chromium: chromium(III). The anion is nitrate.",
        ],
        answer: "Tetraamminedibromidochromium(III) nitrate",
      },
      selfCheckExample: {
        prompt: "Write the IUPAC name of [Cr(en)₃]Cl₃.",
        steps: ["en is neutral, so Cr is +3; en already has numbers in its name, so use tris."],
        answer: "Tris(ethane-1,2-diamine)chromium(III) chloride",
      },
      practiceSet: [
        { prompt: "Write the IUPAC name of [Pt(NH₃)₄]Cl₂.", answer: "Tetraammineplatinum(II) chloride" },
        { prompt: "Write the IUPAC name of [Ag(NH₃)₂]Cl.", answer: "Diamminesilver(I) chloride" },
        { prompt: "Write the IUPAC name of [Ni(H₂O)₆]²⁺.", answer: "Hexaaquanickel(II) ion" },
      ],
      pyqExampleId: "75d1374e-9ca5-45a7-9ed2-3cd69926fafa",
      traps: [
        {
          title: "Ammine spelt amine",
          body: "Bound NH₃ is ammine, with a double m. Amine is an organic compound. Write aqua for water, never aquo.",
        },
        {
          title: "Roman numeral missed or wrong",
          body: "Work out the metal's charge from the counter ions and the anionic ligands before naming. A name with no oxidation state, or the number of counter ions put in its place, loses the mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjccc-ate-ending",
      name: "Naming a complex anion: the -ate ending",
      intuition:
        "When the square bracket carries a negative charge, the complex is the anion, so it is named second, after the simple cation, and the metal takes the ending -ate. Some metals use their Latin names for this.",
      definition:
        "- The simple cation (K⁺, Na⁺) is named first, as potassium or sodium.\n" +
        "- The ligands are named and ordered exactly as for a cation.\n" +
        "- The metal ends in **-ate**: cobaltate, nickelate, chromate, aluminate, zincate, platinate.\n" +
        "- Latin roots for some metals: **ferrate** (Fe), **cuprate** (Cu), **argentate** (Ag), **aurate** (Au), **plumbate** (Pb), **stannate** (Sn).\n" +
        "- Oxalate, C₂O₄²⁻, is a didentate ligand of charge 2−; three of them give the bracket a charge of 6− before the metal is added.",
      table: {
        columns: ["Formula", "IUPAC name"],
        rows: [
          { cells: ["K₄[Fe(CN)₆]", "Potassium hexacyanidoferrate(II)"] },
          { cells: ["K₂[Ni(CN)₄]", "Potassium tetracyanidonickelate(II)"] },
          { cells: ["Na₂[Zn(OH)₄]", "Sodium tetrahydroxidozincate(II)"] },
          { cells: ["K₂[PtCl₆]", "Potassium hexachloridoplatinate(IV)"] },
          { cells: ["K[Au(CN)₂]", "Potassium dicyanidoaurate(I)"] },
          { cells: ["K₃[Fe(C₂O₄)₃]", "Potassium trioxalatoferrate(III)"], noteAmber: "Board 2020 asked this name, and 2025 and 2026 asked the chromium and aluminium salts of the same shape." },
        ],
      },
      practiceSet: [
        { prompt: "Write the IUPAC name of K₂[Zn(CN)₄].", answer: "Potassium tetracyanidozincate(II)" },
        { prompt: "Write the IUPAC name of Na₂[CuCl₄].", answer: "Sodium tetrachloridocuprate(II)" },
        { prompt: "Write the IUPAC name of K[PtCl₃(NH₃)].", answer: "Potassium amminetrichloridoplatinate(II)" },
      ],
      pyqExampleId: "c50fcb0a-ebe1-4120-986f-1687ea3c6e17",
      traps: [
        {
          title: "Forgetting -ate",
          body: "In a potassium or sodium salt the complex is the anion, so the metal must end in -ate. Potassium tetracyanidonickel(II) is wrong; nickelate(II) is right.",
        },
        {
          title: "Ironate or copperate",
          body: "Iron, copper, silver and gold use Latin roots in an anion: ferrate, cuprate, argentate, aurate. In a cationic complex they keep the English names iron and copper.",
        },
      ],
    },
  ],
};
