import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_SR_PRARTHANA_NOTE: SubtopicNote = {
  subtopicName: "The Prarthana Samaj",
  title: "The Prarthana Samaj",
  oneLineDefinition:
    "The Bombay society of 1867: who founded it, who worked through it, what it stood for, and the social work its members started.",
  whyItMatters:
    "Eight questions in the bank on this one society, more than on any other single society in the chapter, and six of them are from papers of 2021 or later. MPSC now asks it as a pick-the-set question: which members, which works, which statements are true. So learn the full list of names and works, and the one or two that do not belong.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgsrpr-founding",
      name: "Founding, members and aims",
      intuition:
        "The Prarthana Samaj was Bombay's answer to the Brahmo Samaj: prayer to one God, without breaking away from Hindu society. It changed society slowly, through its members' work, rather than by attacking it.",
      definition:
        "- The **Prarthana Samaj** (प्रार्थना समाज) was founded at **Bombay** on **31 March 1867** by **Dr Atmaram Pandurang**, with **Vaman Abaji Modak** and others, after a visit by **Keshab Chandra Sen** of the Brahmo Samaj.\n" +
        "- Its leading members: **Justice Mahadev Govind Ranade** (who made it widely known), **Dr R. G. Bhandarkar**, **Narayan Ganesh Chandavarkar**, and **Vitthal Ramji Shinde**, who worked as its missionary.\n" +
        "- Its aim was the **moral progress of society**: worship of one God, no idols, and social reform by persuasion. Its organ was the **Subodh Patrika**.\n" +
        "- Other bodies of the same years: the **Poona Sarvajanik Sabha (1870)**, the **Satyashodhak Samaj (1873)** and the **Arya Samaj (1875)**.",
      table: {
        columns: ["Society", "Year", "Founder"],
        rows: [
          { cells: ["Prarthana Samaj", "1867", "Dr Atmaram Pandurang"], pyqExampleId: "3153a5bd-461d-4e5e-bb48-fbe8c086b552" },
          { cells: ["Poona Sarvajanik Sabha", "1870", "Ganesh Vasudeo Joshi, guided by Ranade"], pyqExampleId: "75c64b65-64e4-4d8b-a44c-2d60f64dcaff" },
          { cells: ["Satyashodhak Samaj", "1873", "Mahatma Jotirao Phule"] },
          { cells: ["Arya Samaj", "1875", "Swami Dayanand Saraswati"] },
        ],
      },
      pyqExampleId: "b54d33ff-4742-4d50-88fa-a2472f72b043",
      selfCheckExample: {
        prompt: "Put these in order of founding: Arya Samaj, Prarthana Samaj, Satyashodhak Samaj, Poona Sarvajanik Sabha.",
        steps: [
          "Prarthana Samaj, 1867.",
          "Poona Sarvajanik Sabha, 1870.",
          "Satyashodhak Samaj, 1873.",
          "Arya Samaj, 1875.",
        ],
        answer: "Prarthana Samaj, Poona Sarvajanik Sabha, Satyashodhak Samaj, Arya Samaj.",
      },
      practiceSet: [
        { prompt: "Who founded the Prarthana Samaj at Bombay in 1867?", answer: "Dr Atmaram Pandurang" },
        { prompt: "What was the organ of the Prarthana Samaj called?", answer: "Subodh Patrika" },
        { prompt: "Which member of the Prarthana Samaj worked as its missionary?", answer: "Vitthal Ramji Shinde" },
        { prompt: "What was the main objective of the Prarthana Samaj?", answer: "The moral progress of society" },
      ],
      traps: [
        {
          title: "Atmaram Pandurang founded it; Ranade spread it",
          body: "The founder in **1867** was **Dr Atmaram Pandurang**. **Justice Ranade** joined later and made the Samaj known; he is the usual wrong option for 'founder'.",
        },
        {
          title: "1867, 1870, 1873, 1875",
          body: "Prarthana Samaj **1867**, Sarvajanik Sabha **1870**, Satyashodhak Samaj **1873**, Arya Samaj **1875**. The match-the-years question swaps the last two.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgsrpr-works",
      name: "The social work of its members",
      intuition:
        "The Prarthana Samaj did not run politics, but its members built institutions that outlived it: for orphans, workers, the untouchables and public service. MPSC lists four works and asks which belong.",
      definition:
        "Works that came through the Samaj's members:\n" +
        "- An **orphanage at Pandharpur** (1875).\n" +
        "- **Gopal Krishna Gokhale**, Ranade's disciple, founded the **Servants of India Society (1905)** to train workers for the service of the country.\n" +
        "- **N. M. Joshi** founded the **Social Service League (1911)** to improve the condition of labourers.\n" +
        "- **Vitthal Ramji Shinde** founded the **Depressed Classes Mission (1906)** for the upliftment of the untouchables.\n\n" +
        "Not its work: the **Arya Samaj** (Dayanand Saraswati's own society).",
      table: {
        columns: ["Institution", "Year", "Founder"],
        rows: [
          { cells: ["Orphanage at Pandharpur", "1875", "Prarthana Samaj"] },
          { cells: ["Servants of India Society", "1905", "Gopal Krishna Gokhale"] },
          { cells: ["Depressed Classes Mission", "1906", "Vitthal Ramji Shinde"], pyqExampleId: "208357be-1e52-4005-b13c-ec65b082ade1" },
          { cells: ["Social Service League", "1911", "N. M. Joshi"], pyqExampleId: "74381f86-fab2-438f-9528-612ff4c6d688" },
        ],
      },
      pyqExampleId: "6ba167f2-89c6-4c96-97ff-2e698fe74b1c",
      selfCheckExample: {
        prompt: "Which institution did Vitthal Ramji Shinde found in 1906, and for whom?",
        steps: [
          "Shinde, a missionary of the Prarthana Samaj, took up the cause of the untouchables.",
          "In 1906 he founded the Depressed Classes Mission for their upliftment.",
        ],
        answer: "The Depressed Classes Mission, for the untouchables.",
      },
      practiceSet: [
        { prompt: "Who founded the Social Service League in 1911?", answer: "N. M. Joshi" },
        { prompt: "In which town did the Prarthana Samaj open an orphanage in 1875?", answer: "Pandharpur" },
        { prompt: "Which society did Gopal Krishna Gokhale found in 1905?", answer: "The Servants of India Society" },
      ],
      traps: [
        {
          title: "The orphanage was at Pandharpur, not Nashik",
          body: "The Samaj's orphanage of **1875** was at **Pandharpur**. A statement placing it at **Nashik** is the false one in the set.",
        },
        {
          title: "The Arya Samaj was never a Prarthana Samaj work",
          body: "Dayanand Saraswati's **Arya Samaj** is a separate society with its own founder. In a list of the Prarthana Samaj's works it is the odd one out.",
        },
      ],
    },
  ],
};
