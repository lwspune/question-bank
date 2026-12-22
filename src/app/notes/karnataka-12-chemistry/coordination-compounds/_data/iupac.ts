import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_CC_IUPAC_NOTE: SubtopicNote = {
  subtopicName: "Nomenclature of Coordination Compounds",
  title: "IUPAC Names of Coordination Compounds",
  oneLineDefinition:
    "An IUPAC name lists the cation first; inside the coordination entity the ligands come in alphabetical order before the metal, the metal takes the ending -ate only in a complex anion, and its oxidation state follows in Roman numerals in brackets.",
  whyItMatters:
    "1 question: a 2024 Part A MCQ asking the correct name of [Pt(NH₃)₂Cl₂]. Names are also asked inside longer answers (a 2025 splitting question and a 2026 carbonyl question both wanted a name), so the rules earn marks well beyond this page.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kaccc-naming-steps",
      name: "Naming a complex in four steps",
      intuition:
        "Read the formula from the outside in. First decide whether the bracket is a cation, an anion or a neutral molecule, because that decides the metal's ending. Then find the metal's oxidation state from the charges. Only then write the ligands in alphabetical order, with their counting prefixes, in front of the metal.",
      definition:
        "- **Step 1. Charge on the entity:** from the counter ions (none for a neutral complex).\n" +
        "- **Step 2. Oxidation state** of the metal from the charge balance; it is written in Roman numerals in brackets after the metal, (0) for zero.\n" +
        "- **Step 3. Ligands in alphabetical order** of their names, ignoring the prefixes di, tri, tetra. Anionic ligands end in -o (chlorido, cyanido, oxalato, nitrito-N); neutral ligands keep their names except aqua (H₂O), ammine (NH₃), carbonyl (CO) and nitrosyl (NO). For a ligand whose name already has a number, use bis, tris, tetrakis with brackets: tris(ethane-1,2-diamine).\n" +
        "- **Step 4. The metal:** in a cation or a neutral complex it keeps its element name (cobalt, platinum); in an anion it ends in -ate (cobaltate, platinate; ferrate for iron, argentate for silver).\n" +
        "- The **cation is named first**, then the anion, as two words.",
      formula: {
        label: "Order of the parts in a name",
        latex: "\\text{cation} \\;+\\; \\text{ligands (A to Z)} + \\text{metal}(\\text{-ate if anion}) + (\\text{Roman numeral}) \\;+\\; \\text{anion}",
      },
      authoredExample: {
        prompt: "Write the IUPAC name of \\([\\text{Pt}(\\text{NH}_3)_4(\\text{NO}_2)\\text{Cl}]\\text{SO}_4\\), in which the nitrite ion is bound through nitrogen.",
        steps: [
          "One \\(\\text{SO}_4^{2-}\\) outside, so the complex ion is a cation with charge +2.",
          "Oxidation state: \\(x + 4(0) + (-1) + (-1) = +2\\), so \\(x = +4\\), written (IV).",
          "Ligands in alphabetical order: ammine (a), chlorido (c), nitrito-N (n); four ammine gives tetraammine.",
          "A cation, so the metal stays platinum. The sulphate anion is named last.",
        ],
        answer: "Tetraamminechloridonitrito-N-platinum(IV) sulphate",
      },
      selfCheckExample: {
        prompt: "Write the IUPAC name of \\(\\text{Na}_3[\\text{Cr}(\\text{C}_2\\text{O}_4)_3]\\).",
        steps: [
          "Three \\(\\text{Na}^+\\) outside, so the complex ion is an anion of charge −3 and chromium becomes chromate.",
          "\\(x + 3(-2) = -3\\), so \\(x = +3\\).",
        ],
        answer: "Sodium trioxalatochromate(III)",
      },
      practiceSet: [
        { prompt: "Write the IUPAC name of \\([\\text{Co}(\\text{NH}_3)_5(\\text{H}_2\\text{O})]\\text{Cl}_3\\).", answer: "Pentaammineaquacobalt(III) chloride (ammine before aqua: m comes before q)" },
        { prompt: "Write the formula of diamminesilver(I) chloride.", answer: "\\([\\text{Ag}(\\text{NH}_3)_2]\\text{Cl}\\)" },
        { prompt: "Write the IUPAC name of \\(\\text{K}_2[\\text{Zn}(\\text{CN})_4]\\).", answer: "Potassium tetracyanidozincate(II)" },
      ],
      pyqExampleId: "036795ac-3333-4056-9bbd-660558fc39ef",
      traps: [
        {
          title: "Putting -ate on a neutral complex",
          body: "The ending -ate belongs only to a complex ANION. A neutral complex such as [Co(NH₃)₃Cl₃] keeps the plain metal name: triamminetrichloridocobalt(III), never a cobaltate.",
        },
        {
          title: "Alphabetising by the prefix",
          body: "Sort ligands by their own names, not by di, tri or tetra. Tetraaqua sorts under a and dichlorido under c, so the right order is tetraaquadichlorido, not dichloridotetraaqua.",
        },
        {
          title: "Writing (0) out of habit",
          body: "The Roman numeral is the worked oxidation state. Write (0) only when it really is zero, as in a carbonyl. A neutral complex that carries anionic ligands always has a positive metal.",
        },
      ],
    },
  ],
};
