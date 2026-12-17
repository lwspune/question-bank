import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_PS_PP_CHARACTERISTICS_NOTE: SubtopicNote = {
  subtopicName: "Characteristics and Functions of Political Parties",
  title: "Characteristics and Functions of Political Parties: Power, Ideology, Agenda, Government, Link",
  oneLineDefinition:
    "A political party is an organisation of people who aim to contest and win elections, get power and form a government; it pursues power, an ideology and an agenda, and links the government with the people.",
  whyItMatters:
    "Nine questions, five of them from board papers: parties as a link between government and people (2020, 2025), who participates in elections to get power (2026), and the characteristics of parties as a short answer and a concept map (2026). The exercise adds whether parties are social organisations.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssppp-meaning",
      name: "What a political party is",
      intuition:
        "Many groups work for a cause: a residents' association, a movement, a social organisation. A political party is the one kind of group that wants to win elections and run the government.",
      definition:
        "Political parties exist in **all democratic systems**, and they compete with each other **only in a democracy**. They are a **link that connects common people, democracy, representation and elections**.\n\n" +
        "**Political parties are also a kind of social organisation**, but they differ from other institutions and organisations in their **goals** and **style of working**.\n\n" +
        "**Definition:** when people form organisations with the **objective of achieving political power** and **participate in the electoral process**, such organisations are called **political parties**. A party is a group of people who aim to **contest elections, win elections, get power and establish the government** of their party.",
      table: {
        columns: ["Point", "Political party", "Other social organisation"],
        rows: [
          { cells: ["Goal", "Achieve political power and form a government", "Achieve some social objective, such as resolving a social problem"] },
          { cells: ["Elections", "Contests elections", "Does not contest elections"] },
          { cells: ["Is it a social organisation?", "Yes, a kind of social organisation", "Yes"], pyqExampleId: "b526cd93-3a0f-464b-8d82-809aa0eb1169" },
        ],
      },
      pyqExampleId: "1b843015-c704-4e6c-9058-38c9de3634b9",
      selfCheckExample: {
        prompt: "In what two respects does the book say political parties differ from other organisations in society?",
        steps: [
          "The book calls political parties a kind of social organisation.",
          "It then says the difference lies in their goals and their style of working.",
        ],
        answer: "In their goals and in their style of working.",
      },
      practiceSet: [
        { prompt: "In which kind of political system do parties compete with each other?", answer: "Only in a democracy" },
        { prompt: "Name the four things political parties connect, according to the book.", answer: "Common people, democracy, representation and elections" },
        { prompt: "True or false: political parties are a kind of social organisation.", answer: "True, though they differ from others in goals and style of working" },
      ],
      traps: [
        {
          title: "Social organisation, but a special kind",
          body: "For \"political parties are social organisations\", write **True**, then add the book's difference: their **goal is political power** through elections, which other organisations do not seek.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssppp-characteristics",
      name: "Characteristics of political parties",
      intuition:
        "Every party wants power, but it also stands for something: an ideology, turned into an agenda, carried out by a government. Learn the five in order and each one leads to the next.",
      definition:
        "**The important characteristics of political parties:**\n" +
        "- **To be in power:** achieving power through elections is the main objective. Parties compete for power; there is nothing wrong in this, but the competition should be **fair**.\n" +
        "- **To pursue an ideology:** every party has policies, world views and a stand on social issues; together these make its **ideology**. The social support a party receives is called its **'mass base'**. In modern days the ideologies of all parties **appear similar**, so it is hard to tell parties apart by ideology.\n" +
        "- **To have a party agenda:** parties prepare an **agenda** on the basis of their ideology and implement it when in power. Even without power, they seek people's support on that agenda.\n" +
        "- **To establish a government:** the party that gets a **majority** forms the government; the others act as **opposition parties**.\n" +
        "- **To act as a link** between the government and the people.",
      table: {
        columns: ["Characteristic", "Key idea"],
        rows: [
          { cells: ["To be in power", "Main objective; competition should be fair"] },
          { cells: ["To pursue an ideology", "Policies and world views; support is the mass base"] },
          { cells: ["To have a party agenda", "Prepared from the ideology; implemented in power"] },
          { cells: ["To establish a government", "Majority party governs; others are the opposition"], pyqExampleId: "cf3dd82f-19db-44d3-9a1d-50f048ef494b", noteAmber: "Board 2026 asked four characteristics as a concept map." },
          { cells: ["To act as a link", "Between the government and the people"] },
        ],
      },
      pyqExampleId: "357210a0-2cef-4aa7-89dd-ef1f5f7eb2a3",
      selfCheckExample: {
        prompt: "What is the 'mass base' of a political party?",
        steps: [
          "People who find a party's ideology acceptable support that party.",
          "The social support a party receives is called its mass base.",
        ],
        answer: "The social support a party receives from people who accept its ideology.",
      },
      practiceSet: [
        { prompt: "What is the main objective of political parties?", answer: "Achieving power through elections" },
        { prompt: "On what basis do parties prepare their agenda?", answer: "On the basis of party ideology" },
        { prompt: "What do the parties that do not get a majority do?", answer: "They act as opposition parties" },
        { prompt: "Why has it become difficult to tell parties apart by ideology?", answer: "In modern days the ideologies of all parties appear to be similar" },
      ],
      traps: [
        {
          title: "Use the book's five characteristics",
          body: "A concept map on characteristics wants the book's five: **to be in power, to pursue an ideology, to have a party agenda, to establish a government, to act as a link**. General points like \"organised structure\" are not the book's list.",
        },
        {
          title: "Competition is fine if it is fair",
          body: "Do not write that competition for power is wrong. The book says there is **nothing wrong** in it, but it **should be fair**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssppp-link",
      name: "Parties as a link between government and people",
      intuition:
        "Parties carry messages both ways: people's demands up to the government, and the government's plans down to the people.",
      definition:
        "Political parties work as a **link between the government and the people**, and the link runs **both ways**:\n" +
        "- **People to government:** parties communicate the **demands and complaints** of the people to the government.\n" +
        "- **Government to people:** the government tries to get the **support of the people** for its policies and programmes **through political parties**.\n\n" +
        "In this way parties connect common people with **democracy, representation and elections**.",
      table: {
        columns: ["Direction", "What the party carries"],
        rows: [
          { cells: ["From people to government", "Demands and complaints of the people"], pyqExampleId: "d599684f-b600-4b99-bfae-6b84b6ad9624", noteAmber: "Board 2020 and 2025 asked this as a true or false item (True)." },
          { cells: ["From government to people", "Support for the government's policies and programmes"] },
        ],
      },
      pyqExampleId: "976ec286-bd57-4087-b484-4289a3cbedd5",
      selfCheckExample: {
        prompt: "Farmers in a district want better irrigation. Using the book's idea of a link, show how a political party helps them.",
        steps: [
          "Parties communicate the demands and complaints of people to the government.",
          "So a party can carry the farmers' demand for irrigation to the government.",
        ],
        answer: "The party takes the farmers' demand to the government, acting as a link between the people and the government.",
      },
      practiceSet: [
        { prompt: "What do parties communicate from the people to the government?", answer: "Their demands and complaints" },
        { prompt: "Through whom does the government try to get people's support for its policies?", answer: "Through political parties" },
      ],
      traps: [
        {
          title: "Show both directions",
          body: "A reason that gives only \"parties carry people's demands\" is half the link. Add the other direction: the government seeks **people's support for its policies** through parties.",
        },
      ],
    },
  ],
};
