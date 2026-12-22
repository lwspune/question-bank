import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_PP_REFORM_NOTE: SubtopicNote = {
  subtopicName: "How Can Parties be Reformed",
  title: "How Can Parties be Reformed",
  oneLineDefinition:
    "Parties are reformed by steps already taken (the anti-defection law, candidates' affidavits, the Election Commission's orders and its Code of Conduct) and by suggestions still debated, such as tickets for women and state funding of elections.",
  whyItMatters:
    "1 question. A 2026 MCQ asked who makes the Code of Conduct that parties follow during elections. A written answer on this topic asks for the efforts made and the suggestions offered, with the body behind each step.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxpp-reform",
      name: "Efforts already made and suggestions to reform parties",
      intuition:
        "Every reform answer has two halves: what has already been done, and what people suggest next. For each step, name who took it: the Constitution, the Supreme Court or the Election Commission. That one word is often the mark.",
      definition:
        "**Efforts already made:**\n" +
        "- **Anti-defection law:** the Constitution was amended so that an MLA or MP who changes party loses the seat. **Defection** means leaving the party on whose ticket one was elected for another party.\n" +
        "- **Affidavit:** by a Supreme Court order, every candidate must file a signed statement giving details of property and pending criminal cases.\n" +
        "- The **Election Commission** ordered parties to hold their organisational elections and file income tax returns.\n" +
        "- The **Model Code of Conduct**, issued by the Election Commission, lays down what parties and candidates may and may not do from the announcement of an election until the results.\n" +
        "**Suggestions:**\n" +
        "- A law to regulate the internal affairs of parties, with a register of members and open elections to party posts.\n" +
        "- About **one-third** of party tickets for women candidates.\n" +
        "- **State funding** of elections, in cash or in kind (petrol, paper, telephone).\n" +
        "- People can press parties through petitions, publicity and agitations, and good citizens can join parties.",
      table: {
        columns: ["Reform", "Who made it", "What it does"],
        rows: [
          { cells: ["Anti-defection law", "Parliament, by amending the Constitution", "An MLA or MP who changes party loses the seat"] },
          { cells: ["Affidavit of property and criminal cases", "The Supreme Court", "Voters learn about each candidate before voting"] },
          { cells: ["Organisational elections and income tax returns", "The Election Commission", "Parties must hold internal elections and file tax returns"] },
          {
            cells: ["Model Code of Conduct", "The Election Commission", "Rules parties and candidates follow while an election is on"],
            noteAmber: "Board 2026 asked who creates the Code of Conduct for parties during elections.",
          },
        ],
      },
      pyqExampleId: "a1128675-6d8a-41f3-a535-c0b335a65ecd",
      practiceSet: [
        { prompt: "What is defection?", answer: "Leaving the party on whose ticket a person was elected and joining a different party." },
        {
          prompt: "Whose order made it compulsory for candidates to file an affidavit about their property and criminal cases?",
          answer: "The Supreme Court's",
        },
        { prompt: "What share of party tickets is it suggested should go to women candidates?", answer: "About one-third" },
      ],
      traps: [
        {
          title: "Parliament or the President writes the Code of Conduct",
          body: "The Model Code of Conduct comes from the Election Commission, the body that conducts elections. Parliament made the anti-defection law, which is a different reform.",
        },
        {
          title: "Suggestions written as reforms already made",
          body: "State funding of elections and one-third tickets for women are only suggestions. Keep the efforts made and the suggestions under separate headings.",
        },
        {
          title: "The anti-defection law has no cost",
          body: "It brought defection down, but it also made dissent harder: members must accept whatever the party leaders decide. A good answer can say both.",
        },
      ],
    },
  ],
};
