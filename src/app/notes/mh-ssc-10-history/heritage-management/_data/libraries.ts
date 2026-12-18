import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_HM_LIBRARIES_NOTE: SubtopicNote = {
  subtopicName: "Libraries and Archives",
  title: "Libraries and Archives: Managing Books, Documents and Records",
  oneLineDefinition:
    "What library and archives management involves, the earliest and the noteworthy libraries, the National Archives and the Peshwa Daftar, and why these institutes publish.",
  whyItMatters:
    "Ten questions, six of them from board papers: why archives and libraries publish (2020), why library management is important (2024), a chart of libraries and their cities (2025), and short notes on dictionaries (2024), the Vishwakosh (2025) and the Saraswati Mahal Library (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshhm-library-management",
      name: "Why library management is important",
      intuition:
        "A library with a lakh of books is useless if you cannot find the one you need. Good management is what turns a heap of books into a storehouse you can use.",
      definition:
        "**Libraries are the storehouses of knowledge and information.** **Library Science** is very closely related to **Management Science, Information Technology** and **Education**.\n\n" +
        "**Tasks of a library:**\n" +
        "- collecting books;\n" +
        "- arranging them systematically;\n" +
        "- conservation and preservation of the books;\n" +
        "- dissemination of information sources.\n" +
        "Many of these tasks are now done with **computerised systems**.\n\n" +
        "**The most important aspect of library management** is to **make a book available to a reader as per his requirement**.\n\n" +
        "**The earliest libraries in the world:** the **Royal Library of Ashurbanipal** (7th century B.C.E.), the Assyrian emperor in Mesopotamia; the library of **Takshashila University** (5th century B.C.E. to 5th century C.E.); and the library at **Alexandria, Egypt** (4th century B.C.E.).",
      table: {
        columns: ["Earliest library", "Where and when"],
        rows: [
          { cells: ["Royal Library of Ashurbanipal", "Mesopotamia, 7th century B.C.E."] },
          { cells: ["Library of Takshashila University", "5th century B.C.E. to 5th century C.E."] },
          { cells: ["Library of Alexandria", "Egypt, 4th century B.C.E."] },
        ],
      },
      pyqExampleId: "427bf507-a499-4532-98c4-4faa205c0b41",
      selfCheckExample: {
        prompt: "Name three fields to which Library Science is closely related.",
        steps: [
          "The book links Library Science with Management Science.",
          "It also links it with Information Technology and with the field of Education.",
        ],
        answer: "Management Science, Information Technology and Education.",
      },
      practiceSet: [
        { prompt: "What is the most important aspect of library management?", answer: "To make a book available to a reader as per his requirement" },
        { prompt: "Name four tasks a library performs.", answer: "Collecting books, arranging them systematically, conserving and preserving them, and disseminating information sources" },
        { prompt: "Which ancient Indian university had one of the earliest libraries in the world?", answer: "Takshashila University" },
      ],
      traps: [
        {
          title: "End with the reader",
          body: "A long answer on library management must reach the book's key line: the most important aspect is to **make a book available to a reader as per his requirement**. Tasks alone, without this, miss the point of the question.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshhm-famous-libraries",
      name: "The Saraswati Mahal Library and other noteworthy libraries",
      intuition:
        "A library founded under one dynasty, enlarged by Maratha rulers far from Maharashtra and renamed after its greatest patron: the Saraswati Mahal Library carries three centuries of history.",
      definition:
        "**Saraswati Mahal Granthalay, Thanjavur (Tamilnadu):**\n" +
        "- Built in the **16th to 17th century**, during the times of the **Nayak dynasty**.\n" +
        "- In **1675 C.E.** **Vyankojiraje Bhosale** conquered Thanjavur and set up his independent rule. He and his successors kept expanding the library.\n" +
        "- **Sarfojiraje Bhosale** contributed the most to its expansion.\n" +
        "- In **1918** it was renamed **'The Thanjavur Maharaja Sarfoji's Saraswati Mahal Library'** in his honour.\n\n" +
        "**Other noteworthy libraries in India:** the **National Library, Kolkata**; the **Nehru Memorial Museum and Library, Delhi**; the **State Central Library, Hyderabad**; the **Library of the Asiatic Society** and the **David Sassoon Library, Mumbai**.",
      table: {
        columns: ["City", "Library in the book"],
        rows: [
          { cells: ["Kolkata", "National Library"] },
          { cells: ["Delhi", "Nehru Memorial Museum and Library"], noteAmber: "Board 2025 asked this chart; write the book's Delhi library." },
          { cells: ["Hyderabad", "State Central Library"] },
          { cells: ["Mumbai", "Library of the Asiatic Society; David Sassoon Library"] },
          { cells: ["Thanjavur", "Saraswati Mahal Granthalay"] },
        ],
      },
      pyqExampleId: "1a8f39e4-8ff6-432d-b844-038573f2f41a",
      selfCheckExample: {
        prompt: "Which Bhosale ruler contributed the most to the expansion of the library at Thanjavur, and how was he honoured?",
        steps: [
          "Vyankojiraje Bhosale and his successors kept expanding the library.",
          "Sarfojiraje Bhosale contributed the most.",
          "The library was renamed after him as The Thanjavur Maharaja Sarfoji's Saraswati Mahal Library.",
        ],
        answer: "Sarfojiraje Bhosale; the library was renamed in his honour.",
      },
      practiceSet: [
        { prompt: "Name two noteworthy libraries in Mumbai.", answer: "The Library of the Asiatic Society and the David Sassoon Library" },
        { prompt: "In which state is Thanjavur?", answer: "Tamilnadu" },
        { prompt: "During the times of which dynasty was the Saraswati Mahal Granthalay built?", answer: "The Nayak dynasty" },
      ],
      traps: [
        {
          title: "Built by the Nayaks, expanded by the Bhosales",
          body: "The Saraswati Mahal Granthalay was **built** in the time of the **Nayak dynasty**. The **Bhosales** conquered Thanjavur later and **expanded** it. Do not write that Vyankojiraje founded it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshhm-archives",
      name: "Archives and why these institutes publish",
      intuition:
        "An archive keeps original records exactly as they were, because a historian must be able to trust them. Publishing journals and pamphlets lets the public know what is kept inside.",
      definition:
        "From the technical point of view, the **management of archives is akin to library management**. Its important tasks:\n" +
        "- preserving documents with important content in their **original condition**;\n" +
        "- preparing **indexes**;\n" +
        "- creating accurate systems of **retrieval** of documents.\n" +
        "Documents from archives are supposed to be **very reliable**. Information technology has become an inevitable part of managing libraries and archives.\n\n" +
        "**The National Archives:** the first official archives of India, the **'Imperial Record Department'**, was set up in **1891 C.E. in Kolkata** and shifted to **Delhi in 1911**. President **K. R. Narayanan** opened it to the public in **1998**. It is under the **Ministry of Culture**. Its records, kept in chronological order from **1748**, are in English, Arabic, Hindi, Persian, Sanskrit, Urdu and **Modi script**, in four categories: **Public records, Oriental Studies, Manuscripts and Private Records**.\n\n" +
        "Every State keeps its own archives. Maharashtra's has branches in **Mumbai, Pune, Kolhapur, Aurangabad and Nagpur**; the **Pune branch** holds about **5 crore Modi documents** on Maratha history, called the **'Peshwa Daftar'**.\n\n" +
        "**Why archives and libraries publish:** they conserve our historical heritage, exhibit important specimens, and **publish research journals, informative pamphlets, leaflets and posters** so that what they hold reaches researchers and the public. Documents not exhibited are stored after treatment and given to researchers when needed.",
      table: {
        columns: ["Point", "National Archives of India"],
        rows: [
          { cells: ["First name", "Imperial Record Department"] },
          { cells: ["Set up", "Kolkata, 1891 C.E.; shifted to Delhi in 1911"] },
          { cells: ["Opened to the public", "By President K. R. Narayanan"] },
          { cells: ["Categories of records", "Public records, Oriental Studies, Manuscripts, Private Records"] },
          { cells: ["Peshwa Daftar", "About 5 crore Modi documents, Pune branch of the State archives"] },
        ],
      },
      pyqExampleId: "e3a86cda-24c2-4214-be76-19700ce5f8dc",
      selfCheckExample: {
        prompt: "Why must an archive keep a document in its original condition?",
        steps: [
          "Documents from the archives are supposed to be very reliable.",
          "A changed or damaged document could no longer be trusted as evidence.",
        ],
        answer: "Because archival documents are relied upon as very reliable evidence, so they must stay as they were.",
      },
      practiceSet: [
        { prompt: "What was the first name of the National Archives of India?", answer: "The Imperial Record Department" },
        { prompt: "What are the Modi documents of the Pune branch of the State archives called?", answer: "The Peshwa Daftar" },
        { prompt: "Name three important tasks in the management of archives.", answer: "Preserving documents in their original condition, preparing indexes, and creating accurate retrieval systems" },
      ],
      traps: [
        {
          title: "Kolkata first, Delhi later",
          body: "The Imperial Record Department began in **Kolkata** and was shifted to **Delhi**. Do not write Delhi as its first home.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshhm-reference-books",
      name: "Reference books on a library shelf: dictionaries and the Vishwakosh",
      intuition:
        "The reference section of a library holds dictionaries and encyclopaedias. Two of them, the dictionary and the Vishwakosh, have been asked as short notes under this topic.",
      definition:
        "Encyclopaedias are of four types: **dictionaries**, the **comprehensive encyclopaedia (Vishwakosh)**, **encyclopaedic (Koshsadrush) literature** and **indexes** (full page: Encyclopaedias).\n\n" +
        "**Dictionaries** arrange the words of a language in a certain order (**alphabetical** order is more common) and give **meanings, synonyms and etymology**. Kinds: comprehensive dictionaries, dictionaries of a certain type of words, **dictionaries of terminology**, etymological dictionaries, **thesaurus**, dictionaries of **idioms and proverbs**. India has an ancient tradition of dictionaries like **'Nighantu'** and **'Shabdakosh'**.\n\n" +
        "**Vishwakosh** (comprehensive encyclopaedia) is of two types:\n" +
        "- one covering **all subjects under the sun**: Encyclopaedia Britannica, Maharashtriya Dnyankosh, Marathi Vishvakosh;\n" +
        "- one giving comprehensive information on **one chosen subject**: Bharatiya Samskruti Kosh, Vyayam Dnyankosh.\n" +
        "The Marathi Vishwakosh was begun by **Yashwantrao Chavhan**, the first Chief Minister of Maharashtra, through the Maharashtra Rajya Sahitya Samskruti Mandal, under the guidance of **Tarkteerth Lakshmanshastri Joshi**.",
      table: {
        columns: ["Reference book", "What it gives", "Example"],
        rows: [
          { cells: ["Dictionary", "Meanings, synonyms and etymology of words", "Nighantu, Shabdakosh"] },
          { cells: ["Vishwakosh of all subjects", "Knowledge of all subjects", "Encyclopaedia Britannica, Marathi Vishvakosh"], pyqExampleId: "a779c0cc-72f8-4d54-957f-05abbfe827be" },
          { cells: ["Vishwakosh of one subject", "Full information on one subject", "Bharatiya Samskruti Kosh, Vyayam Dnyankosh"] },
        ],
      },
      pyqExampleId: "409f7eb7-60ec-4e18-8ba6-0d1766310d11",
      selfCheckExample: {
        prompt: "Which kind of dictionary deals with the terms peculiar to one branch of knowledge?",
        steps: [
          "The book lists several kinds of dictionaries.",
          "The kind that deals with terms peculiar to a branch of knowledge is the dictionary of terminology.",
        ],
        answer: "A dictionary of terminology.",
      },
      practiceSet: [
        { prompt: "Name two ancient Indian dictionaries.", answer: "Nighantu and Shabdakosh" },
        { prompt: "Give one example each of the two types of Vishwakosh.", answer: "All subjects: Encyclopaedia Britannica (or Marathi Vishvakosh); one subject: Bharatiya Samskruti Kosh (or Vyayam Dnyankosh)" },
      ],
      traps: [
        {
          title: "Two types of Vishwakosh, with examples",
          body: "A note on the Vishwakosh earns its marks from the **two types** and an **example of each**. Writing only \"an encyclopaedia\" is not enough.",
        },
      ],
    },
  ],
};
