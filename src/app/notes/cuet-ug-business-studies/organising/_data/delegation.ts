import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BS_OR_DELEGATION_NOTE: SubtopicNote = {
  subtopicName: "Delegation and Decentralisation of Authority",
  title: "Delegation and Decentralisation of Authority",
  oneLineDefinition:
    "Passing authority down to subordinates: the elements and importance of delegation, and decentralisation as a policy for the whole organisation.",
  whyItMatters:
    "This page has 7 questions from every year 2023 to 2026, 6 EASY and 1 MODERATE. Two are match-the-list questions on authority, responsibility, accountability and related terms.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetsor-delegation",
      name: "Delegation: elements and importance",
      intuition:
        "No manager can do everything alone. Delegation hands a share of the work, with the authority to do it, to a subordinate, while the manager stays answerable for the result.",
      definition:
        "- **Delegation** is the downward transfer of authority from a superior to a subordinate, so the subordinate can operate within **prescribed limits**. A manager whose **workload exceeds his capacity** uses it to share the work.\n" +
        "- **Authority:** the right of an individual to command subordinates and take action; it **flows downward**.\n" +
        "- **Responsibility:** the **obligation of a subordinate to properly perform the assigned duty**; it **flows upward**.\n" +
        "- **Accountability:** being **answerable for the final outcome**; it **cannot be delegated**.\n" +
        "- **Importance:** **effective management** (managers get time for important matters); **employee development**; **motivation of employees**; **facilitation of growth** (a ready workforce for new ventures); it is the **basis of management hierarchy** (superior-subordinate relationships); and **better coordination**.",
      table: {
        columns: ["Element", "Flows", "Can it be delegated?"],
        rows: [
          { cells: ["Authority", "Downward", "Yes"] },
          { cells: ["Responsibility", "Upward", "Cannot be fully shifted"] },
          { cells: ["Accountability", "Upward", "No"] },
        ],
      },
      selfCheckExample: {
        prompt: "A sales manager asks an assistant to prepare the monthly sales report and lets the assistant collect data from all branches. The report has errors. Who is answerable to the director for the report?",
        steps: ["Authority was delegated, but accountability cannot be."],
        answer: "The sales manager",
      },
      practiceSet: [
        { prompt: "Which element of delegation flows downward?", answer: "Authority" },
        { prompt: "What is the obligation of a subordinate to perform the assigned duty called?", answer: "Responsibility" },
        { prompt: "Name two points of importance of delegation.", answer: "Any two of: effective management, employee development, motivation, facilitation of growth, basis of management hierarchy, better coordination" },
      ],
      pyqExampleId: "7cc2d177-044c-4cd2-a056-156d62ced88b",
      traps: [
        {
          title: "Accountability stays with the delegator",
          body: "A manager can pass on authority but remains answerable to his own superior for the result.",
        },
        {
          title: "Delegation is not abdication",
          body: "The manager still guides and checks the subordinate's work; delegating does not mean giving up control.",
        },
        {
          title: "Authority down, responsibility up",
          body: "Authority flows from superior to subordinate; responsibility and accountability flow from subordinate to superior.",
        },
        {
          title: "Authority should match responsibility",
          body: "A subordinate given a duty must also be given enough authority to carry it out.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetsor-decentralisation",
      name: "Decentralisation",
      intuition:
        "Delegation is one manager sharing work with one subordinate. Decentralisation is the whole organisation choosing to push decision-making down to the lowest levels where it can sensibly be taken.",
      definition:
        "- **Decentralisation** means delegating decision-making authority **systematically to every level** of management and to every unit. **Centralisation** means decision-making authority is **retained by higher management levels**.\n" +
        "- Decentralisation is a **philosophy**: it implies **selective dispersal of authority** because it believes people are **competent, capable and resourceful**.\n" +
        "- It is a **policy decision of top management**; delegation, by contrast, is a routine process every manager uses and is **compulsory**, while decentralisation is **optional**.\n" +
        "- **Importance:** it **develops initiative** among subordinates; **develops managerial talent** for the future; allows **quick decision making**; gives **relief to top management**; **facilitates growth**; and allows **better control**.\n" +
        "- No organisation is fully centralised or fully decentralised; the right balance is needed.",
      table: {
        columns: ["", "Delegation", "Decentralisation"],
        rows: [
          { cells: ["Nature", "A compulsory act", "An optional policy"] },
          { cells: ["Who decides", "Any manager", "Top management"] },
          { cells: ["Scope", "Superior and subordinate", "The whole organisation"] },
          { cells: ["Purpose", "Lighten one manager's work", "Give more autonomy at lower levels"] },
        ],
      },
      selfCheckExample: {
        prompt: "A retail chain lets every store manager decide prices for local festivals without asking head office. What is the chain practising?",
        steps: ["Decision-making authority has been pushed down to the store level as a policy."],
        answer: "Decentralisation",
      },
      practiceSet: [
        { prompt: "Is decentralisation compulsory or optional?", answer: "Optional" },
        { prompt: "What is it called when decision-making authority stays at the top?", answer: "Centralisation" },
        { prompt: "How does decentralisation help develop future managers?", answer: "Lower-level managers get practice in taking decisions" },
      ],
      pyqExampleId: "02ee68d2-3413-45ce-a703-176668a84eb1",
      traps: [
        {
          title: "Policy versus process",
          body: "Delegation is a process any manager carries out; decentralisation is a policy that only top management can adopt.",
        },
        {
          title: "Compulsory versus optional",
          body: "Every manager must delegate some work, but an organisation can choose whether to decentralise.",
        },
        {
          title: "It is selective",
          body: "Decentralisation does not mean passing every decision down; some authority is always kept at the top.",
        },
        {
          title: "Decentralisation is delegation extended",
          body: "Decentralisation is delegation carried systematically to the lowest levels of the whole organisation.",
        },
      ],
    },
  ],
};
