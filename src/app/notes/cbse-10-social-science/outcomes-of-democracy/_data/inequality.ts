import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_OD_INEQUALITY_NOTE: SubtopicNote = {
  subtopicName: "Reduction of Inequality and Poverty",
  title: "Reduction of Inequality and Poverty",
  oneLineDefinition:
    "Democracy gives political equality, but in practice it has not been very successful in reducing economic inequality and poverty.",
  whyItMatters:
    "12 questions: seven from board papers of 2024 to 2026 and five from the NCERT exercises. The board asked about political equality, the role of democracy in reducing poverty, and a 2026 cartoon on uneven wealth.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxod-equality-gap",
      name: "Political equality and economic inequality",
      intuition:
        "Each person has one vote of the same weight. Their incomes are nothing like equal. The chapter is about that gap.",
      definition:
        "- Democracies rest on **political equality**: all have equal weight in electing representatives, so the idea of political inequality has been removed.\n" +
        "- Alongside it, **economic inequalities are growing**. A few ultra-rich take a very large and rising share of income and wealth.\n" +
        "- Those at the bottom find it hard to meet basic needs such as food, clothing, housing, education and health.",
      table: {
        columns: ["Country", "Share of top 20 per cent", "Share of bottom 20 per cent"],
        rows: [
          {
            cells: ["South Africa", "64.8", "2.9"],
            noteAmber: "Board 2024 asked why democratic systems are said to rest on political equality.",
            pyqExampleId: "e88f6e42-9de0-4da4-821f-7e0da63c978d",
          },
          { cells: ["Brazil", "63.0", "2.6"] },
          { cells: ["Russia", "53.7", "4.4"] },
          { cells: ["USA", "50.0", "4.0"] },
          { cells: ["United Kingdom", "45.0", "6.0"] },
          { cells: ["Denmark", "34.5", "9.6"] },
          { cells: ["Hungary", "34.4", "10.0"] },
        ],
      },
      selfCheckExample: {
        prompt: "From the figures for national income, which country is more equal, Hungary or the USA? Why?",
        steps: ["Hungary's bottom fifth gets 10.0 per cent against 4.0 in the USA.", "Its top fifth gets 34.4 per cent against 50.0."],
        answer: "Hungary, because the poor get a bigger share and the rich a smaller one.",
      },
      practiceSet: [
        { prompt: "Which two democracies in the table give the top 20 per cent more than 60 per cent of national income?", answer: "South Africa and Brazil." },
        { prompt: "Which kind of inequality have democracies removed in idea?", answer: "Political inequality." },
      ],
      pyqExampleId: "e88f6e42-9de0-4da4-821f-7e0da63c978d",
      traps: [
        {
          title: "Saying democracy removed economic inequality or conflict",
          body: "Only the idea of political inequality has gone. Economic gaps, conflicts and differences of opinion remain.",
        },
        {
          title: "Cartoon questions",
          body: "A figure with a huge upper body marked rich and thin legs marked poor shows uneven distribution of wealth, not balanced or inclusive growth.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxod-poverty-answer",
      name: "Democracy and poverty: a balanced answer",
      intuition:
        "The poor are many and each has a vote. You would expect governments to work hard for them. Then ask what actually happens.",
      definition:
        "- **Expectation:** even more than development, it is fair to expect a democracy to reduce economic disparities.\n" +
        "- The poor form a large share of voters, and no party likes to lose their votes.\n" +
        "- **Record:** elected governments do not seem as keen on poverty as one would expect.\n" +
        "- In Bangladesh more than half the population lives in poverty, and people in several poor countries depend on rich countries even for food.\n" +
        "For suggestions, name welfare and employment programmes, spending on basic needs and channels for the poor to be heard.",
      formula: {
        label: "Three parts",
        latex: "\\text{Why we expect it} \\rightarrow \\text{What helps} \\rightarrow \\text{Where it falls short}",
      },
      authoredExample: {
        prompt: "\"The poor are a majority of voters, so a democracy must be the rule of the poor.\" Examine this in three points.",
        steps: [
          "Numbers give the poor a voice, and parties do not wish to lose their votes.",
          "Yet elected governments have often not taken up poverty as eagerly as one would expect.",
          "A few rich people hold a large share of income, so voting strength alone has not turned into economic strength.",
        ],
        answer: "Voting numbers give the poor influence, but democracy has not thereby become the rule of the poor.",
      },
      selfCheckExample: {
        prompt: "Why should a government of a poor country not cut health and education to spend more on industry?",
        steps: ["The poorest depend heavily on these basic services.", "Growth that leaves them out is not what democracy is meant to give."],
        answer: "The poorest would lose basic needs, and growth alone would not share its gains with them.",
      },
      practiceSet: [
        { prompt: "Give one example of how bad poverty is in a South Asian democracy, from the chapter.", answer: "In Bangladesh more than half the population lives in poverty." },
        { prompt: "Name two basic needs that the poorest find hard to meet.", answer: "Food and health care (also clothing, housing and education)." },
      ],
      pyqExampleId: "e54d0a54-624e-4f2e-8d69-6e503ee56aee",
      traps: [
        {
          title: "Praising democracy's record on poverty",
          body: "The record is weak. Describe the hopes and schemes, then state plainly that large inequalities remain.",
        },
      ],
    },
  ],
};
