import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_CO_NERVOUS_NOTE: SubtopicNote = {
  subtopicName: "Nervous System and Neurons",
  title: "The Nervous System, Neurons and Receptors",
  oneLineDefinition:
    "Receptors in the sense organs pick up stimuli, and neurons carry the message as an electrical impulse from dendrite to cell body to axon, then pass it on as a chemical across the synapse.",
  whyItMatters:
    "18 questions, twelve of them from the board papers. The neuron was asked every year from 2023 to 2026: its labelled diagram, the direction an impulse travels, and what happens at the synapse. The board also asks which sense organ holds which receptors, and how a sensory nerve differs from a motor nerve.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctsco-neuron",
      name: "The neuron, the nerve impulse and the synapse",
      intuition:
        "A neuron is a long wire with a receiving end and a sending end. The message runs along it as electricity, but the wire does not touch the next one, so at the gap it is passed on as a chemical, like a note handed across a desk.",
      definition:
        "- The **neuron** (nerve cell) is the unit of the nervous system. Its parts are the **dendrites**, the **cell body** (with the nucleus), the **axon** and the **nerve ending**.\n" +
        "- Information is picked up at the **dendritic tip**, where a chemical reaction creates an **electrical impulse**.\n" +
        "- The impulse travels from the **dendrite** to the **cell body**, then along the **axon** to its end.\n" +
        "- At the end of the axon the impulse sets off the release of **chemicals**. These cross the gap, the **synapse**, and start a similar impulse in a **dendrite of the next neuron**.\n" +
        "- A similar junction passes the message from a neuron to a **muscle cell** or a **gland**.\n" +
        "- Muscle cells move because special **proteins** in them change their **shape and arrangement** in response to nervous impulses, which makes the muscle shorter.",
      formula: {
        label: "Path of an impulse",
        latex: "\\text{Dendrite} \\rightarrow \\text{Cell body} \\rightarrow \\text{Axon} \\rightarrow \\text{Nerve ending} \\rightarrow \\text{Synapse} \\rightarrow \\text{Dendrite of next neuron}",
      },
      authoredExample: {
        prompt: "What happens at the synapse between two neurons?",
        steps: [
          "The electrical impulse reaches the end of the axon of the first neuron.",
          "There it sets off the release of chemicals.",
          "The chemicals cross the gap (the synapse) and start a similar electrical impulse in a dendrite of the next neuron.",
        ],
        answer: "The impulse is passed on as a chemical across the gap and restarts as an impulse in the next neuron",
      },
      selfCheckExample: {
        prompt: "In which direction does a chemical signal cross a synapse?",
        steps: [
          "The chemicals are released at the axon's end.",
          "They act on the dendrite of the next neuron.",
        ],
        answer: "From the axonal end of one neuron to the dendritic end of the next",
      },
      practiceSet: [
        { prompt: "Which part of a neuron picks up information from the environment?", answer: "The dendritic tip (dendrites)" },
        { prompt: "Which part of a neuron carries the impulse away from the cell body?", answer: "The axon" },
        { prompt: "What is the gap between two neurons called?", answer: "Synapse" },
      ],
      pyqExampleId: "7bcc1ad2-5d35-41c2-b269-edef426d7ade",
      traps: [
        {
          title: "Reversing the synapse",
          body: "The chemical goes from the axon end of one neuron to the dendrite of the next, never from dendrite to axon (board 2026).",
        },
        {
          title: "Skipping the cell body",
          body: "The impulse runs dendrite, cell body, axon, in that order; an option that goes dendrite to axon directly is wrong (board 2025).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsco-receptors",
      name: "Receptors, sensory nerves and motor nerves",
      intuition:
        "Receptors are the body's sensors, each tuned to one kind of stimulus. Sensory nerves bring their reports in to the brain or spinal cord; motor nerves carry the orders out to the muscles and glands.",
      definition:
        "- **Receptors** are specialised tips of nerve cells, usually in the **sense organs**, that detect a particular stimulus.\n" +
        "- Different sense organs have different receptors: **olfactory** receptors (smell) in the **nose**, **gustatory** receptors (taste) on the **tongue**, receptors for hearing and balance in the **inner ear**, for light in the **eye**, and for touch and heat in the **skin**.\n" +
        "- If receptors do not work properly, the stimulus is not detected and we cannot respond to it, which can put us in danger (for example, not feeling a hot object).\n" +
        "- A **sensory nerve** carries impulses from the receptors to the brain or spinal cord; a **motor nerve** carries impulses from them to the **effectors** (muscles and glands).\n" +
        "- Multicellular organisms need a system of control and coordination because their many specialised tissues must work together.",
      table: {
        columns: ["Receptor", "Sense organ", "Stimulus"],
        rows: [
          {
            cells: ["Olfactory receptors", "Nose", "Smell"],
            pyqExampleId: "f5083796-3436-44cf-a868-fb0d2998ef24",
          },
          { cells: ["Gustatory receptors", "Tongue", "Taste"] },
          { cells: ["Hearing and balance receptors", "Inner ear", "Sound, and balance"] },
          { cells: ["Photoreceptors", "Eye", "Light"] },
          { cells: ["Touch and heat receptors", "Skin", "Heat, cold and touch"] },
          {
            cells: ["Sensory nerve vs motor nerve", "Carries impulses in vs out", "Receptor to brain or spinal cord vs brain or spinal cord to muscle or gland"],
            noteAmber: "Board 2026 asked for this difference.",
            pyqExampleId: "6a6d5c65-070f-430c-a843-0fa6bddccdb0",
          },
        ],
      },
      practiceSet: [
        { prompt: "Where are gustatory receptors found?", answer: "On the tongue" },
        { prompt: "How do we detect the smell of an agarbatti?", answer: "Olfactory receptors in the nose detect it and send impulses to the forebrain, which interprets the smell" },
        { prompt: "Which nerve carries impulses to the effector muscles?", answer: "Motor nerve" },
      ],
      pyqExampleId: "0e9e3ed5-384f-4d13-94dd-5e555cbd7016",
      traps: [
        {
          title: "Swapping olfactory and gustatory",
          body: "Olfactory is smell (nose); gustatory is taste (tongue). The board asked each one (2023, 2024).",
        },
        {
          title: "Calling the effector a receptor",
          body: "Receptors detect the stimulus; effectors (muscles, glands) carry out the response.",
        },
      ],
    },
  ],
};
