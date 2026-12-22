import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_PC_ASIA_NOTE: SubtopicNote = {
  subtopicName: "The First Printed Books",
  title: "The First Printed Books",
  oneLineDefinition:
    "Printing began in East Asia: China printed books by hand from woodblocks from AD 594, and the craft spread to Japan and Korea long before Europe had a press.",
  whyItMatters:
    "2 questions. A 2023 two-mark answer asked in which countries print technology first developed, and a 2026 MCQ asked for the oldest printed book of Japan.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxpc-china-woodblock",
      name: "Hand printing in China",
      intuition:
        "Think of a rubber stamp cut from wood. Ink the carved block, lay thin paper on it and rub the back. That is how China printed books for about a thousand years before machines came.",
      definition:
        "- The earliest print technology grew up in **China, Japan and Korea**. It was a system of **hand printing**.\n" +
        "- From **AD 594**, Chinese books were printed by rubbing paper (also a Chinese invention) against the inked surface of **woodblocks**.\n" +
        "- The thin paper could take print on one side only, so the Chinese **accordion book** was folded and stitched at the side.\n" +
        "- For a long time the **imperial state** was the biggest printer. It printed huge numbers of textbooks for the **civil service examinations** that chose its officials.\n" +
        "- By the **seventeenth century** print had many users: merchants printed trade information, reading became a leisure activity, and rich women began to read and publish poetry and plays.\n" +
        "- In the **late nineteenth century** Western mechanical presses reached China and **Shanghai** became the centre of the new print culture.",
      table: {
        columns: ["When", "What happened in China"],
        rows: [
          { cells: ["From AD 594", "Books printed by hand from inked woodblocks"] },
          { cells: ["For a very long time", "The state printed textbooks for the civil service examinations"] },
          { cells: ["From the sixteenth century", "More examination candidates, so more printing"] },
          { cells: ["Seventeenth century", "Merchants, leisure readers and women writers used print"] },
          { cells: ["Late nineteenth century", "Western mechanical presses arrived; Shanghai became the print hub"] },
        ],
      },
      practiceSet: [
        { prompt: "What were Chinese books printed from by hand?", answer: "Inked woodblocks, with paper rubbed against them" },
        { prompt: "Why was the Chinese accordion book folded and stitched at the side?", answer: "The thin, porous paper could be printed on one side only" },
        { prompt: "Which city became the hub of the new print culture in China?", answer: "Shanghai" },
      ],
      pyqExampleId: "6381c0c9-f41e-4b67-bedc-0558a812e61b",
      traps: [
        {
          title: "Germany as the first home of print",
          body: "Gutenberg built Europe's first known press, but print began much earlier in China, Japan and Korea. A two-mark answer names all three countries.",
        },
        {
          title: "Early Chinese printing by machine",
          body: "Early Chinese printing was HAND printing from woodblocks. Mechanical presses came to China only in the late nineteenth century, from the West.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxpc-japan-korea",
      name: "Print in Japan and Korea",
      intuition:
        "Buddhist monks carried their holy books from one land to the next, and they carried the skill of printing with them. That is why the oldest printed works of Japan and Korea are Buddhist texts.",
      definition:
        "- **Buddhist missionaries from China** brought hand printing to Japan around **AD 768 to 770**.\n" +
        "- The oldest Japanese printed book is the Buddhist **Diamond Sutra**, with six sheets of text and woodcut pictures.\n" +
        "- Pictures were also printed on textiles, playing cards and paper money. In medieval Japan books were cheap and plentiful.\n" +
        "- In late eighteenth-century **Edo** (later Tokyo), **Kitagawa Utamaro** (born 1753) made **ukiyo** prints, \"pictures of the floating world\", showing ordinary city life. They influenced Manet, Monet and Van Gogh.\n" +
        "- **Korea:** the **Tripitaka Koreana** (mid-13th century) is a collection of Buddhist scriptures carved on about 80,000 woodblocks. The **Jikji** (late 14th century) is among the world's oldest books printed with **movable metal type**.",
      table: {
        columns: ["Work", "Country", "What to remember"],
        rows: [
          { cells: ["Diamond Sutra", "Japan", "Oldest Japanese printed book; Buddhist; six sheets with woodcuts"] },
          { cells: ["Ukiyo prints", "Japan (Edo)", "Kitagawa Utamaro's pictures of the floating world"] },
          { cells: ["Tripitaka Koreana", "Korea", "Buddhist scriptures on about 80,000 woodblocks; UNESCO Memory of the World Register, 2007"] },
          { cells: ["Jikji", "Korea", "Printed with movable metal type, late 14th century; on the UNESCO register in 2001"] },
        ],
      },
      practiceSet: [
        { prompt: "Who brought hand printing from China to Japan?", answer: "Buddhist missionaries" },
        { prompt: "What does the word ukiyo mean?", answer: "Pictures of the floating world" },
        { prompt: "Which Korean book is among the oldest printed with movable metal type?", answer: "The Jikji" },
      ],
      pyqExampleId: "7d9ae2ea-60fa-4561-af5a-5d19213a90da",
      traps: [
        {
          title: "The Tripitaka Koreana as a Japanese book",
          body: "The Tripitaka Koreana is KOREAN, carved on woodblocks. The oldest Japanese printed book is the Diamond Sutra. The MCQ puts both in its options.",
        },
        {
          title: "Ukiyo as a book title",
          body: "Ukiyo is an art form (prints of ordinary city life), and \"A Morning Scene\" is one such print by Shunman Kubo. Neither is the name of an old printed book.",
        },
      ],
    },
  ],
};
