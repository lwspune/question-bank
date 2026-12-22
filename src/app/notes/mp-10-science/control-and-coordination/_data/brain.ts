import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_CO_BRAIN_NOTE: SubtopicNote = {
  subtopicName: "Human Brain and Protection of Nervous Tissue",
  title: "The Human Brain and Its Parts",
  oneLineDefinition:
    "The fore-brain thinks and handles the senses, the cerebellum keeps the body balanced, the medulla runs actions we do not control, and the skull with a cushion of fluid protects the brain.",
  whyItMatters:
    "4 questions, from 2023 and 2025. Two one-line answers asked which part of the brain handles thinking and the senses (2023) and smell (2025), a 2025 MCQ asked what the brain is responsible for, and a 2023 written answer wanted three functions of the brain. Learn one job for each part.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtsco-brain-jobs",
      name: "Main parts of the brain and their functions",
      intuition:
        "The brain divides its work. The front part does the thinking and makes sense of what we see and hear. The back part quietly keeps us steady and keeps the body's machinery running even while we sleep.",
      definition:
        "- The brain and the spinal cord form the **central nervous system**. The brain is the main centre that receives messages and decides the response.\n" +
        "- It has three main regions: the **fore-brain**, the **mid-brain** and the **hind-brain**.\n" +
        "- **Fore-brain:** the main thinking part. It takes in messages from the receptors and decides what to do. It also controls **voluntary actions**, such as moving the legs.\n" +
        "- **Cerebellum** (in the hind-brain): keeps the **posture and balance** of the body and makes voluntary movements precise, as in walking straight or riding a bicycle.\n" +
        "- **Medulla** (in the hind-brain): controls **involuntary actions** such as blood pressure, salivation and vomiting.\n" +
        "- Many involuntary actions are controlled by the mid-brain and the hind-brain together.\n" +
        "- **Protection:** the brain sits inside a bony box (the skull) and is wrapped in a balloon filled with fluid, which absorbs shocks. The spinal cord is protected by the backbone (vertebral column).",
      table: {
        columns: ["Part", "Region", "Function", "Everyday example"],
        rows: [
          { cells: ["Fore-brain", "Fore-brain", "Thinking, the senses, voluntary actions", "Working out a sum, deciding to stand up"] },
          { cells: ["Cerebellum", "Hind-brain", "Posture, balance and precise movement", "Picking up a pencil, cycling"] },
          { cells: ["Medulla", "Hind-brain", "Involuntary actions", "Blood pressure, salivation, vomiting"] },
          { cells: ["Skull and fluid", "Around the brain", "Protect the brain from shocks", "Cushions the brain when we bump the head"] },
        ],
      },
      practiceSet: [
        { prompt: "Which part of the brain keeps the posture and balance of the body?", answer: "The cerebellum" },
        { prompt: "Which part of the brain controls vomiting?", answer: "The medulla" },
        { prompt: "How is the brain protected?", answer: "It lies in the bony skull, inside a fluid-filled covering that absorbs shocks" },
      ],
      pyqExampleId: "6abbebbe-82a7-441f-a04b-e6f4fd46f363",
      traps: [
        {
          title: "Cerebellum doing the thinking",
          body: "The cerebellum is in the HIND-brain and looks after balance. Thinking belongs to the FORE-brain.",
        },
        {
          title: "Picking one job in the \"all of the above\" MCQ",
          body: "Thinking, heart-beat control and balance are all done by parts of the brain. When the options list one job each, the answer is \"all of the above\".",
        },
        {
          title: "Three functions all from one part",
          body: "For \"three functions of the brain\", give one from the fore-brain, one from the cerebellum and one from the medulla. Three thinking jobs read as one point.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtsco-forebrain-senses",
      name: "The fore-brain and the senses",
      intuition:
        "Your nose only collects the smell of a frying samosa. It is the fore-brain that tells you what it is, likes it and makes you walk to the kitchen.",
      definition:
        "- Receptors in the sense organs pick up a stimulus and send the message to the brain.\n" +
        "- The **fore-brain** has separate areas for **sight, hearing, smell, taste and touch**. Each area receives messages from its own receptors.\n" +
        "- Smell is picked up by **olfactory receptors** in the nose; the message goes to the smell area of the fore-brain, which makes sense of it.\n" +
        "- Other areas of the fore-brain join this information with what is stored in memory and decide how to respond.\n" +
        "- The fore-brain also holds a separate centre linked with hunger, which tells us when we have eaten enough.",
      table: {
        columns: ["Sense", "Receptor is in", "Message goes to"],
        rows: [
          { cells: ["Smell", "Nose (olfactory receptors)", "Smell area of the fore-brain"] },
          { cells: ["Taste", "Tongue (gustatory receptors)", "Taste area of the fore-brain"] },
          { cells: ["Sight", "Eye", "Sight area of the fore-brain"] },
          { cells: ["Hearing", "Ear", "Hearing area of the fore-brain"] },
        ],
      },
      practiceSet: [
        { prompt: "Which part of the brain is the main thinking part?", answer: "The fore-brain" },
        { prompt: "What are the receptors that detect smell called?", answer: "Olfactory receptors" },
        { prompt: "Which part of the brain makes sense of what we hear?", answer: "The fore-brain (its hearing area)" },
      ],
      pyqExampleId: "7de266b9-b147-4c41-ba06-f9c082ae75cf",
      traps: [
        {
          title: "Saying the nose detects the smell and stopping there",
          body: "The nose only picks the smell up. When the question asks which part of the BRAIN, the answer is the fore-brain.",
        },
        {
          title: "Olfactory and gustatory swapped",
          body: "Olfactory means smell (nose). Gustatory means taste (tongue).",
        },
      ],
    },
  ],
};
