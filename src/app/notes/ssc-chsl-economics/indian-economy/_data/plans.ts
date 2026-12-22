import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_XIE_PLANS_NOTE: SubtopicNote = {
  subtopicName: "Five Year Plans and Indian Planning",
  title: "Five Year Plans and Indian Planning",
  oneLineDefinition:
    "The Planning Commission and its four goals, the models behind the first two plans, the Third Plan's failure and the breaks between plans, and the later plans with their Prime Ministers and targets.",
  whyItMatters:
    "Eleven questions in the bank: four from the 2024 shifts and seven from the 2025 shifts, none of them hard. Two ask about the Planning Commission and its goals, three about the First and Second Plans and Mahalanobis, three about the Third Plan and the break after it, and three about the later plans. Most give one plan and ask its years, its model or its Prime Minister, so each table is worth learning row by row.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslxiepl-commission",
      name: "The Planning Commission and the goals of planning",
      intuition:
        "India had ideas about planning before 1950 but no body to carry them out. SSC asks three things about that body: when it began, who led it, and what the plans were meant to achieve.",
      definition:
        "The **Planning Commission** was set up on **15 March 1950** by a resolution of the Union Cabinet. The Constitution did not create it, and neither did an Act of Parliament.\n" +
        "- Its chairman was always the **Prime Minister**, so **Jawaharlal Nehru** led it first.\n" +
        "- The idea of fixed five-year plans came from the **Soviet Union**.\n" +
        "- **NITI Aayog** replaced it on **1 January 2015**.\n\n" +
        "The **four goals** of the plans, as NCERT lists them:\n" +
        "- **Growth**: a rise in the goods and services the country produces (its GDP).\n" +
        "- **Modernisation**: new technology, and a change in social outlook.\n" +
        "- **Self-reliance**: depending less on other countries, above all for food and aid.\n" +
        "- **Equity**: sharing the gains so that the poor also benefit.\n\n" +
        "Each plan chose which of the four to stress; no plan gave them equal weight.",
      table: {
        columns: ["Item", "Fact"],
        rows: [
          { cells: ["Set up", "15 March 1950, by a Cabinet resolution"], pyqExampleId: "003f89c0-ea30-4e71-bc6f-bf721830d067" },
          { cells: ["Chairman", "The Prime Minister, Nehru first"] },
          { cells: ["Idea taken from", "The Soviet Union"] },
          { cells: ["Replaced by", "NITI Aayog, 1 January 2015"] },
          { cells: ["Four goals", "Growth, modernisation, self-reliance, equity"] },
        ],
      },
      pyqExampleId: "618dcc3d-dcb7-4b4f-b10e-e2d2865fe248",
      selfCheckExample: {
        prompt: "A plan gives land to the tenants who till it, so that the poor share in the gains of growth. Which of the four goals of Indian planning does this serve?",
        steps: [
          "Growth is about output, modernisation about technology, self-reliance about depending less on other countries.",
          "Sharing the gains with the poor is equity.",
        ],
        answer: "Equity.",
      },
      practiceSet: [
        { prompt: "On what date was the Planning Commission of India set up?", answer: "15 March 1950" },
        { prompt: "Which body replaced the Planning Commission of India in 2015?", answer: "NITI Aayog" },
        { prompt: "Which goal of Indian planning means bringing in new technology?", answer: "Modernisation" },
      ],
      traps: [
        {
          title: "Not a constitutional body",
          body: "Calling the Planning Commission a **constitutional** or **statutory** body is wrong. It was set up by a **Cabinet resolution** in 1950.",
        },
        {
          title: "Foreign aid was never a goal",
          body: "A list of planning goals that includes **dependence on foreign aid** is wrong. The goal was **self-reliance**, which means needing less aid.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslxiepl-models",
      name: "The First and Second Plans",
      intuition:
        "The first two plans pulled in different directions. The First tried to feed a country hit by Partition; the Second tried to build the steel and machines that later industry would need. Each is remembered by the growth model behind it.",
      definition:
        "The **First Plan** (1951-56):\n" +
        "- Built on the **Harrod-Domar** model, which ties growth to how much a country **saves and invests**.\n" +
        "- Put **agriculture** first, with irrigation and power projects.\n\n" +
        "The **Second Plan** (1956-61):\n" +
        "- Drawn up by **P. C. Mahalanobis**, on the model that carries his name.\n" +
        "- Put **heavy and basic industry** first (steel, machines, power), so that India could make its own capital goods.\n" +
        "- Came with the **Industrial Policy Resolution of 1956**.\n" +
        "- In this plan, well-known economists from India and abroad were invited to advise on the country's development.\n\n" +
        "**P. C. Mahalanobis** (1893 to 1972) was a statistician. He founded the **Indian Statistical Institute** in Kolkata in **1931**, served on the Planning Commission, and is called the **architect of Indian planning**. He was never a minister and did not found the IIMs.",
      table: {
        columns: ["Name", "Remember it by"],
        rows: [
          { cells: ["First Plan, 1951-56", "Harrod-Domar model; agriculture first"], pyqExampleId: "3deb6559-7f31-48d1-b19f-fdb625593c5f" },
          { cells: ["Second Plan, 1956-61", "Mahalanobis model; heavy industry first"], pyqExampleId: "62dde5e9-1d04-44fc-934e-25ef778abb2d" },
          { cells: ["P. C. Mahalanobis", "Architect of Indian planning; founded the ISI"] },
          { cells: ["Industrial Policy Resolution", "1956, with the Second Plan"] },
        ],
      },
      pyqExampleId: "18908899-ea04-4bc1-9771-5bf1a9724816",
      selfCheckExample: {
        prompt: "Which Five Year Plan came with the Industrial Policy Resolution of 1956, and which sector did that plan put first?",
        steps: [
          "The 1956 resolution came in the plan that began in 1956, the Second.",
          "The Second Plan followed the Mahalanobis model, which put heavy industry first.",
        ],
        answer: "The Second Plan; heavy and basic industry.",
      },
      practiceSet: [
        { prompt: "On which growth model was the First Five Year Plan based?", answer: "The Harrod-Domar model" },
        { prompt: "Which institute did P. C. Mahalanobis found in 1931?", answer: "The Indian Statistical Institute, Kolkata" },
        { prompt: "Which sector did the First Five Year Plan put first?", answer: "Agriculture, with irrigation and power" },
      ],
      traps: [
        {
          title: "Harrod-Domar first, Mahalanobis second",
          body: "Linking the **First Plan** to the Mahalanobis model is wrong. The First Plan used the **Harrod-Domar** model; the **Second** used the **Mahalanobis** model.",
        },
        {
          title: "Mahalanobis was a statistician, not a minister",
          body: "Saying Mahalanobis was a **minister** or set up the **IIMs** is wrong. He founded the **Indian Statistical Institute** and served on the Planning Commission.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslxiepl-third",
      name: "The Third Plan and the Plan Holiday",
      intuition:
        "SSC asks about the Third Plan for what went wrong with it. Two wars and two bad monsoons broke it, and the gap that came after it has its own name.",
      definition:
        "The **Third Plan** (1961-66) aimed at a **self-reliant and self-generating** economy. It fell far short of its targets because of:\n" +
        "- the war with **China** in 1962,\n" +
        "- the war with **Pakistan** in **1965**,\n" +
        "- the severe **droughts** of 1965 and 1966.\n\n" +
        "Then came the **Plan Holiday** (**1966-69**): three **Annual Plans** in place of a five-year plan. So the **Fourth Plan** began only in **1969** and ran to 1974.\n\n" +
        "**Reading plan years**: India's financial year runs from 1 April to 31 March, so a plan written as 1961-62 to 1965-66 is the same plan as 1961-66.",
      table: {
        columns: ["Period", "What it was"],
        rows: [
          { cells: ["1961-66", "Third Plan, broken by wars and drought"], pyqExampleId: "22b6a7d3-c293-4af3-9d80-3ab7525d6c06" },
          { cells: ["1965", "War with Pakistan"] },
          { cells: ["1966-69", "Plan Holiday: three Annual Plans"] },
          { cells: ["1969-74", "Fourth Plan"], pyqExampleId: "a7caa594-77a8-4c6e-ba5e-23d2463a61f8" },
        ],
      },
      pyqExampleId: "6fdd0652-f94d-44c4-b4a9-1e430ab81836",
      selfCheckExample: {
        prompt: "How many Annual Plans ran between the Third and Fourth Five Year Plans, and in which years?",
        steps: [
          "The Third Plan ended in 1966 and the Fourth began in 1969.",
          "One Annual Plan a year filled the gap: 1966-67, 1967-68 and 1968-69.",
        ],
        answer: "Three: 1966-67, 1967-68 and 1968-69.",
      },
      practiceSet: [
        { prompt: "What name is given to the years 1966 to 1969, when no five-year plan ran in India?", answer: "The Plan Holiday" },
        { prompt: "In which year did India's Fourth Five Year Plan begin?", answer: "1969" },
        { prompt: "Which neighbour fought a war with India in 1965, during the Third Five Year Plan?", answer: "Pakistan" },
      ],
      traps: [
        {
          title: "The Fourth Plan did not follow straight on",
          body: "Writing the Fourth Plan as **1966-71** is wrong. Three Annual Plans came first, so the Fourth Plan ran **1969-74**.",
        },
        {
          title: "More than one cause",
          body: "Naming only the war with Pakistan, or only the drought, as the cause of the Third Plan's failure is wrong. The **wars** with China and Pakistan and the **droughts** together broke it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslxiepl-later",
      name: "From the Fourth Plan to the Twelfth",
      intuition:
        "From the Fourth Plan on, SSC asks a plan by its Prime Minister, its slogan or its growth target. A second break, in 1990-92, sits just before the plan that carried the 1991 reforms.",
      definition:
        "- **Fourth** (1969-74): growth with stability; Prime Minister **Indira Gandhi**.\n" +
        "- **Fifth** (1974-79): **Garibi Hatao** (remove poverty). The Janata government ended it a year early, in 1978.\n" +
        "- **Rolling Plan** (1978-80), under the Janata government of **Morarji Desai**.\n" +
        "- **Sixth** (1980-85) and **Seventh** (1985-90). **Rajiv Gandhi** was Prime Minister when the Seventh began.\n" +
        "- **Annual Plans** again before the Eighth, because changes of government at the Centre delayed it.\n" +
        "- **Eighth** (1992-97): began under **P. V. Narasimha Rao** (Prime Minister 1991 to 1996) and carried the 1991 reforms.\n" +
        "- **Ninth** (1997-2002) and **Tenth** (2002-07).\n" +
        "- **Eleventh** (2007-12): faster and more inclusive growth, target **9%** a year.\n" +
        "- **Twelfth** (2012-17): faster, more inclusive and sustainable growth, target **8%** a year. It was the **last** five-year plan.",
      table: {
        columns: ["Plan", "Years", "Remember it by"],
        rows: [
          { cells: ["Fifth", "1974-79", "Garibi Hatao; ended in 1978"] },
          { cells: ["Seventh", "1985-90", "Rajiv Gandhi, Prime Minister"] },
          { cells: ["Annual Plans", "1990-92", "The delay before the Eighth"] },
          { cells: ["Eighth", "1992-97", "P. V. Narasimha Rao; the 1991 reforms"], pyqExampleId: "03bcb7db-7944-4da6-bbd4-301a18c2ac7a" },
          { cells: ["Eleventh", "2007-12", "9% growth target"] },
          { cells: ["Twelfth", "2012-17", "8% growth target; the last plan"], pyqExampleId: "d433b700-3e8a-4682-b945-0e59beacb1f1" },
        ],
      },
      pyqExampleId: "1d80dc00-0018-4c7d-97b3-547f8e9330be",
      selfCheckExample: {
        prompt: "What was the yearly growth target of the Eleventh Five Year Plan, and was the Twelfth Plan's target higher or lower?",
        steps: [
          "The Eleventh Plan (2007-12) aimed at 9% a year.",
          "The Twelfth Plan (2012-17) aimed at 8% a year, so its target was lower.",
        ],
        answer: "9%; the Twelfth aimed lower, at 8%.",
      },
      practiceSet: [
        { prompt: "Which slogan is linked with the Fifth Five Year Plan?", answer: "Garibi Hatao" },
        { prompt: "Which was the last Five Year Plan of India?", answer: "The Twelfth (2012-17)" },
        { prompt: "Whose government ran the Rolling Plan of 1978-80?", answer: "The Janata government of Morarji Desai" },
      ],
      traps: [
        {
          title: "Two breaks, two sets of years",
          body: "Mixing up the two breaks is wrong. The **Plan Holiday** was **1966-69**, after the Third Plan; the later **Annual Plans** (1990-92) came after the Seventh.",
        },
        {
          title: "Eleventh 9%, Twelfth 8%",
          body: "Giving the Twelfth Plan a **9%** target is wrong. 9% was the Eleventh Plan's; the Twelfth's final target was **8%**.",
        },
        {
          title: "The Eighth Plan's Prime Minister",
          body: "Naming Indira Gandhi or Morarji Desai for the Eighth Plan is wrong. They led in the 1970s and early 1980s; the Eighth began in 1992 under **P. V. Narasimha Rao**.",
        },
      ],
    },
  ],
};
