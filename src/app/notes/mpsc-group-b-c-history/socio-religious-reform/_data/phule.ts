import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_SR_PHULE_NOTE: SubtopicNote = {
  subtopicName: "Phule, Shahu and the Non-Brahmin Movement",
  title: "Phule, Shahu and the Non-Brahmin Movement",
  oneLineDefinition:
    "Mahatma Jotirao Phule and the Satyashodhak Samaj, Rajarshi Shahu Maharaj's reforms in Kolhapur, the non-Brahmin newspapers, Dr Ambedkar's early organisations and the first labour union.",
  whyItMatters:
    "Eleven questions in the bank, the largest page in this chapter. Five are about Phule alone (the first girls' school, the Satyashodhak Samaj, his view of the Vedas, his stand on education) and three about Shahu Maharaj. A newer match-the-newspapers question shows MPSC now reaches past the leaders to the editors who followed them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgsrph-phule",
      name: "Mahatma Phule and the Satyashodhak Samaj",
      intuition:
        "Phule attacked caste at its root: he said the scriptures were written by men to keep power, and that education was the way out. Almost every MPSC question on him is a first: the first girls' school, the first society of its kind.",
      definition:
        "- **Jotirao Phule** and **Savitribai Phule** opened the **first girls' school in Pune** at **Bhide Wada** in **1848**, and later schools for the untouchables.\n" +
        "- He founded the **Satyashodhak Samaj** (सत्यशोधक समाज, the Truth-seekers' Society) at **Pune** on **24 September 1873**, for the rights of the Shudras and Atishudras without a priest as go-between. It held regular meetings, ran schools and arranged essay and speech competitions for students.\n" +
        "- His books: **Gulamgiri (1873)** and **Shetkaryacha Asud** (the cultivator's whipcord, 1883). He held that the Vedas were **not apaurusheya** (not divine): they were written by men.\n" +
        "- Before the **Hunter Commission (1882)** he **opposed the downward filtration theory** (that education given to the upper classes would trickle down) and asked for free, compulsory primary education for all.\n" +
        "- He was given the title **Mahatma** in **1888**.",
      table: {
        columns: ["Work", "Year"],
        rows: [
          { cells: ["First girls' school, Bhide Wada, Pune", "1848"], pyqExampleId: "247e9dd3-8df7-46c5-85c6-394754101057" },
          { cells: ["Satyashodhak Samaj founded", "1873"], pyqExampleId: "81fba28a-fbf7-41fd-9495-15c6869a605e" },
          { cells: ["Gulamgiri", "1873"] },
          { cells: ["Evidence to the Hunter Commission against downward filtration", "1882"], pyqExampleId: "e6a2eff8-1aec-41ed-8227-701438395f69" },
          { cells: ["Shetkaryacha Asud", "1883"] },
        ],
      },
      pyqExampleId: "c3f09673-22e0-4458-b080-c6ec25fb8b42",
      selfCheckExample: {
        prompt: "Before which commission did Mahatma Phule oppose the downward filtration theory, and in which year?",
        steps: [
          "The downward filtration theory said that education given to the upper classes would trickle down to the rest.",
          "Phule rejected it before the Hunter Commission in 1882 and asked for primary education for all.",
        ],
        answer: "The Hunter Commission, 1882.",
      },
      practiceSet: [
        { prompt: "In which year did Jotirao and Savitribai Phule open the first girls' school in Pune?", answer: "1848" },
        { prompt: "Which society did Jotirao Phule found in 1873?", answer: "The Satyashodhak Samaj" },
        { prompt: "Which book did Phule write in 1883 about the condition of farmers?", answer: "Shetkaryacha Asud" },
        { prompt: "In which year was Jotirao Phule given the title Mahatma?", answer: "1888" },
      ],
      traps: [
        {
          title: "Phule denied the Vedas were divine; Dayanand upheld it",
          body: "**Phule** held that the Vedas were written by men (not apaurusheya). **Dayanand Saraswati** held the opposite and called for a return to the Vedas.",
        },
        {
          title: "Phule opened the first girls' school, not Karve",
          body: "The first girls' school in Pune was **Phule's** (**1848**). **Karve** came half a century later, with the women's university of 1916.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgsrph-shahu",
      name: "Rajarshi Shahu Maharaj of Kolhapur",
      intuition:
        "Shahu Maharaj used the power of a ruler to carry Phule's ideas into law: reserved posts, free schooling, hostels for every caste. MPSC calls him the flag-bearer of social reform in Kolhapur.",
      definition:
        "- **Shahu Maharaj** ruled **Kolhapur** from **1894** to 1922 and led its social reform movement; he is called **Rajarshi** (the royal sage).\n" +
        "- In **1902** he reserved **50 per cent** of posts in his state for the backward classes.\n" +
        "- He opened hostels so that students of every community could study in Kolhapur, beginning with the **Victoria Maratha Boarding (1901)**.\n" +
        "- In **1917** he made primary education **free and compulsory** in Kolhapur.\n" +
        "- He appointed women to run girls' education: **Miss Little**, followed by **Rakhmabai Kelavkar**.",
      table: {
        columns: ["Reform", "Year"],
        rows: [
          { cells: ["Victoria Maratha Boarding", "1901"], pyqExampleId: "0af79e99-f437-438f-bfc7-44ecaae2da4f" },
          { cells: ["50 per cent of posts reserved for backward classes", "1902"] },
          { cells: ["Free and compulsory primary education", "1917"] },
        ],
      },
      pyqExampleId: "9edebd81-7aba-44a1-94b7-f0b2319e45b8",
      selfCheckExample: {
        prompt: "What did Shahu Maharaj order for government posts in Kolhapur in 1902?",
        steps: [
          "Shahu Maharaj wanted the backward classes to share in his state's administration.",
          "In 1902 he reserved 50 per cent of the posts for them.",
        ],
        answer: "Fifty per cent of posts reserved for the backward classes.",
      },
      practiceSet: [
        { prompt: "In which year did Shahu Maharaj make primary education free and compulsory in Kolhapur?", answer: "1917" },
        { prompt: "Which hostel did Shahu Maharaj open in Kolhapur in 1901?", answer: "The Victoria Maratha Boarding" },
        { prompt: "Who succeeded Miss Little as Shahu Maharaj's officer for girls' education?", answer: "Rakhmabai Kelavkar" },
      ],
      traps: [
        {
          title: "Shahu, not Shivaji IV, led Kolhapur's reform",
          body: "The ruler who raised the flag of social reform in Kolhapur was **Rajarshi Shahu Maharaj** (from 1894). The other Kolhapur names in the options are rulers before or around him.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgsrph-others",
      name: "Non-Brahmin papers, Ambedkar's early bodies and the first union",
      intuition:
        "After Phule the non-Brahmin movement spread through newspapers, each with its own editor. Ambedkar built his own organisations from 1924, and Phule's colleague Lokhande organised the mill workers. Learn each name with its paper or body.",
      definition:
        "Non-Brahmin newspapers and their editors:\n" +
        "- **Dinmitra**: **Mukundrao Patil**.\n" +
        "- **Jagaruk**: **V. R. Kothari**.\n" +
        "- **Jagruti**: **Bhagwantrao Palekar**.\n" +
        "- **Vijayi Maratha**: **Shripatrao Shinde**.\n\n" +
        "**Dr B. R. Ambedkar**: the **Bahishkrit Hitakarini Sabha (1924)**, the **Bharatiya Bahishkrit Shikshan Prasarak Mandal (1928)** for education, and the papers **Mooknayak (1920)** and **Bahishkrit Bharat (1927)**.\n\n" +
        "**Narayan Meghaji Lokhande**, a Satyashodhak worker, founded the **Bombay Mill Hands Association (1884)**, the **first labour organisation** in India.",
      table: {
        columns: ["Person", "Paper or body"],
        rows: [
          { cells: ["Mukundrao Patil", "Dinmitra"], pyqExampleId: "c0751975-adda-4a55-8416-ce3f32f4d2ea" },
          { cells: ["V. R. Kothari", "Jagaruk"] },
          { cells: ["Bhagwantrao Palekar", "Jagruti"] },
          { cells: ["Shripatrao Shinde", "Vijayi Maratha"] },
          { cells: ["Dr B. R. Ambedkar", "Bharatiya Bahishkrit Shikshan Prasarak Mandal (1928)"] },
          { cells: ["Narayan Meghaji Lokhande", "Bombay Mill Hands Association (1884)"], pyqExampleId: "043b4186-03a8-4ba6-bfd3-7dc99a76fb8e" },
        ],
      },
      pyqExampleId: "88ea0184-242b-4b82-89fe-89019b4625bf",
      selfCheckExample: {
        prompt: "Who founded the Bombay Mill Hands Association, and what first does it hold?",
        steps: [
          "Narayan Meghaji Lokhande, a worker of the Satyashodhak movement, organised the mill workers of Bombay in 1884.",
          "The Bombay Mill Hands Association is counted as India's first labour organisation.",
        ],
        answer: "Narayan Meghaji Lokhande; it was India's first labour organisation (1884).",
      },
      practiceSet: [
        { prompt: "Which newspaper did Mukundrao Patil edit?", answer: "Dinmitra" },
        { prompt: "In which year did Dr Ambedkar found the Bahishkrit Hitakarini Sabha?", answer: "1924" },
        { prompt: "Who edited the non-Brahmin paper Vijayi Maratha?", answer: "Shripatrao Shinde" },
        { prompt: "Which newspaper did Dr Ambedkar start in 1920?", answer: "Mooknayak" },
      ],
      traps: [
        {
          title: "Jagaruk is Kothari, Jagruti is Palekar",
          body: "The two names differ by one sound: **Jagaruk** was **V. R. Kothari's**, **Jagruti** was **Bhagwantrao Palekar's**. The wrong option swaps them.",
        },
        {
          title: "Two different Ambedkar bodies",
          body: "The **Bahishkrit Hitakarini Sabha** came in **1924**; the **Bharatiya Bahishkrit Shikshan Prasarak Mandal**, for education, in **1928**. Both were Ambedkar's, not Shinde's or Phule's.",
        },
      ],
    },
  ],
};
