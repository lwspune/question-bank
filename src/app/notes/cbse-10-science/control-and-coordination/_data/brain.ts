import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_CO_BRAIN_NOTE: SubtopicNote = {
  subtopicName: "Human Brain and Protection of Nervous Tissue",
  title: "The Human Brain and How It Is Protected",
  oneLineDefinition:
    "The brain has three parts: the forebrain thinks, senses and runs voluntary actions; the hind-brain's cerebellum keeps balance and precision and its medulla runs involuntary actions; the skull, a fluid cushion and the backbone protect the brain and spinal cord.",
  whyItMatters:
    "26 questions, twenty-four of them from the board papers. The parts of the brain were asked every year from 2023 to 2026, mostly as which part does what: thinking, hunger, posture and balance, riding a bicycle, blood pressure, salivation and vomiting. The board also asks how the brain and spinal cord are protected, and what the central and peripheral nervous systems are made of.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctsco-brain-parts",
      name: "Parts of the brain and their functions",
      intuition:
        "Think of the brain as a company: the forebrain is the head office that thinks and decides, the cerebellum is the coach that makes every movement smooth and balanced, and the medulla is the night staff that keeps the heart and breathing running without being asked.",
      definition:
        "- The brain has three major parts: the **fore-brain**, the **mid-brain** and the **hind-brain**.\n" +
        "- The **fore-brain** is the main **thinking** part. It has areas that receive impulses from the receptors for **hearing, smell and sight**, association areas that put this information together with stored memory, and areas that control **voluntary actions**. A centre for **hunger** is also in the fore-brain (the hypothalamus).\n" +
        "- The **mid-brain** and **hind-brain** control many **involuntary actions**.\n" +
        "- In the hind-brain, the **medulla** controls **blood pressure, salivation and vomiting**, and the **cerebellum** controls the **precision of voluntary actions** and the **posture and balance** of the body (walking in a straight line, riding a bicycle, picking up a pencil). The **pons** is also part of the hind-brain.",
      table: {
        columns: ["Part", "Region", "Controls"],
        rows: [
          { cells: ["Cerebrum", "Fore-brain", "Thinking, intelligence, memory; sight, hearing and smell; voluntary actions such as writing and talking"] },
          {
            cells: ["Hypothalamus", "Fore-brain", "Hunger"],
            noteAmber: "Board 2025: hunger is controlled by the fore-brain, not the hind-brain.",
            pyqExampleId: "3b830b27-d8b5-4e2e-b06b-d6d3e78f64dd",
          },
          { cells: ["Cerebellum", "Hind-brain", "Posture and balance, precision of voluntary actions: walking straight, riding a bicycle, picking up a pencil"] },
          {
            cells: ["Medulla", "Hind-brain", "Involuntary actions: blood pressure, salivation, vomiting"],
            pyqExampleId: "83e042dc-0794-45dc-9023-447ea7055692",
          },
          { cells: ["Pons", "Hind-brain", "Involuntary actions (with the medulla)"] },
          { cells: ["Mid-brain", "Mid-brain", "Involuntary actions"] },
        ],
      },
      practiceSet: [
        { prompt: "Which part of the brain maintains the posture and balance of the body?", answer: "Cerebellum" },
        { prompt: "Name the part of the brain that controls blood pressure and vomiting.", answer: "Medulla, in the hind-brain" },
        { prompt: "Which part of the brain is the main thinking part?", answer: "Fore-brain (cerebrum)" },
        { prompt: "Chewing food and salivating at the sight of food: which is voluntary?", answer: "Chewing (fore-brain); salivation is involuntary (medulla)" },
      ],
      pyqExampleId: "3e7b9ad7-0343-4d55-86aa-f14d85c8cfbd",
      traps: [
        {
          title: "Putting the cerebellum in the mid-brain",
          body: "The cerebellum is in the hind-brain. The board's wrong option pairs cerebellum with mid-brain (2026).",
        },
        {
          title: "Cerebellum vs medulla",
          body: "Balance and precise movement: cerebellum. Blood pressure, salivation, vomiting: medulla. Both are in the hind-brain.",
        },
        {
          title: "Statement that the cerebellum does not control balance",
          body: "False. The board's correct set of statements left that one out (2026).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsco-cns-protection",
      name: "Central and peripheral nervous systems, and their protection",
      intuition:
        "The brain and spinal cord are soft and precious, so they sit in bone: the brain in the skull, floating in fluid that absorbs knocks, and the spinal cord inside the backbone. The nerves that branch out from them reach every part of the body.",
      definition:
        "- The **central nervous system (CNS)** is the **brain** and the **spinal cord**. They receive information from all parts of the body and integrate it.\n" +
        "- The **peripheral nervous system (PNS)** is the **cranial nerves**, arising from the brain, and the **spinal nerves**, arising from the spinal cord. It links the CNS with all parts of the body, so that, for example, our nervous system can communicate with the muscles when we write or talk.\n" +
        "- The **brain** sits inside a **bony box, the skull**, inside a **fluid-filled balloon** that gives further **shock absorption**.\n" +
        "- The **spinal cord** is protected by the **vertebral column (backbone)**.",
      table: {
        columns: ["System", "Made of", "Protected by"],
        rows: [
          { cells: ["Central nervous system", "Brain and spinal cord", "Skull and fluid (brain); vertebral column (spinal cord)"] },
          {
            cells: ["Peripheral nervous system", "Cranial nerves and spinal nerves", "Not enclosed in bone"],
            noteAmber: "Board 2025: both statements true, but the PNS does not explain why we can write or talk.",
            pyqExampleId: "aa6b809d-da58-44e9-852f-560a4889b02c",
          },
        ],
      },
      practiceSet: [
        { prompt: "List the two parts of the central nervous system.", answer: "Brain and spinal cord" },
        { prompt: "How is the brain protected from mechanical shocks?", answer: "It sits in the skull, inside a fluid-filled balloon that absorbs shocks" },
        { prompt: "What protects the spinal cord?", answer: "The vertebral column (backbone)" },
      ],
      pyqExampleId: "fb61737d-b3a8-4edb-a814-788f88490bc4",
      traps: [
        {
          title: "Only naming the skull",
          body: "The fluid around the brain is the second part of the answer: it absorbs shocks.",
        },
        {
          title: "Putting the spinal cord in the PNS",
          body: "The spinal cord is central; the spinal nerves that leave it are peripheral.",
        },
      ],
    },
  ],
};
