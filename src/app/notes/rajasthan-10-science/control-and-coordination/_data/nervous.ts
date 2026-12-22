import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_CO_NERVOUS_NOTE: SubtopicNote = {
  subtopicName: "Nervous System and Neurons",
  title: "How a Message Travels Through Neurons",
  oneLineDefinition:
    "A message enters a neuron at the dendrite, runs as an electrical impulse through the cell body and the axon, and crosses the gap to the next neuron, the synapse, as a chemical.",
  whyItMatters:
    "1 question: the 2024 paper asked, as a fill in the blank, the name of the gap between two neurons. One word earns the mark: synapse.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtsco-impulse-route",
      name: "The route of a nerve impulse, and the synapse",
      intuition:
        "Think of a message passed along a line of people who are not holding hands. Along each person it travels fast, as electricity. Between two people it must jump a small gap, so it is carried across by a chemical.",
      definition:
        "- The **neuron** (nerve cell) is the unit of the nervous system. Its parts are the **dendrites**, the **cell body** with its nucleus, the long **axon**, and the **nerve endings**.\n" +
        "- Information picked up by a receptor starts a **chemical reaction** at the tip of a dendrite. This makes an **electrical impulse**.\n" +
        "- The impulse runs from the dendrite to the cell body and then along the axon to its end.\n" +
        "- At the end of the axon, the impulse releases **chemicals**. They cross the gap and start a new electrical impulse in a dendrite of the next neuron.\n" +
        "- This small gap between two neurons is the **synapse**. A similar synapse passes the impulse from a neuron to a muscle cell or a gland.",
      table: {
        columns: ["Stage", "Where it happens", "Form of the message"],
        rows: [
          { cells: ["1", "Tip of the dendrite", "A chemical reaction starts an electrical impulse"] },
          { cells: ["2", "Dendrite to cell body", "Electrical impulse"] },
          { cells: ["3", "Along the axon to the nerve ending", "Electrical impulse"] },
          { cells: ["4", "Across the synapse", "Chemicals released by the nerve ending"] },
          { cells: ["5", "Dendrite of the next neuron, or a muscle or gland", "A new electrical impulse, or the action"] },
        ],
      },
      practiceSet: [
        { prompt: "In which form does a message travel along the axon?", answer: "As an electrical impulse" },
        { prompt: "How does a message cross from one neuron to the next?", answer: "As chemicals released at the end of the axon, which cross the synapse" },
        { prompt: "Name the part of a neuron that carries the impulse away from the cell body.", answer: "The axon" },
      ],
      pyqExampleId: "964d1cbf-28b5-47e5-92a8-ba7bd5bc264f",
      traps: [
        {
          title: "Calling the gap a dendrite or an axon",
          body: "Dendrites and the axon are parts of a neuron. The gap between two neurons is the synapse.",
        },
        {
          title: "Electricity jumping the gap",
          body: "The impulse is electrical inside a neuron, but chemicals carry it across the synapse.",
        },
      ],
    },
  ],
};
