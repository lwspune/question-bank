import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_AN_VEDIC_NOTE: SubtopicNote = {
  subtopicName: "The Vedic Age",
  title: "The Vedic Age",
  oneLineDefinition:
    "Vedic names of rivers, women seers, officials and the money of the age, and the kings Parikshit, Janamejaya and Janaka.",
  whyItMatters:
    "Six questions in the bank. Three are match-the-pairs: river names, officials, and kings. Learn each Vedic word with its meaning and each king with what he is known for.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsanve-society",
      name: "Rivers, women seers and officials",
      intuition:
        "Vedic questions test words: the old name of a Punjab river, the title of an official, the unit of money. Learn them as a glossary.",
      definition:
        "- Rivers: **Parushni**, the **Ravi**; **Asikni**, the **Chenab**; **Vitasta**, the **Jhelum**; **Sarsuti**, the **Saraswati**.\n" +
        "- Women seers of the **Rigveda**: **Vishwavara**, **Apala**, **Lopamudra** and **Ghosha**.\n" +
        "- Officials: **Takshan**, the **carpenter**; **Bhagadugha**, the **collector of taxes**; **Kshattri**, the **chamberlain**. The **Vidatha** was an **assembly in which men and women both took part**.\n" +
        "- Media of exchange: **Nishka**, **Krishnala** and **Shatamana**. **Gana** (a tribal group) and **Shreni** (a guild) were not money.",
      table: {
        columns: ["Vedic word", "Meaning"],
        rows: [
          { cells: ["Parushni", "Ravi"], pyqExampleId: "bb72849b-40fd-43c4-8aea-564d205f76f9" },
          { cells: ["Asikni", "Chenab"], pyqExampleId: "bb72849b-40fd-43c4-8aea-564d205f76f9" },
          { cells: ["Vitasta", "Jhelum"], pyqExampleId: "bb72849b-40fd-43c4-8aea-564d205f76f9" },
          { cells: ["Bhagadugha", "Collector of taxes"], pyqExampleId: "5b01f2dc-57ae-4c83-b299-ff6ae6c17e54" },
          { cells: ["Vidatha", "Assembly of men and women"], pyqExampleId: "5b01f2dc-57ae-4c83-b299-ff6ae6c17e54" },
          { cells: ["Nishka, Krishnala, Shatamana", "Media of exchange"], pyqExampleId: "18f208f3-127b-476e-85e6-bfd304f5eb42" },
        ],
      },
      pyqExampleId: "bb72849b-40fd-43c4-8aea-564d205f76f9",
      selfCheckExample: {
        prompt: "Which of these was not a medium of exchange in the Vedic age: Nishka, Shreni, Shatamana?",
        steps: [
          "Nishka and Shatamana were units of value used in exchange.",
          "A Shreni was a guild of craftsmen or traders, a body of people, not a unit of money.",
        ],
        answer: "Shreni.",
      },
      practiceSet: [
        { prompt: "What is the Vedic name of the Chenab?", answer: "Asikni" },
        { prompt: "Name two women seers of the Rigveda.", answer: "Any two of Vishwavara, Apala, Lopamudra, Ghosha" },
        { prompt: "What was the Takshan in the Vedic age?", answer: "A carpenter" },
      ],
      traps: [
        {
          title: "Parushni is the Ravi, Asikni the Chenab",
          body: "The two are swapped in the options. **Parushni = Ravi**, **Asikni = Chenab**, **Vitasta = Jhelum**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsanve-kings",
      name: "Kings and thinkers of the later Vedic age",
      intuition:
        "Later Vedic texts remember a few kings each by one fact. Pair the name with the fact.",
      definition:
        "- **Parikshit** is the hero of a famous hymn of praise in the **Atharvaveda**.\n" +
        "- **Janamejaya** is credited with having **gone round the earth**.\n" +
        "- **Pravahana Jaivali** was a famous **philosopher**.\n" +
        "- **Janaka** of Videha was the **patron of Yajnavalkya**.\n" +
        "- In the **Battle of Ten Kings** (दाशराज्ञ युद्ध), **Sudas**, king of the **Bharatas**, with **Vasishtha** as his priest, defeated a league of ten tribes on the **Parushni**. **Vishwamitra** stood with the ten.",
      table: {
        columns: ["King or thinker", "Known for"],
        rows: [
          { cells: ["Parikshit", "Hero of a hymn in the Atharvaveda"], pyqExampleId: "056aaa8a-5d09-468b-977c-c2de92e8d941" },
          { cells: ["Janamejaya", "Said to have gone round the earth"], pyqExampleId: "056aaa8a-5d09-468b-977c-c2de92e8d941" },
          { cells: ["Pravahana Jaivali", "Philosopher"], pyqExampleId: "056aaa8a-5d09-468b-977c-c2de92e8d941" },
          { cells: ["Janaka", "Patron of Yajnavalkya"], pyqExampleId: "056aaa8a-5d09-468b-977c-c2de92e8d941" },
        ],
      },
      pyqExampleId: "056aaa8a-5d09-468b-977c-c2de92e8d941",
      selfCheckExample: {
        prompt: "Which Vedic king was the patron of the sage Yajnavalkya?",
        steps: [
          "Yajnavalkya taught in the Upanishads at a royal court in Videha.",
          "The king of Videha who held those debates was Janaka.",
        ],
        answer: "Janaka.",
      },
      practiceSet: [
        { prompt: "Which king is the hero of a hymn of praise in the Atharvaveda?", answer: "Parikshit" },
        { prompt: "Who was Pravahana Jaivali?", answer: "A philosopher of the later Vedic age" },
        { prompt: "Which king led the Bharatas in the Battle of Ten Kings?", answer: "Sudas" },
      ],
      traps: [
        {
          title: "Janamejaya went round the earth, Janaka kept Yajnavalkya",
          body: "Two kings with similar names: **Janamejaya** is credited with **going round the earth**; **Janaka** was **Yajnavalkya's** patron.",
        },
      ],
    },
  ],
};
