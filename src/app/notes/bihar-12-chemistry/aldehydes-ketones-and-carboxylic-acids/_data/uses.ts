import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_AK_USES_NOTE: SubtopicNote = {
  subtopicName: "Uses of Aldehydes and Ketones",
  title: "Uses of Aldehydes and Ketones: Formalin and More",
  oneLineDefinition:
    "Formalin (40% methanal in water) preserves biological specimens; methanal makes bakelite and urea-formaldehyde resins; acetone is a common solvent; benzaldehyde gives perfumes and dyes.",
  whyItMatters:
    "1 question, a 2024 MCQ: what formalin is. The other uses in the table are the usual one-mark distractors.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcak-uses",
      name: "Common uses",
      intuition:
        "Each use follows a property: methanal kills germs and links up into polymers, acetone dissolves grease and plastics, benzaldehyde smells of almonds.",
      definition:
        "- **Formalin:** about 40% aqueous methanal; preserves biological specimens and is a disinfectant.\n" +
        "- Methanal also makes **bakelite** (with phenol) and urea-formaldehyde resins.\n" +
        "- **Ethanal:** making acetic acid and ethyl acetate.\n" +
        "- **Acetone:** solvent for lacquers, nail polish remover.\n" +
        "- **Benzaldehyde:** perfumes, flavours (smell of bitter almonds) and dyes.",
      table: {
        columns: ["Compound", "Use"],
        rows: [
          { cells: ["Formalin (40% HCHO)", "Preserving specimens"] },
          { cells: ["Methanal", "Bakelite, urea-formaldehyde resins"] },
          { cells: ["Acetone", "Solvent, nail polish remover"] },
          { cells: ["Benzaldehyde", "Perfumes, flavours, dyes"] },
        ],
      },
      practiceSet: [
        { prompt: "Which polymer is made from phenol and methanal?", answer: "Bakelite" },
        { prompt: "Which ketone is used to remove nail polish?", answer: "Acetone" },
        { prompt: "Which aldehyde smells of bitter almonds?", answer: "Benzaldehyde" },
      ],
      pyqExampleId: "cf41b0ef-b89e-47a5-8fac-165978faaaf3",
      traps: [
        {
          title: "Formalin as formic acid",
          body: "Formalin is a solution of formALDEHYDE (methanal), not of formic acid.",
        },
      ],
    },
  ],
};
