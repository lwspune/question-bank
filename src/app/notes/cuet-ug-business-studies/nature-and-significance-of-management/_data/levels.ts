import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BS_NM_LEVELS_NOTE: SubtopicNote = {
  subtopicName: "Levels, Functions and Coordination",
  title: "Levels, Functions and Coordination",
  oneLineDefinition:
    "The top, middle and supervisory levels of management, the five functions of management, and coordination, the force that binds them together.",
  whyItMatters:
    "This page has 7 questions, 5 of them EASY, from every year 2023 to 2026. Three are on the levels of management, one on its functions, and three on coordination.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetsnm-levels",
      name: "Levels of management",
      intuition:
        "In any large organisation, some managers set its direction, some turn that direction into departmental plans, and some oversee the workers. These are the three levels of management.",
      definition:
        "- **Top management:** the senior-most executives: the **Chairman**, **Chief Executive Officer** or **Managing Director**, **President** and **Vice President**, the **Chief Finance Officer** and other chief officers.\n" +
        "- Their job: integrate the diverse elements of the organisation, coordinate the activities of all departments, and answer for its welfare and survival.\n" +
        "- **Middle management:** heads of departments, such as the production manager or marketing manager. They interpret the policies of top management, make their departments carry them out and assign duties.\n" +
        "- **Supervisory (operational) management:** foremen and supervisors who directly oversee the workforce and keep up the quality and quantity of output.",
      table: {
        columns: ["Level", "Who", "Main role"],
        rows: [
          { cells: ["Top", "Chairman, MD or CEO, President, CFO", "Direction and survival of the whole organisation"] },
          { cells: ["Middle", "Heads of departments", "Carry out top management's policies"] },
          { cells: ["Supervisory", "Foremen, supervisors", "Oversee the workers directly"] },
        ],
      },
      selfCheckExample: {
        prompt: "A factory foreman checks that workers keep to the day's output and quality. At which level does he work?",
        steps: ["He oversees the workforce directly."],
        answer: "Supervisory (operational) management",
      },
      practiceSet: [
        { prompt: "At which level is a marketing manager?", answer: "Middle management" },
        { prompt: "Which level links top management with the workers?", answer: "Middle management passes plans down; supervisors deal with the workers" },
        { prompt: "Is a Vice President top or middle management?", answer: "Top management" },
      ],
      pyqExampleId: "1486e8e9-1ef0-49c5-87d3-2a73d8550def",
      traps: [
        {
          title: "Department heads are middle",
          body: "A production or marketing manager heads one department, so works at the middle level, not the top.",
        },
        {
          title: "Supervisors face the workers",
          body: "Supervisors are the lowest level of management and the only one in direct daily contact with the workforce.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetsnm-functions",
      name: "Functions of management",
      intuition:
        "Whatever the organisation, a manager does the same five things: decides what to do, arranges the work, finds the people, leads them, and checks the results.",
      definition:
        "- **Planning:** setting objectives in advance and developing a way of achieving them.\n" +
        "- **Organising:** deciding which tasks are to be done, who will do each, how they are grouped, and who reports to whom.\n" +
        "- **Staffing:** finding the right people for the right jobs: the human resource function.\n" +
        "- **Directing:** leading, influencing, motivating and communicating with employees.\n" +
        "- **Controlling:** comparing actual performance with the plan and correcting deviations.\n" +
        "- **Coordination** is not a separate function: it is implicit and inherent in all of them.",
      table: {
        columns: ["Function", "Question it answers"],
        rows: [
          { cells: ["Planning", "What to do, and how?"] },
          { cells: ["Organising", "Who does what?"] },
          { cells: ["Staffing", "Who are the right people?"] },
          { cells: ["Directing", "How to lead them?"] },
          { cells: ["Controlling", "Is it going to plan?"] },
        ],
      },
      selfCheckExample: {
        prompt: "A manager finds that output is behind target and orders extra shifts to catch up. Which function is this?",
        steps: ["Actual results were compared with the plan and corrected."],
        answer: "Controlling",
      },
      practiceSet: [
        { prompt: "Motivating employees falls under which function?", answer: "Directing" },
        { prompt: "Which function comes first?", answer: "Planning" },
        { prompt: "Which function compares actual performance with standards?", answer: "Controlling" },
      ],
      pyqExampleId: "efd8a7de-c79c-4a84-8806-ad17fbac1513",
      traps: [
        {
          title: "Controlling looks back at the plan",
          body: "Controlling has no meaning without planning: it measures performance against the standards the plan set.",
        },
        {
          title: "Directing is about people in action",
          body: "Directing deals with leading and motivating people already at work, after they have been hired and placed.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetsnm-coordination",
      name: "Coordination",
      intuition:
        "Each department pulls in its own direction. Coordination is the force that makes their separate efforts add up to one result.",
      definition:
        "- **Coordination** synchronises the actions of the different units of an organisation, in amount, quality, timing and sequence, so that the planned objectives are achieved with a minimum of conflict.\n" +
        "- **Nature:** it **integrates group efforts**, unifying unrelated interests into purposeful work; it **ensures unity of action**; it is a **continuous** process; it is **all pervasive**; it is the **responsibility of all managers**; it is a **deliberate** function.\n" +
        "- **Importance:** as an organisation **grows in size**, more people with their own goals must be brought together; **functional differentiation** splits it into departments, each with its own objectives, which must be linked; **specialisation** brings in specialists who think they know best and must be pulled together.\n" +
        "- Coordination is the **essence of management**: it is needed in every function.",
      table: {
        columns: ["Need for coordination", "Why"],
        rows: [
          { cells: ["Growth in size", "More people, each with personal goals"] },
          { cells: ["Functional differentiation", "Departments with their own objectives"] },
          { cells: ["Specialisation", "Specialists who work in their own way"] },
        ],
      },
      selfCheckExample: {
        prompt: "Coordination is needed in planning, organising, staffing, directing and controlling alike. Which feature of its nature is this?",
        steps: ["It is found everywhere in management."],
        answer: "Coordination is all pervasive",
      },
      practiceSet: [
        { prompt: "Is coordination a separate function of management?", answer: "No, it is the essence of all of them" },
        { prompt: "Whose responsibility is coordination?", answer: "Every manager's, at every level" },
        { prompt: "Does coordination happen by itself?", answer: "No, it is a deliberate function" },
      ],
      pyqExampleId: "4f9fbae7-feb9-4411-b33d-0e1cfd1404d9",
      traps: [
        {
          title: "Not a separate function",
          body: "Coordination is not a sixth function beside the five; it runs through all of them.",
        },
        {
          title: "Every manager coordinates",
          body: "Coordination is the work of managers at every level, not of top management alone.",
        },
        {
          title: "It does not happen by itself",
          body: "Cooperation among willing staff is not enough; a manager must coordinate deliberately.",
        },
      ],
    },
  ],
};
