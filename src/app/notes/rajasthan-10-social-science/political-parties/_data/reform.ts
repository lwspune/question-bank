import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_PP_REFORM_NOTE: SubtopicNote = {
  subtopicName: "How Can Parties be Reformed",
  title: "How Can Parties be Reformed",
  oneLineDefinition:
    "Three steps have been taken to reform parties in India, the anti-defection amendment, the Supreme Court's affidavit order and the Election Commission's order, and several more suggestions are still waiting to be accepted.",
  whyItMatters:
    "1 question. The 2024 paper asked what efforts have been made to reform political parties in India, with any three reforms explained.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxpp-steps-taken",
      name: "Efforts already made to reform parties",
      intuition:
        "Each effort was made by a different body: the Constitution through an amendment, the Supreme Court through an order, the Election Commission through an order. Name the body first and the reform follows.",
      definition:
        "- **Defection** means changing party allegiance from the party on which a person was elected to a different party.\n" +
        "- **Affidavit** means a signed document given to an officer, in which a person makes a sworn statement about personal information.\n" +
        "- Each step has a weak side too, and a full answer can name it in one line.",
      table: {
        columns: ["Who acted", "The reform", "Its limit"],
        rows: [
          {
            cells: ["The Constitution (amended)", "An MLA or MP who changes party loses the seat in the legislature", "Dissent became harder; members must accept what leaders decide"],
            noteAmber: "Board 2024 asked for any three reforms; these three rows are the answer.",
            pyqExampleId: "cd144c98-ef9a-4674-82f0-bec56820c969",
          },
          { cells: ["The Supreme Court", "Every candidate must file an affidavit on property and pending criminal cases", "No system checks whether the information is true"] },
          { cells: ["The Election Commission", "Parties must hold organisational elections and file income tax returns", "Sometimes it is a mere formality"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why was the Constitution amended to stop MLAs and MPs from changing parties?",
        steps: [
          "Many elected members were defecting to become ministers or for cash rewards.",
          "The amendment made such a member lose the seat in the legislature, which brought defection down.",
        ],
        answer: "Because members were changing parties to become ministers or for cash rewards.",
      },
      practiceSet: [
        { prompt: "What is defection?", answer: "Changing party allegiance from the party on which a person got elected to a legislative body to a different party." },
        {
          prompt: "Which body ordered candidates to file an affidavit about their property and criminal cases?",
          answer: "The Supreme Court",
        },
        {
          prompt: "What did the Election Commission's order make necessary for parties?",
          answer: "Holding their organisational elections and filing their income tax returns.",
        },
      ],
      pyqExampleId: "cd144c98-ef9a-4674-82f0-bec56820c969",
      traps: [
        {
          title: "The affidavit order given to the Election Commission",
          body: "The affidavit rule came from an order of the Supreme Court. The Election Commission's order was about organisational elections and income tax returns. Keep the bodies apart.",
        },
        {
          title: "Saying the reforms solved the problem",
          body: "The book is careful: the anti-defection law made dissent harder, affidavits are not checked, and internal elections can be a formality. One line on the limit shows you read the chapter well.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxpp-proposals",
      name: "Suggestions for reform and the other two ways",
      intuition:
        "Some reforms are still only ideas. Parties have not accepted them, and the book warns that too many laws can backfire. So it also names two ways that do not need a new law at all.",
      definition:
        "**Suggestions not yet accepted by parties:**\n" +
        "- A **law to regulate the internal affairs** of parties: a register of members, following its own constitution, an independent authority to judge party disputes, and open elections to the highest posts.\n" +
        "- About **one-third of tickets** to women candidates, and a quota for women in the party's decision making bodies.\n" +
        "- **State funding of elections:** the government pays part of the parties' election expenses, in kind (petrol, paper, telephone) or in cash on the basis of votes won in the last election.\n" +
        "**A warning:** over-regulation can be counter-productive. It pushes parties to cheat the law, and parties will not pass a law they do not like.\n" +
        "**Two other ways:**\n" +
        "- **People's pressure** through petitions, publicity and agitations, with citizens, pressure groups, movements and the media taking part.\n" +
        "- **Joining parties:** those who want reform should take part in politics, since bad politics is cured by more and better politics.",
      formula: {
        label: "Reform routes",
        latex: "\\text{Laws and orders} + \\text{Public pressure} + \\text{Better people inside parties}",
      },
      authoredExample: {
        prompt: "Suggest three reforms that could make political parties work better.",
        steps: [
          "Make a law that requires every party to keep a register of members, follow its own constitution and hold open elections to its top posts.",
          "Make it compulsory to give about one-third of party tickets to women, with a quota for women in party bodies.",
          "Introduce state funding of elections, paying parties in kind or in cash on the basis of votes won in the last election.",
        ],
        answer:
          "A law on the internal working of parties, about one-third of tickets to women, and state funding of elections.",
      },
      selfCheckExample: {
        prompt: "Why does the book warn against too many legal controls on parties?",
        steps: [
          "Over-regulation can be counter-productive and push all parties to find ways to cheat the law.",
          "Also, parties themselves will not agree to pass a law that they do not like.",
        ],
        answer: "Because heavy regulation makes parties cheat the law, and parties will not pass laws they dislike.",
      },
      practiceSet: [
        {
          prompt: "Name three ways in which ordinary people can put pressure on parties to reform.",
          answer: "Petitions, publicity and agitations.",
        },
        {
          prompt: "Under state funding of elections, name two things a party could be given in kind.",
          answer: "Any two of petrol, paper and telephone.",
        },
      ],
      traps: [
        {
          title: "Suggestions written as reforms already made",
          body: "If the question asks for efforts already made, the women's quota and state funding are wrong answers: they are only suggestions. Use the anti-defection law, the affidavit order and the Election Commission's order.",
        },
      ],
    },
  ],
};
