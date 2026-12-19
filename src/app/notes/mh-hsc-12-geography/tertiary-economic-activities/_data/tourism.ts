import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_TE_TOURISM_NOTE: SubtopicNote = {
  subtopicName: "Tourism",
  title: "Tourism: Factors, GDP and Planning",
  oneLineDefinition:
    "Why tourism dominates the economy of small island countries, the physical and human factors behind it, and why tourism needs careful long-term planning.",
  whyItMatters:
    "Ten questions, all from the textbook: its tables on tourism's share in GDP and jobs, a note on tourism and GDP, and a passage on tourism planning.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgte-tourism-factors",
      name: "Tourism and its factors",
      intuition:
        "Small sunny islands with beaches and little else to sell earn most of their living from visitors.",
      definition:
        "**Tourism** has grown tremendously because of advanced **transport** and basic **infrastructure**. In island countries such as the **Maldives**, tourism gives the largest share of **GDP** and **employment**, because of their climate, natural beauty and land and sea adventure sports.\n\n" +
        "- **Physical factors**: site and situation, **climate**, **relief**, altitude, **biodiversity**, **accessibility**, availability of water.\n" +
        "- **Human factors**: **transport**, **lodging and boarding**, **cultural diversity**, **government policies** and political conditions.\n\n" +
        "Countries least dependent on tourism include the Democratic Republic of Congo, Papua New Guinea, Uzbekistan, Moldova and Gabon.",
      table: {
        columns: ["Region", "Tourism share of GDP, 2018 (%)"],
        rows: [
          { cells: ["Maldives", "38.92"] },
          { cells: ["British Virgin Islands", "32.96"] },
          { cells: ["Macao", "28.01"], pyqExampleId: "5c24f28e-7d9b-4e04-b494-e5d3c1265d53" },
          { cells: ["Aruba", "27.64"] },
          { cells: ["Seychelles", "25.73"], pyqExampleId: "94b0a5f2-2dad-494f-b467-7dc2cf6be2ca" },
        ],
      },
      pyqExampleId: "6d9aa017-b67c-4b7e-a374-db7e3c92743d",
      selfCheckExample: {
        prompt: "Why do most of the regions with a high tourism share in GDP turn out to be islands?",
        steps: ["Think of their climate, beauty and other sources of income."],
        answer: "Their climate, natural beauty and sea sports draw tourists, and they have few other activities.",
      },
      practiceSet: [
        { prompt: "Name two physical factors affecting tourism.", answer: "Any two of site and situation, climate, relief, altitude, biodiversity, accessibility and water" },
        { prompt: "Name two human factors affecting tourism.", answer: "Any two of transport, lodging and boarding, cultural diversity, government policies and political conditions" },
        { prompt: "Which region had the highest tourism share of GDP in the book's table?", answer: "The Maldives" },
      ],
      traps: [
        {
          title: "Accessibility is physical, transport is human",
          body: "The book lists **accessibility** among physical factors and **transportation facilities** among human ones. Keep them in those lists.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgte-tourism-planning",
      name: "Planning for tourism",
      intuition:
        "Tourism brings money and damage together. Planning keeps the money and limits the damage, and it never stops.",
      definition:
        "Tourism involves **many industries** working together, so it needs **planned development**.\n\n" +
        "- Planning allots **limited resources** among competitors to maximise **output, income and employment**, with fair growth for all sectors.\n" +
        "- Tourism planning is a **long-term and constant** process of preparing, upgrading and improving a destination.\n" +
        "- **Communities** are the basic elements of tourism; it depends on their acceptance, so their involvement is essential.\n" +
        "- Tourism affects the **environment, socio-culture and economy** of the host community, both negatively and positively.\n" +
        "- Planning **reduces the negative** and **boosts the positive** impacts, for **sustainable development**.",
      table: {
        columns: ["Point", "What the passage says"],
        rows: [
          { cells: ["Why plan", "Many industries are involved and impacts can be negative"] },
          { cells: ["Role of communities", "Basic elements; their acceptance is essential"], pyqExampleId: "85995f85-6977-47f9-9992-930b20113911" },
          { cells: ["Why long-term", "A destination is constantly upgraded and improved"], pyqExampleId: "347958f1-9e38-423b-970e-57b82822a2fd" },
        ],
      },
      pyqExampleId: "89d058e7-50e5-4a8e-886b-14fb5d441832",
      selfCheckExample: {
        prompt: "Which three areas of a host community does tourism affect?",
        steps: ["The passage names them together."],
        answer: "Its environment, socio-culture and economy.",
      },
      practiceSet: [
        { prompt: "What does planning try to maximise?", answer: "Output, income and employment" },
        { prompt: "What is the aim of planning tourism impacts?", answer: "To reduce negative impacts and boost positive ones for sustainable development" },
        { prompt: "Who are the basic elements of tourism?", answer: "Communities" },
      ],
      traps: [
        {
          title: "Impacts run both ways",
          body: "Write that tourism has **both** negative and positive impacts. Planning does not remove tourism's effects; it **reduces the negative** ones.",
        },
      ],
    },
  ],
};
