import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_PC_EUROPE_NOTE: SubtopicNote = {
  subtopicName: "Print Comes to Europe",
  title: "Print Comes to Europe",
  oneLineDefinition:
    "Paper and woodblock printing reached Europe from China, and in the 1430s Johann Gutenberg built the first known printing press with metal type, which started the print revolution.",
  whyItMatters:
    "1 question. A 2023 two-mark answer asked what Johann Gutenberg did in the field of printing.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxpc-gutenberg-press",
      name: "Gutenberg and the printing press",
      intuition:
        "Gutenberg grew up watching farm presses squeeze olives, and he later learnt to cast metal in moulds. He joined the two ideas: a press to push paper hard onto letters, and letters cast in metal.",
      definition:
        "- **How print reached Europe:** Chinese paper came along the **silk route** in the eleventh century. In **1295 Marco Polo** returned to Italy from China with the knowledge of woodblock printing, and Italians began printing books with woodblocks.\n" +
        "- Handwritten books could not meet the growing demand: copying was costly, slow and hard work, and manuscripts were fragile.\n" +
        "- **Johann Gutenberg**, the son of a merchant, was a master goldsmith who knew how to make lead moulds. At **Strasbourg, Germany**, he developed the **first known printing press in the 1430s**.\n" +
        "- The **olive press** was the model for his press, and **moulds** were used to cast **metal types** for the letters of the alphabet.\n" +
        "- By **1448** he perfected the system. His first book was the **Bible**: about 180 copies, which took three years.\n" +
        "- He made metal types for the 26 letters of the Roman alphabet that could be moved around to make words: the **movable type printing machine**. It stayed the basic print technology for the next 300 years.",
      table: {
        columns: ["When", "What happened"],
        rows: [
          { cells: ["Eleventh century", "Chinese paper reached Europe by the silk route"] },
          { cells: ["1295", "Marco Polo brought woodblock printing knowledge from China to Italy"] },
          { cells: ["Early fifteenth century", "Woodblocks widely used for textiles, playing cards and religious pictures"] },
          { cells: ["1430s", "Gutenberg developed the first known printing press at Strasbourg"] },
          { cells: ["1448", "Gutenberg perfected the system; the Bible was his first printed book"] },
          { cells: ["1450 to 1550", "Printing presses set up in most countries of Europe"] },
          { cells: ["Sixteenth century", "About 200 million printed copies in Europe's markets"] },
        ],
      },
      practiceSet: [
        { prompt: "Which explorer brought the knowledge of woodblock printing from China to Italy?", answer: "Marco Polo (1295)" },
        { prompt: "Which press was the model for Gutenberg's printing press?", answer: "The olive press" },
        { prompt: "What was vellum, used for luxury handwritten books?", answer: "A parchment made from the skin of animals" },
      ],
      pyqExampleId: "c83d643a-9074-4506-bd16-dfe651263dfc",
      traps: [
        {
          title: "Gutenberg's first book as a storybook",
          body: "Gutenberg's first printed book was the BIBLE. Its borders and colours were still painted by hand, so no two copies were alike.",
        },
        {
          title: "Print wiping out handwritten books at once",
          body: "The new press did not end hand-made books at once. Early printed books looked like manuscripts, and rich buyers had the pages decorated by hand.",
        },
        {
          title: "One point for two marks",
          body: "\"What did Gutenberg do?\" needs two points: the press built on the olive press model with metal type from moulds, and the system perfected by 1448 with the Bible as his first book. One line earns one mark.",
        },
      ],
    },
  ],
};
