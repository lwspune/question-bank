import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_AI_BEFORE_NOTE: SubtopicNote = {
  subtopicName: "Before the Industrial Revolution",
  title: "Before the Industrial Revolution",
  oneLineDefinition:
    "Industrialisation is the growth of large-scale machine production in factories, but before factories there was proto-industrial production in village homes, and Indian silk and cotton led the world textile market.",
  whyItMatters:
    "3 questions. A 2024 written question asked what industrialisation is, a 2024 fill in the blank asked which Indian goods besides silk led the textile market, and a 2026 written question asked you to examine India's place in the world textile market before machine industries.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxai-what-it-means",
      name: "Industrialisation and the stage before it",
      intuition:
        "Most people think industry began with the first factory. The book asks you to look further back: long before mills, English and European villages were already making cloth for a world market, only by hand and at home.",
      definition:
        "- **Industrialisation** is the growth of industry in which goods are made on a large scale by machines in factories, rather than by hand in homes. It changes how people work and live.\n" +
        "- Even before factories, there was **large-scale production for an international market** in England and Europe. It was not based on factories. Historians call this phase **proto-industrialisation** (proto means the first or early form of something).\n" +
        "- In the 17th and 18th centuries, town merchants could not expand production in towns, because powerful **crafts and trade guilds** controlled production, prices and entry into each trade.\n" +
        "- So merchants went to the **countryside** and gave advances to poor peasants and artisans, who were losing the common lands they had depended on.\n" +
        "- England had its first factories by the **1730s**. Their numbers grew fast only from the **late eighteenth century**.",
      formula: {
        label: "From homes to mills",
        latex: "\\text{Proto-industrial (homes, by hand)} \\rightarrow \\text{Factory industry (mills, by machine)}",
      },
      authoredExample: {
        prompt: "Why did merchants in seventeenth-century Europe go to the villages to get goods made?",
        steps: [
          "World trade was growing and colonies were being acquired, so the demand for goods rose.",
          "Merchants could not expand production in the towns, where urban crafts and trade guilds controlled production and kept new people out.",
          "In the countryside poor peasants, who had lost the common lands, eagerly took the merchants' advances to produce goods at home.",
        ],
        answer:
          "Demand was rising, the town guilds blocked new producers, and village households were ready to work for the merchants' advances.",
      },
      selfCheckExample: {
        prompt: "What do historians call the phase of large-scale production for a world market that came before factories?",
        steps: ["It was production in homes, controlled by merchants, before mills spread.", "Proto means the first or early form."],
        answer: "Proto-industrialisation",
      },
      practiceSet: [
        {
          prompt: "Which city in England came to be known as a finishing centre for cloth?",
          answer: "London",
        },
        {
          prompt: "By which decade did the earliest factories come up in England?",
          answer: "The 1730s, though their number multiplied only in the late eighteenth century.",
        },
        {
          prompt: "What were guilds?",
          answer: "Associations of producers that trained craftspeople, controlled production, regulated competition and prices, and restricted the entry of new people into a trade.",
        },
      ],
      pyqExampleId: "309f704a-3eaa-43d8-a773-c71540b951b3",
      traps: [
        {
          title: "Industry began only with factories",
          body: "The book's point is that large-scale production for a world market existed before factories, in village homes. Mention proto-industrialisation if the answer has room.",
        },
        {
          title: "A definition with only one side",
          body: "Say both parts: goods made on a large scale, and made by machines in factories rather than by hand at home.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxai-world-textiles",
      name: "India's place in the world textile market",
      intuition:
        "Before Manchester, the world's finest cloth came from India. Coarse cotton was made in many lands, but buyers wanted Indian fine cotton and silk, and a long chain of Indian merchants and bankers carried it to the ports.",
      definition:
        "- Before machine industries, **silk and cotton goods from India** dominated the international textile market. The **finer varieties** of cotton often came from India.\n" +
        "- **Armenian and Persian merchants** took goods from Punjab to Afghanistan, eastern Persia and Central Asia, on camel back through mountain passes and across deserts.\n" +
        "- Inland, **supply merchants** paid weavers in advance and took the finished cloth down to the coast. There the **brokers** working for big shippers and export merchants settled a price with them.\n" +
        "- By the **1750s** this network, run by Indian merchants, was breaking down as European companies gained concessions and then monopoly rights. Surat and Hoogly declined; Bombay and Calcutta grew.",
      table: {
        columns: ["Pre-colonial port", "Coast", "Linked to"],
        rows: [
          {
            cells: ["Surat", "Gujarat coast", "The Gulf and the Red Sea ports"],
            noteAmber: "Board 2026 asked you to examine India's place in this market.",
            pyqExampleId: "08eeae52-3e34-484e-b4b2-6f135b3e0ed8",
          },
          { cells: ["Masulipatam", "Coromandel coast", "Southeast Asian ports"] },
          { cells: ["Hoogly", "Bengal", "Southeast Asian ports"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which two new ports grew as Surat and Hoogly decayed, and what did this shift show?",
        steps: [
          "As European companies took over trade, the old ports of the Indian merchants declined.",
          "Bombay and Calcutta grew, and the shift showed the growth of colonial power.",
        ],
        answer: "Bombay and Calcutta; the shift was a sign of growing colonial power.",
      },
      practiceSet: [
        { prompt: "Which merchants carried Indian textiles from Punjab to Central Asia?", answer: "Armenian and Persian merchants" },
        {
          prompt: "What did supply merchants do in the pre-colonial textile trade?",
          answer: "They gave advances to weavers, collected the woven cloth from weaving villages and carried it to the ports.",
        },
        {
          prompt: "By which decade was the network of Indian merchants breaking down?",
          answer: "The 1750s",
        },
      ],
      pyqExampleId: "08eeae52-3e34-484e-b4b2-6f135b3e0ed8",
      traps: [
        {
          title: "Wool or jute in the blank",
          body: "The pair the book names is silk and cotton. Wool and jute were not the goods with which India led the world market before machines.",
        },
        {
          title: "Mixing up the coasts",
          body: "Surat is on the Gujarat coast and faced west to the Gulf and Red Sea. Masulipatam on the Coromandel coast and Hoogly in Bengal faced east to Southeast Asia.",
        },
      ],
    },
  ],
};
