import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_SI_EMPLOYMENT_NOTE: SubtopicNote = {
  subtopicName: "Primary, Secondary and Tertiary Sectors in India",
  title: "Jobs in India's Three Sectors and MGNREGA",
  oneLineDefinition:
    "India's production has shifted to the service sector but its jobs have not, so many farm workers are underemployed; new jobs in villages and towns, and the MGNREGA guarantee of 100 days of rural work, are the answers.",
  whyItMatters:
    "5 questions. Three are on MGNREGA: true or false on the year it was passed (2023), the blank for its 100 days of work (2025) and a 3-mark answer on its objectives (2026). 2023 also asked the one-word name for people moving from villages to cities, and 2024 asked two ways to create jobs in urban areas.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxsi-underemployment",
      name: "Production moved, jobs did not: underemployment",
      intuition:
        "Picture five people sharing work that three could finish. All five look busy, yet two of them could leave and the farm would grow just as much. That hidden extra labour is underemployment.",
      definition:
        "- Over the forty years from 1973-74 to 2013-14, production grew in all three sectors but **grew the most in the tertiary sector**. By 2013-14 the tertiary sector had become the **largest producing sector**, taking the place of the primary sector.\n" +
        "- Jobs did not shift the same way. The **primary sector is still the largest employer**. Industrial output rose more than nine times but jobs in industry only about three times; service production rose 14 times but service jobs only about five times.\n" +
        "- So **more than half of India's workers are in the primary sector**, mainly agriculture, yet they produce only about one sixth of the GDP.\n" +
        "- **Underemployment:** people seem to be working, but all of them work less than they could. Because it is hidden, it is also called **disguised unemployment**. Removing the extra workers does not lower production.\n" +
        "- It is found in towns too: casual workers such as painters, plumbers and repair persons who do not find work every day.",
      formula: {
        label: "Disguised unemployment on a farm",
        latex: "\\text{disguised unemployed} = \\text{people working on it}{-}\\text{people actually needed}",
      },
      authoredExample: {
        prompt: "A family of six works full time on a small farm that needs only four people. How many are disguised unemployed, and what happens to the crop if they take jobs in a town?",
        steps: [
          "People working on the farm: 6.",
          "People the farm actually needs: 4.",
          "Disguised unemployed: 6 minus 4 = 2.",
          "If those 2 leave, the 4 who stay still do all the work, so the crop stays the same and the family earns extra wages.",
        ],
        answer: "2 people; the crop does not fall and the family's income rises",
      },
      selfCheckExample: {
        prompt: "Seven brothers work on a plot that three people can manage. How many could move to other work without the harvest falling?",
        steps: [
          "Working on the plot: 7. Actually needed: 3.",
          "Disguised unemployed: 7 minus 3 = 4.",
        ],
        answer: "4 brothers",
      },
      practiceSet: [
        { prompt: "What is another name for underemployment?", answer: "Disguised unemployment" },
        { prompt: "Which sector is still the largest employer in India?", answer: "The primary sector" },
        { prompt: "Which sector became the largest producing sector in India by 2013-14?", answer: "The tertiary (service) sector" },
      ],
      traps: [
        {
          title: "Calling underemployment being lazy",
          body: "Underemployed people work hard. The trouble is that the work is shared among more people than it needs, so each works below their full capacity.",
        },
        {
          title: "Thinking jobs followed production",
          body: "The tertiary sector produces the most, but the primary sector still employs the most people. Do not say most Indians now work in services.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxsi-more-jobs",
      name: "Ways to create more jobs in villages and towns",
      intuition:
        "When a village cannot give enough work, people leave for the city to look for it. Creating work where people already live, and helping the small units in towns grow, takes the pressure off.",
      definition:
        "- People who cannot find enough work in villages often move to towns and cities. This movement from rural areas to cities is **rural to urban migration**, and the growth of towns it brings is called **urbanisation**.\n" +
        "- The book's ways to create jobs fall into three groups: help farming itself (water, credit, roads and storage), put industries and services in **semi-rural areas**, and open jobs in services such as education, health and tourism.\n" +
        "- In **urban areas**, the unorganised workers are mostly in **small-scale industry**, construction, trade and transport. Small-scale industry needs the government's support to buy raw material and to sell its output; with it, these units can employ more people.",
      table: {
        columns: ["Where", "Way to create jobs", "Example from the book"],
        rows: [
          {
            cells: [
              "Villages",
              "Irrigation: a well, or a dam with canals",
              "A farmer can grow a second crop, such as wheat in the rabi season, and employ more family members",
            ],
          },
          {
            cells: [
              "Villages",
              "Cheap credit from banks",
              "Farmers buy seeds, fertilisers and pumpsets in time instead of borrowing from moneylenders at high interest",
            ],
          },
          {
            cells: [
              "Villages and towns",
              "Better rural roads, transport and storage",
              "Mini-trucks reach every farm, giving work in transport and trade",
            ],
          },
          {
            cells: [
              "Semi-rural areas",
              "Industries and services that process farm and forest products",
              "A dal mill for pulses, a cold storage for potatoes and onions, a honey collection centre",
            ],
          },
          {
            cells: [
              "Towns and cities",
              "Support small-scale industry with raw material and marketing",
              "Small units and workshops can grow and take on more workers",
            ],
            noteAmber: "Board 2024 asked two ways to generate employment in urban areas.",
            pyqExampleId: "4ac0a0d8-6979-4416-a62e-e265b08cb7df",
          },
          {
            cells: [
              "Everywhere",
              "More schools and health services",
              "Nearly 20 lakh jobs could be created in education alone; rural areas need more doctors and nurses",
            ],
          },
          {
            cells: [
              "Every region",
              "Tourism, regional crafts and new services like IT",
              "Improving tourism could give extra work to more than 35 lakh people every year",
            ],
          },
        ],
        caption: "For a 2-mark \"two ways\" answer, write two different ways, each with an example.",
      },
      selfCheckExample: {
        prompt: "Give two ways to create more jobs in rural areas.",
        steps: [
          "Irrigation: a well or canals let farmers grow a second crop, so more family members find work on the farm.",
          "Industries in semi-rural areas: a dal mill or a cold storage near the village employs local people.",
        ],
        answer: "Irrigation for a second crop, and setting up farm-based industries such as a dal mill or cold storage",
      },
      practiceSet: [
        { prompt: "What is the movement of people from villages to cities in search of work called?", answer: "Rural to urban migration (it leads to urbanisation)" },
        { prompt: "What two kinds of support does small-scale industry need from the government?", answer: "Help to buy raw material and to sell (market) its output" },
        { prompt: "Name one business that could be set up near forest villages.", answer: "A honey collection centre" },
      ],
      pyqExampleId: "4ac0a0d8-6979-4416-a62e-e265b08cb7df",
      traps: [
        {
          title: "Rural ways for an urban question",
          body: "If the question asks about urban areas, write ways that work in towns, such as supporting small-scale industry, trade, transport and new services. Irrigation is a village answer.",
        },
        {
          title: "Two ways that are really one",
          body: "\"Open factories\" and \"set up industries\" are the same way twice. Pick two different ways and give an example for each.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxsi-mgnrega",
      name: "MGNREGA 2005: the Right to Work",
      intuition:
        "Building dams and factories takes years. A family that has no work today needs help now. MGNREGA is that quick help: a promise in law that the government will give work in villages, or pay if it cannot.",
      definition:
        "- The central government made a law for the **Right to Work** in about 625 districts of India: the **Mahatma Gandhi National Rural Employment Guarantee Act 2005** (MGNREGA 2005).\n" +
        "- **Who:** everyone in rural areas who is able to work and needs work.\n" +
        "- **What:** **100 days of employment in a year**, guaranteed by the government.\n" +
        "- **If no work is given:** the government pays an **unemployment allowance**.\n" +
        "- **Which work first:** work that will help increase production from land in future.\n" +
        "- **Why it was needed:** the long-term ways of creating jobs take time, so a quick, short-term measure was needed against rural unemployment and underemployment.",
      table: {
        columns: ["Point", "What to write"],
        rows: [
          {
            cells: ["Full name", "Mahatma Gandhi National Rural Employment Guarantee Act"],
          },
          {
            cells: ["Year passed", "2005"],
            noteAmber: "Board 2023 asked true or false: MGNREGA was passed in 2005. True.",
            pyqExampleId: "71ef49c2-657c-4e26-b194-476953a85da8",
          },
          {
            cells: ["Days of work guaranteed", "100 days in a year"],
            noteAmber: "Board 2025 asked this as a blank.",
            pyqExampleId: "de4dba8d-1d71-46d2-bf35-729be73bdec5",
          },
          {
            cells: ["Where it applies", "Rural areas, in about 625 districts"],
          },
          {
            cells: ["If work is not given", "Unemployment allowance is paid"],
          },
          {
            cells: ["Work given preference", "Work that will increase production from land in future"],
          },
          {
            cells: ["Also called", "The Right to Work"],
          },
        ],
        caption: "An \"objectives\" answer of 3 marks needs three points: the guarantee of work, the allowance, and the kind of work preferred.",
      },
      selfCheckExample: {
        prompt: "Why is MGNREGA called the Right to Work?",
        steps: [
          "It is a law, not just a scheme, passed by the central government.",
          "Under it, rural people who are able to work and need work are guaranteed 100 days of work a year.",
          "If the government fails to give work, it must pay an unemployment allowance, so work becomes a right the people can claim.",
        ],
        answer: "Because the law guarantees work to rural people who need it, and pays an allowance if work is not given",
      },
      practiceSet: [
        { prompt: "What does the N in MGNREGA stand for?", answer: "National" },
        { prompt: "Under MGNREGA, what does the government pay if it cannot provide work?", answer: "An unemployment allowance" },
        { prompt: "MGNREGA guarantees work in which areas: rural or urban?", answer: "Rural areas" },
      ],
      pyqExampleId: "3c219172-a9ca-441a-88a7-81fef24d1e53",
      traps: [
        {
          title: "Wrong number of days",
          body: "The guarantee is 100 days of work in a year. Not 150, not 200, and not a whole year of work.",
        },
        {
          title: "Urban instead of rural",
          body: "The R in MGNREGA is Rural. The Act guarantees work in villages, not in cities.",
        },
        {
          title: "One point for a 3-mark answer",
          body: "\"It gives 100 days of work\" is one point. Add the unemployment allowance and the kind of work it prefers to reach three.",
        },
      ],
    },
  ],
};
