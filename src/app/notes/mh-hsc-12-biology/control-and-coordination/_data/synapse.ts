import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_CC_SYNAPSE_NOTE: SubtopicNote = {
  subtopicName: "Synapse",
  title: "Synapse and the Properties of Nerve Fibres",
  oneLineDefinition:
    "The properties of a nerve fibre, from irritability to synaptic fatigue, and how an impulse crosses an electrical or chemical synapse.",
  whyItMatters:
    "The board asked for irritability and conductivity (2026); the exercise has a synapse diagram, the list of nerve fibre properties and a neurotransmitter MCQ.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbcc-nerve-properties",
      name: "Properties of nerve fibres",
      intuition:
        "A nerve fibre is like a fuse: too weak a spark does nothing, a strong enough one fires it all the way, and it needs a moment before it can fire again.",
      definition:
        "- **Excitability (irritability):** a polarised membrane lets the fibre perceive a stimulus and become active.\n" +
        "- **Conductivity:** the ability to transmit the excitation.\n" +
        "- **Stimulus:** a detectable change that excites the nerve; it must reach a minimum, the **threshold stimulus**. A **subliminal** (weak) stimulus has no effect; a **supraliminal** (strong) one gives the same impulse as the threshold.\n" +
        "- **Summation:** many subliminal stimuli together can produce an impulse.\n" +
        "- **All or none law:** the nerve conducts along its whole length or not at all.\n" +
        "- **Refractory period:** about a millisecond when the nerve does not respond to a second stimulus, however strong.\n" +
        "- **Synaptic delay:** 0.3 to 0.5 ms to cross a synapse.\n" +
        "- **Synaptic fatigue:** transmission halts for a while when the neurotransmitter is exhausted.\n" +
        "- **Velocity:** higher in long, thick and medullated nerves, and in homeotherms than in poikilotherms.",
      table: {
        columns: ["Property", "In one line"],
        rows: [
          { cells: ["Irritability", "Perceives a stimulus and becomes active"] },
          { cells: ["Conductivity", "Transmits the excitation"] },
          { cells: ["All or none", "Full impulse or none"], pyqExampleId: "0a3a2941-9fb6-47bd-83ac-dabf10b58463" },
          { cells: ["Refractory period", "No response to a second stimulus for a moment"] },
          { cells: ["Synaptic fatigue", "Transmission stops when neurotransmitter runs out"] },
        ],
      },
      pyqExampleId: "d5c2e40b-a662-47ae-b4fb-1a98e1ca289c",
      selfCheckExample: {
        prompt: "Three stimuli, each below threshold, are given quickly one after another and the nerve fires. Which property is this?",
        steps: ["Each alone is subliminal.", "Together they add up to threshold."],
        answer: "Summation.",
      },
      practiceSet: [
        { prompt: "What is the minimum stimulus that excites a nerve called?", answer: "Threshold stimulus" },
        { prompt: "How long is the synaptic delay?", answer: "0.3 to 0.5 milliseconds" },
      ],
      traps: [
        {
          title: "Stronger is not bigger",
          body: "By the **all or none** law a supraliminal stimulus gives the **same** impulse as a threshold one, not a bigger impulse.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbcc-synapse",
      name: "Synaptic transmission",
      intuition:
        "At a chemical synapse the electrical signal turns into a chemical one: the axon end squirts neurotransmitter across a tiny gap, and the next cell turns it back into electricity.",
      definition:
        "A **synapse** is a junction between two neurons with a minute gap, the **synaptic cleft** (about 20 to 30 nm). The neuron bringing the impulse is **pre-synaptic**; the one receiving it is **post-synaptic**. Transmission is **one way**.\n" +
        "- **Electrical synapse:** a very narrow gap (gap junction, about 3.8 nm); faster; found where the quickest response is needed.\n" +
        "- **Chemical synapse:** the impulse reaches the **synaptic knob**; voltage-gated **Ca²⁺ channels** open and Ca²⁺ enters; **synaptic vesicles** fuse with the membrane and release **neurotransmitter** (e.g. **acetylcholine**) by **exocytosis**; it binds **receptors** on the post-synaptic membrane, which is excited or inhibited; the enzyme **cholinesterase** then destroys the neurotransmitter, ready for the next impulse.\n" +
        "- A chemical synapse between a motor neuron and a muscle cell is a **neuromuscular junction**.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          { cells: ["1", "Impulse reaches the synaptic knob"] },
          { cells: ["2", "Ca²⁺ channels open, Ca²⁺ enters"] },
          { cells: ["3", "Vesicles release neurotransmitter by exocytosis"], pyqExampleId: "d8bfc5ce-d92a-4f32-bac2-f8b827a84d8f" },
          { cells: ["4", "Neurotransmitter binds post-synaptic receptors"] },
          { cells: ["5", "Cholinesterase destroys acetylcholine"] },
        ],
      },
      pyqExampleId: "2763e5b0-b921-4a3b-b68d-7c1fc74199ee",
      selfCheckExample: {
        prompt: "A drug blocks cholinesterase. What happens at the synapse?",
        steps: ["Cholinesterase normally destroys acetylcholine.", "Without it, acetylcholine stays on the receptors."],
        answer: "The post-synaptic cell stays stimulated, as acetylcholine is not removed.",
      },
      practiceSet: [
        { prompt: "Which ion enters the synaptic knob to trigger release?", answer: "Calcium (Ca²⁺)" },
        { prompt: "What is a synapse between a motor neuron and a muscle called?", answer: "Neuromuscular junction" },
      ],
      traps: [
        {
          title: "Acetylcholine, not acetyl CoA",
          body: "The neurotransmitter is **acetylcholine**. Acetyl CoA is a respiration intermediate; ADH is a hormone.",
        },
      ],
    },
  ],
};
