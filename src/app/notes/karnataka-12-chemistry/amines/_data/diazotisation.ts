import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_AM_DIAZOTISATION_NOTE: SubtopicNote = {
  subtopicName: "Method of Preparation of Diazonium Salts",
  title: "Diazotisation: Turning Aniline into Benzenediazonium Chloride",
  oneLineDefinition:
    "A primary aromatic amine reacts with nitrous acid, made from sodium nitrite and hydrochloric acid, at 273 to 278 K to give an arenediazonium salt such as benzenediazonium chloride, C₆H₅N₂⁺Cl⁻.",
  whyItMatters:
    "1 question, a 2024 blank asking the formula of benzenediazonium chloride. The 2025 paper asked the same reaction in writing, as a 2-mark part of a long answer on aniline (it is filed with the reactions of amines), so learn the equation with its condition as well as the formula.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kacam-diazotise",
      name: "Diazotisation and the diazonium formula",
      intuition:
        "Nitrous acid converts the NH₂ of an arylamine into the N₂⁺ group. Resonance with the benzene ring keeps this group in place for a while, but only in the cold: warm it and nitrogen gas escapes. So the salt is made in ice, and the next reagent is added straight away.",
      definition:
        "- **Diazotisation** is the conversion of a **primary aromatic amine** into its **diazonium salt** by nitrous acid at **273 to 278 K**.\n" +
        "- Nitrous acid is unstable, so it is made **in the reaction mixture** from sodium nitrite and hydrochloric acid: \\(\\text{NaNO}_2 + \\text{HCl} \\rightarrow \\text{HNO}_2 + \\text{NaCl}\\).\n" +
        "- General formula \\(\\text{RN}_2^+\\text{X}^-\\); the \\(\\text{N}_2^+\\) group is the **diazonium group**. Name: the parent hydrocarbon + **diazonium** + the anion. Benzenediazonium chloride is \\(\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^-\\).\n" +
        "- Arenediazonium salts are **stable for a short time in cold solution** (resonance). Primary **aliphatic** amines give highly unstable alkyldiazonium salts that lose nitrogen at once and give alcohols.\n" +
        "- Benzenediazonium chloride is a **colourless crystalline solid**, readily soluble in water, stable in the cold, reacts with water when warmed and **decomposes easily when dry**, so it is **used immediately** and not stored. Benzenediazonium fluoroborate is water insoluble and stable at room temperature.",
      formula: {
        label: "Diazotisation of aniline",
        latex:
          "\\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{NaNO}_2 + 2\\text{HCl} \\xrightarrow{273\\text{ to }278\\ \\text{K}} \\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{NaCl} + 2\\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "Write the diazotisation of 4-chloroaniline and name the salt formed.",
        steps: [
          "4-Chloroaniline, ClC₆H₄NH₂, is a primary aromatic amine, so it can be diazotised.",
          "Make nitrous acid in the mixture from NaNO₂ and HCl and keep it at 273 to 278 K in ice.",
          "\\(\\text{ClC}_6\\text{H}_4\\text{NH}_2 + \\text{NaNO}_2 + 2\\text{HCl} \\xrightarrow{273\\text{ to }278\\ \\text{K}} \\text{ClC}_6\\text{H}_4\\text{N}_2^+\\text{Cl}^- + \\text{NaCl} + 2\\text{H}_2\\text{O}\\)",
          "Name it as the arene, then diazonium, then the anion.",
        ],
        answer: "4-Chlorobenzenediazonium chloride",
      },
      selfCheckExample: {
        prompt: "Why is benzenediazonium chloride not stored, but used as soon as it is made?",
        steps: [
          "It is stable only in cold solution; when warmed it reacts with water.",
          "In the dry state it decomposes easily.",
        ],
        answer: "It is unstable: it reacts with water on warming and decomposes when dry, so it is used at once in cold solution",
      },
      practiceSet: [
        { prompt: "In what temperature range is diazotisation carried out?", answer: "273 to 278 K" },
        { prompt: "What does a primary aliphatic amine such as ethanamine give with nitrous acid?", answer: "An alcohol (ethanol) with nitrogen gas, because its diazonium salt is highly unstable" },
        { prompt: "Which diazonium salt is insoluble in water and stable at room temperature?", answer: "Benzenediazonium fluoroborate" },
      ],
      pyqExampleId: "b9e0c010-f5aa-4211-9f03-faec1fc1edd7",
      traps: [
        {
          title: "The cold condition left off",
          body: "Write 273 to 278 K on the arrow. Without it the equation describes a salt that would break down as fast as it forms.",
        },
        {
          title: "One HCl in the equation",
          body: "Two HCl are needed: one makes nitrous acid with NaNO₂ and the other gives the chloride of the salt. With one HCl the equation does not balance.",
        },
        {
          title: "Writing the diazonium group without its charge",
          body: "The diazonium group carries a positive charge and the salt also has an anion. A neutral formula with no + sign and no chloride is not the salt.",
        },
      ],
    },
  ],
};
