import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_PP_SYSTEMS_NOTE: SubtopicNote = {
  subtopicName: "How Many Parties Should We Have",
  title: "How Many Parties Should We Have",
  oneLineDefinition:
    "A country may have a one-party, two-party or multiparty system, depending on its society, history and system of elections.",
  whyItMatters:
    "18 questions, all from board papers of 2022 to 2026. The board asked for examples of each system, the difference between them, the features and merits of the multiparty system and why India has it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxpp-three-systems",
      name: "One-party, two-party and multiparty systems",
      intuition:
        "Count the parties that can really win power, not the parties that exist. That number gives the system its name.",
      definition:
        "- Any group of citizens in a democracy may form a party, and more than 750 parties are registered with the Election Commission of India. Only a handful are serious contenders.\n" +
        "- A **one-party system** is not a democratic option: any democratic system must allow at least two parties to compete and give them a fair chance to come to power.\n" +
        "- Several parties joining hands to contest elections and win power is called an **alliance** or a **front**.",
      table: {
        columns: ["System", "Who can come to power", "Example"],
        rows: [
          {
            cells: ["One-party", "Only one party is allowed to control and run the government", "China (Communist Party)"],
            noteAmber: "Board 2022 asked how one-party and two-party systems differ.",
            pyqExampleId: "ac406518-bb77-481a-908d-1e3b09d329e7",
          },
          { cells: ["Two-party", "Power usually changes between two main parties, though others may win a few seats", "United States of America, United Kingdom"] },
          { cells: ["Multiparty", "More than two parties have a reasonable chance, alone or in alliance", "India"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a country six parties contest, but for decades only two of them have had a real chance of a majority. Name the system.",
        steps: ["The number of serious contenders for a majority is what counts.", "Only two parties have that chance, though others exist."],
        answer: "A two-party system.",
      },
      practiceSet: [
        { prompt: "In China people may legally form parties. Why is it still a one-party system?", answer: "The electoral system does not permit free competition for power." },
        { prompt: "What is an alliance or a front?", answer: "A group of parties that join hands to contest elections and win power." },
        { prompt: "What is the least number of parties a democratic system must allow to compete?", answer: "Two." },
      ],
      pyqExampleId: "ac406518-bb77-481a-908d-1e3b09d329e7",
      traps: [
        {
          title: "Two-party means only two parties exist",
          body: "Other parties may exist, contest and win a few seats. Only the two main parties have a serious chance of winning a majority.",
        },
        {
          title: "Calling China a multiparty system because parties are legal",
          body: "What matters is free competition for power. China is the example of a one-party system.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxpp-india-multiparty",
      name: "Why India has a multiparty system",
      intuition:
        "Nobody sat down and picked India's party system. It grew out of a large society with many regions, groups and interests.",
      definition:
        "- A party system is **not something a country can choose**. It evolves over a long time.\n" +
        "- It depends on the nature of society, its social and regional divisions, its history of politics and its system of elections. These cannot be changed quickly.\n" +
        "- India has a multiparty system because the **social and geographical diversity** of such a large country is not easily absorbed by two or even three parties.\n" +
        "- No one system is ideal for all countries and all situations.",
      formula: {
        label: "Cause and effect chain",
        latex: "\\text{Large, diverse country} \\rightarrow \\text{many interests} \\rightarrow \\text{many parties}",
      },
      authoredExample: {
        prompt: "A student writes that Parliament should simply change India to a two-party system. Give three reasons against this view.",
        steps: [
          "A party system is not chosen by a country; it takes shape over a long period.",
          "It grows from social and regional divisions, political history and the system of elections, and none of these changes quickly.",
          "India's diversity cannot be held within two parties, so many groups would be left without a voice.",
        ],
        answer: "A two-party system cannot be imposed: India's multiparty system has grown from its diversity and history.",
      },
      selfCheckExample: {
        prompt: "Name two things, other than social divisions, that shape a country's party system.",
        steps: ["The system grows from several conditions.", "Besides society, its history of politics and its system of elections matter."],
        answer: "Its history of politics and its system of elections.",
      },
      practiceSet: [
        { prompt: "Which kind of system does a country with great regional diversity, like India, tend to develop?", answer: "A multiparty system." },
        { prompt: "Is there one party system that suits every country? Answer in a line.", answer: "No. No system is ideal for all countries and all situations." },
      ],
      pyqExampleId: "a4b92b20-4d37-4919-aaf6-40e40bff05be",
      traps: [
        {
          title: "Writing that the Constitution fixed India's party system",
          body: "The reason to give is India's social and geographical diversity and the way the system grew over time.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxpp-multiparty-merits",
      name: "Features, merits and drawbacks of the multiparty system",
      intuition:
        "Many parties mean many voices at the table. The price is that they must agree with each other before anything moves.",
      definition:
        "- Several parties compete, and more than two can reach office on their own or with allies.\n" +
        "- The government is often formed by various parties coming together in a **coalition**.\n" +
        "- **Merit:** a variety of interests and opinions gets political representation.\n" +
        "- **Drawback:** the system often looks messy and can lead to political instability.\n" +
        "- India's 2004 parliamentary elections had three major alliances: the **National Democratic Alliance**, the **United Progressive Alliance** and the **Left Front**.",
      formula: {
        label: "Balanced answer",
        latex: "\\text{Feature} \\rightarrow \\text{Merit} \\rightarrow \\text{Drawback}",
      },
      authoredExample: {
        prompt: "No party wins a majority, so four parties form a government together. Give one gain and one risk of such a government.",
        steps: [
          "Such a government is a coalition, formed by various parties coming together.",
          "Gain: the interests and opinions that each partner stands for find a place in government.",
          "Risk: the partners may disagree, which can make the government unstable.",
        ],
        answer: "A coalition gives wider representation but may be less stable.",
      },
      selfCheckExample: {
        prompt: "Name the three major alliances of India's 2004 parliamentary elections.",
        steps: ["Parties had grouped themselves into three fronts.", "They were the NDA, the UPA and the Left Front."],
        answer: "National Democratic Alliance, United Progressive Alliance and Left Front.",
      },
      practiceSet: [
        { prompt: "What is a government formed by several parties together called?", answer: "A coalition government." },
        { prompt: "State the main drawback of a multiparty system.", answer: "It can look messy and lead to political instability." },
      ],
      pyqExampleId: "762b5881-24f5-4c2b-b526-66ed68193035",
      traps: [
        {
          title: "Listing drawbacks when merits are asked",
          body: "Instability is a drawback. In a merits answer, write about representation, choice for voters and parties sharing power.",
        },
      ],
    },
  ],
};
