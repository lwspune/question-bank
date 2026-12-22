import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_PC_INDIA_NOTE: SubtopicNote = {
  subtopicName: "India and the World of Print",
  title: "India and the World of Print: From Manuscripts to Presses",
  oneLineDefinition:
    "India had a rich tradition of handwritten manuscripts; the printing press reached Goa with Portuguese missionaries in the mid-sixteenth century, and Indian-language and English printing followed.",
  whyItMatters:
    "2 questions, both MCQs: 2024 asked where the first printing press in India was set up (Goa), and 2025 asked the author of the Ramcharitmanas (Tulsidas), whose first printed edition came out from Calcutta in 1810.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxpc-press-in-india",
      name: "How the printing press came to India",
      intuition:
        "Missionaries brought the first presses to print religious tracts in local languages. Newspapers and journals came much later, and with them Indian editors.",
      definition:
        "- **Before print:** India had a rich tradition of handwritten **manuscripts** in Sanskrit, Arabic, Persian and many vernacular languages, copied on **palm leaves** or handmade paper. They were costly and fragile, and were made till the late nineteenth century.\n" +
        "- The **printing press first came to Goa** with **Portuguese missionaries** in the **mid-sixteenth century**. Jesuit priests learnt **Konkani** and printed tracts. By **1674** about 50 books had been printed in Konkani and Kanara.\n" +
        "- Catholic priests printed the **first Tamil book in 1579 at Cochin**, and the **first Malayalam book in 1713**.\n" +
        "- From **1780**, **James Augustus Hickey** edited the **Bengal Gazette**, a weekly that called itself \"a commercial paper open to all, but influenced by none\". Governor-General **Warren Hastings** persecuted him for gossip about Company officials.\n" +
        "- The first Indian newspaper was the weekly **Bengal Gazette** of **Gangadhar Bhattacharya**, who was close to **Rammohun Roy**.",
      table: {
        columns: ["Year", "Event"],
        rows: [
          {
            cells: ["Mid-sixteenth century", "First printing press in India, at Goa, brought by Portuguese missionaries"],
            noteAmber: "Board 2024 offered Maharashtra, Bengal, Bihar and Goa. The answer is Goa.",
            pyqExampleId: "eee514c6-9cbe-4612-af41-d59ddca1b3ea",
          },
          { cells: ["1579", "First Tamil book, printed by Catholic priests at Cochin"] },
          { cells: ["1674", "About 50 books printed in Konkani and Kanara"] },
          { cells: ["1713", "First Malayalam book"] },
          { cells: ["1780", "James Augustus Hickey began the Bengal Gazette"] },
        ],
      },
      practiceSet: [
        { prompt: "Which language did the Jesuit priests in Goa learn and print in?", answer: "Konkani" },
        { prompt: "Where was the first Tamil book printed, and when?", answer: "At Cochin, in 1579" },
        { prompt: "Who edited the Bengal Gazette from 1780?", answer: "James Augustus Hickey" },
        { prompt: "On what were Indian manuscripts copied?", answer: "On palm leaves or handmade paper" },
      ],
      selfCheckExample: {
        prompt: "Why did Warren Hastings persecute James Augustus Hickey?",
        steps: [
          "Hickey's Bengal Gazette published a lot of gossip about the Company's senior officials.",
          "This angered the Governor-General, who also encouraged official newspapers to protect the government's image.",
        ],
        answer: "Because Hickey printed gossip about senior Company officials, which harmed the colonial government's image",
      },
      pyqExampleId: "eee514c6-9cbe-4612-af41-d59ddca1b3ea",
      traps: [
        {
          title: "Bengal for the first press",
          body: "Bengal saw early newspapers, but the first printing press in India was in Goa, with the Portuguese.",
        },
        {
          title: "Two Bengal Gazettes",
          body: "Hickey's Bengal Gazette (from 1780) was an English enterprise. The first Indian newspaper, also a weekly Bengal Gazette, was brought out by Gangadhar Bhattacharya.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxpc-religious-print",
      name: "Religious texts in print",
      intuition:
        "Once a holy book was printed and cheap, a person could read it anywhere, at any time, or read it aloud to a whole gathering who could not read.",
      definition:
        "- The first printed edition of the **Ramcharitmanas** of **Tulsidas**, a sixteenth-century text, came out from **Calcutta in 1810**.\n" +
        "- By the mid-nineteenth century, cheap **lithographic** editions filled north Indian markets.\n" +
        "- From the **1880s**, the **Naval Kishore Press at Lucknow** and the **Shri Venkateshwar Press in Bombay** published many religious texts in vernaculars.\n" +
        "- Printed and portable, these texts could be read easily by the faithful at any place and time, and could be read out to large groups of men and women who could not read.",
      table: {
        columns: ["Text or press", "Fact"],
        rows: [
          {
            cells: ["Ramcharitmanas", "Written by Tulsidas in the sixteenth century; first printed at Calcutta in 1810"],
            noteAmber: "Board 2025 offered Valmiki, Surdas, Kabir and Tulsidas. The Ramcharitmanas is by Tulsidas.",
            pyqExampleId: "3711f97e-df3d-444b-a2ab-e57031e8ce39",
          },
          { cells: ["Naval Kishore Press", "Lucknow; religious texts in vernaculars from the 1880s"] },
          { cells: ["Shri Venkateshwar Press", "Bombay; religious texts in vernaculars from the 1880s"] },
        ],
      },
      practiceSet: [
        { prompt: "From which city did the first printed edition of the Ramcharitmanas come out?", answer: "Calcutta" },
        { prompt: "In which city was the Naval Kishore Press?", answer: "Lucknow" },
      ],
      selfCheckExample: {
        prompt: "How did print change the reading of religious texts in India?",
        steps: [
          "Printed texts were portable and cheap, so the faithful could read them anywhere and at any time.",
          "They could also be read aloud to large groups of people who could not read.",
        ],
        answer: "Religious texts became easy to carry and read anywhere, and could be read out to those who could not read",
      },
      pyqExampleId: "3711f97e-df3d-444b-a2ab-e57031e8ce39",
      traps: [
        {
          title: "Valmiki for the Ramcharitmanas",
          body: "Valmiki wrote the Ramayana in Sanskrit. The Ramcharitmanas is Tulsidas's sixteenth-century text.",
        },
        {
          title: "The year of printing as the year of writing",
          body: "Tulsidas wrote it in the sixteenth century; 1810 is only the year of its first printed edition.",
        },
      ],
    },
  ],
};
