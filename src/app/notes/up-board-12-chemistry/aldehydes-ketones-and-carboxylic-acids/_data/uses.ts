import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_AK_USES_NOTE: SubtopicNote = {
  subtopicName: "Uses of Aldehydes and Ketones",
  title: "Uses of Aldehydes and Ketones",
  oneLineDefinition:
    "Formalin preserves specimens and methanal makes bakelite and glues; ethanal is a starting material, benzaldehyde goes into perfumes and dyes, and propanone and butanone are industrial solvents.",
  whyItMatters:
    "This page has one question, a 2023 one-mark MCQ: formalin is an aqueous solution of which compound. Uses carry few marks in the UP paper, so learn the short list below well enough to answer such an MCQ at sight.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcak-uses",
      name: "Uses of common aldehydes and ketones",
      intuition:
        "Each use follows from a property: methanal kills germs and joins with phenol or urea into hard plastics, small ketones dissolve many things, and many larger aldehydes and ketones smell pleasant.",
      definition:
        "- In industry, aldehydes and ketones are used as **solvents**, **starting materials** and **reagents** for making other products.\n" +
        "- **Formalin** is a **40% solution of methanal (formaldehyde)** in water, used to preserve biological specimens.\n" +
        "- Methanal is used to prepare **bakelite** (a phenol-formaldehyde resin), **urea-formaldehyde glues** and other polymers.\n" +
        "- Many aldehydes and ketones, such as butyraldehyde, vanillin, acetophenone and camphor, are known for their **odours and flavours**.",
      table: {
        columns: ["Compound", "Main uses"],
        rows: [
          {
            cells: ["Methanal (formaldehyde)", "Formalin (40% in water) to preserve biological specimens; bakelite, urea-formaldehyde glues and other polymers"],
            pyqExampleId: "0903ea89-a1e6-4741-b189-1526cdecebe4",
            noteAmber: "UP Board 2023 MCQ: formalin is a solution of formaldehyde, not of formic acid or acetic acid.",
          },
          { cells: ["Ethanal (acetaldehyde)", "Starting material for acetic acid, ethyl acetate, vinyl acetate, polymers and drugs"] },
          { cells: ["Benzaldehyde", "Perfumery and the dye industry"] },
          { cells: ["Propanone (acetone) and butanone (ethyl methyl ketone)", "Common industrial solvents"] },
          { cells: ["Butyraldehyde, vanillin, acetophenone, camphor", "Odours and flavours"] },
        ],
      },
      selfCheckExample: {
        prompt: "Name the aldehyde that is used both to preserve biological specimens and to make bakelite, and give the strength of the solution used for preserving.",
        steps: [
          "Bakelite is a phenol-formaldehyde resin, so the aldehyde is methanal.",
          "Specimens are kept in formalin, an aqueous solution of methanal.",
          "Formalin is about 40% methanal in water.",
        ],
        answer: "Methanal (formaldehyde); formalin is a 40% aqueous solution",
      },
      practiceSet: [
        { prompt: "Name two ketones used as industrial solvents.", answer: "Propanone (acetone) and butanone (ethyl methyl ketone)" },
        { prompt: "For which industries is benzaldehyde used?", answer: "Perfumery and dyes" },
        { prompt: "Name two compounds that ethanal is used to manufacture.", answer: "Any two of acetic acid, ethyl acetate, vinyl acetate, polymers and drugs" },
      ],
      pyqExampleId: "0903ea89-a1e6-4741-b189-1526cdecebe4",
      traps: [
        {
          title: "Confusing formalin with formic acid",
          body: "The names look alike, but formalin is methanal (an aldehyde) in water. Formic acid is methanoic acid, a carboxylic acid. An MCQ will offer both.",
        },
      ],
    },
  ],
};
