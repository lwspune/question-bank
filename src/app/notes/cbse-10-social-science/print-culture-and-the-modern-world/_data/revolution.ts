import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_PC_REVOLUTION_NOTE: SubtopicNote = {
  subtopicName: "The Print Revolution and Its Impact",
  title: "The Print Revolution and Its Impact",
  oneLineDefinition:
    "Mechanical printing made books cheap and plentiful, created readers out of listeners, spread religious dissent and frightened those in authority.",
  whyItMatters:
    "10 questions, 6 of them from board papers. A new reading culture was asked in 2023 and 2025, and the print revolution in 2023. Martin Luther came in 2024 and 2026, and people who feared print in 2025.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxpc-reading-public",
      name: "The print revolution and the new reading public",
      intuition:
        "When a book costs less and many copies exist, people who only listened to stories can now hold them. Those who cannot read still join by listening.",
      definition:
        "- **Print revolution:** the shift from hand printing to **mechanical printing**, which changed people's relation to knowledge and authority.\n" +
        "- Presses spread over most of Europe between **1450 and 1550**, helped by German printers.\n" +
        "- About **20 million** printed books reached European markets in the second half of the fifteenth century and about **200 million** in the sixteenth.\n" +
        "- Books were cheaper, so a **reading public** grew where there had been a **hearing public**.\n" +
        "- Literacy stayed low, so printers issued **illustrated ballads and folk tales** to be read aloud at village gatherings and taverns. Oral and reading cultures mixed.",
      formula: {
        label: "A reading culture answer",
        latex: "\\text{cheaper books} \\rightarrow \\text{wider readers} \\rightarrow \\text{reading aloud for the unlettered} \\rightarrow \\text{a mixed culture}",
      },
      authoredExample: {
        prompt: "How did the spread of presses after 1450 change book production in Europe? (3 marks)",
        steps: [
          "Between 1450 and 1550 presses were set up in most European countries, often with the help of German printers.",
          "Output boomed: about 20 million copies in the second half of the fifteenth century and about 200 million in the sixteenth.",
          "Each book now took less time and labour, so its price fell.",
        ],
        answer: "More presses meant far more books at lower cost",
      },
      selfCheckExample: {
        prompt: "What does it mean to say that a hearing public became a reading public?",
        steps: [
          "Earlier common people heard sacred texts and tales recited.",
          "With cheap books, more people could read them for themselves.",
        ],
        answer: "People moved from listening to stories to reading them",
      },
      practiceSet: [
        { prompt: "What is a ballad?", answer: "A historical account or folk tale in verse, usually sung or recited" },
        { prompt: "About how many printed books reached European markets in the sixteenth century?", answer: "About 200 million" },
      ],
      pyqExampleId: "94d94b8d-ae45-447c-aa77-9a06653ce0ba",
      traps: [
        {
          title: "Everyone could now read",
          body: "Literacy in most European countries stayed very low till the twentieth century.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxpc-luther",
      name: "Martin Luther and the Protestant Reformation",
      intuition:
        "A criticism nailed to one church door reaches one town. A printed one can reach thousands of readers in weeks.",
      definition:
        "- In **1517** **Martin Luther** wrote **Ninety Five Theses** against practices and rituals of the Roman Catholic Church. A printed copy was posted on a church door in **Wittenberg**, inviting debate.\n" +
        "- His writings were copied in vast numbers. This split the Church and began the **Protestant Reformation**.\n" +
        "- His **New Testament** translation sold **5,000 copies** within weeks; a second edition came within three months.\n" +
        "- He said printing was **the ultimate gift of God and the greatest one**.",
      table: {
        columns: ["Point", "Detail"],
        rows: [
          {
            cells: ["Role of print in the Reformation", "Luther's ideas spread fast and widely, challenging the Church"],
            noteAmber: "Board 2026 asked for it, and also to analyse the quote.",
            pyqExampleId: "ef528926-8621-49a0-b803-bf9e1c6cd204",
          },
          {
            cells: ["Who praised print as God's gift?", "Martin Luther"],
            noteAmber: "Board 2024, MCQ.",
            pyqExampleId: "d9b436b1-6733-44ba-9ec9-3f58949369c6",
          },
        ],
      },
      practiceSet: [
        { prompt: "What was the Protestant Reformation?", answer: "A sixteenth century movement to reform the Catholic Church, led by figures such as Luther" },
        { prompt: "How fast did the second edition of Luther's New Testament appear?", answer: "Within three months" },
      ],
      pyqExampleId: "ef528926-8621-49a0-b803-bf9e1c6cd204",
      traps: [
        {
          title: "Theses dated to the eighteenth century",
          body: "Luther wrote them in 1517, early in the sixteenth century.",
        },
        {
          title: "Luther said to oppose print",
          body: "He praised print. It was the Roman Catholic Church that moved to control it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxpc-fear-of-print",
      name: "Fear of print: Menocchio, Erasmus and the Index",
      intuition:
        "Rulers and scholars worried that once anyone could read anything, they could not control what people believed.",
      definition:
        "- **Fear:** uncontrolled reading might spread **rebellious and irreligious** ideas and destroy the authority of valuable writing. Kings, religious leaders, writers and artists shared it.\n" +
        "- **Menocchio**, a miller in Italy, read local books, formed his own view of God and Creation and was executed after **inquisition**.\n" +
        "- The Roman Church kept an **Index of Prohibited Books** from **1558** and controlled publishers and booksellers.\n" +
        "- **Erasmus**, a Catholic reformer, complained in **Adages** (1508) of swarms of new books that reduced the worth of good ones.",
      table: {
        columns: ["Person or step", "What to remember"],
        rows: [
          {
            cells: ["Not everyone welcomed print", "Fear of rebellious and irreligious thoughts; Church controls"],
            noteAmber: "Board 2025 asked for it with examples.",
            pyqExampleId: "f2adf917-c1c4-40ff-bf6c-a5f7091693de",
          },
          { cells: ["Menocchio", "A miller whose new reading of the Bible angered the Church; executed"] },
          { cells: ["Index of Prohibited Books", "Started by the Church in 1558"] },
          { cells: ["Erasmus", "Feared a glut of books, many of them worthless or scandalous"] },
        ],
      },
      practiceSet: [
        { prompt: "What was an inquisition?", answer: "A former Roman Catholic court that identified and punished heretics" },
        { prompt: "What does heretical mean?", answer: "Holding beliefs that go against the accepted teaching of the Church" },
      ],
      pyqExampleId: "f2adf917-c1c4-40ff-bf6c-a5f7091693de",
      traps: [
        {
          title: "Erasmus called a follower of Luther",
          body: "Erasmus criticised Catholic excesses but kept his distance from Luther, and he feared the flood of books.",
        },
      ],
    },
  ],
};
