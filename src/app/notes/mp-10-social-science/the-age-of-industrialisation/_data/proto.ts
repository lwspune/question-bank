import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_AI_PROTO_NOTE: SubtopicNote = {
  subtopicName: "Before the Industrial Revolution",
  title: "Before the Industrial Revolution: Proto-industrialisation and the First Factories",
  oneLineDefinition:
    "Before factories, town merchants in Europe paid peasant families in the countryside to spin and weave for a world market. Historians call this stage proto-industrialisation.",
  whyItMatters:
    "2 questions: the 2023 paper asked, for 2 marks, why London was known as a finishing centre, and the 2026 paper gave a true or false on the cloth merchant who bought wool from staplers and carried it to the spinners.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxai-countryside",
      name: "Why merchants turned to the countryside",
      intuition:
        "A town merchant wants more cloth for a growing world market, but the town guilds keep newcomers out. In the village, poor families have lost the common lands and need extra money. The merchant and the village family need each other.",
      definition:
        "- **Proto** means the first or early form of something. **Proto-industrialisation** is large-scale production for an international market that came **before factories** and was not based on them.\n" +
        "- In the **seventeenth and eighteenth centuries**, merchants from European towns moved to the countryside. They gave money to peasants and artisans and got them to produce for an international market.\n" +
        "- **Why not in the towns?** Urban crafts and **trade guilds** were powerful. A guild was an association of producers: it trained craftspeople, controlled production, regulated competition and prices, and kept new people out of the trade. Rulers gave guilds the **monopoly right** to make and sell certain products, so new merchants could not set up in towns.\n" +
        "- **Why did peasants agree?** Open fields were disappearing and **commons were being enclosed**, so cottagers lost the firewood, berries, vegetables, hay and straw they once gathered. Their tiny plots could not give work to the whole family.\n" +
        "- Working for merchants let them **stay in the village** and keep farming their small plots. It added to a shrinking farm income and used all the family's labour.",
      formula: {
        label: "Frame for a why answer on proto-industrialisation",
        latex:
          "\\text{world demand grows} \\rightarrow \\text{guilds block the towns} \\rightarrow \\text{merchants go to villages} \\rightarrow \\text{peasants need income}",
      },
      authoredExample: {
        prompt: "Why could new merchants not expand production in the towns of Europe in the seventeenth century? Write two points.",
        steps: [
          "Town crafts and trade guilds were powerful. They controlled production, fixed competition and prices, and stopped new people from entering the trade.",
          "Rulers had given different guilds the monopoly right to produce and trade in particular products, so a new merchant found it hard to start a business in a town. The merchants therefore turned to the countryside.",
        ],
        answer: "Powerful guilds controlled production and kept newcomers out, and rulers had given them monopoly rights",
      },
      selfCheckExample: {
        prompt: "Give two reasons why poor peasant families in England eagerly took advances from merchants.",
        steps: [
          "Commons were being enclosed, so families who had lived off common land needed another source of income.",
          "Their plots were too small to keep the whole household busy. Working for merchants let them stay in the village, keep farming and add to their income.",
        ],
        answer: "They had lost the commons and their plots were too small; merchant work let them stay on the land and earn more",
      },
      practiceSet: [
        { prompt: "What does the word proto mean?", answer: "The first or early form of something" },
        { prompt: "Name two things cottagers gathered from common lands before the commons were enclosed.", answer: "Firewood and berries (also vegetables, hay and straw)" },
        { prompt: "Who gave the guilds the monopoly right to produce and trade in specific products?", answer: "The rulers" },
      ],
      traps: [
        {
          title: "Industrialisation began with the factory",
          body: "Large-scale production for an international market existed before factories. That earlier stage is proto-industrialisation, and it was carried out in village homes.",
        },
        {
          title: "Peasants left their land to work for merchants",
          body: "They did not leave. Merchant work let them remain in the countryside and go on farming their small plots; the extra income only added to what the land gave.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxai-clothier",
      name: "The clothier's chain and London, the finishing centre",
      intuition:
        "One bale of wool passed through many cottages before it became cloth fit to sell abroad. The merchant owned it at every stage and carried it from hand to hand, and only the last stage happened in the big city.",
      definition:
        "- Merchants lived in the **towns**, but the work was done mostly in the **countryside**. So town and village became closely linked.\n" +
        "- A **merchant clothier** in England bought wool from a **wool stapler** and carried it to the **spinners**. The yarn (thread) then went, stage by stage, to **weavers**, **fullers** and **dyers**.\n" +
        "- The **finishing was done in London**, and then the **export merchant** sold the cloth in the international market. That is why London came to be known as a **finishing centre**.\n" +
        "- The system was **controlled by merchants**, and the goods were made by a vast number of producers working on their **family farms, not in factories**.\n" +
        "- Each merchant employed **20 to 25 workers at each stage**, so one clothier controlled **hundreds of workers**.",
      table: {
        columns: ["Stage", "Who did it", "What happened"],
        rows: [
          {
            cells: ["Buying wool", "Wool stapler, then the merchant clothier", "The stapler sorted wool by its fibre; the clothier bought it and carried it to the spinners"],
            noteAmber: "Board 2026 asked this as a true or false (it is true).",
          },
          { cells: ["Spinning", "Spinners in village homes", "Wool was spun into yarn (thread)"] },
          { cells: ["Weaving", "Weavers", "The yarn was woven into cloth"] },
          { cells: ["Fulling", "Fullers", "The cloth was fulled, that is gathered by pleating"] },
          { cells: ["Dyeing", "Dyers", "The cloth was dyed"] },
          {
            cells: ["Finishing", "Workers in London", "The cloth was finished in London, the finishing centre"],
            noteAmber: "Board 2023 asked why London was known as the finishing centre.",
          },
          { cells: ["Selling", "Export merchant", "The finished cloth was sold in the international market"] },
        ],
      },
      practiceSet: [
        { prompt: "Who is a stapler?", answer: "A person who staples or sorts wool according to its fibre" },
        { prompt: "What does a fuller do?", answer: "Fulls cloth, that is gathers it by pleating" },
        { prompt: "About how many workers did each merchant employ at every stage of production?", answer: "20 to 25" },
      ],
      pyqExampleId: "8046bec3-d108-44b9-a560-e2ce95a6a562",
      traps: [
        {
          title: "The stapler sold yarn",
          body: "The stapler sold wool. It became yarn only after the spinners worked on it.",
        },
        {
          title: "London as the place where cloth was made",
          body: "Spinning, weaving, fulling and dyeing happened in the countryside. London only finished the cloth before the export merchant sold it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxai-factory",
      name: "The coming of the factory and the slow pace of change",
      intuition:
        "Big smoking mills dazzled people, so they forgot the small workshops where most work still went on. Machines were costly and broke down often, so owners were slow to buy them.",
      definition:
        "- The earliest factories in England came up by the **1730s**, but their number multiplied only in the **late eighteenth century**.\n" +
        "- **Cotton** was the first symbol of the new era. Britain imported **2.5 million pounds** of raw cotton in **1760** and **22 million pounds** by **1787**.\n" +
        "- Eighteenth-century inventions made each step (carding, twisting and spinning, rolling) work better: each worker produced more, and threads became stronger.\n" +
        "- **Richard Arkwright created the cotton mill.** The costly machines were set up in the mill, and all processes came **under one roof and one management**. This allowed careful supervision, a watch over quality and the regulation of labour.\n" +
        "- **Pace of change, four points:** (1) cotton led up to the **1840s**, then **iron and steel** led as railways spread (England from the 1840s, the colonies from the 1860s); by **1873** Britain exported iron and steel worth about **£77 million**, double its cotton export. (2) New industries could not easily push out old ones: at the end of the nineteenth century **less than 20 per cent** of workers were in technologically advanced sectors. (3) Small innovations drove growth in food processing, building, pottery, glass work, tanning and furniture making. (4) Technology spread slowly: it was expensive, machines broke down and repairs cost a lot.\n" +
        "- **The steam engine:** **James Watt** improved Newcomen's engine and patented it in **1781**; his friend Mathew Boulton made it but found no buyers for years. At the start of the nineteenth century England had **no more than 321** steam engines: 80 in cotton, nine in wool, the rest in mining, canal works and iron works.\n" +
        "- So the typical worker of the mid-nineteenth century was a **traditional craftsperson and labourer**, not a machine operator.",
      formula: {
        label: "Four points on the pace of industrial change",
        latex:
          "\\text{cotton, then iron and steel} \\rightarrow \\text{old industries stay} \\rightarrow \\text{small innovations} \\rightarrow \\text{slow spread of machines}",
      },
      authoredExample: {
        prompt: "Write two advantages of bringing all the processes of cloth production under one roof in a mill.",
        steps: [
          "The production process could be supervised more carefully, and the quality of the cloth could be watched.",
          "Labour could be regulated. All of this had been hard to do when production was spread over village homes.",
        ],
        answer: "Closer supervision and a watch over quality, and control over labour",
      },
      selfCheckExample: {
        prompt: "About how many times did Britain's import of raw cotton grow between 1760 and 1787?",
        steps: [
          "In 1760 the import was 2.5 million pounds; by 1787 it was 22 million pounds.",
          "22 divided by 2.5 is 8.8, so the import grew nearly nine times.",
        ],
        answer: "Nearly nine times (8.8 times), from 2.5 to 22 million pounds",
      },
      practiceSet: [
        { prompt: "Who created the cotton mill?", answer: "Richard Arkwright" },
        { prompt: "Which industry led British industrialisation after the 1840s?", answer: "The iron and steel industry" },
        { prompt: "Of England's 321 steam engines at the start of the nineteenth century, how many were outside the cotton and wool industries?", answer: "232 (321 minus 80 minus 9)" },
      ],
      traps: [
        {
          title: "James Watt invented the steam engine",
          body: "Watt improved the engine Newcomen had made and patented the new one in 1781.",
        },
        {
          title: "Machines spread quickly once invented",
          body: "They spread slowly. Machines were costly, broke down often and were costly to repair, and England had no more than 321 steam engines at the start of the nineteenth century.",
        },
        {
          title: "Factories replaced the old industries",
          body: "Even at the end of the nineteenth century less than 20 per cent of the workforce was in technologically advanced sectors; much textile output still came from homes.",
        },
      ],
    },
  ],
};
