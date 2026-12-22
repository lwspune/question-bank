import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_FE_INDIA_NOTE: SubtopicNote = {
  subtopicName: "What Makes India a Federal Country",
  title: "What Makes India a Federal Country: The Union of States, Union Territories and the Three Lists",
  oneLineDefinition:
    "India's Constitution, made by the Constituent Assembly, calls India a Union of States and shares law making between the Union and the States through the Union, State and Concurrent Lists.",
  whyItMatters:
    "5 questions, all MCQs. The Bihar paper asked which list holds money, banking and communications (2024), which subjects are in the State List (2025), when the Constituent Assembly was formed (2024), how many princely states there were and which two Union Territories were merged (both 2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxfe-union-of-states",
      name: "From princely states to a Union of States and Union Territories",
      intuition:
        "In 1947 India was a patchwork: British provinces and hundreds of princely states ruled by Indian kings. The Constitution joined all of them into one Union, and the map of States and Union Territories has kept changing since then.",
      definition:
        "- **Princely states:** before 1947 a large part of India was ruled by Indian princes under the British. Bihar Board books give their number as **562**. Most of them joined India by signing the **Instrument of Accession**.\n" +
        "- **Constituent Assembly:** the body that made the Constitution. It was formed in **1946** and held its first meeting on **9 December 1946**. The Constitution came into force on **26 January 1950**.\n" +
        "- The Constitution calls India a **Union of States**. The word federation is not used, but the Union follows the principles of federalism.\n" +
        "- India began with **two tiers** (Union and States). A **third tier**, panchayats and municipalities, was added later.\n" +
        "- Some States, such as **Assam, Nagaland, Arunachal Pradesh and Mizoram**, have special powers under **Article 371**, to protect the land rights and culture of their indigenous people.\n" +
        "- **Union Territories** are areas too small to be States, such as **Delhi, Chandigarh and Lakshadweep**. The Union Government has special powers in running them.",
      table: {
        columns: ["Year", "Change in the Union Territories"],
        rows: [
          {
            cells: [
              "2019",
              "The State of Jammu and Kashmir was split into **two separate** Union Territories: Jammu and Kashmir, and Ladakh.",
            ],
          },
          {
            cells: [
              "2020",
              "Dadra and Nagar Haveli and Daman and Diu were **merged** into one Union Territory.",
            ],
            noteAmber: "Board 2026 asked which two Union Territories were merged.",
            pyqExampleId: "35f09223-dc3e-4147-8d36-b30cadeaef57",
          },
          {
            cells: [
              "Today",
              "India has **8** Union Territories, among them Delhi, Chandigarh, Lakshadweep, Puducherry and the Andaman and Nicobar Islands.",
            ],
          },
        ],
        caption: "Split or merged: Jammu and Kashmir with Ladakh is the split; Dadra and Nagar Haveli with Daman and Diu is the merger.",
      },
      selfCheckExample: {
        prompt: "When did the Constitution of India come into force, and what does it call India?",
        steps: [
          "The Constituent Assembly framed the Constitution, and it came into force on 26 January 1950.",
          "It calls India a Union of States, built on the principles of federalism.",
        ],
        answer: "26 January 1950; a Union of States",
      },
      practiceSet: [
        { prompt: "What did most princely states sign to join India?", answer: "The Instrument of Accession" },
        { prompt: "Under which Article do Nagaland and Mizoram have special powers?", answer: "Article 371" },
        { prompt: "Name the third tier of government added later in India.", answer: "Panchayats and municipalities (local government)" },
        { prompt: "Into which two Union Territories was Jammu and Kashmir split in 2019?", answer: "Jammu and Kashmir, and Ladakh" },
      ],
      pyqExampleId: "35f09223-dc3e-4147-8d36-b30cadeaef57",
      traps: [
        {
          title: "Jammu and Kashmir merged with Ladakh",
          body: "In 2019 they were separated, not merged. The merger of 2020 joined Dadra and Nagar Haveli with Daman and Diu.",
        },
        {
          title: "Constituent Assembly formed in 1947",
          body: "The Constituent Assembly was formed in 1946, before independence. 1947 is the year of independence, and 1950 the year the Constitution came into force.",
        },
        {
          title: "No word federation, so India is not federal",
          body: "The Constitution says Union of States and never uses the word federation, yet it divides power between levels. India is a federal country.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxfe-three-lists",
      name: "The Union List, the State List and the Concurrent List",
      intuition:
        "The Constitution sorts every subject of law making into three boxes: one for the whole country, one for each State, and one shared by both. A question on a list is answered by asking: does this need one rule for all of India, or can each State decide?",
      definition:
        "- **Union List:** subjects of **national importance** that need one policy for the whole country. Only **Parliament** (the Union) makes laws on them.\n" +
        "- **State List:** subjects of **State and local importance**. Only the **State legislatures** make laws on them.\n" +
        "- **Concurrent List:** subjects of interest to both. Both can make laws; if the two laws clash, the **Union law prevails**.\n" +
        "- **Residuary subjects:** subjects in no list, or new ones such as **computer software**. The **Union** makes laws on them.\n" +
        "- The three lists are in the **Seventh Schedule** of the Constitution.",
      table: {
        columns: ["List", "Examples", "Who makes the law"],
        rows: [
          {
            cells: [
              "Union List",
              "Defence, foreign affairs, banking, currency (money), communications",
              "The Union alone",
            ],
          },
          {
            cells: ["State List", "Police, agriculture, irrigation, trade and commerce", "The States alone"],
            noteAmber: "Board 2025 listed agriculture, police and irrigation: all three are State List subjects, so the answer was all of these.",
            pyqExampleId: "70ee5b89-f246-4fc5-a4e6-237a4b2a9a32",
          },
          {
            cells: [
              "Concurrent List",
              "Education, forest, trade unions, marriage, adoption, succession",
              "Both; the Union law wins in a clash",
            ],
          },
          {
            cells: ["Residuary subjects", "Computer software and other new subjects", "The Union"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Sort these into their lists: defence, trade, forest, foreign affairs, commerce, adoption.",
        steps: [
          "Defence and foreign affairs need one policy for all of India: Union List.",
          "Trade and commerce are State and local matters: State List.",
          "Forest and adoption concern both levels: Concurrent List.",
        ],
        answer: "Union: defence, foreign affairs. State: trade, commerce. Concurrent: forest, adoption",
      },
      practiceSet: [
        { prompt: "In which list is currency?", answer: "The Union List" },
        { prompt: "In which list is marriage?", answer: "The Concurrent List" },
        { prompt: "In which Schedule of the Constitution are the three lists?", answer: "The Seventh Schedule" },
        { prompt: "Who makes laws on computer software, a subject in no list?", answer: "The Union Government" },
      ],
      pyqExampleId: "70ee5b89-f246-4fc5-a4e6-237a4b2a9a32",
      traps: [
        {
          title: "Banking in the State List",
          body: "Banking, money and communications are Union List subjects, because the whole country needs one policy on them. Trade and commerce are State List subjects.",
        },
        {
          title: "Education as a State subject",
          body: "Education is in the Concurrent List, with forest and marriage. Police, agriculture and irrigation are the State List subjects.",
        },
        {
          title: "Residuary powers with the States",
          body: "A subject in no list goes to the Union, not to the States.",
        },
      ],
    },
  ],
};
