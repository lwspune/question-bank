import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_PS_STORIES_NOTE: SubtopicNote = {
  subtopicName: "Belgium and Sri Lanka",
  title: "Belgium and Sri Lanka: Two Stories",
  oneLineDefinition:
    "Belgium and Sri Lanka are two democracies with many language groups; the chapter compares how each one dealt with the demand to share power.",
  whyItMatters:
    "2 questions, both one-mark parts: a fill in the blank in 2025 on the year Sri Lanka became independent, and a true or false in 2026 on the share of Belgians who speak German.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxps-communities",
      name: "Who lives where: the language groups of Belgium and Sri Lanka",
      intuition:
        "Both countries are small, but their people speak different languages and live in different regions. The numbers matter, because a group that is a majority in the whole country can still be a minority in one city.",
      definition:
        "- **Belgium:** 59 per cent live in the **Flemish region** and speak **Dutch**. 40 per cent live in the **Wallonia region** and speak **French**. The remaining 1 per cent speak **German**.\n" +
        "- In the capital **Brussels**, 80 per cent speak French and 20 per cent speak Dutch. So the Dutch speakers were a majority in the country but a minority in the capital.\n" +
        "- The French-speaking minority was richer and more powerful. The Dutch speakers got economic development and education much later and resented this. Tension grew in the **1950s and 1960s**, most of all in Brussels.\n" +
        "- **Sri Lanka:** Sinhala speakers are 74 per cent and Tamil speakers 18 per cent. Tamils are of two kinds: **Sri Lankan Tamils** (13 per cent), who are natives, and **Indian Tamils**, whose forefathers came from India as plantation workers in the colonial period.\n" +
        "- Most Sinhala speakers are **Buddhists**; most Tamils are **Hindus or Muslims**. About 7 per cent are Christians, both Tamil and Sinhala. Sri Lankan Tamils live mostly in the **north and east**.",
      table: {
        columns: ["Group", "Country", "Share of people"],
        rows: [
          { cells: ["Dutch speakers", "Belgium", "59 per cent"] },
          { cells: ["French speakers", "Belgium", "40 per cent"] },
          {
            cells: ["German speakers", "Belgium", "1 per cent"],
            noteAmber: "Board 2026 asked a true or false on this share. It is about one per cent, not more.",
            pyqExampleId: "62d79c86-3475-4d36-9cf3-9329f6c0d84c",
          },
          { cells: ["Sinhala speakers", "Sri Lanka", "74 per cent"] },
          { cells: ["Sri Lankan Tamils", "Sri Lanka", "13 per cent"] },
        ],
        caption: "In Brussels the picture flips: 80 per cent French speakers and 20 per cent Dutch speakers.",
      },
      practiceSet: [
        { prompt: "Which language do the people of the Wallonia region of Belgium speak?", answer: "French" },
        { prompt: "What share of Sri Lanka's people speak Sinhala?", answer: "74 per cent" },
        { prompt: "What are the Tamils whose forefathers came from India as plantation workers called?", answer: "Indian Tamils" },
        { prompt: "In which parts of Sri Lanka do most Sri Lankan Tamils live?", answer: "The north and the east" },
      ],
      selfCheckExample: {
        prompt: "Why did Brussels present a special problem in Belgium?",
        steps: [
          "In the whole of Belgium, Dutch speakers are the majority (59 per cent).",
          "In Brussels, 80 per cent speak French and only 20 per cent speak Dutch.",
          "So the Dutch community was a majority in the country but a minority in the capital.",
        ],
        answer: "The Dutch speakers were a majority in Belgium but a minority in its capital, so tension between the two communities was sharpest there",
      },
      pyqExampleId: "62d79c86-3475-4d36-9cf3-9329f6c0d84c",
      traps: [
        {
          title: "Changing the German share",
          body: "German speakers are only about 1 per cent of Belgians. A true or false item that gives any bigger share is false; say the correct share when you answer.",
        },
        {
          title: "Mixing up Flemish and Wallonia",
          body: "Flemish region means Dutch speakers. Wallonia region means French speakers. Remember the pairs, not just the names.",
        },
        {
          title: "Thinking the majority was the richer group",
          body: "In Belgium the French speakers were the minority, yet they were the richer and more powerful group. That is why the Dutch majority felt hurt.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxps-two-countries",
      name: "The two countries side by side",
      intuition:
        "The book compares a small European country with an island near India. Both had a big community that could have forced its will on the rest; the story is about what each country chose to do.",
      definition:
        "- **Belgium** is a small country in **Europe**, smaller in area than the state of Haryana. It borders **France, the Netherlands, Germany and Luxembourg**. It has a little over one crore people, about half of Haryana.\n" +
        "- **Sri Lanka** is an **island nation** a few kilometres off the southern coast of **Tamil Nadu**. It has about two crore people, about the same as Haryana.\n" +
        "- Sri Lanka became an **independent country in 1948**.\n" +
        "- **Ethnic group:** a social division based on shared culture. Its members believe in a common descent because of similar physical type, culture or both. They need not share one religion or nationality.\n" +
        "- The danger in both: the bigger community could use its number to force its will on others. Belgium chose to share power; Sri Lanka chose majority rule.",
      table: {
        columns: ["Point", "Belgium", "Sri Lanka"],
        rows: [
          { cells: ["Where it is", "Europe", "An island off the southern coast of Tamil Nadu"] },
          { cells: ["Size and people", "Smaller than Haryana, a little over one crore people", "About two crore people, like Haryana"] },
          { cells: ["Main communities", "Dutch, French and German speakers", "Sinhala and Tamil speakers"] },
          {
            cells: ["Path chosen", "Accommodation: power shared among communities", "Majoritarianism: rule by the Sinhala majority"],
            noteAmber: "Board 2025 asked the year Sri Lanka became independent. Learn it with the story: freedom first, then majority rule.",
            pyqExampleId: "ab986152-9d2b-46d1-a6fd-30b941e74e3a",
          },
          { cells: ["Result", "Unity kept, Brussels became the headquarters of the European Union", "Civil war, which ended in 2009"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the four countries that share a border with Belgium.", answer: "France, the Netherlands, Germany and Luxembourg" },
        { prompt: "Off the coast of which Indian state is Sri Lanka?", answer: "Tamil Nadu" },
        { prompt: "What is an ethnic group?", answer: "A social group that shares a culture and believes in a common descent" },
      ],
      selfCheckExample: {
        prompt: "Compare Belgium and Sri Lanka with the state of Haryana.",
        steps: [
          "Belgium is smaller in area than Haryana.",
          "Belgium has a little over one crore people, about half of Haryana.",
          "Sri Lanka has about two crore people, about the same as Haryana.",
        ],
        answer: "Belgium is smaller than Haryana with about half its people; Sri Lanka has about as many people as Haryana",
      },
      pyqExampleId: "ab986152-9d2b-46d1-a6fd-30b941e74e3a",
      traps: [
        {
          title: "Calling Sri Lanka part of Europe or Belgium an island",
          body: "Belgium is a small country in Europe with land borders. Sri Lanka is the island, close to Tamil Nadu.",
        },
        {
          title: "Ethnic means religion",
          body: "An ethnic group is based on shared culture and a belief in common descent. Its members need not follow the same religion.",
        },
      ],
    },
  ],
};
