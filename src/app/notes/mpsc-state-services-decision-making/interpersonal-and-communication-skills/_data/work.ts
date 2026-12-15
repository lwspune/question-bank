import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_IP_WORK_NOTE: SubtopicNote = {
  subtopicName: "Colleagues and Subordinates",
  title: "Colleagues and Subordinates",
  oneLineDefinition:
    "Situations at work: subordinates who resist a change, colleagues who quarrel or mock others, and people who pressure you to act unfairly.",
  whyItMatters:
    "MPSC gives full marks to the option that changes people's minds by talking, listening and explaining, and zero to orders, punishment, silence or giving in.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsipwo-persuade",
      name: "Persuade with facts; do not order or punish",
      intuition:
        "Subordinates who resist will drag their feet if forced. Informal meetings and workshops (कार्यशाळा) with facts bring them round.",
      definition:
        "- **Full marks:** informal meetings that turn the staff into a team of honest public servants; a series of workshops with the facts; awareness of the law through schools and colleges.\n" +
        "- **Part marks:** pushing ahead without them, or a flat rejection.\n" +
        "- **Zero:** written memos and warnings, giving in to a superstition, or arguing with strangers in public.",
      table: {
        columns: ["Situation", "Full marks", "Zero marks"],
        rows: [
          { cells: ["Subordinates resist online public services with excuses", "Hold informal meetings and help them form a group of responsible, honest public servants", "Give written warnings to whoever makes people feel at their mercy"], pyqExampleId: "c30cb29a-4205-439f-bcdd-e3341b727960" },
          { cells: ["After two minor accidents, the union asks you to consult a vastu expert", "Run a series of workshops so that staff understand from the facts that such advice is useless", "Accept the request to save on future accident costs"], pyqExampleId: "8a9574c7-65cc-4830-b69c-0f1669918742" },
          { cells: ["Passengers praise your predecessor for never stopping illegal tree cutting", "Survey people's understanding of the law with schools and colleges and make them aware of it", "Join in and tell them he did not do his duty"], pyqExampleId: "28435b51-46f1-4c81-af51-596e58826172" },
        ],
      },
      pyqExampleId: "c30cb29a-4205-439f-bcdd-e3341b727960",
      selfCheckExample: {
        prompt: "Your clerks will not use a new file-tracking system and keep paper files. Which step earns full marks?",
        steps: ["A memo forces them: zero.", "Doing it alone leaves them out: part marks."],
        answer: "Hold informal sessions that show them how the system saves their own time and the public's.",
      },
      practiceSet: [
        { prompt: "A flat 'I don't believe in such sciences' to a superstitious request earns what?", answer: "Part marks (1): it does not change minds" },
      ],
      traps: [
        {
          title: "Firm discipline",
          body: "Memos and warnings look like strong leadership. MPSC gives them zero when persuasion could work.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsipwo-listen",
      name: "Listen first and reach the people causing the trouble",
      intuition:
        "Two people in conflict talk freely only one at a time. People who mock others change when someone they like helps them see the hurt.",
      definition:
        "- **Full marks:** meet quarrelling co-workers **separately** to understand each side; befriend the group that mocks and slowly help them understand.\n" +
        "- **Part marks:** a joint meeting, a lecture, or asking seniors to run a programme.\n" +
        "- **Zero:** keeping quiet, or quietly fixing their mistakes yourself.",
      table: {
        columns: ["Situation", "Full marks", "Zero marks"],
        rows: [
          { cells: ["Two co-workers on your project stop talking and their mistakes pile up", "Meet them separately to understand each side", "Work overtime to fix their mistakes"], pyqExampleId: "5339f313-6fa7-488e-b98d-4780a0b70588" },
          { cells: ["Colleagues mock two co-workers of another race and religion", "Befriend the group and slowly help them understand how this feels", "Do not join them, and keep quiet"], pyqExampleId: "c315a633-c709-4ab4-bd25-168b747464d2" },
        ],
      },
      pyqExampleId: "5339f313-6fa7-488e-b98d-4780a0b70588",
      selfCheckExample: {
        prompt: "Two nurses in your ward blame each other for a missed medicine dose. What is your first step?",
        steps: ["A joint meeting may turn into a fight.", "Covering the gap yourself hides the problem."],
        answer: "Talk to each nurse separately to understand what happened.",
      },
      practiceSet: [
        { prompt: "Why is 'not join the mocking group and keep quiet' zero?", answer: "The victims are left alone and nothing changes" },
      ],
      traps: [
        {
          title: "Doing their work for them",
          body: "Working overtime to fix others' mistakes looks responsible, but it is zero: the conflict stays.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsipwo-pressure",
      name: "Say no to pressure, politely and firmly",
      intuition:
        "When people pressure you to act unfairly, ask them plainly to let you do your duty honestly. Do not fight them, and do not give in.",
      definition:
        "- **Full marks:** ask them not to interfere and to let you do your work honestly (प्रामाणिकपणे) without bias.\n" +
        "- **Part marks:** a sharp reply that you are not there to follow them, or delaying to keep everyone happy.\n" +
        "- **Zero:** doing the unfair thing to save your post.",
      table: {
        columns: ["Situation", "Full marks", "Zero marks"],
        rows: [
          { cells: ["Faculty of your community press you, as the medical officer, to declare a selected teacher unfit", "Ask them not to interfere and to let you do your duty without bias", "Certify him unfit to save your own appointment"], pyqExampleId: "5ce8ab1e-156e-49ab-b30e-9c58d63ae023" },
        ],
      },
      pyqExampleId: "5ce8ab1e-156e-49ab-b30e-9c58d63ae023",
      selfCheckExample: {
        prompt: "A councillor asks you, a building inspector, to pass a plan that breaks the setback rule. What do you say?",
        steps: ["Passing it is zero.", "A rude refusal is weaker than a polite, firm one."],
        answer: "Politely tell him that you must follow the rules and that the plan can be passed once it is corrected.",
      },
      practiceSet: [
        { prompt: "Delaying an appointment to 'avoid pressure' earns what?", answer: "Part marks (1): it still harms the candidate" },
      ],
      traps: [
        {
          title: "The middle path",
          body: "Delaying the decision to please both sides looks clever. MPSC gives it low marks, because the honest candidate suffers.",
        },
      ],
    },
  ],
};
