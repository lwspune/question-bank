import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BS_ST_PROCESS_NOTE: SubtopicNote = {
  subtopicName: "Staffing Process and Recruitment",
  title: "Staffing Process and Recruitment",
  oneLineDefinition:
    "What staffing is and why it matters, the eight steps of the staffing process, and internal and external sources of recruitment.",
  whyItMatters:
    "This page has 11 questions from every year 2023 to 2026, 8 EASY and 3 MODERATE. Four ask you to arrange or match the steps of the staffing process.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetsst-meaning",
      name: "Meaning, importance and aspects of staffing",
      intuition:
        "Organising creates the jobs; staffing puts the right people in them and keeps them growing. A business is only as good as the people who run it.",
      definition:
        "- **Staffing** means filling and keeping filled the positions in the organisation structure. It is a **continuous process**, because new jobs may be created and existing employees may leave.\n" +
        "- **Importance:** human resources are the **foundation of any business**: the right people can take a business to the top and the wrong people can break it. Staffing helps find **competent personnel**, ensures **higher performance**, ensures **continuous survival and growth** through succession planning, ensures **optimum utilisation** of human resources, and improves **job satisfaction and morale**.\n" +
        "- **Aspects:** staffing has three aspects: **recruitment**, **selection** and **training**.\n" +
        "- **Compensation:** all forms of pay or rewards going to employees. **Direct** payments reach the employee as money, such as wages, salaries, incentives, commissions and bonuses; **indirect** payments are benefits the employee does not receive as cash, such as paid vacations.",
      table: {
        columns: ["Aspect", "What it does"],
        rows: [
          { cells: ["Recruitment", "Finds and attracts candidates"] },
          { cells: ["Selection", "Chooses the best of them"] },
          { cells: ["Training", "Builds their job skills"] },
        ],
      },
      selfCheckExample: {
        prompt: "A firm opens a new branch, and two of its old managers retire in the same year. Which feature of staffing does this show?",
        steps: ["New posts are created and old posts fall vacant, so staffing never ends."],
        answer: "Staffing is a continuous process",
      },
      practiceSet: [
        { prompt: "Name the three aspects of staffing.", answer: "Recruitment, selection and training" },
        { prompt: "Is a salary a direct or an indirect payment?", answer: "Direct" },
        { prompt: "Why are human resources called the foundation of a business?", answer: "The right people can take it to the top and the wrong people can break it" },
      ],
      pyqExampleId: "481bbb7c-7753-45d1-b79b-bda550858e1c",
      traps: [
        {
          title: "Staffing never stops",
          body: "Staffing is not done once when a firm starts; people leave, retire and get promoted, so posts keep falling vacant.",
        },
        {
          title: "Every manager staffs",
          body: "Staffing is a function of every manager, not only of the human resource department.",
        },
        {
          title: "Authority is organising",
          body: "Granting authority belongs to organising; it is not one of the three aspects of staffing.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetsst-steps",
      name: "The staffing process",
      intuition:
        "Staffing runs from counting how many people are needed to helping those people grow: first find the need, then the people, then train, judge and reward them.",
      definition:
        "- **1. Estimating manpower requirements:** **workload analysis** finds the number and type of people **required**; **workforce analysis** finds the number and type **available**.\n" +
        "- **2. Recruitment:** searching for prospective employees and **stimulating them to apply**, for example by advertising the job.\n" +
        "- **3. Selection:** choosing the most suitable candidates; it ends with the offer letter.\n" +
        "- **4. Placement and orientation:** placement puts the person in the job; orientation **introduces the new employee** to superiors, colleagues, rules and policies.\n" +
        "- **5. Training and development:** building skills and overall growth.\n" +
        "- **6. Performance appraisal:** evaluating an employee's performance **against predetermined standards**.\n" +
        "- **7. Promotion and career planning:** moving employees to higher positions.\n" +
        "- **8. Compensation:** all forms of pay or reward.",
      table: {
        columns: ["Step", "Name"],
        rows: [
          { cells: ["1", "Estimating manpower requirements"] },
          { cells: ["2", "Recruitment"] },
          { cells: ["3", "Selection"] },
          { cells: ["4", "Placement and orientation"] },
          { cells: ["5", "Training and development"] },
          { cells: ["6", "Performance appraisal"] },
          { cells: ["7", "Promotion and career planning"] },
          { cells: ["8", "Compensation"] },
        ],
      },
      selfCheckExample: {
        prompt: "A bank counts how many clerks it needs for the coming year and compares that with the clerks it already has. Which step of staffing is this?",
        steps: ["The bank is working out its need for people."],
        answer: "Estimating manpower requirements",
      },
      practiceSet: [
        { prompt: "Which step comes just after selection?", answer: "Placement and orientation" },
        { prompt: "What does workload analysis find?", answer: "The number and type of people required" },
        { prompt: "Which step judges performance against standards?", answer: "Performance appraisal" },
      ],
      pyqExampleId: "b13b4a79-2e8f-445f-b45b-bd139c466572",
      traps: [
        {
          title: "Workload versus workforce",
          body: "Workload analysis looks at the work and finds the people required; workforce analysis looks at the staff and finds the people available.",
        },
        {
          title: "Recruitment is positive, selection negative",
          body: "Recruitment tries to attract as many candidates as possible; selection rejects all but the most suitable.",
        },
        {
          title: "Promotion follows appraisal",
          body: "Promotions are decided on the basis of performance appraisal, so career planning comes after it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetsst-recruitment",
      name: "Sources of recruitment",
      intuition:
        "A vacancy can be filled from inside the firm, by moving a present employee, or from outside, by bringing in someone new. Each source has its own strengths and costs.",
      definition:
        "- **Internal sources:** **transfers** (a shift to a similar job elsewhere) and **promotions** (a shift to a higher post).\n" +
        "- **Merits of internal sources:** employees are **motivated** to improve their performance; it is **economical**; it simplifies selection and placement; and it is a way to train employees for higher jobs.\n" +
        "- **Limitations of internal sources:** the **scope for induction of fresh talent is reduced**; it **hampers the spirit of competition** among employees; frequent transfers reduce productivity; and a new enterprise cannot use them.\n" +
        "- **External sources:** direct recruitment, **casual callers** (unsolicited applicants), advertisement, employment exchanges, placement agencies, **campus recruitment**, recommendations of employees and labour contractors.\n" +
        "- **Merits of external sources:** qualified personnel, **wider choice**, fresh talent and competitive spirit. **Limitations:** dissatisfaction among existing staff, a **lengthy process** and **high cost**.",
      table: {
        columns: ["Internal", "External"],
        rows: [
          { cells: ["Transfers", "Advertisement"] },
          { cells: ["Promotions", "Casual callers"] },
          { cells: ["", "Campus recruitment"] },
          { cells: ["", "Placement agencies and employment exchanges"] },
        ],
      },
      selfCheckExample: {
        prompt: "A company keeps the applications people send in without any advertisement, and calls them when a post falls vacant. Which source of recruitment is this?",
        steps: ["The applicants came on their own, from outside."],
        answer: "Casual callers, an external source",
      },
      practiceSet: [
        { prompt: "Is a transfer an internal or an external source?", answer: "Internal" },
        { prompt: "Name one limitation of external sources.", answer: "Any one of: dissatisfaction among existing staff, lengthy process, high cost" },
        { prompt: "Can a new enterprise use internal sources?", answer: "No, it has no existing employees to draw on" },
      ],
      pyqExampleId: "381fd0dc-369a-45e7-b5e1-c7611f4e2283",
      traps: [
        {
          title: "Internal is cheaper",
          body: "Internal recruitment saves the cost of advertising and of long searches, which is one of its merits.",
        },
        {
          title: "Outsiders bring a wider choice",
          body: "External sources reach far more candidates, so the firm can choose from a larger pool.",
        },
        {
          title: "External recruitment can upset staff",
          body: "Bringing in outsiders for senior posts may disappoint present employees who hoped for promotion.",
        },
      ],
    },
  ],
};
