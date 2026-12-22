import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_EB_SUBSIDIARY_NOTE: SubtopicNote = {
  subtopicName: "Subsidiary Alliance",
  title: "Lord Wellesley and the Subsidiary Alliance",
  oneLineDefinition:
    "The Subsidiary Alliance, brought in by Lord Wellesley in 1798, made an Indian ruler keep and pay for a British army in his state, so that he came under British control without a war.",
  whyItMatters:
    "4 questions: a 2023 MCQ on the first state to accept the alliance, one-mark answers on why Wellesley introduced it (2023) and why he resigned (2024), and a 3-mark question on its conditions (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktxeb-conditions",
      name: "Why it was made and its conditions",
      intuition:
        "Wellesley found a cheap way to rule more of India: instead of fighting every king, he offered each one British protection, at the king's own cost. The king kept his throne, but the British held the real power.",
      definition:
        "- **Who and when:** **Lord Wellesley**, Governor-General, introduced it in **1798**.\n" +
        "- **Why:** to bring the Indian kings under British control and so expand the British Empire in India, while keeping the French out.\n" +
        "- **The deal:** the British promised to protect the ruler from outside attack and from revolt at home. In return he gave up his freedom in foreign affairs and paid for the army.\n" +
        "- **The effect:** a ruler who signed lost his independence. If he could not pay for the army, he lost part of his territory.",
      table: {
        columns: ["Condition", "What the ruler had to do"],
        rows: [
          { cells: ["British army in the state", "Keep a British army in his state and pay for it"], pyqExampleId: "5b8ebd0c-3500-4b62-b183-66a5ad9a05a2", noteAmber: "Board 2025 asked for the conditions (3 marks): write three or more, one a line." },
          { cells: ["British Resident", "Keep a British officer, the Resident, at his court"] },
          { cells: ["No alliance or war on his own", "Make no alliance or war with another power without British consent"] },
          { cells: ["No other Europeans", "Dismiss every European except the British from his service"] },
          { cells: ["Payment or land", "Give up part of his territory if he failed to pay for the army"] },
          { cells: ["Protection in return", "The British would defend him from attacks and revolts"] },
        ],
      },
      practiceSet: [
        { prompt: "Who introduced the Subsidiary Alliance, and in which year?", answer: "Lord Wellesley, in 1798" },
        { prompt: "What happened to a ruler who could not pay for the British army in his state?", answer: "He had to give part of his territory to the British" },
        { prompt: "Why did the alliance make rulers dismiss other Europeans?", answer: "To keep out rivals of the British, above all the French" },
      ],
      pyqExampleId: "5b8ebd0c-3500-4b62-b183-66a5ad9a05a2",
      traps: [
        {
          title: "The British paid for the army",
          body: "The ruler paid for the British army kept in his state. That cost is what ruined many states.",
        },
        {
          title: "Subsidiary Alliance and Doctrine of Lapse",
          body: "The Subsidiary Alliance is Wellesley's (1798). The Doctrine of Lapse is Dalhousie's, about rulers who died without a son.",
        },
        {
          title: "The Resident as the ruler's officer",
          body: "The Resident was a British officer placed at the ruler's court. He worked for the Company and watched over the ruler; he was not the ruler's servant.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxeb-states",
      name: "The states that accepted it",
      intuition:
        "Some rulers signed because they were weak, some because they feared their neighbours and some because they had just lost a war. One by one, the big states of India came under British protection.",
      definition:
        "- The **Nizam of Hyderabad** was the **first** to accept the alliance, in 1798.\n" +
        "- **Mysore** was brought under it in 1799, after Tipu Sultan was killed in the Fourth Anglo-Mysore War.\n" +
        "- The **Nawab of Awadh** accepted it in 1801.\n" +
        "- The **Peshwa Baji Rao II** signed it by the **Treaty of Bassein (1802)**. The Bhonsle and the Sindhia were forced to accept it in 1803, after their defeat in the Second Anglo-Maratha War.",
      table: {
        columns: ["State", "Ruler", "Year"],
        rows: [
          { cells: ["Hyderabad", "The Nizam, the first to accept", "1798"], pyqExampleId: "ed8e4b92-f9e5-4727-a849-de780498cf4d", noteAmber: "Board 2023 MCQ: the first state was Hyderabad, not Awadh." },
          { cells: ["Mysore", "The Wodeyar ruler, after Tipu's death", "1799"] },
          { cells: ["Awadh", "The Nawab", "1801"] },
          { cells: ["The Peshwa's state", "Baji Rao II, by the Treaty of Bassein", "1802"] },
          { cells: ["Nagpur and Gwalior", "The Bhonsle and the Sindhia", "1803"] },
        ],
      },
      practiceSet: [
        { prompt: "By which treaty did the Peshwa accept the Subsidiary Alliance?", answer: "The Treaty of Bassein, 1802" },
        { prompt: "Which ruler of the north accepted the alliance in 1801?", answer: "The Nawab of Awadh" },
      ],
      pyqExampleId: "ed8e4b92-f9e5-4727-a849-de780498cf4d",
      traps: [
        {
          title: "Awadh as the first state",
          body: "Awadh accepted it in 1801. The first was the Nizam of Hyderabad, in 1798.",
        },
        {
          title: "Every state signed after a defeat",
          body: "The Nizam accepted it without a war. Mysore came under it only after Tipu Sultan was killed, and the Marathas after their defeat in the Second Anglo-Maratha War.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxeb-wellesley",
      name: "Wellesley's wars and his return",
      intuition:
        "Wellesley won a great deal of land, but wars cost money. The Company's directors in London cared about profit, and when the bills piled up they turned against him.",
      definition:
        "- **Lord Wellesley** was Governor-General from 1798 to 1805.\n" +
        "- **Fourth Anglo-Mysore War (1799):** Tipu Sultan was killed at Srirangapatna.\n" +
        "- **Second Anglo-Maratha War (1803 to 1805):** he fought the Marathas again and again.\n" +
        "- **Why he resigned:** his continuous wars, above all against the Marathas, put a heavy financial burden on the Company. He was criticised for this policy, so he resigned and returned to England in 1805.",
      authoredExample: {
        prompt: "Write two ways in which Wellesley expanded British power in India.",
        steps: [
          "By the Subsidiary Alliance, which brought rulers such as the Nizam under British control without war.",
          "By wars, such as the Fourth Anglo-Mysore War, in which Tipu Sultan was killed.",
        ],
        answer: "The Subsidiary Alliance and wars of conquest",
      },
      selfCheckExample: {
        prompt: "In which war was Tipu Sultan killed, and where?",
        steps: [
          "Wellesley attacked Mysore in 1799.",
          "Tipu died defending his capital, Srirangapatna.",
        ],
        answer: "The Fourth Anglo-Mysore War, at Srirangapatna",
      },
      practiceSet: [
        { prompt: "Against which power did Wellesley fight the wars that made him unpopular in London?", answer: "The Marathas" },
        { prompt: "Name the war of 1799 between the British and Mysore.", answer: "The Fourth Anglo-Mysore War" },
      ],
      pyqExampleId: "c8313095-0f40-48a8-bb34-808ef1ba9ad1",
      traps: [
        {
          title: "He was sacked for losing",
          body: "Wellesley won his wars. He resigned because the wars were too costly for the Company and he was criticised for it.",
        },
        {
          title: "Two one-mark questions mixed up",
          body: "\"Why did he introduce the alliance?\" wants control of Indian kings to expand the empire. \"Why did he resign?\" wants the cost of the Maratha wars.",
        },
      ],
    },
  ],
};
