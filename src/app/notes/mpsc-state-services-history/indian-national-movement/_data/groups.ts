import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_INM_GROUPS_NOTE: SubtopicNote = {
  subtopicName: "Workers, Peasants, Women and Parties",
  title: "Workers, Peasants, Women and Parties",
  oneLineDefinition:
    "The Faizpur session, the peasant unions of Kerala, AITUC's war resolution, the Depression in the Bombay mills, the Zari conference, and the new parties of Nehru, Bose and M. N. Roy.",
  whyItMatters:
    "Nine questions in the bank. Two are about workers (AITUC's war resolution and the Depression in the Bombay mills), and three are about peasants and adivasis. Learn each organisation with its year and region, and each leader with his party.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsinmgr-workers",
      name: "Workers, peasants and Faizpur",
      intuition:
        "In the 1930s workers and peasants formed their own organisations (शेतकरी संघटना), and the Congress went to a village for the first time, at Faizpur in 1936.",
      definition:
        "- The **Faizpur session (1936)** was the first Congress session in a **rural area**. **Jawaharlal Nehru** presided, and **Dhanaji Nana Choudhari** and **Sane Guruji** helped organise it.\n" +
        "- The **Karshaka Sanghams** (peasant unions) came up from **1934** in **Malabar**, now in **Kerala**.\n" +
        "- In **1940** the **AITUC** resolved that India should not join a war that would bring neither freedom nor democracy and would do nothing for the workers.\n" +
        "- In the **Depression** of the 1930s, Bombay mill owners cut textile workers' wages by **30 to 50 percent**.\n" +
        "- On **23 May 1945**, at **Zari** in Umbargaon taluka, **Shamrao Parulekar** asked the adivasis to end forced labour (वेठबिगारी).",
      table: {
        columns: ["Event", "Fact"],
        rows: [
          { cells: ["Faizpur session, 1936", "Presided over by Jawaharlal Nehru"], pyqExampleId: "5484a38e-a552-4b6b-8056-765cd6fd4dd5" },
          { cells: ["Karshaka Sangham, 1934", "Kerala (Malabar)"], pyqExampleId: "94c196d1-2a56-4ca1-9dad-2ce2288d8482" },
          { cells: ["Anti-war resolution, 1940", "AITUC"], pyqExampleId: "fbe06288-c66e-47bc-a01c-924f178bbdd7" },
          { cells: ["Zari adivasi conference, 1945", "Shamrao Parulekar"], pyqExampleId: "462e8b95-b10a-4c12-bc3a-2606a79cd430" },
        ],
      },
      pyqExampleId: "5484a38e-a552-4b6b-8056-765cd6fd4dd5",
      selfCheckExample: {
        prompt: "Why is the Faizpur session of 1936 remembered in Congress history?",
        steps: [
          "Until 1936 every Congress session had met in a city.",
          "Faizpur, a village in Khandesh, was the first rural venue, and thousands of peasants came.",
        ],
        answer: "It was the first Congress session held in a village.",
      },
      practiceSet: [
        { prompt: "Which two Maharashtra workers helped organise the Faizpur session?", answer: "Dhanaji Nana Choudhari and Sane Guruji" },
        { prompt: "Which organisation passed the anti-war resolution of 1940 on behalf of the workers?", answer: "The All India Trade Union Congress (AITUC)" },
        { prompt: "By how much did Bombay mill owners cut textile wages in the Depression?", answer: "By 30 to 50 percent" },
      ],
      traps: [
        {
          title: "Faizpur was Nehru's session, not Shankarrao Deo's",
          body: "**Shankarrao Deo** was a leading Maharashtra Congressman, but the president at **Faizpur** was **Jawaharlal Nehru**. That is the statement that is not true.",
        },
        {
          title: "The Karshaka Sangham is Kerala",
          body: "The peasant unions of **1934** were in **Malabar (Kerala)**, not Andhra, Tamil Nadu or Bengal.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsinmgr-parties",
      name: "New parties and their leaders",
      intuition:
        "From 1928 new groups formed beside the Congress mainstream, each tied to one leader: ask who founded it and what it wanted.",
      definition:
        "- The **Independence for India League** was founded in **1928** by **Jawaharlal Nehru** and **Subhas Chandra Bose**, to press for complete independence.\n" +
        "- **M. N. Roy** founded the **Radical Democratic Party** in **1940**. He did not lead the Liberal Party.\n" +
        "- **C. R. Das's** four speeches of **1917** were published together as **India for Indians**.",
      table: {
        columns: ["Party or book", "Leader"],
        rows: [
          { cells: ["Independence for India League, 1928", "Jawaharlal Nehru and Subhas Bose"], pyqExampleId: "6341ca0d-efb4-4795-b475-dd913725b59e" },
          { cells: ["Radical Democratic Party, 1940", "M. N. Roy"], pyqExampleId: "7667367f-d03b-440d-9343-42e54d5291fa" },
          { cells: ["India for Indians (four speeches, 1917)", "C. R. Das"], pyqExampleId: "c0d7ee2b-2b13-421b-952e-f0480a5c0e97" },
        ],
      },
      pyqExampleId: "6341ca0d-efb4-4795-b475-dd913725b59e",
      selfCheckExample: {
        prompt: "What did the Independence for India League demand, and how did that differ from the Nehru Report of the same year?",
        steps: [
          "The Nehru Report of 1928 asked for Dominion Status.",
          "Jawaharlal Nehru and Subhas Bose formed the League in 1928 to demand complete independence instead.",
        ],
        answer: "Complete independence, where the Nehru Report asked only for Dominion Status.",
      },
      practiceSet: [
        { prompt: "Which party did M. N. Roy found in 1940?", answer: "The Radical Democratic Party" },
        { prompt: "Whose speeches of 1917 were published as India for Indians?", answer: "C. R. Das's" },
        { prompt: "Name the two founders of the Independence for India League.", answer: "Jawaharlal Nehru and Subhas Chandra Bose" },
      ],
      traps: [
        {
          title: "Roy's party was Radical Democratic",
          body: "**M. N. Roy** led the **Radical Democratic Party**. A sentence calling him leader of the **Liberal Party** is wrong.",
        },
        {
          title: "India for Indians, word for word",
          body: "The options swap the words: **Indians of India**, **India and Indians**, **Indians for India**. C. R. Das's book is **India for Indians**.",
        },
      ],
    },
  ],
};
