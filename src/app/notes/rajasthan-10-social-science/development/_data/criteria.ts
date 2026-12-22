import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_DV_CRITERIA_NOTE: SubtopicNote = {
  subtopicName: "Income and Other Criteria",
  title: "Health, Education and the Human Development Report",
  oneLineDefinition:
    "Income alone does not show how well people live, so states and countries are also compared on health and education: the infant mortality rate, the literacy rate, attendance in school and life expectancy.",
  whyItMatters:
    "2 questions, both 2-mark answers: 2024 asked what the infant mortality rate means, and 2026 asked for two bases on which the UNDP's Human Development Report compares countries.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxdv-health-education",
      name: "Infant mortality, literacy and school attendance",
      intuition:
        "Haryana earns more per person than Kerala, yet more of Haryana's babies die before their first birthday. Money in a family's pocket cannot by itself buy a good hospital or a good school nearby. So we check health and education too.",
      definition:
        "- **Infant Mortality Rate (IMR):** the number of children who die **before the age of one year**, as a proportion of **1000 live children born** in that year. A low IMR shows good health care.\n" +
        "- **Literacy Rate:** the share of literate people in the **7 years and above** age group.\n" +
        "- **Net Attendance Ratio:** children aged **14 and 15** attending school, as a percentage of all children of that age group.\n" +
        "- Of Haryana, Kerala and Bihar, **Haryana** has the highest per capita income, but **Kerala** does far better on IMR, literacy and attendance.\n" +
        "- In Bihar about **half** of the children aged 14 and 15 do not attend school beyond Class 8.\n" +
        "- So **income by itself is not a complete measure** of the goods and services people can use.",
      table: {
        columns: ["State", "Per capita income in Rs (2018 to 2019)", "Infant mortality rate (2018)", "Literacy rate per cent (2017 to 2018)", "Net attendance ratio (2017 to 2018)"],
        rows: [
          { cells: ["Haryana", "2,36,147", "30", "82", "61"] },
          {
            cells: ["Kerala", "2,04,105", "7", "94", "83"],
            noteAmber: "Board 2024 asked what the infant mortality rate means (2 marks).",
          },
          { cells: ["Bihar", "40,982", "32", "62", "43"] },
        ],
      },
      selfCheckExample: {
        prompt: "Haryana has a higher per capita income than Kerala. Use the table to show that Haryana is not ahead on health and education.",
        steps: [
          "Infant mortality: Haryana 30 against Kerala's 7, so far more babies die before their first birthday in Haryana.",
          "Literacy: Haryana 82 per cent, Kerala 94 per cent.",
          "Net attendance ratio: Haryana 61, Kerala 83.",
        ],
        answer: "Kerala is ahead on all three, so a higher income does not mean better health and education",
      },
      practiceSet: [
        { prompt: "What does the literacy rate measure?", answer: "The share of literate people in the 7 years and above age group" },
        { prompt: "What is the net attendance ratio?", answer: "Out of every 100 children aged 14 and 15, the number who go to school" },
        { prompt: "Which of Haryana, Kerala and Bihar has the lowest literacy rate?", answer: "Bihar, 62 per cent" },
      ],
      pyqExampleId: "acd2ca0d-625f-4fe8-a005-d02c171423aa",
      traps: [
        {
          title: "Infant means under one year",
          body: "The infant mortality rate counts deaths before the FIRST birthday only, not deaths of all young children.",
        },
        {
          title: "Richest state means most developed",
          body: "Haryana has the highest income of the three, but Kerala leads in health and education. Do not judge development by income alone.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxdv-hdr",
      name: "The Human Development Report and India's neighbours",
      intuition:
        "Development is about people: how long they live, how much they learn, and what they earn. The UNDP puts these three together to rank the countries of the world, and the ranks give some surprises.",
      definition:
        "- The **Human Development Report** is published by the **UNDP** (United Nations Development Programme).\n" +
        "- Its three bases are how **educated** people are (**educational levels**), how **healthy** they are (**health status**, read through life expectancy) and what they earn (**per capita income**). Countries are ranked on the **Human Development Index (HDI)**.\n" +
        "- **Life expectancy at birth:** the average length of life a person can expect at the time of birth.\n" +
        "- **Per capita income** here is in **US dollars**, worked out so that a dollar buys the same goods in every country.\n" +
        "- **Sri Lanka**, a small neighbour, is far ahead of India. **Nepal and Bangladesh** have lower per capita income than India but live longer.\n" +
        "- The word **Human** in the name shows that people, their health and well-being, matter most in development.",
      table: {
        columns: ["Country", "Income per head (2017 PPP dollars)", "Life expectancy at birth", "Mean years of schooling", "HDI rank (2021 to 2022)"],
        rows: [
          { cells: ["Sri Lanka", "12,578", "76.4", "10.8", "73"] },
          {
            cells: ["India", "6,590", "67.2", "6.7", "132"],
            noteAmber: "Board 2026 asked for two bases of comparison in the Human Development Report (2 marks).",
          },
          { cells: ["Myanmar", "3,851", "65.7", "6.4", "149"] },
          { cells: ["Pakistan", "4,624", "66.1", "4.5", "161"] },
          { cells: ["Nepal", "3,877", "68.4", "5.1", "143"] },
          { cells: ["Bangladesh", "5,472", "72.4", "7.4", "129"] },
        ],
      },
      selfCheckExample: {
        prompt: "Nepal and Bangladesh earn less per person than India. In what do they do better than India, and by how much?",
        steps: [
          "They do better in life expectancy at birth.",
          "Nepal: \\(68.4 - 67.2 = 1.2\\) years more than India.",
          "Bangladesh: \\(72.4 - 67.2 = 5.2\\) years more than India.",
        ],
        answer: "Life expectancy: Nepal lives 1.2 years longer and Bangladesh 5.2 years longer than India",
      },
      practiceSet: [
        { prompt: "What does HDI stand for?", answer: "Human Development Index" },
        { prompt: "Which neighbour of India has the best HDI rank?", answer: "Sri Lanka" },
        { prompt: "What is life expectancy at birth?", answer: "The average length of life a person can expect at the time of birth" },
      ],
      pyqExampleId: "b7c7f265-0846-43d0-9f18-59ad68a8cde1",
      traps: [
        {
          title: "Published by the World Bank",
          body: "The Human Development Report is the UNDP's. The World Bank publishes the World Development Report, which ranks by income only.",
        },
        {
          title: "A bigger country must rank higher",
          body: "Size does not decide the HDI. Sri Lanka, a small country, ranks far above India.",
        },
      ],
    },
  ],
};
