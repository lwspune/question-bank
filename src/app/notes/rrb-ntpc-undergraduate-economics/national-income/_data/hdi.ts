import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_XNI_HDI_NOTE: SubtopicNote = {
  subtopicName: "Human Development Indicators",
  title: "Human Development Indicators",
  oneLineDefinition:
    "The Human Development Index and its three dimensions, the Gender Inequality Index, Amartya Sen's capability approach, the energy goal among the SDGs, the Gross Enrolment Ratio, and how policy narrows development gaps.",
  whyItMatters:
    "Nine questions in the bank, three from the shifts of May 2026 and six from June, and all nine EASY. Three are on the HDI alone (its parts and its 0 to 1 scale), so that table is the first thing to learn. Two more ask which policy narrows a development gap, and those fall to one test: strike out every option that leaves some group or region behind.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rruxnihd-hdi",
      name: "The Human Development Index",
      intuition:
        "Income alone does not show how well people live. A country can be rich and still have short lives or empty schools. The HDI puts health, knowledge and income into one score so countries can be compared on all three.",
      definition:
        "The **Human Development Index (HDI)**:\n" +
        "- is published by the **UNDP** in its **Human Development Report**, first in **1990**, built by **Mahbub ul Haq** with **Amartya Sen**;\n" +
        "- has **three dimensions**: a long and healthy life (**life expectancy at birth**), knowledge (**mean and expected years of schooling**), and a decent standard of living (**GNI per capita**);\n" +
        "- gives every country a score from **0 to 1**; the higher the score, the better.\n\n" +
        "Not in the HDI: the poverty rate, inflation, unemployment, foreign exchange reserves, trade.",
      table: {
        columns: ["Dimension", "Indicator"],
        rows: [
          { cells: ["Long and healthy life", "Life expectancy at birth"], pyqExampleId: "d39a5873-d68b-444c-a0fa-bb265e8a17ba" },
          { cells: ["Knowledge", "Mean and expected years of schooling"] },
          { cells: ["Decent standard of living", "GNI per capita"], pyqExampleId: "3208debc-5d98-466e-9de0-9d8ce52a1b01" },
          { cells: ["Score range", "0 to 1"], pyqExampleId: "8bcd610b-8d2b-456b-baa6-f39952411612" },
        ],
      },
      pyqExampleId: "d39a5873-d68b-444c-a0fa-bb265e8a17ba",
      selfCheckExample: {
        prompt: "A report says a country's literacy and schooling rose while its life expectancy and income stayed the same. Which HDI dimension moved?",
        steps: [
          "Schooling feeds the knowledge dimension.",
          "Life expectancy (health) and GNI per capita (living standard) did not change.",
        ],
        answer: "Knowledge.",
      },
      practiceSet: [
        { prompt: "Which UN body publishes the Human Development Index?", answer: "The UNDP" },
        { prompt: "In which year did the first Human Development Report appear?", answer: "1990" },
        { prompt: "Which income measure does the HDI use?", answer: "GNI per capita" },
      ],
      traps: [
        {
          title: "The poverty rate is not an HDI part",
          body: "The HDI has only **health, education and income**. A poverty line ratio belongs to poverty measures such as the MPI, not to the HDI.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruxnihd-others",
      name: "GII, capabilities, SDGs and enrolment",
      intuition:
        "Around the HDI sit other measures and ideas: one for the gap between women and men, one philosophy of what development is, a set of world goals, and a plain count of children in school.",
      definition:
        "The names asked:\n" +
        "- **GII = Gender Inequality Index**, in UNDP's Human Development Report since **2010**. It measures the women-men gap in **reproductive health, empowerment and the labour market**. Here **0 means equal**, so a lower score is better.\n" +
        "- **Capability approach**: development means widening people's **freedoms** to live as they value. First proposed by **Amartya Sen** (Development as Freedom, 1999); **Martha Nussbaum** later extended it.\n" +
        "- **Sustainable Development Goals**: **17** goals adopted by the UN in **2015**, for **2030**. Goal 4 is quality education, Goal 5 gender equality, **Goal 7 affordable and clean energy**, Goal 9 industry, innovation and infrastructure, Goal 13 climate action.\n" +
        "- **Gross Enrolment Ratio (GER)**: everyone enrolled at a level of **education**, of any age, as a share of the official age group for that level. It can pass 100%.",
      table: {
        columns: ["Name", "What it is"],
        rows: [
          { cells: ["GII", "Gender Inequality Index, UNDP, since 2010"], pyqExampleId: "cdd1446d-c69c-4f2b-b63a-8b41e5fb6b68" },
          { cells: ["Capability approach", "Amartya Sen, development as freedom"], pyqExampleId: "5733137c-011d-4c87-b595-100e869fd1bc" },
          { cells: ["SDG 7", "Affordable and clean energy for all"], pyqExampleId: "b4361fc0-7f9a-4225-b593-e1da8c44876b" },
          { cells: ["SDG 13", "Climate action"] },
          { cells: ["Gross Enrolment Ratio", "An education indicator"], pyqExampleId: "90436b75-53e9-43bc-afe5-13f49aefaf3c" },
        ],
      },
      pyqExampleId: "b4361fc0-7f9a-4225-b593-e1da8c44876b",
      selfCheckExample: {
        prompt: "Which Sustainable Development Goal is about gender equality, and how many goals are there in all?",
        steps: [
          "The UN adopted 17 goals in 2015.",
          "Gender equality is Goal 5.",
        ],
        answer: "Goal 5, out of 17 goals.",
      },
      practiceSet: [
        { prompt: "What does the letter G stand for in GII?", answer: "Gender" },
        { prompt: "On a GII scale, does a score of 0 mean full equality or full inequality?", answer: "Full equality" },
        { prompt: "Who first proposed the capability approach to development?", answer: "Amartya Sen" },
        { prompt: "To which sector does the Gross Enrolment Ratio belong?", answer: "Education" },
      ],
      traps: [
        {
          title: "Low GII is good, high HDI is good",
          body: "On the **HDI** a higher score is better. On the **GII** a lower score is better, because it measures **inequality**.",
        },
        {
          title: "Goal 9 is infrastructure, Goal 7 is energy",
          body: "Energy access for all is **SDG 7**. **SDG 9** is industry, innovation and infrastructure, the usual decoy.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruxnihd-gaps",
      name: "Closing development gaps",
      intuition:
        "Some questions ask which policy best spreads development to a lagging region or group. They are not about a fact to recall; they test whether you can spot the option that includes people rather than leaves them out.",
      definition:
        "The test, in order:\n" +
        "1. Strike out any option that **concentrates** effort in capitals or cities.\n" +
        "2. Strike out any option that **cuts** spending, or **limits** a group's chances (women, rural people, a backward region).\n" +
        "3. Of what is left, choose the one that is **targeted**: policies and money suited to the region or group, such as **region-specific planning** or **vocational training for rural women**.\n\n" +
        "Why it works: development gaps close only when the group that is behind gets more, and gets what fits its needs.",
      authoredExample: {
        prompt:
          "Which step would best raise school results in a district far behind the state average? (a) Build all new colleges in the state capital (b) Cut the district's teacher posts to save money (c) Give the district extra teachers and a plan built for its own needs (d) Move its pupils to city schools only",
        steps: [
          "Step 1: (a) and (d) concentrate effort in the city, so strike them out.",
          "Step 2: (b) cuts spending on the district, so strike it out.",
          "Step 3: (c) is targeted at the district and adds resources, so it closes the gap.",
        ],
        answer: "(c) Extra teachers and a plan built for the district's needs.",
      },
      pyqExampleId: "00423d1f-d761-43b3-9384-d61b1afa9a16",
      selfCheckExample: {
        prompt:
          "Which step best improves health care in a backward hill area: closing its health centres, sending all patients to the capital, or opening health centres there with staff trained for local needs?",
        steps: [
          "Closing centres cuts resources and sending patients to the capital concentrates care, so both widen the gap.",
          "Opening local centres with suited staff adds targeted resources.",
        ],
        answer: "Opening health centres there with staff trained for local needs.",
      },
      practiceSet: [
        { prompt: "Does putting all development money into a country's capital narrow or widen regional gaps?", answer: "It widens them" },
        { prompt: "What kind of training most helps rural women raise their income and voice?", answer: "Gender-specific vocational training and education" },
        { prompt: "Name the three steps of the development-gap test.", answer: "Strike out concentration, strike out cuts or limits, choose the targeted option" },
      ],
      traps: [
        {
          title: "Equal is not the same as targeted",
          body: "Spreading money evenly does not close a gap; the region that is behind needs **more** and needs it **suited to its needs**. Choose the targeted option.",
        },
      ],
    },
  ],
};
