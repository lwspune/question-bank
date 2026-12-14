import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_BR_UPRISINGS_NOTE: SubtopicNote = {
  subtopicName: "Tribal and Peasant Uprisings",
  title: "Tribal and Peasant Uprisings",
  oneLineDefinition:
    "The tribal risings against Company rule, from the Bhils of Khandesh to Birsa Munda's Ulgulan, and the peasant movements of Bengal: the Indigo revolt and the Pabna league.",
  whyItMatters:
    "Ten questions in the bank. Two are match-the-pairs, rising to region or rising to years, so one wrong pair costs the whole mark. Learn each rising as a set of three: who rose, where, and when.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgbrup-tribal",
      name: "Tribal and early risings",
      intuition:
        "Tribes rose when outsiders took their forests and land: moneylenders, officials and settlers from the plains. Each rising has one place and, usually, one leader.",
      definition:
        "- The earliest **civil rebellion**, the **Sanyasi and Fakir rebellion**, began soon after 1763 in **Bengal and Bihar**.\n" +
        "- **Bhil risings**, **Khandesh** (Maharashtra), **1818 to 1831**.\n" +
        "- **Kittur rising**, Karnataka, **1824**, under Rani Chennamma.\n" +
        "- **Kol rising**, Chotanagpur in **Bihar**, 1831 to 1832.\n" +
        "- **Satara rising**, **1841**.\n" +
        "- **Revolts of the chiefs of Saurashtra**, **1816 to 1832**.\n" +
        "- **Santhal rising**, **1855 to 1856**, in the Rajmahal hills of **Bengal**, led by **Sidhu and Kanhu**. The Santhals declared the end of British rule and a reign of truth (Satyug). Sidhu was betrayed and captured; Kanhu was arrested later.\n" +
        "- **Munda Ulgulan** (the great tumult), **1899 to 1900**, led by **Birsa Munda**.\n" +
        "- **Moplah rising**, Malabar in **Kerala**.\n\n" +
        "Behind many of them was the land hunger of **settlers from the plains**, who cleared the forests the tribes lived on.",
      table: {
        columns: ["Rising", "Region", "Years or leader"],
        rows: [
          { cells: ["Sanyasi and Fakir rebellion", "Bengal and Bihar", "From the 1760s"], pyqExampleId: "468aa4df-a72b-470a-a3bd-128f1c1d277a" },
          { cells: ["Bhil risings", "Khandesh (Maharashtra)", "1818 to 1831"], pyqExampleId: "2d5fa2f6-f0c2-4798-a1d7-e704bc96a2c0" },
          { cells: ["Kittur rising", "Karnataka", "1824"] },
          { cells: ["Satara rising", "Maharashtra", "1841"] },
          { cells: ["Kol rising", "Chotanagpur (Bihar)", "1831 to 1832"] },
          { cells: ["Santhal rising", "Rajmahal hills (Bengal)", "Sidhu and Kanhu, 1855 to 1856"], pyqExampleId: "e1e7721a-d4df-4d88-b5da-ce9e61d7c130" },
          { cells: ["Ulgulan", "Chotanagpur", "Birsa Munda, 1899 to 1900"], pyqExampleId: "4609b72a-6f53-416a-98c0-93fe71076cb4" },
          { cells: ["Moplah rising", "Malabar (Kerala)", "Mappila peasants"] },
        ],
      },
      pyqExampleId: "26508010-893c-42a6-a39c-57d5231cc916",
      selfCheckExample: {
        prompt: "Who led the tribal revolt called the Ulgulan, and in which years?",
        steps: [
          "The Ulgulan, the great tumult, was the Munda rising of Chotanagpur.",
          "It was led by Birsa Munda in 1899 to 1900.",
        ],
        answer: "Birsa Munda, 1899 to 1900.",
      },
      practiceSet: [
        { prompt: "Which two brothers led the Santhal rising of 1855 to 1856?", answer: "Sidhu and Kanhu" },
        { prompt: "In which region of Maharashtra did the Bhil risings of 1818 to 1831 take place?", answer: "Khandesh" },
        { prompt: "In which year did the Kittur rising take place?", answer: "1824" },
        { prompt: "In which state is the region of the Moplah rising?", answer: "Kerala (Malabar)" },
      ],
      traps: [
        {
          title: "Sidhu was betrayed, not Kanhu",
          body: "In the Santhal rising it was **Sidhu** who was betrayed and captured. **Kanhu** was arrested later, near the end.",
        },
        {
          title: "Bhil 1818 to 1831, Saurashtra 1816 to 1832",
          body: "The two ranges are close and MPSC puts both in one match. The **Bhil** risings ran **1818 to 1831**; the **Saurashtra chiefs** rose **1816 to 1832**, the wider range.",
        },
        {
          title: "Kol is Bihar, Santhal is Bengal, Bhil is Khandesh",
          body: "The pairs MPSC matches: **Kol, Bihar**; **Santhal, Bengal**; **Bhil, Khandesh**; **Moplah, Kerala**. Any option that moves one of them is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgbrup-peasant",
      name: "The Indigo revolt and the Pabna league",
      intuition:
        "Bengal's peasants learnt to fight the planters and landlords together, without violence on their side, and won. MPSC asks who began the Indigo revolt and why it succeeded.",
      definition:
        "- The **Indigo revolt** (नीळ उठाव), **Bengal, 1859 to 1860**: European planters forced ryots to grow indigo at a loss. It began with the ryots of **Govindpur** in Nadia, led by **Digambar Biswas and Bishnu Biswas**. Dinabandhu Mitra's play **Nil Darpan (1860)** showed the planters' cruelty; an **Indigo Commission** followed.\n" +
        "- It succeeded because of the ryots' **initiative and co-operation**, their **organisation and discipline**, and the **unity of Hindu and Muslim peasants**.\n" +
        "- In **1873** the farmers of **Pabna** district in east Bengal formed an **agrarian league** against high rents, and fought through the courts.",
      table: {
        columns: ["Movement", "Year", "Key fact"],
        rows: [
          { cells: ["Indigo revolt", "1859 to 1860", "Digambar and Bishnu Biswas of Govindpur"], pyqExampleId: "09863fc4-0301-4fd3-8f10-a87ba13f3645" },
          { cells: ["Nil Darpan", "1860", "Play by Dinabandhu Mitra"] },
          { cells: ["Pabna agrarian league", "1873", "Farmers of Pabna, east Bengal"], pyqExampleId: "ba0ddb31-c2ed-4c99-a439-593ecaa43f02" },
        ],
      },
      pyqExampleId: "ba0ddb31-c2ed-4c99-a439-593ecaa43f02",
      selfCheckExample: {
        prompt: "Which two men led the ryots of Govindpur at the start of the Indigo revolt?",
        steps: [
          "The Indigo revolt began in 1859 in Nadia district of Bengal.",
          "The ryots of Govindpur were led by Digambar Biswas and Bishnu Biswas.",
        ],
        answer: "Digambar Biswas and Bishnu Biswas.",
      },
      practiceSet: [
        { prompt: "Which play by Dinabandhu Mitra showed the cruelty of the indigo planters?", answer: "Nil Darpan" },
        { prompt: "In which year did the farmers of Pabna form an agrarian league?", answer: "1873" },
        { prompt: "Name one reason for the success of the Indigo revolt.", answer: "Any one of: the ryots' initiative and co-operation; organisation and discipline; Hindu-Muslim peasant unity" },
      ],
      traps: [
        {
          title: "A split among the landlords was not a reason",
          body: "The Indigo revolt won by the ryots' own **co-operation, discipline and Hindu-Muslim unity**. A **split among the landlords** is the false reason in the set.",
        },
      ],
    },
  ],
};
