import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BS_OR_STRUCTURE_NOTE: SubtopicNote = {
  subtopicName: "Organising Process and Structures",
  title: "Organising Process and Structures",
  oneLineDefinition:
    "The steps of organising, why it matters, the functional and divisional structures, and formal versus informal organisation.",
  whyItMatters:
    "This page has 11 questions from every year 2023 to 2026, 10 EASY and 1 MODERATE. Three of them ask you to put the steps of the organising process in order.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetsor-process",
      name: "Organising: process and importance",
      intuition:
        "Planning says what is to be done; organising sets up the jobs, departments and reporting lines through which it gets done.",
      definition:
        "- **Organising** creates the **organisation structure**: it designs the **roles** to be filled by suitably skilled people and defines the **relationships** between those roles. Staffing then fills the roles with people.\n" +
        "- **Process:** (1) **identification and division of work**, according to the plan; (2) **departmentalisation**, grouping similar activities together; (3) **assignment of duties** to employees in each department; (4) **establishing reporting relationships**, which creates the hierarchy.\n" +
        "- **Importance:** benefits of **specialisation**; **clarity in working relationships**; **optimum utilisation of resources** (no duplication of work); **adaptation to change** (the firm survives and grows despite changes); **effective administration** (clear job descriptions avoid confusion); **development of personnel**; and **expansion and growth** (new job positions and departments can be added).",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          { cells: ["1. Identification and division of work", "The total work is split into jobs"] },
          { cells: ["2. Departmentalisation", "Similar jobs are grouped into departments"] },
          { cells: ["3. Assignment of duties", "Each job goes to a suitable person"] },
          { cells: ["4. Reporting relationships", "Who reports to whom is fixed"] },
        ],
      },
      selfCheckExample: {
        prompt: "A firm groups its purchase, storage and stock-keeping jobs into one materials department. Which step of organising is this?",
        steps: ["Similar activities are being put together."],
        answer: "Departmentalisation",
      },
      practiceSet: [
        { prompt: "Which step of organising comes last?", answer: "Establishing reporting relationships" },
        { prompt: "Which function fills the roles that organising creates?", answer: "Staffing" },
        { prompt: "How does organising help in optimum utilisation of resources?", answer: "It avoids duplication of work and wastage" },
      ],
      pyqExampleId: "4391319a-17eb-4d43-97b5-e37d3cddb692",
      traps: [
        {
          title: "Identify before you divide",
          body: "The work must be identified before it can be split into jobs, so identification and division of work is always the first step.",
        },
        {
          title: "Group before you assign",
          body: "Jobs are grouped into departments first; only then are duties assigned to people within each department.",
        },
        {
          title: "Reporting lines come last",
          body: "Authority and reporting relationships are set up only after the jobs exist and have been given to people.",
        },
        {
          title: "Roles versus people",
          body: "Organising designs the roles; finding and placing suitable people in them is staffing.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetsor-structures",
      name: "Organisation structures and span of management",
      intuition:
        "A structure is the framework of jobs and departments. Firms with one main product group jobs by function; firms with many products group them by product.",
      definition:
        "- **Span of management:** the number of subordinates that can be effectively managed by a superior. It **determines the levels of management** in the structure: a narrow span means more levels, a wide span fewer.\n" +
        "- **Functional structure:** activities are grouped by **function**, such as production, marketing, finance and human resources. **Advantages:** occupational **specialisation**, better **coordination and control within a department**, less duplication, and easy training of staff. **Disadvantages:** **less emphasis on overall enterprise objectives** than on each functional head's own objectives, problems of coordination across departments, conflict of interests, and inflexibility.\n" +
        "- **Divisional structure:** activities are grouped by **product** (or market), each division having its own functions. **Advantages:** product specialisation develops varied managerial skills, each division is a **profit centre** so its performance is easy to judge, and new divisions can be added easily. **Disadvantages:** conflict between divisions over resources, **duplication of activities and higher costs**, and divisional managers may ignore the interests of the organisation.",
      table: {
        columns: ["", "Functional", "Divisional"],
        rows: [
          { cells: ["Grouped by", "Function", "Product or market"] },
          { cells: ["Suits", "One main product line", "Many different products"] },
          { cells: ["Cost", "Economical", "Costly, activities duplicated"] },
          { cells: ["Accountability", "Hard to fix for results", "Each division a profit centre"] },
        ],
      },
      selfCheckExample: {
        prompt: "A company makes cosmetics, garments and packaged food, and runs each as a separate unit with its own production and marketing. Which structure is this?",
        steps: ["Activities are grouped by product, each with its own functions."],
        answer: "Divisional structure",
      },
      practiceSet: [
        { prompt: "What does the span of management determine?", answer: "The number of levels of management" },
        { prompt: "Which structure treats each unit as a profit centre?", answer: "Divisional structure" },
        { prompt: "Which structure suits a firm with one main product line?", answer: "Functional structure" },
      ],
      pyqExampleId: "12b73162-1818-4713-ae49-cf03c61334fd",
      traps: [
        {
          title: "Narrow span, tall structure",
          body: "If each manager can handle only a few subordinates, more levels of management are needed.",
        },
        {
          title: "Divisional costs more",
          body: "Each division has its own production, marketing and finance, so activities are duplicated and costs rise.",
        },
        {
          title: "Divisions compete for resources",
          body: "Divisions may quarrel over funds and other resources, which is a drawback of the divisional structure.",
        },
        {
          title: "Grouping decides the structure",
          body: "Grouping by function gives a functional structure; grouping by product gives a divisional one, even if both have the same departments inside.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetsor-formal",
      name: "Formal and informal organisation",
      intuition:
        "The formal organisation is the official chart of posts and reporting lines. Alongside it, people form friendships and groups of their own: that network is the informal organisation.",
      definition:
        "- **Formal organisation:** the structure **deliberately designed by top management**. It specifies the relationships among job positions and **who reports to whom**; it is a means to achieve the objectives in the plans, laying down rules and procedures; and it maintains **unity of command** through an established **chain of command**.\n" +
        "- **Informal organisation:** a network of social relationships that **arises from within the formal organisation** when people interact beyond their official roles. It has **no written rules**, and its channels of communication have **no specified direction of flow**.\n" +
        "- **Benefits of informal organisation:** **faster spread of information and quick feedback**, since prescribed lines are not followed; it **fulfils social needs** and gives a sense of belonging, which raises job satisfaction.\n" +
        "- **Limitations of informal organisation:** it can spread **rumours**, it may **resist change**, and group pressure may push members to work against the organisation's interests.",
      table: {
        columns: ["", "Formal", "Informal"],
        rows: [
          { cells: ["Created by", "Top management, deliberately", "Members, on its own"] },
          { cells: ["Rules", "Written rules and procedures", "No written rules"] },
          { cells: ["Communication", "Through the chain of command", "In any direction"] },
          { cells: ["Purpose", "Achieve the organisation's objectives", "Meet members' social needs"] },
        ],
      },
      selfCheckExample: {
        prompt: "Employees from different departments who play cricket together every Sunday start sharing news about the office. What kind of organisation is this?",
        steps: ["The group grew out of friendship, not out of the official chart."],
        answer: "Informal organisation",
      },
      practiceSet: [
        { prompt: "Who designs the formal organisation?", answer: "Top management" },
        { prompt: "Name one limitation of the informal organisation.", answer: "Any one of: spreads rumours, resists change, group pressure against the organisation's interests" },
        { prompt: "Does the informal organisation follow the chain of command?", answer: "No" },
      ],
      pyqExampleId: "7a111b02-2e13-4e28-b13c-702d8bd85f46",
      traps: [
        {
          title: "Informal grows out of formal",
          body: "The informal organisation arises from the formal one, as people who meet at work form their own groups.",
        },
        {
          title: "Rumours travel fast too",
          body: "The same speed that spreads useful news also spreads rumours, which is a limitation of the informal organisation.",
        },
        {
          title: "Informal groups may resist change",
          body: "An informal group may oppose a change that threatens its members, even when the change is good for the organisation.",
        },
        {
          title: "Rules are formal",
          body: "Written rules and procedures belong to the formal organisation; the informal one has none.",
        },
      ],
    },
  ],
};
