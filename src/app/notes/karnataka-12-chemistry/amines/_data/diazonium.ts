import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_AM_DIAZONIUM_NOTE: SubtopicNote = {
  subtopicName: "Chemical Reactions of Diazonium Salts",
  title: "Diazonium Salts at Work: Azo Coupling and the Sandmeyer Swaps",
  oneLineDefinition:
    "A diazonium salt either keeps its N=N and couples with phenol or aniline to give a coloured azo dye (electrophilic substitution), or loses N₂ and hands its place on the ring to Cl, Br, CN, I, F, H, OH or NO₂.",
  whyItMatters:
    "1 question, a 2026 MCQ asking what kind of reaction forms p-hydroxyazobenzene from benzenediazonium chloride and phenol. Coupling is the favourite here: the 2024 and 2026 long answers also asked it, with phenol and with aniline (those parts sit with the preparation of amines).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacam-azo-coupling",
      name: "Coupling: the N=N bridge stays",
      intuition:
        "The diazonium ion is short of electrons, so it hunts for a ring that has plenty. Phenol and aniline are such rings, and their para position is the richest spot. The ion attacks there, a hydrogen leaves, and the two rings end up joined by -N=N-, a long conjugated chain that absorbs visible light. That is why the products are dyes.",
      definition:
        "- In coupling the **diazo group is retained**: no nitrogen gas is given off.\n" +
        "- **With phenol** (in alkaline solution), the phenol couples at its **para position**, giving **p-hydroxyazobenzene**, an **orange dye**: \\(\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{C}_6\\text{H}_5\\text{OH} \\xrightarrow{\\text{OH}^-} \\text{C}_6\\text{H}_5\\text{N=NC}_6\\text{H}_4\\text{OH} + \\text{Cl}^- + \\text{H}_2\\text{O}\\).\n" +
        "- **With aniline** (mildly acidic solution) it gives **p-aminoazobenzene**, a **yellow dye**.\n" +
        "- The diazonium ion is the **electrophile**, so coupling is an **electrophilic substitution** on the phenol or aniline ring.\n" +
        "- Azo compounds have an extended conjugated system with both rings joined through -N=N-; they are often **coloured** and are used as **dyes**.",
      table: {
        columns: ["Couples with", "Medium", "Product", "Colour"],
        rows: [
          { cells: ["Phenol, C₆H₅OH", "Alkaline (OH⁻)", "p-Hydroxyazobenzene", "Orange"] },
          { cells: ["Aniline, C₆H₅NH₂", "Mildly acidic (H⁺)", "p-Aminoazobenzene", "Yellow"] },
        ],
      },
      practiceSet: [
        { prompt: "Why are azo compounds coloured?", answer: "Both rings are joined through -N=N-, giving an extended conjugated system that absorbs visible light" },
        { prompt: "At which position of aniline does the benzenediazonium ion couple?", answer: "The para position" },
        { prompt: "Is nitrogen gas given off when a diazonium salt couples with phenol?", answer: "No: the diazo group stays in the azo product" },
      ],
      pyqExampleId: "e3c6a6de-98c4-4814-b369-bc4934f4efd8",
      traps: [
        {
          title: "Calling coupling nucleophilic",
          body: "The diazonium ion lacks electrons and attacks the electron-rich ring, so it is an electrophile and coupling is electrophilic substitution.",
        },
        {
          title: "Nitrogen gas in a coupling equation",
          body: "N₂ leaves only in the replacement reactions. In coupling the N=N stays as the bridge between the two rings.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kacam-replace-n2",
      name: "Replacing the diazonium group: Sandmeyer and the others",
      intuition:
        "N₂ is a very stable molecule, so the diazonium group leaves readily. Offer the ring a new partner (a halide or cyanide with copper(I), iodide, water, a mild reducing agent) and nitrogen bubbles away while the partner takes its place.",
      definition:
        "- **Sandmeyer reaction:** Cl, Br or CN is put on the ring with the copper(I) salt and its acid: CuCl/HCl, CuBr/HBr or CuCN/KCN.\n" +
        "- **Gatterman reaction:** Cl or Br with **copper powder** and the halogen acid.\n" +
        "- **Iodide:** KI solution gives the iodoarene. **Fluoride:** fluoroboric acid precipitates the fluoroborate, which gives the aryl fluoride on heating.\n" +
        "- **Hydrogen:** hypophosphorous acid (phosphinic acid) or ethanol reduces the salt to the arene, and is itself oxidised to phosphorous acid or ethanal.\n" +
        "- **Hydroxyl:** if the solution warms to 283 K, the salt is hydrolysed to the phenol. **Nitro:** the fluoroborate heated with aqueous NaNO₂ and copper gives the nitroarene.\n" +
        "- Every one of these gives off **nitrogen gas**.",
      formula: {
        label: "Sandmeyer reaction",
        latex: "\\text{ArN}_2^+\\text{X}^- \\xrightarrow{\\text{CuX/HX or CuCN/KCN}} \\text{Ar-X or Ar-CN} + \\text{N}_2",
        symbols: [
          { symbol: "\\(\\text{Ar}\\)", meaning: "an aryl group" },
          { symbol: "\\(\\text{X}\\)", meaning: "Cl or Br" },
        ],
      },
      authoredExample: {
        prompt: "Convert aniline into benzonitrile. Write the equations.",
        steps: [
          "Diazotise: \\(\\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{NaNO}_2 + 2\\text{HCl} \\xrightarrow{273\\text{ to }278\\ \\text{K}} \\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{NaCl} + 2\\text{H}_2\\text{O}\\)",
          "Sandmeyer with copper(I) cyanide: \\(\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- \\xrightarrow{\\text{CuCN/KCN}} \\text{C}_6\\text{H}_5\\text{CN} + \\text{N}_2\\)",
        ],
        answer: "Diazotise aniline, then treat the salt with CuCN/KCN: benzonitrile, C₆H₅CN",
      },
      selfCheckExample: {
        prompt: "Benzenediazonium chloride is treated with fluoroboric acid and the precipitate is heated. What is formed?",
        steps: [
          "Fluoroboric acid precipitates benzenediazonium fluoroborate.",
          "On heating it decomposes, losing nitrogen, and fluorine takes the ring position.",
        ],
        answer: "Fluorobenzene, C₆H₅F",
      },
      practiceSet: [
        { prompt: "What is the reaction called when copper powder and HBr turn a diazonium salt into bromobenzene?", answer: "The Gatterman reaction" },
        { prompt: "Which mild reducing agent turns benzenediazonium chloride into benzene, and what is it oxidised to?", answer: "Hypophosphorous acid, H₃PO₂, which is oxidised to phosphorous acid" },
        { prompt: "How is the diazonium group replaced by a nitro group?", answer: "The diazonium fluoroborate is heated with aqueous sodium nitrite in the presence of copper" },
      ],
      traps: [
        {
          title: "Copper powder called Sandmeyer",
          body: "Sandmeyer uses the copper(I) salt, such as CuCl or CuCN. Copper powder with the halogen acid is the Gatterman reaction, so match the name to the reagent you write.",
        },
        {
          title: "No N₂ on the right",
          body: "Every replacement gives off nitrogen gas. An equation with the new aryl compound but no N₂ is unbalanced.",
        },
      ],
    },
  ],
};
