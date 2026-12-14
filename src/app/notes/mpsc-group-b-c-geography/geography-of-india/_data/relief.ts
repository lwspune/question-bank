import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_GI_RELIEF_NOTE: SubtopicNote = {
  subtopicName: "Himalayas, Plateaus and Islands",
  title: "Himalayas, Plateaus and Islands",
  oneLineDefinition:
    "The Himalayan peaks and passes in order, the parts of the peninsula, the Sundarban delta, India's live volcano and its earthquake belt.",
  whyItMatters:
    "Twelve questions in the bank, five of them on the Himalaya. Two of those ask for an order, of peaks by height or passes from west to east.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscggire-himalaya",
      name: "Himalayan peaks, passes and glaciers",
      intuition:
        "Order questions are the hard ones: learn the peaks by height and the passes by longitude, west to east.",
      definition:
        "- Peaks by height: **Makalu** (8,485 m), **Annapurna** (8,091 m), **Nanda Devi** (7,817 m), **Badrinath** (7,138 m). Badrinath is higher than Gangotri.\n" +
        "- Passes (खिंड) west to east: **Zojila**, **Shipki La**, **Mana**, **Niti**. The Srinagar-Leh road crosses **Zojila**.\n" +
        "- The **Punjab Himalaya** lies between the **Indus** and the **Sutlej**.\n" +
        "- The **Rimo** glacier of the Siachen area drains into the **Shyok**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Nanda Devi height", "7,817 m"], pyqExampleId: "59d5e665-a00b-4547-a746-2cf0e775e498" },
          { cells: ["Peaks, highest first", "Makalu, Annapurna, Nanda Devi, Badrinath"], pyqExampleId: "8aa6bacc-2a69-4bfc-8b2e-c636e9ab1dd1" },
          { cells: ["Passes, west to east", "Zojila, Shipki La, Mana, Niti"], pyqExampleId: "9f243c97-5a10-47ec-954c-005940f0fb09" },
          { cells: ["Punjab Himalaya", "Between Indus and Sutlej"], pyqExampleId: "a8f55253-c85e-4841-803d-625f2d570cd2" },
          { cells: ["Glacier draining into the Shyok", "Rimo"], pyqExampleId: "e1dd057a-c2c6-4763-b389-1b8be39f08ec" },
        ],
      },
      pyqExampleId: "9f243c97-5a10-47ec-954c-005940f0fb09",
      selfCheckExample: {
        prompt: "Put Niti, Zojila, Mana and Shipki La in order from west to east.",
        steps: [
          "Zojila is in Jammu and Kashmir, the farthest west.",
          "Shipki La is in Himachal; Mana and Niti are both in Uttarakhand, Niti the farther east.",
        ],
        answer: "Zojila, Shipki La, Mana, Niti.",
      },
      practiceSet: [
        { prompt: "Which pass carries the Srinagar-Leh road?", answer: "Zojila" },
        { prompt: "Between which rivers is the Punjab Himalaya?", answer: "Indus and Sutlej" },
        { prompt: "Which is higher, Badrinath or Nanda Devi?", answer: "Nanda Devi" },
      ],
      traps: [
        {
          title: "Badrinath is higher than Gangotri",
          body: "A statement says Badrinath is **lower** than Gangotri. It is false: Badrinath is the higher peak.",
        },
        {
          title: "Mana before Niti",
          body: "Both passes are in Uttarakhand; going east, **Mana** comes first and **Niti** last.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscggire-peninsula",
      name: "Peninsula, delta, volcano and quakes",
      intuition:
        "The rest of India's relief questions name one place each: a plateau's position, a gap in the Ghats, the largest delta, the only live volcano.",
      definition:
        "- The **Rayalaseema** plateau lies **east** of the Karnataka plateau.\n" +
        "- The **Palghat** gap (पालघाट) separates the central and southern Sahyadri.\n" +
        "- The **Sundarban** is the world's largest delta, shared by India and Bangladesh; most of it lies in Bangladesh, and the 24 Parganas (South) forest division is part of it.\n" +
        "- India's only active volcano is on **Barren Island**, Andaman and Nicobar.\n" +
        "- The **Himalayan belt from Kashmir to Assam** is the zone of most intense earthquakes.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Rayalaseema plateau", "East of the Karnataka plateau"], pyqExampleId: "b6962076-0f70-4d2d-b1b1-515112789e59" },
          { cells: ["Gap between central and south Sahyadri", "Palghat"], pyqExampleId: "e183895d-0a03-4da5-9a95-b27009e0dad8" },
          { cells: ["Largest delta", "Sundarban"], pyqExampleId: "237a4aff-5ef8-4cf3-bace-b627305d61a5" },
          { cells: ["Sundarban spread", "India and Bangladesh"], pyqExampleId: "6fe8af6c-a7ec-4d06-b1e1-c6188a558327" },
          { cells: ["Only active volcano", "Barren Island, Andaman and Nicobar"], pyqExampleId: "8de1026a-9b66-4d46-acd5-fa200bccb920" },
          { cells: ["Highest earthquake zone", "Himalayan belt, Kashmir to Assam"], pyqExampleId: "d8f2335b-c25a-4fe3-8d96-169e56792d66" },
        ],
      },
      pyqExampleId: "6fe8af6c-a7ec-4d06-b1e1-c6188a558327",
      selfCheckExample: {
        prompt: "Which pass lies between the central and south Sahyadri: Thalghat, Phondaghat, Palghat or Kumbharlighat?",
        steps: [
          "Thalghat, Phondaghat and Kumbharlighat are ghats of the northern Sahyadri in Maharashtra.",
          "The Palghat gap in Kerala divides the central from the southern Sahyadri.",
        ],
        answer: "Palghat.",
      },
      practiceSet: [
        { prompt: "Where is India's only active volcano?", answer: "Barren Island, Andaman and Nicobar" },
        { prompt: "Which delta is the largest in the world?", answer: "The Sundarban" },
      ],
      traps: [
        {
          title: "Most of the Sundarban is in Bangladesh",
          body: "A statement puts **60%** of the Sundarban in India. That is false; the larger share is in Bangladesh.",
        },
        {
          title: "Maharashtra ghats are decoys",
          body: "Thalghat, Phondaghat and Kumbharlighat are real passes, but all in the **northern** Sahyadri.",
        },
      ],
    },
  ],
};
