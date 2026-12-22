import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_CO_BRAIN_NOTE: SubtopicNote = {
  subtopicName: "Human Brain and Protection of Nervous Tissue",
  title: "The Human Brain: Its Parts, Their Work and Its Diagram",
  oneLineDefinition:
    "The brain has a fore-brain for thinking and voluntary actions, a mid-brain, and a hind-brain whose cerebellum keeps balance and whose medulla runs involuntary actions; the skull and a fluid cushion protect it.",
  whyItMatters:
    "4 questions, one every year. 2023 and 2025 asked you to draw the brain and label the hypothalamus with the pons (2023) or the medulla (2025). 2024 asked which part controls involuntary actions, thinking, and posture and balance, and 2026 asked the function of the cerebrum, the cerebellum and the medulla.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktsco-brain-functions",
      name: "Parts of the brain and what each controls",
      intuition:
        "Think of the brain as a school. The fore-brain is the staff room where decisions are made. The cerebellum is the sports teacher who keeps everyone steady, and the medulla is the caretaker who keeps the lights and water running without being asked.",
      definition:
        "- The brain and the spinal cord form the **central nervous system**. The brain has three regions: the **fore-brain**, the **mid-brain** and the **hind-brain**.\n" +
        "- **Cerebrum (the main part of the fore-brain):** the main thinking part. It has separate areas for hearing, smell, sight and the other senses, puts this together with what is stored in memory, and controls **voluntary actions**. A centre in the fore-brain also tells us when we have eaten enough.\n" +
        "- **Hypothalamus:** at the base of the fore-brain. It plays an important role in the release of many hormones (for example, it makes the pituitary release growth hormone).\n" +
        "- **Mid-brain and hind-brain** together control many **involuntary actions**.\n" +
        "- **Cerebellum (hind-brain):** keeps the **posture and balance** of the body and makes voluntary actions precise, such as walking in a straight line, riding a bicycle or picking up a pencil.\n" +
        "- **Medulla (hind-brain):** controls involuntary actions such as **blood pressure, salivation and vomiting**.\n" +
        "- **Protection:** the brain sits inside a bony box, the skull, and is held in a **fluid-filled balloon** that absorbs shocks. The **vertebral column (backbone)** protects the spinal cord.",
      table: {
        columns: ["Part", "Region", "Function"],
        rows: [
          {
            cells: ["Cerebrum", "Fore-brain", "Thinking, the senses, memory and voluntary actions"],
            noteAmber: "Board 2024 asked the part for thinking; 2026 asked the function of the cerebrum.",
          },
          { cells: ["Hypothalamus", "Fore-brain (at its base)", "Controls the release of many hormones"] },
          {
            cells: ["Cerebellum", "Hind-brain", "Posture, balance and precise voluntary movements"],
            noteAmber: "Asked in 2024 and 2026.",
          },
          {
            cells: ["Medulla", "Hind-brain", "Involuntary actions: blood pressure, salivation, vomiting"],
            noteAmber: "Asked in 2024 and 2026.",
          },
          { cells: ["Skull and fluid", "Around the brain", "Protect the brain from shocks"] },
        ],
      },
      practiceSet: [
        { prompt: "Which part of the brain controls salivation?", answer: "The medulla" },
        { prompt: "Which part of the brain makes it possible to ride a bicycle in a straight line?", answer: "The cerebellum" },
        { prompt: "What protects the spinal cord?", answer: "The vertebral column (backbone)" },
      ],
      pyqExampleId: "ecbd7914-a9ad-40c7-b4b0-b5afde9399d9",
      traps: [
        {
          title: "Cerebrum and cerebellum mixed up",
          body: "Thinking is the cerebrum's job, in the fore-brain; balance is the cerebellum's, in the hind-brain. The two names look alike, so check the region before you write.",
        },
        {
          title: "Medulla given voluntary work",
          body: "The medulla runs actions we do not decide, like blood pressure and vomiting. Voluntary actions come from the fore-brain.",
        },
        {
          title: "Several functions written for one part only",
          body: "When three parts are named, give one clear function for each. Three lines on the cerebrum earn one mark at most.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktsco-brain-diagram",
      name: "Drawing and labelling the human brain",
      intuition:
        "The brain diagram is worth several marks and it is the same picture each time. Learn where each part sits, top to bottom and front to back, and any two labels the paper asks become easy.",
      definition:
        "- **Fore-brain (cerebrum):** the large, folded part at the top and front.\n" +
        "- **Hypothalamus:** a small region at the base of the fore-brain. The **pituitary gland** hangs just below it.\n" +
        "- **Mid-brain:** the short middle part, below the fore-brain.\n" +
        "- **Hind-brain:** at the back and base. The **cerebellum** is the rounded, ridged part at the back under the cerebrum; the **pons** lies in front of the cerebellum, above the medulla; the **medulla** is the lowest part and goes on down as the **spinal cord**.\n" +
        "- Draw in pencil, keep the label lines straight with no two crossing, and write each name at the end of its line.",
      authoredExample: {
        prompt: "Draw the structure of the human brain and label the cerebellum and the pituitary gland.",
        steps: [
          "Draw the large, folded fore-brain at the top and front.",
          "Draw the mid-brain below it, and the hind-brain at the back and base.",
          "Draw the rounded cerebellum at the back, under the cerebrum, and the medulla below, going down as the spinal cord.",
          "Draw the small pituitary gland hanging below the base of the fore-brain.",
          "Draw straight label lines to the cerebellum and to the pituitary gland and write each name.",
        ],
        answer: "A neat diagram with the cerebellum labelled at the back and the pituitary gland labelled below the fore-brain",
      },
      selfCheckExample: {
        prompt: "On a diagram of the brain, where does the label line for the spinal cord go?",
        steps: [
          "The medulla is the lowest part of the hind-brain.",
          "The spinal cord is the tube that goes on downwards from the medulla.",
        ],
        answer: "To the tube leaving the medulla at the bottom of the brain",
      },
      practiceSet: [
        { prompt: "Which part of the hind-brain joins the spinal cord?", answer: "The medulla" },
        { prompt: "Which gland hangs just below the hypothalamus?", answer: "The pituitary gland" },
        { prompt: "Which part of the hind-brain lies in front of the cerebellum, above the medulla?", answer: "The pons" },
      ],
      pyqExampleId: "26755c79-3161-408c-bcca-e3be888f802e",
      traps: [
        {
          title: "Hypothalamus label put on the pituitary",
          body: "The hypothalamus is part of the brain, at the base of the fore-brain. The pituitary is the gland hanging below it. Point the line at the brain tissue, not the gland.",
        },
        {
          title: "Crossing or missing label lines",
          body: "Marks are for labels the examiner can follow. Use straight lines that do not cross, and name only the parts asked plus the main three regions.",
        },
        {
          title: "Medulla drawn at the top",
          body: "The medulla is the lowest part of the brain and joins the spinal cord. The large part on top is the cerebrum.",
        },
      ],
    },
  ],
};
