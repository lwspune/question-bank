import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_XNI_POVERTY_NOTE: SubtopicNote = {
  subtopicName: "Poverty and Unemployment",
  title: "Poverty and Unemployment",
  oneLineDefinition:
    "How India's poverty line came about and was revised, the Multidimensional Poverty Index and the Twenty Point Programme, and the kinds of unemployment with the case that marks each.",
  whyItMatters:
    "Nine questions in the bank, one from the shifts of May 2026 and eight from June. This page holds both of the chapter's HARD questions, one on how the Rangarajan group wanted the poverty line updated and one on how far rural poverty fell, plus a MODERATE one on the year that group was set up. The three unemployment questions are EASY once each kind has its picture.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rruxnipo-lines",
      name: "Poverty lines and the committees",
      intuition:
        "A poverty line is a sum of money: a person spending less than it each month is counted as poor. India's line has been redrawn by expert groups, and each group is asked by its name and its year.",
      definition:
        "The landmarks:\n" +
        "- **Dadabhai Naoroji** first discussed a poverty line in **Poverty and Un-British Rule in India** (1901), where he also set out the **Drain Theory**.\n" +
        "- The **Tendulkar** group put poverty in **2011-12** at **21.9%** of the people.\n" +
        "- The **Rangarajan** expert group was set up by the Planning Commission in **2012** and reported in **2014**. Its lines for 2011-12 were **Rs 972** a month in villages and **Rs 1,407** in towns, giving poverty of **29.5%**.\n" +
        "- Rangarajan kept an **absolute** line built on **NSSO** consumer spending surveys, and said future lines should be updated with the **Fisher price index**.\n\n" +
        "On the Tendulkar line, rural poverty fell from **41.8%** (2004-05) to **25.7%** (2011-12), a fall of about **16 percentage points**.",
      table: {
        columns: ["Name", "Year", "What to remember"],
        rows: [
          { cells: ["Dadabhai Naoroji", "1901", "First poverty line, in Poverty and Un-British Rule in India"], pyqExampleId: "f7320f71-f9c6-4356-a9f9-79c0a263b213" },
          { cells: ["Tendulkar group", "2011-12 estimate", "Poverty 21.9%"] },
          { cells: ["Rangarajan group set up", "2012", "Reported in 2014, poverty 29.5%"], pyqExampleId: "66c27147-58c0-4a49-a37e-e4dabeda52c5" },
          { cells: ["Rangarajan updating rule", "2014", "Fisher index on NSSO data"], pyqExampleId: "58baadf2-46fe-4dbd-9bdc-49de5013538e" },
        ],
      },
      pyqExampleId: "66c27147-58c0-4a49-a37e-e4dabeda52c5",
      selfCheckExample: {
        prompt: "Which pre-independence writer first worked out a minimum income for an Indian to live on, and in which book?",
        steps: [
          "The first poverty line idea came before independence, from the Drain Theory writer.",
          "That was Dadabhai Naoroji, in Poverty and Un-British Rule in India.",
        ],
        answer: "Dadabhai Naoroji, in Poverty and Un-British Rule in India.",
      },
      practiceSet: [
        { prompt: "What was India's poverty share for 2011-12 on the Rangarajan line?", answer: "29.5%" },
        { prompt: "What was the Rangarajan monthly poverty line for villages in 2011-12?", answer: "Rs 972" },
        { prompt: "Which price index did the Rangarajan group want used to update the poverty line?", answer: "The Fisher index" },
        { prompt: "What theory did Dadabhai Naoroji set out about British rule?", answer: "The Drain Theory" },
      ],
      traps: [
        {
          title: "Set up in 2012, reported in 2014",
          body: "The Rangarajan group was **constituted in 2012** and **submitted its report in 2014**. A question on when it was set up wants **2012**.",
        },
        {
          title: "Points, not per cent of the old figure",
          body: "Rural poverty falling from 41.8% to 25.7% is a fall of about **16 percentage points**. It is not a 16% cut of the old share, which would be far smaller.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruxnipo-index",
      name: "The MPI and the Twenty Point Programme",
      intuition:
        "Money is not the only way to be poor. A family can earn above the line and still lack clean fuel, schooling or a doctor. The Multidimensional Poverty Index counts those gaps, while older programmes attacked poverty directly.",
      definition:
        "The **National Multidimensional Poverty Index (MPI)**:\n" +
        "- is released by **NITI Aayog**, using **National Family Health Survey** data;\n" +
        "- measures what households lack in three dimensions: **health, education and standard of living**, through 12 indicators;\n" +
        "- first came out in **2021**; the **2023** progress review found the poor share fell from **24.85%** (2015-16) to **14.96%** (2019-21), about **13.5 crore** people out of poverty.\n\n" +
        "The **Twenty Point Programme**:\n" +
        "- was launched by the **Indira Gandhi** government in **1975**;\n" +
        "- aimed to **remove poverty** and speed up **socio-economic reform**: land reform, minimum wages, housing, schooling;\n" +
        "- was restructured in 1982, 1986 and 2006.",
      table: {
        columns: ["Item", "Fact"],
        rows: [
          { cells: ["National MPI released by", "NITI Aayog"], pyqExampleId: "599e4616-a45a-44a5-aef3-41ebe2a48d06" },
          { cells: ["MPI dimensions", "Health, education, standard of living"] },
          { cells: ["Poor share 2015-16 to 2019-21", "24.85% to 14.96%"] },
          { cells: ["Twenty Point Programme launched", "1975, to speed socio-economic reform"], pyqExampleId: "e4f2e0f5-35f1-40b7-94e4-3d7cf9c3dcd4" },
        ],
      },
      pyqExampleId: "599e4616-a45a-44a5-aef3-41ebe2a48d06",
      selfCheckExample: {
        prompt: "In which three dimensions does the National Multidimensional Poverty Index measure what a household lacks?",
        steps: [
          "The MPI looks beyond income at what a household goes without.",
          "It groups its 12 indicators under health, education and standard of living.",
        ],
        answer: "Health, education and standard of living.",
      },
      practiceSet: [
        { prompt: "Which survey's data does the National MPI use?", answer: "The National Family Health Survey" },
        { prompt: "In which year was the Twenty Point Programme launched?", answer: "1975" },
        { prompt: "About how many people left multidimensional poverty between 2015-16 and 2019-21?", answer: "About 13.5 crore" },
      ],
      traps: [
        {
          title: "NITI Aayog, not the RBI",
          body: "India's National MPI comes from **NITI Aayog**. The RBI is the central bank and does not publish it.",
        },
        {
          title: "1975 was not about FDI",
          body: "The Twenty Point Programme of **1975** targeted poverty and social reform. Foreign investment and trade liberalisation belong to **1991**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruxnipo-kinds",
      name: "Kinds of unemployment",
      intuition:
        "Ask why the person has no work, or no real work. A machine took the job, the economy slowed, the season ended, or the job never needed him: each reason has its own name.",
      definition:
        "The kinds, by cause:\n" +
        "- **Structural**: a lasting change in the economy, such as **new technology or automation**, makes a worker's skills unwanted.\n" +
        "- **Cyclical**: **aggregate demand falls** in a slowdown or recession, and firms cut jobs.\n" +
        "- **Disguised**: **more people work a job than it needs**, as on a family farm; their **marginal productivity is zero**, so output does not fall if some leave.\n" +
        "- **Seasonal**: work is there only in some months, as in farming or tourism.\n" +
        "- **Frictional**: the short gap while a person moves from one job to another.\n" +
        "- **Voluntary**: a person chooses not to work at the going wage, or leaves work to study.",
      table: {
        columns: ["Kind", "Marking case"],
        rows: [
          { cells: ["Structural", "A typist whose work moves to computers"], pyqExampleId: "9d231212-4e2c-437a-afc7-5a263acb3e45" },
          { cells: ["Cyclical", "Jobs cut when demand falls in a recession"], pyqExampleId: "d7a39b6a-4d4f-4a80-b557-c773d03990e8" },
          { cells: ["Disguised", "Extra hands on a family farm, zero marginal output"], pyqExampleId: "b5b0dad8-32ea-414f-b5d6-a49caa5bd1b1" },
          { cells: ["Seasonal", "A boatman idle in the monsoon"] },
          { cells: ["Frictional", "A clerk between two jobs"] },
        ],
      },
      pyqExampleId: "9d231212-4e2c-437a-afc7-5a263acb3e45",
      selfCheckExample: {
        prompt: "A hill-station guide has work from April to June and none for the rest of the year. What kind of unemployment does he face?",
        steps: [
          "His work depends on the time of year, not on a change in technology or a recession.",
          "Joblessness tied to the season is seasonal unemployment.",
        ],
        answer: "Seasonal unemployment.",
      },
      practiceSet: [
        { prompt: "Which kind of unemployment rises when aggregate demand falls in a recession?", answer: "Cyclical" },
        { prompt: "In which kind of unemployment is marginal productivity zero?", answer: "Disguised" },
        { prompt: "A person quits a job to study further. Which kind of unemployment is this?", answer: "Voluntary" },
      ],
      traps: [
        {
          title: "Automation is structural, not cyclical",
          body: "A job lost to a machine stays lost when the economy recovers, so it is **structural**. **Cyclical** jobs come back when demand picks up.",
        },
      ],
    },
  ],
};
