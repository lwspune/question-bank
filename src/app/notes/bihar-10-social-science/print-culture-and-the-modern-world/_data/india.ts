import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_PC_INDIA_NOTE: SubtopicNote = {
  subtopicName: "India and the World of Print",
  title: "India and the World of Print",
  oneLineDefinition:
    "The printing press reached India with Portuguese missionaries in Goa in the mid-sixteenth century; by the nineteenth century Indian newspapers in many languages carried reform debates and nationalist ideas, while a few papers stood by the British.",
  whyItMatters:
    "3 questions, all one-mark MCQs on newspapers. 2024 asked who published The Independent, 2025 the language of the Amrita Bazar Patrika, and 2026 which paper fully supported the British government. Learn each paper with its founder, language and side.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxpc-arrival",
      name: "How print came to India",
      intuition:
        "Before the photocopier, a classmate's notes were copied out by hand, page by page. India's books were made like that for centuries, as manuscripts. The press changed this in steps, from Goa to Calcutta.",
      definition:
        "- **Before print:** India had a rich tradition of **handwritten manuscripts** in Sanskrit, Arabic, Persian and the regional languages, copied on palm leaves or handmade paper.\n" +
        "- **Goa:** the press first came with **Portuguese missionaries** in the **mid-sixteenth century**. Jesuit priests printed tracts in **Konkani**.\n" +
        "- **First Tamil book:** printed by Catholic priests at **Cochin in 1579**. The first **Malayalam** book followed in **1713**.\n" +
        "- **First English paper:** **James Augustus Hickey** edited the weekly **Bengal Gazette** from **1780**. Governor-General Warren Hastings persecuted him for printing gossip about Company officials.\n" +
        "- **First Indian paper:** the weekly **Bengal Gazette** of **Gangadhar Bhattacharya**, who was close to Rammohun Roy.\n" +
        "- **Reform and debate:** Rammohun Roy published the **Sambad Kaumudi** from **1821**, and the Hindu orthodoxy brought out the **Samachar Chandrika** to oppose him. From **1822** came two Persian papers, the **Jam-i-Jahan Nama** and the **Shamsul Akhbar**, and the Gujarati **Bombay Samachar**.",
      authoredExample: {
        prompt: "Arrange in order of time: Sambad Kaumudi, the first Tamil book, Hickey's Bengal Gazette, the first Malayalam book.",
        steps: [
          "The first Tamil book was printed at Cochin in 1579.",
          "The first Malayalam book came in 1713.",
          "Hickey began the Bengal Gazette in 1780.",
          "Rammohun Roy began the Sambad Kaumudi in 1821.",
        ],
        answer: "First Tamil book, first Malayalam book, Hickey's Bengal Gazette, Sambad Kaumudi",
      },
      selfCheckExample: {
        prompt: "Who brought the printing press to India, and where did it first arrive?",
        steps: [
          "Portuguese missionaries brought it.",
          "It first came to Goa, in the mid-sixteenth century.",
        ],
        answer: "Portuguese missionaries, to Goa",
      },
      practiceSet: [
        { prompt: "In which language did the Jesuit priests of Goa print their tracts?", answer: "Konkani" },
        { prompt: "Which newspaper did the Hindu orthodoxy bring out to oppose Rammohun Roy?", answer: "Samachar Chandrika" },
        { prompt: "In what language was the Bombay Samachar published?", answer: "Gujarati" },
      ],
      traps: [
        {
          title: "Two Bengal Gazettes",
          body: "Hickey's Bengal Gazette (1780) was an English weekly. Gangadhar Bhattacharya's weekly Bengal Gazette was the first paper brought out by an Indian.",
        },
        {
          title: "The British brought the first press",
          body: "The first press came to Goa with the Portuguese, in the mid-sixteenth century. The English press grew in India only much later.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxpc-papers",
      name: "Nationalist newspapers, their founders and languages",
      intuition:
        "Every paper had a voice and a face behind it. If you tie each name to one person and one language, an MCQ with four papers becomes a simple match.",
      definition:
        "- From the later nineteenth century, nationalist newspapers grew in **all parts of India**. They reported colonial misrule and encouraged nationalist activities.\n" +
        "- **Amrita Bazar Patrika:** started in **1868** by **Sisir Kumar Ghosh and Motilal Ghosh** as a **Bengali** paper. It later became an English daily.\n" +
        "- **Kesari:** **Bal Gangadhar Tilak**'s Marathi paper. When he wrote with sympathy about Punjab revolutionaries deported in **1907**, he was jailed in **1908**, and protests broke out all over India.\n" +
        "- **The Independent:** started by **Motilal Nehru** at **Allahabad** in **1919**.\n" +
        "- **New India:** **Annie Besant**'s paper.\n" +
        "- **Mirat-ul-Akhbar:** **Rammohun Roy**'s **Persian** paper, which pressed for social reform.",
      table: {
        columns: ["Newspaper", "Founder", "Language"],
        rows: [
          {
            cells: ["Amrita Bazar Patrika", "Sisir Kumar Ghosh and Motilal Ghosh", "Bengali (later English)"],
            pyqExampleId: "3eb9190d-fae6-459d-bc0c-3cc0ab1752e5",
            noteAmber: "Board 2025 asked the language of the Amrita Bazar Patrika.",
          },
          {
            cells: ["The Independent", "Motilal Nehru", "English"],
            pyqExampleId: "ddfcc588-3502-40fa-98d0-6df988a1c170",
            noteAmber: "Board 2024 asked who published it; the question printed the name as 'Independence'.",
          },
          { cells: ["Kesari", "Bal Gangadhar Tilak", "Marathi"] },
          { cells: ["New India", "Annie Besant", "English"] },
          { cells: ["Mirat-ul-Akhbar", "Rammohun Roy", "Persian"] },
        ],
      },
      pyqExampleId: "3eb9190d-fae6-459d-bc0c-3cc0ab1752e5",
      practiceSet: [
        { prompt: "Which nationalist leader edited the Marathi paper Kesari?", answer: "Bal Gangadhar Tilak" },
        { prompt: "Who started the Amrita Bazar Patrika?", answer: "Sisir Kumar Ghosh and Motilal Ghosh" },
        { prompt: "Which newspaper was run by Annie Besant?", answer: "New India" },
      ],
      traps: [
        {
          title: "Two Motilals",
          body: "Motilal Nehru founded The Independent at Allahabad. Motilal Ghosh, with Sisir Kumar Ghosh, founded the Amrita Bazar Patrika in Bengal. Do not swap them.",
        },
        {
          title: "Amrita Bazar Patrika was always English",
          body: "It began in Bengali and became an English daily only later. The language it was started in is Bengali.",
        },
        {
          title: "Annie Besant for The Independent",
          body: "Annie Besant ran New India. The Independent was Motilal Nehru's paper.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxpc-loyal",
      name: "Pro-British papers and press control",
      intuition:
        "In any argument some people speak for the ruler and some against. Colonial India's press was the same: most Indian papers grew nationalist, and the government both backed loyal papers and passed laws to silence the rest.",
      definition:
        "- **Loyal papers:** by the **1820s** the Company encouraged newspapers that would celebrate British rule. **The Pioneer**, started at **Allahabad** in **1865**, fully supported the British government.\n" +
        "- **1835:** Governor-General **Bentinck** agreed to revise the press laws, and **Thomas Macaulay** framed rules that restored the earlier freedoms.\n" +
        "- **After the revolt of 1857** the British wanted the Indian press controlled.\n" +
        "- **Vernacular Press Act, 1878:** modelled on the Irish Press Laws. It gave the government wide rights to **censor reports and editorials** in the vernacular press. A paper judged seditious was warned, and if it ignored the warning, its press could be **seized** and its machines confiscated.\n" +
        "- **August 1942:** under the Defence of India Act, about **90 newspapers** were suppressed during the Quit India movement.",
      table: {
        columns: ["Newspaper", "Side it took"],
        rows: [
          {
            cells: ["The Pioneer (Allahabad, 1865)", "Fully supported the British government"],
            pyqExampleId: "0b2bcf2e-a129-4d0e-bbca-2a2fe07985ae",
            noteAmber: "Board 2026 asked which newspaper fully supported the British government.",
          },
          { cells: ["Amrita Bazar Patrika", "Nationalist"] },
          { cells: ["Indian Mirror", "Nationalist"] },
          { cells: ["Mirat-ul-Akhbar", "Social reform, Rammohun Roy's Persian paper"] },
        ],
      },
      pyqExampleId: "0b2bcf2e-a129-4d0e-bbca-2a2fe07985ae",
      practiceSet: [
        { prompt: "In which year was the Vernacular Press Act passed?", answer: "1878" },
        { prompt: "On which country's press laws was the Vernacular Press Act modelled?", answer: "Ireland's (the Irish Press Laws)" },
        { prompt: "What could happen to a vernacular paper that ignored a warning under the 1878 Act?", answer: "Its press could be seized and its printing machinery confiscated" },
      ],
      traps: [
        {
          title: "Every old paper was nationalist",
          body: "The Pioneer of Allahabad stood by the British. Learn it as the one loyal paper among the nationalist names.",
        },
        {
          title: "The Vernacular Press Act hit English papers",
          body: "The 1878 Act was aimed at papers in Indian (vernacular) languages, which had become openly nationalist after 1857.",
        },
      ],
    },
  ],
};
