import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_BR_FAMILY_NOTE: SubtopicNote = {
  subtopicName: "Family Puzzles",
  title: "Family Puzzles",
  oneLineDefinition:
    "When a question describes a whole family, draw it as a tree: couples joined side by side, children below, brothers and sisters on one line; then read off relations or count members.",
  whyItMatters:
    "Four of the fifteen questions, all MODERATE. Three come as a set on one family of seven from the 2022 paper (who is whose sister and brother, how many nephews), and one counts the women in a joint family.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6brfa-tree",
      name: "Drawing the family tree",
      intuition:
        "A paragraph about seven people is hard to hold in your head, but a tree of three rows is easy to read. Put each fact on the tree as you read it, mark men and women, and every question about the family becomes a matter of looking.",
      definition:
        "- **Rows** are generations: grandparents on top, then parents, then children.\n" +
        "- Join a **married couple** with a double line; hang **children** below them.\n" +
        "- Mark **male** and **female** as you go (a + and − beside each name works well).\n" +
        "- When counting, remember the people who **married into** the family (the sons' wives).\n" +
        "- A **nephew** is a brother's or sister's son; a sister's daughter is a **niece**, not a nephew.",
      formula: {
        label: "Counting members",
        latex: "\\text{total} = \\text{born in the family} + \\text{married in}",
        symbols: [
          { symbol: "married in", meaning: "wives or husbands who joined by marriage" },
        ],
      },
      authoredExample: {
        prompt: "A couple have 2 sons and 1 daughter. Both sons are married and each has 1 daughter; the daughter is unmarried. How many females are in the family?",
        steps: [
          "The mother, the daughter, the 2 sons' wives and the 2 granddaughters.",
          "\\(1 + 1 + 2 + 2 = 6\\).",
        ],
        answer: "6",
      },
      selfCheckExample: {
        prompt: "In a family tree, A's brother B has a son C. How is C related to A?",
        steps: ["A brother's son."],
        answer: "Nephew",
      },
      practiceSet: [
        { prompt: "Grandparents have 2 married sons, and each son has 2 children. How many people are in the family?", answer: "10 (2 + 2 + 2 wives + 4)" },
        { prompt: "A family has a father, a mother, 2 sons, 1 daughter-in-law and 1 grandson. How many males?", answer: "4" },
        { prompt: "P's sister Q has a daughter R. P is a man. How is P related to R?", answer: "Maternal uncle (mama)" },
        { prompt: "In a family, Meena's mother has 3 children: Meena, Ravi and Sita. How many sisters does Ravi have?", answer: "2" },
      ],
      pyqExampleId: "f424bf39-79a3-4ada-9707-23880304c776",
      traps: [
        {
          title: "Forgetting the people who married in",
          body: "Three married sons bring three wives into the family; count them with the women.",
        },
        {
          title: "Calling a niece a nephew",
          body: "A sister's son is a nephew; her daughter is a niece. Count only the boys when asked for nephews.",
        },
      ],
    },
  ],
};
