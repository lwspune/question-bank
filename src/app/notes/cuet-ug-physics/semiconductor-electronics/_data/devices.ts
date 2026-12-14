import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_PH_SE_DEVICES_NOTE: SubtopicNote = {
  subtopicName: "The p-n Junction, Diodes, Rectifiers and Other Devices",
  title: "The p-n Junction, Diodes, Rectifiers and Other Devices",
  oneLineDefinition:
    "The p-n junction and its depletion layer under forward and reverse bias, the diode as a rectifier, special diodes, and the transistor and logic gates.",
  whyItMatters:
    "This page has 9 questions, four of them in 2023. Four are on the junction: the depletion layer under bias, statements about diodes, and a device that conducts only one way. Two give a rectifier's output frequency. One matches four diodes to their graphs. Two, both in 2023, are on how a transistor's layers are doped and on logic gate symbols.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetpse-junction",
      name: "The p-n junction and diode",
      intuition:
        "Where p-type meets n-type, electrons and holes diffuse across and cancel, leaving a thin layer with no free carriers and a built-in voltage across it. Push the other way (forward bias) and the barrier drops, so current flows. Pull (reverse bias) and the barrier grows, so almost nothing flows. That one-way behaviour is a diode.",
      definition:
        "- **Depletion layer**: no free carriers, fixed ions on each side, a built-in barrier potential (about 0.7 V for Si, 0.3 V for Ge) and a strong electric field.\n" +
        "- **Forward bias** (p to +): barrier lowered, depletion layer NARROWER, large current once past the knee voltage.\n" +
        "- **Reverse bias** (p to −): barrier raised, depletion layer WIDER, only a tiny drift current of minority carriers.\n" +
        "- Current through a forward-biased diode with a resistor: \\(I = \\dfrac{V - V_{\\text{knee}}}{R}\\).\n" +
        "- The p-n junction is the building block of every semiconductor device; a single p-type or n-type slab conducts both ways.",
      formula: {
        label: "Diode in a circuit",
        latex: "I = \\frac{V - V_{\\text{knee}}}{R}",
      },
      authoredExample: {
        prompt: "A silicon diode (knee 0.7 V) in forward bias is in series with a 1 kΩ resistor and a 5 V battery. Find the current.",
        steps: ["\\(I = \\dfrac{5 - 0.7}{1000} = 4.3 \\times 10^{-3}\\ \\text{A}\\) = 4.3 mA."],
        answer: "4.3 mA",
      },
      selfCheckExample: {
        prompt: "A diode is reverse biased more strongly. What happens to the depletion layer?",
        steps: ["Reverse bias raises the barrier and pulls carriers away from the junction."],
        answer: "It gets wider",
      },
      practiceSet: [
        { prompt: "Which way is p connected for forward bias?", answer: "To the positive terminal" },
        { prompt: "What carriers make the tiny reverse current?", answer: "Minority carriers" },
        { prompt: "Is the electric field in the depletion layer zero?", answer: "No, it is strong" },
        { prompt: "A device conducts one way and hardly at all the other. What is it?", answer: "A p-n junction diode" },
      ],
      pyqExampleId: "14a72481-c963-4606-b1eb-9e469b4101e6",
      traps: [
        {
          title: "Forward narrows, reverse widens",
          body: "Forward bias shrinks the depletion layer; reverse bias widens it. Swapping them is the most common error in the chapter.",
        },
        {
          title: "The depletion layer is not field-free",
          body: "It has no free carriers but a strong field and, in reverse bias, the largest potential drop. A small drift current still flows.",
        },
        {
          title: "A plain p-type or n-type slab is not a diode",
          body: "One-way conduction needs a junction. A single doped piece conducts both ways, like a resistor.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpse-rectifier",
      name: "The diode as a rectifier",
      intuition:
        "A diode passes current one way only, so it can turn AC into one-direction pulses. One diode keeps only half of each cycle. Two diodes (or a bridge) use both halves, flipping the negative half, so the pulses come twice as often.",
      definition:
        "- **Half-wave rectifier**: one diode; output only on alternate half cycles; output frequency = input frequency.\n" +
        "- **Full-wave rectifier**: two diodes with a centre-tapped transformer (or four in a bridge); output on every half cycle; output frequency = 2 × input frequency.\n" +
        "- A capacitor across the output (a **filter**) smooths the pulses towards steady DC.",
      formula: {
        label: "Output frequency",
        latex: "f_{\\text{half-wave}} = f, \\qquad f_{\\text{full-wave}} = 2f",
      },
      authoredExample: {
        prompt: "A full-wave rectifier runs on 60 Hz mains. What is the frequency of its output ripple?",
        steps: ["Two pulses per input cycle: \\(2 \\times 60 = 120\\) Hz."],
        answer: "120 Hz",
      },
      selfCheckExample: {
        prompt: "A half-wave rectifier is fed 60 Hz. What is its output frequency?",
        steps: ["One pulse per cycle."],
        answer: "60 Hz",
      },
      practiceSet: [
        { prompt: "How many diodes does a bridge rectifier use?", answer: "Four" },
        { prompt: "What does a capacitor filter do to a rectifier's output?", answer: "Smooths it towards steady DC" },
      ],
      pyqExampleId: "51466b94-f324-474b-a308-6dbe1036083b",
      traps: [
        {
          title: "Half-wave keeps the frequency",
          body: "A half-wave output repeats once per input cycle, so its frequency is the SAME, not half.",
        },
        {
          title: "Full-wave doubles it",
          body: "Both half cycles give a pulse, so the output frequency is twice the input.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetpse-special",
      name: "Special diodes: Zener, photodiode, LED and solar cell",
      intuition:
        "The same junction does different jobs depending on how it is biased and doped. Heavily doped, it breaks down at a sharp reverse voltage and holds it steady. Lit, it makes a current. Forward biased in the right material, it gives out light.",
      definition:
        "- Each is told apart by its bias and by where its I-V graph lives: forward diode in the first quadrant, Zener breakdown and photodiode in the third, solar cell in the fourth.\n" +
        "- A photodiode or solar cell responds only to light whose photon energy exceeds the band gap.",
      table: {
        columns: ["Device", "Bias", "I-V graph", "Use"],
        rows: [
          { cells: ["Ordinary diode", "Forward", "Current rises sharply past the knee voltage", "Rectifier"] },
          { cells: ["Zener diode", "Reverse", "Sharp breakdown at a fixed voltage Vz", "Voltage regulator"] },
          { cells: ["Photodiode", "Reverse", "Reverse current grows with light intensity", "Light detector"] },
          { cells: ["LED", "Forward", "Like a diode; gives out light", "Lamps, displays"] },
          { cells: ["Solar cell", "None", "Fourth quadrant, between short-circuit current and open-circuit voltage", "Electricity from light"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which diode is used as a voltage regulator, and in which bias?",
        steps: ["Its reverse breakdown voltage stays fixed over a wide range of current."],
        answer: "A Zener diode, in reverse bias",
      },
      practiceSet: [
        { prompt: "In which bias is a photodiode used?", answer: "Reverse bias" },
        { prompt: "Which device needs no external bias?", answer: "A solar cell" },
        { prompt: "In which quadrant is a solar cell's I-V curve?", answer: "The fourth" },
      ],
      pyqExampleId: "9e1b5eb0-8456-4429-ac3a-4901a86f94be",
      traps: [
        {
          title: "Photodiode in reverse, LED in forward",
          body: "A photodiode detects light in reverse bias; an LED emits light in forward bias. Swapping their biases is a common slip.",
        },
        {
          title: "Solar cell graph in the fourth quadrant",
          body: "A solar cell drives current out against its own voltage, so its curve runs from the short-circuit current to the open-circuit voltage in the fourth quadrant.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetpse-transistor-gates",
      name: "The transistor and logic gates",
      intuition:
        "A transistor is two junctions back to back, n-p-n or p-n-p. A heavily doped emitter sends carriers through a thin, lightly doped base into a larger collector. Logic gates turn on-off signals into others by fixed rules, and a small circle on a gate's output means NOT.",
      definition:
        "- **Emitter**: heavily doped, moderate size. **Base**: very thin, lightly doped. **Collector**: moderately doped, largest.\n" +
        "- Gate symbols: a D-shape is AND, a curved arrow-shape is OR; a small circle at the output turns AND into NAND and OR into NOR.\n" +
        "- NAND and NOR are **universal gates**: any other gate can be built from them alone.",
      table: {
        columns: ["Gate", "Output is 1 when", "Symbol"],
        rows: [
          { cells: ["AND", "Both inputs are 1", "D-shape"] },
          { cells: ["OR", "At least one input is 1", "Curved shape"] },
          { cells: ["NOT", "The input is 0", "Triangle with a circle"] },
          { cells: ["NAND", "Not both inputs are 1", "D-shape with a circle"] },
          { cells: ["NOR", "Both inputs are 0", "Curved shape with a circle"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which part of a transistor is the most heavily doped?",
        steps: ["It must supply a large number of carriers."],
        answer: "The emitter",
      },
      practiceSet: [
        { prompt: "Which layer of a transistor is the thinnest?", answer: "The base" },
        { prompt: "Inputs 1 and 1 into a NAND gate give what?", answer: "0" },
        { prompt: "Why are NAND and NOR called universal gates?", answer: "Any gate can be built from either alone" },
      ],
      pyqExampleId: "ad544176-0bd5-4578-ab42-08641fefb24c",
      traps: [
        {
          title: "Emitter heavy, base light, collector moderate",
          body: "A statement calling the collector heavily doped, or the emitter moderately doped, is false.",
        },
        {
          title: "The circle means NOT",
          body: "An AND symbol with a circle is NAND; an OR symbol with a circle is NOR. Reading the shape and ignoring the circle gives the opposite gate.",
        },
      ],
    },
  ],
};
