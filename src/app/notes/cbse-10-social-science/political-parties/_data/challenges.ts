import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_PP_CHALLENGES_NOTE: SubtopicNote = {
  subtopicName: "Challenges to Political Parties",
  title: "Challenges to Political Parties",
  oneLineDefinition:
    "Parties face four main challenges: lack of internal democracy, dynastic succession, money and muscle power, and little meaningful choice.",
  whyItMatters:
    "13 questions, eleven of them from board papers of 2022 to 2026. The board usually asks for three challenges, and has also asked for five or for the main challenges.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxpp-four-challenges",
      name: "The four challenges",
      intuition:
        "Start inside the party and move outwards: who decides, who rises, who pays and what the voter finally gets.",
      definition:
        "People all over the world, India included, are unhappy with how parties do their work. The criticism centres on four problem areas. Name the problem, explain it and say why it hurts.",
      table: {
        columns: ["Challenge", "What happens", "Why it hurts"],
        rows: [
          {
            cells: [
              "Lack of internal democracy",
              "Power collects in one or a few leaders; no membership registers, meetings or regular internal elections",
              "Ordinary members have no say; loyalty to the leader counts for more than principles",
            ],
            noteAmber: "Board 2023 asked for any three challenges in India.",
            pyqExampleId: "07d7c734-b1f9-4609-8bef-3d1ff57caf11",
          },
          { cells: ["Dynastic succession", "Top posts are controlled by members of one family", "Other workers cannot rise; people without experience or popular support get power"] },
          { cells: ["Money and muscle power", "Tickets go to those who can raise money; some parties back criminals who can win", "Rich donors and companies gain influence over policy"] },
          { cells: ["No meaningful choice", "Differences in ideology have declined; the same leaders move between parties", "Voters who want really different policies have no option"] },
        ],
      },
      selfCheckExample: {
        prompt: "A party has not held an election for its president in many years and keeps no list of members. Which challenge is this?",
        steps: ["Regular internal elections and membership registers are missing.", "These are the marks of a lack of internal democracy."],
        answer: "Lack of internal democracy.",
      },
      practiceSet: [
        { prompt: "Which challenge lets rich companies influence a party's decisions?", answer: "The growing role of money and muscle power." },
        { prompt: "Which two British parties does NCERT give as an example of very little difference?", answer: "The Labour Party and the Conservative Party." },
      ],
      pyqExampleId: "07d7c734-b1f9-4609-8bef-3d1ff57caf11",
      traps: [
        {
          title: "Splitting money and muscle power into two challenges",
          body: "They are one of the four. To reach five points, explain a fourth challenge and add a related point such as leaders shifting parties.",
        },
        {
          title: "Calling parties unnecessary",
          body: "In statement questions, low trust and scandals are true of parties, but the claim that governments can be run well without parties is not.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxpp-challenge-answer",
      name: "Writing a five-mark answer on challenges",
      intuition:
        "Five marks need five separate points. Four challenges give four of them, and one more can come from an idea inside them.",
      definition:
        "- Open with one line: parties are essential, yet they face serious problems.\n" +
        "- Give each challenge its own numbered point: name, what happens, one effect.\n" +
        "- For the fifth point use **personal loyalty to the leader** or **leaders shifting from one party to another**.\n" +
        "- Public trust in parties is low in South Asia and in most other democracies, which you may use as a closing line.",
      formula: {
        label: "One point",
        latex: "\\text{Name} + \\text{What happens} + \\text{Effect on democracy}",
      },
      authoredExample: {
        prompt: "In an imaginary party, the president has not faced an election in years, no list of members exists, his daughter is named as next chief, tickets go to the biggest donors and its promises copy those of its rival. Identify five weaknesses.",
        steps: [
          "No election for the president: internal democracy is missing.",
          "No list of members: ordinary members cannot take part in decisions.",
          "Daughter named as next chief: dynastic succession, which shuts out other workers.",
          "Tickets for big donors: money power, which gives the rich influence over policy.",
          "Copied promises: voters are not offered a meaningful choice.",
        ],
        answer: "No internal elections, no membership record, family succession, money power and no real choice for voters.",
      },
      selfCheckExample: {
        prompt: "Why is dynastic succession called bad for democracy, and not only unfair to party workers?",
        steps: ["It gives high posts on the basis of family.", "People without enough experience or popular support then hold power."],
        answer: "Because people who lack experience or popular support come to occupy positions of power.",
      },
      practiceSet: [
        { prompt: "What may happen to a member who disagrees with a very powerful party leader?", answer: "The member finds it difficult to continue in the party." },
        { prompt: "Why can voters sometimes not elect very different leaders?", answer: "Because the same set of leaders keep shifting from one party to another." },
      ],
      pyqExampleId: "c9011a3c-522d-4628-8480-70378b0abe61",
      traps: [
        {
          title: "Writing reforms in a challenges answer",
          body: "Stop at the problem and its effect unless the question also asks how it can be solved.",
        },
      ],
    },
  ],
};
