import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_PP_REFORM_NOTE: SubtopicNote = {
  subtopicName: "How Can Parties be Reformed",
  title: "How Can Parties be Reformed",
  oneLineDefinition:
    "Three steps have already been taken in India to reform parties, the anti-defection law, candidates' affidavits and the Election Commission's order, and several more suggestions are still waiting to be accepted.",
  whyItMatters:
    "3 questions. In 2024 the paper asked for two suggestions to strengthen political parties, with an OR on what an affidavit is. In 2025 it asked for the efforts made and the suggestions given to reform parties.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxpp-reform-efforts",
      name: "Reforms already made: defection, affidavit, party elections",
      intuition:
        "Leaders decide the rules, and leaders come from parties, so parties do not reform easily. Three steps were still taken in India, by three different bodies. Each one helped a little and left a gap, and a good answer names both.",
      definition:
        "- **Defection:** changing party allegiance from the party on which a person got elected to a legislature to a different party.\n" +
        "- **Affidavit:** a signed document submitted to an officer, in which a person makes a sworn statement about personal information.\n" +
        "- Many elected representatives were changing parties to become ministers or for cash rewards. So **the Constitution was amended** to stop elected MLAs and MPs from changing parties.\n" +
        "- **The Supreme Court** passed an order to reduce the influence of money and criminals: every candidate must file an affidavit.\n" +
        "- **The Election Commission** passed an order making parties hold organisational elections and file income tax returns.",
      table: {
        columns: ["Reform", "What it requires", "What it changed, and its limit"],
        rows: [
          {
            cells: [
              "Anti-defection law (amendment of the Constitution)",
              "An MLA or MP who changes party loses the seat in the legislature",
              "Defection has come down, but dissent is harder; members must accept what the party leaders decide",
            ],
          },
          {
            cells: [
              "Affidavit (order of the Supreme Court)",
              "Every candidate files an affidavit giving details of property and of criminal cases pending",
              "A lot of information is now public, but there is no system to check whether it is true",
            ],
            noteAmber: "Board 2024 asked what an affidavit is.",
            pyqExampleId: "8f2191af-9d1b-4be1-b093-3e4dcacd8d09",
          },
          {
            cells: [
              "Order of the Election Commission",
              "Parties hold organisational elections and file income tax returns",
              "Parties have started doing it, but sometimes as a mere formality; greater internal democracy is not clear",
            ],
          },
        ],
      },
      practiceSet: [
        {
          prompt: "What is defection?",
          answer: "Changing party allegiance from the party on which a person got elected to a legislative body to a different party.",
        },
        { prompt: "Which body ordered every candidate to file an affidavit?", answer: "The Supreme Court" },
        {
          prompt: "Which body ordered parties to hold organisational elections and file income tax returns?",
          answer: "The Election Commission",
        },
      ],
      pyqExampleId: "2d4e4e69-4275-4733-805e-8f9b4de65b0b",
      traps: [
        {
          title: "Mixing up who did what",
          body: "The anti-defection rule came by amending the Constitution, the affidavit by an order of the Supreme Court, and party elections with income tax returns by an order of the Election Commission. Name the right body with each reform.",
        },
        {
          title: "The reform solved the problem",
          body: "Each step had a limit. The anti-defection law made dissent harder, affidavits are not checked for truth, and party elections are sometimes a formality. One line on the limit lifts the answer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxpp-reform-suggestions",
      name: "Suggestions to reform political parties",
      intuition:
        "Besides the steps already taken, many ideas are often put forward. Some need a law, and two need only people: pressure from outside, and good people joining parties from inside.",
      definition:
        "- These suggestions **have not yet been accepted** by political parties. If they are, they could lead to some improvement.\n" +
        "- **Be careful with legal solutions:** over-regulation of parties can be counter-productive. It would force parties to find ways to cheat the law, and parties will not agree to pass a law they do not like.\n" +
        "- **The quality of democracy depends on public participation.** Bad politics is solved by more and better politics, not by criticising it from outside.",
      table: {
        columns: ["Suggestion", "What it asks for"],
        rows: [
          {
            cells: [
              "A law on the internal affairs of parties",
              "A register of members, following the party's own constitution, an independent authority to judge party disputes and open elections to the highest posts",
            ],
            noteAmber: "Board 2024 asked for two suggestions to make parties work better.",
          },
          {
            cells: [
              "Tickets for women",
              "A minimum share of tickets, about one-third, for women candidates, and a quota for women in the party's decision-making bodies",
            ],
          },
          {
            cells: [
              "State funding of elections",
              "The government gives parties money for election expenses, in kind (petrol, paper, telephone) or in cash on the basis of votes won in the last election",
            ],
          },
          {
            cells: [
              "Pressure from people",
              "Petitions, publicity and agitations by ordinary citizens, pressure groups, movements and the media",
            ],
          },
          {
            cells: ["Joining parties", "People who want reform join political parties and improve them from inside"],
          },
        ],
      },
      practiceSet: [
        {
          prompt: "In what two forms could state funding of elections be given?",
          answer: "In kind, such as petrol, paper and telephone, or in cash on the basis of the votes the party won in the last election.",
        },
        {
          prompt: "What share of tickets does the book suggest parties should give to women candidates?",
          answer: "A minimum of about one-third",
        },
        {
          prompt: "Why can over-regulating political parties by law do harm?",
          answer: "It would force parties to find ways to cheat the law, and parties will not agree to pass a law they do not like.",
        },
      ],
      pyqExampleId: "4c219280-d580-40ae-9a4c-82cb3acd84c2",
      traps: [
        {
          title: "Suggestions written as laws in force",
          body: "One-third tickets for women and state funding are only suggestions; parties have not accepted them. Write \"should be\", not \"is\".",
        },
        {
          title: "Efforts and suggestions in one list",
          body: "When a question asks for both, give two headings. Efforts are what was done (anti-defection law, affidavit, Election Commission order). Suggestions are what is still proposed.",
        },
        {
          title: "Only the law can reform parties",
          body: "The book gives two other ways: people can put pressure on parties, and those who want reform can join them. Add one of these for a full answer.",
        },
      ],
    },
  ],
};
