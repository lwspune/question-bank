import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_DV_PROMISES_NOTE: SubtopicNote = {
  subtopicName: "What Development Promises",
  title: "Different People, Different Goals",
  oneLineDefinition:
    "Development means different things to different people: each one wants what matters most in their own life, and one person's gain can be another person's loss.",
  whyItMatters:
    "15 questions, ten of them from board papers between 2023 and 2026. The board asks why goals differ and how they clash, as 2 and 3 mark answers in 2023, 2024 and 2026 and as 5 mark answers in 2025, and it sets 1 mark items on the goals of a farmer or a university student.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxdv-goals-differ",
      name: "Who wants what",
      intuition:
        "Ask a farm labourer and a big landowner what a better life looks like. You will get two different lists, because their daily lives are different.",
      definition:
        "- People seek the things that can fulfil their **own aspirations**.\n" +
        "- Goals differ mainly because **life situations** differ, not just because people differ as individuals.\n" +
        "- In a 1 mark item, match the goal to the person: ask what this person lacks or depends on.\n" +
        "- In a written answer, name at least two groups and give each one a goal of its own.",
      table: {
        columns: ["Person", "What development means for this person"],
        rows: [
          {
            cells: ["Landless rural labourer", "More days of work, better wages, a good local school for the children, no social discrimination"],
          },
          {
            cells: ["Prosperous farmer from Punjab", "Higher support prices for crops, hardworking and cheap labour, a high family income, children able to settle abroad"],
            noteAmber: "Board 2024 and 2026 asked which goals belong to a prosperous farmer (1 mark).",
          },
          {
            cells: ["Girl from a rich urban family", "As much freedom as her brother, to decide what to do in life and to study abroad"],
            noteAmber: "Board 2026 asked for developmental goals with examples (3 marks).",
          },
          {
            cells: ["Student at a university", "Good chances for research, higher studies and a good job"],
            noteAmber: "Board 2025 set this as a 1 mark item.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Whose goal is each: a higher support price for wheat, a local school for the children, the chance to study abroad like a brother?",
        steps: [
          "A support price matters to someone who sells a crop: the prosperous farmer.",
          "A local school is the wish of a landless labourer.",
          "Freedom equal to a brother is the wish of a girl.",
        ],
        answer: "Prosperous farmer, landless labourer, girl from a rich urban family",
      },
      practiceSet: [
        { prompt: "Who is more likely to want cheap farm labour: the labourer or the landowner?", answer: "The landowner" },
        { prompt: "Name one goal of a farmer who depends only on rain for his crops.", answer: "A sure supply of water for irrigation (or a regular income from the crop)" },
        { prompt: "Do people with the same life situation tend to share goals?", answer: "Yes, many of their goals are alike" },
      ],
      pyqExampleId: "6bdbda25-c476-4169-8467-5a07aa1aee67",
      traps: [
        {
          title: "Listing labourer goals for the landowner",
          body: "Better wages and more days of work are the labourer's goals. A prosperous farmer pays wages, and wants a higher support price for the crop.",
        },
        {
          title: "Answering only that people are different",
          body: "The stronger reason is that their life situations are different. Write that, and show it with two people.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxdv-conflicting",
      name: "When one group's development harms another",
      intuition:
        "A new dam gives a factory owner more electricity. It can also drown a tribal family's village. The same project is good news for one and bad news for the other.",
      definition:
        "- **Different goals:** people want different things, and both can be met.\n" +
        "- **Conflicting goals:** meeting one person's goal blocks or harms another's.\n" +
        "- For a 5 mark answer: state the idea in one line, give two or three examples with BOTH sides, then close with the rule that development for one may be destructive for another.\n" +
        "- Ready examples: a large dam and the people it displaces; a sister's wish for equal freedom and a brother who does not want to share housework.",
      authoredExample: {
        prompt: "For each pair, say whether the goals are only different or in conflict: (a) a youth wants a job, a farmer wants rain; (b) a builder wants to fill a village pond, villagers want its water; (c) a child wants a school, a shopkeeper wants more buyers. (3 marks)",
        steps: [
          "Test: can one goal be met without harming the other?",
          "(a) Yes, a job and rain do not block each other: different.",
          "(b) Filling the pond ends the water supply: conflicting.",
          "(c) A school can open while shops do well: different.",
        ],
        answer: "(a) different, (b) conflicting, (c) different",
      },
      selfCheckExample: {
        prompt: "A town wants a new airport on farm land. State one goal it serves and one group whose goal it harms.",
        steps: [
          "It serves travellers and businesses who want quicker travel and more trade.",
          "It harms the farmers whose land is taken and whose income stops.",
        ],
        answer: "Faster travel and trade for some, loss of land and income for the farmers",
      },
      practiceSet: [
        { prompt: "Are the goals of two job seekers who both want a job in the same growing city different or conflicting?", answer: "Neither need be: they share the same goal. They clash only if there is one job for two people" },
        { prompt: "Why may the people displaced by a dam prefer small check dams or tanks?", answer: "They can irrigate the land without submerging homes and fields" },
        { prompt: "Which question helps to judge whether an idea is good for national development?", answer: "Would it benefit a large number of people or only a small group?" },
      ],
      pyqExampleId: "1512e465-033c-419c-8601-660435c2515c",
      traps: [
        {
          title: "Giving only the gainer",
          body: "A conflict answer needs two sides in every example. An example with only the person who gains earns part of the marks.",
        },
        {
          title: "Treating different and conflicting as the same",
          body: "Two goals can be different and still live side by side. They conflict only when one can be met at the other's cost.",
        },
      ],
    },
  ],
};
