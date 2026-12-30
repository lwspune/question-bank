import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_SI_INDIA_NOTE: SubtopicNote = {
  subtopicName: "Primary, Secondary and Tertiary Sectors in India",
  title: "India's Sectors, Underemployment and Jobs",
  oneLineDefinition:
    "In India services now produce the most, but farming still employs the most people, which leaves many underemployed and calls for new jobs.",
  whyItMatters:
    "66 questions, the biggest part of the chapter, with 45 from board papers between 2023 and 2026. The board asks 3 and 5 mark answers on the tertiary sector, underemployment and ways to create work, and the 2026 papers asked long answers on MGNREGA.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxsi-shares",
      name: "Output shares, job shares and what each sector does",
      intuition:
        "Count rupees and services lead. Count workers and farming still leads.",
      definition:
        "- Between 1973-74 and 2013-14 production rose in all three sectors, most in the **tertiary** sector, which **replaced the primary sector** as the largest producer.\n" +
        "- Employment did not shift to match. The **primary sector is still the largest employer**.\n" +
        "- Industrial output rose more than nine times but industrial jobs only about three times. Service output rose 14 times, jobs about five times.\n" +
        "- **Primary** feeds the country and supplies raw materials; **secondary** adds value and makes tools, machines and fertilisers; **tertiary** serves and supports both.",
      table: {
        columns: ["Sector", "Share of GDP (2013-14)", "Share of employment (2017-18)"],
        rows: [
          {
            cells: ["Primary", "About 13 per cent", "About 44 per cent (71 per cent in 1977-78)"],
            noteAmber: "Board 2024 asked the primary sector's part in employment (5 marks).",
          },
          { cells: ["Secondary", "About 20 per cent", "About 25 per cent"] },
          { cells: ["Tertiary", "About 67 per cent", "About 31 per cent"] },
        ],
      },
      selfCheckExample: {
        prompt: "Factory output rose more than nine times while factory jobs rose about three times. What follows for workers leaving farms?",
        steps: [
          "Jobs grew much more slowly than output.",
          "So industry could not take in all those who needed work.",
        ],
        answer: "Many had to stay in farming or take low paid service work",
      },
      practiceSet: [
        { prompt: "Which sector was the largest producer in India in 1973-74?", answer: "Primary" },
        { prompt: "Which is the largest producer today, by the chapter's data?", answer: "Tertiary" },
        { prompt: "Which sector employs the most workers in India?", answer: "Primary" },
      ],
      pyqExampleId: "8dd74a52-dadf-4f7b-9933-bfc9cf166676",
      traps: [
        {
          title: "Largest producer equals largest employer",
          body: "Services produce the most but agriculture employs the most. Read which one the question asks.",
        },
        {
          title: "Production grew, so jobs grew as much",
          body: "Output in industry and services grew far faster than jobs in them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxsi-tertiary-rise",
      name: "Why the tertiary sector is growing",
      intuition:
        "More farms and factories need more trucks and banks, and richer families spend more on schools, hospitals and holidays.",
      definition:
        "- **Basic services** (hospitals, schools, post, police, courts, transport, banks, insurance) are needed; in a developing country the government must provide them.\n" +
        "- Growth of **agriculture and industry** raises demand for transport, trade and storage.\n" +
        "- **Rising incomes** bring demand for eating out, tourism, shopping, private hospitals and schools and training.\n" +
        "- **New IT services** have grown rapidly.\n" +
        "- Not all of it does well: a few skilled workers earn a lot, many small shopkeepers and repair persons barely manage.",
      authoredExample: {
        prompt: "A report says the service sector is booming, so every service worker is doing well. Is this right? (3 marks)",
        steps: [
          "No. Only a part of the sector is growing in importance.",
          "A limited number of skilled and educated workers, such as those in software firms, do well.",
          "A very large number, such as small shopkeepers and repair persons, barely earn a living.",
          "They do this work because no other work is available.",
        ],
        answer: "No: growth of the sector does not mean good earnings for all in it",
      },
      selfCheckExample: {
        prompt: "A town gets two new private schools and a travel agency. Which reason for the growth of services does this show?",
        steps: ["Both are services that people buy when they can afford more."],
        answer: "Rising income levels",
      },
      practiceSet: [
        { prompt: "Who has to take responsibility for basic services in a developing country?", answer: "The government" },
        { prompt: "Name two kinds of workers found in the service sector.", answer: "A few highly skilled workers and many low-earning ones such as repair persons" },
        { prompt: "Which services have become important because of new technology?", answer: "Those based on information and communication technology" },
      ],
      pyqExampleId: "6fe59591-e6a6-46bc-8baa-6df3fc730446",
      traps: [
        {
          title: "All service jobs are good jobs",
          body: "Only a part of the sector is growing in importance. Many service workers earn very little and have no better choice.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxsi-underemployment",
      name: "Underemployment or disguised unemployment",
      intuition:
        "Five people share the work that two could do. Everyone looks busy, but no one is fully employed.",
      definition:
        "- **Underemployment:** people appear to be working but work **less than their potential**.\n" +
        "- It is called **disguised** because it is hidden, unlike open unemployment.\n" +
        "- **Test:** if some workers leave and output does not fall, they were disguised unemployed.\n" +
        "- Laxmi's family of five all work a two hectare plot without irrigation, growing crops such as jowar and arhar.\n" +
        "- It happens in towns too: casual painters and plumbers who do not get work every day, street sellers who earn little.",
      authoredExample: {
        prompt: "Explain how underemployment can exist in a town, with an example. (3 marks)",
        steps: [
          "Casual workers such as painters and plumbers search for work each day.",
          "Many do not find work every day, so their skill is used only part of the time.",
          "A person pushing a cart may spend the whole day and still earn very little.",
          "They continue because better chances are not available.",
        ],
        answer: "Town workers can be busy or waiting and still be underemployed",
      },
      selfCheckExample: {
        prompt: "A graduate is looking for work and finds none. A farmer's son shares a tiny plot with five others. Which is open and which is disguised unemployment?",
        steps: [
          "The graduate has no job at all and is seen to be unemployed: open.",
          "The son appears busy but is not fully needed: disguised.",
        ],
        answer: "The graduate: open. The son: disguised",
      },
      practiceSet: [
        { prompt: "Why is underemployment called hidden?", answer: "Everyone appears to be working" },
        { prompt: "If three workers leave a farm and output is unchanged, what were they?", answer: "Disguised unemployed" },
        { prompt: "Name an urban example of underemployment.", answer: "A casual worker who does not find work every day" },
      ],
      pyqExampleId: "4e1096ac-9c07-45b7-ba9d-b242ed3a31d9",
      traps: [
        {
          title: "Saying they are idle",
          body: "Disguised unemployed people are not idle. Each is doing some work; the work is just divided among too many.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxsi-create-jobs",
      name: "Ways to create employment",
      intuition:
        "Give water, loans and roads, and farms need more hands. Put industries and services near villages and towns, and more people find work.",
      definition:
        "- In a long answer give **each measure with its effect**, and use local examples.\n" +
        "- The Planning Commission study: about **20 lakh** jobs can be made in education alone, and over **35 lakh** more each year if tourism improves.\n" +
        "- Government sets up or supports: dams, canals, roads, storage, cheap credit, schools, health centres.",
      table: {
        columns: ["Where", "Measure", "How it creates work"],
        rows: [
          {
            cells: ["Villages", "Wells, canals, dams", "A second crop, so more days of work"],
            noteAmber: "Board 2023 asked how more employment can be generated (3 marks).",
          },
          { cells: ["Villages", "Cheap bank credit", "Farmers buy seeds, fertiliser and pumps"] },
          {
            cells: ["Semi-rural areas", "Dal mills, cold storages, honey collection, food processing", "Jobs near home, outside farming"],
            noteAmber: "Board 2026 asked for three measures for rural areas (3 marks).",
          },
          { cells: ["Towns and cities", "Education, health, tourism, crafts, IT", "Teachers, nurses, guides, artisans"] },
        ],
      },
      selfCheckExample: {
        prompt: "A village grows many tomatoes that rot after harvest. Suggest one step that helps both income and jobs.",
        steps: [
          "Set up a small unit that processes tomatoes, or a cold storage.",
          "Farmers lose less and people get work in the unit.",
        ],
        answer: "A tomato processing unit (or cold storage)",
      },
      practiceSet: [
        { prompt: "How does a new canal reduce underemployment?", answer: "It allows another crop, so there is work for more of the family" },
        { prompt: "About how many jobs can the education sector create, by the study quoted in the chapter?", answer: "Nearly 20 lakh" },
        { prompt: "What do better rural roads do for farmers?", answer: "Mini trucks can reach, so crops get to market" },
      ],
      pyqExampleId: "9921a247-df95-43c5-b661-45d0c5ef76d2",
      traps: [
        {
          title: "Only naming schemes",
          body: "Say what each step does, for example that irrigation gives a second crop. A list of names earns less.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxsi-mgnrega",
      name: "MGNREGA 2005 and the right to work",
      intuition:
        "The law turns work into something a rural family can claim, and the government must answer if it cannot give it.",
      definition:
        "- **Mahatma Gandhi National Rural Employment Guarantee Act, 2005** implements the **Right to Work**.\n" +
        "- It covered about **625 districts**.\n" +
        "- Those in rural areas **able to work and in need of work** were guaranteed **100 days** a year.\n" +
        "- If the government fails, it pays an **unemployment allowance**.\n" +
        "- **Preference** goes to work that will raise production from the land.\n" +
        "- A 2025 law, the VB-G RAM G Act, raises the guarantee to **125 days**.",
      table: {
        columns: ["Feature", "What the Act says"],
        rows: [
          {
            cells: ["Who", "Rural people able to work and in need of work"],
            noteAmber: "Board 2025 asked which provision the Act makes (1 mark), and 2026 asked about the Right to Work (5 marks).",
          },
          { cells: ["How much", "100 days of employment in a year"] },
          { cells: ["If no work is given", "Unemployment allowance"] },
          { cells: ["Preferred work", "Work that raises production from land, such as wells and canals"] },
        ],
      },
      selfCheckExample: {
        prompt: "A rural worker asks for work under the Act and the government cannot give it. What must the government do?",
        steps: ["The Act makes work a right of the worker and a duty of the government.", "So it must pay an allowance."],
        answer: "Pay an unemployment allowance",
      },
      practiceSet: [
        { prompt: "For how many days a year did the 2005 Act guarantee work?", answer: "100 days" },
        { prompt: "In which areas of the country does the Act guarantee work?", answer: "Rural areas" },
        { prompt: "Give one kind of work that would get preference.", answer: "Digging a well or a canal" },
      ],
      pyqExampleId: "6d3abd56-0d11-4762-bb80-1840f9d4001a",
      traps: [
        {
          title: "Guaranteed to everyone everywhere",
          body: "The guarantee is for rural people who can and need to work, and for a limited number of days, not the whole year.",
        },
        {
          title: "Grain instead of wages",
          body: "The guarantee is employment, with an allowance when it is not given. It is not a scheme that hands out grain for work.",
        },
      ],
    },
  ],
};
