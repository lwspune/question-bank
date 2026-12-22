import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_CC_TRANSMISSION_NOTE: SubtopicNote = {
  subtopicName: "Transmission of Nerve Impulse",
  title: "Transmission of Nerve Impulse: Properties, Potentials and Saltatory Conduction",
  oneLineDefinition:
    "The listed properties of nerve fibres, the ions behind the resting and action potentials, how the membrane repolarises, and why a myelinated fibre conducts by jumps.",
  whyItMatters:
    "13 questions: two from 2025 and eleven from 2026. The resting potential value came up in both 9 April 2025 Shift I and 23 April 2026 Shift I; the order of events in depolarisation, which ion moves which way, and the property matches (Column I with Column II) fill most of the rest. Two ask about myelin and the speed of saltatory conduction.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbcc-nerve-properties",
      name: "Properties of nerve fibres",
      intuition:
        "A nerve fibre behaves like a doorbell with a stiff button. A light tap does nothing, but several quick light taps can add up and ring it. Once it rings it rings fully, and for a split second after, it will not ring again however hard you press.",
      definition:
        "The book lists these properties of nerve fibres:\n" +
        "- **Excitability (irritability):** because of its polarised membrane, the fibre can **perceive a stimulus and enter a state of activity**.\n" +
        "- **Conductivity:** the ability to **transmit the excitation**.\n" +
        "- **Stimulus:** any detectable change that excites the fibre. It must reach the **threshold stimulus**; a **subliminal** (weak) one has no effect, and a **supraliminal** (strong) one gives the same impulse as the threshold.\n" +
        "- **Summation effect:** many subliminal stimuli given in **quick succession** add up and produce an impulse.\n" +
        "- **All or none law:** the fibre conducts the impulse along its whole length, or not at all.\n" +
        "- **Refractory period:** about a millisecond during which the fibre **fails to respond to a second stimulus**, however strong.\n" +
        "- **Synaptic delay** and **synaptic fatigue** (at the synapse).\n" +
        "- **Velocity:** higher in **long and thick** fibres, in **homeotherms** (warm blooded animals) than poikilotherms, in **voluntary** fibres (100 to 120 m/s in man) than autonomic ones (10 to 20 m/s), and in **medullated** fibres.",
      table: {
        columns: ["Property", "Meaning in one line"],
        rows: [
          { cells: ["Irritability", "Perceives a stimulus and becomes active"] },
          { cells: ["Conductivity", "Transmits the excitation"] },
          { cells: ["Summation", "Quick weak stimuli add up to an impulse"] },
          { cells: ["Refractory period", "No response to a second stimulus for a moment"] },
          {
            cells: ["Velocity", "Fastest in thick, medullated fibres of warm blooded animals"],
            noteAmber: "24 April 2026 Shift II: the fastest transmission was in the whale, a mammal, against Labeo, salamander and tortoise.",
            pyqExampleId: "b17b5b0f-84a0-4fff-9968-f9f9dc8c811d",
          },
        ],
      },
      pyqExampleId: "095cb439-3fc6-4ca5-baee-3dde6cc2a9fa",
      selfCheckExample: {
        prompt: "A stimulus well above the threshold is given to a nerve fibre. Will the impulse be larger than the one a threshold stimulus gives?",
        steps: [
          "By the all or none law the fibre either conducts fully or not at all.",
          "A supraliminal stimulus gives the same degree of impulse as the threshold stimulus.",
        ],
        answer: "No; the impulse is the same size.",
      },
      practiceSet: [
        { prompt: "What is a stimulus too weak to excite a nerve fibre called?", answer: "A subliminal stimulus" },
        { prompt: "Name the property by which a nerve fibre transmits the excitation.", answer: "Conductivity" },
        { prompt: "Is conduction faster in a frog or in a pigeon, other things being equal?", answer: "In a pigeon, a homeotherm" },
        { prompt: "Which nerves conduct faster in man: voluntary or autonomic?", answer: "Voluntary nerves" },
      ],
      traps: [
        {
          title: "Inhibition is not on the list",
          body: "Options for 'all are properties EXCEPT' mix the listed ones (conductivity, refractory period, velocity, summation) with **inhibition effect**, which is not a listed property of nerve fibres.",
        },
        {
          title: "Summation needs quick succession",
          body: "Summation is **many weak stimuli in quick succession**. A single strong stimulus is just a supraliminal stimulus, and the time of no response is the refractory period.",
        },
        {
          title: "Warm blooded and thick wins",
          body: "For 'fastest transmission' pick the **mammal or bird**. A fish, amphibian or reptile is a poikilotherm and conducts more slowly.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbcc-action-potential",
      name: "Resting potential, depolarisation and repolarisation",
      intuition:
        "At rest the fibre is a dammed river: sodium is held outside, potassium inside, and the pump keeps it that way. A stimulus opens the sodium gates and sodium floods in, flipping the charge. Then the potassium gates open, potassium rushes out, and the old charge returns.",
      definition:
        "**Resting (polarised) state:**\n" +
        "- Outside fluid: more **Na⁺** and Cl⁻. Inside: more **K⁺**, with large negative proteins and nucleic acids.\n" +
        "- The **Na⁺/K⁺ pump** uses ATP and sends **3 Na⁺ out for every 2 K⁺ in**.\n" +
        "- The resting membrane is **more permeable to K⁺** than to Na⁺. The result: the outside is **positive**, the inside **negative**. The resting potential is **minus 50 to minus 100 mV, average minus 70 mV**.\n" +
        "- The membrane has **leakage channels** and separate **voltage gated** Na⁺ and K⁺ channels; at rest both gates are closed.\n\n" +
        "**Depolarisation:** a stimulus makes the membrane **more permeable to Na⁺**; the **Na⁺ gates open** (K⁺ gates stay shut) and Na⁺ **rushes in from the ECF**. The inside turns positive: the **action potential**, plus 30 to plus 60 mV. It triggers the next part of the fibre.\n\n" +
        "**Repolarisation:** after the refractory period, **K⁺ gates open** and **K⁺ diffuses out rapidly**, Na⁺ gates close and the pump restores the ions. The wave repeats to the end: it is **self propagating**.",
      table: {
        columns: ["Stage", "Gates", "Ion movement", "Inside of membrane"],
        rows: [
          {
            cells: ["Resting", "Na⁺ and K⁺ gates closed", "Pump: 3 Na⁺ out, 2 K⁺ in", "Negative"],
            noteAmber: "22 April 2026 Shift I: the wrong statement put the negative charge outside a resting membrane.",
            pyqExampleId: "82dcc1f5-e853-435a-af95-69cb382f6f16",
          },
          {
            cells: ["Depolarisation", "Na⁺ gates open", "Na⁺ in, from ECF to ICF", "Positive"],
            pyqExampleId: "2ee98e71-9144-4021-8bbc-ff39d05be84f",
          },
          {
            cells: ["Repolarisation", "K⁺ gates open, Na⁺ gates close", "K⁺ out, rapidly", "Back to negative"],
            noteAmber: "23 April 2026 Shift I: the resting potential is restored mainly by rapid diffusion of K⁺ to the outside.",
            pyqExampleId: "67b4424b-ad87-4979-bb4f-936efc2205dc",
          },
        ],
      },
      pyqExampleId: "0859dae1-f351-4c0b-9eed-16cfd015d50f",
      selfCheckExample: {
        prompt: "A drug keeps the K⁺ gates of an axon shut after the Na⁺ gates have opened. Which stage of the impulse fails?",
        steps: [
          "Depolarisation needs only the Na⁺ gates, so it still happens.",
          "Returning to the resting state needs K⁺ to move out through its gates.",
        ],
        answer: "Repolarisation fails, so the membrane cannot return to its resting state.",
      },
      practiceSet: [
        { prompt: "Which ion is more plentiful inside a resting axon?", answer: "Potassium (K⁺)" },
        { prompt: "How many Na⁺ ions does the sodium pump send out for every 2 K⁺ it brings in?", answer: "3 Na⁺" },
        { prompt: "To which ion is the resting membrane more permeable?", answer: "K⁺" },
        { prompt: "What does the Na⁺/K⁺ pump use as its energy source?", answer: "ATP" },
      ],
      traps: [
        {
          title: "Sodium in, potassium out",
          body: "The action potential is **Na⁺ moving in** from the ECF. Repolarisation is **K⁺ moving out**. Options swap the ion or the direction; check both words.",
        },
        {
          title: "Positive outside at rest",
          body: "A **polarised** (resting) membrane is **positive outside and negative inside**. Reversed charges describe a depolarised membrane.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbcc-saltatory",
      name: "Saltatory conduction in medullated fibres",
      intuition:
        "In a medullated fibre the myelin is like plastic insulation on a wire, with bare patches at intervals. The impulse cannot travel through the covered parts, so it leaps from one bare patch to the next, like a frog crossing a pond on stepping stones.",
      definition:
        "- In **medullated** nerves the insulating, fatty **myelin sheath prevents the flow of Na⁺ and K⁺** between the axoplasm and the ECF.\n" +
        "- The pump and the gated channels work only at the **nodes of Ranvier**, where the myelin is absent.\n" +
        "- So the action potential **jumps from node to node**: this is **saltatory conduction**.\n" +
        "- In mammalian myelinated fibres it reaches about **120 m/s**, much faster than the continuous conduction of non-medullated fibres (about **50 : 1**).",
      table: {
        columns: ["Fibre", "How the impulse moves", "Speed"],
        rows: [
          {
            cells: ["Medullated (myelinated)", "Jumps from node to node of Ranvier", "Fast"],
            noteAmber: "22 April 2026 Shift II: the barrier to ion flow between axoplasm and ECF is the myelin sheath, not the neurilemma.",
            pyqExampleId: "82d8bd8b-3e36-4866-ab45-73dce72bb59a",
          },
          { cells: ["Non-medullated", "Continuous wave along the whole membrane", "Slow"] },
        ],
      },
      pyqExampleId: "bd3e8552-093a-499d-9e49-3ebd72704bf0",
      selfCheckExample: {
        prompt: "Where along a myelinated axon can the Na⁺/K⁺ pump and the gated channels work?",
        steps: [
          "Myelin blocks ion flow wherever it covers the axon.",
          "It is absent only at the nodes of Ranvier.",
        ],
        answer: "Only at the nodes of Ranvier.",
      },
      practiceSet: [
        { prompt: "What name is given to conduction by jumps from node to node?", answer: "Saltatory conduction" },
        { prompt: "About how many times faster is saltatory conduction than continuous conduction?", answer: "About 50 times (50 : 1)" },
        { prompt: "Of what kind of substance is the myelin sheath mainly made?", answer: "Fatty (lipid) and protein material, an insulator" },
        { prompt: "In which kind of fibre does the impulse travel as a continuous wave?", answer: "A non-medullated fibre" },
      ],
      traps: [
        {
          title: "Myelin blocks, the node conducts",
          body: "Do not pick the **neurilemma** or the **neuronal membrane** as the barrier to ion flow. It is the **myelin sheath**; the bare **nodes of Ranvier** are where the ions move.",
        },
      ],
    },
  ],
};
