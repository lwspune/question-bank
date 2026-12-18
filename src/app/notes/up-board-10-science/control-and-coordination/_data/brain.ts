import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_CO_BRAIN_NOTE: SubtopicNote = {
  subtopicName: "Human Brain and Protection of Nervous Tissue",
  title: "The Human Brain",
  oneLineDefinition:
    "The brain has a forebrain for thinking and the senses, a midbrain for some reflexes, and a hindbrain whose cerebellum keeps balance and whose medulla runs involuntary actions; the skull and a fluid protect it.",
  whyItMatters:
    "3 questions: a short note on the human brain (2025), an MCQ on what the brain is responsible for (2025) and one on which part controls salivation (2026). Learn one job for each part.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "utsco-brain",
      name: "Parts of the brain and their jobs",
      intuition:
        "Think of the brain as an office building: the top floor (forebrain) does the thinking, the ground floor (hindbrain) keeps the machinery running without being asked, and the middle floor handles a few quick reflexes.",
      definition:
        "- The brain is the main coordinating centre. It sits in a bony box, the **skull (cranium)**, inside membranes filled with a **fluid that absorbs shocks**. The spinal cord is protected by the backbone.\n" +
        "- **Forebrain:** the largest part, mainly the cerebrum. The main thinking part: intelligence, memory, voluntary actions, and areas for sight, hearing, smell and touch. The **hypothalamus** is here.\n" +
        "- **Midbrain:** some involuntary actions, such as reflex movements of the head, neck and eyes.\n" +
        "- **Hindbrain:** the **cerebellum** keeps posture and balance and makes voluntary movements precise; the **medulla** controls involuntary actions such as heartbeat, blood pressure, salivation and vomiting; the **pons** helps control breathing.",
      table: {
        columns: ["Part", "Main job", "Example"],
        rows: [
          { cells: ["Cerebrum (forebrain)", "Thinking, memory, voluntary actions", "Solving a sum, recognising a face"] },
          { cells: ["Cerebellum (hindbrain)", "Posture and balance", "Riding a bicycle, walking straight"] },
          { cells: ["Medulla (hindbrain)", "Involuntary actions", "Heartbeat, blood pressure, salivation"] },
          { cells: ["Midbrain", "Some reflexes", "Turning the eyes to a sudden movement"] },
        ],
      },
      practiceSet: [
        { prompt: "Which part of the brain keeps the body balanced?", answer: "The cerebellum" },
        { prompt: "Which part controls the heartbeat?", answer: "The medulla" },
        { prompt: "How is the brain protected?", answer: "By the skull and by a shock-absorbing fluid inside membranes" },
      ],
      pyqExampleId: "0da21f60-4226-42da-a476-21350fe6117a",
      traps: [
        {
          title: "Cerebrum and cerebellum swapped",
          body: "CEREBRUM (forebrain) thinks; CEREBELLUM (hindbrain) balances. The names are close, the jobs are not.",
        },
        {
          title: "Salivation as a forebrain job",
          body: "Watering of the mouth is involuntary, so it is the MEDULLA's job, not the forebrain's.",
        },
      ],
    },
  ],
};
