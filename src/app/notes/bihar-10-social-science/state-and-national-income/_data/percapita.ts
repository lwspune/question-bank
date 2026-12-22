import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_SN_PERCAPITA_NOTE: SubtopicNote = {
  subtopicName: "Per Capita Income",
  title: "Per Capita Income",
  oneLineDefinition:
    "Per capita income is the average income of a person: the national or state income divided by the population. It is used to compare countries and states, though it hides how income is shared.",
  whyItMatters:
    "2 questions: an MCQ on which state has the highest per capita income among four (2024), and a short answer asking you to define per capita income (2026). Give the meaning, the way it is worked out and what it is used for.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxsn-average-income",
      name: "Per capita income and how it is worked out",
      intuition:
        "A big family may earn more in total than a small one and still be poorer, because the money is shared among more mouths. Dividing the income by the number of people tells you what one person gets on average.",
      definition:
        "- **Per capita income** is the **average income** of the people of a country or state: total income divided by total population.\n" +
        "- Total income alone is not a good way to compare countries, because their populations differ. Per capita income tells us what an average person is likely to earn.\n" +
        "- The **World Bank** uses per capita income to classify countries as rich (high income) or low income.\n" +
        "- **Its limit:** an average hides how income is shared. Two places with the same per capita income can be very different if, in one, a few people earn most of the money.",
      formula: {
        label: "Per capita income",
        latex: "\\text{per capita income} = \\frac{\\text{national income}}{\\text{total population}}",
      },
      authoredExample: {
        prompt: "A country's national income is Rs 4,50,000 crore and its population is 3 crore. Find its per capita income.",
        steps: [
          "Given: national income = Rs 4,50,000 crore, population = 3 crore.",
          "\\(\\text{per capita income} = \\frac{450000\\ \\text{crore}}{3\\ \\text{crore}} = 150000\\) rupees.",
        ],
        answer: "Rs 1,50,000 a year per person",
      },
      selfCheckExample: {
        prompt: "The total income of a village of 240 people is Rs 36,00,000 a year. What is its per capita income?",
        steps: [
          "\\(\\frac{3600000}{240} = 15000\\) rupees.",
        ],
        answer: "Rs 15,000 a year",
      },
      practiceSet: [
        { prompt: "A town of 2,000 people has a total income of Rs 9 crore. What is its per capita income?", answer: "Rs 45,000 (9,00,00,000 divided by 2,000)" },
        { prompt: "Why is per capita income better than total income for comparing two countries?", answer: "Countries have different populations; the average shows what one person is likely to earn" },
        { prompt: "Name the international body that classifies countries by per capita income.", answer: "The World Bank" },
      ],
      pyqExampleId: "2764ef45-1497-4973-93ba-606aeaf8bbb6",
      traps: [
        {
          title: "Dividing population by income",
          body: "It is income divided by population, never the other way round. The answer must come out in rupees per person.",
        },
        {
          title: "High per capita income means everyone is rich",
          body: "It is only an average. A few very rich people can raise it while most people stay poor, so it does not show how income is shared.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxsn-state-gap",
      name: "Comparing the per capita income of states",
      intuition:
        "Per capita income works like a report card number for a state. It does not tell the whole story, but it shows at once which states are far ahead in income and which are behind.",
      definition:
        "- Per capita income differs widely across Indian states.\n" +
        "- The NCERT Class 10 book compares three states for 2018-19: Haryana is at the top of the three and **Bihar at the bottom**. An average person in Haryana earned nearly six times as much as one in Bihar.\n" +
        "- **Goa**, a small state, has one of the highest per capita incomes in India, well above states such as Punjab, Karnataka and Telangana.\n" +
        "- Income is not everything: Kerala, with a lower per capita income than Haryana, does better on literacy and infant mortality.",
      table: {
        columns: ["State", "Per capita income, 2018-19", "Where it stands"],
        rows: [
          { cells: ["Haryana", "Rs 2,36,147", "Highest of the three"] },
          { cells: ["Kerala", "Rs 2,04,105", "Close to Haryana; better on health and education"] },
          { cells: ["Bihar", "Rs 40,982", "Lowest of the three"] },
          {
            cells: ["Goa", "Among the highest in India", "Ahead of Punjab, Karnataka and Telangana"],
            noteAmber: "Board 2024 asked which of Goa, Punjab, Telangana and Karnataka has the highest per capita income: Goa.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Of Haryana, Kerala and Bihar, which had the lowest per capita income in 2018-19?", answer: "Bihar" },
        { prompt: "Which state, with a lower per capita income than Haryana, has a lower infant mortality rate?", answer: "Kerala" },
        { prompt: "About how many times the Bihar figure was Haryana's per capita income in 2018-19?", answer: "Nearly six times (Rs 2,36,147 against Rs 40,982)" },
      ],
      pyqExampleId: "df5fd0fb-a852-48f1-bbf6-8f2d69d6dc4c",
      traps: [
        {
          title: "Picking Punjab as the richest state",
          body: "Punjab is a rich farming state, but among Goa, Punjab, Telangana and Karnataka the highest per capita income is Goa's.",
        },
        {
          title: "Reading per capita income as development itself",
          body: "Per capita income is one measure of development. Kerala shows that literacy and health can be better in a state with lower income.",
        },
      ],
    },
  ],
};
