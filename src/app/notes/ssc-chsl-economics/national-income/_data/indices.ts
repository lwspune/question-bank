import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_XNI_INDICES_NOTE: SubtopicNote = {
  subtopicName: "Indices, Employment and Human Development",
  title: "Indices, Employment and Human Development",
  oneLineDefinition:
    "Who publishes which index, the eight core industries, how India counts jobs and unemployment, and the measures of human development and inequality.",
  whyItMatters:
    "Eight questions in the bank, seven of them from the 2025 shifts. Four ask about an index (who makes it, when the first came out, which state topped it), one asks which industry is not a core industry, two ask about the labour survey and its weekly status, and one asks why skilled people leave India. Three of the four index questions point to NITI Aayog, so start from it when a state index is asked.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslxniix-publishers",
      name: "Who publishes which index",
      intuition:
        "Every index has a maker, and SSC offers other well-known makers as decoys. A simple sort settles most of them: an index that ranks Indian states is nearly always NITI Aayog's, and a world index belongs to a named world body.",
      definition:
        "**Indices that rank Indian states** (NITI Aayog):\n" +
        "- **SDG India Index**: first in **2018**.\n" +
        "- **India Innovation Index**: first in **2019**, with the Institute for Competitiveness.\n" +
        "- **Export Preparedness Index**: first in **August 2020**, with the Institute for Competitiveness. It ranks states and union territories on their readiness to export.\n" +
        "- **Fiscal Health Index**: first in **January 2025**, ranking 18 major states on their finances; **Odisha** came first.\n\n" +
        "**World indices and reports**:\n" +
        "- **Human Development Report** and **Human Development Index**: **UNDP**, since 1990.\n" +
        "- **Global Multidimensional Poverty Index**: UNDP with the Oxford Poverty and Human Development Initiative (OPHI), since 2010.\n" +
        "- **World Poverty Clock**: **World Data Lab**, a data organisation in Vienna. It estimates, in real time, how many people in each country live in extreme poverty.\n" +
        "- **World Development Report**: the **World Bank**. Its Doing Business report was stopped in 2021.\n" +
        "- **World Economic Outlook**: the **IMF**, twice a year.\n" +
        "- **Global Competitiveness Report**: the **World Economic Forum**.\n" +
        "- **Global Hunger Index**: **Concern Worldwide** and **Welthungerhilfe**.",
      table: {
        columns: ["Index or report", "Published by", "Remember"],
        rows: [
          { cells: ["SDG India Index", "NITI Aayog", "First in 2018"] },
          { cells: ["Export Preparedness Index", "NITI Aayog", "First in August 2020"], pyqExampleId: "696beee7-4423-4e45-ac25-6767b2cfad31" },
          { cells: ["Fiscal Health Index", "NITI Aayog", "First in January 2025, Odisha first"], pyqExampleId: "fcc399fa-871f-4e72-923e-ce2354ebc05f" },
          { cells: ["Human Development Index", "UNDP", "Since 1990"] },
          { cells: ["World Poverty Clock", "World Data Lab", "Real-time count of the extreme poor"], pyqExampleId: "8218c611-fd3a-4354-b8d0-df3a35d701af" },
          { cells: ["World Economic Outlook", "IMF", "Twice a year"] },
          { cells: ["Global Competitiveness Report", "World Economic Forum", "Ranks countries"] },
          { cells: ["Global Hunger Index", "Concern Worldwide and Welthungerhilfe", "Ranks hunger by country"] },
        ],
      },
      pyqExampleId: "8745eeca-82cd-4d99-95e0-03be7ea3fffb",
      selfCheckExample: {
        prompt: "Which body brings out the Human Development Report?",
        steps: ["It is a world report on people's lives, not on money or trade.", "It comes from the United Nations Development Programme."],
        answer: "UNDP",
      },
      practiceSet: [
        { prompt: "Which body publishes the World Economic Outlook?", answer: "The IMF" },
        { prompt: "Which body publishes the SDG India Index?", answer: "NITI Aayog" },
        { prompt: "Which organisation brings out the Global Competitiveness Report?", answer: "The World Economic Forum" },
        { prompt: "In which year did the World Bank stop its Doing Business report?", answer: "2021" },
        { prompt: "With which Oxford group does UNDP prepare the Global Multidimensional Poverty Index?", answer: "OPHI, the Oxford Poverty and Human Development Initiative" },
      ],
      traps: [
        {
          title: "The World Poverty Clock is not the World Bank's",
          body: "The World Bank, UNDP and the IMF all study poverty, but the **World Poverty Clock** is run by **World Data Lab**.",
        },
        {
          title: "The Export Preparedness Index began in 2020",
          body: "The first Export Preparedness Index came in **2020**. The year 2018 belongs to the first SDG India Index.",
        },
        {
          title: "HDI is UNDP's",
          body: "The Human Development Index is published by **UNDP**, not by the World Bank or the IMF.",
        },
        {
          title: "No ministry makes the Export Preparedness Index",
          body: "The Export Preparedness Index is **NITI Aayog's**. Commerce, electronics or foreign affairs ministries are decoys.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslxniix-core",
      name: "The eight core industries",
      intuition:
        "A few heavy industries feed almost every other one: fuel, power, steel, cement and fertiliser. India tracks their output every month as an early sign of how industry is doing.",
      definition:
        "The **Index of Eight Core Industries** is released every month by the **Office of the Economic Adviser, DPIIT** (the Department for Promotion of Industry and Internal Trade, called the Department of Industrial Policy and Promotion, DIPP, until 2019). Its base year is **2011-12**.\n\n" +
        "The eight are **coal, crude oil, natural gas, refinery products, fertilisers, steel, cement and electricity**. Together they make up **40.27%** of the weight of the **Index of Industrial Production** (IIP), which the **National Statistics Office** publishes.\n\n" +
        "Speed move: if an option is not fuel, power, steel, cement or fertiliser, it is not a core industry. Jute, textiles, aluminium and sugar are not on the list.",
      table: {
        columns: ["Core industry", "Weight in the index (%)"],
        rows: [
          { cells: ["Refinery products", "28.04"] },
          { cells: ["Electricity", "19.85"] },
          { cells: ["Steel", "17.92"] },
          { cells: ["Coal", "10.33"] },
          { cells: ["Crude oil", "8.98"] },
          { cells: ["Natural gas", "6.88"] },
          { cells: ["Cement", "5.37"] },
          { cells: ["Fertilisers", "2.63"] },
        ],
      },
      pyqExampleId: "d78dd91c-f0b0-4645-82df-b4658787e64f",
      selfCheckExample: {
        prompt: "Which of the eight core industries carries the largest weight in the index?",
        steps: ["Refinery products carry 28.04%, ahead of electricity at 19.85%."],
        answer: "Refinery products",
      },
      practiceSet: [
        { prompt: "Which office releases the Index of Eight Core Industries?", answer: "The Office of the Economic Adviser, DPIIT" },
        { prompt: "What is the base year of the Index of Eight Core Industries?", answer: "2011-12" },
        { prompt: "Which core industry has the smallest weight?", answer: "Fertilisers" },
        { prompt: "Which body publishes the Index of Industrial Production?", answer: "The National Statistics Office" },
        { prompt: "Is aluminium one of the eight core industries?", answer: "No" },
      ],
      traps: [
        {
          title: "Two different indices, two different makers",
          body: "The core industries index comes from the **Office of the Economic Adviser, DPIIT**. The wider Index of Industrial Production comes from the **National Statistics Office**.",
        },
        {
          title: "Natural gas is core, jute is not",
          body: "Crude oil and natural gas are both on the list. Jute, textiles and aluminium are large industries but **not** core industries.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslxniix-labour",
      name: "How India counts jobs and unemployment",
      intuition:
        "To count the unemployed you first have to decide who is in the labour force: the people who are working plus the people who want work and are looking for it. A student or a retired person is outside it. The survey then asks what each person did over a fixed look-back period.",
      definition:
        "**The survey**: the **Periodic Labour Force Survey** (PLFS), started in **2017** by the **National Sample Survey Office** (NSSO, now part of the National Statistics Office under the Ministry of Statistics and Programme Implementation). It gives quarterly figures for towns and yearly figures for the whole country, and monthly figures from 2025.\n\n" +
        "**Look-back periods**:\n" +
        "- **Usual status**: the **365 days** before the survey.\n" +
        "- **Current Weekly Status** (CWS): the **7 days** before the survey. A person who worked for at least one hour on any day of that week counts as employed.\n" +
        "- **Current daily status**: each day of the week, in half-day units.\n\n" +
        "**The three rates**: the labour force is the employed plus the unemployed.\n" +
        "- Labour force participation rate (LFPR) = labour force ÷ population × 100.\n" +
        "- Worker population ratio (WPR) = employed ÷ population × 100.\n" +
        "- Unemployment rate (UR) = unemployed ÷ **labour force** × 100.\n\n" +
        "**Kinds of unemployment**: **disguised** (more people on a job than it needs; taking some away does not cut output, common on family farms), **seasonal** (no work in the off season), **structural** (skills do not match the jobs on offer), **frictional** (between two jobs) and **cyclical** (in a slump).",
      formula: {
        label: "Labour rates",
        latex:
          "\\text{LF} = \\text{Employed} + \\text{Unemployed},\\quad \\text{UR} = \\frac{\\text{Unemployed}}{\\text{LF}} \\times 100,\\quad \\text{LFPR} = \\frac{\\text{LF}}{\\text{Population}} \\times 100",
        symbols: [
          { symbol: "LF", meaning: "Labour force" },
          { symbol: "UR", meaning: "Unemployment rate" },
          { symbol: "LFPR", meaning: "Labour force participation rate" },
        ],
      },
      authoredExample: {
        prompt:
          "In a town, 2,000 people are aged 15 or more. Of them 1,100 are working and 100 are looking for work; the rest are students, homemakers or retired. Find the labour force participation rate and the unemployment rate.",
        steps: [
          "Labour force = 1,100 + 100 = 1,200.",
          "LFPR = 1,200 ÷ 2,000 × 100 = 60%.",
          "UR = 100 ÷ 1,200 × 100 ≈ 8.3%. Divide by the labour force, not by 2,000.",
        ],
        answer: "LFPR 60%, unemployment rate about 8.3%",
      },
      pyqExampleId: "e1db91f8-a9ae-4707-bd1a-803eccb12c49",
      selfCheckExample: {
        prompt: "A district has 4,000 people aged 15 or more and an LFPR of 50%. If 1,850 of them are employed, what is the unemployment rate?",
        steps: ["Labour force = 50% of 4,000 = 2,000.", "Unemployed = 2,000 minus 1,850 = 150.", "UR = 150 ÷ 2,000 × 100 = 7.5%."],
        answer: "7.5%",
      },
      practiceSet: [
        { prompt: "The labour force is 500 and 40 of them are unemployed. What is the unemployment rate?", answer: "8%" },
        { prompt: "Which look-back period does the usual status use?", answer: "365 days" },
        { prompt: "Which ministry's statistics office runs the Periodic Labour Force Survey?", answer: "The Ministry of Statistics and Programme Implementation" },
        { prompt: "Five members of a family work a small farm that three could run with no loss of output. What kind of unemployment is this?", answer: "Disguised unemployment" },
        { prompt: "A worker with the right skills is out of work for two weeks while moving to a new job. What kind of unemployment is this?", answer: "Frictional unemployment" },
      ],
      traps: [
        {
          title: "Unemployment rate is over the labour force",
          body: "Divide the unemployed by the **labour force**, not by the whole population. Dividing by the population gives a smaller, wrong figure.",
        },
        {
          title: "Weekly status is 7 days, usual status 365",
          body: "Current Weekly Status looks back **7 days**. Usual status looks back a whole **year**. Neither has anything to do with rainfall or attendance.",
        },
        {
          title: "PLFS is the NSSO's, not the labour ministry's",
          body: "The Ministry of Labour and Employment uses the figures, but the **NSSO** (now in the National Statistics Office) runs the survey.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslxniix-human",
      name: "Human development, inequality and brain drain",
      intuition:
        "Income alone does not show how well people live. A long, healthy life and a good education matter too, and so does how evenly income is shared. When a country cannot offer its educated people good work, many of them leave.",
      definition:
        "- **Human Development Index** (HDI): UNDP, since **1990**, devised by **Mahbub ul Haq** with **Amartya Sen**. Three dimensions: a long and healthy life (life expectancy at birth), knowledge (mean and expected years of schooling) and a decent standard of living (gross national income per head at purchasing power parity). It runs from 0 to 1.\n" +
        "- **Lorenz curve**: plots the cumulative share of income against the cumulative share of people. The further it sags below the line of equality, the more unequal the country.\n" +
        "- **Gini coefficient**: one number from the Lorenz curve. **0 means perfect equality**, 1 means one person has everything.\n" +
        "- **Brain drain**: educated and skilled people (doctors, engineers, scientists) leaving to work in other countries. **Push** reasons at home: too few suitable jobs, low pay, and weak higher education and research facilities that send students abroad, many of whom stay. **Pull** reasons abroad: higher pay and better working conditions.",
      table: {
        columns: ["Measure or term", "What it shows", "Remember"],
        rows: [
          { cells: ["Human Development Index", "Health, education and income together", "UNDP, from 0 to 1"] },
          { cells: ["Lorenz curve", "How income is shared", "More sag, more inequality"] },
          { cells: ["Gini coefficient", "Inequality as one number", "0 equal, 1 fully unequal"] },
          { cells: ["Brain drain", "Skilled people leaving the country", "Few jobs at home, weak higher education"] },
        ],
      },
      pyqExampleId: "22e5decb-2522-42cc-91fc-bd32e37cbb23",
      selfCheckExample: {
        prompt: "Name the three dimensions of the Human Development Index.",
        steps: ["One is health, measured by life expectancy.", "One is knowledge, measured by years of schooling, and one is the standard of living, measured by income per head."],
        answer: "A long and healthy life, knowledge, and a decent standard of living",
      },
      practiceSet: [
        { prompt: "Which economist devised the Human Development Index with Amartya Sen?", answer: "Mahbub ul Haq" },
        { prompt: "What does a Gini coefficient of 0 mean?", answer: "Perfect equality of income" },
        { prompt: "Which curve plots the cumulative share of income against the cumulative share of people?", answer: "The Lorenz curve" },
        { prompt: "What is the emigration of a country's doctors, engineers and scientists to work abroad called?", answer: "Brain drain" },
      ],
      traps: [
        {
          title: "A Gini of 1 is the most unequal",
          body: "On the Gini coefficient **0** is perfect equality and **1** is complete inequality. A higher number is a worse spread.",
        },
        {
          title: "Brain drain has more than one cause",
          body: "Too few good jobs and weak higher education are **both** push causes. When a question lists both, both are correct.",
        },
      ],
    },
  ],
};
