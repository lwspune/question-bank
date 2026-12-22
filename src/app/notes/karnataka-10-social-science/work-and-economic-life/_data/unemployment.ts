import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_WE_UNEMPLOYMENT_NOTE: SubtopicNote = {
  subtopicName: "Labour Discrimination and Unemployment",
  title: "Labour Discrimination, Bonded Labour and Unemployment",
  oneLineDefinition:
    "Workers are often treated unfairly by gender, caste or age, as in unequal wages, child labour and bonded labour, and many who want work cannot find it, which is unemployment.",
  whyItMatters:
    "2 questions: why India faces unemployment (3 marks, 2024) and an MCQ in 2026 on who abolished bonded labour in Karnataka. Learn the causes as separate points and the names that go with each reform.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktxwe-discrimination",
      name: "Labour discrimination and bonded labour",
      intuition:
        "Two people dig the same field all day, and the woman is paid less than the man. A boy of ten is sent to a hotel kitchen instead of school. A labourer works for years for a landlord to repay a small loan that never ends. Each of these is discrimination against workers.",
      definition:
        "- **Labour discrimination** is unfair treatment of workers because of **gender, caste, age or religion**, in wages, jobs or working conditions.\n" +
        "- **Gender discrimination:** women are often paid **less than men for the same work**. The **Equal Remuneration Act, 1976** requires equal pay for equal work.\n" +
        "- **Child labour:** children made to work instead of going to school. **Article 24** of the Constitution forbids employing children below 14 in factories, mines and other dangerous work; the **Child Labour (Prohibition and Regulation) Act** came in **1986**.\n" +
        "- **Bonded labour:** a worker is forced to work for a landlord or lender to repay a debt, often for life and even across generations. In Karnataka it was called the **jeetha** system.\n" +
        "- **Article 23** forbids forced labour. The **Bonded Labour System (Abolition) Act** was passed in **1976**. In Karnataka, the government of Chief Minister **D. Devaraj Urs** abolished bonded labour in the 1970s.",
      table: {
        columns: ["Person", "Known for"],
        rows: [
          { cells: ["D. Devaraj Urs", "Chief Minister who abolished bonded labour in Karnataka"] },
          { cells: ["Prof. M. D. Nanjundaswamy", "Leader of the farmers' movement in Karnataka"] },
          { cells: ["Dr. Shivaram Karanth", "Writer and environmentalist"] },
          { cells: ["Baba Amte", "Social worker; the Narmada Bachao movement"] },
        ],
        caption: "Board 2026 asked, as a 1-mark MCQ, who abolished bonded labour in Karnataka. The other three names were its distractors.",
      },
      selfCheckExample: {
        prompt: "What is bonded labour, and which Article of the Constitution forbids forced labour?",
        steps: [
          "Bonded labour is work forced on a person to repay a debt, often for years.",
          "Forced labour is forbidden by Article 23.",
        ],
        answer: "Work forced on a debtor to repay a loan; Article 23",
      },
      practiceSet: [
        { prompt: "Which Act requires equal pay for men and women for equal work, and when was it passed?", answer: "The Equal Remuneration Act, 1976" },
        { prompt: "Below what age does Article 24 forbid children from working in factories and mines?", answer: "14 years" },
        { prompt: "What was bonded labour called in Karnataka?", answer: "The jeetha system" },
      ],
      pyqExampleId: "e318d63f-d373-416e-977d-8f92a1f0ab61",
      traps: [
        {
          title: "Picking a famous reformer instead of the Chief Minister",
          body: "Bonded labour in Karnataka was abolished by a government order, so the answer is the Chief Minister, D. Devaraj Urs (printed Ars in the paper). Nanjundaswamy, Karanth and Baba Amte led other movements.",
        },
        {
          title: "Thinking unequal pay is legal",
          body: "Paying a woman less than a man for the same work breaks the Equal Remuneration Act, 1976.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxwe-unemployment",
      name: "Unemployment: kinds and causes",
      intuition:
        "Unemployment is not only a young man with a degree sitting at home. It is also a farm worker idle for half the year, and five brothers doing work that two could do on a small plot. India has all of these.",
      definition:
        "- **Unemployment** is when people who are **willing and able to work** at the going wage **cannot find work**.\n" +
        "- **Seasonal unemployment:** farm workers have no work in some months of the year, because farming is seasonal.\n" +
        "- **Disguised unemployment:** more people work on a job than are needed; if some leave, output does not fall. It is common on family farms.\n" +
        "- **Educated unemployment:** educated people, even graduates, cannot find suitable jobs.\n" +
        "- **Causes in India:** fast **population growth**, so job seekers grow faster than jobs; **seasonal farming**; **slow growth of industry** and the use of **machines** in place of workers; an **education system that gives few job skills**; the **decline of cottage and small industries**; and a **lack of capital and training** for self-employment.",
      formula: {
        label: "The gap that makes unemployment",
        latex: "\\text{Unemployment} = \\text{People seeking work}-\\text{Jobs available}",
      },
      authoredExample: {
        prompt: "A family of six brothers grows ragi on a small plot that needs only three workers. Explain the kind of unemployment here and why it is hidden.",
        steps: [
          "All six appear to be working on the plot.",
          "The plot needs only three, so the other three add nothing to the harvest.",
          "If three brothers left, the crop would be the same, so three are in fact unemployed.",
        ],
        answer: "Disguised unemployment: three of the six brothers add nothing to output, but it is hidden because all seem busy",
      },
      selfCheckExample: {
        prompt: "In a district, 9,000 people are looking for work and only 6,500 jobs are on offer. How many people are left without work, and which cause of unemployment does this gap show?",
        steps: [
          "People left without work = 9,000 minus 6,500 = 2,500.",
          "Job seekers are growing faster than jobs, which is the result of fast population growth and slow growth of industry.",
        ],
        answer: "2,500 people; job seekers growing faster than the jobs available",
      },
      practiceSet: [
        { prompt: "What is seasonal unemployment?", answer: "Lack of work for some months of the year, as farm work is seasonal" },
        { prompt: "Name the kind of unemployment in which a graduate cannot find a suitable job.", answer: "Educated unemployment" },
        { prompt: "How does the use of machines add to unemployment?", answer: "Machines do the work of many people, so fewer workers are needed" },
      ],
      pyqExampleId: "d3f84fae-a31d-461e-b553-1c52b5a17492",
      traps: [
        {
          title: "Writing population as the only cause",
          body: "A 3-mark answer needs three or more causes: population growth, seasonal farming, slow industrial growth, machines, an education system with few job skills, and the decline of small industries.",
        },
        {
          title: "Calling disguised unemployment visible",
          body: "In disguised unemployment everyone seems to be working. It is hidden because the extra workers add nothing to output.",
        },
      ],
    },
  ],
};
