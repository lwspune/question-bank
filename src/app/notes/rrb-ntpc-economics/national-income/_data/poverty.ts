import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_XNI_POVERTY_NOTE: SubtopicNote = {
  subtopicName: "Poverty and Unemployment",
  title: "Poverty and Unemployment",
  oneLineDefinition:
    "The committees that drew India's poverty line and NITI Aayog's multidimensional index, the schemes that give the rural poor wage work or self-employment, and the kinds of unemployment with the status measures that count them.",
  whyItMatters:
    "Nine questions in the bank: two on how poverty is measured (the Rangarajan report and NITI Aayog's index), four on the schemes that fight rural poverty, and three on unemployment, its kinds and the status measures.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbxnipv-lines",
      name: "Poverty lines and the MPI",
      intuition:
        "A poverty line is the spending a person needs for a minimum living. Each expert group changed how that minimum is worked out, so the share of poor people moved with the method. NITI Aayog's index looks past money at what people lack.",
      definition:
        "- **Alagh Task Force (1979)**: set the line by calories, **2,400** a day in rural areas and **2,100** in urban areas.\n" +
        "- **Lakdawala Expert Group (1993)**: kept the calorie basis and used separate state price indices.\n" +
        "- **Tendulkar Expert Group (report 2009)**: moved to a wider basket of spending. By its method **21.9%** of Indians were poor in 2011-12.\n" +
        "- **Rangarajan Expert Group (report 2014)**: a higher line. By its method **29.5%** were poor in 2011-12.\n" +
        "- **Multidimensional Poverty Index (MPI)**: counts **deprivations**, not income, in three equal dimensions: **health, education and standard of living**. **NITI Aayog** publishes India's **national MPI** with **12** indicators. The **global MPI** comes from the **UNDP** and **OPHI** (Oxford Poverty and Human Development Initiative), with 10 indicators.",
      table: {
        columns: ["Body or measure", "Year or publisher", "Remember"],
        rows: [
          { cells: ["Alagh Task Force", "1979", "2,400 calories rural, 2,100 urban"] },
          { cells: ["Lakdawala Expert Group", "1993", "Calorie basis, state price indices"] },
          { cells: ["Tendulkar Expert Group", "2009", "21.9% poor in 2011-12"] },
          { cells: ["Rangarajan Expert Group", "2014", "29.5% poor in 2011-12"] },
          { cells: ["National MPI", "NITI Aayog", "Health, education, living standard; 12 indicators"], pyqExampleId: "e0e19dcd-d9b9-4656-bd90-d2b3a172f114" },
          { cells: ["Global MPI", "UNDP and OPHI", "Same three dimensions; 10 indicators"] },
        ],
      },
      pyqExampleId: "26462720-f8c1-4eee-89b2-3445ed997fde",
      selfCheckExample: {
        prompt: "For 2011-12, which method gave the higher share of poor Indians, Tendulkar's or Rangarajan's, and by how many percentage points?",
        steps: [
          "Tendulkar: 21.9%. Rangarajan: 29.5%.",
          "29.5 − 21.9 = 7.6.",
        ],
        answer: "Rangarajan's, by 7.6 percentage points.",
      },
      practiceSet: [
        { prompt: "Which task force set the calorie norms of 2,400 a day in rural areas and 2,100 in urban areas?", answer: "The Alagh Task Force (1979)" },
        { prompt: "What share of Indians were poor in 2011-12 by the Tendulkar method?", answer: "21.9%" },
        { prompt: "How many indicators does NITI Aayog's national MPI use?", answer: "12" },
        { prompt: "Which two bodies publish the global MPI?", answer: "UNDP and OPHI" },
        { prompt: "What are the three dimensions of the MPI?", answer: "Health, education and standard of living" },
      ],
      traps: [
        {
          title: "Rangarajan came after Tendulkar",
          body: "Tendulkar reported in **2009** and Rangarajan in **2014**. Rangarajan's higher line gave the higher share of poor for the same year, 29.5% against 21.9%.",
        },
        {
          title: "MPI counts what people lack",
          body: "The MPI does not use income at all. A question about a poverty index built from **health, education and living standards** wants the **MPI**, not the HDI or a price index.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbxnipv-schemes",
      name: "Schemes for the rural poor",
      intuition:
        "Schemes fight rural poverty in two ways. Some give wage work on public projects when there is none in the village. Others help the poor start their own small business, usually through a self-help group.",
      definition:
        "- **Wage employment**: the government hires people for public works and pays a wage.\n" +
        "- **Self-employment**: the poor get credit, training and market links to run their own work.\n" +
        "- **MGNREGA** (Mahatma Gandhi National Rural Employment Guarantee Act, 2005; in force from 2006): a legal right to **100 days** of wage work a year for every rural household that asks. Its works are joined with most other rural programmes (roads, ponds, housing, sanitation), which makes it the backbone of rural policy.\n" +
        "- **National Food for Work Programme (2004)**: **supplementary wage employment** in the **150 most backward districts**, wages paid partly in foodgrains. It was merged into MGNREGA.\n" +
        "- **Swarnajayanti Gram Swarozgar Yojana (1999)**: self-employment for the rural poor. It was recast in **2011** as the **National Rural Livelihoods Mission** (Aajeevika), now **Deendayal Antyodaya Yojana, NRLM**, which works through **self-help groups**.\n" +
        "- **Pradhan Mantri Awas Yojana (2015)**: houses for the poor.\n" +
        "- Where most work is informal, extending **social insurance** (pensions, health and accident cover) to informal workers both protects them and draws them into the formal system.",
      table: {
        columns: ["Scheme", "Year", "Gives"],
        rows: [
          { cells: ["MGNREGA", "2005 Act", "100 days of wage work a year to a rural household"], pyqExampleId: "a453d26b-21c4-4a6e-ba70-7f854f6e65fd" },
          { cells: ["National Food for Work Programme", "2004", "Supplementary wage work in backward districts"], pyqExampleId: "a996758a-acef-44a6-9966-15f242c6bb5c" },
          { cells: ["Swarnajayanti Gram Swarozgar Yojana", "1999", "Self-employment"] },
          { cells: ["DAY-NRLM (Aajeevika)", "2011", "Self-employment through self-help groups"] },
          { cells: ["Pradhan Mantri Awas Yojana", "2015", "Housing"] },
        ],
      },
      pyqExampleId: "0f2e080e-df08-4c7e-8c50-dce56d28cfb7",
      selfCheckExample: {
        prompt: "A group of village women wants a loan to start a tailoring unit together. Which scheme is meant for them, MGNREGA or DAY-NRLM?",
        steps: [
          "They want to run their own work, which is self-employment.",
          "DAY-NRLM backs self-employment through self-help groups. MGNREGA gives wage work on public projects.",
        ],
        answer: "DAY-NRLM",
      },
      practiceSet: [
        { prompt: "How many days of wage work a year does MGNREGA guarantee a rural household?", answer: "100 days" },
        { prompt: "In which year did the National Food for Work Programme begin?", answer: "2004" },
        { prompt: "Which self-employment scheme was recast as the National Rural Livelihoods Mission in 2011?", answer: "Swarnajayanti Gram Swarozgar Yojana" },
        { prompt: "What does Pradhan Mantri Awas Yojana provide?", answer: "Housing" },
        { prompt: "Which step both protects informal workers and draws them into the formal system: extending social insurance to them or cutting labour protection?", answer: "Extending social insurance to them" },
      ],
      traps: [
        {
          title: "Wage work is not self-employment",
          body: "**MGNREGA** and Food for Work pay wages for public works. **DAY-NRLM** helps the poor run their own work. A question that says self-employment wants DAY-NRLM.",
        },
        {
          title: "Food for Work was supplementary",
          body: "The National Food for Work Programme of 2004 gave **extra** wage work in backward districts. It did not give free services, and it later merged into MGNREGA.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbxnipv-jobs",
      name: "Kinds of unemployment and how they are counted",
      intuition:
        "Not all unemployment looks the same. Some people have no work all year, some only in the off season, and some have work that wastes their time or skill. The survey measures differ in how long a period they look at, so each catches a different kind.",
      definition:
        "Kinds:\n" +
        "- **Disguised**: more people on a job than it needs, so taking some away does not cut output. Common on family farms.\n" +
        "- **Seasonal**: no work in part of the year, for example between farm seasons.\n" +
        "- **Underemployment**: a person has work but not as much as wanted, or work below their skill or pay level.\n" +
        "- **Structural**: a lasting mismatch between workers' skills and the jobs the economy offers. **Frictional**: the short gap while moving between jobs.\n\n" +
        "Status measures of the NSO, used in the **Periodic Labour Force Survey (PLFS)** since 2017:\n" +
        "- **Usual Principal Status**: a person's main activity over the **365 days** before the survey. It catches **chronic**, long-term unemployment.\n" +
        "- **Usual Principal and Subsidiary Status**: also counts minor work of **30 days** or more, so it shows a lower unemployment rate.\n" +
        "- **Current Weekly Status**: employed if the person worked **at least one hour** on any day of the past week.\n" +
        "- **Current Daily Status**: looks at each day of the past week, so it catches seasonal and on-and-off unemployment best.\n\n" +
        "Quarterly PLFS figures move with the farm calendar: a quarter of Kharif sowing pulls more rural workers into agriculture.",
      table: {
        columns: ["Measure", "Period", "Best catches"],
        rows: [
          { cells: ["Usual Principal Status", "365 days", "Chronic unemployment"] },
          { cells: ["Usual Principal and Subsidiary Status", "365 days, with minor work", "A lower, broader count"] },
          { cells: ["Current Weekly Status", "Past 7 days", "Seasonal unemployment"] },
          { cells: ["Current Daily Status", "Each day of past 7 days", "Seasonal and on-and-off unemployment"] },
        ],
      },
      pyqExampleId: "d9030cb7-a57b-4ca0-a104-9a700e48a8d0",
      selfCheckExample: {
        prompt: "A farm labourer has work for four months a year, at sowing and harvest, and none for the other eight. Which kind of unemployment is this, and does a current or a usual status measure show it better?",
        steps: [
          "The joblessness comes and goes with the farm season: seasonal unemployment.",
          "A usual status measure takes the main activity over the year, while a current weekly or daily measure looks at a short recent period and so catches the off season.",
        ],
        answer: "Seasonal unemployment; a current status measure shows it better.",
      },
      practiceSet: [
        { prompt: "Five family members work a small farm that needs only three. What kind of unemployment is this?", answer: "Disguised unemployment" },
        { prompt: "Which NSO survey has given India's regular labour figures since 2017?", answer: "The Periodic Labour Force Survey (PLFS)" },
        { prompt: "Under Current Weekly Status, how much work on any day of the week makes a person employed?", answer: "At least one hour" },
        { prompt: "Which status measure adds minor work of 30 days or more and so shows a lower unemployment rate?", answer: "Usual Principal and Subsidiary Status" },
        { prompt: "An engineer works as a part-time data entry clerk because no better job is open. What is this called?", answer: "Underemployment" },
      ],
      traps: [
        {
          title: "Underemployment is more than part-time work",
          body: "Underemployment covers **too few hours**, **too low pay** and **work below one's skill**. Part-time work or a low wage is only one piece of it.",
        },
        {
          title: "Usual for chronic, current for seasonal",
          body: "**Usual Principal Status** looks at the whole year, so it counts the **chronically** unemployed. The **current** weekly and daily measures look at the past week, so they catch seasonal and broken spells.",
        },
      ],
    },
  ],
};
