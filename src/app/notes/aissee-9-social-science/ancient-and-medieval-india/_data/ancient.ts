import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_AM_ANCIENT_NOTE: SubtopicNote = {
  subtopicName: "Ancient India",
  title: "Ancient India",
  oneLineDefinition:
    "Dates are counted in BCE and CE, the Harappan cities and the Vedic age came first, and the Mauryas and Guptas built great empires that writers and travellers described.",
  whyItMatters:
    "Seven questions are on this page. One counts the years back to a CE date, three are on the Harappan and Vedic age (where Dholavira and Lothal are, and the meaning of Vedic words) and three on the Mauryas and Guptas (Chanakya's book, Fa-Hien's visit, and the author of the Prayaga Prashasti).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9aman-dates",
      name: "Counting years with BCE and CE",
      intuition:
        "Think of a number line with the birth of Christ near zero. CE years count up to the right, BCE years count down to the left. To find a gap between two years on the same side, take the smaller from the larger; to cross from BCE to CE, add.",
      definition:
        "- **CE** means Common Era (also written AD). **BCE** means Before Common Era (also written BC).\n" +
        "- CE years **increase** as time goes on; BCE years **decrease** as time goes on, so 500 BCE is later than 1000 BCE.\n" +
        "- **Both years CE**: gap = later year minus earlier year.\n" +
        "- **Both years BCE**: gap = larger number minus smaller number.\n" +
        "- **One BCE, one CE**: add the two numbers. (Strictly there is no year 0, so the exact gap is one year less, but school books count by adding.)",
      formula: {
        label: "Years between two CE dates",
        latex: "\\text{years between} = \\text{later CE year} - \\text{earlier CE year}",
        symbols: [
          { symbol: "CE", meaning: "Common Era, counted forward" },
          { symbol: "BCE", meaning: "Before Common Era, counted backward" },
        ],
      },
      authoredExample: {
        prompt: "A temple was built in 1150 CE. How many years ago was that from the year 2025?",
        steps: [
          "Both years are CE, so subtract the earlier from the later.",
          "\\(2025 - 1150 = 875\\).",
        ],
        answer: "875 years",
      },
      selfCheckExample: {
        prompt: "A coin is dated 300 BCE and a pot 100 BCE. Which is older, and by how many years?",
        steps: ["BCE years count down, so 300 BCE came first. Gap: \\(300 - 100 = 200\\) years."],
        answer: "The coin, by 200 years",
      },
      practiceSet: [
        { prompt: "How many years passed from 1526 CE to 1857 CE?", answer: "\\(1857 - 1526 = 331\\) years" },
        { prompt: "Which is earlier: 1500 BCE or 1000 BCE?", answer: "1500 BCE" },
        { prompt: "How many years passed from 600 BCE to 400 BCE?", answer: "\\(600 - 400 = 200\\) years" },
        { prompt: "An inscription is dated 75 CE. How many years before 2020 is that?", answer: "\\(2020 - 75 = 1945\\) years" },
      ],
      pyqExampleId: "bea5f307-4d52-4c9a-b545-b9d3c1f4704e",
      traps: [
        {
          title: "Do not add two CE years",
          body: "When both years are CE, subtract. Adding them gives a number of years larger than all of history since then.",
        },
        {
          title: "BCE runs backwards",
          body: "In BCE, the bigger number is the older year: 2500 BCE is earlier than 1500 BCE.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9aman-harappa",
      name: "Harappan cities and the Vedic age",
      intuition:
        "The Harappan cities were planned, with drains and storehouses, about 4,700 years ago. Later came the Rigveda, a book of hymns that tells us how people prayed, fought and lived.",
      definition:
        "- The **Harappan cities** were built about **4,700 years ago**.\n" +
        "- **Lothal** (Gujarat, near the **Gulf of Khambhat**) had a dockyard. **Dholavira** lies on an island in the **Rann of Kutch** (Gujarat). **Kalibangan** is in **Rajasthan** and **Ropar** in **Punjab**. **Mohenjodaro** had the Great Bath.\n" +
        "- The **Rigveda** is the oldest Veda, composed about 3,500 years ago in old Sanskrit. It has more than a thousand hymns, each called a **sukta**, meaning **well said**.\n" +
        "- In the Vedic age **chariots** were used in **battles**, a **yajna** was a **sacrifice** offered in fire, and **dasa** later came to mean **slave**.",
      table: {
        columns: ["Harappan site", "Where it is"],
        rows: [
          { cells: ["Lothal", "Gujarat, near the Gulf of Khambhat"] },
          { cells: ["Dholavira", "Gujarat, in the Rann of Kutch"] },
          { cells: ["Kalibangan", "Rajasthan"] },
          { cells: ["Ropar", "Punjab"] },
          { cells: ["Harappa", "Punjab, in Pakistan"] },
          { cells: ["Mohenjodaro", "Sindh, in Pakistan"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which Harappan city is famous for the Great Bath?",
        steps: ["The Great Bath was found at Mohenjodaro."],
        answer: "Mohenjodaro",
      },
      practiceSet: [
        { prompt: "In which state of India is Kalibangan?", answer: "Rajasthan" },
        { prompt: "What does the Vedic word sukta mean?", answer: "Well said" },
        { prompt: "Which is the oldest of the Vedas?", answer: "The Rigveda" },
        { prompt: "What was a yajna in the Vedic age?", answer: "A sacrifice offered in fire" },
      ],
      pyqExampleId: "cbc0aff8-fdc7-4d5f-b89a-b2708ee364ac",
      traps: [
        {
          title: "Lothal and Dholavira are both in Gujarat",
          body: "Lothal is near the Gulf of Khambhat; Dholavira is in the Rann of Kutch. Neither is in Rajasthan.",
        },
        {
          title: "Kalibangan is Rajasthan, Ropar is Punjab",
          body: "Do not swap these two Harappan sites.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9aman-empires",
      name: "The Mauryas and the Guptas",
      intuition:
        "Kings wanted to be remembered, so poets wrote their praises on stone, and visitors from far away wrote what they saw. These writings tell us who ruled when.",
      definition:
        "- **Chandragupta Maurya** founded the Mauryan empire about **2,300 years ago**. His adviser **Chanakya** (**Kautilya**) wrote his ideas on ruling in the **Arthashastra**.\n" +
        "- **Ashoka**, the greatest Mauryan ruler, gave up war after the **Kalinga** war. **Megasthenes**, a Greek ambassador, came to Chandragupta's court.\n" +
        "- A **prashasti** is a poem written **in praise** of a king. The **Prayaga Prashasti** (Allahabad Pillar inscription) of the Gupta king **Samudragupta** was composed by his court poet **Harishena**.\n" +
        "- The Chinese traveller **Fa-Hien** (Faxian) visited India in the time of the **Guptas**. **Xuan Zang** came later, in the time of **Harsha**.",
      table: {
        columns: ["Writer or traveller", "Connected with"],
        rows: [
          { cells: ["Chanakya (Kautilya)", "The Arthashastra; Chandragupta Maurya"] },
          { cells: ["Megasthenes", "Greek ambassador to Chandragupta Maurya"] },
          { cells: ["Harishena", "The Prayaga Prashasti of Samudragupta"] },
          { cells: ["Fa-Hien", "Chinese traveller in the Gupta age"] },
          { cells: ["Xuan Zang", "Chinese traveller in Harsha's time"] },
          { cells: ["Banabhatta", "Harshacharita, the life of Harsha"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which Mauryan ruler gave up war after the Kalinga war?",
        steps: ["Ashoka was so moved by the suffering at Kalinga that he gave up war."],
        answer: "Ashoka",
      },
      practiceSet: [
        { prompt: "Which king did Chanakya advise?", answer: "Chandragupta Maurya" },
        { prompt: "What is a prashasti?", answer: "A poem in praise of a king" },
        { prompt: "In whose time did the Chinese traveller Xuan Zang visit India?", answer: "Harsha's" },
        { prompt: "Which Greek ambassador came to the court of Chandragupta Maurya?", answer: "Megasthenes" },
      ],
      pyqExampleId: "964eb73e-598b-4292-a58b-6171cb263f51",
      traps: [
        {
          title: "Fa-Hien and Xuan Zang",
          body: "Fa-Hien came in the Gupta age; Xuan Zang came later, in Harsha's time.",
        },
        {
          title: "Harishena, not Kalidasa",
          body: "The Prayaga Prashasti was written by Harishena. Kalidasa was a great poet of the Gupta age, but not its author.",
        },
      ],
    },
  ],
};
