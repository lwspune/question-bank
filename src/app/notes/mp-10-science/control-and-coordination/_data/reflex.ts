import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_CO_REFLEX_NOTE: SubtopicNote = {
  subtopicName: "Reflex Action",
  title: "Reflex Action and the Reflex Arc",
  oneLineDefinition:
    "A reflex action is a quick response we make without thinking, and its message takes a short path called the reflex arc that runs through the spinal cord.",
  whyItMatters:
    "2 questions, both written answers set as an OR: the reflex arc with a diagram and two of its parts (2024), and what a reflex action is with two examples (2026). Learn one clear definition, two examples and the five steps of the arc in order.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtsco-reflex-action",
      name: "What a reflex action is",
      intuition:
        "A ball flies at your face and your eyes shut before you know it. There was no time to think, and no need to. That is a reflex: the body acts first and the brain is told later.",
      definition:
        "- A **reflex action** is a sudden, automatic response to a stimulus. We do not think about it or decide it.\n" +
        "- It is very fast because the message does not wait for the brain to think. The connection is made in the **spinal cord**.\n" +
        "- It protects the body from harm, such as a burn or something entering the eye.\n" +
        "- A **voluntary action** (writing, walking, lifting a bag) is different: we think and decide first, and the brain sends the order.",
      table: {
        columns: ["Stimulus", "Reflex response"],
        rows: [
          { cells: ["Touching a hot iron or a candle flame", "The hand is pulled back at once"] },
          { cells: ["Something coming close to the eye", "The eyelids blink"] },
          { cells: ["Stepping on a sharp stone", "The foot is lifted quickly"] },
          { cells: ["Bright light falling on the eye", "The pupil becomes smaller"] },
        ],
      },
      practiceSet: [
        { prompt: "Is writing a letter a reflex action or a voluntary action?", answer: "A voluntary action: we think and decide before we write" },
        { prompt: "Which part of the nervous system makes the connection in a reflex action?", answer: "The spinal cord" },
        { prompt: "Why must a reflex action be fast?", answer: "To protect the body before harm is done, faster than the brain can think" },
      ],
      pyqExampleId: "0101d4c1-da8e-43e6-95f0-7d6b4ebb28da",
      traps: [
        {
          title: "Leaving out \"without thinking\"",
          body: "A reflex is defined by being automatic. \"A quick response\" alone is half a definition: add that it happens without our thinking.",
        },
        {
          title: "Giving a voluntary action as an example",
          body: "Running to catch a bus or picking up a pen is decided by the brain, so it is not a reflex. Pick examples that happen on their own, like blinking.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtsco-reflex-arc",
      name: "The path of a reflex arc",
      intuition:
        "The reflex arc is a shortcut. Instead of the message going all the way up to the brain and back, it turns round in the spinal cord, like a U-turn on a road.",
      definition:
        "- The **reflex arc** is the path the message takes in a reflex action.\n" +
        "- **Receptor:** a sense cell (in the skin, for heat) detects the stimulus.\n" +
        "- **Sensory neuron:** carries the message from the receptor to the spinal cord.\n" +
        "- **Relay neuron:** inside the spinal cord, it links the sensory neuron to the motor neuron.\n" +
        "- **Motor neuron:** carries the order out of the spinal cord to the effector.\n" +
        "- **Effector:** the muscle (or gland) that acts, for example the arm muscle pulling the hand away.\n" +
        "- The message also goes on to the brain, so we feel the pain a moment after the hand has moved.\n" +
        "- The diagram shows the spinal cord in cross-section with the sensory neuron coming in, the relay neuron inside, and the motor neuron going out to the muscle. Mark arrows for the direction.",
      formula: {
        label: "Order of the reflex arc",
        latex: "\\text{Receptor} \\rightarrow \\text{Sensory neuron} \\rightarrow \\text{Relay neuron (spinal cord)} \\rightarrow \\text{Motor neuron} \\rightarrow \\text{Effector (muscle)}",
      },
      authoredExample: {
        prompt: "You step on a thorn and your leg jerks up. Name the parts of the reflex arc in order and say what each one does here.",
        steps: [
          "Receptor: pain receptors in the skin of the foot detect the thorn.",
          "Sensory neuron: carries the message from the foot to the spinal cord.",
          "Relay neuron: in the spinal cord, passes the message to the motor neuron.",
          "Motor neuron: carries the order from the spinal cord to the leg muscles.",
          "Effector: the leg muscles contract and lift the foot.",
        ],
        answer: "Receptor in the foot, sensory neuron, relay neuron in the spinal cord, motor neuron, leg muscles",
      },
      selfCheckExample: {
        prompt: "In a reflex arc, which neuron carries the message into the spinal cord and which carries it out?",
        steps: [
          "The neuron that comes from the receptor brings the message in.",
          "The neuron that goes to the muscle takes the order out.",
        ],
        answer: "The sensory neuron carries it in; the motor neuron carries it out",
      },
      practiceSet: [
        { prompt: "Which neuron links the sensory neuron and the motor neuron in the spinal cord?", answer: "The relay neuron" },
        { prompt: "What is the effector in a reflex arc?", answer: "The muscle or gland that carries out the response" },
        { prompt: "Name the first part of a reflex arc.", answer: "The receptor" },
      ],
      pyqExampleId: "ee6d5473-ca89-417e-a1d8-6033b164bdec",
      traps: [
        {
          title: "Sending the reflex to the brain",
          body: "The turn in a reflex arc is made in the SPINAL CORD. The brain is informed, but it does not give the order.",
        },
        {
          title: "Steps out of order",
          body: "Receptor comes first and effector last. A motor neuron drawn before the sensory neuron loses the mark for the path.",
        },
      ],
    },
  ],
};
