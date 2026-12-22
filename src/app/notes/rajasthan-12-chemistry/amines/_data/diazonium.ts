import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_AM_DIAZONIUM_NOTE: SubtopicNote = {
  subtopicName: "Chemical Reactions of Diazonium Salts",
  title: "Diazonium Salts at Work: Replacing N₂ and One-Step Conversions",
  oneLineDefinition:
    "The diazonium group leaves easily as nitrogen gas, so Cl, Br, I, F, CN, OH, NO₂ or H can take its place on the ring, and in coupling reactions the N=N group is kept to give coloured azo dyes.",
  whyItMatters:
    "2 questions, a 2025 written question and its OR, each asking three conversions in a single step with the equation only. Between them they ask benzenediazonium chloride to phenol and to cyanobenzene, aniline to its diazonium salt and to its tribromo derivative, and two routes to methanamine, from nitromethane and from ethanamide.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcam-n2-leaves",
      name: "Replacing the diazonium group",
      intuition:
        "N₂ is one of the most stable molecules there is, so a diazonium salt is glad to lose it. Whatever group the reagent offers moves into the place the nitrogen left. Learn the reagent for each group and you can put almost anything on a benzene ring.",
      definition:
        "- **Sandmeyer reaction:** Cl⁻, Br⁻ or CN⁻ enter in the presence of **Cu(I)**: Cu₂Cl₂/HCl, Cu₂Br₂/HBr or CuCN/KCN.\n" +
        "- **Gattermann reaction:** the halogen acid with **copper powder** puts in Cl or Br. Sandmeyer gives the better yield.\n" +
        "- **Iodide:** warm with **KI** to get iodobenzene (iodine is hard to put on the ring directly).\n" +
        "- **Fluoride:** **HBF₄** precipitates the fluoroborate, which on heating gives the aryl fluoride.\n" +
        "- **Hydrogen:** mild reducing agents, **H₃PO₂** (hypophosphorous acid) or **ethanol**, give the arene; they become phosphorous acid or ethanal.\n" +
        "- **Hydroxyl:** let the solution warm up (to about 283 K) and the salt is hydrolysed to **phenol**.\n" +
        "- **Nitro:** heat the fluoroborate with aqueous NaNO₂ and copper.\n" +
        "- **Coupling (N₂ kept):** with phenol the salt couples at phenol's para position to give p-hydroxyazobenzene; with aniline it gives p-aminoazobenzene. Both are coloured azo dyes.",
      table: {
        columns: ["Reagent on C₆H₅N₂⁺Cl⁻", "Group that enters", "Product"],
        rows: [
          { cells: ["Cu₂Cl₂ and HCl (Sandmeyer)", "Cl", "Chlorobenzene"] },
          { cells: ["Cu₂Br₂ and HBr (Sandmeyer)", "Br", "Bromobenzene"] },
          {
            cells: ["CuCN and KCN (Sandmeyer)", "CN", "Cyanobenzene (benzonitrile)"],
            noteAmber: "Board 2025 asked this conversion as an equation",
            pyqExampleId: "95209c46-cac9-4fb4-8318-54a9f7f66428",
          },
          { cells: ["Cu powder and HCl (Gattermann)", "Cl", "Chlorobenzene"] },
          { cells: ["KI", "I", "Iodobenzene"] },
          { cells: ["HBF₄, then heat", "F", "Fluorobenzene"] },
          { cells: ["H₃PO₂ and water, or ethanol", "H", "Benzene"] },
          { cells: ["Water, warmed", "OH", "Phenol"] },
          { cells: ["Phenol (coupling)", "None: N=N kept", "p-Hydroxyazobenzene, an azo dye"] },
        ],
      },
      selfCheckExample: {
        prompt: "Benzenediazonium chloride is warmed with potassium iodide. Write the equation and name the product.",
        steps: [
          "Iodide replaces the diazonium group and nitrogen escapes as a gas.",
          "\\(\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{KI} \\rightarrow \\text{C}_6\\text{H}_5\\text{I} + \\text{KCl} + \\text{N}_2\\)",
        ],
        answer: "Iodobenzene",
      },
      practiceSet: [
        { prompt: "Which reagent turns benzenediazonium chloride into chlorobenzene by the Gattermann reaction?", answer: "Copper powder with HCl" },
        { prompt: "How is fluorobenzene made from benzenediazonium chloride?", answer: "Add HBF₄ to precipitate benzenediazonium fluoroborate, then heat it" },
        { prompt: "What is the product when benzenediazonium chloride couples with aniline?", answer: "p-Aminoazobenzene, an azo dye" },
      ],
      pyqExampleId: "95209c46-cac9-4fb4-8318-54a9f7f66428",
      traps: [
        {
          title: "Cu(II) salts for Sandmeyer",
          body: "Sandmeyer needs copper(I): Cu₂Cl₂, Cu₂Br₂ or CuCN. Copper powder with the acid is the Gattermann reaction.",
        },
        {
          title: "Forgetting N₂ in the products",
          body: "In every replacement the diazonium group leaves as N₂ gas. Leave it out and the equation does not balance.",
        },
        {
          title: "Coupling written as a replacement",
          body: "In coupling no nitrogen is lost: the N=N group joins the two rings. Only the replacement reactions give off N₂.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjcam-one-arrow",
      name: "Planning a single-step conversion",
      intuition:
        "A single-step conversion is one arrow. Compare the start and the end: which group changed, and did the carbon count change? That tells you the reaction family, and the family tells you the reagent to write over the arrow.",
      definition:
        "- **NO₂ to NH₂:** Sn/HCl, Fe/HCl or H₂ with Ni. Same carbons.\n" +
        "- **CONH₂ to NH₂ with one carbon fewer:** Br₂ and NaOH (Hoffmann bromamide).\n" +
        "- **CN to CH₂NH₂:** LiAlH₄ or H₂ with Ni.\n" +
        "- **ArNH₂ to ArN₂⁺Cl⁻:** NaNO₂ and HCl at 273 to 278 K.\n" +
        "- **ArN₂⁺Cl⁻ to ArX, ArCN, ArOH or ArH:** the replacement reagents of this page.\n" +
        "- **Bromine water on aniline** brominates every ortho and para position at once.\n" +
        "- If the change needs two arrows (aniline to phenol: diazotise, then warm), it is not a single step: say so and write both.",
      formula: {
        label: "Removing the diazonium group with hypophosphorous acid",
        latex:
          "\\text{ArN}_2^+\\text{Cl}^- + \\text{H}_3\\text{PO}_2 + \\text{H}_2\\text{O} \\rightarrow \\text{ArH} + \\text{N}_2 + \\text{H}_3\\text{PO}_3 + \\text{HCl}",
        symbols: [{ symbol: "\\(\\text{Ar}\\)", meaning: "an aryl group" }],
      },
      authoredExample: {
        prompt:
          "Convert in a single step, writing the equation only: (a) benzenediazonium chloride to benzene; (b) 4-nitrotoluene to 4-methylaniline; (c) benzonitrile to benzylamine.",
        steps: [
          "(a) Group change N₂⁺ to H: \\(\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{H}_3\\text{PO}_2 + \\text{H}_2\\text{O} \\rightarrow \\text{C}_6\\text{H}_6 + \\text{N}_2 + \\text{H}_3\\text{PO}_3 + \\text{HCl}\\)",
          "(b) Group change NO₂ to NH₂: \\(\\text{CH}_3\\text{C}_6\\text{H}_4\\text{NO}_2 + 6[\\text{H}] \\xrightarrow{\\text{Sn/HCl}} \\text{CH}_3\\text{C}_6\\text{H}_4\\text{NH}_2 + 2\\text{H}_2\\text{O}\\)",
          "(c) Group change CN to CH₂NH₂: \\(\\text{C}_6\\text{H}_5\\text{CN} + 4[\\text{H}] \\xrightarrow{\\text{LiAlH}_4} \\text{C}_6\\text{H}_5\\text{CH}_2\\text{NH}_2\\)",
          "Check (a): 10 H, 3 O, 1 P and 1 Cl on each side.",
        ],
        answer: "Benzene, 4-methylaniline and benzylamine, each in one arrow",
      },
      selfCheckExample: {
        prompt: "Can aniline be turned into phenol in a single step? If not, write the steps.",
        steps: [
          "Phenol has OH where aniline has NH₂, and no one reagent makes that swap.",
          "Step 1: diazotise with NaNO₂ and HCl at 273 to 278 K to get benzenediazonium chloride.",
          "Step 2: warm the solution, and water replaces the diazonium group to give phenol and N₂.",
        ],
        answer: "No: it takes two steps, diazotisation and then warming with water",
      },
      practiceSet: [
        { prompt: "Name the reagent for nitrobenzene to aniline in one step.", answer: "Sn and HCl (or Fe and HCl, or H₂ with Ni)" },
        { prompt: "Which reagent converts benzenediazonium chloride into benzene in one step?", answer: "Hypophosphorous acid, H₃PO₂ (or ethanol)" },
        { prompt: "Convert aniline into phenyl isocyanide in one step: name the reagents.", answer: "Chloroform and ethanolic KOH, heated (carbylamine reaction)" },
      ],
      pyqExampleId: "d9f5ffbd-6087-4ea0-b508-85cd0a220247",
      traps: [
        {
          title: "Warm water for the diazonium step",
          body: "Aniline to its diazonium salt is done in ice. Warmth belongs to the next step, where the salt turns into phenol.",
        },
        {
          title: "A reagent name with no equation",
          body: "\"Write chemical equation only\" means a balanced equation with the reagent on the arrow. A word answer like \"use bromine water\" earns nothing.",
        },
      ],
    },
  ],
};
