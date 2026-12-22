import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_HI_RURAL_NOTE: SubtopicNote = {
  subtopicName: "Rural Life and Society",
  title: "Rural Life and Society",
  oneLineDefinition:
    "Once the Company became Diwan it tried one land-revenue system after another (Permanent, Mahalwari, Ryotwari) and pushed peasants into growing indigo, until the ryots of Bengal rose in the Blue Rebellion of 1859.",
  whyItMatters:
    "6 questions: two from the 8 February 2026 paper and one each from August 2023, January 2024, 7 February 2026 and 1 March 2026. The papers ask who devised the Mahalwari settlement and who collected revenue under it, what changed for the Company after 1765, why Europe wanted Indian indigo, why Company men invested in it, how indigo trapped the ryots, and the Indigo Revolt of 1859.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xhiru-revenue",
      name: "The Company's land-revenue settlements",
      intuition:
        "The Company needed a steady flow of money from the land. Each system answered one question differently: who pays the Company, and is the amount fixed for ever or revised?",
      definition:
        "- In **1765** the Company became the **Diwan** of Bengal and so the **chief financial administrator** of the territory. From then on it had to think about **administering the land** and **organising its revenue**.\n" +
        "- Before 1765 the Company bought Indian goods by importing **gold and silver** from Britain; after 1765 the **revenue of Bengal** paid for the goods it exported.\n" +
        "- The **Permanent Settlement** of **1793**, under **Charles Cornwallis**: rajas and taluqdars were recognised as **zamindars**, who collected rent from peasants and paid the Company. The revenue was **fixed permanently**.\n" +
        "- The **Mahalwari** settlement, devised by **Holt Mackenzie**, came into effect in **1822** in the North Western Provinces. Collectors estimated the revenue of each plot in a village (**mahal**) and added it up. The revenue was to be **revised periodically**, and the **village headman**, not the zamindar, collected it and paid the Company.\n" +
        "- The **Ryotwari** (Munro) system in the south, tried by **Captain Alexander Read** and developed by **Thomas Munro**: the settlement was made **directly with the cultivators (ryots)**.",
      table: {
        columns: ["System", "Who devised it", "Who paid the Company", "Revenue"],
        rows: [
          { cells: ["Permanent Settlement, 1793", "Cornwallis", "Zamindars", "Fixed permanently"] },
          { cells: ["Mahalwari, 1822", "Holt Mackenzie", "The village headman", "Revised periodically"] },
          { cells: ["Ryotwari (Munro system)", "Alexander Read and Thomas Munro", "The ryots themselves", "Assessed field by field after a survey"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A zamindar in Bengal in 1800 owes the Company a fixed sum each year. Under which settlement, and can the Company raise the sum when prices rise?",
        steps: [
          "In Bengal from 1793 the Permanent Settlement made zamindars pay the Company.",
          "Under it the revenue was fixed permanently, so the Company could not raise it later.",
        ],
        answer: "The Permanent Settlement; no, the revenue was fixed permanently",
      },
      practiceSet: [
        { prompt: "Which Governor-General made the Permanent Settlement?", answer: "Charles Cornwallis" },
        { prompt: "What is a mahal?", answer: "A village, the unit of the Mahalwari settlement" },
        { prompt: "With whom was the Ryotwari settlement made?", answer: "Directly with the cultivators (ryots)" },
        { prompt: "Who developed the system first tried by Alexander Read?", answer: "Thomas Munro" },
      ],
      pyqExampleId: "86c1a86a-3d12-40d5-bd39-e50458388e0e",
      traps: [
        {
          title: "A feature is not a cause",
          body: "In an Assertion-Reason item, R can be a true feature of the Mahalwari system (the headman collects revenue) without explaining why Holt Mackenzie introduced it. Then the answer is 'both true, R does not explain A'.",
        },
        {
          title: "Gold and silver, not grain",
          body: "Before 1765 the Company paid for Indian goods with gold and silver brought from Britain. A statement saying grain is a misconception.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xhiru-indigo",
      name: "Indigo and the Blue Rebellion",
      intuition:
        "Indigo made planters rich and peasants poor: the peasant grew it on his best land, got a tiny price and a fresh loan, and could never get out.",
      definition:
        "- Europe's cloth dyers preferred **indigo** to **woad**, whose dye was pale and dull. **By the seventeenth century** European cloth producers persuaded their governments to **relax the ban on indigo import**.\n" +
        "- **By the end of the eighteenth century** Britain began to **industrialise**; its cotton production expanded and created an enormous demand for dyes. Supplies from the Caribbean collapsed, and India's share of Britain's indigo imports rose from about 30 per cent in 1788 to 95 per cent in 1810.\n" +
        "- As the indigo trade grew, **commercial agents and officials of the Company began investing** in indigo. **Attracted by the prospect of high profits**, many Scotsmen and Englishmen came to India and became **planters**.\n" +
        "- Two systems: **nij** cultivation, on land the planter controlled with hired labour; and **ryoti**, where the planter made the **ryot sign a contract (satta)** and gave a cash advance.\n" +
        "- The trap: when the crop was delivered after the harvest, a **new loan** was given and the cycle began again. The **price** paid for indigo was **very low**. Planters **insisted on the best soils**, where peasants preferred to grow rice. Indigo had **deep roots** and **exhausted the soil**.\n" +
        "- In **March 1859** thousands of ryots in Bengal refused to grow indigo: the **Blue Rebellion**. They felt they had the **support of local zamindars and village headmen**. **Women turned up to fight with pots, pans and kitchen implements.** The **Indigo Commission** (1860) held the planters guilty. In **1917 Gandhiji** went to **Champaran** in Bihar for the indigo peasants.",
      table: {
        columns: ["Point", "What to remember"],
        rows: [
          { cells: ["Relaxing the ban on indigo", "By the seventeenth century, pushed by European cloth producers"] },
          { cells: ["Britain industrialises", "By the end of the eighteenth century"] },
          {
            cells: ["Why planters came", "The prospect of high profits"],
            pyqExampleId: "904a707e-85ca-47ca-b46d-c76c456e22a0",
            noteAmber: "Paper II, August 2023: Company agents invested and Scotsmen and Englishmen became planters, drawn by profits.",
          },
          { cells: ["Soil", "Planters wanted the best soils; deep roots exhausted them"] },
          { cells: ["Blue Rebellion", "March 1859, Bengal; zamindars and headmen backed the ryots"] },
          { cells: ["Champaran", "1917, Gandhiji's movement for indigo peasants"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A ryot delivers his indigo, receives a small price and is at once given another advance for next season. Why can he not escape indigo?",
        steps: [
          "The low price does not cover his loan and his costs.",
          "The new advance binds him to grow indigo again, so the cycle of loans continues.",
        ],
        answer: "Each harvest ends in a new loan at a low price, so he stays in debt and must keep growing indigo",
      },
      practiceSet: [
        { prompt: "Which plant's dye was pale and dull compared with indigo?", answer: "Woad" },
        { prompt: "What was the indigo contract a ryot signed called?", answer: "A satta" },
        { prompt: "Did indigo have shallow or deep roots?", answer: "Deep roots, which exhausted the soil" },
        { prompt: "Where did Gandhiji go in 1917 for indigo peasants?", answer: "Champaran" },
      ],
      pyqExampleId: "81d09eaf-ca28-42ed-99cd-66291d14c90b",
      traps: [
        {
          title: "Seventeenth for the ban, eighteenth for industry",
          body: "The ban on indigo was relaxed by the seventeenth century; Britain began to industrialise by the end of the eighteenth. A reason that moves industry into the seventeenth century is wrong.",
        },
        {
          title: "Deep roots, not shallow",
          body: "A statement that indigo did not have deep roots is false. Its deep roots exhausted the soil.",
        },
      ],
    },
  ],
};
