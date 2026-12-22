import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_CO_NEURONS_NOTE: SubtopicNote = {
  subtopicName: "Nervous System and Neurons",
  title: "The Nervous System, Neurons and the Spinal Cord",
  oneLineDefinition:
    "The nervous system is made of nerve cells (neurons) that carry messages as electrical impulses, from dendrite to cell body to axon and across a synapse; the brain and spinal cord form its central part.",
  whyItMatters:
    "2 questions, both MCQs: the longest cell of the human body (2024) and what an injury to the spinal cord can cause (2025). Learn the parts of a neuron in order and the job of the spinal cord.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsco-neuron",
      name: "The neuron and how an impulse travels",
      intuition:
        "A message from your toe to your brain travels like a relay race. Each runner is a nerve cell. It picks up the message at one end, runs it along its long body as an electric signal, and at the far end hands it on as a chemical to the next runner.",
      definition:
        "- The **neuron** (nerve cell) is the unit of the nervous system. It is the **longest cell** in the human body; its axon can be very long.\n" +
        "- **Parts:** **dendrites** (short branches that pick up the message), the **cell body** (with the nucleus) and the **axon** (a long fibre that carries the message away), ending in **nerve endings**.\n" +
        "- **Receptors** in the sense organs pick up a change round us, the **stimulus** (for example taste receptors on the tongue, smell receptors in the nose).\n" +
        "- **How the message travels:** at the tip of a dendrite a chemical reaction starts an **electrical impulse**. It goes from the **dendrite to the cell body**, then **along the axon** to its end.\n" +
        "- At the end of the axon the impulse releases **chemicals**, which cross a tiny gap, the **synapse**, and start a new impulse in the next neuron.\n" +
        "- Finally the impulse reaches a **muscle or gland** (the effector), which acts.",
      table: {
        columns: ["Part", "Its job"],
        rows: [
          { cells: ["Dendrite", "Picks up the message"] },
          { cells: ["Cell body", "Holds the nucleus; the impulse passes through it"] },
          { cells: ["Axon", "Carries the impulse away from the cell body"] },
          { cells: ["Synapse", "The gap where chemicals pass the message on"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the gap between two neurons called?", answer: "A synapse" },
        { prompt: "In which order does an impulse pass through the parts of a neuron?", answer: "Dendrite, then cell body, then axon" },
        { prompt: "What carries the message across the synapse?", answer: "Chemicals released at the end of the axon" },
      ],
      pyqExampleId: "34529760-84ed-49d5-857b-af635cd8bd97",
      traps: [
        {
          title: "The impulse runs from axon to dendrite",
          body: "Inside a neuron the impulse always goes dendrite, cell body, axon. At the synapse it passes from the axon of one neuron to the dendrite of the next.",
        },
        {
          title: "Muscle cell called the longest",
          body: "The longest cell of the human body is the nerve cell (neuron), because of its long axon.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsco-spinal-cord",
      name: "Central and peripheral nervous system; the spinal cord",
      intuition:
        "Think of the spinal cord as the main cable between the brain and the body. Cut a cable and every light beyond the cut goes dark. Injure the spinal cord and the parts below the injury can no longer move or feel.",
      definition:
        "- The **central nervous system (CNS)** is the **brain** and the **spinal cord**. It receives information from all parts of the body and joins it up.\n" +
        "- The **peripheral nervous system** is the nerves that link the CNS to the rest of the body: **cranial nerves** from the brain and **spinal nerves** from the spinal cord.\n" +
        "- The **spinal cord** carries messages **between the brain and the body**, and it handles many **reflex actions** by itself.\n" +
        "- It is protected by the **vertebral column** (backbone).\n" +
        "- If the spinal cord is **injured**, messages cannot pass beyond the injury, so the parts below it lose movement and feeling: **paralysis**.",
      table: {
        columns: ["Part", "Made of", "Job"],
        rows: [
          { cells: ["Central nervous system", "Brain and spinal cord", "Takes in information and decides the response"] },
          { cells: ["Peripheral nervous system", "Cranial and spinal nerves", "Links the brain and spinal cord with the body"] },
        ],
      },
      practiceSet: [
        { prompt: "Which two organs make up the central nervous system?", answer: "The brain and the spinal cord" },
        { prompt: "What protects the spinal cord?", answer: "The vertebral column (backbone)" },
        { prompt: "Nerves that come out of the spinal cord are called what?", answer: "Spinal nerves" },
      ],
      pyqExampleId: "260fd431-035f-4fc4-9047-9befcbe845b8",
      traps: [
        {
          title: "Goitre or diabetes from a spinal injury",
          body: "Goitre, dwarfism and diabetes are hormone problems. A spinal cord injury cuts the nerve path and can cause paralysis.",
        },
      ],
    },
  ],
};
