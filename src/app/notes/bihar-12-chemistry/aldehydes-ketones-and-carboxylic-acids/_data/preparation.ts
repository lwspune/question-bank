import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_AK_PREPARATION_NOTE: SubtopicNote = {
  subtopicName: "Preparation of Aldehydes and Ketones",
  title: "Preparing Aldehydes and Ketones: Rosenmund Reduction",
  oneLineDefinition:
    "Aldehydes come from oxidising primary alcohols or reducing acid chlorides (Rosenmund reduction, H₂ over poisoned Pd/BaSO₄); ketones come from oxidising secondary alcohols.",
  whyItMatters:
    "1 question, a 2024 short answer: what is Rosenmund reduction. It is the one named preparation of this chapter the paper has asked, so learn it with its equation and the reason for the poison.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcak-rosenmund",
      name: "Rosenmund reduction and other preparations",
      intuition:
        "Hydrogen over palladium would reduce an acid chloride all the way to an alcohol. Poisoning the catalyst slows it down so the reaction stops halfway, at the aldehyde.",
      definition:
        "- **Rosenmund reduction:** acid chloride + H₂ over Pd on BaSO₄, poisoned with sulphur or quinoline, gives an aldehyde: \\(\\text{RCOCl} + \\text{H}_2 \\xrightarrow{\\text{Pd/BaSO}_4} \\text{RCHO} + \\text{HCl}\\).\n" +
        "- The poison stops the aldehyde from being reduced further to an alcohol.\n" +
        "- **From alcohols:** primary alcohol → aldehyde, secondary alcohol → ketone (mild oxidation or hot copper at 573 K).\n" +
        "- **Etard reaction:** toluene + CrO₂Cl₂ gives benzaldehyde.\n" +
        "- **From alkynes:** ethyne + water (HgSO₄, dil. H₂SO₄) gives ethanal; other alkynes give ketones.",
      table: {
        columns: ["Starting compound", "Reagent", "Product"],
        rows: [
          { cells: ["Acid chloride RCOCl", "H₂, Pd/BaSO₄ (poisoned)", "Aldehyde RCHO"] },
          { cells: ["Primary alcohol", "PCC or Cu at 573 K", "Aldehyde"] },
          { cells: ["Secondary alcohol", "K₂Cr₂O₇/H⁺ or Cu at 573 K", "Ketone"] },
          { cells: ["Toluene", "CrO₂Cl₂ (Etard)", "Benzaldehyde"] },
          { cells: ["Ethyne", "H₂O, HgSO₄, dil. H₂SO₄", "Ethanal"] },
        ],
      },
      practiceSet: [
        { prompt: "What does acetyl chloride give in Rosenmund reduction?", answer: "Acetaldehyde (ethanal)" },
        { prompt: "Why is BaSO₄ or quinoline used with Pd in Rosenmund reduction?", answer: "To poison the catalyst so the aldehyde is not reduced to an alcohol" },
        { prompt: "Which alcohol gives acetone on oxidation?", answer: "Propan-2-ol" },
      ],
      pyqExampleId: "a23d3873-dd99-4d83-8c09-eac0d7648122",
      traps: [
        {
          title: "Rosenmund reduction giving a ketone",
          body: "Rosenmund reduction makes ALDEHYDES only. It cannot be used for ketones such as acetone.",
        },
        {
          title: "Leaving out the poison",
          body: "Without the poison, H₂/Pd reduces the aldehyde on to a primary alcohol. Name the poison in the answer.",
        },
      ],
    },
  ],
};
