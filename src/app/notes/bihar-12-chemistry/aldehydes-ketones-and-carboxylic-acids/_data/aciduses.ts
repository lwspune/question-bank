import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_AK_ACIDUSES_NOTE: SubtopicNote = {
  subtopicName: "Uses of Carboxylic Acids",
  title: "Uses of Carboxylic Acids: Vinegar and Glacial Acetic Acid",
  oneLineDefinition:
    "Vinegar is 6 to 8% acetic acid in water, used in cooking; pure acetic acid freezes to an ice-like solid and is called glacial acetic acid; formic acid is used in leather tanning and rubber.",
  whyItMatters:
    "1 question, a 2025 MCQ: how much acetic acid vinegar contains. The other uses below are the one-mark distractors.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcak-acid-uses",
      name: "Common uses of carboxylic acids",
      intuition:
        "The everyday acids each come with one use to remember: vinegar on the table, formic acid in leather and rubber, benzoic acid as a food preservative.",
      definition:
        "- **Vinegar:** 6 to 8% acetic acid in water, made by fermenting dilute alcohol; used in cooking and pickles.\n" +
        "- **Glacial acetic acid:** pure (100%) acetic acid; it freezes at about 290 K (17 °C) to ice-like crystals.\n" +
        "- **Formic acid:** leather tanning, coagulating rubber latex, dyeing.\n" +
        "- **Sodium benzoate:** food preservative.\n" +
        "- **Higher fatty acids:** making soaps.",
      table: {
        columns: ["Acid or salt", "Use"],
        rows: [
          { cells: ["Vinegar (6 to 8% acetic acid)", "Cooking, pickles"] },
          { cells: ["Formic acid", "Leather tanning, rubber latex"] },
          { cells: ["Sodium benzoate", "Food preservative"] },
          { cells: ["Higher fatty acids", "Soaps"] },
        ],
      },
      practiceSet: [
        { prompt: "What is glacial acetic acid?", answer: "Pure acetic acid, which freezes to ice-like crystals" },
        { prompt: "Which salt of a carboxylic acid preserves food?", answer: "Sodium benzoate" },
        { prompt: "Which acid is used to coagulate rubber latex?", answer: "Formic acid" },
      ],
      pyqExampleId: "ea21ff57-577e-489d-841c-7466e9bec437",
      traps: [
        {
          title: "Vinegar as concentrated acid",
          body: "Vinegar is DILUTE acetic acid, about 6 to 8%. 100% acetic acid is glacial acetic acid.",
        },
      ],
    },
  ],
};
