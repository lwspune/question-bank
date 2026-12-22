import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_GW_CATTLE_NOTE: SubtopicNote = {
  subtopicName: "The Nineteenth Century (1815-1914)",
  title: "The Nineteenth Century (1815-1914)",
  oneLineDefinition:
    "In the nineteenth century goods, people and money moved across the world as never before, and in Africa a cattle disease called rinderpest helped European colonisers force Africans into wage work.",
  whyItMatters:
    "2 questions, both on rinderpest. 2024 asked its name as a fill in the blank, and a 2026 MCQ asked the continent it swept through (Africa). Learn the disease's name, the continent, and how it reached and crossed Africa.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxgw-flows",
      name: "The three flows of the world economy",
      intuition:
        "Picture three rivers running between countries. One carries goods like wheat and cloth. One carries people looking for work. One carries money for investment. In the nineteenth century all three rivers grew bigger and ran into each other.",
      definition:
        "- Economists see **three kinds of movement, or flows,** in international economic exchange.\n" +
        "- **Trade:** in the nineteenth century this meant mostly trade in **goods**, such as cloth or wheat.\n" +
        "- **Labour:** people **migrating** in search of work.\n" +
        "- **Capital:** money moved over long distances for **short-term or long-term investment**.\n" +
        "- The three were closely linked. Sometimes the link broke: the movement of labour was often more restricted than the movement of goods or capital.\n" +
        "- Nearly **50 million** people left Europe for **America and Australia** in this century; across the world about **150 million** left their homes for a better future.",
      formula: {
        label: "The nineteenth-century world economy",
        latex: "\\text{flow of goods} + \\text{flow of labour} + \\text{flow of capital} = \\text{an interlinked world economy}",
      },
      authoredExample: {
        prompt: "Name the three flows of international economic exchange and give one example of each from the nineteenth century.",
        steps: [
          "Flow of trade: goods such as cloth or wheat sold from one country to another.",
          "Flow of labour: people migrating for work, such as the millions who left Europe for America and Australia.",
          "Flow of capital: money sent over long distances to be invested for a short or a long term.",
        ],
        answer: "Trade in goods (wheat, cloth), migration of labour (Europe to America and Australia), and capital for investment",
      },
      selfCheckExample: {
        prompt: "Of the three flows, which was often the most restricted?",
        steps: [
          "Goods and money could usually cross borders more easily.",
          "Movement of people, the labour flow, was more often held back.",
        ],
        answer: "The flow of labour (migration)",
      },
      practiceSet: [
        { prompt: "To which two places did most of the 50 million European emigrants of the nineteenth century go?", answer: "America and Australia" },
        { prompt: "What does the flow of capital mean?", answer: "Money moved over long distances for short-term or long-term investment" },
      ],
      traps: [
        {
          title: "Trade taken to mean services",
          body: "In the nineteenth century the trade flow meant mainly trade in goods, like cloth or wheat.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxgw-cattle-plague",
      name: "Rinderpest: a cattle plague in Africa",
      intuition:
        "For an African family with land and cattle, there was no reason to work for someone else. Kill the cattle, and that family has to look for a wage. A disease did what the colonisers' laws had not fully done.",
      definition:
        "- Africa had plenty of land and a small population. Land and **livestock** fed families, so people rarely worked for a wage, and there were few goods to buy with wages anyway.\n" +
        "- Europeans came for Africa's land and minerals, to start **plantations and mines**. They could not find enough people willing to work for wages.\n" +
        "- To get workers they used **heavy taxes** payable only in wage money, new **inheritance laws** (only one family member could inherit land, so the rest had to find work), and **compounds** where mineworkers were shut in.\n" +
        "- **Rinderpest** is a fast-spreading **cattle disease**, also called **cattle plague**. It hit Africa in the last decade of the nineteenth century and destroyed people's livelihoods.\n" +
        "- With so few cattle left, whoever held them held power. Planters, mine owners and colonial governments seized what remained, which pushed Africans into the labour market and helped the Europeans **conquer and subdue Africa**.",
      table: {
        columns: ["Stage", "Where and when"],
        rows: [
          {
            cells: ["Arrival", "Late 1880s, in East Africa, with infected cattle from British Asia brought to feed Italian soldiers invading Eritrea"],
            noteAmber: "Board 2024 asked the disease's name as a blank: rinderpest, a cattle plague.",
            pyqExampleId: "827e145b-b4f8-4d0f-bc71-f90ab9d2a475",
          },
          { cells: ["Spread", "From the east towards the west, \"like forest fire\""] },
          { cells: ["Atlantic coast", "Reached in 1892"] },
          { cells: ["The Cape (Africa's southern tip)", "Reached five years after the Atlantic coast"] },
          { cells: ["Damage", "About 90 per cent of the cattle on its path died"] },
        ],
      },
      practiceSet: [
        { prompt: "Which colony were Italian soldiers invading when rinderpest entered Africa?", answer: "Eritrea, in East Africa" },
        { prompt: "Name two ways employers in Africa pushed people into wage work.", answer: "Any two: heavy taxes payable only from wages, inheritance laws letting only one family member inherit land, and confining mineworkers in compounds" },
        { prompt: "In which year did rinderpest reach the Cape, Africa's southern tip?", answer: "In 1897, five years after it reached the Atlantic coast in 1892" },
      ],
      pyqExampleId: "378e20bc-72be-432d-a7d5-e73c3c75d53d",
      traps: [
        {
          title: "Rinderpest taken as a human disease",
          body: "Rinderpest killed cattle. It hurt Africans by wiping out the livestock their living depended on.",
        },
        {
          title: "Rinderpest placed in Australia or South America",
          body: "Australia and South America are the wrong options. The cattle plague struck Africa, entering from the east.",
        },
        {
          title: "It moved from west to east",
          body: "It entered at the eastern side, near Eritrea, travelled west to the Atlantic coast, and then south to the Cape.",
        },
      ],
    },
  ],
};
