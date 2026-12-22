import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_SI_ACTIVITIES_NOTE: SubtopicNote = {
  subtopicName: "Sectors of Economic Activities",
  title: "Sectors of Economic Activities",
  oneLineDefinition:
    "An economic activity produces a good or a service for income, and every such activity falls in one of three sectors: primary (using nature directly), secondary (manufacturing) or tertiary (services that support the other two).",
  whyItMatters:
    "3 questions, all one-mark MCQs. 2024 asked which sector mining belongs to, and 2026 asked the sector of banking and which item in a list is not an economic activity. Learn each sector's other name and two examples, so you can place any activity in a second.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxsi-activity",
      name: "What counts as an economic activity",
      intuition:
        "A girl who tutors children for a fee, a man who drives an auto and a woman who grows potatoes are all earning by making something or doing something for others. A boy who sleeps or a family that is poor is not doing an activity: sleep is rest and poverty is a condition.",
      definition:
        "- An **economic activity** is any work that **produces a good or a service** and gives an **income** in money or in kind.\n" +
        "- Producing goods: growing crops, catching fish, making cloth.\n" +
        "- Producing services: transport, communication, teaching, banking, trade.\n" +
        "- Economists group these activities by one criterion, the **nature of the activity**. Each group is called a **sector**.\n" +
        "- A **state or condition** such as poverty, illness or unemployment is not an activity, because nothing is produced.",
      authoredExample: {
        prompt: "Which of these is not an economic activity: weaving baskets, running a tea stall, unemployment, repairing cycles? Give a reason.",
        steps: [
          "Weaving baskets produces a good and earns an income.",
          "Running a tea stall and repairing cycles give a service for money.",
          "Unemployment is a condition of having no work. Nothing is produced, so it is not an economic activity.",
        ],
        answer: "Unemployment, because it is a condition and produces no good or service",
      },
      selfCheckExample: {
        prompt: "Is a teacher in a government school doing an economic activity? Why?",
        steps: [
          "The teacher gives a service, teaching.",
          "She is paid a salary for it, so it earns an income.",
        ],
        answer: "Yes. Teaching is a service done for an income",
      },
      practiceSet: [
        { prompt: "On what basis are economic activities divided into primary, secondary and tertiary sectors?", answer: "The nature of the activity" },
        { prompt: "Is illness an economic activity?", answer: "No. It is a condition; nothing is produced" },
        { prompt: "Name one economic activity that produces a good and one that produces a service.", answer: "Fishing (a good) and transport (a service)" },
      ],
      pyqExampleId: "b4471eb2-511d-44d7-be27-bb97b49cd018",
      traps: [
        {
          title: "A big word in the list looks like an activity",
          body: "Poverty, illiteracy and unemployment are problems or conditions, not activities. An activity must produce a good or a service.",
        },
        {
          title: "Services are not economic activities",
          body: "Communication and transport produce no object you can hold, but they are services done for income. They are economic activities of the tertiary sector.",
        },
        {
          title: "Unpaid help counted as economic",
          body: "An activity is economic when it earns an income in money or in kind. Helping a friend for nothing is kind, but it is not an economic activity.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxsi-three",
      name: "The three sectors and their other names",
      intuition:
        "Follow a packet of potato chips back to the field. A farmer grows potatoes, a factory slices and fries them, and a truck and a shop bring the packet to you. Those three steps are the three sectors.",
      definition:
        "- **Primary sector:** produces goods by **directly using natural resources**: farming, dairy, fishing, forestry, and minerals and ores. It forms the **base** for all other products. Its other name is the **agriculture and related sector**.\n" +
        "- **Secondary sector:** changes natural products into other forms by **manufacturing**, in a factory, a workshop or at home: cloth from cotton, sugar or gur from sugarcane, bricks from earth. Its other name is the **industrial sector**.\n" +
        "- **Tertiary sector:** does not produce a good but **helps the other two sectors**: transport, storage, communication, banking, trade. It also includes services like teachers, doctors, barbers, lawyers and new IT services such as ATM booths and call centres. Its other name is the **service sector**.\n" +
        "- **The sectors depend on each other.** If transporters go on strike, farmers cannot sell vegetables and towns run short of food. If farmers stop selling sugarcane, a sugar mill must close.",
      table: {
        columns: ["Sector", "Other name", "Examples"],
        rows: [
          { cells: ["Primary", "Agriculture and related sector", "Farming, dairy, fishing, forestry, mining of minerals and ores"] },
          { cells: ["Secondary", "Industrial sector", "Spinning yarn, making sugar from sugarcane, making bricks"] },
          {
            cells: ["Tertiary", "Service sector", "Banking, transport, storage, communication, trade, teaching"],
            pyqExampleId: "713f275b-369a-4e7c-8f5c-d0be78c83309",
            noteAmber: "Board 2026 asked the sector of banking.",
          },
        ],
      },
      pyqExampleId: "713f275b-369a-4e7c-8f5c-d0be78c83309",
      selfCheckExample: {
        prompt: "Place each in its sector: a fisherman, a worker in a match factory, a postman.",
        steps: [
          "The fisherman takes fish directly from nature: primary.",
          "The match factory worker makes a good by manufacturing: secondary.",
          "The postman gives a communication service: tertiary.",
        ],
        answer: "Primary, secondary, tertiary",
      },
      practiceSet: [
        { prompt: "Why is the primary sector called primary?", answer: "It forms the base for all the other products we make" },
        { prompt: "In which sector is a tailor who stitches shirts at home?", answer: "Secondary, because cloth is changed into shirts by manufacturing" },
        { prompt: "Which sector is also called the industrial sector?", answer: "The secondary sector" },
      ],
      traps: [
        {
          title: "Mining in industry",
          body: "In the NCERT book minerals and ores are natural products, so mining is a primary sector activity, the agriculture and related sector. Answer from the book.",
        },
        {
          title: "Industrial sector as a fourth option",
          body: "The industrial sector is just the other name of the secondary sector. When banking is asked, the answer is the tertiary or service sector, never industrial.",
        },
        {
          title: "Sectors work alone",
          body: "The three sectors are interdependent. A mill needs a farmer's crop, and both need transport and banks.",
        },
      ],
    },
  ],
};
