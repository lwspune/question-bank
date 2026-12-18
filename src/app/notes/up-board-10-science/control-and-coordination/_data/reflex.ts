import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_CO_REFLEX_NOTE: SubtopicNote = {
  subtopicName: "Reflex Action",
  title: "Reflex Action and the Reflex Arc",
  oneLineDefinition:
    "A reflex action is a quick, automatic response to a stimulus, run by the spinal cord through a reflex arc before the brain has time to think.",
  whyItMatters:
    "2 questions, both 2025: a short note on reflex action and a long answer describing it with a diagram. The marks sit on the five steps of the reflex arc in the right order.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "utsco-reflex",
      name: "Reflex action and the reflex arc",
      intuition:
        "If you touch a hot pan, waiting for the brain to think it over would cost you a burn. So the spinal cord makes the decision on the spot and pulls the hand away; the brain is told a moment later.",
      definition:
        "- **Reflex action:** a sudden, automatic, involuntary response to a stimulus, without conscious thinking.\n" +
        "- **Examples:** pulling the hand away from a hot object or a pin, blinking when something comes near the eye, the knee-jerk, the mouth watering at the sight of tasty food.\n" +
        "- **Reflex arc:** the path of the impulse in a reflex action. It is formed in the **spinal cord**, so the response is very quick and protects the body. The information also goes on to the brain.\n" +
        "- The diagram shows the skin receptor, sensory neuron entering the spinal cord, relay neuron, motor neuron leaving it, and the muscle.",
      table: {
        columns: ["Step", "Part", "Job"],
        rows: [
          { cells: ["1", "Receptor (in the skin)", "Detects the stimulus (heat)"] },
          { cells: ["2", "Sensory neuron", "Carries the impulse to the spinal cord"] },
          { cells: ["3", "Relay neuron (spinal cord)", "Passes it from sensory to motor neuron"] },
          { cells: ["4", "Motor neuron", "Carries the order to the muscle"] },
          { cells: ["5", "Effector (muscle)", "Contracts and pulls the hand away"] },
        ],
      },
      practiceSet: [
        { prompt: "Which part of the nervous system controls a reflex action?", answer: "The spinal cord" },
        { prompt: "Give two examples of reflex actions.", answer: "Pulling the hand from a hot object; blinking when something comes near the eye" },
        { prompt: "Which neuron carries the impulse from the spinal cord to the muscle?", answer: "The motor neuron" },
      ],
      pyqExampleId: "b605b75f-fa57-4678-bc41-012310910989",
      traps: [
        {
          title: "Sensory and motor swapped",
          body: "SENSORY neurons carry the message IN to the spinal cord; MOTOR neurons carry the order OUT to the muscle.",
        },
        {
          title: "The brain as the controller",
          body: "A reflex is run by the SPINAL CORD; the brain only learns of it afterwards.",
        },
      ],
    },
  ],
};
