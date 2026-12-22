import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_CO_REFLEX_NOTE: SubtopicNote = {
  subtopicName: "Reflex Action",
  title: "Reflex Action and the Reflex Arc",
  oneLineDefinition:
    "A reflex is a quick action the body makes before we can think about it; the impulse takes a short route called the reflex arc, through the receptor, a sensory neuron, the spinal cord, a motor neuron and the effector.",
  whyItMatters:
    "2 questions, both one-mark MCQs. In 2023 the paper asked the correct order of the path an impulse takes in a reflex, and in 2024 it asked which action in a list is a reflex action.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktsco-reflex-arc",
      name: "Reflex action and the path of the reflex arc",
      intuition:
        "If you had to think \"this pan is hot, it will burn me, I must move\", your fingers would be burnt first. A reflex skips the thinking: the message turns round in the spinal cord and the hand is already moving away.",
      definition:
        "- A **reflex action** is a sudden response to a stimulus that happens **without thinking** and without our control. Examples: pulling the hand back from a flame or a hot pan, the mouth watering at the sight of food we like, the pupil of the eye changing size.\n" +
        "- The path the impulse takes is the **reflex arc**. Nerves from all over the body meet in a bundle in the **spinal cord**, so reflex arcs are formed **in the spinal cord** itself. The information also goes on to the brain.\n" +
        "- Reflex arcs give a **quick response**, because thinking in the brain takes too long in an emergency.\n" +
        "- **Voluntary actions** are thought out and decided by the brain: writing, talking, moving a chair, clapping at the end of a programme. They are not reflexes.\n" +
        "- The arc always starts at the **receptor** and ends at the **effector** (a muscle or a gland).",
      table: {
        columns: ["Step", "Part", "What it does"],
        rows: [
          { cells: ["1", "Receptor (for example, in the skin)", "Detects the stimulus, such as heat"] },
          { cells: ["2", "Sensory neuron", "Carries the impulse from the receptor to the spinal cord"] },
          {
            cells: ["3", "Relay neuron in the spinal cord", "Passes the impulse on to the motor neuron"],
            noteAmber: "Board 2023 asked the correct order of this path.",
          },
          { cells: ["4", "Motor neuron", "Carries the instruction from the spinal cord to the effector"] },
          { cells: ["5", "Effector (muscle or gland)", "Acts, for example the arm muscle pulls the hand away"] },
        ],
      },
      practiceSet: [
        { prompt: "Where in the body are reflex arcs formed?", answer: "In the spinal cord" },
        { prompt: "Put in order: motor neuron, receptor, effector, sensory neuron, relay neuron.", answer: "Receptor, sensory neuron, relay neuron, motor neuron, effector" },
        { prompt: "Is writing a letter a reflex action or a voluntary action?", answer: "A voluntary action, because it is thought out" },
      ],
      pyqExampleId: "89ad0783-8633-4483-a822-d69b08ec0e4a",
      traps: [
        {
          title: "Arc started at the effector",
          body: "The path starts where the stimulus is felt (the receptor) and ends at the muscle that acts (the effector). An option that begins with the effector is reversed.",
        },
        {
          title: "Voluntary action picked as a reflex",
          body: "Moving a chair or clapping is decided first, so it is voluntary. A reflex is the sudden one, like pulling the hand off a hot pan.",
        },
        {
          title: "Sensory and motor neurons swapped",
          body: "The sensory neuron brings the message in to the spinal cord; the motor neuron takes the order out to the muscle.",
        },
      ],
    },
  ],
};
