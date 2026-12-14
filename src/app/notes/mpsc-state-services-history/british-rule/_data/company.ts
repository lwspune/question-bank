import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_BR_COMPANY_NOTE: SubtopicNote = {
  subtopicName: "The Company Takes India",
  title: "The Company Takes India",
  oneLineDefinition:
    "The English trading centres in order, Plassey and Mir Jafar, the Treaty of Srirangapatna, and the revolt of 1857 with its leaders.",
  whyItMatters:
    "Five questions in the bank. One asks for an order of dates, one for a missing clause of a treaty, and two for the revolt of 1857. Learn the dates in order and each leader with his town.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsbrco-rise",
      name: "From trading posts to rulers",
      intuition:
        "The English came as traders at Surat and, within a century and a half, made and unmade Nawabs and bound Tipu by treaty (तह).",
      definition:
        "- The English trading centres in order: **Surat** (1613), **Madras** (1639), **Bombay** (1668) and **Calcutta** (1690).\n" +
        "- After **Plassey** in **1757** the English made **Mir Jafar** the **Nawab of Bengal**.\n" +
        "- The **Treaty of Srirangapatna** (1792) ended the Third Anglo-Mysore War. **Tipu Sultan** gave up **half his state**, paid a large **war indemnity** and sent **two sons** as hostages. He did **not** accept a **Subsidiary Alliance**, which **Wellesley** brought in from **1798**.",
      table: {
        columns: ["Event", "Fact"],
        rows: [
          { cells: ["English trading centres", "Surat, Madras, Bombay, Calcutta"], pyqExampleId: "6215c06b-39db-4ec7-8396-d501386199a0" },
          { cells: ["After Plassey, 1757", "Mir Jafar, Nawab of Bengal"], pyqExampleId: "4fb8a756-8887-4bc9-9bdd-6e2c2c6bec2b" },
          { cells: ["Treaty of Srirangapatna, 1792", "Half the state, indemnity, two sons as hostages"], pyqExampleId: "597f23e8-7205-41c1-a677-6031dd136b38" },
        ],
      },
      pyqExampleId: "597f23e8-7205-41c1-a677-6031dd136b38",
      selfCheckExample: {
        prompt: "Put Calcutta, Surat, Madras and Bombay in the order the English set up there.",
        steps: [
          "Surat came first, in 1613, and Madras in 1639.",
          "Bombay passed to the Company in 1668, and Calcutta was founded in 1690.",
        ],
        answer: "Surat, Madras, Bombay, Calcutta.",
      },
      practiceSet: [
        { prompt: "Whom did the English make Nawab of Bengal after Plassey?", answer: "Mir Jafar" },
        { prompt: "In which year was the Treaty of Srirangapatna signed?", answer: "1792" },
        { prompt: "Which was the last of the four English trading centres to be set up?", answer: "Calcutta, in 1690" },
      ],
      traps: [
        {
          title: "No Subsidiary Alliance in 1792",
          body: "Half the state, the indemnity and the hostages were all in the treaty. The **Subsidiary Alliance** came later, under **Wellesley**.",
        },
        {
          title: "Calcutta came last",
          body: "Calcutta became the capital, so options put it first. Of the four, it was founded **last**, in **1690**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsbrco-revolt",
      name: "The revolt of 1857",
      intuition:
        "Each centre of the revolt of 1857 (1857 चा उठाव) had its own leader, and the paper tests the leader against the town.",
      definition:
        "- In the House of Commons, **Benjamin Disraeli** called it a **national revolt** (राष्ट्रीय उठाव), not a military mutiny.\n" +
        "- **Kanpur**: **Nanasaheb**, with **Azimullah** as his adviser and **Tatya Tope** as his general.\n" +
        "- **Lucknow**: **Begum Hazrat Mahal**. **Jhansi**: **Rani Lakshmibai**. **Faizabad**: **Maulvi Ahmadullah**. **Jagdishpur** in Bihar: **Kunwar Singh**.",
      table: {
        columns: ["Centre or person", "Fact"],
        rows: [
          { cells: ["Benjamin Disraeli", "Called it a national revolt"], pyqExampleId: "368d443a-1914-4936-865d-155b2fc4a934" },
          { cells: ["Kanpur", "Nanasaheb"], pyqExampleId: "d3a2792a-f651-4f86-8df1-055c60777aaa" },
          { cells: ["Faizabad", "Maulvi Ahmadullah"], pyqExampleId: "d3a2792a-f651-4f86-8df1-055c60777aaa" },
          { cells: ["Lucknow", "Begum Hazrat Mahal"] },
          { cells: ["Jhansi", "Rani Lakshmibai"] },
        ],
      },
      pyqExampleId: "d3a2792a-f651-4f86-8df1-055c60777aaa",
      selfCheckExample: {
        prompt: "Which British politician said the revolt of 1857 was a national revolt and not a mutiny?",
        steps: [
          "Dalhousie and Canning were Governors-General in India, not members of Parliament.",
          "The man who said it in the House of Commons was Benjamin Disraeli.",
        ],
        answer: "Benjamin Disraeli.",
      },
      practiceSet: [
        { prompt: "Who led the revolt at Kanpur?", answer: "Nanasaheb" },
        { prompt: "Who led the revolt at Lucknow?", answer: "Begum Hazrat Mahal" },
        { prompt: "With which town is Maulvi Ahmadullah linked?", answer: "Faizabad" },
      ],
      traps: [
        {
          title: "Nanasaheb led, Tatya Tope fought",
          body: "**Tatya Tope** and **Azimullah** served at Kanpur, but under **Nanasaheb**, who led the rising there.",
        },
        {
          title: "Disraeli, not Gladstone",
          body: "Both were British Prime Ministers later. The speech calling 1857 a **national revolt** was **Disraeli's**.",
        },
      ],
    },
  ],
};
