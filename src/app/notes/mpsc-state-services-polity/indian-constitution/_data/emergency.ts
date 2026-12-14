import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_IC_EMERGENCY_NOTE: SubtopicNote = {
  subtopicName: "Emergency Provisions",
  title: "Emergency Provisions",
  oneLineDefinition:
    "The Centre's powers during a National Emergency under Article 352, and the safeguards the 44th Amendment of 1978 added after the 1975 Emergency.",
  whyItMatters:
    "Five questions in the bank, three of them on the 44th Amendment: armed rebellion, the Cabinet's written advice and which rights cannot be suspended.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsicem-powers",
      name: "Powers in a National Emergency",
      intuition: "A National Emergency (आणीबाणी) turns the federation unitary for its duration.",
      definition:
        "- **Article 352**: war, external aggression or **armed rebellion** (सशस्त्र बंडाळी); armed rebellion replaced 'internal disturbance' by the **44th Amendment**.\n" +
        "- While it lasts: **Parliament legislates on State List subjects** (Article 250), the **Centre directs states** on using their executive power (353), and the **revenue split** can be changed (354).\n" +
        "- Cutting the salaries of **High Court judges** belongs to a **Financial Emergency** (Article 360), not this one.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Centre's powers in a war or rebellion emergency", "Revenue, directions, State List laws"], pyqExampleId: "10d6e4a6-9a27-413f-af84-3d43ecee6c2c" },
          { cells: ["Amendment that added 'armed rebellion'", "44th"], pyqExampleId: "5641a6c2-6113-47f8-8c74-b3c5bc2b3b19" },
        ],
      },
      pyqExampleId: "10d6e4a6-9a27-413f-af84-3d43ecee6c2c",
      selfCheckExample: {
        prompt: "Under which emergency can salaries of High Court judges be reduced?",
        steps: ["A National Emergency changes legislative and executive powers.", "Pay cuts are a money measure."],
        answer: "A Financial Emergency, Article 360.",
      },
      practiceSet: [{ prompt: "What ground did 'armed rebellion' replace in Article 352?", answer: "Internal disturbance" }],
      traps: [
        {
          title: "Pay cuts are financial",
          body: "Reducing salaries of state employees and judges is **Article 360**, not a National Emergency power.",
        },
        {
          title: "44th, not 42nd",
          body: "The 42nd (1976) widened Emergency powers; the **44th** (1978) narrowed them, adding armed rebellion.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsicem-safeguards",
      name: "The 44th Amendment's safeguards",
      intuition: "After 1977 the Janata government made an Emergency harder to declare and easier to end.",
      definition:
        "- The President proclaims an Emergency only on the **Cabinet's written advice**.\n" +
        "- **Both Houses** must approve it within **one month**, by a special majority; the President must revoke it if the **Lok Sabha** passes a resolution against it.\n" +
        "- **Article 19** rights are suspended only for war or external aggression, not armed rebellion; **Articles 20 and 21** can never be suspended.\n" +
        "- The President may send the Cabinet's advice back **once** for reconsideration.\n" +
        "- The **42nd** Amendment, not the 44th, provided for an All India Judicial Service and moved five subjects to the Concurrent List.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Not provided by the 44th Amendment", "Revoke if either House disapproves"], pyqExampleId: "d3ac1927-8d23-42c6-ad92-2d8b21953ef7" },
          { cells: ["44th Amendment: judicial service; advice back once; Articles 20 and 21; five subjects", "Advice back once, Articles 20 and 21"], pyqExampleId: "63d0a317-f7b0-4081-8d72-5c67ba7dbc16" },
        ],
      },
      pyqExampleId: "d3ac1927-8d23-42c6-ad92-2d8b21953ef7",
      selfCheckExample: {
        prompt: "Which two rights cannot be suspended even in an Emergency?",
        steps: ["One protects against conviction and self-incrimination.", "The other protects life and liberty."],
        answer: "Articles 20 and 21.",
      },
      practiceSet: [{ prompt: "Within how long must Parliament approve a National Emergency?", answer: "One month" }],
      traps: [
        {
          title: "Lok Sabha alone revokes",
          body: "Only a **Lok Sabha** resolution forces revocation. A Rajya Sabha resolution does not.",
        },
        {
          title: "Cabinet, not Council of Ministers",
          body: "The written advice must come from the **Cabinet**, the inner body, and approval needs **both** Houses, not the Lok Sabha alone.",
        },
      ],
    },
  ],
};
