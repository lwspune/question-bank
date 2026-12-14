import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IC_CHIEF_MINISTER_NOTE: SubtopicNote = {
  subtopicName: "Chief Minister and Advocate General",
  title: "Chief Minister and Advocate General",
  oneLineDefinition:
    "Articles 164 and 167 on the Chief Minister and the size of the ministry, and Article 165 on the Advocate General: who appoints him, his term, pay and rights.",
  whyItMatters:
    "Fourteen questions in the bank, nine of them on the Advocate General alone. Almost every one turns on Article 165 and the word Governor.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgiccm-ministers",
      name: "Chief Minister and the ministry",
      intuition: "The Governor appoints the Chief Minister (मुख्यमंत्री), the Chief Minister picks the rest, and the Assembly can remove them all.",
      definition:
        "- **Article 164**: the Governor appoints the **Chief Minister**, and other ministers **on his advice**. Ministers hold office **during the pleasure of the Governor**, and the Council is **collectively responsible to the Legislative Assembly**.\n" +
        "- The ministry, **including the Chief Minister**, may not be **more than 15 per cent** of the Assembly or **fewer than 12**.\n" +
        "- **Article 167**: the Chief Minister's **duties**: tell the Governor the Council's decisions and give him information he asks for. He is the channel between ministers and Governor.\n" +
        "- He can ask a minister to resign or **advise the Governor** to dismiss him; he cannot dismiss a minister himself.\n" +
        "- A person who is not a legislator can become Chief Minister.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Not correct about the state ministry", "Ministers hold office at the Chief Minister's pleasure"], pyqExampleId: "93f8c343-8468-48d1-a5d3-623d14534524" },
          { cells: ["Not correct about the Chief Minister", "He may dismiss a minister"], pyqExampleId: "d6030e51-4cca-4a2a-9c79-0ba08c89787e" },
          { cells: ["Provisions of Article 164", "Appointment, collective responsibility, 15 per cent limit"], pyqExampleId: "bd673310-6850-470d-9d9c-e4512f6d1aa3" },
          { cells: ["15 per cent and 12, both 'excluding the Chief Minister'", "Both false"], pyqExampleId: "313df2be-cb8a-4f87-b50b-cf7f2970c744" },
          { cells: ["Article on the duties of the Chief Minister", "Article 167"], pyqExampleId: "bc722fc0-8bf1-49d8-9b2a-ee73cd965949" },
        ],
      },
      pyqExampleId: "bd673310-6850-470d-9d9c-e4512f6d1aa3",
      selfCheckExample: {
        prompt: "Maharashtra's Assembly has 288 members. How many ministers can it have at most, Chief Minister included?",
        steps: ["15 per cent of 288 is 43.2.", "The cap cannot be crossed, so round down."],
        answer: "43.",
      },
      practiceSet: [{ prompt: "To whom is the state Council of Ministers collectively responsible?", answer: "The Legislative Assembly" }],
      traps: [
        {
          title: "Including the Chief Minister",
          body: "Both the 15 per cent cap and the minimum of 12 count the **Chief Minister in**. 'Excluding' makes the statement false.",
        },
        {
          title: "Pleasure of the Governor",
          body: "Ministers hold office at the **Governor's** pleasure, not the Chief Minister's, though in practice he acts on the Chief Minister's advice.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgiccm-advocate",
      name: "The Advocate General",
      intuition: "The Advocate General (महाधिवक्ता) is to a state what the Attorney General is to the Union; swap 'President' for 'Governor'.",
      definition:
        "- **Article 165**: each state has an Advocate General, **appointed by the Governor**.\n" +
        "- He must be **qualified to be a High Court judge**. He is the **first law officer** and **legal adviser** of the state.\n" +
        "- He holds office **during the pleasure of the Governor**; the Constitution gives **no fixed term**; his **pay is fixed by the Governor**; he resigns to the **Governor**.\n" +
        "- He may **speak and take part** in either House of the state legislature (Article 177) but **cannot vote**, and has the privileges of a member (Article 194).\n" +
        "- He may **not** take a case **against the state government**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Correct statement about the Advocate General", "He is the first law officer of a state"], pyqExampleId: "38943932-695b-4c68-80f2-c87d6dcdf597" },
          { cells: ["Not correct: Article 165; no term; pay fixed by the President; member's privileges", "Pay fixed by the President"], pyqExampleId: "567f14c4-d13d-4423-a932-95dfe302d0fd" },
          { cells: ["Submits his resignation to", "The Governor"], pyqExampleId: "cc7d9769-b92e-40c9-9fd6-4dca65b73345" },
          { cells: ["Qualified as HC judge; judge's privileges; judge's pay; five years", "Only the qualification"], pyqExampleId: "6105655a-4b4d-4fc6-ae4c-1865a94d3c37" },
          { cells: ["Pleasure of ministers; pay by legislature; may act against the state", "None of these"], pyqExampleId: "fb426b89-409f-4d49-9917-65c5b39bc178" },
          { cells: ["Article that gives each state an Advocate General", "Article 165"], pyqExampleId: "2687ca66-de3a-4d2f-b42e-cea84f613d36" },
          { cells: ["Not correct about the Advocate General", "Appointed by the President"], pyqExampleId: "2513ee1f-265f-4f43-b9d3-c0dbbe65196a" },
          { cells: ["Legal adviser to the state government under Article 165", "The Advocate General"], pyqExampleId: "63f1d7f0-2494-495a-b9ba-adaeed7b73a5" },
          { cells: ["Who appoints the Advocate General", "The Governor"], pyqExampleId: "9877b6a2-d0f4-4ed5-b94e-ae13ef9ac7fd" },
        ],
      },
      pyqExampleId: "6105655a-4b4d-4fc6-ae4c-1865a94d3c37",
      selfCheckExample: {
        prompt: "Who is the Union's counterpart of a state's Advocate General, and under which article?",
        steps: ["The state officer is under Article 165.", "The Union's chief law officer is appointed by the President."],
        answer: "The Attorney General, Article 76.",
      },
      practiceSet: [{ prompt: "Who fixes the Advocate General's remuneration?", answer: "The Governor" }],
      traps: [
        {
          title: "Governor, every time",
          body: "Appointed by, resigns to, paid as fixed by, serves at the pleasure of: the answer is always the **Governor**, never the President or the Council of Ministers.",
        },
        {
          title: "Speak, but not vote",
          body: "He can take part in the legislature's proceedings, but has **no vote**. A statement giving him a vote is false.",
        },
      ],
    },
  ],
};
