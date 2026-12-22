import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_RE_ALLEGORY_NOTE: SubtopicNote = {
  subtopicName: "Visualising the Nation",
  title: "Visualising the Nation",
  oneLineDefinition:
    "A ruler can be painted, but a nation is an idea; so nineteenth-century artists showed each nation as a woman, an allegory, such as Marianne for France and Germania for Germany.",
  whyItMatters:
    "2 questions, both 2-mark answers. In 2025 the board asked to compare the Germania and Marianne allegories, and in 2026 to examine the statement that artists showed a country as if it were a person. Learn what an allegory is, and the symbols of each figure.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxre-personify",
      name: "Showing a nation as a person",
      intuition:
        "You can draw a king because he has a face. A nation has no face. So artists drew a woman to stand for the whole nation. She was not any real woman; she was the idea of the nation made visible.",
      definition:
        "- A ruler is easy to show in a portrait or statue. To give a face to a nation, artists of the eighteenth and nineteenth centuries **personified** it: they showed the country as if it were a person.\n" +
        "- Nations were shown as **female figures**. The woman did not stand for any real woman. She gave the **abstract** idea of the nation a **concrete** form.\n" +
        "- **Allegory:** an abstract idea (such as greed, envy, freedom or liberty) shown through a person or a thing. An allegorical story has two meanings, one literal and one symbolic.\n" +
        "- In the French Revolution, artists had already used female allegories for **Liberty, Justice and the Republic**. Liberty's signs are the **red cap** or the **broken chain**; Justice is usually a **blindfolded woman holding a pair of weighing scales**.\n" +
        "- **For 2 marks:** give the meaning (a nation shown as a woman, an allegory) and then one example with its symbols, Marianne or Germania.",
      formula: {
        label: "Personifying a nation",
        latex: "\\text{abstract idea (the nation)} + \\text{a female figure with symbols} = \\text{an allegory of the nation}",
      },
      authoredExample: {
        prompt: "What is an allegory? How did artists of the French Revolution show Liberty and Justice?",
        steps: [
          "An allegory expresses an abstract idea, such as freedom or greed, through a person or a thing; it has a literal and a symbolic meaning.",
          "Liberty was shown as a woman with a red cap or a broken chain.",
          "Justice was shown as a blindfolded woman carrying a pair of weighing scales.",
        ],
        answer: "An idea shown through a person or thing; Liberty with a red cap or broken chain, Justice blindfolded with scales",
      },
      selfCheckExample: {
        prompt: "Did the female figure chosen for a nation stand for a real woman?",
        steps: [
          "No. She did not stand for any particular woman in real life.",
          "She gave the abstract idea of the nation a concrete form.",
        ],
        answer: "No; she was a symbol that gave the idea of the nation a concrete form",
      },
      practiceSet: [
        { prompt: "What does a broken chain stand for in nineteenth-century art?", answer: "Liberty, being freed" },
        { prompt: "What does an allegorical story have two of?", answer: "Two meanings: one literal and one symbolic" },
        { prompt: "Which three ideals did French revolutionary artists show as women?", answer: "Liberty, Justice and the Republic" },
      ],
      pyqExampleId: "595f68f5-9e18-4e3a-a80f-87353ef623b8",
      traps: [
        {
          title: "The figure taken as a real queen",
          body: "The woman in these images was not a real person, not even a queen. She was a symbol of the nation.",
        },
        {
          title: "Liberty and Justice mixed up",
          body: "Liberty has a red cap or a broken chain. Justice is the blindfolded woman with weighing scales.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxre-marianne-germania",
      name: "Marianne and Germania",
      intuition:
        "France and Germany each chose a woman to stand for the nation, and gave her signs that people could read at a glance: a red cap for freedom, oak leaves for courage. Comparing the two is comparing these signs.",
      definition:
        "- **Marianne** is the female allegory of **France**. The name is a popular Christian name, which stressed the idea of a **people's nation**. Her signs came from Liberty and the Republic.\n" +
        "- Statues of Marianne stood in **public squares** to remind people of the symbol of national unity, and her image was put on **coins and stamps**.\n" +
        "- **Germania** is the allegory of the **German nation**. She wears a **crown of oak leaves**, because the German oak stands for **heroism**.\n" +
        "- Philip Veit painted Germania in **1848** on a cotton banner to hang from the ceiling of the **Church of St Paul**, where the Frankfurt parliament met. Her signs: **broken chains** (being freed), a **breastplate with an eagle** (the strength of the German empire), a **sword** (ready to fight), an **olive branch** round the sword (willing to make peace), the **black, red and gold tricolour** (the liberal-nationalists' flag of 1848) and the **rays of the rising sun** (a new era).",
      table: {
        columns: ["Point", "Marianne", "Germania"],
        rows: [
          {
            cells: ["Stands for", "France", "The German nation"],
            noteAmber: "Board 2025 asked to compare the two allegories for 2 marks: give each one's nation and its symbols.",
          },
          { cells: ["Main symbols", "Red cap, the tricolour and the cockade", "Crown of oak leaves"] },
          { cells: ["Meaning of the symbols", "Liberty and the Republic", "The German oak stands for heroism"] },
          { cells: ["Where people saw her", "Statues in public squares, and on coins and stamps", "Paintings and banners, such as Veit's 1848 banner in the Church of St Paul"] },
          { cells: ["What both did", "Gave the idea of France a human form", "Gave the idea of Germany a human form"] },
        ],
      },
      practiceSet: [
        { prompt: "Why were statues of Marianne put up in public squares?", answer: "To remind people of the national symbol of unity and make them identify with it" },
        { prompt: "In Veit's Germania, what does the olive branch around the sword stand for?", answer: "Willingness to make peace" },
        { prompt: "Where was Veit's Germania banner meant to hang?", answer: "From the ceiling of the Church of St Paul, where the Frankfurt parliament met in 1848" },
      ],
      pyqExampleId: "ce8da4d2-2896-4abe-b6a0-19e6413cd919",
      traps: [
        {
          title: "Germania given a red cap",
          body: "The red cap, the tricolour and the cockade belong to Marianne of France. Germania wears a crown of oak leaves.",
        },
        {
          title: "The oak read as strength of the empire",
          body: "The crown of oak leaves stands for heroism. Strength of the German empire is the breastplate with an eagle.",
        },
      ],
    },
  ],
};
