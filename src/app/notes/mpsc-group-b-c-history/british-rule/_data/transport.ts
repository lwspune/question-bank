import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_BR_TRANSPORT_NOTE: SubtopicNote = {
  subtopicName: "Railways, Telegraph and Transport",
  title: "Railways, Telegraph and Transport",
  oneLineDefinition:
    "The first railway, Dalhousie's railways, telegraph, post and Public Works Department, the Railway Board, Bombay's first electric tram, and the first Indian airline.",
  whyItMatters:
    "Eleven questions in the bank. Most hang on Lord Dalhousie: the first railway, the first telegraph line, the Public Works Department and the postage stamp all came in his time, and one question simply asked which of these four were his. Learn his list first, then the later firsts.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgbrtr-dalhousie",
      name: "Dalhousie's railways, telegraph and post",
      intuition:
        "Lord Dalhousie (1848 to 1856) tied India together with iron and wire: railways, the telegraph, a cheap post and a department to build roads. A statement set about him is usually 'all of the above'.",
      definition:
        "- The **first railway** ran from **Bombay to Thane** on **16 April 1853**, 34 km. The early lines were laid on the **broad gauge**.\n" +
        "- The **first telegraph line** ran from **Calcutta to Agra** (1853 to 1854).\n" +
        "- The **Post Office Act of 1854** brought a uniform rate and **postage stamps**.\n" +
        "- A separate **Public Works Department** was set up to build roads and canals.\n" +
        "- Later, on the report of the **Robertson Committee (1901)**, a **Railway Board** was set up (1905) to manage the railways.",
      table: {
        columns: ["Work", "Year"],
        rows: [
          { cells: ["First railway, Bombay to Thane", "1853"], pyqExampleId: "b9152c7e-91f4-4be0-bb24-11f474437343" },
          { cells: ["First telegraph line, Calcutta to Agra", "1853 to 1854"], pyqExampleId: "b6c0969c-39c1-4781-8ab2-b19b6e71efae" },
          { cells: ["Post Office Act and postage stamps", "1854"] },
          { cells: ["Public Works Department", "Dalhousie's term"], pyqExampleId: "d1dcb4e9-daf5-4567-a139-cdcb8b7eeaef" },
          { cells: ["Railway Board, after the Robertson Committee", "1905"], pyqExampleId: "54c6d50f-f09c-4bc0-b9ef-b70f4f5e23a2" },
        ],
      },
      pyqExampleId: "7c1fdb3b-bfac-4668-830f-c7cdbe8a3416",
      selfCheckExample: {
        prompt: "Between which two places did the first telegraph line in India run, and under which Governor-General?",
        steps: [
          "The telegraph came in the time of Lord Dalhousie.",
          "The first line ran from Calcutta to Agra.",
        ],
        answer: "Calcutta to Agra, under Lord Dalhousie.",
      },
      practiceSet: [
        { prompt: "On which date did the first railway in India run?", answer: "16 April 1853" },
        { prompt: "Which Act of 1854 brought postage stamps to India?", answer: "The Post Office Act of 1854" },
        { prompt: "Which committee's report led to the Railway Board?", answer: "The Robertson Committee" },
        { prompt: "Which Governor-General set up a separate Public Works Department?", answer: "Lord Dalhousie" },
      ],
      traps: [
        {
          title: "The first train went to Thane, not Pune",
          body: "The first railway ran **Bombay to Thane** (1853). The line over the ghats to **Pune** came years later.",
        },
        {
          title: "Calcutta to Agra, not Delhi",
          body: "The **first telegraph line** ran from **Calcutta to Agra**. Delhi and Madras routes in the options are later lines.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgbrtr-later",
      name: "Roads, trams and air transport",
      intuition:
        "After the railways came the city and the sky: Bombay's trams, the first airmail and the first Indian airline. MPSC asks the place or the person.",
      definition:
        "- Bombay's **electric tram** began in **1907**; its first run was from the Municipal Corporation's main office to **Crawford Market**.\n" +
        "- The world's first official **airmail** flight flew from **Allahabad** to Naini in **1911**.\n" +
        "- **J. R. D. Tata** flew the first flight of **Tata Air Lines** from **Karachi to Bombay** in **1932**: the first airline started by an Indian industrialist. It became **Air India** in 1946.\n" +
        "- Road planning: the **Nagpur Plan (1943)** laid out a **twenty-year road development programme**.",
      table: {
        columns: ["First", "Year", "Detail"],
        rows: [
          { cells: ["Electric tram, Bombay", "1907", "Municipal office to Crawford Market"], pyqExampleId: "ce7ea9b0-8dcc-4ed1-9335-dd4cf575cb6b" },
          { cells: ["Airmail flight", "1911", "Allahabad to Naini"] },
          { cells: ["Tata Air Lines", "1932", "J. R. D. Tata, Karachi to Bombay"] },
          { cells: ["Nagpur Plan for roads", "1943", "Twenty-year programme"] },
        ],
      },
      pyqExampleId: "ce7ea9b0-8dcc-4ed1-9335-dd4cf575cb6b",
      selfCheckExample: {
        prompt: "Which airline did an Indian industrialist start in 1932, and who flew its first flight?",
        steps: [
          "The Tatas started Tata Air Lines in 1932.",
          "J. R. D. Tata flew its first mail flight from Karachi to Bombay.",
        ],
        answer: "Tata Air Lines; J. R. D. Tata.",
      },
      practiceSet: [
        { prompt: "In which year did Bombay's electric tram begin?", answer: "1907" },
        { prompt: "What did the Nagpur Plan of 1943 lay out?", answer: "A twenty-year road development programme" },
        { prompt: "What did Tata Air Lines become in 1946?", answer: "Air India" },
      ],
      traps: [
        {
          title: "Tata Air Lines, not Imperial Airways",
          body: "**Imperial Airways** was a British company. The airline started by an **Indian industrialist in 1932** was **Tata Air Lines**.",
        },
      ],
    },
  ],
};
