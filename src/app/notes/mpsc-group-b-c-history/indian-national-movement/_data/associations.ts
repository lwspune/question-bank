import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_INM_ASSOCIATIONS_NOTE: SubtopicNote = {
  subtopicName: "Early Associations and the Bombay Leaders",
  title: "Early Associations and the Bombay Leaders",
  oneLineDefinition:
    "The political associations that came before the Congress, from the Bombay Association of 1852 to the Bombay Presidency Association of 1885, and the Bombay leaders who ran them.",
  whyItMatters:
    "Eight questions in the bank. Three ask about the Indian Association of Calcutta or the Bombay Presidency Association, and one asks you to put four associations in order. Learn the five associations as a timeline with one founder each.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscginmas-associations",
      name: "The associations before the Congress",
      intuition:
        "Between 1852 and 1885 educated Indians built associations in Bombay, London, Pune and Calcutta. Each was a step towards one all-India body, the Congress.",
      definition:
        "- **Bombay Association (1852)**: its honorary president was **Sir Jamsetjee Jejeebhoy**.\n" +
        "- **East India Association (1866, London)**: founded by **Dadabhai Naoroji**.\n" +
        "- **Poona Sarvajanik Sabha (1870)**.\n" +
        "- **Indian Association (1876, Calcutta)**: founded by **Surendranath Banerjea** and **Anand Mohan Bose**, its **first secretary**. It worked for friendship between **Hindus and Muslims** and campaigned to **raise the age limit** for the Civil Services examination.\n" +
        "- **Bombay Presidency Association (1885)**: founded by **Pherozeshah Mehta**, **Badruddin Tyabji** and **K. T. Telang**.",
      table: {
        columns: ["Association", "Year", "Key people"],
        rows: [
          { cells: ["Bombay Association", "1852", "Sir Jamsetjee Jejeebhoy, honorary president"], pyqExampleId: "47997612-9faf-4428-adca-6fe1b9967448" },
          { cells: ["East India Association", "1866", "Dadabhai Naoroji, London"] },
          { cells: ["Poona Sarvajanik Sabha", "1870", "Pune"] },
          { cells: ["Indian Association", "1876", "Surendranath Banerjea; Anand Mohan Bose, secretary"], pyqExampleId: "775edf19-1dbe-4cdc-94b3-d551d8bb970f" },
          { cells: ["Bombay Presidency Association", "1885", "Pherozeshah Mehta, Badruddin Tyabji, K. T. Telang"], pyqExampleId: "979099cc-777e-4dd7-b9de-b66fbf06ec81" },
        ],
      },
      pyqExampleId: "22ac9c2a-746f-45fb-908a-8ca9ecc60778",
      selfCheckExample: {
        prompt: "Put in order of founding: Bombay Presidency Association, Bombay Association, East India Association, Sarvajanik Sabha.",
        steps: [
          "Bombay Association 1852; East India Association 1866.",
          "Sarvajanik Sabha 1870; Bombay Presidency Association 1885.",
        ],
        answer: "Bombay Association, East India Association, Sarvajanik Sabha, Bombay Presidency Association.",
      },
      practiceSet: [
        { prompt: "Who was the first secretary of the Indian Association of 1876?", answer: "Anand Mohan Bose" },
        { prompt: "Who was the honorary president of the Bombay Association?", answer: "Sir Jamsetjee Jejeebhoy" },
        { prompt: "Name the three founders of the Bombay Presidency Association.", answer: "Pherozeshah Mehta, Badruddin Tyabji and K. T. Telang" },
      ],
      traps: [
        {
          title: "The Indian Association was Calcutta's",
          body: "**Dadabhai Naoroji**, **Pherozeshah Mehta** and **Telang** belong to Bombay. The **Indian Association** was founded in **Calcutta** by **Surendranath Banerjea**.",
        },
        {
          title: "Agarkar had no part in the Presidency Association",
          body: "The Bombay Presidency Association was **Mehta, Tyabji and Telang**. **Agarkar** was a Pune editor and reformer, not one of them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscginmas-leaders",
      name: "Dadabhai Naoroji and Pherozeshah Mehta",
      intuition:
        "Two Bombay Parsis shaped early nationalism: Dadabhai, who argued India's case in London, and Pherozeshah Mehta, who ran Bombay's politics for thirty years.",
      definition:
        "- **Dadabhai Naoroji**: a founder of the **Bombay Association**, founder of the **East India Association**, the paper **India**, and **President of the Congress** (1886, 1893, 1906).\n" +
        "- **Pherozeshah Mehta**: called the **uncrowned king of Bombay** from **1885 to 1915**.",
      table: {
        columns: ["Leader", "Known for"],
        rows: [
          { cells: ["Dadabhai Naoroji", "East India Association; Congress president"], pyqExampleId: "89cc44e8-b995-4a7d-841a-d4690984eb27" },
          { cells: ["Pherozeshah Mehta", "Uncrowned king of Bombay, 1885 to 1915"], pyqExampleId: "6510fe76-b21a-4a9f-a18d-31c3afdb33eb" },
        ],
      },
      pyqExampleId: "6510fe76-b21a-4a9f-a18d-31c3afdb33eb",
      selfCheckExample: {
        prompt: "Which leader founded the East India Association in London and was also President of the Congress?",
        steps: [
          "The East India Association was founded in London in 1866.",
          "Its founder, Dadabhai Naoroji, presided over the Congress three times.",
        ],
        answer: "Dadabhai Naoroji.",
      },
      practiceSet: [
        { prompt: "Who was called the uncrowned king of Bombay?", answer: "Pherozeshah Mehta" },
        { prompt: "In which city was the East India Association founded?", answer: "London" },
      ],
      traps: [
        {
          title: "Mehta, not Shankarshet, was the uncrowned king",
          body: "**Jagannath Shankarshet** built early Bombay, but the title for **1885 to 1915** belongs to **Pherozeshah Mehta**.",
        },
      ],
    },
  ],
};
