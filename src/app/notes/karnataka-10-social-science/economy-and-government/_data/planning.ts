import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_EG_PLANNING_NOTE: SubtopicNote = {
  subtopicName: "Planning and Five Year Plans",
  title: "Economic Planning and the Five Year Plans",
  oneLineDefinition:
    "Economic planning means deciding in advance the goals of development, and the means to reach them, for a fixed period. India did this through Five Year Plans made by the Planning Commission, from 1951 to 2017.",
  whyItMatters:
    "1 question: a 3-mark question in 2025 on the objectives of the Five Year Plans. Learn six objectives and write three or more, one a line.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktxeg-planning",
      name: "Planning and the Planning Commission",
      intuition:
        "A family with little money plans what to buy first, what can wait and how much to save. A new, poor country did the same: it chose what to build first and set targets for five years at a time.",
      definition:
        "- **Economic planning:** using a country's limited resources to reach chosen goals within a fixed time.\n" +
        "- **The Planning Commission** was set up in **1950**, with the **Prime Minister as its Chairman**. Jawaharlal Nehru was the first.\n" +
        "- **First Five Year Plan (1951 to 1956):** stressed **agriculture**.\n" +
        "- **Second Five Year Plan (1956 to 1961):** stressed **heavy industry**.\n" +
        "- India had twelve Five Year Plans. The **Twelfth (2012 to 2017)** was the last.\n" +
        "- In **2015** the Planning Commission was replaced by the **NITI Aayog**.",
      authoredExample: {
        prompt: "Why did India choose economic planning after independence? Answer in two points.",
        steps: [
          "India was poor and its resources (money, machines, skilled people) were limited, so they had to be used for the most needed things first.",
          "Planning set clear targets for a fixed period, so that agriculture and industry could grow and poverty could fall step by step.",
        ],
        answer: "To use limited resources wisely, with clear targets for growth and for reducing poverty",
      },
      selfCheckExample: {
        prompt: "Which sector did the First Five Year Plan stress, and which did the Second stress?",
        steps: [
          "The First Plan (1951 to 1956) put agriculture first.",
          "The Second Plan (1956 to 1961) put heavy industry first.",
        ],
        answer: "First Plan: agriculture; Second Plan: heavy industry",
      },
      practiceSet: [
        { prompt: "Who is the Chairman of the Planning Commission?", answer: "The Prime Minister" },
        { prompt: "Which was the last Five Year Plan of India?", answer: "The Twelfth Plan, 2012 to 2017" },
        { prompt: "Which body replaced the Planning Commission in 2015?", answer: "The NITI Aayog" },
      ],
      traps: [
        {
          title: "The President as Chairman",
          body: "The Prime Minister was the Chairman of the Planning Commission, as he now is of the NITI Aayog.",
        },
        {
          title: "Plans still running",
          body: "There is no Five Year Plan now. The Twelfth (2012 to 2017) was the last.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxeg-objectives",
      name: "Objectives of the Five Year Plans",
      intuition:
        "Every plan had its own targets, but the big aims stayed the same: make the country richer, share the gains more fairly and stand on our own feet.",
      definition:
        "- The plans aimed at **growth** (more income and production), **equity** (less poverty and inequality) and **self-reliance** (less dependence on other countries).\n" +
        "- They also aimed at **modernisation** (new technology) and **balanced regional development**, so that no region was left behind.",
      table: {
        columns: ["Objective", "What it means"],
        rows: [
          { cells: ["Raise national and per capita income", "The country, and each person on average, earns more"], pyqExampleId: "5f6a3011-13c5-4121-9d61-367aaccb81c7", noteAmber: "Board 2025 asked for the objectives (3 marks): write three or more, one a line." },
          { cells: ["More production", "Grow more in agriculture and make more in industry"] },
          { cells: ["Less poverty and unemployment", "More people get work and rise above the poverty line"] },
          { cells: ["Less inequality", "Reduce the gap in income and wealth between rich and poor"] },
          { cells: ["Self-reliance and modernisation", "Depend less on other countries and use new technology"] },
          { cells: ["Balanced regional development", "Help backward regions grow, with social justice"] },
        ],
      },
      practiceSet: [
        { prompt: "Write two objectives of the Five Year Plans.", answer: "To raise national income, and to reduce poverty and unemployment (also less inequality, self-reliance, balanced regional growth)" },
        { prompt: "What does self-reliance mean as a plan objective?", answer: "Depending less on other countries for goods, money and technology" },
      ],
      pyqExampleId: "5f6a3011-13c5-4121-9d61-367aaccb81c7",
      traps: [
        {
          title: "Writing the plans instead of the objectives",
          body: "\"Objectives\" wants the aims (growth, less poverty, self-reliance). The years of the First and Second Plans earn no mark here.",
        },
        {
          title: "Only growth",
          body: "Growth alone is one point. The plans also aimed at fairness (less poverty and inequality) and self-reliance, so give three different aims.",
        },
      ],
    },
  ],
};
