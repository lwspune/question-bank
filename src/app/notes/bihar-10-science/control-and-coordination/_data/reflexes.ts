import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_CO_REFLEXES_NOTE: SubtopicNote = {
  subtopicName: "Reflex Action",
  title: "Reflex Action and the Reflex Arc",
  oneLineDefinition:
    "A reflex action is a sudden, automatic response to a stimulus made without thinking, such as pulling the hand off a hot pan; the reflex arc is the nerve path, usually through the spinal cord, that carries it out.",
  whyItMatters:
    "2 questions, both from 2026: an MCQ asking which actions are reflexes, and a written answer on the difference between a reflex action and a reflex arc.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsco-reflex-action",
      name: "What a reflex action is, with examples",
      intuition:
        "A ball flies at your face and your eyes shut before you have even thought \"ball\". That is a reflex. There is no time to think, so the body has a short, ready-made path that acts at once.",
      definition:
        "- A **reflex action** is a **sudden, automatic** response to a **stimulus**, made **without conscious thought**.\n" +
        "- It is **quick**, and it often **protects** the body from harm.\n" +
        "- Many reflexes are controlled by the **spinal cord**, not the thinking part of the brain, so the response comes before the brain has worked out what happened.\n" +
        "- **Examples:** pulling the hand away from a flame or a hot object, **blinking** when something comes near the eye, **sneezing** and **coughing**, the knee jerk, and the **mouth watering** at the sight or smell of food we like.\n" +
        "- Walking, writing and riding a bicycle are **voluntary** actions: we decide to do them.",
      table: {
        columns: ["Reflex action", "Voluntary action"],
        rows: [
          { cells: ["Happens without thinking", "Happens after we decide"] },
          { cells: ["Very quick", "Slower"] },
          { cells: ["Often run by the spinal cord", "Run by the brain"] },
          { cells: ["Blinking, sneezing", "Writing, walking"] },
        ],
      },
      practiceSet: [
        { prompt: "Is coughing when dust enters the throat a reflex or a voluntary action?", answer: "A reflex action" },
        { prompt: "Give one way in which a reflex action protects the body.", answer: "Any one of: pulling the hand off a hot object saves it from burns, blinking keeps dust out of the eye" },
        { prompt: "Is riding a bicycle a reflex action?", answer: "No, it is a voluntary action" },
      ],
      pyqExampleId: "01e05499-2137-487c-8011-91f573063c9c",
      traps: [
        {
          title: "Mouth watering left out",
          body: "Our mouth waters at the sight of food we like without our meaning to, so it is a reflex too. With sneezing and blinking in the list, \"all of these\" is right.",
        },
        {
          title: "Every reflex said to need the brain",
          body: "Many reflexes are completed in the spinal cord. The message also goes on to the brain, but the action has already happened.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsco-reflex-arc",
      name: "The reflex arc, and how it differs from the reflex action",
      intuition:
        "If the reflex action is the event, the reflex arc is the wiring that makes it happen. One is what you see (the hand jumps back), the other is the hidden route the message takes.",
      definition:
        "- The **reflex arc** is the **pathway** of nerves along which the impulse travels in a reflex action.\n" +
        "- Its path: **receptor** (in the skin) \\(\\rightarrow\\) **sensory neuron** \\(\\rightarrow\\) **relay neuron in the spinal cord** \\(\\rightarrow\\) **motor neuron** \\(\\rightarrow\\) **effector** (a muscle).\n" +
        "- Reflex arcs are formed in the **spinal cord**, close to where the information comes in, so the response is fast.\n" +
        "- **Difference in one line:** the reflex action is the **response**; the reflex arc is the **route** that produces it.",
      table: {
        columns: ["Reflex action", "Reflex arc"],
        rows: [
          { cells: ["The response itself", "The nerve pathway that gives the response"] },
          { cells: ["What we see happen", "What happens inside the body"] },
          { cells: ["Example: the hand pulled from a hot pan", "Example: skin, sensory nerve, spinal cord, motor nerve, arm muscle"] },
        ],
      },
      practiceSet: [
        { prompt: "Which neuron carries the impulse from a receptor to the spinal cord in a reflex arc?", answer: "The sensory neuron" },
        { prompt: "What is the effector in the reflex of pulling the hand off a hot pan?", answer: "The arm muscle" },
        { prompt: "Where are most reflex arcs formed?", answer: "In the spinal cord" },
      ],
      pyqExampleId: "1419d7f4-3be9-4edf-9103-02f9f91439be",
      traps: [
        {
          title: "Sensory and motor neurons swapped",
          body: "The sensory neuron brings the message IN from the receptor. The motor neuron takes the order OUT to the muscle.",
        },
        {
          title: "A difference that covers one side",
          body: "\"Distinguish\" needs both sides: say what the reflex action is AND what the reflex arc is, ideally as a table with an example of each.",
        },
      ],
    },
  ],
};
