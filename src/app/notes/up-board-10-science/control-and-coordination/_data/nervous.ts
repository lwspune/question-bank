import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_CO_NERVOUS_NOTE: SubtopicNote = {
  subtopicName: "Nervous System and Neurons",
  title: "Neurons and the Synapse",
  oneLineDefinition:
    "The neuron is the unit of the nervous system: dendrites pick up a message, it runs as an electrical impulse to the axon's end, and chemicals carry it across the synapse to the next cell.",
  whyItMatters:
    "3 questions: draw a neuron and describe its function (2026), a note on the synapse (2025) and an MCQ naming the gap between two neurons (2026). The neuron diagram is a frequent long answer, so learn its four labels.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "utsco-neuron",
      name: "Structure and working of a neuron",
      intuition:
        "A neuron is a living wire with an antenna at one end and a transmitter at the other. The message runs along it as electricity, then jumps the small gap to the next neuron as a puff of chemicals.",
      definition:
        "- **Neuron (nerve cell):** the structural and functional unit of the nervous system.\n" +
        "- Information picked up at the **dendrite** tips sets off a chemical reaction that creates an **electrical impulse**. It travels from the dendrite to the cell body and along the **axon** to its end.\n" +
        "- At the axon end the impulse releases **chemicals**, which cross the gap (the **synapse**) and start a similar impulse in the dendrite of the next neuron, or in a muscle or gland cell.\n" +
        "- The chemicals come only from the axon end, so the impulse travels in **one direction**.\n" +
        "- The diagram labels the dendrites, cell body with nucleus, axon, nerve endings and synapse, with an arrow from dendrite to axon end.",
      table: {
        columns: ["Part", "Job"],
        rows: [
          { cells: ["Dendrites", "Short branches that receive information"] },
          { cells: ["Cell body (cyton)", "Contains the nucleus"] },
          { cells: ["Axon", "Long fibre that carries the impulse away from the cell body"] },
          { cells: ["Nerve endings", "Release chemicals at the axon's end"] },
          { cells: ["Synapse", "Gap between one neuron's nerve ending and the next neuron's dendrite"] },
        ],
      },
      practiceSet: [
        { prompt: "Which part of a neuron receives information?", answer: "The dendrites" },
        { prompt: "How does the impulse cross a synapse?", answer: "Chemicals released at the axon end cross the gap" },
        { prompt: "Why does a nerve impulse travel only one way?", answer: "The chemicals are released only from the axon end" },
      ],
      pyqExampleId: "d30f0866-388e-4e14-a051-92c1d0a17bba",
      traps: [
        {
          title: "Impulse running backwards",
          body: "The impulse goes dendrite → cell body → axon → nerve ending. Draw the arrow that way in the diagram.",
        },
        {
          title: "Synapse as a part of the neuron",
          body: "The synapse is a GAP between two neurons, not a fibre of one neuron.",
        },
      ],
    },
  ],
};
