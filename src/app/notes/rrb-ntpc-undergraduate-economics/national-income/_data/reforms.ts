import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_XNI_REFORMS_NOTE: SubtopicNote = {
  subtopicName: "The 1991 Crisis and LPG Reforms",
  title: "The 1991 Crisis and LPG Reforms",
  oneLineDefinition:
    "Why India ran short of foreign exchange in 1991, the short-term stabilisation and long-term structural parts of the New Economic Policy, and what liberalisation, privatisation and globalisation each set out to do.",
  whyItMatters:
    "Ten questions in the bank, three from the shifts of May 2026 and seven from June, the biggest page of this chapter. Nine are EASY: the wrong options almost always describe more state control, so one rule clears most of them. The one MODERATE question asks which part of the package was short-term.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rruxnire-crisis",
      name: "Why the 1991 crisis came",
      intuition:
        "A country pays for imports in foreign currency. By mid-1991 India had spent beyond its means for years and its foreign exchange could pay for only about two weeks of imports. It had to borrow and change course.",
      definition:
        "The causes:\n" +
        "- A large **fiscal deficit**: the government spent far more than it earned.\n" +
        "- A large **current account deficit**: India paid out far more foreign currency than it earned.\n" +
        "- The **Gulf War** of 1990 to 1991 **raised** oil prices and cut the money Indians in the Gulf sent home.\n\n" +
        "What followed:\n" +
        "- **Foreign exchange reserves** fell to about **two weeks** of imports, and India **pledged gold** abroad to borrow.\n" +
        "- India took a loan from the **IMF**, and in **July 1991** the government of P.V. Narasimha Rao, with **Manmohan Singh** as Finance Minister, announced the New Economic Policy.",
      table: {
        columns: ["Cause or event", "What it was"],
        rows: [
          { cells: ["Fiscal deficit", "Government spending far above its income"], pyqExampleId: "40d3c963-f506-4c99-9b91-62390537f2fd" },
          { cells: ["Current account deficit", "Foreign currency paid out far above what came in"], pyqExampleId: "92451b54-20bd-45a3-9ec3-a1bc8a76a512" },
          { cells: ["Gulf War", "Oil prices rose"] },
          { cells: ["Reserves in mid-1991", "About two weeks of imports"] },
          { cells: ["Finance Minister in 1991", "Manmohan Singh"] },
        ],
      },
      pyqExampleId: "92451b54-20bd-45a3-9ec3-a1bc8a76a512",
      selfCheckExample: {
        prompt: "Did the Gulf War of 1990 to 1991 push oil prices up or down, and how did that affect India's foreign exchange?",
        steps: [
          "War in an oil region cut supply, so oil prices rose.",
          "India imports most of its oil, so it had to spend more foreign currency, draining its reserves.",
        ],
        answer: "Up, which drained India's foreign exchange reserves faster.",
      },
      practiceSet: [
        { prompt: "About how many weeks of imports could India's reserves pay for in mid-1991?", answer: "About two weeks" },
        { prompt: "Who was India's Finance Minister when the 1991 reforms began?", answer: "Manmohan Singh" },
        { prompt: "What did India pledge abroad to borrow in 1991?", answer: "Gold" },
      ],
      traps: [
        {
          title: "A surplus never causes a crisis",
          body: "Options such as an agricultural surplus, more gold or a jump in service exports or remittances would have **eased** the 1991 crisis. The causes were the **twin deficits**: fiscal and current account.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruxnire-package",
      name: "Stabilisation and structural reform",
      intuition:
        "A patient in crisis first needs the bleeding stopped, then a long change of habits. The 1991 package had the same two halves: quick measures to steady the economy, and slow ones to change how it worked.",
      definition:
        "The two halves of the New Economic Policy:\n" +
        "- **Stabilisation measures** (short-term): correct the **balance of payments** and control **inflation**. The rupee was devalued in July 1991.\n" +
        "- **Structural reform measures** (long-term): change the economy's rules through **liberalisation, privatisation and globalisation**: licensing removed, foreign investment welcomed, public firms opened up.\n\n" +
        "In the financial sector:\n" +
        "- The **Narasimham Committee** (1991) set out the banking reforms.\n" +
        "- **Interest rates** were **freed** instead of fixed, the money banks had to lock away was cut, and new **private banks** were allowed. The aim was a stable, more efficient financial sector.",
      table: {
        columns: ["Measure", "Term", "Aim"],
        rows: [
          { cells: ["Stabilisation", "Short-term", "Balance of payments and inflation"], pyqExampleId: "6cacb3c0-4651-4dc6-8c1d-fc87ce784fec" },
          { cells: ["Structural reform", "Long-term", "Liberalisation, privatisation, globalisation"] },
          { cells: ["Financial sector reform", "Long-term", "Freed interest rates, more efficient banks"], pyqExampleId: "b10978e4-652d-49c0-bda5-5420495789c1" },
        ],
      },
      pyqExampleId: "6cacb3c0-4651-4dc6-8c1d-fc87ce784fec",
      selfCheckExample: {
        prompt: "Was allowing new private banks in the 1990s a stabilisation measure or a structural reform?",
        steps: [
          "Stabilisation meant quick steps against the payments crisis and inflation.",
          "Letting private banks in changed how the banking system works over many years, so it was structural.",
        ],
        answer: "A structural reform.",
      },
      practiceSet: [
        { prompt: "Which committee of 1991 set out India's banking reforms?", answer: "The Narasimham Committee" },
        { prompt: "Were interest rates fixed or freed by the reforms after 1991?", answer: "Freed" },
        { prompt: "Which half of the 1991 package was long-term?", answer: "Structural reform" },
      ],
      traps: [
        {
          title: "FDI and disinvestment are structural",
          body: "Inviting **foreign investment** and **disinvestment** of public firms are **structural** (long-term) reforms. Only steadying the **balance of payments** and **inflation** is stabilisation.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruxnire-aims",
      name: "What LPG set out to do",
      intuition:
        "LPG stands for three moves away from control: let firms work freely, let private owners in, and let the world's trade and money in. Every aim of the reforms is one of the three.",
      definition:
        "The three parts:\n" +
        "- **Liberalisation**: remove barriers to trade and industry. Licences abolished, import controls eased, tariffs cut.\n" +
        "- **Privatisation**: more room for private firms and **competition**; the public sector's reserved list cut and its firms disinvested.\n" +
        "- **Globalisation**: open the economy to **global markets**. **Tax incentives** and easier rules were offered to **attract foreign investment**.\n\n" +
        "The result: GDP growth **rose clearly** above the old Hindu rate and became more lasting.\n\n" +
        "Speed move: in a question on the aims of 1991, strike out every option that means **more state control, more barriers or less foreign investment**. What is left is almost always the key.",
      table: {
        columns: ["Part", "Aim", "Example step"],
        rows: [
          { cells: ["Liberalisation", "Remove barriers to trade and industry", "Licensing abolished"], pyqExampleId: "0dd7548d-c79a-4b6e-995f-5901d050fe23" },
          { cells: ["Privatisation", "Private enterprise and competition", "Public firms disinvested"], pyqExampleId: "e05d3637-eaaf-4ae1-a7c9-6219da2a5946" },
          { cells: ["Globalisation", "Open up to global markets", "Tax incentives for foreign investors"], pyqExampleId: "e73ee9fb-41d9-4acf-a7d1-56bc6b3ea43d" },
          { cells: ["Result", "Faster, more lasting growth", "GDP growth above the Hindu rate"], pyqExampleId: "1951a6fa-dc94-486f-810f-531bd7cdd76c" },
        ],
      },
      pyqExampleId: "e73ee9fb-41d9-4acf-a7d1-56bc6b3ea43d",
      selfCheckExample: {
        prompt: "Options for an aim of the 1991 reforms: raise import duties, nationalise more banks, cut industrial licensing, ban foreign brands. Which is the aim?",
        steps: [
          "Raising duties, nationalising and banning brands all add state control or barriers, so strike them out.",
          "Cutting licensing removes a barrier, which is liberalisation.",
        ],
        answer: "Cut industrial licensing.",
      },
      practiceSet: [
        { prompt: "What does the P in LPG stand for?", answer: "Privatisation" },
        { prompt: "Which part of LPG means removing barriers to trade and industry?", answer: "Liberalisation" },
        { prompt: "Did India's growth rate rise or fall after the 1991 reforms?", answer: "It rose" },
      ],
      traps: [
        {
          title: "Tax breaks cost revenue",
          body: "Tax incentives for foreign investors **lower** tax revenue in the short run. Their purpose was to **attract foreign investment**, not to raise money for the government.",
        },
        {
          title: "Self-sufficiency was the old aim",
          body: "Self-sufficiency and protection were aims of the **planning decades**. The 1991 reforms aimed the other way: **opening up** to world markets.",
        },
      ],
    },
  ],
};
