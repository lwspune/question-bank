import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_CO_BRAIN_NOTE: SubtopicNote = {
  subtopicName: "Human Brain and Protection of Nervous Tissue",
  title: "The Human Brain, its Parts and its Protection",
  oneLineDefinition:
    "The brain has a fore-brain (the cerebrum, for thinking and the senses), a mid-brain and a hind-brain (the cerebellum for balance, the pons and the medulla for automatic actions), and it is guarded by the skull and a fluid round it.",
  whyItMatters:
    "1 question, a 2024 MCQ: which organ keeps the body balanced. The answer is the cerebellum, and the options set a trap with the cerebrum, the cranium and the brain stem.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsco-brain-parts",
      name: "Parts of the brain and their jobs",
      intuition:
        "Walking along a narrow wall, you do not think about each step, yet you do not fall. A part at the back of the brain keeps adjusting your muscles to hold your balance. Solving a sum is a different part's work: the large front part that thinks.",
      definition:
        "- The brain has **three main regions**: the **fore-brain**, the **mid-brain** and the **hind-brain**.\n" +
        "- **Fore-brain:** its main part, the **cerebrum**, is the **thinking** part. It has areas for **seeing, hearing, smell and touch**, and areas that control **voluntary** movements of muscles. Hunger is also sensed in the fore-brain.\n" +
        "- **Mid-brain** and **hind-brain** control many **involuntary** actions.\n" +
        "- **Hind-brain:** the **cerebellum** keeps the **posture and balance** of the body and makes voluntary actions **precise** (walking in a straight line, riding a bicycle, picking up a pencil).\n" +
        "- **Medulla** (in the hind-brain) controls **blood pressure, salivation and vomiting**. The **pons** is also part of the hind-brain.\n" +
        "- **Protection:** the brain sits inside a **bony box**, the **skull (cranium)**, and inside it in a **fluid-filled balloon** that absorbs shocks. The spinal cord is protected by the **vertebral column**.",
      table: {
        columns: ["Part", "Region", "Job"],
        rows: [
          { cells: ["Cerebrum", "Fore-brain", "Thinking, senses and voluntary movements"] },
          { cells: ["Cerebellum", "Hind-brain", "Balance, posture and precise movements"] },
          { cells: ["Medulla", "Hind-brain", "Blood pressure, salivation and vomiting"] },
          { cells: ["Cranium (skull)", "Round the brain", "A bony box that protects the brain"] },
        ],
      },
      practiceSet: [
        { prompt: "Which part of the brain controls blood pressure and vomiting?", answer: "The medulla in the hind-brain" },
        { prompt: "Which is the main thinking part of the brain?", answer: "The cerebrum (fore-brain)" },
        { prompt: "What protects the brain from shocks inside the skull?", answer: "A fluid-filled covering round the brain" },
      ],
      pyqExampleId: "fafe7427-5482-4b55-b869-298c022445ce",
      traps: [
        {
          title: "Cerebrum and cerebellum mixed up",
          body: "The cerebrum (fore-brain) thinks. The cerebellum (hind-brain) keeps balance. The names are close, so read the option twice.",
        },
        {
          title: "The cranium picked as an organ that acts",
          body: "The cranium is the skull, a bony box that protects the brain. It does not control balance or any other action.",
        },
      ],
    },
  ],
};
