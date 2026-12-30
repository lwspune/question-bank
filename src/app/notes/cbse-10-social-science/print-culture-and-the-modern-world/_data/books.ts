import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_PC_BOOKS_NOTE: SubtopicNote = {
  subtopicName: "The First Printed Books",
  title: "The First Printed Books",
  oneLineDefinition:
    "Printing by hand began in China, Japan and Korea, long before Europe had any press, and Buddhist missionaries carried it to Japan.",
  whyItMatters:
    "6 questions, all from board papers. 2023 asked how visual printing shaped publishing in Japan. 2025 asked about China's urban reading culture and Korea's Jikji. 2026 asked about Buddhist missionaries, a date order item and a picture to identify.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxpc-china",
      name: "Print in China and the order of early events",
      intuition:
        "China had paper and woodblocks early, and a government that needed many copies of exam books. As towns grew, people began to read for pleasure too.",
      definition:
        "- The earliest print was **hand printing** in China, Japan and Korea. From **AD 594** Chinese books were printed by rubbing paper against inked woodblocks.\n" +
        "- Only one side of the thin paper could be printed, so books were folded and stitched as **accordion books**.\n" +
        "- The **imperial state** was long the biggest producer: textbooks for **civil service examinations**.\n" +
        "- By the **seventeenth century**, urban culture grew: merchants used print for trade news, people read for leisure, and women began to read and publish.\n" +
        "- In the late nineteenth century Western mechanical presses arrived; **Shanghai** became the hub.\n" +
        "- Keep the order: Diamond Sutra (**AD 868**), Marco Polo's return (**1295**), Gutenberg's Bible (mid fifteenth century), Hickey's Bengal Gazette (**1780**).",
      formula: {
        label: "A China answer",
        latex: "\\text{state exams} \\rightarrow \\text{bulk printing} \\rightarrow \\text{urban readers} \\rightarrow \\text{new kinds of writing and new presses}",
      },
      authoredExample: {
        prompt: "Why was the imperial state in China the biggest producer of printed material for so long? (3 marks)",
        steps: [
          "China had a very large bureaucracy that chose its officials through civil service examinations.",
          "Candidates needed textbooks, so the state sponsored their printing in huge numbers.",
          "From the sixteenth century the number of candidates rose, and the volume of print rose with it.",
        ],
        answer: "The examination system for officials needed textbooks on a large scale",
      },
      selfCheckExample: {
        prompt: "Why did the number of printed textbooks in China keep rising from the sixteenth century?",
        steps: [
          "The number of candidates for the civil service examinations went up, so more textbooks were needed.",
        ],
        answer: "More examination candidates",
      },
      practiceSet: [
        { prompt: "What was calligraphy?", answer: "The art of beautiful and stylised writing" },
        { prompt: "Which city became the hub of the new print culture in China?", answer: "Shanghai" },
        { prompt: "Which is older, the Diamond Sutra or the return of Marco Polo?", answer: "The Diamond Sutra of AD 868" },
      ],
      pyqExampleId: "1d91fe56-cf74-4298-a636-4b6d98391ff0",
      traps: [
        {
          title: "Chinese pages printed on both sides",
          body: "The thin porous paper took ink on only one side, which is why books were folded like an accordion.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxpc-japan-korea",
      name: "Japan and Korea: Diamond Sutra, ukiyo and Jikji",
      intuition:
        "Missionaries carried a way of printing with them along with their faith. In Japan it grew into a world of printed pictures and cheap books.",
      definition:
        "- **Buddhist missionaries** from China took hand printing to **Japan** around **AD 768 to 770**.\n" +
        "- The **Diamond Sutra** of **AD 868**, six sheets with woodcut pictures, is the oldest Japanese book.\n" +
        "- Pictures were printed on textiles, **playing cards** and **paper money**. In medieval Japan books were cheap and plentiful.\n" +
        "- In late eighteenth century **Edo** (later Tokyo), printed picture collections showed urban life. **Kitagawa Utamaro** was famous for **ukiyo** (pictures of the floating world).\n" +
        "- **Korea:** the **Tripitaka Koreana** woodblocks (mid thirteenth century) and the **Jikji**, printed with **movable metal type** in the late fourteenth century.",
      table: {
        columns: ["Item", "Facts"],
        rows: [
          {
            cells: ["Buddhist missionaries", "Brought hand printing to Japan and spread early Buddhist printed texts"],
            noteAmber: "Board 2026 asked for their role in printing culture.",
            pyqExampleId: "694095ea-467f-49f2-84d0-b8a5e06fd01c",
          },
          {
            cells: ["Jikji of Korea", "Movable metal type; Zen Buddhism; second volume in the National Library of France; UNESCO Memory of the World, 2001"],
            noteAmber: "Board 2025 asked which statements about it are correct.",
            pyqExampleId: "f994929c-b4b8-4cc7-9715-cfbb01394ac8",
          },
          {
            cells: ["Diamond Sutra", "Oldest Japanese book, AD 868, six sheets with woodcuts"],
            noteAmber: "Board 2026 showed a page to identify.",
            pyqExampleId: "faa16ad5-2470-4d1d-b616-bf0ff0cb6e16",
          },
          {
            cells: ["Visual printing", "Led to illustrated collections, packed libraries and bookstores"],
            noteAmber: "Board 2023 asked how it shaped publishing in Japan.",
            pyqExampleId: "29dbb8c1-1542-4c18-bdd5-0f5a319197cc",
          },
        ],
      },
      practiceSet: [
        { prompt: "Name the Japanese art form of pictures of the floating world.", answer: "Ukiyo" },
        { prompt: "Name three subjects of the hand printed books found in Edo's libraries.", answer: "Any three of women, musical instruments, calculations, tea ceremony, flower arrangement, etiquette, cooking, famous places" },
      ],
      pyqExampleId: "694095ea-467f-49f2-84d0-b8a5e06fd01c",
      traps: [
        {
          title: "Jikji linked with Christianity",
          body: "The Jikji sets out Zen Buddhism.",
        },
        {
          title: "Diamond Sutra called a Chinese book in the Japan question",
          body: "The book describes the AD 868 Diamond Sutra as the oldest Japanese book.",
        },
      ],
    },
  ],
};
