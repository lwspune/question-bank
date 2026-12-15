import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BS_CO_IMPORTANCE_NOTE: SubtopicNote = {
  subtopicName: "Importance of Controlling and Planning",
  title: "Importance of Controlling and Planning",
  oneLineDefinition:
    "Why controlling matters, where it falls short, and how it is tied to planning.",
  whyItMatters:
    "This page has 7 questions from every year 2023 to 2026, 6 EASY and 1 MODERATE. Most name a point of importance of controlling from a statement or a short case.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetsco-importance",
      name: "Importance and limitations of controlling",
      intuition:
        "Controlling checks that work is going according to plan and puts it right when it is not. Without it, a manager would only learn of a problem when it was too late.",
      definition:
        "- **Controlling** means ensuring that activities in the organisation are performed as per the plans: it compares actual performance with standards and takes corrective action.\n" +
        "- **Importance:** controlling helps in **accomplishing organisational goals**; **judging accuracy of standards** (a good control system watches the changes in the organisation and the environment and helps review and revise the standards); **making efficient use of resources**; **improving employee motivation** (employees know well in advance what they are expected to do and the standards on which they will be judged); **ensuring order and discipline**; and **facilitating coordination in action**.\n" +
        "- **Limitations:** **difficulty in setting quantitative standards** for some work; **little control on external factors** such as government policy or competition; **resistance from employees**, who may see it as a restriction; and it is a **costly affair** in time, effort and money.",
      table: {
        columns: ["Importance", "Limitation"],
        rows: [
          { cells: ["Accomplishing goals", "Hard to set quantitative standards"] },
          { cells: ["Judging accuracy of standards", "Little control on external factors"] },
          { cells: ["Efficient use of resources", "Resistance from employees"] },
          { cells: ["Improving motivation", "Costly affair"] },
          { cells: ["Order and discipline", ""] },
          { cells: ["Coordination in action", ""] },
        ],
      },
      selfCheckExample: {
        prompt: "A factory checks every machine's output and wastage each day, so that no material or machine time is wasted. Which point of importance of controlling does this show?",
        steps: ["The aim is to avoid waste of resources."],
        answer: "Making efficient use of resources",
      },
      practiceSet: [
        { prompt: "Name one limitation of controlling.", answer: "Any one of: difficulty in setting quantitative standards, little control on external factors, resistance from employees, costly affair" },
        { prompt: "Why can a firm not control a change in government policy?", answer: "It is an external factor, outside the firm's control" },
        { prompt: "How does controlling help coordination?", answer: "Every department works to set standards, so their efforts fit together" },
      ],
      pyqExampleId: "d0d858b3-b2ef-410b-a113-4ff11e0a411c",
      traps: [
        {
          title: "Not everything can be measured",
          body: "Employee morale or job satisfaction cannot easily be put in numbers, so controlling is weak where standards cannot be quantitative.",
        },
        {
          title: "Outside forces stay outside",
          body: "Controlling works inside the firm; it cannot control government policy, technology changes or competition.",
        },
        {
          title: "Control costs money",
          body: "A small firm may find an elaborate control system cost more than it saves.",
        },
        {
          title: "Creativity is not a reason",
          body: "Controlling keeps work to the plan; encouraging creativity is not among the reasons it is important.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetsco-planning",
      name: "Relationship between planning and controlling",
      intuition:
        "Planning sets the targets; controlling checks whether they were met. One without the other makes no sense, which is why they are called inseparable twins of management.",
      definition:
        "- **Planning is the basis of controlling:** controlling compares performance with the standards that planning has set. **Planning without controlling is meaningless**, and controlling is blind without planning.\n" +
        "- **Planning is prescriptive**: it says what should be done. **Controlling is evaluative**: it checks whether it was done as planned.\n" +
        "- **Looking ahead and looking back:** planning looks ahead; controlling looks back at performance already done. Yet controlling is also forward-looking, because it **improves future planning** by providing information derived from past experience.",
      table: {
        columns: ["", "Planning", "Controlling"],
        rows: [
          { cells: ["Nature", "Prescriptive", "Evaluative"] },
          { cells: ["Looks", "Ahead", "Back, and ahead"] },
          { cells: ["Gives", "Standards", "A check against standards"] },
        ],
      },
      selfCheckExample: {
        prompt: "A shop sets a target of selling 300 shirts this month. At the month's end the manager counts sales and finds 260 sold. Which function set the target, and which found the shortfall?",
        steps: ["Setting the target is planning; checking against it is controlling."],
        answer: "Planning set the target; controlling found the shortfall",
      },
      practiceSet: [
        { prompt: "Which function is prescriptive, planning or controlling?", answer: "Planning" },
        { prompt: "Why are planning and controlling called inseparable twins?", answer: "Controlling needs the standards planning sets, and planning needs controlling to see that it is carried out" },
        { prompt: "Is controlling only backward-looking?", answer: "No, it also improves future planning" },
      ],
      pyqExampleId: "2d3c9683-be7b-401e-88ba-cf22a3ca3d61",
      traps: [
        {
          title: "Prescriptive versus evaluative",
          body: "Planning prescribes what is to be done; controlling evaluates what has been done.",
        },
        {
          title: "Plans need checking",
          body: "A plan that nobody checks is meaningless, since no one knows whether it was carried out.",
        },
        {
          title: "Controlling looks both ways",
          body: "Controlling checks past performance, but what it learns also shapes the next plan.",
        },
      ],
    },
  ],
};
