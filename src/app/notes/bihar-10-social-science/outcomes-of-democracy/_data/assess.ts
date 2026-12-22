import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_OD_ASSESS_NOTE: SubtopicNote = {
  subtopicName: "How Do We Assess Democracy's Outcomes",
  title: "How Do We Assess Democracy's Outcomes",
  oneLineDefinition:
    "Democracy is judged better than its alternatives because it promotes equality, dignity, good decisions, a way to settle conflicts and room to correct mistakes; in a representative democracy the people choose others to decide for them, while in a direct democracy they vote on matters themselves.",
  whyItMatters:
    "2 questions, both one-mark MCQs from the 2026 paper. One asked how a representative democracy works in India and the other asked the country where direct democracy is found. Learn the difference between the two kinds and one example of each.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxod-expect",
      name: "What we expect from democracy",
      intuition:
        "When you judge a new school, you first decide what a good school should give you: good teaching, fair rules, a safe place. Only then can you check whether this school gives it. The chapter judges democracy the same way: first list what we expect, then see what it delivers.",
      definition:
        "Democracy is a **better form of government** than dictatorship or any other choice because it:\n" +
        "- **promotes equality** among citizens;\n" +
        "- **enhances the dignity** of the individual;\n" +
        "- **improves the quality of decision-making**;\n" +
        "- gives a **method to resolve conflicts**;\n" +
        "- allows **room to correct mistakes**.\n" +
        "Most people support democracy over rule by a monarch, the military or religious leaders, but many are not happy with how it works in practice. Democracy is **only a form of government**: it can create conditions for good things, and the citizens must use those conditions.",
      authoredExample: {
        prompt: "A shopkeeper says, \"We have had elections for years and the roads in my town are still broken, so democracy has failed.\" Answer him in two points.",
        steps: [
          "Democracy is only a form of government. It creates conditions, such as the right to vote and to complain, for getting work done.",
          "Citizens must use those conditions, by questioning their representatives and voting out those who fail. Blaming the idea of democracy itself is a mistake.",
        ],
        answer: "Democracy creates conditions for progress; citizens must use them, so the idea of democracy has not failed",
      },
      selfCheckExample: {
        prompt: "Write any three reasons why democracy is a better form of government.",
        steps: [
          "It promotes equality among citizens.",
          "It improves the quality of decision-making.",
          "It allows room to correct mistakes.",
        ],
        answer: "Equality among citizens, better decisions, and room to correct mistakes (or dignity, a way to resolve conflicts)",
      },
      practiceSet: [
        { prompt: "Name the three alternatives to democracy that the chapter compares it with.", answer: "Rule by a monarch, by the military, or by religious leaders" },
        { prompt: "Which reason for democracy is about settling quarrels between groups?", answer: "It provides a method to resolve conflicts" },
        { prompt: "Can democracy alone remove poverty from a country?", answer: "No. It only creates conditions; citizens and the government must use them" },
      ],
      traps: [
        {
          title: "Democracy as a cure for every problem",
          body: "The book warns against thinking democracy can solve all social, economic and political problems. It is a form of government that creates conditions, not a magic answer.",
        },
        {
          title: "Good in idea means good in practice",
          body: "People like democracy in principle but often feel it works poorly in practice. Do not write that everyone is satisfied with how democracy works.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxod-kinds",
      name: "Representative and direct democracy",
      intuition:
        "A class of sixty students cannot all sit with the principal to plan the annual day. So they choose a class monitor who speaks for them. That is how most democracies work. In a small club of ten, all members can sit together and decide directly.",
      definition:
        "- **Representative democracy:** the citizens **elect representatives** (MPs, MLAs, panchayat members), and these representatives make laws and decisions for them. They answer to the voters at the next election. India is a representative democracy.\n" +
        "- **Why most countries use it:** a modern country has crores of people. They cannot meet in one place, and most citizens have no time or knowledge to decide every matter.\n" +
        "- **Direct democracy:** the citizens themselves vote on laws and big questions. **Switzerland** is the best known example: its citizens vote often on laws through **referendums**, and in some cantons (its states) they meet in open assemblies.\n" +
        "- In both kinds the final power lies with the **people**. A government that takes power by force is not a democracy of either kind.",
      table: {
        columns: ["Point", "Representative democracy", "Direct democracy"],
        rows: [
          { cells: ["Who decides", "Elected representatives, on the people's behalf", "The citizens themselves, by voting"] },
          { cells: ["Suits", "Large countries with many people", "Small units or single questions"] },
          {
            cells: ["Example", "India", "Switzerland"],
            pyqExampleId: "4997cc62-444c-47c9-ac75-3f924fdb7629",
            noteAmber: "Board 2026 asked the country where direct democracy is found.",
          },
          { cells: ["How people control rulers", "By voting them out at the next election", "By voting on the law directly"] },
        ],
      },
      pyqExampleId: "87096eb2-5527-4b5b-a10b-ad90cc586e7f",
      practiceSet: [
        { prompt: "Name two kinds of representatives that Indian voters elect.", answer: "Members of Parliament and members of the State Legislative Assembly (or panchayat members)" },
        { prompt: "By what method do Swiss citizens vote directly on laws?", answer: "Referendums" },
        { prompt: "Why can India not run as a direct democracy?", answer: "It has crores of people who cannot all meet and decide every matter, so they elect representatives" },
      ],
      traps: [
        {
          title: "India as a direct democracy",
          body: "Indian citizens vote for representatives; the representatives make the laws. India is a representative democracy. The direct democracy example is Switzerland.",
        },
        {
          title: "Picking \"All of these\" by habit",
          body: "In an MCQ on how representative democracy works, an option such as rule by military force can never be part of a democracy. So \"All of these\" is wrong when even one option is wrong.",
        },
        {
          title: "Representatives rule without answering to anyone",
          body: "Representatives decide for the people but must face the voters again at the next election. That is what keeps them answerable.",
        },
      ],
    },
  ],
};
