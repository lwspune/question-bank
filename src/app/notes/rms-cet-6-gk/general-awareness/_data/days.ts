import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_GA_DAYS_NOTE: SubtopicNote = {
  subtopicName: "Organisations and Important Days",
  title: "Organisations and Important Days",
  oneLineDefinition:
    "Each world organisation has a job and a headquarters city, and each important day has a fixed date, often the birthday of a person or the founding of a body.",
  whyItMatters:
    "Fifteen questions are here: eight EASY, five MODERATE and two HARD. Eight are about organisations (what the UN, its General Assembly and UNICEF do, where some are based, and a company's founder) and seven ask the date of an important day.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6gada-orgs",
      name: "Organisations and where they are",
      intuition:
        "For each organisation learn three things: its full name, its job and its headquarters. The full name usually tells you the job.",
      definition:
        "- The **United Nations** was set up in **1945** to keep peace and security in the world. All members meet in the **General Assembly** to discuss and recommend; the **Security Council** (15 members, 5 permanent: USA, UK, France, Russia, China) decides on threats to peace.\n" +
        "- The **International Court of Justice** sits at The Hague, Netherlands.\n" +
        "- In India: **ISRO** (Bengaluru), **BARC** (Mumbai), the **RBI** and the main stock exchanges (Mumbai), **Uranium Corporation of India** (Jaduguda, Jharkhand).\n" +
        "- Companies and founders: **Microsoft** (Bill Gates and Paul Allen), **Apple** (Steve Jobs and Steve Wozniak).",
      table: {
        columns: ["Organisation", "Job", "Headquarters"],
        rows: [
          { cells: ["UN", "world peace and security", "New York"] },
          { cells: ["UNICEF", "children's health, education and rights", "New York"] },
          { cells: ["UNESCO", "education, science and culture", "Paris"] },
          { cells: ["WHO", "health", "Geneva"] },
          { cells: ["FAO", "food and farming", "Rome"] },
          { cells: ["IAEA", "safe use of nuclear energy", "Vienna"] },
          { cells: ["IRENA", "renewable energy", "Abu Dhabi"] },
          { cells: ["IMF and World Bank", "money and loans to countries", "Washington DC"] },
        ],
      },
      selfCheckExample: {
        prompt: "In which year was the United Nations set up?",
        steps: ["Just after the Second World War ended."],
        answer: "1945",
      },
      practiceSet: [
        { prompt: "Where is UNESCO's headquarters?", answer: "Paris" },
        { prompt: "Where is ISRO's headquarters?", answer: "Bengaluru" },
        { prompt: "How many permanent members does the UN Security Council have?", answer: "5" },
        { prompt: "Where is the International Court of Justice?", answer: "The Hague, Netherlands" },
      ],
      pyqExampleId: "c8b6df6b-d966-43c0-94d1-5684a5bb1668",
      traps: [
        {
          title: "Several UN bodies, several cities",
          body: "The UN family is spread over New York, Geneva, Paris, Rome and Vienna. Learn each body with its own city.",
        },
        {
          title: "Founder and head",
          body: "The person who started a company may not be the one running it now. Read whether the question asks for the founder.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6gada-days",
      name: "Important days",
      intuition:
        "Many days are birthdays or founding days. Learn the reason with the date and the date is easier to keep.",
      definition:
        "- Birthdays behind days: **Children's Day** (14 November) is Nehru's; **Teachers' Day** (5 September) is Dr Radhakrishnan's; **National Youth Day** (12 January) is Swami Vivekananda's; **National Sports Day** (29 August) is Major Dhyan Chand's.\n" +
        "- Forces' days: **Army Day** 15 January, **Air Force Day** 8 October, **Navy Day** 4 December.\n" +
        "- Some days move: **Mother's Day** is the second Sunday of May; **Father's Day** the third Sunday of June.",
      table: {
        columns: ["Date", "Day"],
        rows: [
          { cells: ["28 February", "National Science Day (the Raman effect)"] },
          { cells: ["8 March", "International Women's Day"] },
          { cells: ["22 March", "World Water Day"] },
          { cells: ["7 April", "World Health Day"] },
          { cells: ["22 April", "Earth Day"] },
          { cells: ["5 June", "World Environment Day"] },
          { cells: ["21 June", "International Yoga Day"] },
          { cells: ["11 July", "World Population Day"] },
        ],
      },
      selfCheckExample: {
        prompt: "On which date is Earth Day?",
        steps: ["Read the table."],
        answer: "22 April",
      },
      practiceSet: [
        { prompt: "On which date is Teachers' Day celebrated in India?", answer: "5 September" },
        { prompt: "On which date is Army Day?", answer: "15 January" },
        { prompt: "On which date is National Science Day?", answer: "28 February" },
        { prompt: "Whose birthday is celebrated as Children's Day?", answer: "Jawaharlal Nehru's" },
      ],
      pyqExampleId: "911d996a-d83e-4423-ac29-9a9d77f81ea8",
      traps: [
        {
          title: "World day or national day",
          body: "National Science Day is India's own; World Water Day is kept worldwide. Read whether the question says world, international or national.",
        },
        {
          title: "Nearby dates",
          body: "Options often give dates a day or a month apart. Learn each date exactly, with its reason.",
        },
      ],
    },
  ],
};
