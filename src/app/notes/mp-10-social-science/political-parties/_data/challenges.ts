import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_PP_CHALLENGES_NOTE: SubtopicNote = {
  subtopicName: "Challenges to Political Parties",
  title: "Challenges to Political Parties",
  oneLineDefinition:
    "People's anger with parties centres on four problems: little internal democracy, dynastic succession, the growing role of money and muscle power, and a lack of meaningful choice for voters.",
  whyItMatters: "1 question. A 2025 OR asked for three challenges that political parties face.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxpp-challenges",
      name: "The four challenges parties face",
      intuition:
        "Parties are the most visible face of democracy, so they take the blame when it works badly. The book groups the complaints into four problems. Learn each one with the reason it hurts democracy, and a three-point answer writes itself.",
      definition:
        "- All over the world, and in India too, people are strongly unhappy with parties for failing to do their functions well.\n" +
        "- The criticism falls on **four problem areas**. Parties must face and overcome them to stay effective instruments of democracy.\n" +
        "- The second challenge, **dynastic succession**, is linked to the first: since parties do not work in an open and transparent way, an ordinary worker has very few ways to rise to the top.\n" +
        "- Rich people and companies who fund a party tend to influence its policies and decisions, and in some cases parties support **criminals who can win elections**.",
      table: {
        columns: ["Challenge", "What it means", "Why it is a problem"],
        rows: [
          {
            cells: [
              "Lack of internal democracy",
              "Power is concentrated in one or a few leaders at the top; parties keep no membership registers, hold no organisational meetings and do not hold internal elections regularly",
              "Ordinary members get little information and cannot influence decisions, and personal loyalty to the leader counts more than party principles",
            ],
          },
          {
            cells: [
              "Dynastic succession",
              "Top positions in many parties are always held by members of one family",
              "It is unfair to other members, and people without enough experience or popular support reach power",
            ],
          },
          {
            cells: [
              "Money and muscle power",
              "Parties nominate candidates who have or can raise lots of money, especially at election time",
              "Rich donors and companies shape party policy, and some parties back criminals who can win",
            ],
            noteAmber: "Board 2025 asked for three of these four challenges.",
          },
          {
            cells: [
              "No meaningful choice",
              "Ideological differences between parties have declined; in Britain the Labour and Conservative parties differ only in details",
              "Voters who want really different policies have no option, and the same leaders keep shifting from one party to another",
            ],
          },
        ],
      },
      practiceSet: [
        {
          prompt: "Which challenge is shown when the top posts of a party always go to members of one family?",
          answer: "Dynastic succession",
        },
        {
          prompt: "Name the two parties of Britain that the book gives as an example of very little ideological difference.",
          answer: "The Labour Party and the Conservative Party",
        },
        {
          prompt: "Write two signs that a party lacks internal democracy.",
          answer: "It keeps no register of members and does not hold organisational meetings or regular internal elections.",
        },
      ],
      pyqExampleId: "a00b53c3-959f-4366-ae93-4fbd358e0177",
      traps: [
        {
          title: "Naming the challenge without explaining it",
          body: "Writing only \"dynastic succession\" earns little. Add a line on what it is and why it harms democracy, for each challenge you name.",
        },
        {
          title: "Money power only means bribes",
          body: "The book's point is wider: parties choose rich candidates, donors and companies influence policy, and some parties support criminals who can win elections.",
        },
        {
          title: "Meaningful choice means many parties",
          body: "India has many parties and still faces this challenge. The problem is that the major parties differ less and less on policy, so having many parties does not give a real choice.",
        },
      ],
    },
  ],
};
