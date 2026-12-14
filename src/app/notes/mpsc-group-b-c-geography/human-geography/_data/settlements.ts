import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_HG_SETTLEMENTS_NOTE: SubtopicNote = {
  subtopicName: "Settlements and Economic Activities",
  title: "Settlements and Economic Activities",
  oneLineDefinition:
    "How settlements grow from village to conurbation, what a satellite town is, the four sectors of economic activity, and what watershed development aims at.",
  whyItMatters:
    "Five questions in the bank, two of them matching a job with its sector. Learn the four sectors with one example each.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscghgse-settlements",
      name: "The ladder of settlements",
      intuition:
        "Each step up the ladder is a bigger, more joined-up place, ending with several cities grown into one.",
      definition:
        "- Order of growth: **village, town, city, metropolis, conurbation**.\n" +
        "- A **satellite town** grows beside a big city and depends on it; **Faridabad**, about 25 km south of Delhi, is one.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Order of growth", "Village, town, city, metropolis, conurbation"], pyqExampleId: "67721ffc-806d-4777-9d4d-90dc0568f073" },
          { cells: ["Satellite town of Delhi", "Faridabad"], pyqExampleId: "d85484d5-4141-4271-b2cf-6e6ad3131d14" },
        ],
      },
      pyqExampleId: "67721ffc-806d-4777-9d4d-90dc0568f073",
      selfCheckExample: {
        prompt: "Which comes later in the ladder, a metropolis or a conurbation?",
        steps: ["A metropolis is one very large city.", "A conurbation joins several such cities into one built-up area."],
        answer: "A conurbation.",
      },
      practiceSet: [{ prompt: "Is Faridabad a satellite town?", answer: "Yes, of Delhi" }],
      traps: [
        {
          title: "Town before city",
          body: "Options put **city** before **town**. A town is the smaller step and comes first.",
        },
        {
          title: "Megalopolis is not in the answer",
          body: "The correct ladder ends **metropolis, conurbation**; options with megalopolis are decoys.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscghgse-sectors",
      name: "Sectors of economic activity",
      intuition:
        "The sectors follow the path of a resource: take it from nature, make something of it, move or sell it, then think about it.",
      definition:
        "- **Primary** (प्राथमिक): taking from nature, such as **fishing** and **hunting**.\n" +
        "- **Secondary** (द्वितीयक): making things, such as a **flour mill** or a **small industry**.\n" +
        "- **Tertiary** (तृतीयक): services such as **trade** and **transport**.\n" +
        "- **Quaternary** (चतुर्थक): knowledge services, such as a **lawyer**.",
      table: {
        columns: ["Activity", "Sector"],
        rows: [
          { cells: ["Fishing; hunting", "Primary"], pyqExampleId: "c2cb176f-f883-4f22-b7e2-837052f9a96f" },
          { cells: ["Flour mill; small industry", "Secondary"], pyqExampleId: "ac667c20-870c-4268-b5c4-5249477ad36f" },
          { cells: ["Trade; transport", "Tertiary"], pyqExampleId: "c2cb176f-f883-4f22-b7e2-837052f9a96f" },
          { cells: ["Lawyer; knowledge services", "Quaternary"], pyqExampleId: "ac667c20-870c-4268-b5c4-5249477ad36f" },
        ],
      },
      pyqExampleId: "c2cb176f-f883-4f22-b7e2-837052f9a96f",
      selfCheckExample: {
        prompt: "In which sector is a flour mill?",
        steps: ["It turns grain into flour.", "Turning one thing into another is manufacturing, the secondary sector."],
        answer: "Secondary.",
      },
      practiceSet: [
        { prompt: "In which sector is transport?", answer: "Tertiary" },
        { prompt: "In which sector is a lawyer?", answer: "Quaternary" },
      ],
      traps: [
        {
          title: "Trade is tertiary, not secondary",
          body: "Trade makes nothing; it moves and sells goods, so it is **tertiary**.",
        },
        {
          title: "A lawyer is quaternary",
          body: "Knowledge-based services sit above ordinary services: a lawyer is **quaternary**, not tertiary.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscghgse-watershed",
      name: "Watershed development",
      intuition:
        "Watershed work holds rain where it falls, so the land is not washed away and yields more.",
      definition:
        "- Watershed (पाणलोट क्षेत्र) development aims to **raise land use and production** and to **stop land degradation** by **controlling runoff**.\n" +
        "- It aims to **lower** costs, not raise them.",
      table: {
        columns: ["Statement", "An aim?"],
        rows: [
          { cells: ["Raise land use and production", "Yes"], pyqExampleId: "db74d505-2298-4461-aa40-71bbf2727559" },
          { cells: ["Stop degradation by controlling runoff", "Yes"], pyqExampleId: "db74d505-2298-4461-aa40-71bbf2727559" },
          { cells: ["Raise production costs", "No"], pyqExampleId: "db74d505-2298-4461-aa40-71bbf2727559" },
        ],
      },
      pyqExampleId: "db74d505-2298-4461-aa40-71bbf2727559",
      selfCheckExample: {
        prompt: "Is controlling runoff an aim of watershed development?",
        steps: ["Runoff carries soil away.", "Slowing it stops the land degrading."],
        answer: "Yes.",
      },
      practiceSet: [{ prompt: "Name one aim of watershed development.", answer: "Raise land use and production, or stop land degradation" }],
      traps: [
        {
          title: "Costs go down, not up",
          body: "A statement says the programme **increases production costs**. That is the opposite of its aim.",
        },
        {
          title: "Both aims together",
          body: "Choosing only one of the two true aims loses the mark; the answer is **(a) and (b)**.",
        },
      ],
    },
  ],
};
