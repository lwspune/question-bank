import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_DV_CRITERIA_NOTE: SubtopicNote = {
  subtopicName: "Income and Other Criteria",
  title: "Income and Other Criteria",
  oneLineDefinition:
    "Development is often measured by per capita income, but income alone misses health and education, so the UNDP's Human Development Index combines all three.",
  whyItMatters:
    "5 questions. The 2024 paper asked the components of the HDI, who set the calorie basis of the poverty line and when India's first Human Development Report came out; 2025 asked what the HDI means; 2026 asked who guided the first UNDP Human Development Report.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxdv-income-poverty",
      name: "Per capita income and the poverty line",
      intuition:
        "Total income of a country is like the total food on a big table. To know how much each person gets, divide by the number of people. That average is per capita income. The poverty line asks a sharper question: does a person get enough food to stay healthy?",
      definition:
        "- **Per capita income** (average income) = total income of the country divided by its population. It is the most common measure for comparing countries.\n" +
        "- An average can hide inequality: two countries with the same average may share income very differently.\n" +
        "- Among Haryana, Kerala and Bihar in 2018 to 19, Haryana had the highest per capita income and Bihar the lowest, yet Kerala did better on infant mortality and literacy.\n" +
        "- **Poverty line by calories:** the Planning Commission fixed it as the income needed for 2,400 calories a day per person in rural areas and 2,100 in urban areas.\n" +
        "- The Tendulkar Committee later moved away from the calorie norm to a wider basket of needs.",
      table: {
        columns: ["Measure", "What it tells", "Weakness"],
        rows: [
          { cells: ["Per capita income", "Average income of a person", "Hides how income is shared"] },
          {
            cells: ["Poverty line (calories)", "Income needed for enough food", "Leaves out health, education, housing"],
            noteAmber: "Board 2024 asked who gave the calorie basis of the poverty line: the Planning Commission.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why is per capita income, not total income, used to compare countries?",
        steps: [
          "Countries have different populations.",
          "Total income does not tell what an average person earns.",
          "Dividing by population gives the average income per person, which can be compared.",
        ],
        answer: "Because populations differ, and only the average per person shows what a typical person earns.",
      },
      practiceSet: [
        { prompt: "How is per capita income worked out?", answer: "Total income of the country divided by its total population" },
        { prompt: "How many calories a day per person fix the urban poverty line?", answer: "2,100 calories" },
      ],
      pyqExampleId: "ac2dccfb-a8b8-422f-b2fb-c213b51e160f",
      traps: [
        {
          title: "Tendulkar Committee as the calorie source",
          body: "The calorie basis came from the Planning Commission. The Tendulkar Committee later moved away from it.",
        },
        {
          title: "Rural and urban figures swapped",
          body: "Rural people do more physical work, so the rural norm is higher: 2,400 calories against 2,100 in towns.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxdv-hdi",
      name: "The Human Development Index",
      intuition:
        "A rich man who is ill and cannot read is not well off. The HDI checks three things together: how long people live, how much they learn, and how much they earn. By putting Human before Development, it says people come first.",
      definition:
        "- The **Human Development Report** is published by the **UNDP** (United Nations Development Programme). It compares countries by the education, health and per capita income of their people.\n" +
        "- The first report (1990) was prepared under **Mahbub-ul-Haq**, who devised the HDI.\n" +
        "**Three components of the HDI:**\n" +
        "- Health: life expectancy at birth, the average expected length of life at birth.\n" +
        "- Education: mean years of schooling and expected years of schooling.\n" +
        "- Standard of living: gross national income per capita, in dollars that buy the same goods in every country.\n" +
        "**Ranks and reports:**\n" +
        "- Countries are ranked by HDI. Sri Lanka ranks well above India, and Nepal and Bangladesh have a lower income than India but a higher life expectancy.\n" +
        "- India's first National Human Development Report (2001) was released by the Planning Commission in April 2002.",
      table: {
        columns: ["HDI component", "Measured by"],
        rows: [
          { cells: ["Health", "Life expectancy at birth"] },
          { cells: ["Education", "Mean and expected years of schooling"] },
          { cells: ["Standard of living", "Per capita income (gross national income per head)"] },
          {
            cells: ["Who publishes", "UNDP, in its Human Development Report"],
            noteAmber: "Board 2025 asked what the HDI means; Board 2024 asked for its components.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why is the HDI a better measure of development than income alone?",
        steps: [
          "Income does not show whether people are healthy or educated.",
          "The HDI adds life expectancy and schooling to income.",
          "So it shows how people actually live, not just what they earn.",
        ],
        answer: "Because it adds health and education to income, so it measures people's well-being.",
      },
      practiceSet: [
        { prompt: "Which organisation publishes the Human Development Report?", answer: "The UNDP (United Nations Development Programme)" },
        { prompt: "What does life expectancy at birth mean?", answer: "The average expected length of life of a person at the time of birth" },
        { prompt: "Which neighbour of India is far ahead of it on the HDI?", answer: "Sri Lanka" },
      ],
      pyqExampleId: "bacedb67-2719-4fc9-a046-950fd3421ee7",
      traps: [
        {
          title: "The World Bank as the HDI's publisher",
          body: "The World Bank's World Development Report ranks countries by per capita income. The HDI is the UNDP's, in its Human Development Report.",
        },
        {
          title: "Leaving out one component",
          body: "The HDI has three parts: health, education and income. An answer with only literacy and income loses a mark.",
        },
        {
          title: "Amartya Sen or Muhammad Yunus as the first report's guide",
          body: "The first Human Development Report was prepared under Mahbub-ul-Haq of Pakistan.",
        },
      ],
    },
  ],
};
