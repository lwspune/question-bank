import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_AM_DIAZONIUM_NOTE: SubtopicNote = {
  subtopicName: "Chemical Reactions of Diazonium Salts",
  title: "Reactions of Diazonium Salts: Replacement and Coupling",
  oneLineDefinition:
    "Replacing the diazonium group by Cl, Br, CN (Sandmeyer and Gatterman), I, F, OH, H and NO₂, coupling with phenol and aniline to give azo dyes, and following a diazonium salt through an A, B, C chain.",
  whyItMatters:
    "16 questions: four in 2024, two in 2025 and ten in 2026. In 2026 a whole 5-mark question asked how to obtain bromobenzene, nitrobenzene, phenyl cyanide, p-hydroxyazobenzene and p-aminoazobenzene from benzenediazonium chloride, with short notes on the Sandmeyer and coupling reactions as its other choice. Coupling was also a short note in 2025 and an MCQ and an equation in 2024; 2024 asked for benzene, chlorobenzene and nitrobenzene from the salt; and 2025 and 2026 each set an \"identify A, B and C\" chain through a diazonium salt.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcam-replacement",
      name: "Replacing the diazonium group",
      intuition:
        "The diazonium group is an excellent leaving group because it leaves as nitrogen gas, which bubbles out and never comes back. So almost any group can push it off the ring. All you have to learn is the reagent for each product, and which ones need copper.",
      definition:
        "- **Sandmeyer reaction:** Cl⁻, Br⁻ and CN⁻ replace the diazonium group **in the presence of Cu(I) ion**: CuCl/HCl, CuBr/HBr, CuCN/KCN.\n" +
        "- **Gatterman reaction:** chlorine or bromine are put on with the **halogen acid and copper powder**. The **Sandmeyer reaction gives the better yield**.\n" +
        "- **Iodide:** the diazonium salt solution with **potassium iodide** gives iodobenzene (no copper needed). Iodine is not easily put on a ring directly.\n" +
        "- **Fluoride:** with **fluoroboric acid**, the **diazonium fluoroborate** precipitates; heating it gives the aryl fluoride.\n" +
        "- **Hydrogen:** **hypophosphorous acid** (phosphinic acid) or **ethanol** reduce the salt to the arene; they are oxidised to phosphorous acid and ethanal.\n" +
        "- **Hydroxyl:** if the solution is allowed to warm to **283 K**, the salt is hydrolysed to **phenol**.\n" +
        "- **Nitro group:** the **fluoroborate heated with aqueous NaNO₂ in the presence of copper** gives the nitro compound.\n" +
        "- In every one of these, **N₂ escapes**. This is how groups that cannot be put on directly (F, I, CN) reach the ring.",
      formula: {
        label: "Sandmeyer reaction",
        latex: "\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{X}^- \\xrightarrow{\\text{CuCl/HCl}} \\text{C}_6\\text{H}_5\\text{Cl} + \\text{N}_2;\\quad \\xrightarrow{\\text{CuBr/HBr}} \\text{C}_6\\text{H}_5\\text{Br} + \\text{N}_2;\\quad \\xrightarrow{\\text{CuCN/KCN}} \\text{C}_6\\text{H}_5\\text{CN} + \\text{N}_2",
        symbols: [
          { symbol: "\\(\\text{X}^-\\)", meaning: "the anion of the diazonium salt, usually Cl⁻" },
          { symbol: "\\(\\text{Cu(I)}\\)", meaning: "the copper(I) salt that the Sandmeyer reaction needs" },
        ],
      },
      authoredExample: {
        prompt: "Starting from 4-methylbenzenediazonium chloride, how will you obtain 4-methylbenzonitrile and 1-iodo-4-methylbenzene? Write the equations.",
        steps: [
          "Cyanide needs Cu(I): \\(\\text{CH}_3\\text{C}_6\\text{H}_4\\text{N}_2^+\\text{Cl}^- \\xrightarrow{\\text{CuCN/KCN}} \\text{CH}_3\\text{C}_6\\text{H}_4\\text{CN} + \\text{N}_2\\) (Sandmeyer reaction)",
          "Iodide needs only potassium iodide: \\(\\text{CH}_3\\text{C}_6\\text{H}_4\\text{N}_2^+\\text{Cl}^- + \\text{KI} \\rightarrow \\text{CH}_3\\text{C}_6\\text{H}_4\\text{I} + \\text{KCl} + \\text{N}_2\\)",
          "In both, the methyl group stays where it was; only the diazonium group is replaced.",
        ],
        answer: "CuCN/KCN gives 4-methylbenzonitrile; KI gives 1-iodo-4-methylbenzene; N₂ is evolved in each",
      },
      selfCheckExample: {
        prompt: "Benzenediazonium chloride is warmed with HBr and copper powder. Name the reaction and the product. How does its yield compare with the Sandmeyer method?",
        steps: [
          "A halogen acid with copper powder is the Gatterman reaction.",
          "Bromine replaces the diazonium group: C₆H₅N₂⁺Cl⁻ gives C₆H₅Br and N₂.",
        ],
        answer: "Gatterman reaction, giving bromobenzene; its yield is lower than that of the Sandmeyer reaction",
      },
      practiceSet: [
        { prompt: "Write the products when benzenediazonium chloride is treated with H₃PO₂ and water.", answer: "C₆H₆ + N₂ + H₃PO₃ + HCl (benzene and phosphorous acid)" },
        { prompt: "Which salt must be made first to replace the diazonium group by -NO₂?", answer: "The diazonium fluoroborate, which is then heated with aqueous NaNO₂ and copper" },
        { prompt: "Up to what temperature can a diazonium salt solution warm before it is hydrolysed to phenol?", answer: "About 283 K" },
      ],
      pyqExampleId: "7659d47f-3198-47d4-a8b2-29eee852dce9",
      traps: [
        {
          title: "Mixing up Sandmeyer and Gatterman",
          body: "Sandmeyer uses a copper(I) salt (CuCl, CuBr, CuCN). Gatterman uses copper powder with HCl or HBr. Name the reaction to match the reagent you write.",
        },
        {
          title: "Nitrobenzene straight from the chloride",
          body: "Heating benzenediazonium chloride with NaNO₂ does not give nitrobenzene. Convert it to the fluoroborate with HBF₄ first, then heat that with aqueous NaNO₂ and copper.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcam-coupling",
      name: "Coupling reactions and azo dyes",
      intuition:
        "In coupling the nitrogen stays. The diazonium ion attacks a ring that is rich in electrons, such as phenol or aniline, at the para position. The two rings end up joined by -N=N-, and that long conjugated system absorbs visible light: the product is coloured.",
      definition:
        "- **Coupling** is a reaction that **keeps the diazo group**: the two aromatic rings are joined through the **-N=N- bond** (an azo compound).\n" +
        "- It is an **electrophilic substitution**; the diazonium ion attacks the **para position** of phenol or aniline.\n" +
        "- With **phenol** (alkaline medium): **p-hydroxyazobenzene**, an **orange** dye.\n" +
        "- With **aniline** (mildly acidic medium): **p-aminoazobenzene**, a **yellow** dye.\n" +
        "- Azo products have an **extended conjugated system**, so they are **coloured and used as dyes**.",
      formula: {
        label: "Coupling with phenol",
        latex: "\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{C}_6\\text{H}_5\\text{OH} \\xrightarrow{\\text{OH}^-} p\\text{-HO-C}_6\\text{H}_4\\text{-N}{=}\\text{N-C}_6\\text{H}_5 + \\text{Cl}^- + \\text{H}_2\\text{O}",
        symbols: [
          { symbol: "\\(\\text{-N}{=}\\text{N-}\\)", meaning: "the azo group that joins the two rings" },
        ],
      },
      authoredExample: {
        prompt: "Benzenediazonium chloride reacts with compound X in alkaline solution to give an orange compound of formula C₁₂H₁₀N₂O. Identify X and the orange compound, and write the equation.",
        steps: [
          "C₁₂ means two benzene rings; N₂ with no loss of nitrogen means the diazo group was kept, so this is coupling.",
          "One oxygen and an alkaline medium point to phenol as X.",
          "\\(\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{C}_6\\text{H}_5\\text{OH} \\xrightarrow{\\text{OH}^-} \\text{C}_6\\text{H}_5\\text{-N}{=}\\text{N-C}_6\\text{H}_4\\text{-OH}\\ (p) + \\text{Cl}^- + \\text{H}_2\\text{O}\\)",
          "Count the atoms of the product: C 12, H 10, N 2, O 1.",
        ],
        answer: "X is phenol; the orange compound is p-hydroxyazobenzene",
      },
      selfCheckExample: {
        prompt: "Why are azo compounds coloured, and what are they used for?",
        steps: [
          "The two rings are joined through -N=N-, giving a long (extended) conjugated system.",
          "Such systems absorb visible light, so the compounds are coloured.",
        ],
        answer: "Their extended conjugated system makes them coloured; they are used as dyes",
      },
      practiceSet: [
        { prompt: "Is coupling a nucleophilic or an electrophilic substitution?", answer: "Electrophilic substitution: the diazonium ion is the electrophile" },
        { prompt: "Name the coupling product of formula C₁₂H₁₁N₃.", answer: "p-Aminoazobenzene, from benzenediazonium chloride and aniline" },
        { prompt: "Is nitrogen gas given off in a coupling reaction?", answer: "No: the diazo group is kept in the product" },
      ],
      pyqExampleId: "c89b93a3-dd37-4fa8-a12d-49bbe7572eff",
      traps: [
        {
          title: "Writing N₂ as a product of coupling",
          body: "Replacement reactions lose N₂; coupling keeps it as -N=N-. An azo dye with N₂ on the product side is wrong twice over.",
        },
        {
          title: "Coupling at the ortho position",
          body: "Phenol and aniline couple at the para position. Write the product as p-hydroxyazobenzene or p-aminoazobenzene, with the p.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcam-sequences",
      name: "Following a diazonium salt through A, B and C",
      intuition:
        "Most chains in this chapter pass through the same turning point: a nitro compound is reduced to an amine, the amine is diazotised in the cold, and the diazonium salt is then replaced or coupled. Spot the reagent at each arrow, name the step, and the products follow one by one.",
      definition:
        "- Read each arrow's reagent and match it to a step you know:\n" +
        "- **Fe/HCl or Sn/HCl:** -NO₂ reduced to -NH₂.\n" +
        "- **NaNO₂ + HCl, 273 to 278 K:** -NH₂ (on a ring) diazotised to -N₂⁺Cl⁻.\n" +
        "- **H₂O, warm (H⁺):** -N₂⁺ replaced by -OH. **H₃PO₂:** by -H. **KI:** by -I. **CuCl, CuBr, CuCN:** by -Cl, -Br, -CN.\n" +
        "- **H₂O/H⁺ on a nitrile:** -CN hydrolysed to -COOH.\n" +
        "- Write each compound's **formula and name**: \"identify A, B and C\" gives marks for both.",
      authoredExample: {
        prompt: "Identify A, B and C: 4-nitrotoluene, with Sn/HCl, gives A; A with NaNO₂ and HCl at 0 to 5 °C gives B; B with H₃PO₂ and water gives C.",
        steps: [
          "Sn/HCl reduces the nitro group: A is \\(\\text{CH}_3\\text{C}_6\\text{H}_4\\text{NH}_2\\), 4-methylaniline (p-toluidine).",
          "Cold NaNO₂/HCl diazotises it: B is \\(\\text{CH}_3\\text{C}_6\\text{H}_4\\text{N}_2^+\\text{Cl}^-\\), 4-methylbenzenediazonium chloride.",
          "H₃PO₂ replaces the diazonium group by hydrogen: C is \\(\\text{C}_6\\text{H}_5\\text{CH}_3\\), toluene.",
        ],
        answer: "A = 4-methylaniline, B = 4-methylbenzenediazonium chloride, C = toluene",
      },
      selfCheckExample: {
        prompt: "How will you convert aniline into benzene?",
        steps: [
          "Diazotise aniline with NaNO₂ and HCl in the cold (0 to 5 °C) to benzenediazonium chloride.",
          "Treat the salt with hypophosphorous acid and water: \\(\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{H}_3\\text{PO}_2 + \\text{H}_2\\text{O} \\rightarrow \\text{C}_6\\text{H}_6 + \\text{N}_2 + \\text{H}_3\\text{PO}_3 + \\text{HCl}\\)",
        ],
        answer: "Diazotise, then reduce the diazonium salt with H₃PO₂",
      },
      practiceSet: [
        { prompt: "How will you convert aniline into iodobenzene?", answer: "Diazotise with NaNO₂ and HCl in the cold, then add KI" },
        { prompt: "How will you convert benzenediazonium chloride into benzoic acid?", answer: "CuCN/KCN gives benzonitrile (Sandmeyer); hydrolysis with H₂O/H⁺ gives benzoic acid" },
        { prompt: "How will you convert aniline into bromobenzene?", answer: "Diazotise in the cold, then warm with CuBr/HBr (Sandmeyer reaction)" },
      ],
      pyqExampleId: "93a43b24-293c-4918-88fe-23d16ef70a02",
      traps: [
        {
          title: "Skipping the diazotisation step",
          body: "Aniline does not turn into a halobenzene, phenol or benzene by itself. Every route from an aromatic amine to these products goes through the diazonium salt, made in the cold.",
        },
        {
          title: "Formulas without names",
          body: "In \"write the structures of A, B and C\" give the condensed formula AND the name of each compound. A formula alone, or a name alone, loses marks.",
        },
      ],
    },
  ],
};
