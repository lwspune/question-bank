import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_CO_NEURONS_NOTE: SubtopicNote = {
  subtopicName: "Nervous System and Neurons",
  title: "The Neuron and How a Nerve Impulse Travels",
  oneLineDefinition:
    "A neuron is a nerve cell, the unit of the nervous system; an impulse runs from its dendrite through the cell body and along the axon, and chemicals carry it across the synapse to the next cell.",
  whyItMatters:
    "1 question: in 2025 the paper asked, in one line, what a neuron is. The same facts (dendrite, axon, synapse) are what you need to explain a reflex arc on the next page.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktsco-neuron-parts",
      name: "The neuron, its parts and the synapse",
      intuition:
        "A neuron works like a relay runner. It picks the message up at one end, runs with it down its long arm, and hands it over across a small gap to the next runner.",
      definition:
        "- A **neuron** (nerve cell) is the structural and functional unit of the nervous system. It carries information as **electrical impulses**.\n" +
        "- **Receptors** in the sense organs pick up a change around us (a stimulus) and pass the information to neurons.\n" +
        "- The impulse always moves one way: **dendrite → cell body → axon → nerve ending**.\n" +
        "- At the end of the axon the impulse makes the nerve ending release **chemicals**. These cross a small gap, the **synapse**, and start a new impulse in the dendrite of the next neuron.\n" +
        "- A similar synapse passes the impulse from a neuron to a muscle cell or a gland.\n" +
        "- The **brain and the spinal cord** form the central nervous system. **Cranial nerves** (from the brain) and **spinal nerves** (from the spinal cord) form the peripheral nervous system.",
      table: {
        columns: ["Part", "What it does"],
        rows: [
          { cells: ["Dendrite", "Picks up information; a chemical reaction here starts the electrical impulse"] },
          { cells: ["Cell body", "The impulse passes from the dendrite through it on the way to the axon"] },
          { cells: ["Axon", "The long fibre that carries the impulse away from the cell body to its end"] },
          { cells: ["Nerve ending", "Releases chemicals when the impulse reaches the end of the axon"] },
          { cells: ["Synapse", "The gap between two neurons, crossed by those chemicals"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the gap between two neurons called?", answer: "A synapse" },
        { prompt: "Which part of a neuron first picks up the information?", answer: "The dendrite" },
        { prompt: "Which nerves make up the peripheral nervous system?", answer: "The cranial nerves from the brain and the spinal nerves from the spinal cord" },
      ],
      pyqExampleId: "61220bca-008f-493d-9f30-8446a33076b2",
      traps: [
        {
          title: "Impulse sent the wrong way",
          body: "The impulse goes from the dendrite to the cell body and then along the axon, never from the axon back to the dendrite.",
        },
        {
          title: "Synapse called a part of the neuron",
          body: "The synapse is the gap between two neurons. The dendrite, cell body and axon are the parts of one neuron.",
        },
        {
          title: "A neuron defined only as \"a cell\"",
          body: "Say what it does: a neuron is the unit of the nervous system that carries information as electrical impulses.",
        },
      ],
    },
  ],
};
