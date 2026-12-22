import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_FE_INDIA_NOTE: SubtopicNote = {
  subtopicName: "What Makes India a Federal Country",
  title: "What Makes India a Federal Country: Tiers, Lists and Courts",
  oneLineDefinition:
    "The Constitution calls India a Union of States and divides law-making power between the Union and the States through three lists, with courts to settle disputes, so India is a federal country.",
  whyItMatters:
    "3 questions, all one-mark parts. The MP paper asked in 2026 which list holds defence and foreign affairs, and set true or false statements on whether India is still federal (2025) and on the role of the judiciary (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxfe-union-of-states",
      name: "India as a Union of States: tiers, special status and the courts",
      intuition:
        "The Constitution never uses the word federation, yet every feature of a federation is built into it. India has a government for the whole country, a government for each State, and later added a third level for villages and towns.",
      definition:
        "- The Constitution declared India a **Union of States**. It does not use the word federation, but the Indian Union is based on the **principles of federalism**.\n" +
        "- It first provided a **two-tier** system: the **Union Government** (the Central Government) and the **State Governments**. Later a **third tier** was added: **Panchayats and Municipalities**.\n" +
        "- India is a **holding together** federation, so all States do not have identical powers. **Assam, Nagaland, Arunachal Pradesh and Mizoram** enjoy special powers under **Article 371**, for the land rights of indigenous peoples, their culture and preferential jobs in government services.\n" +
        "- **Union Territories** such as **Chandigarh, Lakshadweep and Delhi** are too small to be States and do not have a State's powers. The Central Government has special powers in running them.\n" +
        "- The Union and the State Governments can both raise resources by **levying taxes**.",
      table: {
        columns: ["Federal safeguard", "How it works in India"],
        rows: [
          {
            cells: [
              "Changing the power sharing",
              "Parliament cannot change it on its own. A change must pass **both Houses of Parliament with at least a two-thirds majority**, and then be **ratified by the legislatures of at least half of the States**.",
            ],
          },
          {
            cells: [
              "Role of the judiciary",
              "The judiciary oversees that constitutional provisions and procedures are followed. In a dispute over the division of powers, the **High Courts and the Supreme Court** decide.",
            ],
            pyqExampleId: "89282c93-8e86-4c08-87fd-7f579d84c6ed",
          },
          {
            cells: [
              "Three tiers",
              "Union, State and local government each have their own jurisdiction.",
            ],
            noteAmber:
              "Board 2025 set the statement \"India is no longer a federal system\": it is false, because the Constitution still divides power between the Union and the States.",
            pyqExampleId: "cdcecfbc-64b4-4790-902d-7bb7b23c5128",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Can Parliament alone change the division of powers between the Union and the States? Explain.",
        steps: [
          "No. The division of powers is basic to the structure of the Constitution.",
          "A change must first be passed by both Houses of Parliament with at least a two-thirds majority.",
          "Then the legislatures of at least half of the States must ratify it.",
        ],
        answer: "No: it needs a two-thirds majority in both Houses and the approval of at least half the State legislatures",
      },
      practiceSet: [
        { prompt: "What does the Constitution call India?", answer: "A Union of States" },
        { prompt: "Name two Union Territories.", answer: "Chandigarh and Lakshadweep (or Delhi)" },
        { prompt: "Under which Article do States like Nagaland and Mizoram enjoy special powers?", answer: "Article 371" },
        { prompt: "Name the third tier of government in India.", answer: "Local government: Panchayats and Municipalities" },
      ],
      pyqExampleId: "89282c93-8e86-4c08-87fd-7f579d84c6ed",
      traps: [
        {
          title: "No word federation, so not federal",
          body: "The Constitution does not use the word federation, but India follows every feature of federalism. A true or false item on this is false if it says India is not federal.",
        },
        {
          title: "Local bodies make India less federal",
          body: "Giving power to panchayats and municipalities adds a third tier. It deepens federalism; it does not end it.",
        },
        {
          title: "Union Territories as States",
          body: "Delhi, Chandigarh and Lakshadweep are Union Territories. They do not have the powers of a State, and the Central Government has special powers there.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxfe-three-lists",
      name: "Union List, State List and Concurrent List",
      intuition:
        "The Constitution sorts subjects into three baskets. Matters that need one rule for the whole country go to the Union, local matters go to the States, and shared matters go to both.",
      definition:
        "- **Union List:** subjects of **national importance**, which need a uniform policy across the country. Only the **Union Government** makes laws on them.\n" +
        "- **State List:** subjects of **State and local importance**. Only the **State Governments** make laws on them.\n" +
        "- **Concurrent List:** subjects of common interest to both. **Both** can make laws; if their laws conflict, the **law made by the Union Government prevails**.\n" +
        "- **Residuary subjects:** subjects in none of the three lists, or that came up after the Constitution was made (such as **computer software**). The **Union Government** makes laws on them.",
      table: {
        columns: ["List", "Examples of subjects", "Who makes laws"],
        rows: [
          {
            cells: [
              "Union List",
              "Defence of the country, foreign affairs, banking, communications, currency",
              "Union Government alone",
            ],
            pyqExampleId: "68318ac4-aba1-447b-a1e6-ef32609aac7d",
          },
          {
            cells: ["State List", "Police, trade, commerce, agriculture, irrigation", "State Governments alone"],
          },
          {
            cells: [
              "Concurrent List",
              "Education, forest, trade unions, marriage, adoption, succession",
              "Both; the Union law prevails in a conflict",
            ],
          },
          {
            cells: ["Residuary subjects", "Computer software and other new subjects", "Union Government"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Put each subject in its list: banking, irrigation, marriage, police, currency, forest.",
        steps: [
          "Banking and currency need one policy for the whole country: Union List.",
          "Irrigation and police are of State and local importance: State List.",
          "Marriage and forest are of common interest to both: Concurrent List.",
        ],
        answer: "Union: banking, currency. State: irrigation, police. Concurrent: marriage, forest",
      },
      practiceSet: [
        { prompt: "In which list is agriculture?", answer: "The State List" },
        { prompt: "In which list is education?", answer: "The Concurrent List" },
        { prompt: "Who makes laws on residuary subjects such as computer software?", answer: "The Union Government" },
        { prompt: "A Union law and a State law on a Concurrent List subject conflict. Which one prevails?", answer: "The law made by the Union Government" },
      ],
      pyqExampleId: "68318ac4-aba1-447b-a1e6-ef32609aac7d",
      traps: [
        {
          title: "Education in the State List",
          body: "Education is in the Concurrent List, with forest, trade unions, marriage, adoption and succession. Police and agriculture are in the State List.",
        },
        {
          title: "Residuary powers with the States",
          body: "Subjects not in any list go to the Union Government, not the States.",
        },
        {
          title: "Trade and commerce in the Union List",
          body: "Trade and commerce are State List subjects. Banking and currency are the Union List money subjects.",
        },
      ],
    },
  ],
};
