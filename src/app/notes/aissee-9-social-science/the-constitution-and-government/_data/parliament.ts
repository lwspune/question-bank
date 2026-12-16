import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_CG_PARLIAMENT_NOTE: SubtopicNote = {
  subtopicName: "Parliament and State Government",
  title: "Parliament and State Government",
  oneLineDefinition:
    "Parliament is the President, the Lok Sabha and the Rajya Sabha; the Lok Sabha has 543 elected members and the stronger hand over money and the government, and in each state the people elect MLAs to the Legislative Assembly.",
  whyItMatters:
    "Nine questions are on this page. Six ask about the numbers and parts of Parliament: the 12 members the President nominates to the Rajya Sabha (asked three times, once in a match-the-columns), the 47 seats for Scheduled Tribes (twice) and what is not a part of Parliament. Three ask where a Money Bill and a no-confidence motion start and whom MLAs represent.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9cgpa-houses",
      name: "Parliament and its numbers",
      intuition:
        "Parliament has two Houses. The Lok Sabha is chosen directly by the people; the Rajya Sabha speaks for the states and is chosen by the MLAs, with a few experts added by the President. Learn the numbers as a set.",
      definition:
        "- **Parliament** = the **President** + the **Lok Sabha** (House of the People) + the **Rajya Sabha** (Council of States).\n" +
        "- **Lok Sabha**: **543 elected members**, chosen directly by the people for **5 years**. **84** seats are reserved for **Scheduled Castes** and **47** for **Scheduled Tribes**. The **Speaker** presides.\n" +
        "- **Rajya Sabha**: **245 members**: **233 elected** by the MLAs of the states and union territories, and **12 nominated** by the President for their work in art, literature, science and social service.\n" +
        "- The Rajya Sabha is never dissolved: one-third of its members retire every two years. The **Vice-President** is its Chairman.\n" +
        "- Panchayats and municipal bodies are local government, not parts of Parliament.",
      table: {
        columns: ["Number", "What it counts"],
        rows: [
          { cells: ["543", "Elected members of the Lok Sabha"] },
          { cells: ["84", "Lok Sabha seats reserved for Scheduled Castes"] },
          { cells: ["47", "Lok Sabha seats reserved for Scheduled Tribes"] },
          { cells: ["245", "Total members of the Rajya Sabha"] },
          { cells: ["233", "Elected members of the Rajya Sabha"] },
          { cells: ["12", "Rajya Sabha members nominated by the President"] },
        ],
      },
      selfCheckExample: {
        prompt: "How many seats in the Lok Sabha are reserved for Scheduled Castes?",
        steps: ["The Lok Sabha reserves 84 seats for Scheduled Castes and 47 for Scheduled Tribes."],
        answer: "84",
      },
      practiceSet: [
        { prompt: "What are the three parts of the Parliament of India?", answer: "The President, the Lok Sabha and the Rajya Sabha" },
        { prompt: "How many members in all does the Rajya Sabha have?", answer: "245" },
        { prompt: "Who presides over the Lok Sabha?", answer: "The Speaker" },
        { prompt: "Who is the Chairman of the Rajya Sabha?", answer: "The Vice-President of India" },
      ],
      pyqExampleId: "fff8f9e2-7265-448f-aa89-a419a0cf6257",
      traps: [
        {
          title: "84 for SC, 47 for ST",
          body: "Do not swap the two reserved numbers: 84 Lok Sabha seats are for Scheduled Castes and 47 for Scheduled Tribes.",
        },
        {
          title: "233 elected, 12 nominated",
          body: "The Rajya Sabha has 233 elected members and 12 nominated by the President, 245 in all. 543 is the Lok Sabha's elected strength.",
        },
        {
          title: "Panchayat Samiti is not in Parliament",
          body: "A Panchayat Samiti is a rural local body at the block level. Parliament is only the President and the two Houses.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9cgpa-powers",
      name: "Lok Sabha powers and the state legislature",
      intuition:
        "The government is answerable to the House the people elect directly. So the Lok Sabha controls the money and can remove the government, and in each state the same idea works through the Legislative Assembly.",
      definition:
        "- The **Council of Ministers** is answerable to the **Lok Sabha**. The **Prime Minister** is the leader of the party or group with a majority there.\n" +
        "- A **Money Bill** can be introduced **only in the Lok Sabha**. The Rajya Sabha can only suggest changes to it.\n" +
        "- A **no-confidence motion** against the government can be moved **only in the Lok Sabha**. If it passes, the government must resign.\n" +
        "- In a state, the people elect **MLAs** (Members of the Legislative Assembly) to the **State Legislature** (Vidhan Sabha). The leader of the majority becomes the **Chief Minister**.\n" +
        "- The **Governor** of a state is appointed by the President.",
      table: {
        columns: ["Level", "Elected members", "Head of government"],
        rows: [
          { cells: ["Union (Lok Sabha)", "Members of Parliament (MPs)", "Prime Minister"] },
          { cells: ["State (Vidhan Sabha)", "Members of the Legislative Assembly (MLAs)", "Chief Minister"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a state, who becomes the Chief Minister?",
        steps: ["The leader of the party or group with a majority of MLAs in the Legislative Assembly becomes Chief Minister."],
        answer: "The leader of the majority in the Legislative Assembly",
      },
      practiceSet: [
        { prompt: "In which House of Parliament can a Money Bill be introduced?", answer: "Only in the Lok Sabha" },
        { prompt: "Who appoints the Governor of a state?", answer: "The President" },
        { prompt: "To which House is the Council of Ministers answerable?", answer: "The Lok Sabha" },
        { prompt: "What does MLA stand for?", answer: "Member of the Legislative Assembly" },
      ],
      pyqExampleId: "b6de020e-4ed9-40d5-8d6b-5d8f86fcf57c",
      traps: [
        {
          title: "Rajya Sabha cannot start a Money Bill",
          body: "A Money Bill starts only in the Lok Sabha. The Rajya Sabha can suggest changes but cannot reject it.",
        },
        {
          title: "No-confidence is a Lok Sabha power",
          body: "The government answers to the Lok Sabha, so a no-confidence motion is moved only there, not in the Rajya Sabha or both.",
        },
        {
          title: "MLAs sit in the state, MPs in Parliament",
          body: "MLAs are elected to the State Legislature. Members of the Lok Sabha and Rajya Sabha are MPs.",
        },
      ],
    },
  ],
};
