import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_UG_PRESIDENT_NOTE: SubtopicNote = {
  subtopicName: "President and Vice-President",
  title: "President and Vice-President",
  oneLineDefinition:
    "Who elects the President and Vice-President, their eligibility, term and removal, the pardoning power, and the four kinds of veto the President can use on a bill.",
  whyItMatters:
    "Ten questions in the bank: seven on the two offices and three on the veto, most of them true-or-false statements drawn from Articles 52 to 72 and 111.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsugpr-offices",
      name: "The two offices",
      intuition: "The President (राष्ट्रपती) is chosen by elected legislators of the Centre and states; the Vice-President (उपराष्ट्रपती) by all members of Parliament.",
      definition:
        "- **President's electoral college**: **elected** members of both Houses of Parliament and of the state Legislative Assemblies, including **Delhi and Puducherry**. Legislative Council members do not vote.\n" +
        "- A candidate must be qualified to be a **Lok Sabha** member (Article 58), and may be **re-elected** (Article 57). Acts done before an election is set aside **stay valid** (Article 71).\n" +
        "- **Vice-President**: first elected at a joint meeting of both Houses; since the **11th Amendment (1961)** by an electoral college of **all members, elected and nominated**, of both Houses. An election cannot be challenged because the college was incomplete.\n" +
        "- Vice-President: a **five-year** term, resigns by writing to the **President**, removed by a **Rajya Sabha** resolution agreed to by the Lok Sabha.\n" +
        "- **Pardon**: the President can pardon a **court-martial** sentence, the Governor cannot; the President acts on the **Cabinet's advice**, gives **no reasons** and grants no oral hearing.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Orders of a President whose election is set aside", "Remain valid"], pyqExampleId: "0f248910-5dc9-4faf-88c5-c6eba60bd7d6" },
          { cells: ["Not taking part in the President's election", "Members of Legislative Councils"], pyqExampleId: "06ad9b3d-45a7-423b-9e92-60996675d0d1" },
          { cells: ["Re-election allowed; must qualify for the Council of States", "Only the first"], pyqExampleId: "c376f065-746c-4a3d-855b-d7ed03499bb6" },
          { cells: ["VP: joint meeting originally; 11th Amendment; elected members only; incomplete college", "All but 'elected members only'"], pyqExampleId: "d10a9510-91c5-4121-bf04-3ae90d26a824" },
          { cells: ["VP: five years; resigns to the President; removed by a Lok Sabha resolution", "First two"], pyqExampleId: "41804b66-fb22-4c7b-8199-1c592234c3ab" },
          { cells: ["Incorrect about the pardoning power", "The President must give reasons"], pyqExampleId: "e384fc31-6d17-4a63-bea3-ae337ce6feee" },
        ],
      },
      pyqExampleId: "d10a9510-91c5-4121-bf04-3ae90d26a824",
      selfCheckExample: {
        prompt: "Which House starts the removal of the Vice-President?",
        steps: ["The Vice-President chairs one House.", "That House passes the resolution; the other agrees."],
        answer: "The Rajya Sabha.",
      },
      practiceSet: [{ prompt: "Which amendment changed how the Vice-President is elected?", answer: "The 11th (1961)" }],
      traps: [
        {
          title: "Nominated members split",
          body: "Nominated MPs vote for the **Vice-President** but not for the **President**.",
        },
        {
          title: "Lok Sabha qualification",
          body: "A presidential candidate must be qualified for the **House of the People**, not the Council of States.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsugpr-veto",
      name: "Veto",
      intuition: "Four vetoes (नकाराधिकार), each defined by what the legislature can do next.",
      definition:
        "- **Absolute veto**: assent is **withheld**. **Qualified veto**: overridden only by a **higher majority**. **Suspensive veto**: overridden by an **ordinary majority**. **Pocket veto**: the bill is neither signed, rejected nor returned.\n" +
        "- The President may **return an ordinary bill once**; if Parliament passes it again, he **must assent**. A **money bill** cannot be returned.\n" +
        "- A Governor may reserve a state bill for the President, who may withhold assent.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Absolute, qualified, suspensive, pocket", "Withholding, higher majority, ordinary majority, no action"], pyqExampleId: "75a27ffd-b327-464f-818d-b0f4cd9e65f9" },
          { cells: ["Withhold assent; Governor reserves a bill; return with a message", "All three"], pyqExampleId: "363762cb-4425-430d-a063-bb794f1002e5" },
          { cells: ["Return an ordinary bill; return a money bill; must assent if passed again", "First and third"], pyqExampleId: "3db9ea89-632e-42e0-a1b0-f4ac28693f1e" },
        ],
      },
      pyqExampleId: "75a27ffd-b327-464f-818d-b0f4cd9e65f9",
      selfCheckExample: {
        prompt: "Which veto does the Indian President use when he returns an ordinary bill?",
        steps: ["Parliament can pass it again by the same simple majority.", "A veto overridden by an ordinary majority has a name."],
        answer: "The suspensive veto.",
      },
      practiceSet: [{ prompt: "Can the President return a money bill?", answer: "No" }],
      traps: [
        {
          title: "Qualified needs more",
          body: "A **qualified** veto needs a **higher** majority to override; a **suspensive** one only an ordinary majority.",
        },
        {
          title: "Bound the second time",
          body: "For a **Union** bill passed again, the President must assent. For a reserved **state** bill passed again, he is not bound.",
        },
      ],
    },
  ],
};
