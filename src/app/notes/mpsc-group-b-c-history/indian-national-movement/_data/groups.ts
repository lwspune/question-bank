import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_INM_GROUPS_NOTE: SubtopicNote = {
  subtopicName: "Workers, Peasants, Women and Students",
  title: "Workers, Peasants, Women and Students",
  oneLineDefinition:
    "The first trade unions and the AITUC, peasant struggles from Nil Darpan to Bardoli, women's organisations, and the students and businessmen who backed the movement.",
  whyItMatters:
    "Thirteen questions in the bank. Eight are about workers and their unions, and two of those match the same four founders to their unions. Learn that match, then the AITUC's first session and the peasant leaders.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscginmgr-labour",
      name: "Trade unions and the AITUC",
      intuition:
        "Indian labour organised from Bombay's mills in 1890 to a national body, the All India Trade Union Congress, in 1920.",
      definition:
        "- **1890**: **Narayan Meghaji Lokhande**'s union of **Bombay mill workers**; he put their problems before the public in **Deenbandhu**.\n" +
        "- **1918**: **B. P. Wadia** founded the **Madras Labour Union**; **Gandhi** founded the **Ahmedabad Textile Labour Association**.\n" +
        "- **1920**: the **All India Trade Union Congress (AITUC)**. Its first session met in **Bombay** on **31 October 1920** under **Lala Lajpat Rai**, its **first president**; **Motilal Nehru**, **Avantikabai Gokhale** and **Vitthalbhai Patel** were there, **Gandhi was not**.\n" +
        "- Nehru and **V. V. Giri** supported the strike at the **Kharagpur** locomotive workshop.\n" +
        "- Middle-class women **visited the workers' lines**; **Lady Nilkanth** worked for **health services for women labourers**.",
      table: {
        columns: ["Union", "Year", "Founder"],
        rows: [
          { cells: ["Bombay mill workers' union", "1890", "N. M. Lokhande"], pyqExampleId: "a7102cb4-96cc-4620-ab65-50b3d66c72be" },
          { cells: ["Madras Labour Union", "1918", "B. P. Wadia"], pyqExampleId: "0c22a4b1-c069-4c7a-901b-87fff7617ed8" },
          { cells: ["Ahmedabad Textile Labour Association", "1918", "Mahatma Gandhi"] },
          { cells: ["AITUC", "1920", "Lala Lajpat Rai, first president"], pyqExampleId: "ff809546-aa7a-4e5e-b678-609d19847e8a" },
        ],
      },
      pyqExampleId: "a7102cb4-96cc-4620-ab65-50b3d66c72be",
      selfCheckExample: {
        prompt: "Which leader was not present at the first AITUC session in 1920: Motilal Nehru, Avantikabai Gokhale, Gandhi or Vitthalbhai Patel?",
        steps: [
          "The first session met in Bombay on 31 October 1920 under Lala Lajpat Rai.",
          "Motilal Nehru, Avantikabai Gokhale and Vitthalbhai Patel attended; Gandhi did not.",
        ],
        answer: "Mahatma Gandhi.",
      },
      practiceSet: [
        { prompt: "Who was the first president of the AITUC?", answer: "Lala Lajpat Rai" },
        { prompt: "Who founded the Madras Labour Union in 1918?", answer: "B. P. Wadia" },
        { prompt: "Which two leaders supported the strike at the Kharagpur workshop?", answer: "Jawaharlal Nehru and V. V. Giri" },
      ],
      traps: [
        {
          title: "Lajpat Rai, not Tilak or Dange",
          body: "The **first president** of the **AITUC (1920)** was **Lala Lajpat Rai**. Tilak died that year; Dange came later.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscginmgr-peasants",
      name: "Peasant struggles",
      intuition:
        "Each peasant struggle has one leader or one writer. MPSC matches them as pairs.",
      definition:
        "- **Dinabandhu Mitra** wrote the play **Nil Darpan** about the indigo farmers.\n" +
        "- **Baba Ramchandra** led the farmers of **Ayodhya (Awadh)**.\n" +
        "- **Sardar Vallabhbhai Patel** led the **Bardoli satyagraha** (1928).\n" +
        "- **Senapati Bapat** led the **Mulshi satyagraha**.\n" +
        "- The milk farmers of **Kaira (Kheda)**, cheated by milk traders, turned to **Sardar Patel**, who came from that district.",
      table: {
        columns: ["Person", "Struggle"],
        rows: [
          { cells: ["Dinabandhu Mitra", "Nil Darpan"] },
          { cells: ["Baba Ramchandra", "Ayodhya farmers"] },
          { cells: ["Sardar Patel", "Bardoli satyagraha; Kaira milk farmers"], pyqExampleId: "4adfcd9d-d064-49a6-94c1-bc55983d5e4a" },
          { cells: ["Senapati Bapat", "Mulshi satyagraha"], pyqExampleId: "58f39436-02ea-4e79-a117-f26d033d44c7" },
        ],
      },
      pyqExampleId: "58f39436-02ea-4e79-a117-f26d033d44c7",
      selfCheckExample: {
        prompt: "Which nationalist leader did the milk farmers of Kaira turn to, and why him?",
        steps: [
          "The farmers of Kaira (Kheda) supplied milk to Bombay and were cheated by traders.",
          "They went to Sardar Patel, who came from their district.",
        ],
        answer: "Sardar Vallabhbhai Patel, a leader from Kaira itself.",
      },
      practiceSet: [
        { prompt: "Who wrote the play Nil Darpan?", answer: "Dinabandhu Mitra" },
        { prompt: "Who led the Bardoli satyagraha?", answer: "Sardar Vallabhbhai Patel" },
        { prompt: "Who led the farmers of Ayodhya?", answer: "Baba Ramchandra" },
      ],
      traps: [
        {
          title: "Patel, not Verghese Kurien",
          body: "**Verghese Kurien** built Amul later. The **nationalist leader** the Kaira farmers approached was **Sardar Patel**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscginmgr-women",
      name: "Women, students and businessmen",
      intuition:
        "The movement drew in women's organisations, students' conferences and Indian capitalists, some of whom helped without ever joining the Congress.",
      definition:
        "- Women's organisations and founders: **Annie Besant**, the **Women's Indian Association** (1917); **Margaret Cousins**, the **All India Women's Conference** (1927); **Meherbai Tata**, the **National Council of Women in India**; **Sarala Devi Chaudhurani**, the **Bharat Stree Mahamandal**.\n" +
        "- **Jawaharlal Nehru** presided over the first **All Bengal Students' Conference** (1928).\n" +
        "- **G. D. Birla** and **Walchand Hirachand** did **not join the Congress** but gave money and help; **Jamnalal Bajaj** joined it.",
      table: {
        columns: ["Person", "Link"],
        rows: [
          { cells: ["Margaret Cousins", "All India Women's Conference"], pyqExampleId: "96e2d343-1392-4124-94be-a5ca61c13890" },
          { cells: ["Annie Besant", "Women's Indian Association"] },
          { cells: ["Jawaharlal Nehru", "First All Bengal Students' Conference, 1928"], pyqExampleId: "6c800b79-0baa-4f2f-9014-65a330f29846" },
          { cells: ["G. D. Birla, Walchand Hirachand", "Helped the movement without joining the Congress"], pyqExampleId: "130876bb-1749-4a60-bf22-42530002ab2d" },
        ],
      },
      pyqExampleId: "96e2d343-1392-4124-94be-a5ca61c13890",
      selfCheckExample: {
        prompt: "Which two businessmen helped the freedom movement without joining the Congress?",
        steps: [
          "Jamnalal Bajaj joined the Congress.",
          "G. D. Birla and Walchand Hirachand stayed outside it but gave money and help.",
        ],
        answer: "G. D. Birla and Walchand Hirachand.",
      },
      practiceSet: [
        { prompt: "Who founded the All India Women's Conference?", answer: "Margaret Cousins" },
        { prompt: "Who presided over the first All Bengal Students' Conference in 1928?", answer: "Jawaharlal Nehru" },
        { prompt: "Which organisation is linked with Sarala Devi Chaudhurani?", answer: "The Bharat Stree Mahamandal" },
      ],
      traps: [
        {
          title: "Sarala Devi and the 'All India Women's Council'",
          body: "The wrong pair is **Sarala Devi Chaudhurani with an All India Women's Council**. Her body was the **Bharat Stree Mahamandal**.",
        },
      ],
    },
  ],
};
