import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_MC_COMPANY_NOTE: SubtopicNote = {
  subtopicName: "The Company Takes Over",
  title: "The Company Takes Over",
  oneLineDefinition:
    "The East India Company came to trade, won Bengal at Plassey in 1757, brought Indian states under its control with policies like the subsidiary alliance, and changed land revenue and tribal life.",
  whyItMatters:
    "Six questions are on this page. Four trace how a trading company became a ruler (its charter from Queen Elizabeth I, the Battle of Plassey twice, and the first state in the subsidiary alliance) and two ask about its rule over the countryside and the tribal people (the Permanent Settlement and the word diku).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9mcco-trade",
      name: "From trade to territory",
      intuition:
        "The Company arrived with ships full of goods and left with an empire. Each step, a charter, a battle, a grant, a treaty, gave it a little more power, until it ruled most of India.",
      definition:
        "- In **1600** **Queen Elizabeth I** of England gave the **East India Company** a charter: the sole right to trade with the East.\n" +
        "- At the **Battle of Plassey** (**1757**), **Robert Clive** defeated **Siraj-ud-Daulah**, the Nawab of Bengal. This began the British conquest of Bengal.\n" +
        "- After the **Battle of Buxar** (1764), the Mughal emperor made the Company the **Diwan of Bengal** in 1765, so it collected Bengal's revenue.\n" +
        "- **Subsidiary alliance** (Lord **Wellesley**): an Indian ruler could not keep his own army, had to keep and pay for British troops, and lost land if he failed to pay. The **Nizam of Hyderabad** was the first to accept it, in **1798**.\n" +
        "- **Doctrine of Lapse** (Lord **Dalhousie**): a kingdom whose ruler died without a male heir passed to the Company. Satara, Nagpur and **Jhansi** were taken this way. **Awadh** was annexed in 1856 on the charge of misrule.",
      table: {
        columns: ["Event", "Year", "Who"],
        rows: [
          { cells: ["Company's charter", "1600", "Queen Elizabeth I"] },
          { cells: ["Battle of Plassey", "1757", "Robert Clive against Siraj-ud-Daulah"] },
          { cells: ["Battle of Buxar", "1764", "The Company against the Nawabs and the Mughal emperor"] },
          { cells: ["Diwani of Bengal", "1765", "Granted to the Company by the Mughal emperor"] },
          { cells: ["First subsidiary alliance", "1798", "Hyderabad, under Lord Wellesley"] },
          { cells: ["Tipu Sultan killed at Seringapatam", "1799", "Ruler of Mysore"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which Governor General brought in the Doctrine of Lapse?",
        steps: ["The Doctrine of Lapse is linked with Lord Dalhousie; the subsidiary alliance with Lord Wellesley."],
        answer: "Lord Dalhousie",
      },
      practiceSet: [
        { prompt: "In which year did Queen Elizabeth I give the East India Company its charter?", answer: "1600" },
        { prompt: "Who led the Company's army at the Battle of Plassey?", answer: "Robert Clive" },
        { prompt: "Which ruler of Mysore was killed at Seringapatam in 1799?", answer: "Tipu Sultan" },
        { prompt: "Under a subsidiary alliance, whose troops did an Indian ruler have to keep and pay for?", answer: "British (Company) troops" },
      ],
      pyqExampleId: "3a935e68-09fc-4830-ad97-031d8480c579",
      traps: [
        {
          title: "Plassey before Buxar",
          body: "The conquest of Bengal began at Plassey in 1757. Buxar in 1764 only made the Company's hold stronger.",
        },
        {
          title: "Elizabeth I, not Elizabeth II",
          body: "The charter of 1600 came from Queen Elizabeth I. Elizabeth II lived in the twentieth century.",
        },
        {
          title: "Wellesley and Dalhousie",
          body: "Wellesley brought the subsidiary alliance (Hyderabad first, 1798). Dalhousie brought the Doctrine of Lapse (Jhansi, Nagpur, Satara).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9mcco-rule",
      name: "Ruling the countryside and the tribals",
      intuition:
        "The Company needed money, and most of India's wealth came from land. So it fixed new rules for land revenue, and it pushed into forests where tribal people had lived by their own ways for centuries.",
      definition:
        "- The **Permanent Settlement** was brought in by **Charles Cornwallis** in **1793** in **Bengal**. The zamindars paid a revenue that was **fixed for ever**.\n" +
        "- The **Mahalwari settlement** (1822, **Holt Mackenzie**) fixed revenue village by village in the North Western Provinces.\n" +
        "- The **Ryotwari settlement** (**Thomas Munro**) in the south fixed revenue directly with the cultivators (ryots).\n" +
        "- **Birsa Munda** led the Munda tribal people of **Chotanagpur** in the 1890s. The tribals called traders, moneylenders, missionaries and British officials **dikus**, meaning **outsiders**.\n" +
        "- **Jhum cultivation** is shifting cultivation, practised by many tribal groups in forests.",
      table: {
        columns: ["Revenue system", "Introduced by", "Where"],
        rows: [
          { cells: ["Permanent Settlement (1793)", "Charles Cornwallis", "Bengal"] },
          { cells: ["Mahalwari settlement (1822)", "Holt Mackenzie", "North Western Provinces"] },
          { cells: ["Ryotwari settlement", "Thomas Munro", "Madras Presidency in the south"] },
        ],
      },
      selfCheckExample: {
        prompt: "Under which land revenue system was revenue fixed directly with the cultivators?",
        steps: ["Ryot means cultivator; the Ryotwari system dealt directly with the cultivators."],
        answer: "The Ryotwari settlement",
      },
      practiceSet: [
        { prompt: "In which year was the Permanent Settlement introduced?", answer: "1793" },
        { prompt: "Who led the Munda rising in Chotanagpur?", answer: "Birsa Munda" },
        { prompt: "Who introduced the Mahalwari settlement?", answer: "Holt Mackenzie" },
        { prompt: "What is shifting cultivation called in many forest areas of India?", answer: "Jhum cultivation" },
      ],
      pyqExampleId: "552a2b81-b7ea-4f74-b16e-a9a050fd3289",
      traps: [
        {
          title: "Cornwallis, not Hastings",
          body: "The Permanent Settlement of 1793 was Cornwallis's work. Warren Hastings came before him.",
        },
        {
          title: "Diku means outsider",
          body: "Dikus were the outsiders who entered tribal lands: traders, moneylenders, missionaries and officials.",
        },
      ],
    },
  ],
};
