import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_RE_IMPERIALISM_NOTE: SubtopicNote = {
  subtopicName: "Nationalism and Imperialism",
  title: "Nationalism and Imperialism",
  oneLineDefinition:
    "Late in the nineteenth century nationalism turned narrow and joined hands with imperialism; rivalry over colonies and the Balkans led Europe to the First World War, while colonised peoples built their own nationalism against European rule.",
  whyItMatters:
    "1 question: the 2026 paper asked, in a short answer, what colonialism means. Give a clear meaning and one example, such as British rule over India.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxre-colonialism",
      name: "Colonialism, imperialism and the Balkan problem",
      intuition:
        "A strong shopkeeper who forces a weaker village to sell him its grain cheap and buy his goods dear is doing to a village what colonial powers did to whole countries. The colony works for the ruler, not for itself.",
      definition:
        "- **Colonialism:** a system in which a powerful country takes control of another country or region, rules it, and uses its resources and markets for its own gain. **Example:** Britain ruled India, took raw materials such as cotton from it and sold its factory-made goods here.\n" +
        "- **Imperialism:** the policy of a strong state to build an empire by bringing other lands and peoples under its control.\n" +
        "- After **1871** nationalism lost its liberal and democratic spirit and became a **narrow creed**. Nationalist groups grew intolerant of each other and ready for war.\n" +
        "- The most serious tension was in the **Balkans**, where many Slav peoples broke away from the weakening **Ottoman Empire**. The Balkan states were jealous of each other, and **Russia, Germany, England and Austria-Hungary** each tried to extend its own hold there.\n" +
        "- This rivalry over trade, colonies and military might led to a series of wars and finally to the **First World War in 1914**.\n" +
        "- Meanwhile the colonised countries began to oppose imperial rule. Their **anti-imperial movements** were nationalist too, each with its own kind of nationalism, as in India and Vietnam.",
      table: {
        columns: ["Term", "Meaning", "Example"],
        rows: [
          {
            cells: ["Colonialism", "A strong country rules another land and uses its resources and markets", "British rule over India"],
            noteAmber: "Board 2026 asked what colonialism means: write the meaning in one line, then one example.",
          },
          { cells: ["Imperialism", "The policy of building an empire over other lands and peoples", "European powers competing for colonies in Asia and Africa"] },
          { cells: ["Narrow nationalism", "Love of one's own nation turned into hatred and rivalry with others", "The jealous Balkan states fighting each other"] },
          { cells: ["Anti-imperial nationalism", "Colonised peoples uniting to win their own nation-state", "The national movement in India"] },
        ],
      },
      practiceSet: [
        { prompt: "Which region was the biggest source of nationalist tension in Europe after 1871?", answer: "The Balkans" },
        { prompt: "Name the four big powers that competed for control of the Balkans.", answer: "Russia, Germany, England and Austria-Hungary" },
        { prompt: "Which empire was losing its hold over the Balkan peoples?", answer: "The Ottoman Empire" },
      ],
      pyqExampleId: "42b62b92-f72a-467c-a13f-8c1ef3306930",
      traps: [
        {
          title: "Colonialism defined as just trade",
          body: "Trade between equals is not colonialism. Colonialism means political control: the ruling country governs the colony and uses its wealth for itself.",
        },
        {
          title: "Thinking nationalism stayed liberal to the end",
          body: "By the last quarter of the nineteenth century nationalism had become narrow and aggressive, and it joined with imperialism. That mix led Europe to war in 1914.",
        },
      ],
    },
  ],
};
