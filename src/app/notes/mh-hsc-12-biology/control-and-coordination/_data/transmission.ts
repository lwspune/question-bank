import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_CC_TRANSMISSION_NOTE: SubtopicNote = {
  subtopicName: "Transmission of Nerve Impulse",
  title: "Transmission of Nerve Impulse: Resting and Action Potential",
  oneLineDefinition:
    "How a resting nerve keeps a charge of minus 70 mV with the sodium-potassium pump, and how depolarization and repolarization carry an impulse.",
  whyItMatters:
    "One long exercise question: conduction of a nerve impulse up to the development of the action potential.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbcc-impulse",
      name: "Resting and action potential",
      intuition:
        "A resting nerve is a charged battery: positive outside, negative inside. An impulse is a brief flip of that charge that runs along the fibre like a falling row of dominoes.",
      definition:
        "**Resting (polarised) state:** **Na⁺** and Cl⁻ are more outside, **K⁺** more inside, with negative proteins and nucleic acids. The **Na⁺/K⁺ pump** (uses ATP) sends **3 Na⁺ out for 2 K⁺ in**. The membrane is more permeable to K⁺. Result: the **resting potential**, about **minus 70 mV** (inside negative).\n\n" +
        "**Depolarization:** a stimulus opens the voltage-gated **Na⁺ gates** (K⁺ gates stay shut); Na⁺ rushes in and the inside becomes positive: the **action potential**, about **plus 30 mV**. This triggers depolarization in the next part.\n\n" +
        "**Repolarization:** after the **refractory period**, Na⁺ gates close and **K⁺ gates open**; K⁺ moves out and the resting state returns; the pump restores the ions. The wave repeats to the axon end: **self propagating**.\n\n" +
        "**Saltatory conduction:** in medullated fibres the myelin blocks ion flow, so the impulse **jumps from node to node of Ranvier**, at about **120 m/s**, much faster than in non-medullated fibres.",
      table: {
        columns: ["State", "Gates", "Inside of membrane"],
        rows: [
          { cells: ["Resting", "Na⁺ and K⁺ gates closed", "Negative (minus 70 mV)"] },
          { cells: ["Depolarization", "Na⁺ gates open", "Positive (plus 30 mV)"] },
          { cells: ["Repolarization", "Na⁺ close, K⁺ open", "Back to negative"] },
        ],
      },
      pyqExampleId: "ad258f0b-4edb-4ceb-9bb0-f2c9251f7342",
      selfCheckExample: {
        prompt: "Why does an impulse travel faster in a myelinated axon?",
        steps: ["Myelin stops ion flow except at the nodes of Ranvier.", "The impulse jumps from node to node."],
        answer: "By saltatory conduction, jumping from node to node of Ranvier.",
      },
      practiceSet: [
        { prompt: "How many Na⁺ and K⁺ does the pump move in one cycle?", answer: "3 Na⁺ out, 2 K⁺ in" },
        { prompt: "What is the resting potential of an axon?", answer: "About minus 70 mV" },
      ],
      traps: [
        {
          title: "Na⁺ in, then K⁺ out",
          body: "**Depolarization** is Na⁺ moving **in**. **Repolarization** is K⁺ moving **out**. Do not swap the ions.",
        },
      ],
    },
  ],
};
