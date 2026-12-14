import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_GS_RURAL_NOTE: SubtopicNote = {
  subtopicName: "Employment, Rural and Farm Schemes",
  title: "Employment, Rural and Farm Schemes",
  oneLineDefinition:
    "Employment guarantee from Maharashtra's scheme to MGNREGA, TRYSEM and the model-village scheme, and the farm, fisheries and water schemes with their dates and targets.",
  whyItMatters:
    "Ten questions in the bank: six on employment and village schemes, four on farm, fisheries and water schemes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscggsru-employment",
      name: "Employment and village schemes",
      intuition: "Employment guarantee (रोजगार हमी योजना) began in Maharashtra and became national law in 2005.",
      definition:
        "- Maharashtra's **Employment Guarantee Scheme** was the first to treat work as a **right**. The **Employment Guarantee Act 2005** (MGNREGA) guarantees **100 days** of work a year to **rural** households.\n" +
        "- MGNREGA's achievements: more **jobs**, higher **wages**, **financial inclusion** and **women's empowerment**.\n" +
        "- **TRYSEM** (training rural youth for self-employment) began on **15 August 1979**; the **NREP** began in **1980**, not 1990.\n" +
        "- **Sansad Adarsh Gram Yojana**: an MP adopts a village (not their own) of about **3,000 to 5,000** people in the plains; one by 2016, two more by 2019.\n" +
        "- Maharashtra's **Shyamaprasad Mukherjee Jan-Van Vikas Scheme** serves villages in **tiger-reserve buffer zones**: less conflict with wildlife and less dependence on forests.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Scheme that first treated work as a right", "Employment Guarantee Scheme (EGS)"], pyqExampleId: "fa40f4f4-9be1-4fa7-93c0-6bb787f9b41f" },
          { cells: ["MGNREGA's achievements", "Jobs, wages, financial inclusion, women's empowerment"], pyqExampleId: "2d587c3b-9a41-4043-b498-824fb13e69be" },
          { cells: ["TRYSEM from 15 August 1979; NREP from 1990", "Only the first"], pyqExampleId: "f1ba5b5b-7df2-436b-840f-d4c90315a816" },
          { cells: ["Not correct about Sansad Adarsh Gram Yojana", "Village population of 5,000 to 10,000"], pyqExampleId: "931c3988-95a1-4c32-ba60-26f7273570a3" },
          { cells: ["Not an aim of the Jan-Van Vikas Scheme", "Welfare of Scheduled Tribes"], pyqExampleId: "c82d7ea0-c745-4836-9fc5-c27c4a3ec937" },
        ],
      },
      pyqExampleId: "f1ba5b5b-7df2-436b-840f-d4c90315a816",
      selfCheckExample: {
        prompt: "How many days of work does MGNREGA guarantee to a rural household each year?",
        steps: ["The Act came in 2005.", "Its guarantee is a round number of days."],
        answer: "100 days.",
      },
      practiceSet: [{ prompt: "When did TRYSEM begin?", answer: "15 August 1979" }],
      traps: [
        {
          title: "Rural only",
          body: "MGNREGA guarantees work to **rural** households; a stem adding urban families misstates it.",
        },
        {
          title: "Tigers, not tribes",
          body: "The **Jan-Van Vikas Scheme** is about villages near tiger reserves, not tribal welfare as such.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscggsru-farm",
      name: "Farm, fisheries and water schemes",
      intuition: "Fix each scheme by its plan, its date or the one target it does not have.",
      definition:
        "- **National Food Security Mission**: **2007-08**, the **Eleventh Plan**.\n" +
        "- **National Water Policy 2002**: a framework for planning, integrated development and **groundwater management**; river linking was not one of its aims.\n" +
        "- **PM Dhan-Dhaanya Krishi Yojana**: approved by the Cabinet on **16 July 2025**, for **100** agri-districts (not 200).\n" +
        "- **PM Matsya Sampada Yojana**: fishers' security, sustainable fisheries and more output; a **fourfold** income rise is not one of its aims.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Plan in which the NFSM was formulated", "Eleventh"], pyqExampleId: "d8572dd6-2df5-4c32-8b1f-d969fb22ef7e" },
          { cells: ["Aims of the National Water Policy 2002", "Framework, integrated development, groundwater"], pyqExampleId: "b74ff086-f62d-4b99-98a1-755fe7d0f23a" },
          { cells: ["PMDDKY approved 16 July 2025; 200 districts", "Only the first"], pyqExampleId: "c0e346af-1e4d-4237-a18d-0e466e3ca50c" },
          { cells: ["Not an objective of PM Matsya Sampada Yojana", "Fourfold rise in fishers' income"], pyqExampleId: "ada1380f-8e20-42a0-8a55-b9b2b9b7667c" },
        ],
      },
      pyqExampleId: "c0e346af-1e4d-4237-a18d-0e466e3ca50c",
      selfCheckExample: {
        prompt: "In which Five Year Plan did the National Food Security Mission begin?",
        steps: ["It started in 2007-08.", "That was the first year of a plan running to 2012."],
        answer: "The Eleventh Plan.",
      },
      practiceSet: [{ prompt: "How many districts does PM Dhan-Dhaanya Krishi Yojana cover?", answer: "100" }],
      traps: [
        {
          title: "No river linking",
          body: "The **2002 water policy** did not set out to link northern and southern rivers.",
        },
        {
          title: "100, not 200",
          body: "**PMDDKY** covers **100** districts; the 200 figure makes the statement false.",
        },
      ],
    },
  ],
};
