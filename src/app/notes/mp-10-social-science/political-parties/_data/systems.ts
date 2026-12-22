import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_PP_SYSTEMS_NOTE: SubtopicNote = {
  subtopicName: "How Many Parties Should We Have",
  title: "How Many Parties Should We Have",
  oneLineDefinition:
    "Countries have one-party, two-party or multiparty systems; India has a multiparty system, where governments are often formed by a coalition of parties.",
  whyItMatters:
    "4 questions. A 2026 written question asked what the party system is and why it matters in Indian politics, and a 2026 OR asked what a coalition government is. A 2023 one-word part asked the name for a government formed by an alliance of parties, and a 2024 match question paired the Republican Party and the Labour Party with their countries.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxpp-party-systems",
      name: "One-party, two-party and multiparty systems",
      intuition:
        "Anyone may form a party, but what counts is how many parties have a real chance to win. Count those, and you know the party system: one, two, or more than two.",
      definition:
        "- In a democracy any group of citizens is free to form a party. **More than 750 parties** are registered with the Election Commission of India, but only a handful are serious contenders.\n" +
        "- The **party system** is about how many major or effective parties compete for power.\n" +
        "- A democratic system must allow **at least two parties** to compete and give them a fair chance to come to power.\n" +
        "- A country does not choose its party system. It **evolves over a long time**, shaped by the nature of society, its social and regional divisions, its history of politics and its system of elections.\n" +
        "- India has a multiparty system because the social and geographical diversity of such a large country is not easily absorbed by two or even three parties.\n" +
        "- **No system is ideal** for all countries and all situations.",
      table: {
        columns: ["Party system", "What it means", "Example in the book"],
        rows: [
          {
            cells: [
              "One-party system",
              "Only one party is allowed to control and run the government; it is not a democratic option, as the electoral system does not permit free competition",
              "China, where only the Communist Party is allowed to rule",
            ],
          },
          {
            cells: [
              "Two-party system",
              "Power usually changes between two main parties; other parties may win a few seats, but only these two have a serious chance of a majority",
              "The USA and the United Kingdom",
            ],
            noteAmber: "Board 2024 matched the Republican Party with the USA and the Labour Party with Britain.",
            pyqExampleId: "5b16f05b-0055-45f3-8b5b-667663f5e059",
          },
          {
            cells: [
              "Multiparty system",
              "More than two parties have a reasonable chance of coming to power, on their own or in alliance with others",
              "India",
            ],
            noteAmber: "Board 2026 asked what the party system is and why it matters in Indian politics.",
          },
        ],
      },
      practiceSet: [
        { prompt: "How many political parties are registered with the Election Commission of India?", answer: "More than 750" },
        {
          prompt: "Why is a one-party system not a good option for a democracy?",
          answer: "It is not a democratic option. A democratic system must allow at least two parties to compete in elections and give each a fair chance to come to power.",
        },
        {
          prompt: "Why has India developed a multiparty system?",
          answer: "Because the social and geographical diversity of such a large country is not easily absorbed by two or even three parties.",
        },
      ],
      pyqExampleId: "78d30d26-385d-4a03-b83d-92f677143d9a",
      traps: [
        {
          title: "A country picks its party system",
          body: "No country can simply choose one. A party system evolves over a long time from the society, its divisions, its political history and its election system, and it cannot be changed quickly.",
        },
        {
          title: "Two parties means only two exist",
          body: "In the USA and the UK other parties exist and win a few seats. It is a two-party system because only the two main parties have a serious chance of forming the government.",
        },
        {
          title: "Calling one system the best",
          body: "The book says no system is ideal for all countries. When asked which is better, explain that each country's system grows out of its own special circumstances.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxpp-coalition",
      name: "Coalition government, alliance and front",
      intuition:
        "When no single party wins enough seats to rule alone, parties join hands, much like players from two small teams forming one side to win a match. In a multiparty country like India this happens often.",
      definition:
        "- In a multiparty system the government is often formed by **various parties coming together in a coalition**. Such a government is a **coalition government**.\n" +
        "- When several parties join hands to **contest elections and win power**, the group is called an **alliance** or a **front**.\n" +
        "- In the **2004 parliamentary elections** India had three major alliances: the **National Democratic Alliance**, the **United Progressive Alliance** and the **Left Front**.\n" +
        "- **Demerit:** the multiparty system often looks messy and leads to political instability.\n" +
        "- **Merit:** it lets a variety of interests and opinions enjoy political representation.",
      formula: {
        label: "How a coalition comes about",
        latex: "\\text{No single majority} \\Rightarrow \\text{parties join hands} \\Rightarrow \\text{coalition government}",
      },
      authoredExample: {
        prompt: "What is an alliance or front in politics? Give an example from India.",
        steps: [
          "In a multiparty system several parties may join hands for the purpose of contesting elections and winning power.",
          "Such a group of parties is called an alliance or a front.",
          "Example: in the 2004 parliamentary elections there were three major alliances, the National Democratic Alliance, the United Progressive Alliance and the Left Front.",
        ],
        answer:
          "A group of parties that join hands to contest elections and win power, such as the National Democratic Alliance, the United Progressive Alliance or the Left Front in 2004.",
      },
      selfCheckExample: {
        prompt: "Give one merit and one demerit of the multiparty system.",
        steps: [
          "Merit: a variety of interests and opinions get political representation.",
          "Demerit: the system often appears messy and leads to political instability.",
        ],
        answer: "Merit: many interests get represented. Demerit: it can be messy and unstable.",
      },
      practiceSet: [
        {
          prompt: "Name the alliance of 2004 that was neither the National Democratic Alliance nor the United Progressive Alliance.",
          answer: "The Left Front",
        },
        {
          prompt: "In which party system is a government formed by several parties most common?",
          answer: "The multiparty system",
        },
        {
          prompt: "Fill in the blank: a group of parties that join hands to contest elections is called an alliance or a ______.",
          answer: "front",
        },
      ],
      pyqExampleId: "68cc35e2-a51d-47b7-91a5-428cafa69dad",
      traps: [
        {
          title: "One party with a big majority",
          body: "A government run by one party that won a majority on its own is not a coalition. A coalition needs two or more parties sharing power because none could rule alone.",
        },
        {
          title: "Only the bad side of coalitions",
          body: "A two-sided answer scores better. The multiparty system can be unstable, but it also gives many interests and opinions a voice in government.",
        },
      ],
    },
  ],
};
