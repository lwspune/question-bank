import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_BR_ECONOMY_NOTE: SubtopicNote = {
  subtopicName: "Economic Impact: Drain, Deindustrialisation and Industry",
  title: "Economic Impact: Drain, Deindustrialisation and Industry",
  oneLineDefinition:
    "The drain of wealth and the Indian economists who exposed it, the ruin of handicrafts and the commercialisation of farming, and the first modern mills and companies.",
  whyItMatters:
    "Twelve questions in the bank, and seven of them come from papers of 2021 or later, which makes this the page MPSC has turned to most in recent years. The questions are mostly statement sets: which effects colonialism had, what deindustrialisation meant, which statements about the first mills are true.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgbrec-drain",
      name: "The drain of wealth and economic nationalism",
      intuition:
        "Indian thinkers showed that British rule did not just tax India, it took wealth out of the country every year without return. Each gave the idea a name or a book, and MPSC matches the person to the phrase.",
      definition:
        "- **Dadabhai Naoroji** set out the **drain theory** (निःसारण) in **Poverty and Un-British Rule in India (1901)**. What was drained was India's **potential surplus**, which could have built the economy if invested at home.\n" +
        "- **R. C. Dutt** wrote **The Economic History of India** (1902 to 1904).\n" +
        "- **Justice M. G. Ranade**, the father of Indian economics, argued for industry: in his words, factories more than schools and colleges would give the nation new life.\n" +
        "- The British economy in India aimed at **maximum profit** for Britain, not India's growth.\n" +
        "- Effects of colonialism MPSC accepts: the **growth of nationalism**, the **end of medieval rule**, and the **growth of cities**. Indigenous industry **declined**, it did not grow.",
      table: {
        columns: ["Person", "Contribution"],
        rows: [
          { cells: ["Dadabhai Naoroji", "Drain theory; Poverty and Un-British Rule in India (1901)"], pyqExampleId: "31e92125-8d24-43d4-9836-8a81d8ec1e9a" },
          { cells: ["R. C. Dutt", "The Economic History of India"], pyqExampleId: "6591d67b-e0fa-44e7-bfa6-4773a9d86fc3" },
          { cells: ["M. G. Ranade", "Industry as the way to national revival"], pyqExampleId: "d0da5b09-4c23-4442-bf8b-da2db6b3a323" },
        ],
      },
      pyqExampleId: "31e92125-8d24-43d4-9836-8a81d8ec1e9a",
      selfCheckExample: {
        prompt: "Which book by Dadabhai Naoroji set out the drain theory, and in which year was it published?",
        steps: [
          "Naoroji argued that Britain took India's wealth out every year without return.",
          "He set this out in Poverty and Un-British Rule in India, published in 1901.",
        ],
        answer: "Poverty and Un-British Rule in India, 1901.",
      },
      practiceSet: [
        { prompt: "Who wrote The Economic History of India?", answer: "R. C. Dutt" },
        { prompt: "Who is called the father of Indian economics?", answer: "Justice M. G. Ranade" },
        { prompt: "According to Dadabhai Naoroji, what was being drained out of India?", answer: "Its potential surplus" },
        { prompt: "What was the aim of Britain's trading economy in India?", answer: "Maximum profit (for Britain)" },
      ],
      traps: [
        {
          title: "Indigenous industry fell under colonialism",
          body: "In a list of colonial effects, **growth of indigenous industry** is the false one: Indian industry **declined**. Nationalism, cities and the end of medieval rule are correct.",
        },
        {
          title: "Dutt wrote the history, Naoroji the drain book",
          body: "**The Economic History of India** is **R. C. Dutt's**. **Poverty and Un-British Rule in India** is **Naoroji's**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgbrec-industry",
      name: "Deindustrialisation and the first modern industries",
      intuition:
        "Machine-made British cloth ruined India's handlooms, and farmers were pushed to grow crops for export. Then, slowly, Indians built mills of their own. Learn the decline, then the firsts.",
      definition:
        "- **Deindustrialisation** (अनुद्योगीकरण) meant the **decline of handicrafts and cottage industries**; it brought no improvement to village life or farming.\n" +
        "- **Commercialisation of agriculture**: more land went to cash crops such as **cotton, jute, indigo, sugarcane, tobacco and opium**.\n" +
        "- The **first cotton mill** in India: **Bombay, 1854**, by **Cowasji Nanabhai Davar**.\n" +
        "- The **first jute mill**: **Rishra**, near Calcutta, **1855**.\n" +
        "- **Dorabji Tata** founded the **Tata Hydro-Electric Power Supply Company (1910)**; the **Tata Iron and Steel Company** began at Jamshedpur in 1907.\n" +
        "- Factory laws: the **Factory Act of 1881** limited **children's** hours; the **Act of 1891** limited **women's** hours to 11 a day and gave a **weekly holiday**.",
      table: {
        columns: ["First", "Place and year", "Founder"],
        rows: [
          { cells: ["Cotton mill", "Bombay, 1854", "Cowasji Nanabhai Davar"], pyqExampleId: "de653aa7-beaa-4139-b44e-3234fd1e6e91" },
          { cells: ["Jute mill", "Rishra, 1855", "George Acland"] },
          { cells: ["Iron and steel works", "Jamshedpur, 1907", "Tata Iron and Steel Company"] },
          { cells: ["Hydro-electric power company", "Bombay, 1910", "Dorabji Tata"], pyqExampleId: "749a678b-ef28-43d6-b85e-a18fc50ec70c" },
        ],
      },
      pyqExampleId: "d7cea4b7-4bb2-4812-8a84-d0ccee761b65",
      selfCheckExample: {
        prompt: "Where and in which year was India's first cotton mill started, and by whom?",
        steps: [
          "The first cotton mill was started in Bombay in 1854.",
          "Its founder was Cowasji Nanabhai Davar.",
        ],
        answer: "Bombay, 1854, by Cowasji Nanabhai Davar.",
      },
      practiceSet: [
        { prompt: "What does deindustrialisation in British India mean?", answer: "The decline of handicraft and cottage industries" },
        { prompt: "Where was India's first jute mill started in 1855?", answer: "Rishra, near Calcutta" },
        { prompt: "Who founded the Tata Hydro-Electric Power Supply Company in 1910?", answer: "Dorabji Tata" },
        { prompt: "Which Factory Act first limited the working hours of children?", answer: "The Factory Act of 1881" },
      ],
      traps: [
        {
          title: "Davar, not Tata, started the first cotton mill",
          body: "The **first cotton mill (1854)** was **C. N. Davar's**. The Tatas came later with steel (1907) and hydro-electric power (1910).",
        },
        {
          title: "Dorabji, not Jamsetji, founded the power company",
          body: "**Jamsetji Tata** died in 1904. The hydro-electric company of **1910** was founded by his son **Dorabji Tata**.",
        },
      ],
    },
  ],
};
