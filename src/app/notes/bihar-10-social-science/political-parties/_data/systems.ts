import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_PP_SYSTEMS_NOTE: SubtopicNote = {
  subtopicName: "How Many Parties Should We Have",
  title: "How Many Parties Should We Have",
  oneLineDefinition:
    "A country's party system is the number of parties with a real chance of winning power: one, two or many; India has a multiparty system, so its governments are often coalitions of several parties.",
  whyItMatters:
    "3 questions, all MCQs. The 2024 paper asked in which system a coalition government is possible; the 2026 paper asked which country has no multiparty system and the name of the coalition that runs India's central government.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxpp-systems",
      name: "One-party, two-party and multiparty systems",
      intuition:
        "Hundreds of parties may exist on paper, but count only those that can really win. If that count is one, two, or more than two, you have named the country's party system.",
      definition:
        "- Any group of citizens in a democracy may form a party; more than 750 parties are registered with the Election Commission of India, but only a few are serious contenders.\n" +
        "- The **party system** tells how many effective parties compete for power.\n" +
        "- A democracy needs **at least two** parties competing with a fair chance to win.\n" +
        "- No country simply picks its system. It **grows over a long time** from the country's society, its regional divisions, its history and its election system.\n" +
        "- India's **social and geographical diversity** is too great for two or three parties to absorb, so India has many.",
      table: {
        columns: ["System", "Meaning", "Example"],
        rows: [
          {
            cells: ["One-party", "Only one party is allowed to control and run the government; it is not a democratic option", "China (the Communist Party)"],
            noteAmber: "Board 2026 asked which of India, Pakistan, China and Nepal has no multiparty system.",
          },
          { cells: ["Two-party", "Power usually passes between two main parties; others win only a few seats", "The USA and the United Kingdom"] },
          { cells: ["Multiparty", "More than two parties have a fair chance of power, alone or in alliance", "India"] },
        ],
      },
      pyqExampleId: "07d8d7db-65d8-4d28-91e1-20bfeacc8488",
      practiceSet: [
        { prompt: "Which party system do the USA and the United Kingdom have?", answer: "A two-party system" },
        {
          prompt: "Why has India come to have a multiparty system?",
          answer: "Because the social and geographical diversity of so large a country cannot easily be absorbed by two or even three parties.",
        },
        { prompt: "Is a one-party system a democratic option? Give a reason.", answer: "No. A democracy must let at least two parties compete with a fair chance to win." },
      ],
      traps: [
        {
          title: "Many registered parties means a multiparty system",
          body: "What counts is how many parties can really win power, not how many are registered. China has one party that may rule, so it is a one-party system.",
        },
        {
          title: "One system is best for all",
          body: "The book's answer is that no system is ideal for every country. Each country's system grows from its own society and history.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxpp-coalition",
      name: "Coalitions and alliances",
      intuition:
        "When no single team has enough players, two or three teams join to field one side. In a multiparty system, when no party wins a majority, parties join hands in the same way to form the government.",
      definition:
        "- **Coalition government:** a government formed by two or more parties together, usually when no party has a majority on its own. It is most likely in a **multiparty system**.\n" +
        "- **Alliance or front:** several parties joining hands to contest elections and win power.\n" +
        "- In the 2004 Lok Sabha election India had three major alliances: the **National Democratic Alliance (NDA)**, the **United Progressive Alliance (UPA)** and the **Left Front**.\n" +
        "- A multiparty system can look messy and may lead to instability, but it lets many interests and opinions be represented.",
      table: {
        columns: ["Alliance", "Led by", "Role"],
        rows: [
          {
            cells: ["National Democratic Alliance (NDA)", "Bharatiya Janata Party", "Runs the central government since 2014, again after the 2024 election"],
            noteAmber: "Board 2026 asked the name of the coalition that runs India's central government.",
          },
          { cells: ["United Progressive Alliance (UPA)", "Indian National Congress", "Ran the central government from 2004 to 2014"] },
          { cells: ["Left Front", "Communist parties", "One of the three major alliances in the 2004 election"] },
        ],
      },
      pyqExampleId: "4d250360-c7e1-4abb-ab55-f5a6c2b79fcc",
      practiceSet: [
        { prompt: "What is an alliance or front in politics?", answer: "Several parties joining hands to contest elections and win power together." },
        { prompt: "Which party leads the United Progressive Alliance?", answer: "The Indian National Congress" },
        {
          prompt: "Give one drawback and one merit of a multiparty system.",
          answer: "It can lead to political instability, but it lets a variety of interests and opinions be represented.",
        },
      ],
      traps: [
        {
          title: "Coalitions in a two-party system",
          body: "In a two-party system one of the two main parties usually wins a majority alone. Coalitions belong to the multiparty system, where no party may win enough seats.",
        },
        {
          title: "UPA for the present government",
          body: "The UPA ruled from 2004 to 2014. The central government since 2014 is formed by the NDA, led by the BJP.",
        },
        {
          title: "The Grand Alliance at the Centre",
          body: "The Mahagathbandhan (Grand Alliance) is an alliance of parties formed for Bihar's elections. It does not run the central government.",
        },
      ],
    },
  ],
};
