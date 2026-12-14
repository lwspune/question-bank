import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IE_GROWTH_NOTE: SubtopicNote = {
  subtopicName: "Growth and Structural Change",
  title: "Growth and Structural Change",
  oneLineDefinition:
    "India's growth rates from the 'Hindu rate' of 1950-80 to the 9.7 per cent of 2006-07, the shifting shares of agriculture, industry and services, and the V-shaped recovery after 2020.",
  whyItMatters:
    "Thirteen questions in the bank: six on growth rates and their trend, seven on sector shares and structural change.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgiegr-rates",
      name: "Growth rates",
      intuition: "Learn three numbers: about 3.5 per cent before 1980, about 5.9 per cent after, and a peak of 9.7 per cent in 2006-07.",
      definition:
        "- **1950-80**: about **3.5 per cent** a year, the 'Hindu rate of growth'. **1981 to 2012**: about **5.9 per cent**.\n" +
        "- After the 1991 reforms growth showed an **increasing** trend; the highest year in the old series was **2006-07, 9.7 per cent**.\n" +
        "- Growth was **not steady** over the planning years: in about half of them growth was low or negative.\n" +
        "- Growth reached about **7.5 per cent** a year by the end of the **Tenth Plan**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Growth rate of the Indian economy, 1950-80", "3.5%"], pyqExampleId: "45f6844c-22d4-472d-ad91-cc57b1d2fc99" },
          { cells: ["Average GDP growth, 1981 to 2012", "5.9%"], pyqExampleId: "cc419a7c-a771-4c7c-aba2-356291bb5ba6" },
          { cells: ["Trend of GDP growth, 1990-91 to 2012-13", "Increasing"], pyqExampleId: "fddd694d-37c6-439d-be39-f7fb8f004ed8" },
          { cells: ["Year of the highest growth, 9.7%", "2006-07"], pyqExampleId: "b255ad81-5041-4a92-8e7a-94c59e7a900b" },
          { cells: ["Plan by whose end growth stood at 7.5%", "Tenth"], pyqExampleId: "c894abfd-b8d4-40fe-82f3-479154ee18b1" },
          { cells: ["National income trends during planning", "Inconsistent; growth in only about half the years"], pyqExampleId: "0d1dbda1-a089-4dd2-86ec-e78b39b9f653" },
        ],
      },
      pyqExampleId: "45f6844c-22d4-472d-ad91-cc57b1d2fc99",
      selfCheckExample: {
        prompt: "What growth rate is called the 'Hindu rate of growth'?",
        steps: ["It describes 1950 to 1980.", "Growth then hovered just above 3 per cent."],
        answer: "About 3.5 per cent a year.",
      },
      practiceSet: [{ prompt: "In which year did GDP grow 9.7 per cent?", answer: "2006-07" }],
      traps: [
        {
          title: "Not steady",
          body: "The line that growth was **steady and consistent** over planning is the false one.",
        },
        {
          title: "Rising after 1991",
          body: "Growth after the reforms **increased**; it did not stay stable or fall.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgiegr-structure",
      name: "Sector shares and structural change",
      intuition: "Agriculture's share of GDP falls, services rise: that shift is structural change.",
      definition:
        "- **Agriculture's** share of GDP has **declined** steadily since 1950-51.\n" +
        "- **Industry** (secondary) rose from **16.6 to 26.2 per cent** between 1950-51 and 2013-14; **services** reached **59.9 per cent** in 2013-14.\n" +
        "- Workers leaving agriculture after 2004-05 is a **structural change** in the economy.\n" +
        "- Services grew fast in the **Ninth Plan** largely because of **government wage hikes**.\n" +
        "- The Economic Survey 2020-21 expected a **V-shaped** recovery after COVID-19.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Trend of agriculture's share in GDP, 1950-51 to 2013-14", "Declining"], pyqExampleId: "59787bb5-297a-4f70-ab58-c5b3f34db0e9" },
          { cells: ["Rise in the secondary sector's GDP share, 1950-51 to 2013-14", "16.6 to 26.2 per cent"], pyqExampleId: "4b54fb88-3c60-4f5f-8287-09994d411460" },
          { cells: ["Share of services in GDP, 2013-14", "59.9%"], pyqExampleId: "687a2bed-7401-475f-ad55-d5f2c8318327" },
          { cells: ["Fewer workers in agriculture after 2004-05", "Structural change"], pyqExampleId: "dea765e9-7e10-44ec-af2b-eaa68cd61d1e" },
          { cells: ["Shape of recovery in the Economic Survey 2020-21", "V-shape"], pyqExampleId: "c457b565-2881-4001-8c24-b507bb0b7dbe" },
          { cells: ["Reason for high service growth in the Ninth Plan", "Massive government wage hikes"], pyqExampleId: "04678f8a-b851-42b4-aa77-ef93df74fe19" },
        ],
      },
      pyqExampleId: "dea765e9-7e10-44ec-af2b-eaa68cd61d1e",
      selfCheckExample: {
        prompt: "Which sector had the largest share of India's GDP in 2013-14?",
        steps: ["Agriculture's share had fallen.", "One sector held well over half."],
        answer: "Services, at 59.9 per cent.",
      },
      practiceSet: [{ prompt: "What shape of recovery did the Economic Survey 2020-21 predict?", answer: "V-shaped" }],
      traps: [
        {
          title: "Falling share, not output",
          body: "Agriculture's **share** of GDP declines even while its **output** grows.",
        },
        {
          title: "Wages, not branches",
          body: "The Ninth Plan's service boom is put down to **government wage hikes**, not new bank branches.",
        },
      ],
    },
  ],
};
