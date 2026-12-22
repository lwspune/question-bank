import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_EN_SUPPORT_NOTE: SubtopicNote = {
  subtopicName: "Self Employment and Support Institutions",
  title: "Self-Employment and the Institutions that Support Entrepreneurs",
  oneLineDefinition:
    "Self-employment means running your own work instead of working for a wage, and government bodies such as the District Industries Centres, SIDBI, NABARD and the KSFC help small entrepreneurs with guidance, training and loans.",
  whyItMatters:
    "1 question so far: a 1-mark question in 2026 on the year the District Industries Centres were set up (1978). Learn each support institution with its full name, year and work.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktxen-selfemploy",
      name: "Self-employment",
      intuition:
        "A girl who learns mobile phone repair can wait years for a factory job, or open a small repair stall near the bus stand. With the stall she is her own employer. That is self-employment, and it is how many small entrepreneurs begin.",
      definition:
        "- **Self-employment** means a person **works for himself or herself**, running their own small unit or trade, instead of working for someone else for a wage or salary.\n" +
        "- Examples: a tailoring shop, a beauty parlour, a mobile repair stall, a dairy, a small bakery.\n" +
        "- It **reduces unemployment**, uses the person's own **skills**, and often grows into a bigger enterprise that **employs others**.\n" +
        "- A self-employed person usually needs **training, a little capital and guidance**. This is why support institutions exist.",
      formula: {
        label: "From a skill to a small enterprise",
        latex: "\\text{Skill} + \\text{Training} + \\text{Small loan} \\rightarrow \\text{Self-employment} \\rightarrow \\text{Jobs for others}",
      },
      authoredExample: {
        prompt: "Give two ways in which self-employment helps a country with many unemployed youth.",
        steps: [
          "Each self-employed person creates a job for himself or herself, so the number of unemployed falls.",
          "A unit that grows hires helpers and workers, creating more jobs.",
        ],
        answer: "It gives the person work and, as the unit grows, gives jobs to others too",
      },
      selfCheckExample: {
        prompt: "Which of these people is self-employed: a bank clerk, a woman running her own beauty parlour, a factory worker? Give a reason.",
        steps: [
          "The bank clerk and the factory worker work for an employer and earn a salary or wage.",
          "The woman runs her own unit and works for herself.",
        ],
        answer: "The woman running her own beauty parlour, because she works for herself, not for a wage",
      },
      practiceSet: [
        { prompt: "What is self-employment?", answer: "Working for oneself in one's own unit or trade instead of for a wage or salary" },
        { prompt: "Name two things a person usually needs to become self-employed.", answer: "Training and a little capital (also guidance)" },
      ],
      traps: [
        {
          title: "Calling a salaried job self-employment",
          body: "A person paid a salary by an employer is employed, not self-employed. The self-employed person owns and runs the work.",
        },
        {
          title: "Thinking self-employment needs a lot of money",
          body: "Most self-employment starts small: a skill, some training and a small loan are often enough. The unit can grow later.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxen-institutions",
      name: "Institutions that support entrepreneurs",
      intuition:
        "A new entrepreneur in a small town does not know where to register, which machine to buy or which bank will lend. Instead of running from office to office, she can go to one centre in her own district. Such bodies exist to make starting a business easier.",
      definition:
        "- **District Industries Centres (DICs)** were set up by the Government of India in **1978**, one in every district. They are a **single point of help** for small, tiny and village industries: choosing a project, registration, arranging loans through banks, raw materials, training and marketing.\n" +
        "- **SIDBI** (Small Industries Development Bank of India), **1990**: the main bank for financing and developing **small industries**.\n" +
        "- **NABARD** (National Bank for Agriculture and Rural Development), **1982**: credit for **agriculture, rural and cottage industries**.\n" +
        "- **KSFC** (Karnataka State Financial Corporation), **1959**: loans to small and medium industries in **Karnataka**.\n" +
        "- **RUDSETI** (Rural Development and Self Employment Training Institute), which began at **Ujire** in Karnataka, trains rural youth for self-employment.",
      table: {
        columns: ["Institution", "Set up", "What it does"],
        rows: [
          { cells: ["District Industries Centre (DIC)", "1978", "Single point of help for small industries in each district"] },
          { cells: ["NABARD", "1982", "Credit for agriculture and rural industries"] },
          { cells: ["SIDBI", "1990", "Finance for small industries"] },
          { cells: ["KSFC", "1959", "Loans to small and medium industries in Karnataka"] },
        ],
        caption: "Board 2026 asked the year the District Industries Centres were set up as a 1-mark question.",
      },
      selfCheckExample: {
        prompt: "A young woman in Tumakuru wants to start a small food processing unit. Which body in her district should she approach first, and what help can it give?",
        steps: [
          "Every district has a District Industries Centre for small industries.",
          "It helps her choose a project, register the unit, get a bank loan and find raw materials and training.",
        ],
        answer: "The District Industries Centre, which guides her and helps with registration, loans, raw materials and training",
      },
      practiceSet: [
        { prompt: "Write the full form of SIDBI.", answer: "Small Industries Development Bank of India" },
        { prompt: "Write the full form of NABARD, and the year it was set up.", answer: "National Bank for Agriculture and Rural Development, 1982" },
        { prompt: "Which institution gives loans to small and medium industries in Karnataka?", answer: "The Karnataka State Financial Corporation (KSFC)" },
      ],
      pyqExampleId: "a1615b11-8b8f-4b5f-bd05-c0aea587249d",
      traps: [
        {
          title: "Mixing up the years of DIC and SIDBI",
          body: "The District Industries Centres came first, before NABARD (1982) and SIDBI (1990). Keep the order: DIC, then NABARD, then SIDBI.",
        },
        {
          title: "Writing District Industrial Centre as a bank",
          body: "A DIC does not lend money itself. It guides the entrepreneur and arranges loans through banks and other bodies.",
        },
        {
          title: "Calling NABARD a bank for big industries",
          body: "NABARD serves agriculture and rural development, including rural and cottage industries. SIDBI is the bank for small industries.",
        },
      ],
    },
  ],
};
