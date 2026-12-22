import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_AM_DIAZOTISATION_NOTE: SubtopicNote = {
  subtopicName: "Method of Preparation of Diazonium Salts",
  title: "Diazotisation: Making a Diazonium Salt in the Cold",
  oneLineDefinition:
    "A primary aromatic amine treated with nitrous acid (sodium nitrite and hydrochloric acid) at 273 to 278 K gives an arenediazonium salt, which is used at once because it is unstable.",
  whyItMatters:
    "1 question, a 2025 written question with three parts: define diazotisation, say why a diazonium salt is not stored, and write the equation for it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpcam-diazotise",
      name: "Diazotisation and why the salt is used at once",
      intuition:
        "Nitrous acid turns the NH₂ group of an arylamine into the diazonium group, N₂⁺. Resonance with the benzene ring holds this group together, but only just: warm it and N₂ escapes. So the salt is made in ice-cold solution and used straight away.",
      definition:
        "- **Diazotisation:** the conversion of a **primary aromatic amine** into its **diazonium salt** by nitrous acid at **273 to 278 K**.\n" +
        "- Nitrous acid is made **in the reaction mixture** (in situ) from sodium nitrite and hydrochloric acid: \\(\\text{NaNO}_2 + \\text{HCl} \\rightarrow \\text{HNO}_2 + \\text{NaCl}\\).\n" +
        "- Diazonium salts have the general formula \\(\\text{R}\\text{N}_2^+\\text{X}^-\\); the name is the parent arene + **diazonium** + the anion: C₆H₅N₂⁺Cl⁻ is benzenediazonium chloride.\n" +
        "- **Stability:** arenediazonium ions are stabilised by resonance and last a short time in cold solution. Primary aliphatic amines give highly unstable alkyldiazonium salts that lose N₂ at once.\n" +
        "- Benzenediazonium chloride is a colourless crystalline solid, readily soluble in water, stable in the cold, reacts with water when warmed and **decomposes easily in the dry state**. So it is **not stored**: it is used immediately after it is made.\n" +
        "- Benzenediazonium fluoroborate is the exception: water-insoluble and stable at room temperature.",
      formula: {
        label: "Diazotisation of an arylamine",
        latex:
          "\\text{ArNH}_2 + \\text{NaNO}_2 + 2\\text{HCl} \\xrightarrow{273\\text{ to }278\\ \\text{K}} \\text{ArN}_2^+\\text{Cl}^- + \\text{NaCl} + 2\\text{H}_2\\text{O}",
        symbols: [{ symbol: "\\(\\text{Ar}\\)", meaning: "an aryl group, such as phenyl" }],
      },
      authoredExample: {
        prompt: "Write the diazotisation of 4-methylaniline (p-toluidine) and name the product.",
        steps: [
          "4-Methylaniline, CH₃C₆H₄NH₂, is a primary aromatic amine, so it can be diazotised.",
          "Nitrous acid is made in the mixture from NaNO₂ and HCl, kept at 273 to 278 K in ice.",
          "\\(\\text{CH}_3\\text{C}_6\\text{H}_4\\text{NH}_2 + \\text{NaNO}_2 + 2\\text{HCl} \\xrightarrow{273\\text{ to }278\\ \\text{K}} \\text{CH}_3\\text{C}_6\\text{H}_4\\text{N}_2^+\\text{Cl}^- + \\text{NaCl} + 2\\text{H}_2\\text{O}\\)",
          "Name the arene, then diazonium, then the anion.",
        ],
        answer: "4-Methylbenzenediazonium chloride",
      },
      selfCheckExample: {
        prompt: "Ethanamine is treated with sodium nitrite and hydrochloric acid in the cold. Does it give a stable diazonium salt?",
        steps: [
          "Ethanamine is a primary ALIPHATIC amine.",
          "Its alkyldiazonium salt is highly unstable: it loses nitrogen gas at once and gives ethanol.",
        ],
        answer: "No: it gives ethanol and nitrogen gas",
      },
      practiceSet: [
        { prompt: "Name the compound C₆H₅N₂⁺HSO₄⁻.", answer: "Benzenediazonium hydrogensulphate" },
        { prompt: "From which two reagents is the nitrous acid for diazotisation made in the reaction mixture?", answer: "Sodium nitrite and hydrochloric acid" },
        { prompt: "Which diazonium salt is stable at room temperature?", answer: "Benzenediazonium fluoroborate" },
      ],
      pyqExampleId: "f3a7f726-460b-4590-9258-b6b18cb863d9",
      traps: [
        {
          title: "No 273 to 278 K on the arrow",
          body: "Write 273 to 278 K on the arrow. Without the cold condition the equation describes a salt that would decompose as it forms.",
        },
        {
          title: "Balancing with a single HCl",
          body: "Two HCl are needed: one makes HNO₂ with NaNO₂, the other supplies the chloride of the salt. With one HCl the equation does not balance.",
        },
        {
          title: "Expecting a lasting salt from an aliphatic amine",
          body: "Only primary AROMATIC amines give diazonium salts that last. A primary aliphatic amine gives an alcohol and nitrogen gas instead.",
        },
      ],
    },
  ],
};
