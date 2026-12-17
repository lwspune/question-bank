import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_PS_SM_FARMERS_NOTE: SubtopicNote = {
  subtopicName: "Farmers' Movement and the Green Revolution",
  title: "Farmers' Movement and the Green Revolution: From Bardoli to Fair Prices",
  oneLineDefinition:
    "Farmers organised against British anti-agriculture policies, slowed down after land reforms, and became active again when the Green Revolution left poor farmers behind; their main demand is an appropriate price for agricultural products.",
  whyItMatters:
    "Five questions, two of them from board papers, both the fill in the blank on why the Green Revolution was initiated (2025 and 2026; also 2024 on the Types of Movements page). The textbook adds the main demand of the farmers' movement and \"explain the nature of the farmers' movement in India\".",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sspsm-farmers-story",
      name: "The farmers' movement, from British rule to the Green Revolution",
      intuition:
        "The movement rises and falls with how farmers are treated. British policies woke it up, land reforms calmed it, and the Green Revolution, which helped rich farmers more than poor ones, woke it up again.",
      definition:
        "**During the British period:** farmers started getting organised because of the **anti-agriculture policies** of the British colonial government. Examples are the movements in **Bardoli** and **Champaranya** and the **movements against revenue collection**. They were inspired by the thoughts of **Mahatma Phule, Justice Ranade and Mahatma Gandhi**.\n\n" +
        "**After independence:** some **reforms in agriculture** (**tenancy laws**, laws relating to the tilling of the land) made the farmers' movement **slow down**.\n\n" +
        "**The Green Revolution:**\n" +
        "- It was initiated to **increase agricultural production** and make India **self-sufficient in food grains**.\n" +
        "- It **did not benefit the poor farmers**. Farmers were now divided into **rich farmers and poor farmers**.\n" +
        "- **Dissatisfaction among the poor farmers** led to the farmers' movement, which became **more active and effective** after the Green Revolution.",
      table: {
        columns: ["Period", "What happened"],
        rows: [
          { cells: ["British period", "Farmers organised against anti-agriculture policies: Bardoli, Champaranya, movements against revenue collection"] },
          { cells: ["Inspiration", "The thoughts of Mahatma Phule, Justice Ranade and Mahatma Gandhi"] },
          { cells: ["After independence", "Tenancy laws and laws on tilling of land slowed the movement down"] },
          { cells: ["Green Revolution: aim", "Increase agricultural production and become self-sufficient in food grains"], pyqExampleId: "1293524f-1bbc-4738-abea-243881d92b98", noteAmber: "Board 2025 and 2026 asked this as a fill in the blank." },
          { cells: ["Green Revolution: result", "Did not benefit poor farmers; farmers split into rich and poor"] },
          { cells: ["After the Green Revolution", "Poor farmers' dissatisfaction made the movement more active and effective"], pyqExampleId: "6b13eaa6-6dcf-47f8-a5d6-86c30c8c988f" },
        ],
      },
      pyqExampleId: "6b13eaa6-6dcf-47f8-a5d6-86c30c8c988f",
      selfCheckExample: {
        prompt: "Why did the farmers' movement slow down soon after independence?",
        steps: [
          "After independence some reforms in agriculture were made.",
          "These were tenancy laws and laws relating to the tilling of the land.",
        ],
        answer: "Because reforms in agriculture, such as tenancy laws and laws relating to the tilling of the land, were made.",
      },
      practiceSet: [
        { prompt: "Name two farmers' movements of the British period.", answer: "The movements in Bardoli and Champaranya (also the movements against revenue collection)" },
        { prompt: "Whose thoughts inspired the farmers' movements?", answer: "Mahatma Phule, Justice Ranade and Mahatma Gandhi" },
        { prompt: "Why did the Green Revolution divide farmers into rich and poor?", answer: "It did not benefit the poor farmers" },
      ],
      traps: [
        {
          title: "Green revolution, not water revolution",
          body: "The revolution for **food grains** is the **Green Revolution**. The water revolution in the book is Dr Rajendra Singh's work on water in Rajasthan, which is a different thing.",
        },
        {
          title: "Slowed, then grew",
          body: "The movement **slowed down** after the agricultural reforms and became **more active** after the Green Revolution. Writing that the Green Revolution ended the farmers' movement reverses the book.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sspsm-farmers-demands",
      name: "Demands and organisations of the farmers' movement",
      intuition:
        "A farmer works all season for one harvest. If that harvest does not fetch a fair price, every other problem, from debt to poverty, follows. That is why price comes first in the list of demands.",
      definition:
        "**Demands of the farmers' movement:**\n" +
        "- **Appropriate price for agricultural products** (the main demand)\n" +
        "- Agriculture to be **treated as an industry**\n" +
        "- Implementation of the recommendations of the **Swaminathan Commission**\n" +
        "- **Debt relief** and **debt cancellation**\n" +
        "- A **national policy for agriculture**\n\n" +
        "**Important farmers' organisations in India:** **Shetkari Sanghatana**, **Bharatiya Kisan Union** and **All India Kisan Sabha**.",
      table: {
        columns: ["Item", "From the book"],
        rows: [
          { cells: ["Main demand", "Appropriate (right) price for agricultural products"], pyqExampleId: "bd5d1b2e-b818-4e12-a109-9f548a32d660", noteAmber: "Board 2020 asked this as an MCQ (on the Types of Movements page)." },
          { cells: ["Other demands", "Agriculture as an industry, Swaminathan Commission recommendations, debt relief, debt cancellation, a national policy for agriculture"] },
          { cells: ["Organisations", "Shetkari Sanghatana, Bharatiya Kisan Union, All India Kisan Sabha"] },
        ],
      },
      pyqExampleId: "bd5d1b2e-b818-4e12-a109-9f548a32d660",
      selfCheckExample: {
        prompt: "A farmer says his loans should be written off. Which demands of the farmers' movement match this?",
        steps: [
          "The farmers' movement demands debt relief and debt cancellation.",
          "Writing off a loan is debt cancellation.",
        ],
        answer: "Debt relief and debt cancellation.",
      },
      practiceSet: [
        { prompt: "Name three important farmers' organisations in India.", answer: "Shetkari Sanghatana, Bharatiya Kisan Union and All India Kisan Sabha" },
        { prompt: "Whose recommendations does the farmers' movement want implemented?", answer: "The Swaminathan Commission's" },
        { prompt: "How does the farmers' movement want agriculture to be treated?", answer: "As an industry" },
      ],
      traps: [
        {
          title: "Eliminate by movement",
          body: "In the main-demand MCQ, each wrong option belongs to another movement: forest land to the **tribal** movement, protection of consumers to the **consumer** movement. The farmers' demand is the **right price for agricultural products**.",
        },
      ],
    },
  ],
};
