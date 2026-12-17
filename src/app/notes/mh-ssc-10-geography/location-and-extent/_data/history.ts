import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_LE_HISTORY_NOTE: SubtopicNote = {
  subtopicName: "Historical Background",
  title: "Historical Background: Colonial Rule, Independence and After",
  oneLineDefinition:
    "India was under British rule for almost one and a half centuries and became independent in 1947; Brazil was under Portuguese rule for more than three centuries and became independent in 1822.",
  whyItMatters:
    "Four questions, two of them from board papers: India's historical background in detail (2020) and the problems Brazil and India faced after independence (2025). The book gives only a few lines on each country, so learn every one of them and set them side by side.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssyle-after-independence",
      name: "Independence and the problems after it",
      intuition:
        "Both countries were colonies that won freedom and then had to stand on their own feet. Their troubles were different, but both came through to become important economies.",
      definition:
        "**India:**\n" +
        "- India was under the **British rule for almost one-and-a-half century**.\n" +
        "- It got its **independence in 1947**.\n" +
        "- After independence it faced **three wars, famine situations in various parts and similar issues**.\n" +
        "- Despite these, India is a **major developing country** of the world and is considered a **global market**. Because of **economic reforms** from time to time, its economic development has paced up.\n" +
        "- The proportion of **youth** in its population is high. As they form a major part of the working population, India is looked upon as a **young country**.\n\n" +
        "**Brazil:**\n" +
        "- For **more than three centuries**, Brazil was under **Portuguese rule**.\n" +
        "- It gained its **independence in 1822**.\n" +
        "- From **1930 to 1985**, for more than half a century, it was under a **populist military government**.\n" +
        "- It has **overcome global financial difficulties in the late 20th century**.\n" +
        "- Brazil is seen as a **contributor to the economic growth of the world** and an **important market in the future**.",
      table: {
        columns: ["Point", "India", "Brazil"],
        rows: [
          { cells: ["Colonial ruler", "The British", "The Portuguese"], pyqExampleId: "f4c5da4a-e8f8-49db-99cd-ed4ccadd8077", noteAmber: "Board 2020 asked India's historical background in detail." },
          { cells: ["Length of rule", "Almost one and a half centuries", "More than three centuries"] },
          { cells: ["Year of independence", "1947", "1822"] },
          { cells: ["Independence Day", "August 15", "September 7"] },
          { cells: ["Problems after independence", "Three wars, famine situations in various parts and similar issues", "A populist military government from 1930 to 1985; global financial difficulties in the late 20th century"], pyqExampleId: "fec17202-fda4-4510-9546-7ad392e55ea5", noteAmber: "Board 2025 asked this as a detailed answer." },
          { cells: ["Today", "A major developing country and a global market; a young country", "A contributor to world economic growth and an important future market"] },
        ],
      },
      pyqExampleId: "dbc36edf-b096-47c2-b50f-ed9aac10426c",
      selfCheckExample: {
        prompt: "Why is India looked upon as a young country?",
        steps: [
          "The proportion of youth in India's population is high.",
          "The youth form a major part of the working population.",
        ],
        answer: "Because youth form a high proportion of its population and a major part of its working population.",
      },
      practiceSet: [
        { prompt: "For how long was Brazil under a populist military government?", answer: "From 1930 to 1985, more than half a century" },
        { prompt: "Which colonial power ruled Brazil, and for how long?", answer: "The Portuguese, for more than three centuries" },
        { prompt: "Why has India's economic development paced up?", answer: "Because of various economic reforms from time to time" },
      ],
      traps: [
        {
          title: "Problems differ, so name each country's own",
          body: "For India the book names **three wars and famines**. For Brazil it names the **military government (1930 to 1985)** and the **financial difficulties of the late 20th century**. An answer that gives one list for both countries loses marks.",
        },
        {
          title: "1822 and 1947, not the other way round",
          body: "Brazil became independent **earlier**, in **1822**; India in **1947**. The country under colonial rule for longer, Brazil, was also freed first.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssyle-republic",
      name: "Official names and type of government",
      intuition:
        "A republic is a country with no king or queen at its head. Both countries are republics, but they run their governments in different ways.",
      definition:
        "- **Name of the country:** Republic of India. **Capital:** New Delhi.\n" +
        "- **Name of the country:** Federative Republic of Brazil. **Capital:** Brasilia.\n" +
        "- **India** has a **federal parliamentary republic** type of government. **Brazil** has a **federal presidential republic** type of government.\n" +
        "- So the type that is true of **both** is **republic**. Presidential fits Brazil alone; military and communist fit neither today.",
      table: {
        columns: ["Point", "India", "Brazil"],
        rows: [
          { cells: ["Official name", "Republic of India", "Federative Republic of Brazil"] },
          { cells: ["Capital", "New Delhi", "Brasilia"] },
          { cells: ["Type of government", "Federal parliamentary republic", "Federal presidential republic"], pyqExampleId: "9f8d510f-e5bd-4305-8678-216922384d01" },
        ],
      },
      pyqExampleId: "9f8d510f-e5bd-4305-8678-216922384d01",
      selfCheckExample: {
        prompt: "Which word in 'federal presidential republic' does not describe India's government, and why?",
        steps: [
          "India has a federal parliamentary republic type of government.",
          "Brazil's is federal presidential, so 'presidential' fits Brazil only.",
        ],
        answer: "'Presidential': India's government is parliamentary.",
      },
      practiceSet: [
        { prompt: "What is the capital of Brazil?", answer: "Brasilia" },
        { prompt: "What is the official name of Brazil?", answer: "Federative Republic of Brazil" },
      ],
      traps: [
        {
          title: "Presidential is only half right",
          body: "When an option asks what type of government **both** countries have, choose **republic**. Presidential describes Brazil alone; India is parliamentary.",
        },
      ],
    },
  ],
};
