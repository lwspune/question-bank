import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_PS_CD_COMMUNALISM_NOTE: SubtopicNote = {
  subtopicName: "Casteism, Communalism and Regionalism",
  title: "Casteism, Communalism and Regionalism: The Challenges before Indian Democracy",
  oneLineDefinition:
    "The book names the challenges before Indian democracy as communalism and terrorism, left extremism (Naxalism), corruption, criminalisation of politics and social challenges, with caste based issues among the social challenges.",
  whyItMatters:
    "Three questions, all from board papers, all concept maps: the challenges before Indian democracy (both 2024 papers, one with \"Left extremists-Naxalism\" already filled in) and four social challenges faced by Indian democracy (2025). Fill the boxes with the book's own headings.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sspcd-challenges-map",
      name: "The challenges before Indian democracy",
      intuition:
        "Think of democracy as a house. Religious hatred, violence, bribery, criminals in politics and poverty are cracks in different walls. The book names each crack under its own heading, and the concept map asks for those headings.",
      definition:
        "**The challenges before Indian democracy, as the book names them:**\n" +
        "- **Communalism and terrorism:** religious conflict and the resulting terrorism. Increasing religious hostility hampers **social stability**, and terrorism greatly reduces **people's participation** in the democratic process.\n" +
        "- **Left extremists, Naxalism:** began as a movement against injustice to landless farmers and tribal people; today a **violent struggle**.\n" +
        "- **Corruption:** very high in the **public sector**; reduces the government's working capacity and people's confidence.\n" +
        "- **Criminalisation of politics:** increased participation of criminals in the political process; raises the role of **money and muscle power**.\n" +
        "- **Social challenges:** **unemployment**, **unequal distribution of resources**, the **increasing gap between rich and poor**, and **caste based issues**.\n\n" +
        "The book also asks students to think about **family monopoly in politics**: the monopoly of one family reduces **democratic space**, and common people cannot participate in the public sector.",
      table: {
        columns: ["Challenge (book heading)", "In one line"],
        rows: [
          { cells: ["Communalism and terrorism", "Religious hostility hampers social stability; terrorism reduces people's participation"] },
          { cells: ["Left extremists, Naxalism", "Began against injustice to landless farmers and tribals; now a violent struggle"], pyqExampleId: "e71646a1-f756-43b7-80fc-f384d75c16d2", noteAmber: "Board 2024 gave this box filled in and asked for the other four." },
          { cells: ["Corruption", "High in the public sector; reduces working capacity and people's confidence"], pyqExampleId: "9b6b57a2-3861-4e28-929f-69cc95fc672d", noteAmber: "Board 2024 asked for any four challenges in a concept map." },
          { cells: ["Criminalisation of politics", "Criminals in politics; more money and muscle power; violence in elections"] },
          { cells: ["Social challenges", "Unemployment, unequal distribution of resources, gap between rich and poor, caste based issues"], pyqExampleId: "79eb6ab3-1379-476d-842f-d5c99af03e19", noteAmber: "Board 2025 asked for four social challenges in a concept map." },
          { cells: ["Family monopoly in politics", "Reduces democratic space; common people cannot participate"] },
        ],
      },
      pyqExampleId: "e71646a1-f756-43b7-80fc-f384d75c16d2",
      selfCheckExample: {
        prompt: "Which challenge before Indian democracy does the book link with religious hostility, and which two harms does it name?",
        steps: [
          "Religious conflict and the resulting terrorism are named together as communalism and terrorism.",
          "Increasing religious hostility hampers social stability, and terrorism reduces people's participation in the democratic process.",
        ],
        answer: "Communalism and terrorism; it hampers social stability and reduces people's participation in the democratic process.",
      },
      practiceSet: [
        { prompt: "What does family monopoly in politics reduce?", answer: "Democratic space" },
        { prompt: "Which challenge increases the role of money and muscle power in politics?", answer: "Criminalisation of politics" },
        { prompt: "Which challenge began as a movement against injustice to landless farmers and tribal people?", answer: "Left extremism (Naxalism)" },
      ],
      traps: [
        {
          title: "Use the book's headings in the boxes",
          body: "Fill a challenges concept map with the book's headings: **communalism and terrorism, left extremism (Naxalism), corruption, criminalisation of politics, social challenges**. Casteism and regionalism are not headings in this chapter; caste comes in only as **caste based issues**, one of the social challenges.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "sspcd-social-challenges",
      name: "Social challenges before Indian democracy",
      intuition:
        "A vote means little to a person without work, or to a village left far behind a rich town. These everyday gaps are the social challenges the book says democracy must resolve.",
      definition:
        "Apart from the challenges above, Indian democracy faces other **social challenges**. The book names four problems that **need to be resolved**:\n" +
        "- **Unemployment**\n" +
        "- **Unequal distribution of resources**\n" +
        "- **Increasing gap between rich and poor**\n" +
        "- **Caste based issues**",
      authoredExample: {
        prompt: "Write a short note on the social challenges faced by Indian democracy.",
        steps: [
          "Apart from communalism, terrorism, Naxalism, corruption and criminalisation, Indian democracy faces other social challenges.",
          "The first two are unemployment and the unequal distribution of resources.",
          "The other two are the increasing gap between rich and poor, and caste based issues.",
          "These problems need to be resolved for democracy to succeed.",
        ],
        answer: "Unemployment, unequal distribution of resources, the increasing gap between rich and poor, and caste based issues; all need to be resolved.",
      },
      practiceSet: [
        { prompt: "Name the four social challenges before Indian democracy.", answer: "Unemployment, unequal distribution of resources, increasing gap between rich and poor, caste based issues" },
        { prompt: "Is terrorism one of the four social challenges in the book?", answer: "No; it is a separate challenge, named with communalism" },
      ],
      traps: [
        {
          title: "Social challenges are a list of four",
          body: "When the centre of a concept map reads \"social challenges\", write **unemployment, unequal distribution of resources, gap between rich and poor, caste based issues**. Communalism, terrorism and corruption belong to the main challenges map, not this one.",
        },
      ],
    },
  ],
};
