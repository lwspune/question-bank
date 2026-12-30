import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_PC_EUROPE_NOTE: SubtopicNote = {
  subtopicName: "Print Comes to Europe",
  title: "Print Comes to Europe",
  oneLineDefinition:
    "Paper and woodblocks reached Europe from China, and Johann Gutenberg's press then made it possible to print books far faster than any scribe could copy them.",
  whyItMatters:
    "11 questions, 9 of them from board papers. Gutenberg came up again and again, in 2023, 2025 and 2026: how print came to Europe, his contribution, the first book he printed and a source passage on his Bible in 2025.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxpc-europe-arrival",
      name: "From manuscripts to woodblocks in Europe",
      intuition:
        "Paper came first, then the idea of printing. But hand copying and carved blocks could not keep up with the demand for books.",
      definition:
        "- Chinese **paper** reached Europe through the silk route in the **eleventh century**. Scribes wrote manuscripts on it.\n" +
        "- In **1295**, **Marco Polo** returned from China with the knowledge of **woodblock printing**. Italians began printing books this way.\n" +
        "- Rich people and monasteries still wanted handwritten books on **vellum** (skin parchment) and looked down on printed ones.\n" +
        "- Demand grew: book fairs, booksellers with **50 or more scribes**. But copying was slow and costly, and manuscripts were fragile.\n" +
        "- By the early fifteenth century woodblocks printed textiles, playing cards and religious pictures.\n" +
        "- A faster way was needed: the press.",
      formula: {
        label: "Why a new technology was needed",
        latex: "\\text{rising demand for books} + \\text{slow costly copying} \\rightarrow \\text{printing press}",
      },
      authoredExample: {
        prompt: "Why could handwritten manuscripts not satisfy the growing demand for books in Europe? (3 marks)",
        steps: [
          "Copying was expensive, laborious and slow, so only a few copies could be made.",
          "Manuscripts were fragile and awkward to handle, and could not easily be carried or read.",
          "So they circulated only among a few, while more and more people wanted books.",
        ],
        answer: "Slow, costly copying of fragile books could not meet the demand",
      },
      selfCheckExample: {
        prompt: "Who bought the cheaper printed copies in university towns?",
        steps: ["Merchants and students; the aristocrats preferred expensive handwritten books."],
        answer: "Merchants and students",
      },
      practiceSet: [
        { prompt: "What is vellum?", answer: "A parchment made from animal skin" },
        { prompt: "What did Europe use woodblocks to print by the early fifteenth century?", answer: "Textiles, playing cards and religious pictures with brief texts" },
      ],
      pyqExampleId: "1af905f1-4284-4143-a2c6-86a8b8721354",
      traps: [
        {
          title: "Paper and print said to arrive together",
          body: "Paper came in the eleventh century; woodblock printing came after Marco Polo's return in 1295.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxpc-gutenberg",
      name: "Gutenberg and his press",
      intuition:
        "Gutenberg did not start from nothing. He put together a press that crushed olives and a goldsmith's skill at casting small metal pieces.",
      definition:
        "- **Johann Gutenberg** of Strasbourg developed the first known printing press in the **1430s** and perfected it by **1448**.\n" +
        "- He had seen **wine and olive presses**, polished stones, became a **master goldsmith** and made lead moulds.\n" +
        "- The **olive press** was the model; **moulds** cast metal letters; movable type could be rearranged and reused. It is called the **moveable type printing machine**.\n" +
        "- The first book was the **Bible**: about **180 copies** in three years.\n" +
        "- The press printed **250 sheets on one side per hour** and stayed the basic technology for **300 years**.",
      formula: {
        label: "A Gutenberg answer",
        latex: "\\text{his skills} \\rightarrow \\text{what he built} \\rightarrow \\text{first book} \\rightarrow \\text{effect on book production}",
      },
      authoredExample: {
        prompt: "Why was Gutenberg's method faster than printing from woodblocks? Explain. (3 marks)",
        steps: [
          "With woodblocks, a fresh block had to be carved by hand for each page.",
          "Gutenberg cast separate metal letters for all 26 characters that could be arranged into any page and used again.",
          "A screw press pushed paper onto the type, giving about 250 one sided sheets an hour.",
        ],
        answer: "Reusable movable letters and a press replaced slow carving and rubbing",
      },
      selfCheckExample: {
        prompt: "Which machine did Gutenberg take as his model, and for what did he use moulds?",
        steps: ["The olive press was the model.", "Moulds were used to cast metal type for the letters."],
        answer: "The olive press; casting metal letters",
      },
      practiceSet: [
        { prompt: "By which year had Gutenberg perfected his system?", answer: "1448" },
        { prompt: "Why was a researcher of the fifteenth century helped by print?", answer: "Books could be produced quickly in many identical copies with fewer copying errors" },
      ],
      pyqExampleId: "c94758a6-23b4-4254-9efc-623be84d2219",
      traps: [
        {
          title: "The press said to be the first printing of any kind",
          body: "China, Japan and Korea had printed by hand for centuries. Gutenberg built the first known press in Europe.",
        },
        {
          title: "Calling the first book a newspaper or almanac",
          body: "The first book Gutenberg printed was the Bible.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxpc-gutenberg-bible",
      name: "Gutenberg's Bible: print finished by hand",
      intuition:
        "Early printed books tried to look like manuscripts. So the press printed the black letters and artists added the colour.",
      definition:
        "- About **180 copies** were printed; **no more than 50** survive.\n" +
        "- The text was printed with metal type, but **borders were painted and illuminated by hand**. No two copies were the same.\n" +
        "- Buyers chose designs; elites liked that each copy was unique.\n" +
        "- Colour inside letters did two jobs.\n" +
        "- Printed books closely resembled manuscripts in look and layout.",
      table: {
        columns: ["Source question", "Answer to give"],
        rows: [
          {
            cells: ["Why colour the letters?", "To add colour to the page and to highlight the holy words"],
            noteAmber: "Board 2025 asked two benefits, and how borders were done, on a passage.",
            pyqExampleId: "17781b18-caf3-4ae2-853f-657030856d47",
          },
          { cells: ["How were borders finished?", "Designed, painted and illuminated by hand by artists"] },
          { cells: ["Why did elites like it?", "Each copy was unique, so no one else owned the same one"] },
        ],
      },
      practiceSet: [
        { prompt: "What did Gutenberg leave blank while printing the text in black?", answer: "Spaces where colour could be filled in by hand later" },
        { prompt: "Did the new press replace hand work at once?", answer: "No. Decoration was still done by hand" },
      ],
      pyqExampleId: "17781b18-caf3-4ae2-853f-657030856d47",
      traps: [
        {
          title: "Every copy called identical",
          body: "Hand painting made every copy different.",
        },
      ],
    },
  ],
};
