import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_AI_COLONIES_NOTE: SubtopicNote = {
  subtopicName: "Industrialisation in the Colonies",
  title: "Industrialisation in the Colonies",
  oneLineDefinition:
    "Under the East India Company Indian weavers lost the freedom to bargain, then Manchester cloth took their markets, and later a war in America made raw cotton scarce and costly for them.",
  whyItMatters:
    "1 question. A 2023 one-line answer asked which country's civil war raised India's exports of raw cotton.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxai-weavers-woes",
      name: "The weavers' problems, one after another",
      intuition:
        "Indian weavers did not lose in one blow. First the Company tied them with loans, then cheap machine cloth flooded their markets, then their raw cotton was shipped away. Learn the problems in the order they came.",
      definition:
        "- Before the Company won political power in Bengal and the Carnatic in the **1760s and 1770s**, weavers could sell to French, Dutch, Portuguese and local traders, and bargain for the best price.\n" +
        "- The Company then appointed a paid servant, the **gomastha**, to supervise weavers, collect supplies and examine the quality of cloth. Weavers who took its **advances** had to hand their cloth to the gomastha alone.\n" +
        "- Gomasthas were outsiders who punished weavers for delays. Many weavers deserted their villages, revolted, or refused loans and took to farm labour.\n" +
        "- **Henry Patullo**, a Company official, claimed in **1772** that no other nation made cloth of such quality, so demand for it would last. Yet piece-goods fell from **33 per cent** of India's exports in **1811-12** to **3 per cent** by **1850-51**.\n" +
        "- Manchester goods, made by machines at low cost, flooded India: over **31 per cent** of the value of imports by **1850**, over **50 per cent** by the **1870s**.",
      table: {
        columns: ["Problem", "What happened to the weaver"],
        rows: [
          { cells: ["Export market collapsed", "British industrialists got import duties on cotton cloth, so Indian cloth lost its market in Britain"] },
          { cells: ["Local market shrank", "Cheap Manchester imports glutted Indian markets, and weavers could not compete"] },
          {
            cells: ["Raw cotton scarce", "When the American Civil War cut off US supplies, Britain turned to India; raw cotton exports and prices shot up"],
            noteAmber: "Board 2023 asked which country's civil war raised India's raw cotton exports.",
            pyqExampleId: "bbf8887e-fc4f-4a2e-8070-9644b65565cc",
          },
          { cells: ["Indian mills compete", "By the end of the nineteenth century factories in India also flooded the market with machine goods"] },
        ],
      },
      selfCheckExample: {
        prompt: "Who was a gomastha, and what were his duties?",
        steps: [
          "He was a paid servant appointed by the East India Company.",
          "He supervised weavers, collected supplies and examined the quality of cloth.",
        ],
        answer: "A paid Company servant who supervised weavers, collected supplies and checked cloth quality.",
      },
      practiceSet: [
        {
          prompt: "What share of India's exports were piece-goods in 1811-12, and what was it by 1850-51?",
          answer: "33 per cent in 1811-12, and no more than 3 per cent by 1850-51.",
        },
        {
          prompt: "Name the two problems Indian cotton weavers faced at the same time in the early nineteenth century.",
          answer: "Their export market collapsed, and their local market shrank as it was glutted with Manchester imports.",
        },
        {
          prompt: "Which Company official said in 1772 that the demand for Indian textiles could never reduce?",
          answer: "Henry Patullo",
        },
      ],
      pyqExampleId: "bbf8887e-fc4f-4a2e-8070-9644b65565cc",
      traps: [
        {
          title: "Britain's own civil war",
          body: "The war that cut off cotton was the American Civil War. Britain then turned to India for raw cotton. Write the USA, not Britain or India.",
        },
        {
          title: "The war helped Indian weavers",
          body: "Higher raw cotton exports helped the exporters, not the weavers. Weavers were starved of supplies and had to buy raw cotton at very high prices, so weaving could not pay.",
        },
      ],
    },
  ],
};
