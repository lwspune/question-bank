import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_PP_CHALLENGES_NOTE: SubtopicNote = {
  subtopicName: "Challenges to Political Parties",
  title: "Challenges to Political Parties",
  oneLineDefinition:
    "People's criticism of parties centres on four problems: no internal democracy, dynastic succession, the growing role of money and muscle power, and too little meaningful choice for voters.",
  whyItMatters:
    "2 questions, both written opinion answers. The 2024 paper asked whether dynasty is a big challenge before parties, and a 2025 OR asked for your view on the lack of internal democracy and on dynastic succession.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxpp-four-problems",
      name: "The four challenges parties face",
      intuition:
        "Parties are the most visible face of democracy, so people blame them for whatever goes wrong. The book sorts that blame into four problems. Learn them as four headings, each with its cause and its harm.",
      definition:
        "- **Internal democracy:** power gathers in one or a few leaders at the top. Parties keep no membership registers, hold no regular organisational meetings or internal elections, and ordinary members get little information and have no means to influence decisions. Those who disagree with the leader find it hard to stay, and **personal loyalty to the leader** counts for more than loyalty to the party's principles.\n" +
        "- **Dynastic succession** grows out of the first problem. With no open and transparent procedures, an ordinary worker has very few ways to rise to the top.\n" +
        "- **Money and muscle power:** parties want only to win, so they take short-cuts, pick candidates who can raise money, and sometimes back criminals who can win. Rich people and companies who fund parties gain a say in their policies.\n" +
        "- **No meaningful choice:** ideological differences among parties have declined. In Britain the Labour and Conservative parties differ only in details, and in India the big parties now differ little on economic policy. The same leaders also keep shifting from one party to another.",
      table: {
        columns: ["Challenge", "What goes wrong", "Why it harms democracy"],
        rows: [
          {
            cells: ["Lack of internal democracy", "Power sits with one or a few leaders; no registers, meetings or internal elections", "Members cannot shape decisions, and dissenters are pushed out"],
            noteAmber: "Board 2025 asked for your view on this and on dynasty.",
            pyqExampleId: "e86a11a5-02c4-48ad-9b25-541342ea6a94",
          },
          { cells: ["Dynastic succession", "Top posts stay with members of one family", "People without experience or popular support reach power"] },
          { cells: ["Money and muscle power", "Rich candidates and sometimes criminals are given tickets", "Funders and criminals gain influence over the party"] },
          { cells: ["No meaningful choice", "Big parties differ only in details", "Voters who want really different policies have no option"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why do voters in many democracies feel they do not get a meaningful choice between parties?",
        steps: [
          "Ideological differences among parties have declined in most parts of the world.",
          "Parties agree on the basics and differ only on how policies are framed and carried out, and the same leaders keep moving between parties.",
        ],
        answer: "Because the parties have become very alike in their ideas, so people who want really different policies have no option.",
      },
      practiceSet: [
        {
          prompt: "Why do parties tend to nominate candidates who have a lot of money?",
          answer: "Because parties focus only on winning elections and take short-cuts, so they choose those who have or can raise lots of money.",
        },
        {
          prompt: "In the book's example from Britain, which two parties differ only in details?",
          answer: "The Labour Party and the Conservative Party.",
        },
        {
          prompt: "What becomes more important than loyalty to party principles when one leader holds all the power?",
          answer: "Personal loyalty to the leader.",
        },
      ],
      pyqExampleId: "e86a11a5-02c4-48ad-9b25-541342ea6a94",
      traps: [
        {
          title: "Three challenges when the book has four",
          body: "Money and muscle power and the lack of meaningful choice are often left out. Learn all four headings, since an OR may ask any pair of them.",
        },
        {
          title: "Internal democracy means elections to Parliament",
          body: "It means democracy inside the party: membership registers, organisational meetings and internal elections. A party can win general elections and still have none of this.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxpp-opinion-dynasty",
      name: "Writing an opinion answer on a challenge",
      intuition:
        "An 'explain your opinion' question still marks facts from the book. Take a side in the first line, then back it with the cause, the effect on the party and the effect on democracy, one point a line.",
      definition:
        "Lay the answer out in four lines:\n" +
        "- **Stand:** agree or disagree with the statement in one sentence.\n" +
        "- **Cause:** why the problem arises, in the book's words (no open and transparent procedures, power with a few leaders).\n" +
        "- **Effect on the party:** what it does to ordinary members and workers.\n" +
        "- **Effect on democracy:** why it is bad for democracy as a whole, and a line on how it can be checked.",
      formula: {
        label: "Opinion answer layout",
        latex: "\\text{Stand} \\rightarrow \\text{Cause} \\rightarrow \\text{Effect on party} \\rightarrow \\text{Effect on democracy}",
      },
      authoredExample: {
        prompt: "'Money and muscle power are a serious challenge for political parties.' Give your opinion.",
        steps: [
          "Stand: I agree; it is one of the four challenges the book names.",
          "Cause: parties focus only on winning, so they take short-cuts and nominate those who have or can raise lots of money, and sometimes support criminals who can win.",
          "Effect on the party: rich people and companies who fund the party gain influence over its policies and decisions.",
          "Effect on democracy: the voice of ordinary people is weakened, which is why democrats all over the world are worried about the growing role of the rich and big companies.",
        ],
        answer:
          "I agree. The wish to win at any cost brings in moneyed candidates and criminals, funders steer party policy, and ordinary voters lose their say.",
      },
      selfCheckExample: {
        prompt: "Why is dynastic succession bad for democracy, in one line?",
        steps: [
          "Top posts go to family members of the leaders.",
          "So people without adequate experience or popular support come to occupy positions of power.",
        ],
        answer: "Because people without enough experience or popular support come to hold power.",
      },
      practiceSet: [
        {
          prompt: "Which challenge does the book say dynastic succession is related to?",
          answer: "The lack of internal democracy, since parties do not follow open and transparent procedures.",
        },
        {
          prompt: "Is dynastic succession found only in new democracies?",
          answer: "No. The book says the tendency is present in some measure all over the world, including some of the older democracies.",
        },
      ],
      pyqExampleId: "f96e67a6-c2ef-4f7f-a6dd-466f2eaa1a3e",
      traps: [
        {
          title: "An opinion with no facts",
          body: "Writing only 'Yes, dynasty is bad' earns very little. The marks come for the cause and the two effects from the book, each on its own line.",
        },
        {
          title: "Blaming one party by name",
          body: "The book speaks of 'many parties' and says the tendency exists all over the world. Keep the answer general; naming a party or a family adds no marks.",
        },
      ],
    },
  ],
};
