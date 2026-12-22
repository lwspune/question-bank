import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_PC_EUROPE_NOTE: SubtopicNote = {
  subtopicName: "Print Comes to Europe",
  title: "Print Comes to Europe: Gutenberg, and Luther's Theses",
  oneLineDefinition:
    "Paper and woodblock printing reached Europe from China; then Gutenberg's press of the 1430s started a print revolution, which Martin Luther used to spread his challenge to the Church.",
  whyItMatters:
    "3 questions, all one-mark parts: 2023 asked which machine Gutenberg invented, 2024 who wrote the Ninety Five Theses (Martin Luther), and 2025 an MCQ on the meaning of vellum (parchment).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxpc-to-europe",
      name: "How print travelled to Europe",
      intuition:
        "Paper came first, carried along the old trade road from China. Then a traveller brought back the idea of woodblock printing. Handwritten books did not vanish at once; the rich kept them.",
      definition:
        "- Silk and spices from China came to Europe along the **silk route**. In the **eleventh century** Chinese **paper** reached Europe the same way. Scribes used it to write manuscripts.\n" +
        "- In **1295** the explorer **Marco Polo** returned to Italy from China with the knowledge of **woodblock printing**. Italians began producing books with woodblocks, and the method spread across Europe.\n" +
        "- **Luxury editions** were still **handwritten on vellum** for aristocrats and rich monastic libraries, who looked down on printed books. Merchants and students bought the cheaper printed copies.\n" +
        "- **Vellum:** a parchment made from the skin of animals.\n" +
        "- Handwritten manuscripts could not meet the rising demand. Copying was costly, slow and hard work, and manuscripts were fragile and awkward to carry. Booksellers hired many scribes, sometimes more than 50 for one bookseller.",
      table: {
        columns: ["When", "What came to Europe or changed"],
        rows: [
          { cells: ["Eleventh century", "Chinese paper arrived along the silk route"] },
          { cells: ["1295", "Marco Polo brought back woodblock printing from China"] },
          {
            cells: ["After that", "Luxury books still handwritten on vellum for the rich"],
            noteAmber: "Board 2025 asked the meaning of vellum: parchment, made from the skin of animals, not paper or palm leaves.",
            pyqExampleId: "3e8abbc4-c77a-41f3-b8ab-d518f5edf726",
          },
          { cells: ["Early fifteenth century", "Woodblocks widely used to print textiles, playing cards and religious pictures"] },
        ],
      },
      practiceSet: [
        { prompt: "By which route did Chinese paper reach Europe?", answer: "The silk route" },
        { prompt: "Who brought the knowledge of woodblock printing from China to Italy?", answer: "Marco Polo" },
        { prompt: "Who bought the cheaper printed books in Europe?", answer: "Merchants and students in the university towns" },
      ],
      selfCheckExample: {
        prompt: "Why could handwritten manuscripts not meet the demand for books in Europe?",
        steps: [
          "Copying by hand was expensive, laborious and slow.",
          "Manuscripts were fragile, awkward to handle and could not be carried around easily.",
          "So their circulation stayed limited while demand kept rising.",
        ],
        answer: "Because copying was costly and slow, and manuscripts were fragile and hard to carry, so too few could be made",
      },
      pyqExampleId: "3e8abbc4-c77a-41f3-b8ab-d518f5edf726",
      traps: [
        {
          title: "Vellum as paper",
          body: "Vellum is not paper. It is a parchment made from animal skin, used for costly handwritten books.",
        },
        {
          title: "Marco Polo as the inventor",
          body: "Marco Polo did not invent woodblock printing. China already had it; he carried the knowledge back to Italy in 1295.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxpc-gutenberg",
      name: "Gutenberg's printing press and the print revolution",
      intuition:
        "Gutenberg had grown up around presses for olives and wine and had worked with metal moulds. He joined those two skills into one machine.",
      definition:
        "- At **Strasbourg, Germany**, **Johann Gutenberg** developed the **first-known printing press** in the **1430s**.\n" +
        "- He was a merchant's son who had seen **wine and olive presses** as a child, and later became a master **goldsmith** who made **lead moulds**.\n" +
        "- The **olive press** was the model for the printing press; the **moulds** were used to cast **metal types** for the letters.\n" +
        "- By **1448** he had perfected the system. The **first book** he printed was the **Bible**: about **180 copies** in **three years**, of which no more than 50 survive.\n" +
        "- Between **1450 and 1550**, presses were set up in most countries of Europe. The shift from hand printing to mechanical printing led to the **print revolution**.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          {
            cells: ["Machine invented", "The printing press, at Strasbourg in the 1430s"],
            noteAmber: "Board 2023 asked which machine Gutenberg invented: the printing press.",
            pyqExampleId: "3b4e1da6-b66a-4ec3-a378-51fe340d2785",
          },
          { cells: ["Model used", "The olive press"] },
          { cells: ["Letters made from", "Metal types cast in moulds"] },
          { cells: ["First book printed", "The Bible, about 180 copies"] },
          { cells: ["System perfected", "By 1448"] },
        ],
      },
      practiceSet: [
        { prompt: "Which press gave Gutenberg the model for his printing press?", answer: "The olive press" },
        { prompt: "What was the first book Gutenberg printed?", answer: "The Bible" },
        { prompt: "What is the shift from hand printing to mechanical printing called?", answer: "The print revolution" },
      ],
      selfCheckExample: {
        prompt: "How did Gutenberg's early life help him design the printing press?",
        steps: [
          "As a child he had seen wine and olive presses on his family's estate.",
          "As a goldsmith he had learnt to make lead moulds.",
          "He used the olive press as the model, and moulds to cast metal letters.",
        ],
        answer: "He combined the olive press he knew from childhood with the moulds he used as a goldsmith",
      },
      pyqExampleId: "3b4e1da6-b66a-4ec3-a378-51fe340d2785",
      traps: [
        {
          title: "Gutenberg and the first print ever",
          body: "Gutenberg made the first-known printing PRESS in Europe. Printing itself began centuries earlier in China, Japan and Korea.",
        },
        {
          title: "Mixing up 1430s and 1448",
          body: "He developed the press in the 1430s and perfected the system by 1448.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxpc-luther",
      name: "Martin Luther and the Reformation",
      intuition:
        "One man nailed up a list of complaints against the Church, and the new presses copied it faster than anyone could stop it. That is why Luther praised print.",
      definition:
        "- In **1517** the religious reformer **Martin Luther** wrote the **Ninety Five Theses**, criticising many practices and rituals of the **Roman Catholic Church**.\n" +
        "- A printed copy was posted on a church door in **Wittenberg**, challenging the Church to debate his ideas.\n" +
        "- His writings were reproduced in vast numbers. This led to a division in the Church and the start of the **Protestant Reformation**, a sixteenth-century movement to reform the Catholic Church.\n" +
        "- His translation of the **New Testament** sold **5,000 copies** in a few weeks, and a second edition came within three months.\n" +
        "- Luther said: \"Printing is the ultimate gift of God and the greatest one.\"",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          {
            cells: ["Writer of the Ninety Five Theses", "Martin Luther, in 1517"],
            noteAmber: "Board 2024 asked who wrote the Ninety Five Theses: Martin Luther.",
            pyqExampleId: "f05a65fb-9b96-4776-bbfa-f4ee3a140827",
          },
          { cells: ["What they criticised", "Practices and rituals of the Roman Catholic Church"] },
          { cells: ["Where posted", "On a church door in Wittenberg"] },
          { cells: ["Result", "A split in the Church and the Protestant Reformation"] },
        ],
      },
      practiceSet: [
        { prompt: "On which town's church door was a copy of Luther's theses posted?", answer: "Wittenberg" },
        { prompt: "How many copies of Luther's New Testament were sold within a few weeks?", answer: "5,000" },
        { prompt: "What did Luther call printing?", answer: "The ultimate gift of God and the greatest one" },
      ],
      selfCheckExample: {
        prompt: "Why was Martin Luther in favour of print?",
        steps: [
          "His writings were printed in vast numbers and read widely.",
          "This spread his ideas quickly and helped begin the Reformation.",
        ],
        answer: "Because print spread his writings widely and quickly, which helped start the Protestant Reformation",
      },
      pyqExampleId: "f05a65fb-9b96-4776-bbfa-f4ee3a140827",
      traps: [
        {
          title: "Luther against the press",
          body: "Luther praised print as God's greatest gift. It was the Roman Catholic Church that later tried to control printing.",
        },
        {
          title: "Luther as a Catholic leader",
          body: "Luther criticised the Roman Catholic Church and was one of the main Protestant reformers.",
        },
      ],
    },
  ],
};
