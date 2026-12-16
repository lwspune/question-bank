import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_HC_HISTORY_NOTE: SubtopicNote = {
  subtopicName: "Ancient India and the Freedom Struggle",
  title: "Ancient India and the Freedom Struggle",
  oneLineDefinition:
    "Old India gave us the Buddha, the two great epics and many faiths, and the freedom struggle gave us leaders and events with names and years to remember.",
  whyItMatters:
    "Eight questions are here: four EASY and four MODERATE. Four are about ancient India and faiths (where the Buddha found enlightenment, where Ram married Sita, the eldest Pandava, and the holy book of the Parsis) and four about the freedom struggle (the Iron Man of India, the first Governor General, and the year of the Dandi March twice).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6hchi-ancient",
      name: "The Buddha, the epics and holy books",
      intuition:
        "Tie each story to a place. The Buddha's life moves through four places, the Ramayana's wedding happens in Sita's home town, and each faith has one holy book.",
      definition:
        "- The **Buddha** was born at **Lumbini**, attained enlightenment under the Bodhi tree at **Bodh Gaya** in Bihar, gave his first sermon at **Sarnath** and died at **Kushinagar**.\n" +
        "- In the **Ramayana**, Sita was the daughter of King Janaka of Mithila. Ram married her at **Janakpur** after breaking Shiva's bow.\n" +
        "- In the **Mahabharata**, the five **Pandavas** from the eldest are Yudhishthir, Bhim, Arjun, Nakul and Sahadev. Arjun was the great archer.\n" +
        "- The **Parsis** follow Zoroastrianism; their holy book is the **Zend Avesta**.",
      table: {
        columns: ["Faith", "Holy book"],
        rows: [
          { cells: ["Islam", "the Quran"] },
          { cells: ["Christianity", "the Bible"] },
          { cells: ["Sikhism", "the Guru Granth Sahib"] },
          { cells: ["Zoroastrianism (Parsis)", "the Zend Avesta"] },
          { cells: ["Judaism", "the Torah"] },
          { cells: ["Buddhism", "the Tripitaka"] },
        ],
      },
      selfCheckExample: {
        prompt: "Where did the Buddha give his first sermon?",
        steps: ["The Buddha's first sermon was at Sarnath, near Varanasi."],
        answer: "Sarnath",
      },
      practiceSet: [
        { prompt: "Where was the Buddha born?", answer: "Lumbini" },
        { prompt: "What is the holy book of the Sikhs?", answer: "The Guru Granth Sahib" },
        { prompt: "Whose daughter was Sita in the Ramayana?", answer: "King Janaka's" },
        { prompt: "Which Pandava brother was the famous archer?", answer: "Arjun" },
      ],
      pyqExampleId: "ff689193-73dc-4d3b-b08e-0a52feb01313",
      traps: [
        {
          title: "Four places in the Buddha's life",
          body: "Born at Lumbini, enlightened at Bodh Gaya, first sermon at Sarnath, died at Kushinagar. Do not mix up the four.",
        },
        {
          title: "Karna was not counted among the Pandavas",
          body: "Karna was also Kunti's son, but the five Pandavas are Yudhishthir, Bhim, Arjun, Nakul and Sahadev.",
        },
        {
          title: "Ram's home and Sita's home",
          body: "Ayodhya was Ram's home. The wedding took place at Janakpur, Sita's home.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6hchi-freedom",
      name: "Leaders and events of the freedom struggle",
      intuition:
        "Many freedom fighters have a title the people gave them. Learn the title with the name, and learn the big events with their years.",
      definition:
        "- **Sardar Vallabhbhai Patel** is the **Iron Man of India**. He joined the princely states with India.\n" +
        "- In **1930** Gandhiji walked from **Sabarmati Ashram, Ahmedabad**, to **Dandi** on the Gujarat coast and made salt, to break the British law that did not let people make their own salt. This is the **Dandi March** or Salt March.\n" +
        "- On 15 August **1947**, **Lord Mountbatten** became the first Governor General of free India. **C. Rajagopalachari** followed him in 1948 as the first and last Indian Governor General.\n" +
        "- **Jawaharlal Nehru** was the first Prime Minister and **Dr. Rajendra Prasad** the first President.",
      table: {
        columns: ["Leader", "Known as or known for"],
        rows: [
          { cells: ["Mahatma Gandhi", "Father of the Nation; the Dandi March, 1930"] },
          { cells: ["Sardar Vallabhbhai Patel", "the Iron Man of India"] },
          { cells: ["Subhas Chandra Bose", "Netaji; led the Indian National Army"] },
          { cells: ["Jawaharlal Nehru", "the first Prime Minister of India"] },
          { cells: ["Lord Mountbatten", "the first Governor General of free India"] },
          { cells: ["C. Rajagopalachari", "the only Indian Governor General"] },
        ],
      },
      selfCheckExample: {
        prompt: "Who is called the Iron Man of India?",
        steps: ["The title belongs to Sardar Vallabhbhai Patel, who joined the princely states with India."],
        answer: "Sardar Vallabhbhai Patel",
      },
      practiceSet: [
        { prompt: "Who was the first Governor General of free India?", answer: "Lord Mountbatten" },
        { prompt: "Who was called Netaji?", answer: "Subhas Chandra Bose" },
        { prompt: "Which British law did the Dandi March break?", answer: "The salt law" },
        { prompt: "Who was the first Prime Minister of India?", answer: "Jawaharlal Nehru" },
      ],
      pyqExampleId: "f7ced308-2f3b-4d53-8440-37ee7244c5c6",
      traps: [
        {
          title: "Governor General and Prime Minister",
          body: "Lord Mountbatten was the first Governor General of free India. Nehru was the first Prime Minister, a different post.",
        },
        {
          title: "The Dandi March was in 1930",
          body: "The Dandi March was in 1930, not 1919 or 1929. India became free in 1947.",
        },
        {
          title: "Iron Man is Patel, not Bose",
          body: "Sardar Patel is the Iron Man of India. Subhas Chandra Bose is Netaji.",
        },
      ],
    },
  ],
};
