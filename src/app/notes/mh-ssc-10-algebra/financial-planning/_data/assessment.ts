import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_AL_FP_ASSESSMENT_NOTE: SubtopicNote = {
  subtopicName: "Income Tax — Assessment Year",
  title: "Income Tax: Financial Year and Assessment Year",
  oneLineDefinition:
    "Income earned in a financial year (1 April to 31 March) is assessed for income tax in the next year, called the assessment year.",
  whyItMatters:
    "One question, an MCQ from the 2019 board paper on the assessment year of a financial year. The present Balbharati chapter does not teach income tax (it names income tax only for the section 80C deduction on ELSS funds), so give this page little time.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssafp-assessment-year",
      name: "Financial year and assessment year",
      intuition:
        "Tax on a year's income can only be worked out once that year is over. So the income of one year is assessed in the year that follows it.",
      definition:
        "- A **financial year** runs from **1 April** of one year to **31 March** of the next.\n" +
        "- The income of a financial year is assessed for income tax in the **next** financial year, called the **assessment year**.\n" +
        "- So the assessment year is always one year after the financial year, with the same dates, 1 April to 31 March.\n" +
        "- Board 2019 asked this once. The present book does not cover income tax, so this is a quick one-mark fact, not a chapter to practise.",
      formula: {
        label: "Assessment year",
        latex: "\\text{Assessment year} = \\text{the financial year that follows the year of income}",
      },
      authoredExample: {
        prompt: "Which is the assessment year for the financial year 1-4-2021 to 31-3-2022?",
        steps: [
          "The financial year ends on 31-3-2022.",
          "The next financial year runs from 1-4-2022 to 31-3-2023.",
        ],
        answer: "1-4-2022 to 31-3-2023",
      },
      selfCheckExample: {
        prompt: "The assessment year is 1-4-2025 to 31-3-2026. Which is the financial year whose income is assessed?",
        steps: [
          "The financial year is the one just before the assessment year.",
          "It runs from 1-4-2024 to 31-3-2025.",
        ],
        answer: "1-4-2024 to 31-3-2025",
      },
      practiceSet: [
        { prompt: "On which date does a financial year begin, and on which date does it end?", answer: "1 April and 31 March" },
        { prompt: "Write the assessment year for the financial year 2019-20.", answer: "2020-21" },
      ],
      pyqExampleId: "5a3f24ab-20c5-417c-982c-c299c2cb88b2",
      traps: [
        {
          title: "Giving the same year back",
          body: "The assessment year is the year after the financial year, never the financial year itself.",
        },
      ],
    },
  ],
};
