import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_AK_USES_NOTE: SubtopicNote = {
  subtopicName: "Uses of Aldehydes and Ketones",
  title: "Uses of Aldehydes and Ketones: Formalin to Flavours",
  oneLineDefinition:
    "Formalin, a 40% solution of formaldehyde in water, preserves biological specimens; formaldehyde also makes bakelite and urea-formaldehyde glues; acetone and ethyl methyl ketone are industrial solvents.",
  whyItMatters:
    "1 question, a one-sentence answer in 2024: the definition of formalin. The rest of this list is what a blank or a true or false part can ask in the same slot.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcak-formalin",
      name: "Formalin and other uses",
      intuition:
        "Each common carbonyl compound has one job worth remembering, and most follow from a property: formaldehyde kills germs and links up into resins, acetone dissolves things, benzaldehyde and vanillin smell pleasant.",
      definition:
        "- **Formalin:** a **40%** solution of formaldehyde (methanal) in water, used to **preserve biological specimens**.\n" +
        "- **Formaldehyde** also makes **bakelite** (a phenol-formaldehyde resin), urea-formaldehyde glues and other polymers.\n" +
        "- **Acetaldehyde:** the starting material for acetic acid, ethyl acetate, vinyl acetate, polymers and drugs.\n" +
        "- **Benzaldehyde:** perfumery and the dye industry.\n" +
        "- **Acetone and ethyl methyl ketone:** common industrial solvents.\n" +
        "- Butyraldehyde, vanillin, acetophenone and camphor are known for their odours and flavours.",
      table: {
        columns: ["Compound", "Use"],
        rows: [
          { cells: ["Formalin (40% formaldehyde in water)", "Preserving biological specimens"] },
          { cells: ["Formaldehyde", "Bakelite, urea-formaldehyde glues"] },
          { cells: ["Acetaldehyde", "Making acetic acid, ethyl acetate, vinyl acetate"] },
          { cells: ["Benzaldehyde", "Perfumes and dyes"] },
          { cells: ["Acetone, ethyl methyl ketone", "Industrial solvents"] },
          { cells: ["Vanillin, camphor", "Odours and flavours"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the resin made from phenol and formaldehyde.", answer: "Bakelite" },
        { prompt: "Which aldehyde is the starting material for vinyl acetate?", answer: "Acetaldehyde (ethanal)" },
        { prompt: "Name two ketones used as industrial solvents.", answer: "Acetone and ethyl methyl ketone" },
      ],
      pyqExampleId: "977f3c2c-6fee-4f3e-a364-693b5fb2d7bb",
      traps: [
        {
          title: "Formalin as a solution of formic acid",
          body: "Formalin is formALDEHYDE (methanal) in water. Formic acid is methanoic acid, a different compound.",
        },
        {
          title: "Formalin as pure formaldehyde",
          body: "Formaldehyde itself is a gas. Formalin is its 40% solution in water; give the percentage and the solvent in the definition.",
        },
      ],
    },
  ],
};
