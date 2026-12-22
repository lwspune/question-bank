import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_CC_SYNAPSE_NOTE: SubtopicNote = {
  subtopicName: "Synapse",
  title: "Synapse: Electrical and Chemical Transmission",
  oneLineDefinition:
    "Where two neurons meet, how an electrical synapse differs from a chemical one, the calcium-driven release of neurotransmitter, its destruction by cholinesterase, and synaptic fatigue.",
  whyItMatters:
    "8 questions, all from 2026. Five ask what happens at a chemical synapse: why vesicles release the transmitter (25 April Shift I), which enzyme destroys it (21 April Shift I, 22 April Shift II) and what synaptic fatigue is (22 April Shift I, 10 May Shift I). The rest test the electrical synapse, the kinds of synapse between neurons, and why transmission is one way.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbcc-synapse-kinds",
      name: "Kinds of synapse",
      intuition:
        "An electrical synapse is two rooms joined by an open doorway: the current walks straight through, fast. A chemical synapse is two rooms with a small yard between them: the message has to be thrown across as a chemical, which takes a little longer but lets the cell control it.",
      definition:
        "A **synapse** is the junction between two neurons, or between a neuron and a motor organ, with a minute gap, the **synaptic cleft**. The cell bringing the impulse is **pre-synaptic**; the cell receiving it is **post-synaptic**.\n" +
        "- **Between two neurons**, a synapse is usually **axo-dendronic**, and may also be **axo-axonic**, **axo-somatic** or **dendro-dendronic**.\n" +
        "- **Electrical synapse:** the gap is **very narrow**; an **electrical conductive link** joins the two neurons at a **gap junction**, where the cells are about **3.8 nm** apart. Transmission is **faster**. Found where the quickest response is needed, as in defence reflexes. It may pass the impulse either way.\n" +
        "- **Chemical synapse:** a **wider gap** (20 to 40 nm), bridged by a **neurotransmitter**. Only the pre-synaptic terminal releases it and only the post-synaptic membrane has its receptors, so transmission is **one way (unidirectional)**.\n" +
        "- A chemical synapse between a **motor neuron and a muscle cell** is a **neuromuscular junction**.",
      table: {
        columns: ["Feature", "Electrical synapse", "Chemical synapse"],
        rows: [
          { cells: ["Gap", "Very narrow, a gap junction", "Wider synaptic cleft"] },
          { cells: ["Link across", "Electrical conductive link", "Neurotransmitter"] },
          { cells: ["Speed", "Faster", "Slower (synaptic delay)"] },
          {
            cells: ["Direction", "Either way, or one way", "One way only"],
            noteAmber: "21 April 2026 Shift II: the assertion that chemical transmission is one way was correctly explained by only the pre-synaptic membrane releasing transmitter.",
            pyqExampleId: "9d75fcb2-a962-4fbb-8fed-0170030005ab",
          },
        ],
      },
      pyqExampleId: "20f4896b-9a25-41cb-bb96-b487015fb32c",
      selfCheckExample: {
        prompt: "A muscle jerks back from danger faster than any chemical message could carry the signal. Which kind of synapse suits such a defence reflex, and why?",
        steps: [
          "The fastest transmission is across a gap junction, where no chemical has to diffuse.",
          "That is the electrical synapse.",
        ],
        answer: "An electrical synapse, because current passes directly through its conductive link.",
      },
      practiceSet: [
        { prompt: "What is the usual kind of synapse between two neurons?", answer: "Axo-dendronic (axon of one to dendron of the next)" },
        { prompt: "What is a chemical synapse between a motor neuron and a muscle cell called?", answer: "A neuromuscular junction" },
        { prompt: "What name is given to the neuron that receives the impulse at a synapse?", answer: "The post-synaptic neuron" },
        { prompt: "Which kind of synapse can pass an impulse in either direction?", answer: "The electrical synapse" },
      ],
      traps: [
        {
          title: "The electrical synapse is the faster one",
          body: "A statement saying transmission across an electrical synapse is **slower** is false. The narrow gap junction makes it **faster** than a chemical synapse.",
        },
        {
          title: "One way is a property of the chemical synapse",
          body: "Do not call every synapse one way. **Chemical** synapses are unidirectional because only one side releases transmitter; **electrical** synapses may work in both directions.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbcc-synaptic-transmission",
      name: "Chemical transmission and synaptic fatigue",
      intuition:
        "The synaptic knob is a loaded spray can. Calcium is the finger on the nozzle: when it rushes in, the vesicles spray transmitter into the gap. After the message is passed, cholinesterase mops the gap clean. Spray too often and the can runs dry for a while: that is fatigue.",
      definition:
        "Steps at a chemical synapse:\n" +
        "- The impulse reaches the **synaptic knob**, which holds **synaptic vesicles** full of neurotransmitter.\n" +
        "- **Voltage sensitive Ca²⁺ channels open** and calcium diffuses in from the extracellular fluid.\n" +
        "- The rise in calcium makes the vesicles **fuse with the membrane** and release the neurotransmitter (for example **acetylcholine**) into the cleft by **exocytosis**.\n" +
        "- The transmitter binds **receptors** on the post-synaptic membrane; the effect is **excitatory or inhibitory**, depending on the transmitter.\n" +
        "- The enzyme **cholinesterase** then **destroys the neurotransmitter**, so the synapse is ready for the next impulse.\n\n" +
        "Two related properties:\n" +
        "- **Synaptic delay:** about **0.3 to 0.5 ms** to cross a synapse.\n" +
        "- **Synaptic fatigue:** transmission **halts for a while** when the neurotransmitter is **exhausted** by repeated stimulation.",
      table: {
        columns: ["Step or term", "What happens"],
        rows: [
          { cells: ["Impulse at the knob", "Ca²⁺ channels open, Ca²⁺ enters"] },
          { cells: ["Release", "Vesicles fuse and release transmitter by exocytosis"] },
          { cells: ["Action", "Transmitter binds post-synaptic receptors"] },
          {
            cells: ["Clean up", "Cholinesterase destroys the transmitter"],
            noteAmber: "22 April 2026 Shift II: the destroyer of the neurotransmitter was cholinesterase, with adenylate cyclase and catecholamines as traps.",
            pyqExampleId: "51dea9b8-8cb4-41f6-90f5-f3f7dd21f661",
          },
          {
            cells: ["Synaptic fatigue", "Temporary halt when the transmitter runs out"],
            noteAmber: "10 May 2026 Shift I: the term for the halt was synaptic fatigue, not synaptic delay.",
            pyqExampleId: "607f30c1-ae8d-4882-a081-10c57183bb08",
          },
        ],
      },
      pyqExampleId: "378ceeab-2ef1-425b-ade4-fd3a13588e71",
      selfCheckExample: {
        prompt: "A poison stops cholinesterase from working. What happens to the post-synaptic cell after one impulse?",
        steps: [
          "Normally cholinesterase removes acetylcholine once the message is passed.",
          "Without it, acetylcholine stays bound to the receptors.",
        ],
        answer: "It stays stimulated, because acetylcholine is not cleared from the cleft.",
      },
      practiceSet: [
        { prompt: "By which process do synaptic vesicles release their neurotransmitter?", answer: "Exocytosis" },
        { prompt: "How long does an impulse take to cross a synapse?", answer: "About 0.3 to 0.5 milliseconds (synaptic delay)" },
        { prompt: "Name a common neurotransmitter destroyed by cholinesterase.", answer: "Acetylcholine" },
        { prompt: "What decides whether a neurotransmitter excites or inhibits the post-synaptic cell?", answer: "The nature of the neurotransmitter" },
      ],
      traps: [
        {
          title: "Calcium, not sodium, releases the transmitter",
          body: "Na⁺ entry makes the action potential along the axon. At the knob it is **Ca²⁺ entering through voltage gated channels** that makes the vesicles release transmitter.",
        },
        {
          title: "Fatigue is not delay",
          body: "**Synaptic delay** is the short time (0.3 to 0.5 ms) to cross. **Synaptic fatigue** is a stop because the transmitter is **used up**. The refractory period belongs to the nerve fibre, not the synapse.",
        },
        {
          title: "The enzyme, not the transmitter",
          body: "Asked what **destroys** the transmitter, a hurried student picks **acetylcholine** because it is the familiar word. Acetylcholine is the transmitter; **cholinesterase** destroys it.",
        },
      ],
    },
  ],
};
