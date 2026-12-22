import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_GW_NINETEENTH_NOTE: SubtopicNote = {
  subtopicName: "The Nineteenth Century (1815-1914)",
  title: "The Nineteenth Century: Free Trade with India and Indentured Labour",
  oneLineDefinition:
    "In the nineteenth century British merchants won free trade with India, and lakhs of Indian workers went abroad on contracts as indentured labour.",
  whyItMatters:
    "2 questions, both short answers in the 2026 paper: what the indentured labour system was, and what effect the Charter Act had on Indian trade.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxgw-charter-act",
      name: "The Charter Act of 1813 and Indian trade",
      intuition:
        "Imagine one shop holding the only licence to sell in a town. When the licence is opened to everyone, many sellers rush in with cheap factory goods, and the town's own craftsmen lose their buyers.",
      definition:
        "- For a long time the **East India Company** alone could trade between Britain and India. This sole right is called a **monopoly**.\n" +
        "- The **Charter Act of 1813** ended this monopoly. The Company kept only its trade in **tea** and its trade **with China**.\n" +
        "- **British merchants were now free to trade with India.**\n" +
        "- **Effects:** cheap machine-made cloth from Britain flooded Indian markets; Indian weavers and handicrafts declined; India became a **supplier of raw materials** such as cotton and indigo and a **buyer of British factory goods**.",
      table: {
        columns: ["Before 1813", "After 1813"],
        rows: [
          { cells: ["Only the East India Company traded with India", "All British merchants could trade with India"] },
          { cells: ["Indian cloth sold well at home and abroad", "Cheap British cloth filled Indian markets"] },
          {
            cells: ["Indian handicrafts were strong", "Handicrafts declined and India sent out raw materials"],
            noteAmber: "Board 2026 asked the effect of the Charter Act on Indian trade.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Which two parts of trade did the East India Company keep after its monopoly ended?",
        steps: [
          "The Act took away the Company's sole right to trade with India.",
          "It still kept two trades for itself.",
        ],
        answer: "The tea trade and the trade with China.",
      },
      practiceSet: [
        { prompt: "What is a monopoly of trade?", answer: "The sole right of one company to carry on a trade" },
        { prompt: "Name two raw materials India supplied to Britain in the nineteenth century.", answer: "Any two such as cotton and indigo" },
        { prompt: "Who gained most when the Company's monopoly ended?", answer: "British merchants and British factory owners" },
      ],
      pyqExampleId: "a40ff4ca-ca48-49fe-9634-8908d2bfeac6",
      traps: [
        {
          title: "The Act ended all Company trade",
          body: "The Company lost only its monopoly of trade with India. It kept the tea trade and the trade with China.",
        },
        {
          title: "Writing only the rule",
          body: "\"Ended the monopoly\" is one point. A short answer also gives the effect: British goods flooded India and Indian handicrafts declined.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxgw-indenture",
      name: "Indentured labour",
      intuition:
        "A poor worker signs a paper promising to work far away for some years in return for the journey and a wage. Far from home, with few rights, he finds the work much harder than he was told.",
      definition:
        "- **Indentured labour:** a worker bound by a contract to work for an employer for a fixed time, to pay off the journey to a new country or home.\n" +
        "- In India the contract promised **return travel after five years** of work on the employer's plantation.\n" +
        "- Most Indian indentured workers came from **eastern Uttar Pradesh, Bihar, central India and the dry districts of Tamil Nadu**, where cottage industries had declined and land rents had risen.\n" +
        "- **Main destinations:** the Caribbean islands (Trinidad, Guyana, Surinam), **Mauritius** and **Fiji**. Tamil workers also went to Ceylon and Malaya, and workers were hired for tea gardens in Assam.\n" +
        "- Agents hired them, often with **false information** about the place, the work and the living conditions.\n" +
        "- Life was harsh, with **few legal rights**, so the system has been called a **new system of slavery**. Indian workers were called **girmitiyas**, from the word for the agreement.\n" +
        "- Nationalist leaders opposed it from the 1900s, and it was **abolished in 1921**.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          { cells: ["Contract", "Work for a fixed time, return travel promised"] },
          { cells: ["Came from", "Eastern UP, Bihar, central India, dry districts of Tamil Nadu"] },
          {
            cells: ["Went to", "Trinidad, Guyana, Surinam, Mauritius, Fiji"],
            noteAmber: "Board 2026 asked what the indentured labour system was.",
          },
          { cells: ["Abolished", "1921"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why did workers from Bihar and eastern Uttar Pradesh agree to go abroad as indentured labour?",
        steps: [
          "Cottage industries in their home regions had declined, so work was scarce.",
          "Land rents had risen, and many were poor or in debt.",
          "They hoped to escape poverty, and agents told them false stories of easy work.",
        ],
        answer: "Poverty at home, loss of cottage work and rising rents, along with false promises by agents.",
      },
      practiceSet: [
        { prompt: "Name two Caribbean islands to which Indian indentured workers went.", answer: "Any two of Trinidad, Guyana and Surinam" },
        { prompt: "In which year was indentured labour from India abolished?", answer: "1921" },
        { prompt: "Why is indenture called a new system of slavery?", answer: "Workers lived and worked in harsh conditions with few legal rights" },
      ],
      pyqExampleId: "10aab1c9-fe32-4e29-8833-811ae254a8d7",
      traps: [
        {
          title: "Indenture as a free choice of job",
          body: "The worker was bound by a contract for a fixed time and could not leave at will. That binding is what makes it indentured labour.",
        },
        {
          title: "Leaving out where they went",
          body: "A meaning answer is stronger with the places: the Caribbean, Mauritius and Fiji. Bihar was one of the main home regions.",
        },
      ],
    },
  ],
};
