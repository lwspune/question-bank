import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_OD_INEQUALITY_NOTE: SubtopicNote = {
  subtopicName: "Reduction of Inequality and Poverty",
  title: "Political Equality, Economic Inequality and Poverty",
  oneLineDefinition:
    "Democracies are based on political equality, so every citizen's vote has equal weight, yet economic inequality keeps growing and elected governments have not been very successful in reducing poverty.",
  whyItMatters:
    "2 questions, both one-mark parts on political equality: a true or false on every citizen having one vote (2023) and a blank on what democracies are based on (2024).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxod-political-equality",
      name: "Political equality: one person, one vote",
      intuition:
        "On polling day the richest businessman and the poorest farmer stand in the same queue, and each gets one vote of the same value. That is political equality. Outside the polling booth, though, their lives are very unequal.",
      definition:
        "- **Democracies are based on political equality.** All individuals have **equal weight** in electing representatives.\n" +
        "- In a democracy all citizens have **one vote** each, and each vote has the same value.\n" +
        "- Political equality is about the right to vote and to choose rulers. It does **not** mean that people are equal in income or wealth.\n" +
        "- One vote for everyone also does not mean there is no domination or conflict in society.",
      authoredExample: {
        prompt: "The poor are a large share of voters in India. Why, then, have elected governments not removed poverty quickly?",
        steps: [
          "Every citizen, rich or poor, has an equal vote, and no party wants to lose the votes of the poor.",
          "Yet elected governments do not appear to be as keen to tackle poverty as we would expect.",
          "So political equality at the ballot box has not produced economic equality.",
        ],
        answer: "Equal votes have not made governments as keen on poverty as expected, so economic inequality remains",
      },
      selfCheckExample: {
        prompt: "Does political equality mean that all citizens have equal incomes? Give a reason.",
        steps: [
          "Political equality means each citizen's vote has equal weight in electing representatives.",
          "Incomes stay very unequal: a few ultra-rich people hold a large share of wealth.",
        ],
        answer: "No. It means equal votes, not equal incomes",
      },
      practiceSet: [
        { prompt: "In electing representatives, how much weight does each individual have in a democracy?", answer: "Equal weight" },
        { prompt: "Write True or False: one vote for every citizen means there is no domination or conflict in a democracy.", answer: "False. Domination and conflict can still exist" },
        { prompt: "Name the kind of equality on which democracies are founded.", answer: "Political equality" },
      ],
      pyqExampleId: "82565107-79c5-4cc9-9385-d6a16b052ad6",
      traps: [
        {
          title: "Economic in place of political",
          body: "The blank wants political equality. Democracies have not produced economic equality: income gaps are wide even in democracies.",
        },
        {
          title: "Rich people get more votes",
          body: "Wealth does not buy extra votes. Every citizen has exactly one vote of equal value.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxod-economic",
      name: "Economic growth, inequality and poverty in democracies",
      intuition:
        "A school can be fair at the class election, where every student has one vote, and still be unfair in who gets the best seats and books. Democracies are like that: fair at the ballot box, much less fair in how wealth is shared.",
      definition:
        "- **Economic growth:** from 1950 to 2000, dictatorships had a slightly higher growth rate (4.42 against 3.95 for democracies). Among **poor countries** the difference is very small (4.34 under dictatorship, 4.28 under democracy).\n" +
        "- Growth depends on many factors: population size, the global situation, help from other countries and the country's economic priorities. Democracy does not guarantee growth, but it need not lag behind dictatorships.\n" +
        "- **Inequality:** a small number of ultra-rich people hold a highly disproportionate share of wealth and income, and their share is rising. The incomes of those at the bottom have been declining.\n" +
        "- In **South Africa** the top 20 per cent take 64.8 per cent of national income and the bottom 20 per cent only 2.9 per cent; in **Brazil** 63.0 against 2.6. **Denmark** (34.5 against 9.6) and **Hungary** (34.4 against 10.0) do much better.\n" +
        "- **Poverty:** in **Bangladesh** more than half the population lives in poverty. People in several poor countries depend on rich countries even for food.",
      authoredExample: {
        prompt: "Should democracy be rejected because dictatorships grew slightly faster from 1950 to 2000? Give two points.",
        steps: [
          "The gap is small, and among poor countries it almost disappears (4.34 under dictatorship against 4.28 under democracy).",
          "Growth depends on many factors such as population and the global situation, and democracy has several other good outcomes, so it is still better to prefer democracy.",
        ],
        answer: "No. The growth gap is negligible and democracy has other positive outcomes",
      },
      selfCheckExample: {
        prompt: "In Hungary the top 20 per cent of people get 34.4 per cent of national income. How many times the bottom 20 per cent's share of 10.0 per cent is this?",
        steps: [
          "Divide the top share by the bottom share: 34.4 ÷ 10.0.",
          "34.4 ÷ 10.0 = 3.44.",
        ],
        answer: "About 3.4 times",
      },
      practiceSet: [
        { prompt: "Name two democracies where the top 20 per cent take more than 60 per cent of national income.", answer: "South Africa and Brazil" },
        { prompt: "In which South Asian country does more than half the population live in poverty?", answer: "Bangladesh" },
        { prompt: "Which kind of regime had a slightly higher rate of economic growth between 1950 and 2000?", answer: "Dictatorships" },
      ],
      traps: [
        {
          title: "Democracy guarantees growth",
          body: "It does not. Dictatorships grew slightly faster on average. Write instead that democracy need not lag behind dictatorships in growth.",
        },
        {
          title: "The poor are the majority, so they rule",
          body: "The poor are a large share of voters, but democracies have not been very successful in reducing economic inequality or poverty.",
        },
      ],
    },
  ],
};
