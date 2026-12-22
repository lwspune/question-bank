import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_XNI_SECTORS_NOTE: SubtopicNote = {
  subtopicName: "Sectors of the Economy",
  title: "Sectors of the Economy",
  oneLineDefinition:
    "The primary, secondary and tertiary sectors, what each one does with resources, and the marks that tell a service apart from a good.",
  whyItMatters:
    "Seven questions in the bank, four from the shifts of May 2026 and three from June, and all seven EASY. Each one names an activity and asks its sector, or names a sector and asks which line does not fit it. Learn the one question that sorts them: does the work take from nature, make a thing, or serve a person?",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rruxnise-three",
      name: "The three sectors",
      intuition:
        "Follow a cotton shirt. Growing the cotton is primary work, spinning and stitching it is secondary work, and the shop and the truck that bring it to you are tertiary work. Every activity sits at one of these three steps.",
      definition:
        "The three sectors:\n" +
        "- **Primary**: takes things straight from nature. Farming, fishing, forestry and **mining**.\n" +
        "- **Secondary**: turns raw materials into goods. **Manufacturing** (cotton textiles, iron and steel, sugar) and construction.\n" +
        "- **Tertiary**: gives **services**, not goods. **Trade, transport, communication**, banking, insurance, **teaching** and tourism.\n\n" +
        "Two more names sometimes appear as decoys:\n" +
        "- **Quaternary**: knowledge work such as research and information services.\n" +
        "- **Quinary**: top decision makers in government and business.\n\n" +
        "In India the tertiary sector now produces the largest share of output, but the primary sector still employs the most people.",
      table: {
        columns: ["Sector", "What it does", "Activities asked"],
        rows: [
          { cells: ["Primary", "Takes from nature", "Farming, mining"] },
          { cells: ["Secondary", "Makes goods from raw materials", "Cotton textiles, iron and steel"], pyqExampleId: "3c31b80a-0bbd-422b-a377-ad0217519721" },
          { cells: ["Tertiary", "Gives services", "Trade, transport, communication"], pyqExampleId: "2ce88a46-af59-40f2-8ae7-c04d82c53d90" },
          { cells: ["Tertiary", "Gives services", "Teaching"], pyqExampleId: "6c43d153-a361-4f8a-ac0f-b8bf216e67ce" },
        ],
      },
      pyqExampleId: "3c31b80a-0bbd-422b-a377-ad0217519721",
      selfCheckExample: {
        prompt: "A village has a sugarcane field, a sugar mill and a bus service to the town. Which sector does each belong to?",
        steps: [
          "Growing sugarcane takes from nature, so it is primary.",
          "The mill turns cane into sugar, a good, so it is secondary.",
          "The bus carries people, a service, so it is tertiary.",
        ],
        answer: "Field: primary. Mill: secondary. Bus service: tertiary.",
      },
      practiceSet: [
        { prompt: "To which sector does fishing belong?", answer: "The primary sector" },
        { prompt: "To which sector does a cement factory belong?", answer: "The secondary sector" },
        { prompt: "To which sector does a courier company belong?", answer: "The tertiary sector" },
        { prompt: "Which sector employs the most people in India?", answer: "The primary sector" },
      ],
      traps: [
        {
          title: "Mining is not industry here",
          body: "Mining sounds industrial, but it takes minerals straight from the earth, so it is **primary**. Turning the ore into steel is the **secondary** step.",
        },
        {
          title: "Largest output is not largest employer",
          body: "Services give India the **largest share of output**, while farming and the rest of the primary sector still give the **most jobs**. A statement that swaps the two is false.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruxnise-services",
      name: "What marks a service",
      intuition:
        "You can hold a bag of rice, but you cannot hold a lesson or a hotel stay. A service is used up as it is given, and that is what the tertiary sector sells.",
      definition:
        "Marks of a tertiary activity:\n" +
        "- Its output is **intangible**: nothing you can store or carry away.\n" +
        "- It is mostly found in **towns and cities**.\n" +
        "- It is given **face to face or from a distance** (a doctor in the clinic, a bank on the phone).\n" +
        "- It does **not** work directly on natural resources. That is the primary sector.\n\n" +
        "Tourism is a service industry whose core is **hospitality**: rooms, food and the care of guests. Banking, insurance and teaching are separate service industries.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Main output of tertiary activity", "Intangible services"], pyqExampleId: "d49f55e3-4a83-43c3-87fe-a3ed403fcdfe" },
          { cells: ["Not a mark of tertiary work", "Directly processing natural resources"], pyqExampleId: "61b6a250-dee7-4d6b-94e1-0e6830a6f345" },
          { cells: ["Core of the tourism industry", "Hospitality"], pyqExampleId: "2ffcbddb-b081-4f73-8550-72f007ba99f0" },
          { cells: ["Service and trade", "Tertiary activities"], pyqExampleId: "eaddf0d9-ade7-4a65-a2f0-e7e0783f7457" },
        ],
      },
      pyqExampleId: "d49f55e3-4a83-43c3-87fe-a3ed403fcdfe",
      selfCheckExample: {
        prompt: "Which one is not a feature of the service sector: it is mostly urban, its output cannot be stored, or it digs coal from the ground?",
        steps: [
          "Services are mostly urban, and a service cannot be stored, so both fit.",
          "Digging coal works directly on a natural resource, which is primary work.",
        ],
        answer: "Digging coal from the ground.",
      },
      practiceSet: [
        { prompt: "Are tertiary activities found mostly in towns or in villages?", answer: "In towns and cities" },
        { prompt: "Which service is the core of the tourism industry?", answer: "Hospitality" },
        { prompt: "Name the sector of knowledge work such as research.", answer: "The quaternary sector" },
      ],
      traps: [
        {
          title: "Tourism rests on hospitality, not banking",
          body: "Banks and insurers serve tourists too, but the **core** of tourism is **hospitality**: stay, food and care. The other services are separate industries.",
        },
      ],
    },
  ],
};
