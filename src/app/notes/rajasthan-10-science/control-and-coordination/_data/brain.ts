import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_CO_BRAIN_NOTE: SubtopicNote = {
  subtopicName: "Human Brain and Protection of Nervous Tissue",
  title: "Parts of the Brain: Cerebellum, Medulla and How the Brain Is Protected",
  oneLineDefinition:
    "The brain has a fore-brain, a mid-brain and a hind-brain; in the hind-brain the cerebellum keeps balance and makes voluntary actions precise, and the medulla runs involuntary actions; the skull, a fluid and the backbone protect the nervous tissue.",
  whyItMatters:
    "4 questions, one every year from 2023 to 2026, and every one is about the hind-brain. The cerebellum was asked twice: an MCQ on posture and balance (2023) and a one-line answer on walking straight, riding a bicycle and picking up a pencil (2025). The medulla was asked twice: which part controls involuntary actions, with an example (2024), and which part controls blood pressure, salivation and vomiting (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtsco-three-regions",
      name: "The three regions of the brain and their jobs",
      intuition:
        "The brain is the main coordinating centre, and different parts of it do different work. The board keeps asking about two small parts at the back, so learn which job sits where.",
      definition:
        "- The brain and the spinal cord form the **central nervous system**. The brain has three regions: **fore-brain, mid-brain and hind-brain**.\n" +
        "- The **fore-brain** (its main part is the cerebrum) is the thinking part. It has areas for hearing, smell and sight, and it decides and orders voluntary actions.\n" +
        "- The **cerebellum**, in the hind-brain, gives **precision to voluntary actions** and keeps the **posture and balance** of the body. Walking in a straight line, riding a bicycle and picking up a pencil all need it.\n" +
        "- **Protection:** the brain sits inside a bony box, the **skull**. Inside the box it is held in a **fluid-filled balloon** that absorbs shocks. The **vertebral column** (backbone) protects the spinal cord.",
      table: {
        columns: ["Part", "Region", "What it controls"],
        rows: [
          { cells: ["Cerebrum", "Fore-brain", "Thinking, the senses of sight, smell and hearing, and voluntary actions"] },
          { cells: ["Cerebellum", "Hind-brain", "Posture and balance of the body, and precise voluntary actions"], pyqExampleId: "b3fbe059-9ef2-4034-a4ad-12e316fd1612", noteAmber: "Board 2023 MCQ: cerebellum, not cerebrum or mid-brain." },
          { cells: ["Medulla", "Hind-brain", "Involuntary actions such as blood pressure, salivation and vomiting"] },
          { cells: ["Spinal cord", "Runs down inside the backbone", "Reflex actions, and carries messages to and from the brain"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the three main regions of the brain.", answer: "Fore-brain, mid-brain and hind-brain" },
        { prompt: "Which part of the brain is the main thinking part?", answer: "The fore-brain (cerebrum)" },
        { prompt: "What protects the spinal cord?", answer: "The vertebral column, or backbone" },
      ],
      pyqExampleId: "fcf2e295-a6a6-4232-8124-d929e89b01be",
      traps: [
        {
          title: "Cerebrum for cerebellum",
          body: "The names look alike. Balance and precise movement belong to the cerebellum in the hind-brain. The cerebrum in the fore-brain is for thinking.",
        },
        {
          title: "Forgetting the fluid",
          body: "The skull is not the only protection. The brain also floats in a fluid-filled balloon that absorbs shocks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtsco-automatic-actions",
      name: "Involuntary actions and the medulla",
      intuition:
        "You never decide to make saliva at the smell of food or to keep your blood pressure steady. Such actions go on without thinking, and the brain still controls them, mostly from its hind part.",
      definition:
        "- **Voluntary actions** happen when we decide to do them, such as writing or talking. The fore-brain orders them.\n" +
        "- **Involuntary actions** happen without our thinking. Many are controlled by the **mid-brain and hind-brain**.\n" +
        "- **Blood pressure, salivation and vomiting** are controlled by the **medulla** in the hind-brain.\n" +
        "- In an \"explain with an example\" answer, name the part (medulla, hind-brain) and give at least one of these actions.",
      table: {
        columns: ["Point", "Voluntary action", "Involuntary action"],
        rows: [
          { cells: ["Thinking needed", "Yes, we decide to do it", "No, it goes on by itself"] },
          { cells: ["Controlled by", "Fore-brain, made precise by the cerebellum", "Mid-brain and hind-brain, mainly the medulla"] },
          { cells: ["Examples", "Writing, talking, picking up a book", "Blood pressure, salivation, vomiting"] },
        ],
      },
      practiceSet: [
        { prompt: "Is salivation a voluntary or an involuntary action?", answer: "Involuntary: it happens without our thinking" },
        { prompt: "In which region of the brain is the medulla?", answer: "The hind-brain" },
        { prompt: "Which part of the brain orders voluntary actions such as writing?", answer: "The fore-brain" },
      ],
      pyqExampleId: "fac88c78-ff97-4e22-b626-7d29bd79f5b6",
      traps: [
        {
          title: "Giving the cerebellum for blood pressure",
          body: "Both parts are in the hind-brain, but blood pressure, salivation and vomiting are the medulla's work. The cerebellum handles balance.",
        },
        {
          title: "An example with no part named",
          body: "\"Vomiting is involuntary\" answers only half. Write that the medulla of the hind-brain controls it.",
        },
      ],
    },
  ],
};
