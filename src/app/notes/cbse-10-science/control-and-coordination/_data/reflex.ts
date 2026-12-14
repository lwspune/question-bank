import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_CO_REFLEX_NOTE: SubtopicNote = {
  subtopicName: "Reflex Action",
  title: "Reflex Action and the Reflex Arc",
  oneLineDefinition:
    "A reflex action is a sudden, automatic response to a stimulus, made without thinking; its path, the reflex arc, runs from receptor to sensory neuron to relay neuron in the spinal cord to motor neuron to effector.",
  whyItMatters:
    "17 questions, thirteen of them from the board papers. The reflex arc was asked every year from 2023 to 2026, as a flow chart (touching a hot object, sneezing, dust in the nose), as a labelled diagram, and as the question of why reflex arcs evolved. The board also asks how reflex, involuntary and voluntary actions differ.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctsco-reflex-arc",
      name: "The reflex arc",
      intuition:
        "Pulling your hand off a flame cannot wait for the brain to think it over. So the spinal cord short-circuits the message: the warning comes in on one nerve and the order to move goes straight out on another, while the brain is told only afterwards.",
      definition:
        "- A **reflex action** is a sudden response to a stimulus in the environment, made **without thinking** and without our control (pulling the hand from a flame, sneezing, blinking, salivating at the sight of food).\n" +
        "- The **reflex arc** is the pathway: **receptor** (detects the stimulus) to **sensory neuron** (carries the impulse in) to **relay neuron** in the **spinal cord** (connects) to **motor neuron** (carries the order out) to **effector** (the muscle or gland that responds).\n" +
        "- Reflex arcs are formed in the **spinal cord**, where the input nerves meet the output nerves; **most reflex actions are controlled by the spinal cord**.\n" +
        "- The information also goes on to the **brain**, which becomes aware of what happened and can remember it, though it does not make the reflex happen.\n" +
        "- **Why reflex arcs evolved:** the thinking process of the brain is **not fast enough** for dangers; in many animals there is little or no network for complex thinking, so reflex arcs work as efficient, quick responses.\n" +
        "- A **spinal cord injury** disrupts the signals coming from the receptors and the orders going to the muscles below the injury.",
      formula: {
        label: "Reflex arc",
        latex: "\\text{Stimulus} \\rightarrow \\text{Receptor} \\rightarrow \\text{Sensory neuron} \\rightarrow \\text{Relay neuron (spinal cord)} \\rightarrow \\text{Motor neuron} \\rightarrow \\text{Effector} \\rightarrow \\text{Response}",
      },
      authoredExample: {
        prompt: "Trace the sequence of events when you suddenly touch a hot object.",
        steps: [
          "Heat receptors in the skin of the hand detect the stimulus.",
          "A sensory neuron carries the impulse to the spinal cord.",
          "A relay neuron in the spinal cord passes it to a motor neuron.",
          "The motor neuron carries the impulse to the muscles of the arm (the effector), which contract and pull the hand away.",
        ],
        answer: "Receptor in skin, sensory neuron, relay neuron, motor neuron, arm muscle",
      },
      selfCheckExample: {
        prompt: "What is the role of the relay neuron in a reflex arc?",
        steps: [
          "It sits in the spinal cord.",
          "It links the sensory neuron to the motor neuron.",
        ],
        answer: "It connects the sensory neuron to the motor neuron in the spinal cord",
      },
      practiceSet: [
        { prompt: "Where are reflex arcs formed in the human body?", answer: "In the spinal cord" },
        { prompt: "Why have reflex arcs evolved in animals?", answer: "Thinking in the brain is too slow for sudden danger, so reflex arcs give a quick response" },
        { prompt: "What is the role of the brain in a reflex action?", answer: "It receives the information and becomes aware of it, but the action is completed by the spinal cord" },
      ],
      pyqExampleId: "26de264f-72d6-4893-bf8a-65bc50bd5095",
      traps: [
        {
          title: "Motor neuron before sensory neuron",
          body: "The order is always sensory, relay, motor. The board's wrong options shuffle exactly these three (2024).",
        },
        {
          title: "Saying the brain makes the reflex",
          body: "The spinal cord completes the reflex; the brain only receives the information.",
        },
        {
          title: "Leaving out the relay neuron",
          body: "A flow chart without the relay neuron in the spinal cord loses a step.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsco-action-types",
      name: "Voluntary, involuntary and reflex actions",
      intuition:
        "Some actions you decide on, some your body runs in the background, and some are emergency reflexes. They differ in who is in charge and how fast they happen.",
      definition:
        "- **Voluntary actions** are under our control and done by will, like writing, talking or walking. They are controlled by the **forebrain** (with the cerebellum for precision).\n" +
        "- **Involuntary actions** happen without our will but are not sudden responses to a stimulus, like the heartbeat, breathing and blood pressure. Many are controlled by the **mid-brain and hind-brain** (the medulla).\n" +
        "- **Reflex actions** are sudden, automatic responses to a stimulus, mostly controlled by the **spinal cord**.",
      table: {
        columns: ["Action", "Under our will?", "Controlled by", "Example"],
        rows: [
          { cells: ["Voluntary", "Yes", "Forebrain", "Writing, walking, chewing food"] },
          { cells: ["Involuntary", "No", "Mid-brain and hind-brain (medulla)", "Heartbeat, blood pressure, salivation"] },
          {
            cells: ["Reflex", "No, and sudden", "Spinal cord", "Pulling the hand from a flame, sneezing"],
            noteAmber: "Walking is voluntary; a reflex has no decision in it at all.",
          },
        ],
      },
      practiceSet: [
        { prompt: "What is the difference between a reflex action and walking?", answer: "A reflex is sudden and automatic, controlled by the spinal cord; walking is voluntary and controlled by the brain" },
        { prompt: "Is the regular beating of the heart voluntary or involuntary?", answer: "Involuntary" },
        { prompt: "Which part of the brain controls voluntary actions?", answer: "The forebrain" },
      ],
      pyqExampleId: "b0be1aa1-6064-4d64-8c17-2120a9b00d30",
      traps: [
        {
          title: "Treating every involuntary action as a reflex",
          body: "The heartbeat is involuntary but not a reflex: it is not a sudden response to a stimulus.",
        },
      ],
    },
  ],
};
