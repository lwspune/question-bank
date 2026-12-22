import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_AK_ACIDUSES_NOTE: SubtopicNote = {
  subtopicName: "Uses of Carboxylic Acids",
  title: "Uses of Carboxylic Acids: From Vinegar to Nylon",
  oneLineDefinition:
    "Methanoic acid serves the rubber, textile, dyeing, leather and electroplating industries; ethanoic acid is a solvent and vinegar; hexanedioic acid makes nylon-6,6; sodium benzoate preserves food; higher fatty acids make soaps.",
  whyItMatters:
    "1 question, a 2023 short answer (the OR of Q10): write two uses of carboxylic acids. Name the acid with each use; a use with no acid named does not answer the question.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcak-acid-jobs",
      name: "One use for each common acid",
      intuition:
        "Pair each everyday acid with one job. Two such pairs, each with the acid named, answer a 'two uses' question in full.",
      definition:
        "- **Methanoic (formic) acid:** rubber, textile, dyeing, leather and electroplating industries.\n" +
        "- **Ethanoic (acetic) acid:** a solvent, and as **vinegar** in the food industry.\n" +
        "- **Hexanedioic (adipic) acid:** making **nylon-6,6**.\n" +
        "- **Esters of benzoic acid:** perfumery. **Sodium benzoate:** a food preservative.\n" +
        "- **Higher fatty acids:** making soaps and detergents.",
      table: {
        columns: ["Acid or derivative", "Use"],
        rows: [
          { cells: ["Methanoic acid", "Rubber, textile, dyeing, leather, electroplating"] },
          { cells: ["Ethanoic acid", "Solvent; vinegar in food"] },
          { cells: ["Hexanedioic acid", "Nylon-6,6"] },
          { cells: ["Esters of benzoic acid", "Perfumery"] },
          { cells: ["Sodium benzoate", "Food preservative"] },
          { cells: ["Higher fatty acids", "Soaps and detergents"] },
        ],
      },
      practiceSet: [
        { prompt: "Which acid is used to make nylon-6,6?", answer: "Hexanedioic acid (adipic acid)" },
        { prompt: "Name the salt of benzoic acid used to preserve food.", answer: "Sodium benzoate" },
        { prompt: "Name a carboxylic acid used in the electroplating industry.", answer: "Methanoic acid (formic acid)" },
      ],
      pyqExampleId: "89ecb05b-c6e0-4ac9-89d9-46443434121f",
      traps: [
        {
          title: "Writing a use without naming the acid",
          body: "'Used in industry' earns nothing. Write the acid and its job together: methanoic acid in leather and rubber, ethanoic acid as vinegar.",
        },
        {
          title: "Mixing up sodium benzoate and benzoate esters",
          body: "The food preservative is the SALT, sodium benzoate. The esters of benzoic acid go into perfumes.",
        },
      ],
    },
  ],
};
