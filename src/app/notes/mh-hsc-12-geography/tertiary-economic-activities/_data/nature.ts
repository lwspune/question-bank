import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_TE_NATURE_NOTE: SubtopicNote = {
  subtopicName: "Nature of Tertiary Economic Activities",
  title: "What Tertiary Activities Are",
  oneLineDefinition:
    "Services and exchange that link primary and secondary activities, how the tertiary sector is classified, why geography still shapes it, and why it keeps growing.",
  whyItMatters:
    "Nineteen questions, nine from board papers: every year asks which activity is tertiary, as a choice, a true or false, a chain or an assertion on transport and on taking nothing from nature.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgte-tertiary-meaning",
      name: "Services and exchange",
      intuition:
        "A truck driver, a shopkeeper and a banker grow nothing and make nothing, yet without them neither the farm nor the factory could sell a thing.",
      definition:
        "**Tertiary activities** link primary and secondary activities and are **complementary to both**. They are mostly **services**, which have to be paid for: buying and selling of goods, **transport and communication**, loading and unloading, credit, marketing, **import and export**, public services, and people like knife grinders, vegetable sellers, shopkeepers and postal workers.\n\n" +
        "- There is **no derivation from nature**, as in primary activities.\n" +
        "- Some products may be made, but they are offered as **services**. Being mainly services, the sector is called the **service sector**.\n" +
        "- They include **exchange** (trade and commerce) as well as services, so they are **not only services**.\n" +
        "- They produce no goods but are **productive**: without them goods cannot reach buyers.\n\n" +
        "**Classification** (Fig. 6.1): **trade and commerce**, **transportation**, **communication** and **other services** (tourism, insurance, banking, real estate, personal and professional services).",
      table: {
        columns: ["Basis", "Secondary activities", "Tertiary activities"],
        rows: [
          { cells: ["What they do", "Process raw materials into goods", "Provide services and exchange"], pyqExampleId: "ba5aa208-4216-4e5c-994d-c21222011636" },
          { cells: ["Product", "Finished goods", "Mostly services"] },
          { cells: ["Examples", "Sugar mill, textile mill", "Transport, trade, banking"], pyqExampleId: "9ab1caac-b214-4093-b678-129c26072281" },
        ],
      },
      pyqExampleId: "4588b7dd-efea-4641-b7e3-040e4f14e416",
      selfCheckExample: {
        prompt: "Is a vegetable seller engaged in a primary, secondary or tertiary activity?",
        steps: ["She neither grows the vegetables nor processes them."],
        answer: "Tertiary: she provides the service of selling.",
      },
      practiceSet: [
        { prompt: "Why are tertiary activities called the service sector?", answer: "They are mainly in the form of services" },
        { prompt: "Name the four main classes of tertiary activity.", answer: "Trade and commerce, transportation, communication and other services" },
        { prompt: "Is transportation a secondary or a tertiary activity?", answer: "Tertiary" },
      ],
      traps: [
        {
          title: "Not only services",
          body: "Tertiary activities include **exchange** (trade) as well as services. A statement that they include **only** services is **false**.",
        },
        {
          title: "No goods does not mean unproductive",
          body: "Tertiary occupations make no goods, but calling them **non-productive** is **false**: transport and trade create value by getting goods to buyers.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgte-tertiary-geography",
      name: "Geography and growth of the tertiary sector",
      intuition:
        "Even a service has to happen somewhere: markets stay close to people, ports need a coast, and airports need flat land and clear skies.",
      definition:
        "Very few tertiary services are free of natural factors. **Climate, topography, nearness to the sea** and **continental location** affect them.\n\n" +
        "- The mode of transport depends on the product: **grapes** for export go by **air**, **cotton** by **water**.\n" +
        "- A factory can be far from settlements, but **markets are always near settlements**.\n" +
        "- **Loading and unloading** happen at ports and dockyards, near water transport or airways.\n\n" +
        "The tertiary sector is the **largest share of national income** in every country of the book's table (2018), from about 38 per cent in Tanzania to over 77 per cent in the U.S.A. Developed countries have the largest tertiary shares, so the sector is **expanding day by day**.",
      table: {
        columns: ["Country", "Primary (%)", "Secondary (%)", "Tertiary (%)"],
        rows: [
          { cells: ["U.S.A.", "1.0", "21.6", "77.4"] },
          { cells: ["United Kingdom", "1.0", "28.5", "70.5"] },
          { cells: ["India", "14.0", "30.0", "56.0"], pyqExampleId: "90d399f4-c580-44cf-b7f7-647be247dfad" },
          { cells: ["Kenya", "34.0", "23.3", "42.7"] },
        ],
      },
      pyqExampleId: "84131571-cc9d-4ad4-94ba-4ce2ab795007",
      selfCheckExample: {
        prompt: "Why should grapes for export be sent by air but cotton by water?",
        steps: ["One is perishable; the other is bulky and keeps."],
        answer: "Grapes are perishable and need speed; cotton is bulky but non-perishable, so cheap water transport pays.",
      },
      practiceSet: [
        { prompt: "Name two geographical factors that affect tertiary activities.", answer: "Any two of climate, topography, nearness to the sea and continental location" },
        { prompt: "Where are markets always found?", answer: "Near settlements" },
        { prompt: "Which sector is largest in the national income of developed countries?", answer: "The tertiary sector" },
      ],
      traps: [
        {
          title: "Markets follow people",
          body: "A secondary activity can be away from settlements, but a **market cannot**. Retail and wholesale markets always grow near settlements.",
        },
      ],
    },
  ],
};
