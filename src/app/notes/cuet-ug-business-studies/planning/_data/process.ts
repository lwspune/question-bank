import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BS_PL_PROCESS_NOTE: SubtopicNote = {
  subtopicName: "Planning: Meaning, Importance and Process",
  title: "Planning: Meaning, Importance and Process",
  oneLineDefinition:
    "What planning is, its features, why it matters, where it falls short, and the steps of the planning process.",
  whyItMatters:
    "This page has 11 questions from 2024 to 2026, 8 EASY and 3 MODERATE. Most are case questions that ask you to name a point of importance or a step of the planning process from a description.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetspl-meaning",
      name: "Meaning and features of planning",
      intuition:
        "Planning is deciding in advance what to do and how to do it. It bridges the gap between where the organisation is now and where it wants to be.",
      definition:
        "- **Planning** means setting **objectives** for a given time period, formulating various **courses of action** to achieve them, and then selecting the best possible alternative. It provides a **rational approach** to achieving objectives.\n" +
        "- Allocating and arranging resources is **organising**, and motivating people is **directing**; neither is part of planning itself.\n" +
        "- **Features:** planning focuses on **achieving objectives**; it is the **primary function** of management (it comes first and lays the base for the others); it is **pervasive** (needed at all levels and in all departments); it is **continuous**; it is **futuristic** (it looks ahead); it **involves decision making** (choosing among alternatives); and it is a **mental exercise** (it needs foresight and sound judgement).",
      table: {
        columns: ["Feature", "Meaning"],
        rows: [
          { cells: ["Primary function", "Comes before organising, staffing, directing and controlling"] },
          { cells: ["Pervasive", "Needed at every level and in every department"] },
          { cells: ["Continuous", "A new plan follows when the old one ends"] },
          { cells: ["Futuristic", "Looks ahead and forecasts"] },
          { cells: ["Mental exercise", "Needs thinking, foresight and judgement"] },
        ],
      },
      selfCheckExample: {
        prompt: "A school principal and a canteen supervisor both prepare plans for the coming term. Which feature of planning does this show?",
        steps: ["Plans are made at different levels and in different units."],
        answer: "Planning is pervasive",
      },
      practiceSet: [
        { prompt: "Which function of management comes first?", answer: "Planning" },
        { prompt: "Is arranging resources a part of planning or of organising?", answer: "Organising" },
        { prompt: "Why is planning called a mental exercise?", answer: "It needs thinking, foresight and sound judgement" },
      ],
      pyqExampleId: "4ab80e80-51d8-44ad-ad51-a57aecc469f1",
      traps: [
        {
          title: "Primary does not mean most important",
          body: "Planning is the primary function because it comes first and the other functions rest on it.",
        },
        {
          title: "Continuous, not one-time",
          body: "A plan is made for a period; when that period ends a new plan is needed, so planning never stops.",
        },
        {
          title: "Top managers are not the only planners",
          body: "Planning is pervasive: middle and lower managers also plan for their own departments and units.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetspl-importance",
      name: "Importance and limitations of planning",
      intuition:
        "Planning tells everyone where the organisation is heading and gets it ready for change, but a plan costs time and money, and it can tie managers down when things change.",
      definition:
        "- **Importance:** planning **provides direction** (everyone knows what to do); **reduces the risks of uncertainty** (changes are anticipated and responses prepared); **reduces overlapping and wasteful activities** (it coordinates departments and avoids confusion); **promotes innovative ideas**; **facilitates decision making** (managers look ahead and choose among alternatives); and **establishes standards for controlling**.\n" +
        "- **Limitations:** planning **leads to rigidity** (a fixed plan may not be changed even when circumstances change); it **may not work in a dynamic environment**; it **reduces creativity** (middle managers only carry out plans); it involves **huge costs**; it is a **time-consuming process**; and it **does not guarantee success**.",
      table: {
        columns: ["Importance", "Limitation"],
        rows: [
          { cells: ["Provides direction", "Leads to rigidity"] },
          { cells: ["Reduces risks of uncertainty", "May not work in a dynamic environment"] },
          { cells: ["Reduces overlapping and waste", "Reduces creativity"] },
          { cells: ["Promotes innovative ideas", "Involves huge costs"] },
          { cells: ["Facilitates decision making", "Time-consuming"] },
          { cells: ["Establishes standards for controlling", "Does not guarantee success"] },
        ],
      },
      selfCheckExample: {
        prompt: "A manager compares actual sales with the target set in the plan to see whether the firm is on track. Which point of importance of planning makes this possible?",
        steps: ["The plan gave the target against which actual results are checked."],
        answer: "Planning establishes standards for controlling",
      },
      practiceSet: [
        { prompt: "Name the limitation: preparing a detailed plan takes so long that little time is left to carry it out.", answer: "Planning is a time-consuming process" },
        { prompt: "Name the importance: planning makes managers think of new ways of doing things.", answer: "Planning promotes innovative ideas" },
        { prompt: "Does a well-made plan guarantee success?", answer: "No, planning does not guarantee success" },
      ],
      pyqExampleId: "e228f562-92d1-4c09-aa5c-a045e0c30e17",
      traps: [
        {
          title: "Standards come from plans",
          body: "Controlling compares results with standards, and those standards are the goals set while planning.",
        },
        {
          title: "Plans cost money",
          body: "Gathering information, forecasting and checking facts all cost money; the benefit must be worth the cost.",
        },
        {
          title: "Success is not guaranteed",
          body: "A plan that worked before may fail again; success depends on carrying the plan out well, not on the plan alone.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetspl-steps",
      name: "The planning process",
      intuition:
        "Planning moves from the goal to the action: first decide where to go, then what the future will look like, then the ways to get there, and finally pick one, carry it out and check it.",
      definition:
        "- **1. Setting objectives:** decide what the organisation wants to achieve, for the whole organisation and for each department.\n" +
        "- **2. Developing premises:** make **assumptions about the future**, which is uncertain; premises are the base on which plans are drawn up.\n" +
        "- **3. Identifying alternative courses of action:** list the different ways the objectives can be achieved.\n" +
        "- **4. Evaluating alternative courses:** weigh the **pros and cons** of each alternative.\n" +
        "- **5. Selecting an alternative:** choose the best possible and most viable plan; this is the real point of decision making.\n" +
        "- **6. Implementing the plan:** put the plan into action.\n" +
        "- **7. Follow-up action:** **monitor** the plan to see that objectives are achieved.",
      table: {
        columns: ["Step", "In a few words"],
        rows: [
          { cells: ["1", "Setting objectives"] },
          { cells: ["2", "Developing premises"] },
          { cells: ["3", "Identifying alternatives"] },
          { cells: ["4", "Evaluating alternatives"] },
          { cells: ["5", "Selecting an alternative"] },
          { cells: ["6", "Implementing the plan"] },
          { cells: ["7", "Follow-up action"] },
        ],
      },
      selfCheckExample: {
        prompt: "A firm has chosen to open a new branch and now hires staff and leases a shop for it. Which step of the planning process is this?",
        steps: ["The choice is made; the plan is now being put into action."],
        answer: "Implementing the plan",
      },
      practiceSet: [
        { prompt: "Which step comes just before selecting an alternative?", answer: "Evaluating alternative courses of action" },
        { prompt: "What are premises?", answer: "Assumptions about the future on which plans are based" },
        { prompt: "How many steps does the planning process have?", answer: "Seven" },
      ],
      pyqExampleId: "d228407f-9335-495e-b559-65e930b0d4c9",
      traps: [
        {
          title: "Evaluate before you select",
          body: "Each alternative is weighed first; only then is the best one selected.",
        },
        {
          title: "Implementation follows selection",
          body: "Putting the plan into action comes after an alternative has been chosen, never before.",
        },
        {
          title: "Selection is the decision point",
          body: "Of all the steps, selecting an alternative is the one where the real decision is taken.",
        },
      ],
    },
  ],
};
