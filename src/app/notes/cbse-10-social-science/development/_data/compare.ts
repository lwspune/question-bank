import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_DV_COMPARE_NOTE: SubtopicNote = {
  subtopicName: "How to Compare Different Countries or States",
  title: "Comparing Countries: Average Income and Its Limits",
  oneLineDefinition:
    "Countries are first compared by average (per capita) income, which the World Bank uses, but an average hides how the income is shared.",
  whyItMatters:
    "30 questions, 22 of them from board papers between 2023 and 2026. Expect 1 mark items on the average income sum and on which report uses what, and 5 mark answers, all four in 2025, mostly on income as a measure and the limits of the average.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxdv-average",
      name: "Working out average income",
      intuition:
        "Five people's incomes added up and shared equally give the average. It tells you what each would get if the total were split evenly.",
      definition:
        "- **Total income** of a country is the income of all its residents.\n" +
        "- Total income cannot compare countries with **different populations**.\n" +
        "- **Average income**, also called **per capita income**, is total income divided by total population.\n" +
        "- To find a missing income: multiply the average by the number of people, then subtract the known incomes.",
      formula: {
        latex: "\\text{Average income} = \\dfrac{\\text{Total income}}{\\text{Total number of people}}",
        symbols: [
          { symbol: "\\(\\text{Total income}\\)", meaning: "all the incomes added together" },
          { symbol: "\\(\\text{Total number of people}\\)", meaning: "the persons or families counted" },
        ],
        label: "Average (per capita) income",
      },
      authoredExample: {
        prompt: "Country X has a total income of 600 crore rupees and 2 crore people. Country Y has 900 crore rupees and 5 crore people. Which has the higher per capita income? (3 marks)",
        steps: [
          "X: \\(\\dfrac{600}{2} = 300\\) rupees per person.",
          "Y: \\(\\dfrac{900}{5} = 180\\) rupees per person.",
          "Y has the larger total income, yet X has the larger average.",
        ],
        answer: "X, at 300 rupees per person against 180",
      },
      selfCheckExample: {
        prompt: "The average income of three workers is Rs 9,000. Two of them earn Rs 7,000 and Rs 8,500. What does the third earn?",
        steps: [
          "Total \\(= 9000 \\times 3 = 27000\\) rupees.",
          "Two known incomes \\(= 7000 + 8500 = 15500\\) rupees.",
          "Third \\(= 27000 - 15500 = 11500\\) rupees.",
        ],
        answer: "Rs 11,500",
      },
      practiceSet: [
        { prompt: "The average income of six people is Rs 5,000. What is their total income?", answer: "Rs 30,000" },
        { prompt: "What is another name for average income?", answer: "Per capita income" },
        { prompt: "Why not compare two countries by their total incomes?", answer: "Their populations differ, so totals do not show what an average person earns" },
      ],
      pyqExampleId: "7b234c4c-b006-4611-8ee3-02721239445f",
      traps: [
        {
          title: "Dividing by the wrong number",
          body: "Divide by the number of people or families asked about, not by the number of different income values.",
        },
        {
          title: "Division written upside down",
          body: "Per capita income is total income divided by total population, never population divided by income.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxdv-world-bank",
      name: "The World Bank's income groups",
      intuition:
        "The World Bank sorts countries into rich, middle and poor groups by looking at how much an average person earns.",
      definition:
        "- The World Bank's **World Development Report** uses **per capita income** to classify countries.\n" +
        "- Why income counts so much: more income lets people get more of the things they need.\n" +
        "- Rich countries, leaving out the Middle East and some small ones, are generally called **developed countries**.\n" +
        "- India, at 6,700 US dollars in 2019, was a **low middle income** country.",
      table: {
        columns: ["Group", "Per capita income a year (2019)"],
        rows: [
          {
            cells: ["High income or rich countries", "49,300 US dollars and above"],
            noteAmber: "Board 2025 asked for the World Bank's classification with a 5 mark answer.",
          },
          { cells: ["Low income countries", "2,500 US dollars or less"] },
          { cells: ["Low middle income (India is here)", "Between the two limits; India's figure was 6,700 US dollars"] },
        ],
      },
      selfCheckExample: {
        prompt: "A country had a per capita income of 2,000 US dollars in 2019. Which group would the World Bank put it in, and why?",
        steps: [
          "The limit for the low income group is 2,500 US dollars or less.",
          "2,000 is below that limit.",
        ],
        answer: "Low income, because 2,000 US dollars is not more than 2,500",
      },
      practiceSet: [
        { prompt: "Which organisation brings out the World Development Report?", answer: "The World Bank" },
        { prompt: "Which measure does that report use to group countries?", answer: "Per capita income" },
        { prompt: "What are rich countries, apart from a few exceptions, generally called?", answer: "Developed countries" },
      ],
      pyqExampleId: "01f2e200-b036-427a-b248-68ea7916d240",
      traps: [
        {
          title: "World Bank or UNDP",
          body: "The World Bank goes by income. The Human Development Report of the UNDP also looks at health and education.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxdv-limits",
      name: "What the average hides",
      intuition:
        "Two villages may have the same average income. In one everybody gets by. In the other, one family is very rich and the rest are poor.",
      definition:
        "- An average is **useful for comparison** but hides **disparities**.\n" +
        "- The book's case: countries A and B each average Rs 10,000 a month. In A the five earn between Rs 9,500 and Rs 10,500. In B four earn Rs 500 and one earns Rs 48,000.\n" +
        "- A is preferred because its income is **more equally distributed**.\n" +
        "- A rising average does not prove everyone is better off: the whole rise may go to a few.\n" +
        "- Income also says nothing about health, education or clean surroundings.",
      authoredExample: {
        prompt: "In a town of four people, monthly incomes were Rs 3,000 each. Later one person's income became Rs 23,000 and the rest stayed the same. Has the town become better off for everyone? (3 marks)",
        steps: [
          "Before: average \\(= \\dfrac{12000}{4} = 3000\\) rupees.",
          "After: total \\(= 23000 + 3 \\times 3000 = 32000\\), average \\(= \\dfrac{32000}{4} = 8000\\) rupees.",
          "The average rose from 3,000 to 8,000 rupees.",
          "Three of the four earn exactly what they did before.",
        ],
        answer: "No. The average rose but only one person gained",
      },
      selfCheckExample: {
        prompt: "Village P has incomes of Rs 4,000, Rs 5,000 and Rs 6,000. Village Q has Rs 1,000, Rs 1,000 and Rs 13,000. Compare the averages and say which you would choose.",
        steps: [
          "P: \\(\\dfrac{4000 + 5000 + 6000}{3} = 5000\\) rupees.",
          "Q: \\(\\dfrac{1000 + 1000 + 13000}{3} = 5000\\) rupees.",
          "Same average, but in Q two of the three are very poor.",
        ],
        answer: "Both average Rs 5,000; P is better because the income is shared more evenly",
      },
      practiceSet: [
        { prompt: "What property of income matters besides its size?", answer: "How it is distributed among people" },
        { prompt: "If only the richest family's income goes up, what happens to the average and to the other families?", answer: "The average rises but the other families are no better off" },
        { prompt: "Which of two countries with the same average is preferred?", answer: "The one with the more equal distribution" },
      ],
      pyqExampleId: "84ff6244-15c5-448b-a090-6dceccca3eb9",
      traps: [
        {
          title: "A higher average means everyone is richer",
          body: "A rise in the average only shows that total income grew faster than population. It does not show who got it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxdv-reports",
      name: "Two reports and other ways to compare",
      intuition:
        "Income is not the only yardstick. The UNDP adds health and education, and states can also be compared on literacy.",
      definition:
        "- The **World Development Report** (World Bank) goes by income.\n" +
        "- The **Human Development Report** (UNDP) compares countries on **educational levels, health status and per capita income**.\n" +
        "- On the UNDP ranking a **smaller rank number** is a better place.\n" +
        "- For states, literacy also shows progress: a board question has Kerala at about 94 per cent literacy in 2011, Punjab at about 76 and Bihar at about 62.",
      table: {
        columns: ["Point", "World Bank", "UNDP"],
        rows: [
          {
            cells: ["Report", "World Development Report", "Human Development Report"],
            noteAmber: "Board 2025 asked who publishes the Human Development Report and on what criteria (5 marks).",
          },
          { cells: ["Basis", "Per capita income", "Education, health and per capita income"] },
          { cells: ["Question it answers", "How much does an average person earn?", "How are people living, in health and learning too?"] },
        ],
      },
      selfCheckExample: {
        prompt: "A table shows country X with HDI rank 80 and country Y with rank 140. Which is placed higher?",
        steps: ["A smaller rank number means a better place."],
        answer: "X",
      },
      practiceSet: [
        { prompt: "On India and its neighbours, which of Sri Lanka, Nepal and Myanmar has the best HDI place?", answer: "Sri Lanka" },
        { prompt: "What does HDI stand for?", answer: "Human Development Index" },
        { prompt: "About what per cent of Bihar's people were literate in 2011?", answer: "About 62 per cent" },
      ],
      pyqExampleId: "06bc361f-c26a-4cd7-b06e-7a59caf253a5",
      traps: [
        {
          title: "Rank 1 and rank 190",
          body: "Rank 1 is the best. The country with the biggest number is at the bottom, not the top.",
        },
        {
          title: "Literacy as income",
          body: "A state with high income need not have the highest literacy. Compare each measure on its own.",
        },
      ],
    },
  ],
};
