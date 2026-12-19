import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_HS_FRINGE_NOTE: SubtopicNote = {
  subtopicName: "Rural-Urban Fringe and Suburbs",
  title: "Rural-Urban Fringe, Urban Sprawl and Suburbs",
  oneLineDefinition:
    "The transition belt between a city and the countryside, why it shares the features of both, and how suburbs grow around big cities.",
  whyItMatters:
    "Six questions, two from board papers: the reason suburbs are developing fast (2024) and a true or false on the rural-urban fringe (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscghs-fringe-suburbs",
      name: "The fringe and the suburbs",
      intuition:
        "Drive out of a big city and the buildings thin into fields slowly, not at a line. That in-between belt is the fringe; the towns that grew there are suburbs.",
      definition:
        "The area between urban and rural areas is the **rural-urban fringe**. It has the **characteristics of both**; it is not a separate zone but a **transition** that merges into both. People commute daily from it to offices in the central area.\n\n" +
        "As large urban areas develop, their span increases: this is **urban sprawl**.\n\n" +
        "- The fringe has two kinds of administration: **Municipal Councils** and **Gram Panchayats**.\n" +
        "- Small towns **close** to the city lose their identity and become part of the geographical city; towns **farther away** keep their identity but have poorer services.\n" +
        "- In the rural parts, farmland may become residential or industrial, or the only link with the city may be **daily commuters**. Beyond lies the **rural fringe**, of villages partly touched by urbanisation.\n\n" +
        "**Suburbs** are towns that grew as a result of a main city's growth: **Bhandup, Kalyan, Virar** for Mumbai; **Wakad, Hinjawadi** for Pune.\n\n" +
        "Rural and urban settlements are **interrelated**: villages send food, raw materials and workers to towns; towns send goods, services and jobs back.",
      table: {
        columns: ["Feature of the fringe", "Rural side", "Urban side"],
        rows: [
          { cells: ["Land use", "Farmland", "Housing and industry"] },
          { cells: ["Administration", "Gram Panchayats", "Municipal Councils"] },
          { cells: ["People", "Farmers", "Daily commuters to the city"], pyqExampleId: "fba1ab10-81df-4932-b871-5f336df66261" },
        ],
      },
      pyqExampleId: "a77b3742-84c1-49b0-abb9-efde23794248",
      selfCheckExample: {
        prompt: "Name two suburbs of Pune given in the book.",
        steps: ["They grew as Pune expanded."],
        answer: "Wakad and Hinjawadi.",
      },
      practiceSet: [
        { prompt: "What is the area between urban and rural areas called?", answer: "The rural-urban fringe" },
        { prompt: "What is urban sprawl?", answer: "The spreading of an urban area's span as large cities grow" },
        { prompt: "Name two suburbs of Mumbai.", answer: "Any two of Bhandup, Kalyan and Virar" },
      ],
      traps: [
        {
          title: "A transition, not a boundary",
          body: "Write that the fringe **merges into both** city and country. Calling it a separate zone or a fixed line misses the point the book makes.",
        },
      ],
    },
  ],
};
