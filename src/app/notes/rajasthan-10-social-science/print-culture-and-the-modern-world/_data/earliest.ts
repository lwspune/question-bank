import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_PC_EARLIEST_NOTE: SubtopicNote = {
  subtopicName: "The First Printed Books",
  title: "The First Printed Books: China, Japan and Korea",
  oneLineDefinition:
    "Printing began in East Asia as hand printing from inked woodblocks; China printed books from AD 594, and the craft passed to Japan and Korea.",
  whyItMatters:
    "3 questions, all one-mark parts: calligraphy came twice (a blank in 2023 and \"what is calligraphy?\" in 2024), and 2026 asked two of the countries where printing first developed (China, Japan, Korea).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxpc-east-asia",
      name: "Print in China, Japan and Korea",
      intuition:
        "Long before Europe had a press, craftsmen in East Asia carved a whole page on a block of wood, inked it, and rubbed paper over it. Every early fact on this page grows out of that one method.",
      definition:
        "- The **earliest print technology** developed in **China, Japan and Korea**. It was a system of **hand printing**.\n" +
        "- **China:** from **AD 594** books were printed by rubbing paper (also a Chinese invention) against the inked surface of **woodblocks**. Only one side of the thin sheet could be printed, so the **accordion book** was folded and stitched at the side.\n" +
        "- For a long time the **imperial state** was China's biggest printer: it printed textbooks in huge numbers for the **civil service examinations**. By the seventeenth century merchants, rich women and others also used print, and reading became a leisure activity.\n" +
        "- **Japan:** **Buddhist missionaries from China** brought hand printing around **AD 768 to 770**. The oldest Japanese book, printed in **AD 868**, is the Buddhist **Diamond Sutra**.\n" +
        "- In **Edo** (later Tokyo), **Kitagawa Utamaro**, born in 1753, made **ukiyo** prints, \"pictures of the floating world\", which later influenced Manet, Monet and Van Gogh.\n" +
        "- **Korea:** the **Tripitaka Koreana** (mid-13th century) is a set of Buddhist scriptures on about 80,000 woodblocks. The **Jikji** (late 14th century) is among the world's oldest books printed with **movable metal type**.",
      table: {
        columns: ["Country", "Key fact", "Date"],
        rows: [
          {
            cells: ["China", "Books printed from inked woodblocks", "From AD 594"],
            noteAmber: "Board 2026 asked any two countries where printing first developed: write two of China, Japan and Korea.",
            pyqExampleId: "0815a72d-9cb6-4618-a355-69a454764407",
          },
          { cells: ["Japan", "Hand printing brought by Buddhist missionaries from China", "About AD 768 to 770"] },
          { cells: ["Japan", "Diamond Sutra, the oldest Japanese book", "AD 868"] },
          { cells: ["Korea", "Tripitaka Koreana on about 80,000 woodblocks", "Mid-13th century"] },
          { cells: ["Korea", "Jikji, printed with movable metal type", "Late 14th century"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the oldest Japanese book, printed in AD 868?", answer: "The Buddhist Diamond Sutra" },
        { prompt: "Who brought hand printing to Japan?", answer: "Buddhist missionaries from China" },
        { prompt: "Why was the Chinese accordion book folded and stitched at the side?", answer: "Because only one side of the thin, porous paper could be printed" },
        { prompt: "For whom did the imperial state of China print textbooks in large numbers?", answer: "For candidates of the civil service examinations" },
      ],
      selfCheckExample: {
        prompt: "How did the uses of print in China change by the seventeenth century?",
        steps: [
          "Earlier, print was used mostly by the imperial state and scholar-officials.",
          "As town life grew, merchants used print to collect trade information.",
          "Reading became a pastime: people read stories, poetry and plays, and rich women began to read and publish.",
        ],
        answer: "Print spread beyond scholar-officials to merchants and ordinary readers, and reading became a leisure activity",
      },
      pyqExampleId: "0815a72d-9cb6-4618-a355-69a454764407",
      traps: [
        {
          title: "Naming Germany or India as the first",
          body: "Gutenberg's press in Germany came much later, in the 1430s. Printing first developed in China, Japan and Korea.",
        },
        {
          title: "Woodblock means movable type",
          body: "China's early printing carved a whole page on one woodblock. Movable metal type, as in the Korean Jikji, is a different and later method.",
        },
        {
          title: "Mixing 594 and 868",
          body: "AD 594 is when books began to be printed in China. AD 868 is the date of the Diamond Sutra in Japan.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxpc-calligraphy",
      name: "Calligraphy and other words of early print",
      intuition:
        "Early printers wanted their pages to look as lovely as the best handwriting. So the first word you need here is the name for that handwriting.",
      definition:
        "- **Calligraphy:** the art of beautiful and stylised writing.\n" +
        "- Skilled Chinese craftsmen could copy the beauty of calligraphy with great accuracy on woodblocks.\n" +
        "- **Accordion book:** the traditional Chinese book, printed on one side, folded and stitched at the side.\n" +
        "- **Ukiyo:** \"pictures of the floating world\", Japanese prints of ordinary, mostly urban, life.",
      table: {
        columns: ["Word", "Meaning"],
        rows: [
          {
            cells: ["Calligraphy", "The art of beautiful and stylised writing"],
            noteAmber: "Board 2024 asked what calligraphy is, and Board 2023 asked it as a blank. Learn the book's words: beautiful and stylised writing.",
            pyqExampleId: "f6f24942-8c23-4436-b317-254faa31936f",
          },
          { cells: ["Accordion book", "A Chinese book printed on one side, folded and stitched at the side"] },
          { cells: ["Ukiyo", "Pictures of the floating world: prints of ordinary human life"] },
          { cells: ["Woodblock", "A wooden block carved with a page, inked and pressed on paper"] },
        ],
      },
      practiceSet: [
        { prompt: "What does ukiyo mean?", answer: "Pictures of the floating world" },
        { prompt: "In which city of Japan did Kitagawa Utamaro work?", answer: "Edo, later known as Tokyo" },
      ],
      selfCheckExample: {
        prompt: "Why were early Chinese prints admired even though they were made from woodblocks?",
        steps: [
          "Superbly skilled craftsmen carved the blocks.",
          "They could reproduce the beauty of calligraphy with remarkable accuracy.",
        ],
        answer: "Because skilled craftsmen copied the beauty of calligraphy accurately on the blocks",
      },
      pyqExampleId: "f6f24942-8c23-4436-b317-254faa31936f",
      traps: [
        {
          title: "Calligraphy as printing",
          body: "Calligraphy is beautiful handwriting, not a printing method. Printers only tried to copy it.",
        },
        {
          title: "Leaving out \"stylised\"",
          body: "Write the full meaning: beautiful and stylised writing. One word answers like \"good writing\" may lose the mark.",
        },
      ],
    },
  ],
};
