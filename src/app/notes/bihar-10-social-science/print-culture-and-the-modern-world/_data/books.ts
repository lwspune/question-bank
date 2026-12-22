import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_PC_BOOKS_NOTE: SubtopicNote = {
  subtopicName: "The First Printed Books",
  title: "The First Printed Books",
  oneLineDefinition:
    "Printing began in China, where from AD 594 books were printed by hand from inked woodblocks, and the craft spread to Japan and Korea long before it reached Europe.",
  whyItMatters:
    "2 questions, both one-mark MCQs with the same answer: the country where printing started (2024) and the country credited with inventing printing (2026). The answer both times was China, so also learn the next steps in Japan and Korea, which make good wrong options.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxpc-woodblock",
      name: "How the first books were printed",
      intuition:
        "Carve your name backwards on a potato, dip it in ink and press it on paper: your name comes out the right way. Early Chinese printers did the same with whole pages carved on blocks of wood.",
      definition:
        "- The earliest print technology was a system of **hand printing**, developed in **China, Japan and Korea**.\n" +
        "- From **AD 594**, books in China were printed by **rubbing paper against the inked surface of woodblocks**. Paper too was invented in China.\n" +
        "- The thin paper could be printed on one side only, so the traditional Chinese **accordion book** was folded and stitched at the side.\n" +
        "- For a long time the **imperial state** was the main producer of print. It printed textbooks in vast numbers for the **civil service examinations** that chose its officials.\n" +
        "- By the **seventeenth century** print was used more widely: merchants used it for trade information, and reading became a leisure activity, with stories, poetry and plays, and rich women began to read. In the late nineteenth century **Shanghai** became the hub of a new print culture using Western mechanical presses.",
      authoredExample: {
        prompt: "Why did the imperial state of China print books in such large numbers?",
        steps: [
          "China had a huge bureaucracy that chose its officials through civil service examinations.",
          "Candidates needed textbooks for these examinations, so the state printed them in vast numbers.",
          "From the sixteenth century the number of candidates grew, and the volume of print grew with it.",
        ],
        answer: "To print textbooks for the civil service examinations, whose candidates kept growing in number",
      },
      selfCheckExample: {
        prompt: "Why was the traditional Chinese book folded like an accordion?",
        steps: [
          "The paper was thin and porous, so both sides could not be printed.",
          "The printed sheet was therefore folded and stitched at the side.",
        ],
        answer: "Only one side of the thin paper could be printed, so the sheet was folded and stitched",
      },
      practiceSet: [
        { prompt: "What was rubbed against inked woodblocks to print the first Chinese books?", answer: "Paper" },
        { prompt: "Which Chinese city became the hub of the new print culture in the late nineteenth century?", answer: "Shanghai" },
        { prompt: "Name one new group of readers that print reached in seventeenth-century China.", answer: "Merchants (or women)" },
      ],
      traps: [
        {
          title: "Woodblock printing is a machine",
          body: "The first printing was by hand: paper rubbed on inked woodblocks. Mechanical presses came to China only in the late nineteenth century, from the West.",
        },
        {
          title: "Only scholars read in China",
          body: "At first print served scholar-officials, but by the seventeenth century merchants, women and others read too.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxpc-eastasia",
      name: "China, Japan and Korea: firsts in print",
      intuition:
        "A new idea travels the way a cricket craze spreads from one town to the next. Printing began in China and moved first to its neighbours, Japan and Korea, centuries before Europe learned it.",
      definition:
        "- **China:** hand printing from woodblocks from **AD 594**. This is why China is credited with inventing printing.\n" +
        "- **Japan:** **Buddhist missionaries from China** brought hand printing around **AD 768-770**. The oldest Japanese book, the Buddhist **Diamond Sutra**, was printed in **AD 868**, with six sheets of text and woodcut pictures.\n" +
        "- **Korea:** the **Tripitaka Koreana**, Buddhist scriptures of the mid-thirteenth century, was carved on about **80,000 woodblocks**. The **Jikji**, printed in the late fourteenth century, is among the world's oldest books printed with **movable metal type**.\n" +
        "- **Europe:** Marco Polo brought knowledge of woodblock printing back to Italy from China in **1295**. Gutenberg in Germany built the first printing press in the **1430s**.",
      table: {
        columns: ["Country", "First in print", "Date"],
        rows: [
          {
            cells: ["China", "Hand printing from woodblocks", "From AD 594"],
            pyqExampleId: "5fdfe68a-39b8-497e-9093-fa1e69d2c1ee",
            noteAmber: "Board 2026 asked which country is credited with inventing printing.",
          },
          {
            cells: ["China", "Where printing started", "Earliest of all"],
            pyqExampleId: "83a99912-88a8-48da-b0fe-3e2b753309f1",
            noteAmber: "Board 2024 asked in which country printing started.",
          },
          { cells: ["Japan", "Diamond Sutra, the oldest Japanese book", "AD 868"] },
          { cells: ["Korea", "Jikji, printed with movable metal type", "Late fourteenth century"] },
          { cells: ["Germany", "Gutenberg's printing press", "1430s"] },
        ],
      },
      pyqExampleId: "5fdfe68a-39b8-497e-9093-fa1e69d2c1ee",
      practiceSet: [
        { prompt: "Who brought hand printing from China to Japan?", answer: "Buddhist missionaries" },
        { prompt: "What is the oldest Japanese printed book called?", answer: "The Diamond Sutra" },
        { prompt: "Who brought the knowledge of woodblock printing from China to Italy?", answer: "Marco Polo" },
      ],
      traps: [
        {
          title: "Germany because of Gutenberg",
          body: "Gutenberg built the first printing press in Germany in the 1430s, but printing itself began in China about eight centuries earlier. When asked where printing started, the answer is China.",
        },
        {
          title: "Korea or Japan as the first",
          body: "Japan and Korea learned printing from China. Korea's Jikji is famous for movable metal type, not for being the first printed book.",
        },
        {
          title: "Mixing up the Buddhist books",
          body: "The Diamond Sutra belongs to Japan (AD 868). The Tripitaka Koreana and the Jikji belong to Korea.",
        },
      ],
    },
  ],
};
