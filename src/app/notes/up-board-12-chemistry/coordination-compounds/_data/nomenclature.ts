import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_CC_NOMENCLATURE_NOTE: SubtopicNote = {
  subtopicName: "Nomenclature of Coordination Compounds",
  title: "Naming Complexes by IUPAC Rules and Writing Their Formulas",
  oneLineDefinition:
    "The IUPAC rules for naming coordination compounds: ligand names, alphabetical order, multiplying prefixes, the oxidation state in Roman numerals and the -ate ending of complex anions, and writing the formula back from a name.",
  whyItMatters:
    "55 questions, all from UP Board papers of 2023 to 2026: the most-asked page of the chapter, with fifteen in 2023, six in 2024, twenty in 2025 and fourteen in 2026. Every year Q5 asks the IUPAC names or the formulas of a set of compounds, one mark each, and 2026 added two-mark names of salts in which both ions are complexes, such as [Ni(NH₃)₄][Pt(CN)₄]. A short note on the IUPAC rules was asked in 2023.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upccc-cationname",
      name: "Naming a complex cation or a neutral complex",
      intuition:
        "An IUPAC name is built like a sentence with a fixed word order. The ligands come first, in the order of a dictionary, then the metal, then its oxidation state in brackets. If the complex is a cation, the counter anion follows as a separate word, just as in sodium chloride.",
      definition:
        "- **Cation first, then anion**, as in a simple salt.\n" +
        "- Inside the entity: **ligands first, in alphabetical order**, then the metal. Multiplying prefixes (di, tri, bis) are ignored when sorting.\n" +
        "- **Anionic ligands end in -o:** chlorido (\\(\\text{Cl}^{-}\\)), bromido, cyanido (\\(\\text{CN}^{-}\\)), hydroxido (\\(\\text{OH}^{-}\\)), oxalato (\\(\\text{C}_2\\text{O}_4^{2-}\\)), carbonato, sulphato, nitrito-N (bonded through N), nitrito-O (bonded through O).\n" +
        "- **Neutral ligands keep their names**, except aqua (\\(\\text{H}_2\\text{O}\\)), ammine (\\(\\text{NH}_3\\), with two m), carbonyl (CO) and nitrosyl (NO).\n" +
        "- **Prefixes:** di, tri, tetra, penta, hexa for simple ligands; bis, tris, tetrakis when the ligand name already holds a number, with the ligand in brackets: bis(ethane-1,2-diamine).\n" +
        "- The **oxidation state** of the metal follows it in Roman numerals in brackets, with no space: cobalt(III). Zero is written (0).\n" +
        "- In a **cation or a neutral complex** the metal keeps its plain name (cobalt, platinum, nickel). A neutral complex is named like a cation but stands alone, with no counter ion.\n" +
        "- In a set of names, each name is marked on its own: write all of it, Roman numeral included.",
      formula: {
        label: "Order of parts in the name",
        latex: "\\text{cation} \\;\\to\\; \\text{anion};\\qquad \\text{ligands (A to Z)} \\to \\text{metal} \\to (\\text{oxidation state})",
      },
      authoredExample: {
        prompt: "Write the IUPAC name of \\([\\text{Cr}(\\text{NH}_3)_4(\\text{H}_2\\text{O})\\text{Cl}]\\text{SO}_4\\).",
        steps: [
          "One sulphate (\\(-2\\)) outside, so the complex cation is +2.",
          "Ammonia and water are neutral, chloride is \\(-1\\): \\(x + 0 + 0 - 1 = +2\\), so chromium is +3.",
          "Ligands in alphabetical order: ammine (a, m), aqua (a, q), chlorido (c). With prefixes: tetraammine, aqua, chlorido.",
          "The complex is a cation, so the metal keeps the name chromium; the sulphate is named after it.",
        ],
        answer: "tetraammineaquachloridochromium(III) sulphate",
      },
      selfCheckExample: {
        prompt: "Write the IUPAC name of \\([\\text{Pt}(\\text{en})(\\text{NH}_3)_2]\\text{Cl}_2\\).",
        steps: [
          "Two chlorides outside, so the cation is +2; en and ammonia are neutral, so platinum is +2.",
          "Alphabetical order: ammine (a) before ethane-1,2-diamine (e). One en needs no prefix but stays in brackets.",
        ],
        answer: "diammine(ethane-1,2-diamine)platinum(II) chloride",
      },
      practiceSet: [
        {
          prompt: "Name \\([\\text{Co}(\\text{NH}_3)_4(\\text{NO}_2)\\text{Cl}]^{+}\\), in which the nitrite is bonded through nitrogen.",
          answer: "tetraamminechloridonitrito-N-cobalt(III) ion",
          method: "\\(x - 1 - 1 = +1\\), so cobalt is +3; order: ammine, chlorido, nitrito-N",
        },
        { prompt: "Name \\([\\text{Fe}(\\text{CO})_5]\\).", answer: "pentacarbonyliron(0)" },
        { prompt: "Name \\([\\text{Cr}(\\text{en})_3]\\text{Cl}_3\\).", answer: "tris(ethane-1,2-diamine)chromium(III) chloride" },
      ],
      pyqExampleId: "b4b28050-e891-421e-906f-58e46f82505a",
      traps: [
        {
          title: "Sorting by the prefix",
          body: "Sort by the ligand's own name. Dichlorido is filed under c, not d, so it comes after ammine and aqua and before cyanido.",
        },
        {
          title: "Leaving out (0) or the Roman numeral",
          body: "A neutral carbonyl still shows the oxidation state: pentacarbonyliron(0). A name without it is incomplete.",
        },
        {
          title: "Spelling ammine with one m",
          body: "Amine with one m is an organic name. The \\(\\text{NH}_3\\) ligand is ammine, so \\([\\text{Ni}(\\text{NH}_3)_6]^{2+}\\) is hexaamminenickel(II).",
        },
        {
          title: "Treating en as a charged ligand",
          body: "Ethane-1,2-diamine is neutral. In \\([\\text{Co}(\\text{en})_2\\text{Cl}_2]\\text{Cl}\\) only the two chlorido ligands and the one chloride outside carry charge: \\(x - 2 = +1\\), so cobalt is +3.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upccc-anionname",
      name: "Complex anions: the -ate ending, and salts of two complex ions",
      intuition:
        "When the complex is the negative part of a salt, the metal's name changes to show it: cobalt becomes cobaltate, nickel becomes nickelate. Iron and silver switch to their Latin roots, ferrate and argentate. The positive ion is still named first, exactly as in potassium chloride.",
      definition:
        "- When the coordination entity is an **anion**, the metal's name ends in **-ate**: cobaltate, nickelate, chromate, aluminate, platinate, zincate, mercurate.\n" +
        "- For some metals the **Latin** name is used in the anion: iron becomes **ferrate**, silver becomes **argentate**.\n" +
        "- The simple cation (potassium, sodium, caesium) is named first and carries no number prefix: \\(\\text{K}_3[\\text{Fe}(\\text{CN})_6]\\) is potassium hexacyanidoferrate(III).\n" +
        "- **Both ions complex:** name the cation complex first (plain metal name), then the anion complex (-ate). Work out each metal's oxidation state from its own ion. \\([\\text{Ag}(\\text{NH}_3)_2][\\text{Ag}(\\text{CN})_2]\\) is diamminesilver(I) dicyanidoargentate(I).\n" +
        "- A simple metal cation also gets its oxidation state: \\(\\text{Fe}_4[\\text{Fe}(\\text{CN})_6]_3\\) (Prussian blue) is iron(III) hexacyanidoferrate(II).",
      table: {
        columns: ["Compound", "Complex ion", "Metal state", "IUPAC name"],
        rows: [
          { cells: ["K₂[Zn(OH)₄]", "[Zn(OH)₄]²⁻", "+2", "potassium tetrahydroxidozincate(II)"] },
          { cells: ["Na₃[Co(NO₂)₆]", "[Co(NO₂)₆]³⁻", "+3", "sodium hexanitrito-N-cobaltate(III)"] },
          { cells: ["K₂[PdCl₄]", "[PdCl₄]²⁻", "+2", "potassium tetrachloridopalladate(II)"] },
          { cells: ["K[Ag(CN)₂]", "[Ag(CN)₂]⁻", "+1", "potassium dicyanidoargentate(I)"] },
          {
            cells: ["[Co(NH₃)₆][Cr(C₂O₄)₃]", "[Co(NH₃)₆]³⁺ and [Cr(C₂O₄)₃]³⁻", "Co +3, Cr +3", "hexaamminecobalt(III) trioxalatochromate(III)"],
            noteAmber: "Board 2026 set names of salts like this, where both ions are complexes, as two-mark questions (Q2).",
            pyqExampleId: "357953e4-1122-41ac-a4ee-c88faf333e55",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Write the IUPAC name of \\(\\text{K}_2[\\text{Ni}(\\text{C}_2\\text{O}_4)_2]\\).",
        steps: [
          "Two \\(\\text{K}^{+}\\) outside, so the complex anion is \\(-2\\): \\(x + 2(-2) = -2\\), so nickel is +2.",
          "Two oxalato ligands give dioxalato; the anion takes the ending nickelate.",
        ],
        answer: "potassium dioxalatonickelate(II)",
      },
      practiceSet: [
        { prompt: "Name \\(\\text{K}_4[\\text{Fe}(\\text{CN})_6]\\).", answer: "potassium hexacyanidoferrate(II)" },
        { prompt: "What name does iron take inside a complex anion?", answer: "Ferrate" },
        {
          prompt: "Name \\([\\text{Cu}(\\text{NH}_3)_4][\\text{PtCl}_4]\\).",
          answer: "tetraamminecopper(II) tetrachloridoplatinate(II)",
          method: "Cation \\([\\text{Cu}(\\text{NH}_3)_4]^{2+}\\): Cu +2. Anion \\([\\text{PtCl}_4]^{2-}\\): Pt +2",
        },
      ],
      pyqExampleId: "479fdecb-14b8-4462-8beb-7f87973e831b",
      traps: [
        {
          title: "Putting -ate on a cation",
          body: "The -ate ending is only for a complex anion. In \\([\\text{Co}(\\text{NH}_3)_6]^{3+}\\) the metal stays cobalt; in \\([\\text{CoCl}_4]^{2-}\\) it becomes cobaltate.",
        },
        {
          title: "Writing ironate",
          body: "In an anion iron takes its Latin name: hexacyanidoferrate, never hexacyanidoironate.",
        },
        {
          title: "One oxidation state for two metals",
          body: "When both ions are complexes, find each metal's state from its own ion. In \\([\\text{Cu}(\\text{NH}_3)_4][\\text{PtCl}_6]\\) copper is +2 and platinum is +4: tetraamminecopper(II) hexachloridoplatinate(IV).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upccc-formula",
      name: "Writing the formula from an IUPAC name",
      intuition:
        "A name is a recipe. Read off the metal and its oxidation state, list the ligands with their charges, add up the charge inside the bracket, then bring in just enough counter ions to make the whole compound neutral.",
      definition:
        "- **Central atom first**, then the ligands in alphabetical order, the whole entity inside **square brackets**. Polyatomic ligands and abbreviations go in **round brackets**: \\((\\text{NH}_3)\\), \\((\\text{en})\\), \\((\\text{CO}_3)\\).\n" +
        "- **Steps:** (i) the metal and its oxidation state from the name; (ii) each ligand with its charge; (iii) charge of the entity = metal state + ligand charges; (iv) counter ions to make the compound neutral.\n" +
        "- An -ate ending means the entity is an anion, so the cation named first (potassium, sodium) is written in front, outside the bracket.\n" +
        "- A charged entity written on its own carries its charge as a right superscript: \\([\\text{Co}(\\text{CN})_6]^{3-}\\).\n" +
        "- A name with no counter ion and no word 'ion' is a neutral complex, as \\([\\text{Pt}(\\text{NH}_3)_2\\text{Cl}_2]\\).",
      formula: {
        label: "Charge on the coordination entity",
        latex: "\\text{charge of entity} = (\\text{oxidation state of metal}) + \\sum (\\text{ligand charges})",
      },
      authoredExample: {
        prompt: "Write the formulas of (a) potassium hexacyanidomanganate(III) (b) tetraamminedichloridoplatinum(IV) nitrate.",
        steps: [
          "(a) Mn is +3 and six \\(\\text{CN}^{-}\\) give \\(-6\\): the anion is \\([\\text{Mn}(\\text{CN})_6]^{3-}\\). Three \\(\\text{K}^{+}\\) balance it: \\(\\text{K}_3[\\text{Mn}(\\text{CN})_6]\\).",
          "(b) Pt is +4, four \\(\\text{NH}_3\\) are 0 and two \\(\\text{Cl}^{-}\\) are \\(-2\\): the cation is \\([\\text{Pt}(\\text{NH}_3)_4\\text{Cl}_2]^{2+}\\).",
          "Two \\(\\text{NO}_3^{-}\\) balance it, written in brackets because nitrate is polyatomic: \\([\\text{Pt}(\\text{NH}_3)_4\\text{Cl}_2](\\text{NO}_3)_2\\).",
        ],
        answer: "(a) \\(\\text{K}_3[\\text{Mn}(\\text{CN})_6]\\) (b) \\([\\text{Pt}(\\text{NH}_3)_4\\text{Cl}_2](\\text{NO}_3)_2\\)",
      },
      selfCheckExample: {
        prompt: "Write the formula of pentaamminesulphatocobalt(III) bromide.",
        steps: [
          "Co is +3, five \\(\\text{NH}_3\\) are 0, sulphate is \\(-2\\): the cation is \\([\\text{Co}(\\text{NH}_3)_5(\\text{SO}_4)]^{+}\\).",
          "One \\(\\text{Br}^{-}\\) balances it.",
        ],
        answer: "\\([\\text{Co}(\\text{NH}_3)_5(\\text{SO}_4)]\\text{Br}\\)",
      },
      practiceSet: [
        {
          prompt: "Write the formula of tris(ethane-1,2-diamine)cobalt(III) sulphate.",
          answer: "\\([\\text{Co}(\\text{en})_3]_2(\\text{SO}_4)_3\\): two +3 cations balance three sulphates",
        },
        { prompt: "Write the formula of potassium tetrachloridoplatinate(II).", answer: "\\(\\text{K}_2[\\text{PtCl}_4]\\)" },
        { prompt: "Write the formula of hexaamminenickel(II) chloride.", answer: "\\([\\text{Ni}(\\text{NH}_3)_6]\\text{Cl}_2\\)" },
      ],
      pyqExampleId: "e7eebf8c-2cd7-4015-8d27-2a609b94fdc8",
      traps: [
        {
          title: "Putting the counter ion inside the bracket",
          body: "Only the metal and its ligands go inside the square bracket. Potassium, chloride or sulphate named as a separate word stays outside.",
        },
        {
          title: "Not balancing the charges",
          body: "Sulphate is \\(-2\\). A +3 complex cation needs the ratio two cations to three sulphates, not one to one.",
        },
        {
          title: "Dropping the round brackets",
          body: "Write \\((\\text{en})_2\\), \\((\\text{H}_2\\text{O})_2\\) and \\((\\text{CO}_3)\\). Without brackets 'Co3' reads as three cobalt atoms; one 2026 paper itself printed (Co3) for the carbonate ligand.",
        },
      ],
    },
  ],
};
