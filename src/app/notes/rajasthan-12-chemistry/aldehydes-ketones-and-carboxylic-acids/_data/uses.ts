import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_AK_USES_NOTE: SubtopicNote = {
  subtopicName: "Uses of Aldehydes and Ketones",
  title: "Uses of Aldehydes and Ketones: Formalin, Bakelite, Solvents and Scents",
  oneLineDefinition:
    "Formaldehyde in water (formalin) preserves biological specimens and also makes bakelite and glues; acetaldehyde is a starting material for acetic acid and esters; benzaldehyde serves perfumes and dyes; acetone and ethyl methyl ketone are solvents.",
  whyItMatters:
    "1 question, a 2026 blank: the name of the formaldehyde solution used to preserve biological specimens. The 2025 paper also asked, inside a longer question, which aldehyde is used to make bakelite, so learn the whole list below: each line is a one-mark answer.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcak-formalin-uses",
      name: "Formalin and the uses of common carbonyl compounds",
      intuition:
        "Most of these uses follow from one property. Formaldehyde reacts with proteins and with phenol, so it preserves tissue and builds resins. Acetone mixes with water and with oils, so it dissolves many things. Aromatic aldehydes and ketones have strong, pleasant smells.",
      definition:
        "- **Formalin** is a **40% solution of formaldehyde (methanal) in water**, used to **preserve biological specimens**.\n" +
        "- Formaldehyde also makes **bakelite** (a phenol-formaldehyde resin), urea-formaldehyde glues and other polymers.\n" +
        "- **Acetaldehyde** is mainly a starting material for acetic acid, ethyl acetate, vinyl acetate, polymers and drugs.\n" +
        "- **Benzaldehyde** is used in perfumery and the dye industry.\n" +
        "- **Acetone and ethyl methyl ketone** are common industrial solvents.\n" +
        "- Butyraldehyde, vanillin, acetophenone and camphor are known for their odours and flavours.",
      table: {
        columns: ["Compound", "Main use"],
        rows: [
          {
            cells: ["Formalin (formaldehyde in water)", "Preserving biological specimens"],
            pyqExampleId: "4bba99a6-1ba5-4efa-8677-efbd6bd3c6b7",
            noteAmber: "Board 2026 asked the name of this solution as a fill in the blank.",
          },
          { cells: ["Formaldehyde with phenol", "Bakelite, a resin"] },
          { cells: ["Formaldehyde with urea", "Urea-formaldehyde glues"] },
          { cells: ["Acetaldehyde", "Making acetic acid, ethyl acetate and vinyl acetate"] },
          { cells: ["Benzaldehyde", "Perfumes and dyes"] },
          { cells: ["Acetone, ethyl methyl ketone", "Industrial solvents"] },
          { cells: ["Vanillin, acetophenone, camphor", "Odours and flavours"] },
        ],
      },
      practiceSet: [
        { prompt: "Which aldehyde reacts with phenol to give bakelite?", answer: "Formaldehyde (methanal)" },
        { prompt: "Name the aldehyde that is the main starting material for ethyl acetate and vinyl acetate.", answer: "Acetaldehyde (ethanal)" },
        { prompt: "Which aromatic aldehyde is used in perfumery and in the dye industry?", answer: "Benzaldehyde" },
      ],
      pyqExampleId: "4bba99a6-1ba5-4efa-8677-efbd6bd3c6b7",
      traps: [
        {
          title: "Formalin as formic acid",
          body: "Formalin is a solution of formALDEHYDE, HCHO. Formic acid, HCOOH, is methanoic acid and a different compound.",
        },
        {
          title: "Bakelite from acetaldehyde",
          body: "Bakelite is a phenol-FORMALDEHYDE resin. Acetaldehyde is the starting material for acetic acid and its esters.",
        },
        {
          title: "Naming the solvent wrongly",
          body: "The common industrial ketone solvents are acetone and ethyl methyl ketone. Benzaldehyde is a perfume and dye chemical, not a solvent.",
        },
      ],
    },
  ],
};
