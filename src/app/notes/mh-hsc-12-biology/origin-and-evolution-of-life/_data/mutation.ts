import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_OE_MUTATION_NOTE: SubtopicNote = {
  subtopicName: "Mutation Theory",
  title: "Mutation Theory of Hugo de Vries",
  oneLineDefinition:
    "De Vries's theory that sudden, large, heritable mutations make new species, based on the evening primrose, and the objections raised against it.",
  whyItMatters:
    "Two exercise questions: the objections to the mutation theory, and an MCQ on the wrong statement about evolution, which turns on mutations being random and non-directional.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscboe-mutation",
      name: "Mutation theory and its objections",
      intuition:
        "Darwin pictured evolution as tiny steps; de Vries saw sudden leaps. Watching evening primrose for seven generations, he found odd new plants that bred true, and argued that such jumps make species.",
      definition:
        "**Hugo de Vries (1901)**, after the rediscovery of Mendel's work, studied **evening primrose** (*Oenothera lamarckiana*) for seven generations and saw sudden, heritable new forms: **mutations** (discontinuous variations).\n\n" +
        "**Main points:**\n" +
        "- Mutations are **large, sudden, random** and discontinuous.\n" +
        "- They are **heritable** and **not directional**.\n" +
        "- They are the raw material of evolution; useful ones are selected by nature.\n" +
        "- A single large step mutation is called **saltation**.\n\n" +
        "**Objections:**\n" +
        "- The changes in evening primrose were really **chromosomal aberrations**, not gene mutations.\n" +
        "- The **rate of mutation is too low** for the needs of evolution.\n" +
        "- Chromosomal aberrations are unstable and of little significance in evolution.",
      table: {
        columns: ["Basis", "Darwin's variations", "De Vries's mutations"],
        rows: [
          { cells: ["Size", "Small", "Large"] },
          { cells: ["Nature", "Continuous, gradual", "Sudden, discontinuous"] },
          { cells: ["Direction", "Directional", "Random, directionless"], pyqExampleId: "8dac5328-95c2-4aa7-904c-b9d713e2d433" },
          { cells: ["Cause of speciation", "Accumulation of variations", "Mutations"] },
        ],
      },
      pyqExampleId: "bfe05d92-266f-4316-b4f5-ae39ba9eefb6",
      selfCheckExample: {
        prompt: "Is the statement \"Mutations are non-random and directional\" right or wrong?",
        steps: ["De Vries described mutations as random.", "They have no fixed direction."],
        answer: "Wrong: mutations are random and non-directional.",
      },
      practiceSet: [
        { prompt: "On which plant did de Vries base his theory?", answer: "Evening primrose (*Oenothera lamarckiana*)" },
        { prompt: "What is saltation?", answer: "A single large step mutation" },
        { prompt: "Give one objection to the mutation theory.", answer: "Any one: the changes were chromosomal aberrations; mutation rate is too low; aberrations are unstable" },
      ],
      traps: [
        {
          title: "Darwin's variations are directional; mutations are not",
          body: "A statement pairing **Darwin** with small, directional variations is **right**. Pairing **mutations** with non-random, directional change is **wrong**.",
        },
      ],
    },
  ],
};
