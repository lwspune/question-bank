import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_SI_ACTIVITIES_NOTE: SubtopicNote = {
  subtopicName: "Sectors of Economic Activities",
  title: "Primary, Secondary and Tertiary: Sorting Work by What It Does",
  oneLineDefinition:
    "Economic activities are grouped by what they do: taking things from nature (primary), manufacturing (secondary) or providing services (tertiary).",
  whyItMatters:
    "37 questions, 24 of them from board papers between 2023 and 2026. Most are 1 mark items (matching pairs, odd one out, pictures and one assertion and reason in 2026), with a few differences and links between sectors asked as 2, 3 and 5 mark answers.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxsi-three-sectors",
      name: "The three sectors at a glance",
      intuition:
        "A farmer grows cotton, a mill spins it into yarn, a truck takes the cloth to a shop. Three kinds of work, three sectors.",
      definition:
        "- The criterion is the **nature of the activity**.\n" +
        "- **Primary:** produces goods by using natural resources directly. It is also called the **agriculture and related** sector.\n" +
        "- **Secondary:** changes natural products into other forms through manufacturing. It is also called the **industrial** sector.\n" +
        "- **Tertiary:** produces services, not goods, and helps the other two. It is also called the **service** sector.\n" +
        "- For an assertion and reason item, check each sentence on its own first. In the 2026 item the assertion was false and the reason true, which is option (D).",
      table: {
        columns: ["Sector", "What it does", "Examples"],
        rows: [
          {
            cells: ["Primary", "Uses nature directly; output is mostly a natural product", "Agriculture, dairy, fishing, forestry, mining"],
            noteAmber: "Board 2026 asked the main features of this sector (2 marks).",
          },
          { cells: ["Secondary", "Manufactures, in a factory, workshop or at home", "Cloth from cotton, sugar or gur from sugarcane, bricks from earth"] },
          {
            cells: ["Tertiary", "Gives services that support the others, or serve people directly", "Transport, banking, trade, teaching, health care"],
            noteAmber: "Board 2023 asked how secondary and tertiary differ (3 marks).",
          },
        ],
      },
      selfCheckExample: {
        prompt: "In which sector would you put a shepherd, a weaver making a shawl, and a bank clerk?",
        steps: [
          "The shepherd gets a natural product from animals: primary.",
          "The weaver changes yarn into cloth: secondary.",
          "The bank clerk provides a service: tertiary.",
        ],
        answer: "Primary, secondary, tertiary",
      },
      practiceSet: [
        { prompt: "What is the other name of the secondary sector?", answer: "The industrial sector" },
        { prompt: "Which sector gives services instead of goods?", answer: "The tertiary sector" },
        { prompt: "Name one product of the primary sector that industry uses as a raw material.", answer: "Cotton (or sugarcane, or minerals)" },
      ],
      pyqExampleId: "211dfa0d-b367-40ec-a304-857c0bc94807",
      traps: [
        {
          title: "Manufacturing at home",
          body: "Making something at home is still secondary. The place does not decide the sector, the kind of work does.",
        },
        {
          title: "Calling agriculture tertiary",
          body: "Growing crops uses nature directly, so it is primary. The service sector is the tertiary sector.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxsi-classify",
      name: "Classifying a job, a pair or a picture",
      intuition:
        "Ask one question of every job: does this person get something from nature, make something new from it, or do a service?",
      definition:
        "- **Get from nature:** farmer, fisherman, flower grower, bee-keeper, miner.\n" +
        "- **Make from raw material:** potter, basket weaver, worker in a match factory, carpenter.\n" +
        "- **Serve:** courier, teacher, doctor, shopkeeper, moneylender, astronaut, call centre worker.\n" +
        "- **Pictures:** look at what the people are doing. Running a factory machine is secondary; selling or transporting goods is tertiary.\n" +
        "- **Odd one out:** place each name in a sector and pick the one that differs; sometimes the difference is skill or ownership.",
      authoredExample: {
        prompt: "Classify: a honey collector in a forest, a driver who carries cloth to shops, a worker moulding bricks. (1 mark each)",
        steps: [
          "Collecting honey takes a product from nature: primary.",
          "Carrying cloth to shops is a service: tertiary.",
          "Moulding bricks turns earth into a new form: secondary.",
        ],
        answer: "Primary, tertiary, secondary",
      },
      selfCheckExample: {
        prompt: "Find the odd one out: miner, fisher, lumberjack, bus conductor.",
        steps: ["The first three get things from nature.", "The conductor gives a service."],
        answer: "Bus conductor, which is in the tertiary sector",
      },
      practiceSet: [
        { prompt: "Which sector does a priest belong to?", answer: "Tertiary" },
        { prompt: "A picture shows people loading boxes onto a lorry. Which sector?", answer: "Tertiary, since it is transport" },
        { prompt: "Which sector does a worker making biscuits in a factory belong to?", answer: "Secondary" },
      ],
      pyqExampleId: "c8ed6cbb-e40e-43b4-a6cf-6dd2ecada325",
      traps: [
        {
          title: "Living in a town means service sector",
          body: "Where a person lives does not matter. Someone in a town who grows flowers and rears animals is still in the primary sector.",
        },
        {
          title: "Goods being moved",
          body: "Finished cars being loaded for transport show a service. Making the cars would be secondary.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxsi-interdependence",
      name: "How the sectors depend on one another",
      intuition:
        "A sugar mill has nothing to crush if farmers hold back sugarcane, and farmers cannot work well without pumps from a factory.",
      definition:
        "- The three sectors are **interdependent**.\n" +
        "- Primary gives **raw materials** and food to the others.\n" +
        "- Secondary gives the primary sector tractors, pump sets, fertilisers and pesticides, and buys its crops.\n" +
        "- Tertiary gives all of them **transport, storage, banking, trade and communication**.\n" +
        "- If one stops (a transport strike, a mill that will not buy cotton), the others are hurt. That gives a ready example.",
      authoredExample: {
        prompt: "Trace what follows if the price of fertiliser doubles. (3 marks)",
        steps: [
          "Farmers (primary) pay more to grow the same crop, so their profit falls.",
          "They may use less fertiliser and harvest less.",
          "Mills (secondary) get less raw material.",
          "Lorries and traders (tertiary) have less to carry and sell.",
        ],
        answer: "A change in one sector is felt in all three",
      },
      selfCheckExample: {
        prompt: "What happens to town people and farmers if lorry drivers stop work for a week?",
        steps: ["Vegetables and milk cannot reach towns, so food is scarce there.", "Farmers cannot sell their produce."],
        answer: "Both sides suffer, which shows the primary sector depends on transport",
      },
      practiceSet: [
        { prompt: "Name one input farmers buy from the secondary sector.", answer: "A tractor (or pump set, or fertiliser)" },
        { prompt: "Are the sectors independent or interdependent?", answer: "Interdependent" },
        { prompt: "Which sector stores potatoes for a farmer until the price is good?", answer: "Tertiary (storage)" },
      ],
      pyqExampleId: "7d530a5a-2f3a-45e9-9650-b449ca0af9f3",
      traps: [
        {
          title: "One-way dependence only",
          body: "Do not write only that industry needs farms. Farms also need industry for inputs and services for transport.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxsi-tertiary-different",
      name: "Why the service sector is different",
      intuition:
        "A truck driver grows nothing and makes nothing, yet without him the crop would rot in the field.",
      definition:
        "- Primary and secondary sectors produce **goods**. Tertiary produces **services**, not goods by itself.\n" +
        "- Its activities are an **aid or support** to production.\n" +
        "- It also includes essential services that do not directly help to make goods: teachers, doctors, washermen, barbers, cobblers, lawyers, administration.\n" +
        "- Newer services from information technology: internet cafes, ATM booths, call centres, software firms.",
      authoredExample: {
        prompt: "Which of these services directly help in producing or moving goods: a warehouse, a washerman, a bank lending to a factory, a teacher? (2 marks)",
        steps: [
          "A warehouse stores goods and a bank finances production: they help directly.",
          "A washerman and a teacher serve people, not the making of goods.",
          "All four are still tertiary, because none of them produces a good.",
        ],
        answer: "The warehouse and the bank",
      },
      selfCheckExample: {
        prompt: "Which of these is a tertiary service that does not help to produce goods directly: a barber, a goods train, a warehouse?",
        steps: ["A goods train and a warehouse help move and store goods.", "A barber serves people directly."],
        answer: "The barber",
      },
      practiceSet: [
        { prompt: "Name a new service based on information technology.", answer: "Call centre (or ATM booth, software company)" },
        { prompt: "Why is the tertiary sector also called the service sector?", answer: "Its activities give services rather than goods" },
        { prompt: "Name a tertiary activity that helps a farmer sell his crop.", answer: "Trade (or transport, or storage)" },
      ],
      pyqExampleId: "b210f226-f1ff-4876-82e4-2741489412f0",
      traps: [
        {
          title: "Services only support factories",
          body: "Many services, such as those of doctors and teachers, serve people directly. Mention both kinds.",
        },
      ],
    },
  ],
};
