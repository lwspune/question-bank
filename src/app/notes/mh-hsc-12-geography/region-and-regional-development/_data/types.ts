import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_RR_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Types of Regions",
  title: "Physical, Political, Formal and Functional Regions",
  oneLineDefinition:
    "Physical and political regions, why both are formal regions, and how a functional region is bound together by a focal point and its reach.",
  whyItMatters:
    "Eighteen questions, nine from board papers: physical against political region three times (2024, 2025), formal against functional (2026), choosing a functional region (2024, 2026), a chain and an assertion on formal regions, and a sub-region of the northern plain.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgrr-physical-political",
      name: "Physical and political regions",
      intuition:
        "Nature draws some regions (a river basin, a mountain range); people draw others (a state, a district).",
      definition:
        "On the basis of characteristics, regions are **physical** or **political**.\n\n" +
        "- **Physical regions** are based on natural features: river basins (Ganga, Amazon, Mississippi, Nile), mountains (Himalaya, Alps, Western Ghats, Rockies, Caucasus), deserts (Thar, Arabian, Gobi, Sahara), lakes such as the **Dal Lake**.\n" +
        "- **Political regions** are based on administrative boundaries: states (Rajasthan, Kerala), districts (Parbhani, Nagpur, Kolhapur), divisions (Marathwada, Vidarbha, Khandesh, Konkan).\n\n" +
        "Both physical and political regions are **formal regions**.",
      table: {
        columns: ["Basis", "Physical region", "Political region"],
        rows: [
          { cells: ["Based on", "Natural features", "Administrative boundaries"], pyqExampleId: "c9516a39-a2a8-498b-87b4-380683f3a7d2" },
          { cells: ["Boundary", "Natural, may be gradual", "Fixed by government"] },
          { cells: ["Examples", "River basins, deserts, mountains", "States, districts, talukas"], pyqExampleId: "6d8826ee-f246-48ab-8836-68c2b07d7d29" },
        ],
      },
      pyqExampleId: "f8807b4f-96e6-447e-8e62-7ed18d1cfa32",
      selfCheckExample: {
        prompt: "Is the Thar desert a physical or a political region?",
        steps: ["Ask whether nature or government drew its boundary."],
        answer: "A physical region.",
      },
      practiceSet: [
        { prompt: "Name a sub-region of India's northern plain.", answer: "Any one of the Indus plains, the Ganga-Yamuna plains and the Brahmaputra-Hooghly plains" },
        { prompt: "Name two mountain regions of the world.", answer: "Any two of the Himalaya, the Alps, the Western Ghats, the Rockies and the Caucasus" },
        { prompt: "Are political regions formal or functional?", answer: "Formal" },
      ],
      traps: [
        {
          title: "Check every member of a group",
          body: "In an identify-the-group item, one member usually breaks the pattern: the **Himalaya** among deserts, the **Deccan** plateau among mountain ranges.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgrr-formal-functional",
      name: "Formal and functional regions",
      intuition:
        "A formal region is alike all over; a functional region is held together by something at its centre, like the reach of a TV tower or a pizza outlet.",
      definition:
        "- A **formal region** is an area whose people share one or more characteristics: a language, an economic activity such as one crop, or a physical feature such as climate. Some have **distinct boundaries** that make them easy to identify, such as countries and states: **Europe, Africa, the United States, Canada, Assam, West Bengal**.\n" +
        "- A **functional region** is bound not by a formal characteristic but by a **function**. It is organised to work socially and economically as a **single unit**, centred on a **focal point** linked by transport, communication or economic activity. It may include many physical and political regions.\n\n" +
        "The **Pune Metropolitan Region** is functional: its periphery sends vegetables, flowers and perishables to the core, which pays for them. Other functional regions: **cities**, **TV signal areas**, **Wi-Fi hotspots**, **pizza delivery areas**, areas served by a **milk centre**, a transport service or a health centre.",
      table: {
        columns: ["Basis", "Formal region", "Functional region"],
        rows: [
          { cells: ["Bound by", "Common characteristics", "A function around a focal point"], pyqExampleId: "6342f557-3e9e-4e35-ba51-3f6e1af352fe" },
          { cells: ["Boundary", "Often distinct", "The reach of the function"] },
          { cells: ["Examples", "State, river basin, rice region", "Pune Metropolitan Region, TV signal area"], pyqExampleId: "bc55d131-6788-44a5-9881-b3ce59eba2b6" },
        ],
      },
      pyqExampleId: "636a9198-af41-418c-bc94-df482b45737a",
      selfCheckExample: {
        prompt: "Is the area served by a Primary Health Centre a formal or a functional region?",
        steps: ["It is defined by the reach of one centre."],
        answer: "A functional region.",
      },
      practiceSet: [
        { prompt: "What binds a functional region together?", answer: "A function centred on a focal point" },
        { prompt: "Name two functional regions given in the book.", answer: "Any two of the Pune Metropolitan Region, a TV signal area, a Wi-Fi hotspot, a pizza delivery area and a milk centre area" },
        { prompt: "Is Uttar Pradesh a formal or a functional region?", answer: "Formal" },
      ],
      traps: [
        {
          title: "Distinct boundaries belong to formal regions",
          body: "Formal regions such as states have **distinct boundaries**. A reason saying regions are bounded by **economic activity** describes functional regions, so it does not explain the formal one.",
        },
      ],
    },
  ],
};
