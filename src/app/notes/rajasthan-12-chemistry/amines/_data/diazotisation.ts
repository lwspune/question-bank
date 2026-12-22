import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_AM_DIAZOTISATION_NOTE: SubtopicNote = {
  subtopicName: "Method of Preparation of Diazonium Salts",
  title: "Diazotisation: Arenediazonium Salts Made in Ice",
  oneLineDefinition:
    "A primary aromatic amine treated with nitrous acid, made from sodium nitrite and hydrochloric acid, at 273 to 278 K gives an arenediazonium salt, general formula ArN₂⁺X⁻, which is used straight away.",
  whyItMatters:
    "2 questions, both very short answers: the formula of benzenediazonium chloride (2023) and the general formula of a diazonium salt (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjcam-diazo-salt",
      name: "Diazotisation and the formula of a diazonium salt",
      intuition:
        "Nitrous acid changes the NH₂ group of an arylamine into the N₂⁺ group. Resonance with the ring holds this group on, but only in the cold: let the solution warm up and nitrogen gas bubbles off. That is why the flask sits in ice and the salt is used at once.",
      definition:
        "- **General formula:** R-N₂⁺X⁻, where R is an **aryl** group and X⁻ is an anion such as Cl⁻, Br⁻, HSO₄⁻ or BF₄⁻. The N₂⁺ group is the **diazonium** group.\n" +
        "- **Naming:** the parent arene + diazonium + the anion: C₆H₅N₂⁺Cl⁻ is **benzenediazonium chloride**.\n" +
        "- **Diazotisation:** a **primary aromatic amine** with nitrous acid at **273 to 278 K**. Nitrous acid is made in the reaction mixture from NaNO₂ and HCl.\n" +
        "- Arenediazonium ions are stabilised by **resonance**. Primary aliphatic amines form very unstable alkyldiazonium salts that break down at once.\n" +
        "- Benzenediazonium chloride is a colourless crystalline solid, soluble in water, stable in the cold, reacts with water when warmed and decomposes easily when dry, so it is **not stored**. Benzenediazonium fluoroborate is water-insoluble and stable at room temperature.",
      formula: {
        label: "Diazotisation of an arylamine",
        latex:
          "\\text{ArNH}_2 + \\text{NaNO}_2 + 2\\text{HCl} \\xrightarrow{273\\text{ to }278\\ \\text{K}} \\text{ArN}_2^+\\text{Cl}^- + \\text{NaCl} + 2\\text{H}_2\\text{O}",
        symbols: [{ symbol: "\\(\\text{Ar}\\)", meaning: "an aryl group, such as phenyl" }],
      },
      authoredExample: {
        prompt: "Write the equation for the diazotisation of 4-chloroaniline and name the product.",
        steps: [
          "4-Chloroaniline, \\(\\text{ClC}_6\\text{H}_4\\text{NH}_2\\), is a primary aromatic amine, so it can be diazotised.",
          "Nitrous acid comes from NaNO₂ and HCl in the cold mixture.",
          "\\(\\text{ClC}_6\\text{H}_4\\text{NH}_2 + \\text{NaNO}_2 + 2\\text{HCl} \\xrightarrow{273\\text{ to }278\\ \\text{K}} \\text{ClC}_6\\text{H}_4\\text{N}_2^+\\text{Cl}^- + \\text{NaCl} + 2\\text{H}_2\\text{O}\\)",
          "Check the balance: 3 Cl, 2 O and 2 N (besides the ring) on each side.",
        ],
        answer: "4-Chlorobenzenediazonium chloride",
      },
      selfCheckExample: {
        prompt: "Why is aniline diazotised in an ice bath and not at room temperature?",
        steps: [
          "A diazonium salt is stable only in the cold.",
          "In warm solution it reacts with water, gives phenol and loses nitrogen gas, so the salt would be lost as it forms.",
        ],
        answer: "At 273 to 278 K the salt survives; warm, it breaks down to phenol and N₂",
      },
      practiceSet: [
        { prompt: "Name the compound C₆H₅N₂⁺Br⁻.", answer: "Benzenediazonium bromide" },
        { prompt: "What makes an arenediazonium ion more stable than an alkyldiazonium ion?", answer: "Resonance of the diazonium group with the benzene ring" },
        { prompt: "Write what goes on the arrow when aniline is diazotised.", answer: "NaNO₂ and HCl at 273 to 278 K" },
      ],
      pyqExampleId: "36f83773-1729-41b0-93c1-c1ca28a0aebc",
      traps: [
        {
          title: "No temperature on the arrow",
          body: "Write 273 to 278 K with the reagents. Without the cold condition the salt would break down as it forms.",
        },
        {
          title: "One HCl in the equation",
          body: "Two HCl are needed: one makes nitrous acid with NaNO₂, the other gives the chloride of the salt.",
        },
        {
          title: "Leaving out the charges",
          body: "A diazonium salt is ionic: write the + on N₂ and the minus on the anion, as in C₆H₅N₂⁺Cl⁻. C₆H₅N₂Cl without charges hides that.",
        },
      ],
    },
  ],
};
