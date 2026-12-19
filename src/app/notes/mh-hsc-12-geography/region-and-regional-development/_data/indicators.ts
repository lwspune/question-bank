import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_RR_INDICATORS_NOTE: SubtopicNote = {
  subtopicName: "Indicators of Regional Development",
  title: "Indicators of Regional Development",
  oneLineDefinition:
    "The measures used to compare how developed regions are, why per capita income alone is not enough, and how to read a graph of poverty by region.",
  whyItMatters:
    "Eleven questions, six from board papers: the odd one out among indicators (2024) and a 2026 graph of the population below the poverty line in four regions, with five questions.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgrr-indicators",
      name: "Indicators and their limits",
      intuition:
        "One number never tells you how well people live. A rich average can hide poverty, poor schooling or unsafe streets.",
      definition:
        "The book compares three regions on five indicators: **per capita income**, **population below the poverty line**, **urbanisation**, **net irrigated area** to total sown area, and **per capita electricity consumption**. The region best on all of them probably has better resources and a better life.\n\n" +
        "- A **high per capita income** means high income and production; a low one may mean a large population or a small total income.\n" +
        "- These indicators are **not enough** for a complete picture. **Literacy, enrolment and dropout ratios, sex ratio, crime against women and children** and others add to it.\n" +
        "- Indicators cover **social, economic, political, cultural and environmental** conditions. **No single indicator** decides development.\n\n" +
        "Development is a **function of a region's resources and its population**. **Regional development** means developing all regions **simultaneously**, raising per capita income and living standards by using natural and human resources fully.",
      table: {
        columns: ["Indicator", "Region A", "Region B", "Region C"],
        rows: [
          { cells: ["Per capita income (₹)", "15466", "10432", "5000"], pyqExampleId: "078d723c-6622-4102-a872-312c4e6a0b4d" },
          { cells: ["Below poverty line (%)", "14", "32", "48"] },
          { cells: ["Urbanisation (%)", "45", "31", "16"] },
          { cells: ["Electricity per head (units)", "557", "332", "145"], pyqExampleId: "ffe89547-2d9e-4a48-acdb-353dd8057101" },
        ],
      },
      pyqExampleId: "84c926f2-6a01-49be-9d9d-968cdb85718d",
      selfCheckExample: {
        prompt: "Why is per capita income not the real indicator of regional development?",
        steps: ["Think of what an average income leaves out."],
        answer: "It is only an average; it does not show literacy, health, sex ratio, safety or how income is shared, so other indicators are needed.",
      },
      practiceSet: [
        { prompt: "Name two indicators besides income that give a better picture of a region.", answer: "Any two of literacy rate, enrolment or dropout ratio, sex ratio and crime rate against women and children" },
        { prompt: "What does a high net irrigated area show?", answer: "Good irrigation facilities" },
        { prompt: "Development is a function of which two things?", answer: "The region's resources and its population" },
      ],
      traps: [
        {
          title: "Language is not an indicator",
          body: "Literacy, life expectancy and quality of population measure development. **Language** describes a region but measures nothing, so it is the odd one out.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgrr-poverty-graph",
      name: "Reading a poverty graph",
      intuition:
        "A bar graph of poverty by region is read like any bar graph: the title says what is measured, the tallest bar is the worst-off region.",
      definition:
        "To read a bar graph of the **population below the poverty line**:\n\n" +
        "1. Read the **title** and the **axes**: regions along one axis, percentage along the other.\n" +
        "2. Read each bar's height against the scale.\n" +
        "3. The **tallest** bar is the region with the **highest** share of poor people; the **shortest** is the most developed on this indicator.\n" +
        "4. A share is a **percentage**, not a number of people.\n\n" +
        "A higher share below the poverty line means a **less developed** region.",
      table: {
        columns: ["Region", "Below poverty line (%)"],
        rows: [
          { cells: ["A", "15"], pyqExampleId: "76859b77-2208-4392-957d-d6b61d1f0091" },
          { cells: ["B", "35"], pyqExampleId: "e9b2ddcb-deda-4dbf-bd68-b5caa5fa7227" },
          { cells: ["C", "45"] },
          { cells: ["D", "50"], pyqExampleId: "2d6914cb-31fd-425b-84a9-244c97691b21" },
        ],
      },
      pyqExampleId: "f186e217-d8cf-4f01-9f28-536aa2674177",
      selfCheckExample: {
        prompt: "A graph shows region P at 20 per cent and region Q at 40 per cent below the poverty line. Which is more developed on this indicator?",
        steps: ["A smaller share of poor people means more development."],
        answer: "Region P.",
      },
      practiceSet: [
        { prompt: "What does the tallest bar in a poverty graph show?", answer: "The region with the highest share of people below the poverty line" },
        { prompt: "Is a poverty share a number of people or a percentage?", answer: "A percentage" },
        { prompt: "What should you read first in any graph?", answer: "Its title and axes" },
      ],
      traps: [
        {
          title: "Per cent, not people",
          body: "Asked \"how many people are below the poverty line in region B?\", answer with the **percentage** the graph gives. The graph shows no population totals.",
        },
      ],
    },
  ],
};
