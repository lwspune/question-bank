import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_BR_ECONOMY_NOTE: SubtopicNote = {
  subtopicName: "Administration and the Economy",
  title: "Administration and the Economy",
  oneLineDefinition:
    "Cornwallis and the District Collector, the three land revenue systems, the drain of wealth, the Walchand group, and Indian rulers who took up western learning.",
  whyItMatters:
    "Six questions in the bank. Two are about land and courts, two about money and industry. Learn each system with its region and each company with its founder.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsbrec-revenue",
      name: "Courts and land revenue",
      intuition:
        "The Company's first concern was land revenue (जमीन महसूल), and how it collected that revenue shaped the courts too.",
      definition:
        "- In **1793** **Lord Cornwallis** separated revenue from justice: the **District Collector** (जिल्हाधिकारी) lost his **judicial powers** to separate judges.\n" +
        "- **Zamindari** (Permanent Settlement, Bengal, 1793): the zamindar paid a fixed revenue.\n" +
        "- **Ryotwari** (Madras and Bombay): each cultivator paid the state directly.\n" +
        "- **Mahalwari** (north-west India): the **village community** held the land **jointly** and its members were **jointly** responsible for the revenue.\n" +
        "- The **Deccan Agriculturists' Relief Act** of **1879** came after the Deccan riots against moneylenders.",
      table: {
        columns: ["System or reform", "Fact"],
        rows: [
          { cells: ["Lord Cornwallis, 1793", "Took judicial powers from the Collector"], pyqExampleId: "2f0e2c9c-8e5c-4c6e-b5a3-967743e457d4" },
          { cells: ["Mahalwari", "Village holds the land jointly, pays jointly"], pyqExampleId: "5ab4201e-56a3-4e0a-b063-844fd855ed10" },
          { cells: ["Ryotwari", "Each cultivator pays the state"], pyqExampleId: "5ab4201e-56a3-4e0a-b063-844fd855ed10" },
          { cells: ["Zamindari", "The zamindar pays a fixed revenue"], pyqExampleId: "5ab4201e-56a3-4e0a-b063-844fd855ed10" },
        ],
      },
      pyqExampleId: "5ab4201e-56a3-4e0a-b063-844fd855ed10",
      selfCheckExample: {
        prompt: "Under which system did the village community hold the land jointly and pay the revenue jointly?",
        steps: [
          "Zamindari works through a landlord and ryotwari through each cultivator.",
          "Joint holding by the village, or mahal, is the mahalwari system.",
        ],
        answer: "Mahalwari.",
      },
      practiceSet: [
        { prompt: "Who took judicial powers away from the District Collector?", answer: "Lord Cornwallis, in 1793" },
        { prompt: "Under ryotwari, who paid the revenue to the state?", answer: "Each cultivator" },
        { prompt: "In which year was the Deccan Agriculturists' Relief Act passed?", answer: "1879" },
      ],
      traps: [
        {
          title: "Patwari is not a system",
          body: "A **patwari** is the village record keeper. The joint village system is **mahalwari**.",
        },
        {
          title: "Cornwallis, not Ripon",
          body: "**Lord Ripon** is known for local self-government. Taking **judicial powers** from the Collector was **Cornwallis's** work in **1793**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsbrec-drain",
      name: "The drain of wealth and Indian enterprise",
      intuition:
        "Indian nationalists showed how wealth left India for Britain, while Indian businessmen began to build industries of their own.",
      definition:
        "- The **drain of wealth** took four main forms: **salaries and pensions** of British officials, **profits** of British capitalists, the Indian government's **expenses in Britain** (the Home Charges) and **interest on loans**.\n" +
        "- **Dadabhai Naoroji** set out the drain in **Poverty and Un-British Rule in India**.\n" +
        "- Before 1947 the **Walchand** group founded **Scindia Steam Navigation** (1919), **Hindustan Aircraft** (1940) and **Premier Automobiles** (1944). **Hindustan Motors** was a **Birla** company.",
      table: {
        columns: ["Subject", "Fact"],
        rows: [
          { cells: ["Forms of the drain", "Salaries and pensions, profits, Home Charges, interest"], pyqExampleId: "e193e268-15ae-40fe-96b4-205ee40aaf0c" },
          { cells: ["Walchand group", "Scindia Steam Navigation, Hindustan Aircraft, Premier Automobiles"], pyqExampleId: "a951127e-518b-43b1-afbe-bd34a55834ab" },
          { cells: ["Hindustan Motors", "Birla group"], pyqExampleId: "a951127e-518b-43b1-afbe-bd34a55834ab" },
        ],
      },
      pyqExampleId: "e193e268-15ae-40fe-96b4-205ee40aaf0c",
      selfCheckExample: {
        prompt: "Which of Hindustan Aircraft, Scindia Steam Navigation, Premier Automobiles and Hindustan Motors was not a Walchand company?",
        steps: [
          "Walchand Hirachand's group founded the shipping line, the aircraft works and the car company Premier Automobiles.",
          "Hindustan Motors belonged to the Birla group.",
        ],
        answer: "Hindustan Motors.",
      },
      practiceSet: [
        { prompt: "What were the Home Charges?", answer: "The Indian government's expenses in Britain" },
        { prompt: "Which group founded Scindia Steam Navigation?", answer: "The Walchand group" },
        { prompt: "Name Dadabhai Naoroji's book on the drain of wealth.", answer: "Poverty and Un-British Rule in India" },
      ],
      traps: [
        {
          title: "All four are forms of the drain",
          body: "Options leave one form out. **Salaries**, **profits**, **Home Charges** and **interest** all count, so pick **all four**.",
        },
        {
          title: "Hindustan Motors is Birla's",
          body: "The names sound alike. **Hindustan Aircraft** is **Walchand's**; **Hindustan Motors** is the **Birlas'**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsbrec-learning",
      name: "Indian rulers and western learning",
      intuition:
        "Some Indian rulers reached for European science and languages before the British spread English education.",
      definition:
        "- **Maharaja Sawai Jai Singh II** of Jaipur, builder of observatories, asked the **king of Portugal** to send **astronomers**.\n" +
        "- **Raja Serfoji II** of **Tanjore** learnt **English** and wrote it well.",
      table: {
        columns: ["Ruler", "Western learning"],
        rows: [
          { cells: ["Sawai Jai Singh II", "Asked Portugal for astronomers"], pyqExampleId: "43237996-77df-4db6-8552-4fd518221668" },
          { cells: ["Serfoji II of Tanjore", "Learnt English and wrote it well"], pyqExampleId: "43237996-77df-4db6-8552-4fd518221668" },
        ],
      },
      pyqExampleId: "43237996-77df-4db6-8552-4fd518221668",
      selfCheckExample: {
        prompt: "Which ruler asked the king of Portugal for astronomers?",
        steps: [
          "The ruler was a builder of observatories at Jaipur and Delhi.",
          "That is Maharaja Sawai Jai Singh II.",
        ],
        answer: "Sawai Jai Singh II.",
      },
      practiceSet: [
        { prompt: "Which ruler of Tanjore learnt English?", answer: "Raja Serfoji II" },
        { prompt: "From which country did Sawai Jai Singh II ask for astronomers?", answer: "Portugal" },
        { prompt: "Which of the two rulers built observatories?", answer: "Sawai Jai Singh II" },
      ],
      traps: [
        {
          title: "Jai Singh asked for astronomers, Serfoji learnt English",
          body: "The match swaps the two. **Astronomers** from Portugal go with **Jai Singh**; **English** goes with **Serfoji**.",
        },
        {
          title: "Two pairs settle the match",
          body: "When two pairs are sure, as **Jai Singh** and **Serfoji** are here, only one option fits both. Use them to rule out the rest.",
        },
      ],
    },
  ],
};
