import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_MA_GOVERNMENT_NOTE: SubtopicNote = {
  subtopicName: "Maharashtra Government and Legislature",
  title: "Maharashtra Government and Legislature",
  oneLineDefinition:
    "Maharashtra's Governor, Chief Minister and Advocate General, the Collector and Police Patil in the district, and the Legislature's terms: adjournment, prorogation, dissolution and lapsed bills.",
  whyItMatters:
    "Ten questions in the bank: five on the state's executive, two on the district and three on the Legislature.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgmago-executive",
      name: "The state executive",
      intuition: "Three heads: the Governor is the constitutional head, the Chief Minister (मुख्यमंत्री) heads the government, the Chief Secretary heads the administration.",
      definition:
        "- The **Governor** serves five years but **at the pleasure of the President**: no security of tenure, and the Constitution lays down **no grounds** for removal.\n" +
        "- The **Chief Secretary**, not a plain Secretary, is the administrative head of the state.\n" +
        "- The **Advocate General** (महाधिवक्ता) of Maharashtra: office from **1 May 1960**, appointed under **Article 165**; **Birendra Saraf** held it in August 2025.\n" +
        "- **Vasantrao Naik** (1963 to 1975) was Maharashtra's longest-serving Chief Minister till September 2025.\n" +
        "- The **Maharashtra State Commission for Women** watches women's progress in the state and recommends; it does not run elections.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Not correct about the Governor", "The Constitution lays down grounds for removal"], pyqExampleId: "364a200b-4e2c-4a5d-80e6-0acb981778e9" },
          { cells: ["False: Governor constitutional head; CM head of government; Secretary administrative head", "The third"], pyqExampleId: "ada139cd-22e2-49a6-922b-1573fe017af1" },
          { cells: ["Advocate General: since 1 May 1960; Article 165; Birendra Saraf", "All three"], pyqExampleId: "3bd8a006-23d9-4142-8be1-1d85eeb1964b" },
          { cells: ["Longest-serving Chief Minister of Maharashtra", "Vasantrao Naik"], pyqExampleId: "e3bc947a-102f-4d12-b34d-146239d51b3e" },
        ],
      },
      pyqExampleId: "e3bc947a-102f-4d12-b34d-146239d51b3e",
      selfCheckExample: {
        prompt: "Which article provides for the Advocate General of a state?",
        steps: ["The Attorney General of India is Article 76.", "The state's law officer comes in the state executive part."],
        answer: "Article 165.",
      },
      practiceSet: [{ prompt: "Who is the administrative head of the state government?", answer: "The Chief Secretary" }],
      traps: [
        {
          title: "No grounds for removing a Governor",
          body: "The Constitution gives no grounds; the Governor simply holds office **at the President's pleasure**.",
        },
        {
          title: "Chief Secretary",
          body: "A Secretary heads a department. The **Chief Secretary** heads the whole administration.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgmago-district",
      name: "The district",
      intuition: "The Collector (जिल्हाधिकारी) wears every hat in the district.",
      definition:
        "- The **Collector** is the district's chief **administrative officer**, its **revenue officer**, the **District Magistrate**, the **District Election Officer** and the government's representative in the district.\n" +
        "- The village **Police Patil** is appointed by the **Collector**, as District Magistrate.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Duties of the Collector among the five listed", "All five"], pyqExampleId: "800be72a-af76-4c40-aff9-de0a5ff2da61" },
          { cells: ["Appoints the Police Patil", "Collector"], pyqExampleId: "06f93402-5dab-4ce9-8014-8c06186da441" },
        ],
      },
      pyqExampleId: "800be72a-af76-4c40-aff9-de0a5ff2da61",
      selfCheckExample: {
        prompt: "As which officer does the Collector run elections in the district?",
        steps: ["Each district has one officer for elections.", "The Collector holds that post too."],
        answer: "The District Election Officer.",
      },
      practiceSet: [{ prompt: "Who is the District Magistrate?", answer: "The Collector" }],
      traps: [
        {
          title: "Not the Tahsildar",
          body: "The Tahsildar works at the taluka level. The Police Patil is appointed by the **Collector**.",
        },
        {
          title: "All of them",
          body: "When the options list the Collector's roles, the answer is usually all of them: administration, revenue, magistracy, elections and representing the government.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgmago-legislature",
      name: "The Legislature's terms",
      intuition: "Adjournment pauses a sitting, prorogation ends a session, dissolution (विसर्जन) ends the House.",
      definition:
        "- **Adjournment**: a break in the business of a sitting. **Prorogation**: the **end of a session**. **Dissolution**: the **end of the Assembly** itself.\n" +
        "- **Legislative Council** (विधान परिषद): about **five-sixths** of members elected indirectly, about **one-sixth nominated by the Governor**; courts cannot question the Governor's nomination.\n" +
        "- **Article 196**: a pending bill does not lapse on **prorogation**. On **dissolution** of the Assembly, a bill pending in the Assembly, or passed by it and pending in the Council, lapses; a bill pending in the Council that the Assembly has not passed does not.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Incorrect: adjournment, prorogation, dissolution", "Prorogation means the end of the Assembly"], pyqExampleId: "587f225d-84f7-4d1a-b9a4-7179ac7d8f81" },
          { cells: ["Not correct about the Legislative Council", "Courts can question the Governor's nomination"], pyqExampleId: "fbdefbe4-10d0-4a59-96ad-5b0ad8e13e04" },
          { cells: ["Incorrect about bills lapsing in Maharashtra's Legislature", "None of these"], pyqExampleId: "8e086d76-0901-4488-8d72-ef3926f0768b" },
        ],
      },
      pyqExampleId: "8e086d76-0901-4488-8d72-ef3926f0768b",
      selfCheckExample: {
        prompt: "A bill introduced in the Council has not reached the Assembly when the Assembly is dissolved. Does it lapse?",
        steps: ["The Council is a permanent House.", "Only bills pending in, or passed by, the Assembly lapse."],
        answer: "No.",
      },
      practiceSet: [{ prompt: "What ends a session of the Assembly?", answer: "Prorogation" }],
      traps: [
        {
          title: "Prorogation is not dissolution",
          body: "Prorogation ends a **session**; the House lives on. Only **dissolution** ends the Assembly.",
        },
        {
          title: "Prorogation kills no bill",
          body: "Bills lapse only on **dissolution**, and only those pending in or passed by the Assembly.",
        },
      ],
    },
  ],
};
