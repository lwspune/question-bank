import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_CO_NERVOUS_NOTE: SubtopicNote = {
  subtopicName: "Nervous System and Neurons",
  title: "The Neuron and the Synapse",
  oneLineDefinition:
    "A neuron takes in a message at its dendrites, sends it as an electrical impulse through the cell body and down the axon, and hands it to the next cell as a chemical across a small gap called the synapse.",
  whyItMatters:
    "5 questions, at least one every year from 2024 to 2026. The neuron diagram was a written answer in 2024 and 2026, the synapse was an MCQ in 2024 and 2026, and 2025 asked what kind of reaction happens at the synapse. Learn the four labels and the one word for the gap.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtsco-neuron-parts",
      name: "Parts of a nerve cell",
      intuition:
        "A nerve cell is shaped like a tree pulled out of the ground: many short roots (dendrites) at one end, a thick trunk (the cell body), a very long stem (the axon) and a few small branches at the far end (the nerve endings).",
      definition:
        "- The **neuron** or **nerve cell** is the basic unit of the nervous system.\n" +
        "- **Dendrites** are short, branched fibres. Their tips pick up the message.\n" +
        "- The **cell body** holds the **nucleus** and most of the cytoplasm.\n" +
        "- The **axon** is one long fibre. It carries the impulse away from the cell body.\n" +
        "- The **nerve endings** at the end of the axon pass the message on to the next cell.\n" +
        "- In the diagram, draw an arrow from the dendrites towards the nerve endings to show the direction of the impulse, and write each label on a straight line drawn to its part.",
      table: {
        columns: ["Label on the diagram", "What it looks like", "Its job"],
        rows: [
          { cells: ["Dendrites", "Many short branches at one end", "Receive the message"] },
          { cells: ["Cell body", "Rounded part with the nucleus", "Keeps the cell alive and passes the impulse on to the axon"] },
          { cells: ["Nucleus", "Dark dot inside the cell body", "Controls the cell"] },
          { cells: ["Axon", "One long fibre", "Carries the impulse away from the cell body"] },
          { cells: ["Nerve endings", "Small branches at the far end of the axon", "Pass the message to the next neuron, muscle or gland"] },
        ],
      },
      practiceSet: [
        { prompt: "Which part of a nerve cell carries the impulse away from the cell body?", answer: "The axon" },
        { prompt: "In which part of a neuron is the nucleus found?", answer: "In the cell body" },
        { prompt: "Which part of a neuron first picks up a message?", answer: "The tips of the dendrites" },
      ],
      pyqExampleId: "3394f301-79a3-4785-90cd-8afcae4b59fa",
      traps: [
        {
          title: "A neuron drawn with no labels",
          body: "A \"neat labelled diagram\" gets its marks from the labels. Name at least the dendrites, cell body with nucleus, axon and nerve endings.",
        },
        {
          title: "Axon and dendrite mixed up",
          body: "Dendrites are many and short and bring the message IN. The axon is single and long and takes the message OUT.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtsco-synapse",
      name: "How the message crosses the synapse",
      intuition:
        "Two neurons do not touch. The message travels along each neuron as electricity, but at the gap it has to change form, like a runner in a relay race passing a baton across a short space.",
      definition:
        "- The tiny gap between the nerve ending of one neuron and the dendrite of the next is the **synapse**.\n" +
        "- Inside a neuron the message moves as an **electrical impulse**.\n" +
        "- When the impulse reaches the end of the axon, it makes the nerve ending release **chemicals**.\n" +
        "- The chemicals cross the synapse and start a new electrical impulse in the dendrite of the next neuron.\n" +
        "- So the change at the synapse is a **chemical** one: electrical, then chemical, then electrical again.\n" +
        "- The chemicals are released only at the axon end, so the message always moves in one direction.\n" +
        "- A similar junction carries the message from a neuron to a muscle cell or a gland.",
      formula: {
        label: "Form of the message along the way",
        latex: "\\text{Electrical (neuron 1)} \\rightarrow \\text{Chemical (synapse)} \\rightarrow \\text{Electrical (neuron 2)}",
      },
      authoredExample: {
        prompt: "A heat receptor in your finger sends a message to the spinal cord through two neurons. Trace the message and give its form at each stage.",
        steps: [
          "The dendrite tips of the first neuron pick up the message and an electrical impulse starts.",
          "The impulse runs through the cell body and along the axon of the first neuron. It is electrical.",
          "At the nerve ending the impulse releases chemicals. These cross the synapse. Here the message is chemical.",
          "The chemicals start a new electrical impulse in the dendrite of the second neuron, which carries it on.",
        ],
        answer: "Electrical in the first neuron, chemical across the synapse, electrical again in the second neuron",
      },
      selfCheckExample: {
        prompt: "Why can a message never pass from the dendrite of a neuron back to the axon of the neuron before it?",
        steps: [
          "To cross a synapse the message needs chemicals.",
          "Only the nerve endings at the axon end release these chemicals; dendrites do not.",
        ],
        answer: "The chemicals that cross the synapse come only from the axon end, so the message moves one way only",
      },
      practiceSet: [
        { prompt: "What is the gap between two neurons called?", answer: "The synapse" },
        { prompt: "In what form does a message move along the axon?", answer: "As an electrical impulse" },
        { prompt: "What does the nerve ending release when an impulse reaches it?", answer: "Chemicals" },
      ],
      pyqExampleId: "1747789e-99a2-4fff-96ce-d60fc6bc1624",
      traps: [
        {
          title: "Dendrite or axon as the gap",
          body: "The MCQ offers dendrite, synapse, axon and impulse for the gap. Dendrite and axon are parts of a neuron and an impulse is the message itself. Only the synapse is a gap.",
        },
        {
          title: "Calling the synapse electrical",
          body: "The impulse is electrical inside a neuron, but it crosses the synapse as chemicals. A one-word answer for the synapse is \"chemical\".",
        },
      ],
    },
  ],
};
