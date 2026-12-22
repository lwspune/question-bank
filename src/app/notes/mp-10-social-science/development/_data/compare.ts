import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_DV_COMPARE_NOTE: SubtopicNote = {
  subtopicName: "How to Compare Different Countries or States",
  title: "Comparing Countries and States: Income, Health and the HDI",
  oneLineDefinition:
    "Countries are first compared by per capita income, but health and education matter too, so the UNDP's Human Development Report ranks countries by education, health and per capita income together.",
  whyItMatters:
    "4 questions, all one-mark objective parts. Three are on the Human Development Index: its full form (an MCQ in 2025) and the body that releases it (2024 and 2026, answer UNDP). A 2023 true or false asked whether Haryana has the highest per capita income.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxdv-states",
      name: "Income and other criteria: comparing states",
      intuition:
        "A family can earn well and still lose a baby to a disease that a nearby clinic could have stopped. Money in the pocket is not the whole story. To judge a state, look at its income and also at how healthy and educated its people are.",
      definition:
        "- **Income first.** For comparing countries, income is one of the most important attributes. Countries with higher income are called more developed.\n" +
        "- **World Bank** (World Development Report) classifies countries by per capita income. In 2019, **US$ 49,300 a year and above** = high income or rich countries; **US$ 2500 or less** = low-income countries. **India is a low middle income country**: its per capita income in 2019 was just **US$ 6700**.\n" +
        "- **Per capita income, 2018-19:** Haryana Rs 2,36,147; Kerala Rs 2,04,105; Bihar Rs 40,982. **Of these three, Haryana is highest and Bihar lowest.**\n" +
        "- **Other data:** Infant Mortality Rate (2018) Haryana 30, Kerala 7, Bihar 32. Literacy rate (2017-18) Haryana 82%, Kerala 94%, Bihar 62%. Net Attendance Ratio Haryana 61, Kerala 83, Bihar 43.\n" +
        "- **Infant Mortality Rate (IMR):** the number of children who die before the age of one year, out of every 1000 live children born that year.\n" +
        "- **Literacy rate:** the proportion of literate people in the 7 and above age group.\n" +
        "- **Net Attendance Ratio:** children aged 14 and 15 attending school, as a percentage of all children of that age.\n" +
        "- **Public facilities.** Money cannot buy everything: a pollution-free environment, unadulterated medicines or protection from infectious diseases. These are best and cheapest provided collectively. **Kerala has a low IMR because it has adequate basic health and educational facilities.** Where the Public Distribution System (PDS) works well, health and nutrition are better.",
      formula: {
        label: "Infant Mortality Rate",
        latex: "\\text{IMR} = \\dfrac{\\text{children who die before age one}}{\\text{live births in that year}} \\times 1000",
      },
      authoredExample: {
        prompt: "State M: per capita income Rs 1,80,000, IMR 25, literacy rate 78%. State N: per capita income Rs 1,50,000, IMR 9, literacy rate 91%. Which state is more developed? Give reasons.",
        steps: [
          "By income alone, State M is ahead (Rs 1,80,000 against Rs 1,50,000).",
          "By health, State N is far ahead: 9 babies in 1000 die before age one against 25, so M's rate is nearly three times N's.",
          "By education, State N is ahead: 91% literate against 78%.",
          "Income is not a complete measure. N likely has better public facilities such as health centres and schools.",
        ],
        answer: "State N, because its people are healthier and better educated even though State M earns more",
      },
      selfCheckExample: {
        prompt: "Using the World Bank's 2019 limits, classify Country R (per capita income US$ 51,000 a year) and Country S (US$ 2,200 a year).",
        steps: [
          "High income starts at US$ 49,300; 51,000 is above it, so R is a high income country.",
          "Low income is US$ 2500 or less; 2,200 is below it, so S is a low-income country.",
        ],
        answer: "R is high income (rich); S is low income",
      },
      practiceSet: [
        { prompt: "In a district, 5,000 babies are born alive in a year and 60 of them die before age one. Find the Infant Mortality Rate.", answer: "\\(\\dfrac{60}{5000} \\times 1000 = 12\\) per 1000 live births" },
        { prompt: "Which age group does the literacy rate count?", answer: "People aged 7 and above" },
        { prompt: "Why does Kerala have a low Infant Mortality Rate?", answer: "It has adequate provision of basic health and educational facilities" },
        { prompt: "In which World Bank group is India, and what was its per capita income in 2019?", answer: "Low middle income; US$ 6700 a year" },
      ],
      traps: [
        {
          title: "Haryana as the richest state of India",
          body: "The book compares only three states, Haryana, Kerala and Bihar, and Haryana is highest of those three. Say which states you are comparing.",
        },
        {
          title: "IMR written as a percentage",
          body: "Infant Mortality Rate is counted per 1000 live births. Kerala's 7 means 7 of every 1000 babies, not 7%.",
        },
        {
          title: "India called a low-income country",
          body: "India's 2019 per capita income of US$ 6700 is well above the US$ 2500 limit, so India is low middle income.",
        },
        {
          title: "More income buys everything",
          body: "Haryana earns more than Kerala yet has a higher IMR. Clean surroundings, pure medicines and schools come mostly from public facilities, not from money in one pocket.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxdv-hdi",
      name: "The Human Development Report and the HDI",
      intuition:
        "Income tells you what people can buy, not how long they live or how much they learn. The Human Development Report adds health and education to income, so a country is judged by what is happening to its people.",
      definition:
        "- **HDI** stands for **Human Development Index**.\n" +
        "- The **Human Development Report** is published by the **UNDP** (United Nations Development Programme).\n" +
        "- It compares countries on three things: the **educational levels** of the people, their **health status** and **per capita income**.\n" +
        "- **Life expectancy at birth:** the average expected length of life of a person at the time of birth.\n" +
        "- Per capita income is counted in **dollars** for every country, worked out so that each dollar buys the same amount of goods and services anywhere. This makes countries comparable.\n" +
        "- **Sri Lanka**, a small neighbour, is ahead of India in every respect. **Nepal and Bangladesh** have a lower per capita income than India but a higher life expectancy.\n" +
        "- By putting Human before Development, the report makes clear that people, their health and their well-being, matter most.",
      table: {
        columns: ["Country", "GNI per capita (2017 PPP dollars)", "Life expectancy at birth (years)", "Mean years of schooling (age 25 and above)", "HDI rank (2021-22)"],
        rows: [
          { cells: ["Sri Lanka", "12,578", "76.4", "10.8", "73"] },
          { cells: ["India", "6,590", "67.2", "6.7", "132"] },
          { cells: ["Myanmar", "3,851", "65.7", "6.4", "149"] },
          { cells: ["Pakistan", "4,624", "66.1", "4.5", "161"] },
          { cells: ["Nepal", "3,877", "68.4", "5.1", "143"] },
          { cells: ["Bangladesh", "5,472", "72.4", "7.4", "129"] },
        ],
        caption: "India and its neighbours, Human Development Report 2021-22, UNDP.",
      },
      selfCheckExample: {
        prompt: "From the table, compare India and Bangladesh on per capita income and on life expectancy. What does this show?",
        steps: [
          "Per capita income: India 6,590 is higher than Bangladesh 5,472.",
          "Life expectancy: Bangladesh 72.4 years is higher than India 67.2 years.",
        ],
        answer: "India earns more per person, yet people in Bangladesh live longer: income alone does not measure development",
      },
      practiceSet: [
        { prompt: "Write the full form of UNDP.", answer: "United Nations Development Programme" },
        { prompt: "Which neighbour of India has the best HDI rank in the table?", answer: "Sri Lanka (rank 73)" },
        { prompt: "Name the three things on which the Human Development Report compares countries.", answer: "Educational levels, health status and per capita income" },
        { prompt: "What is life expectancy at birth?", answer: "The average expected length of life of a person at the time of birth" },
      ],
      pyqExampleId: "5cc6dfac-c083-48df-85ec-e4b718120add",
      traps: [
        {
          title: "World Bank for the HDI",
          body: "The Human Development Report, with the HDI, comes from the UNDP. The World Bank brings out the World Development Report, which ranks countries by per capita income alone.",
        },
        {
          title: "HDI as an income measure",
          body: "The HDI looks at education and health as well as per capita income. An answer naming income only is incomplete.",
        },
        {
          title: "Higher income always means longer life",
          body: "Nepal and Bangladesh earn less per person than India, but their people live longer on average.",
        },
      ],
    },
  ],
};
