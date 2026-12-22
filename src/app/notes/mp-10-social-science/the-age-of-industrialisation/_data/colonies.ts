import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_AI_COLONIES_NOTE: SubtopicNote = {
  subtopicName: "Industrialisation in the Colonies",
  title: "Industrialisation in the Colonies: Indian Textiles, Gomasthas and Manchester Cloth",
  oneLineDefinition:
    "Indian silk and cotton led the world textile market until the East India Company took control of the weavers and cheap Manchester cloth took away their markets.",
  whyItMatters:
    "3 questions: the 2023 paper gave a true or false on India's lead in the international market for fine textiles, and the 2024 paper asked, each for 2 marks, two functions of the gumasta (gomastha) and the problem weavers and artisans faced at the end of the nineteenth century. The weavers' problems in the last concept answer that question, in the right order of time.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxai-textiles",
      name: "The age of Indian textiles",
      intuition:
        "Long before machines, the finest cloth in the world came from Indian looms. Camels carried it over mountain passes and ships carried it across the seas, all through a chain of Indian merchants.",
      definition:
        "- Before the age of machine industries, **silk and cotton goods from India dominated the international market** in textiles. Coarse cottons were made in many countries, but the **finer varieties** often came from India.\n" +
        "- **Supply merchants** linked port towns to inland regions: they gave advances to weavers, collected the woven cloth and carried it to the ports. At the port, **brokers** of the big shippers and export merchants settled the price.\n" +
        "- By the **1750s** this network, controlled by Indian merchants, was breaking down. European companies first won concessions from local courts, then **monopoly rights** to trade.\n" +
        "- The old ports of **Surat and Hoogly** declined. Trade through Surat was worth **Rs 16 million** in the last years of the seventeenth century and fell to **Rs 3 million** by the **1740s**. Credit dried up and local bankers went bankrupt.\n" +
        "- **Bombay and Calcutta** grew instead. This shift from old ports to new ones was a sign of growing colonial power: trade through them was controlled by European companies and carried in European ships.",
      table: {
        columns: ["Place or route", "Where it lies", "Its part in the textile trade"],
        rows: [
          {
            cells: ["India's fine textiles", "India's weaving villages", "Silk and fine cotton goods dominated the international market before machine industries"],
            noteAmber: "Board 2023 asked this as a true or false (it is true).",
          },
          { cells: ["The land route", "From Punjab to Afghanistan, eastern Persia and Central Asia", "Armenian and Persian merchants carried bales of cloth on camel back via the north-west frontier, through passes and deserts"] },
          { cells: ["Surat", "On the Gujarat coast", "Linked India to the Gulf and Red Sea ports"] },
          { cells: ["Masulipatam", "On the Coromandel coast", "Had trade links with Southeast Asian ports"] },
          { cells: ["Hoogly", "In Bengal", "Had trade links with Southeast Asian ports"] },
          { cells: ["Bombay and Calcutta", "Bombay on the west coast, Calcutta in Bengal", "New ports that grew as Surat and Hoogly decayed; their trade was run by European companies"] },
        ],
      },
      practiceSet: [
        { prompt: "Which port on the Gujarat coast linked India to the Gulf and the Red Sea ports?", answer: "Surat" },
        { prompt: "To what value had trade through Surat fallen by the 1740s?", answer: "Rs 3 million, from Rs 16 million in the last years of the seventeenth century" },
        { prompt: "Which two ports grew as Surat and Hoogly declined?", answer: "Bombay and Calcutta" },
      ],
      pyqExampleId: "d8bc86cf-4a94-4427-a287-69bcc4cc280d",
      traps: [
        {
          title: "India made only coarse cloth",
          body: "Coarse cotton was made in many countries. The finer varieties often came from India, and that is why India led the world market.",
        },
        {
          title: "Masulipatam in Bengal",
          body: "Masulipatam is on the Coromandel coast. Hoogly is the port in Bengal, and Surat is on the Gujarat coast.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxai-gomastha",
      name: "How the Company controlled the weavers",
      intuition:
        "Before, a weaver could sell to whichever buyer paid best. The Company wanted cloth cheap and regular, so it sent its own man into the village and tied the weaver with a loan.",
      definition:
        "- Before it won political power in **Bengal and Carnatic** in the **1760s and 1770s**, the Company competed with French, Dutch and Portuguese traders and local traders for cloth, so weavers could **bargain** for a good price.\n" +
        "- Once it had political power, the Company claimed a **monopoly right to trade** and built a system to remove competition, control costs and get regular supplies.\n" +
        "- **First step:** it tried to remove the old traders and brokers and appointed a **paid servant called the gomastha** to **supervise weavers, collect supplies and examine the quality of cloth**.\n" +
        "- **Second step, the system of advances:** once an order was placed, weavers got **loans to buy raw material**. A weaver who took a loan had to **hand over the cloth to the gomastha** and could not sell it to any other trader.\n" +
        "- Weavers leased out their land and gave all their time to weaving; women and children worked at different stages.\n" +
        "- **Clashes:** the gomasthas were **outsiders** with no social link to the village. They acted arrogantly, came with **sepoys and peons**, and punished weavers for delays, often by beating and flogging. The Company's price was miserably low and the loans tied weavers to it.\n" +
        "- **How weavers resisted:** in Carnatic and Bengal many **deserted their villages** and set up looms where they had relatives; some **revolted** with village traders; many refused loans, closed their workshops and became **agricultural labourers**.",
      formula: {
        label: "Two steps of Company control",
        latex:
          "\\text{remove traders and brokers} + \\text{appoint gomasthas} \\rightarrow \\text{advances tie the weaver to the Company}",
      },
      authoredExample: {
        prompt: "Why did weavers clash with the gomasthas? Give two reasons.",
        steps: [
          "The gomasthas were outsiders with no long-term link with the village. They acted arrogantly, marched in with sepoys and peons and beat weavers for delays in supply.",
          "Weavers lost the chance to bargain and sell to other buyers: the Company paid a miserably low price, and the loans they had taken tied them to the Company.",
        ],
        answer: "The gomasthas were harsh outsiders, and the weavers got low prices while their loans tied them to the Company",
      },
      selfCheckExample: {
        prompt: "How did the system of advances stop Company weavers from selling cloth to other buyers?",
        steps: [
          "When an order was placed, weavers were given loans to buy raw material.",
          "A weaver who took a loan had to hand over the cloth to the gomastha and could not take it to any other trader.",
        ],
        answer: "The loan bound the weaver to deliver the cloth only to the Company's gomastha",
      },
      practiceSet: [
        { prompt: "Where does the word sepoy come from?", answer: "It is how the British said sipahi, an Indian soldier in the service of the British" },
        { prompt: "Name two ways in which weavers resisted the Company.", answer: "They deserted their villages and migrated, and some revolted with village traders (others refused loans and took to farm labour)" },
        { prompt: "In which two regions did the Company establish political power in the 1760s and 1770s?", answer: "Bengal and Carnatic" },
      ],
      pyqExampleId: "e0cf2eaf-3b04-44c0-93aa-9fa650021e1b",
      traps: [
        {
          title: "The gomastha as a village trader",
          body: "The gomastha was a paid servant of the East India Company and an outsider. The old supply merchants were the ones who had lived in the weaving villages.",
        },
        {
          title: "Company power cut exports at once",
          body: "It did not at first. British cotton mills had not yet grown, Indian fine cloth was in great demand in Europe, and the Company wanted to export more.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxai-manchester",
      name: "Manchester comes to India: the weavers' problems",
      intuition:
        "First the weavers lost their buyers abroad, then their buyers at home to cheap British cloth, then even the raw cotton they needed got costly. Each blow came from a different change in the world.",
      definition:
        "- In **1772** a Company official, **Henry Patullo**, said the demand for Indian textiles could never fall. Yet from the early nineteenth century exports began a long decline: piece-goods were **33 per cent** of India's exports in **1811-12** and **no more than 3 per cent** by **1850-51**.\n" +
        "- British industrialists made their government put **import duties** on cotton textiles, so Manchester goods faced no competition in Britain. They also got the Company to sell British goods in India.\n" +
        "- Cotton piece-goods were **over 31 per cent** of the value of Indian imports by **1850** and **over 50 per cent** by the **1870s**.\n" +
        "- **Problem 1 (early nineteenth century):** two blows at once. The **export market collapsed** and the **local market shrank**, flooded with cheap Manchester goods made by machines.\n" +
        "- **Problem 2 (1860s):** the **American Civil War** cut off cotton from the US, so Britain turned to India. Raw cotton exports rose, its **price shot up**, and weavers had to buy it at very high prices.\n" +
        "- **Problem 3 (end of the nineteenth century):** **factories in India began production**, flooding the market with machine-made goods.",
      formula: {
        label: "The weavers' problems in time order",
        latex:
          "\\text{early 1800s: markets lost} \\rightarrow \\text{1860s: costly raw cotton} \\rightarrow \\text{late 1800s: Indian factory goods}",
      },
      authoredExample: {
        prompt: "Why did Indian cotton weavers face a shortage of good raw cotton in the 1860s?",
        steps: [
          "The American Civil War broke out and cotton supplies from the US to Britain were cut off.",
          "Britain turned to India, so raw cotton exports from India rose and its price shot up. Weavers were starved of supplies and had to buy raw cotton at very high prices.",
        ],
        answer: "The American Civil War sent Britain to India for raw cotton, so exports rose and the price became too high for weavers",
      },
      selfCheckExample: {
        prompt: "By how many percentage points did the share of piece-goods in India's exports fall between 1811-12 and 1850-51?",
        steps: [
          "The share was 33 per cent in 1811-12 and 3 per cent in 1850-51.",
          "33 minus 3 = 30 percentage points.",
        ],
        answer: "30 percentage points (from 33 to 3 per cent)",
      },
      practiceSet: [
        { prompt: "Which Company official said in 1772 that the demand for Indian textiles could never reduce?", answer: "Henry Patullo" },
        { prompt: "By the 1870s, what share of the value of Indian imports was cotton piece-goods?", answer: "Over 50 per cent" },
        { prompt: "Which two problems hit Indian cotton weavers at the same time in the early nineteenth century?", answer: "Their export market collapsed and the local market was flooded with Manchester imports" },
      ],
      traps: [
        {
          title: "The American Civil War helped weavers",
          body: "It hurt them. India's raw cotton went to Britain and its price shot up, so weaving could not pay.",
        },
        {
          title: "Mixing up exports and imports",
          body: "Indian cloth exports fell (33 to 3 per cent of exports) while British cloth imports rose (over 31 per cent of imports by 1850, over 50 per cent by the 1870s).",
        },
      ],
    },
  ],
};
