import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_P2_DIVIDEND_NOTE: SubtopicNote = {
  subtopicName: "Demographic Dividend",
  title: "Demographic Dividend",
  oneLineDefinition:
    "The economic gain a country gets when falling birth and death rates leave it with more workers for every dependant, and what it takes to cash that gain.",
  whyItMatters:
    "Five questions, all from the textbook: the reason demographic dividend grows with the working population, and India's dividend table.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgp2-dividend",
      name: "Demographic dividend",
      intuition:
        "When families have fewer children, a country briefly has many workers and few dependants. If those workers find jobs, the whole economy grows faster.",
      definition:
        "**Demographic dividend** is the growth in an economy that results from a **change in the age structure** of its population. The change comes from a **decline in birth and death rates**: fewer young dependants relative to the working population.\n\n" +
        "The **ratio of working to non-working population** decides how productive a country is: the higher the ratio, the bigger the workers' contribution.\n\n" +
        "It is **not automatic**: it needs the right policies in **education, health, research, employment**, tax, pensions and retirement.\n\n" +
        "It shows up as:\n" +
        "- growing **personal savings**;\n" +
        "- parents investing more in fewer children's **education** (human capital);\n" +
        "- more **women** joining the labour force;\n" +
        "- higher **per capita GDP** as the dependency ratio falls.",
      table: {
        columns: ["Decade (India)", "Working to non-working ratio", "Working population (%)"],
        rows: [
          { cells: ["2001 to 10", "1.33 : 1", "57.1"] },
          { cells: ["2011 to 20", "1.53 : 1", "60.5"] },
          { cells: ["2021 to 30 (projected)", "1.81 : 1", "64.4"], pyqExampleId: "d5f66aa9-973a-4306-ab0d-623b0b47ba53" },
          { cells: ["2031 to 40 (projected)", "1.72 : 1", "63.2"] },
        ],
        caption: "From the book's Table 2.1 (Economic Survey 2016-17).",
      },
      pyqExampleId: "89976e14-a781-451d-97de-78b6048416a4",
      selfCheckExample: {
        prompt: "In India's table the ratio rises to 2021 to 30 and then falls. What does the fall mean?",
        steps: ["A falling ratio means fewer workers for each dependant.", "So the workers' contribution to the economy shrinks."],
        answer: "The demographic dividend starts to shrink after 2030.",
      },
      practiceSet: [
        { prompt: "What causes a change in age structure that leads to a demographic dividend?", answer: "A decline in birth rates and death rates" },
        { prompt: "Name two ways a demographic dividend shows in an economy.", answer: "Personal savings grow, and per capita GDP rises (also more women at work, more spent on education)" },
      ],
      traps: [
        {
          title: "Not automatic",
          body: "A big working population is a dividend **only with jobs, schooling and health care**. An answer that skips the policy condition is incomplete.",
        },
      ],
    },
  ],
};
