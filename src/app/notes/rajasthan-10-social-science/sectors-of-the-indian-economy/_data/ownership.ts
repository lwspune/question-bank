import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_SI_OWNERSHIP_NOTE: SubtopicNote = {
  subtopicName: "Sectors in Terms of Ownership",
  title: "Public and Private Sectors",
  oneLineDefinition:
    "By ownership, an activity is in the public sector when the government owns the assets and gives the services, and in the private sector when individuals or companies do.",
  whyItMatters:
    "2 questions: 2023 asked a written answer differentiating the public and private sectors, and 2026 a fill in the blank on Railways or the Post Office as an example of the public sector.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxsi-public-private",
      name: "Public sector and private sector compared",
      intuition:
        "Ask one question: who owns it and runs it? A train of Indian Railways belongs to the government; a steel plant of a company belongs to its owners. The answer decides the sector.",
      definition:
        "- This grouping is based on **who owns the assets** and is responsible for giving the services.\n" +
        "- **Public sector:** the **government owns most of the assets** and provides all the services. Examples: the **Railways** and the **Post Office**.\n" +
        "- **Private sector:** the assets are owned and the services delivered by **private individuals or companies**. Examples: **Tata Iron and Steel Company Limited (TISCO)** and **Reliance Industries Limited (RIL)**.\n" +
        "- The private sector is guided by the **motive to earn profits**, and we pay these individuals and companies for their services.\n" +
        "- The public sector's purpose is **not just to earn profits**. The government raises money through **taxes** and other ways to pay for the services it gives.",
      table: {
        columns: ["Point", "Public sector", "Private sector"],
        rows: [
          { cells: ["Who owns the assets", "The government", "Private individuals or companies"] },
          {
            cells: ["Main aim", "Public welfare, not just profit", "Earning profit"],
            noteAmber: "Board 2023 asked for the differences between the two sectors. Give each point for both sides.",
            pyqExampleId: "0a2a8c0f-7793-405a-a111-030c58718663",
          },
          { cells: ["How it meets its costs", "Taxes and other ways the government raises money", "Charges paid by those who use its goods and services"] },
          {
            cells: ["Book examples", "Railways, Post Office", "TISCO, Reliance Industries"],
            noteAmber: "Board 2026 asked the blank: Railways or Post Office is an example of the public sector.",
            pyqExampleId: "9904b476-16cd-4964-a882-e48424b1a1ba",
          },
        ],
      },
      practiceSet: [
        { prompt: "On what basis are activities divided into public and private sectors?", answer: "On who owns the assets and is responsible for delivering the services" },
        { prompt: "What motive guides activities in the private sector?", answer: "The motive to earn profits" },
        { prompt: "How does the government meet the cost of the services it gives?", answer: "By raising money through taxes and other ways" },
      ],
      selfCheckExample: {
        prompt: "A state government runs a bus service, and a company runs a chain of private hospitals. Place each in its sector and give the reason.",
        steps: [
          "The bus service is owned and run by the government: public sector.",
          "The hospitals are owned and run by a company that charges for its services to earn a profit: private sector.",
        ],
        answer: "Government bus service: public sector. Company hospitals: private sector",
      },
      pyqExampleId: "9904b476-16cd-4964-a882-e48424b1a1ba",
      traps: [
        {
          title: "Public means used by the public",
          body: "A private cinema or a private bus is used by the public, but it is in the private sector. The test is who owns it, not who uses it.",
        },
        {
          title: "Saying the public sector earns nothing",
          body: "The public sector may earn, but its purpose is not just profit. Write \"not only profit\" or \"public welfare\".",
        },
        {
          title: "A one-sided differentiate answer",
          body: "Each point must give the public side AND the private side. Two separate paragraphs with no match lose marks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxsi-why-govt-spends",
      name: "Why the government takes up some activities",
      intuition:
        "Some things the whole society needs cost too much, or earn too little, for a private company. The government steps in so that everyone gets them.",
      definition:
        "The book gives these reasons:\n" +
        "- **Too costly for private firms:** roads, bridges, railways, harbours, electricity and irrigation through dams need huge sums, and collecting money from thousands of users is hard. A private firm would also charge a high rate.\n" +
        "- **Support for producers:** the government supplies electricity at rates small industries can afford, bearing part of the cost, so that units do not shut down.\n" +
        "- **Support for farmers and consumers:** it buys wheat and rice from farmers at a **fair price**, stores them in godowns and sells them cheaper through **ration shops**.\n" +
        "- **Its own duty:** health and education for all, safe drinking water, housing for the poor, food and nutrition, and extra spending in the poorest regions.",
      formula: {
        label: "Four reasons",
        latex: "\\text{too costly} + \\text{support producers} + \\text{support farmers and consumers} + \\text{basic duties}",
      },
      authoredExample: {
        prompt: "Why must the government provide some facilities instead of leaving them to private companies? Give two reasons with examples.",
        steps: [
          "Some facilities need very large spending that private companies cannot afford, and it is hard to collect money from every user. Example: building roads, bridges and dams.",
          "Some services are the government's duty for everyone, whether or not they earn a profit. Example: running schools and giving elementary education.",
        ],
        answer: "Because some facilities are too costly for private firms (roads, dams), and some are the government's duty to all (education, health)",
      },
      selfCheckExample: {
        prompt: "How does the government help both farmers and consumers through food grains?",
        steps: [
          "It buys wheat and rice from farmers at a fair price.",
          "It stores them in godowns and sells them at a lower price through ration shops.",
        ],
        answer: "Farmers get a fair price, and consumers buy grain cheaply at ration shops; the government bears part of the cost",
      },
      practiceSet: [
        { prompt: "Why does the government sell electricity to small industries at low rates?", answer: "So that their production costs stay low and they do not have to shut down" },
        { prompt: "Name two facilities that need such heavy spending that the government provides them.", answer: "Any two: roads, bridges, railways, harbours, electricity, irrigation through dams" },
      ],
      traps: [
        {
          title: "Saying the government spends only to earn",
          body: "Much government spending, such as on ration shops and cheap electricity, means the government bears part of the cost on purpose.",
        },
        {
          title: "Leaving out the example",
          body: "A reason without an example is half an answer. Pair each reason with one book example.",
        },
      ],
    },
  ],
};
