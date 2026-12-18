import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_SE_RECTIFIER_NOTE: SubtopicNote = {
  subtopicName: "Application of Junction Diode as a Rectifier",
  title: "Rectifiers and Logic Gates",
  oneLineDefinition:
    "A diode passes current one way only, so it turns AC into DC: one diode keeps half of each cycle (half-wave), two diodes with a centre-tapped transformer keep both halves (full-wave). Logic gates combine binary inputs by fixed rules.",
  whyItMatters:
    "19 questions, from every year from 2023 to 2026. The full-wave rectifier, with its circuit, working and input and output waveforms, was asked eight times (2023, 2024, three times in 2025, three times in 2026), and the half-wave rectifier five times (twice in 2024, 2025, twice in 2026), sometimes with biasing or p- and n-type semiconductors. Logic gates gave six questions, all in 2023: the symbol and truth table of the NOR (three times) and AND gates, a Boolean expression to evaluate, and the inputs that make a combination of gates give 1.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uppse-half-wave",
      name: "The half-wave rectifier",
      intuition:
        "Put one diode in series with the load. In one half of each AC cycle the diode is forward biased and current flows; in the other half it is reverse biased and nothing flows. The load gets bumps of current in one direction with gaps between them.",
      definition:
        "**Rectification** is converting AC into DC. In a **half-wave rectifier** the transformer's secondary, one diode and the load resistor are in series. The working, half cycle by half cycle, is below; draw the circuit and the input (full sine) and output (positive humps only) waveforms.",
      table: {
        columns: ["Half cycle", "Diode", "Output across the load"],
        rows: [
          { cells: ["Positive (end A of the secondary positive)", "Forward biased, conducts", "Current flows; output follows the input"], pyqExampleId: "ce0102d2-cc8b-44cd-9618-f472973868a0" },
          { cells: ["Negative", "Reverse biased, blocks", "No current, no output"] },
          { cells: ["Result", "Pulsating DC, one hump per cycle", "Output frequency equals the input frequency (50 Hz for 50 Hz mains)"] },
          { cells: ["Drawback", "Half the input wasted", "Low efficiency (at most about 40.6%)"] },
        ],
      },
      practiceSet: [
        { prompt: "In a half-wave rectifier, during which half cycle is there no output?", answer: "The half cycle in which the diode is reverse biased" },
      ],
      pyqExampleId: "ce0102d2-cc8b-44cd-9618-f472973868a0",
      traps: [
        {
          title: "Smooth DC from a rectifier",
          body: "A rectifier's output is PULSATING DC; a filter (capacitor) is needed to smooth it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppse-full-wave",
      name: "The full-wave rectifier",
      intuition:
        "Use two diodes and a transformer with a centre tap. Whichever half of the cycle it is, one diode conducts and pushes current through the load in the same direction. Neither half is wasted, so the output has twice as many humps.",
      definition:
        "- **Circuit:** the ends A and B of a centre-tapped secondary go to diodes D₁ and D₂, whose other ends join at one end of the load; the centre tap goes to the other end of the load.\n" +
        "- **First half cycle:** A positive, D₁ forward biased, conducts; D₂ blocks.\n" +
        "- **Second half cycle:** B positive, D₂ conducts; D₁ blocks.\n" +
        "- Current through the load is in the **same direction** both times: pulsating DC with two humps per cycle.\n" +
        "- **Output (ripple) frequency** = 2 × input frequency; efficiency at most about 81.2%, twice the half-wave value.",
      formula: {
        label: "Ripple frequency",
        latex: "f_{\\text{out}} = f_{\\text{in}}\\ (\\text{half-wave}), \\qquad f_{\\text{out}} = 2 f_{\\text{in}}\\ (\\text{full-wave})",
      },
      authoredExample: {
        prompt: "The mains supply is 60 Hz. What is the frequency of the output of a half-wave and of a full-wave rectifier?",
        steps: [
          "Half-wave: one hump per cycle, 60 Hz.",
          "Full-wave: two humps per cycle, 120 Hz.",
        ],
        answer: "60 Hz and 120 Hz",
      },
      selfCheckExample: {
        prompt: "In a full-wave rectifier, how many diodes conduct at any instant?",
        steps: ["In each half cycle only the forward-biased diode conducts."],
        answer: "One",
      },
      practiceSet: [
        { prompt: "Why is a full-wave rectifier better than a half-wave one?", answer: "It uses both halves of the AC cycle, giving higher output and efficiency and a steadier DC" },
      ],
      pyqExampleId: "5d32ef3a-1728-42ec-8500-8e0725d9ead5",
      traps: [
        {
          title: "Current reverses in the load",
          body: "Both diodes send current through the load in the SAME direction; that is the whole point of the circuit.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uppse-logic-gates",
      name: "Logic gates and truth tables",
      intuition:
        "A logic gate is a switch arrangement that answers yes (1) or no (0) by a fixed rule. AND says yes only if every input is yes; OR if any is. NOT flips its input. NAND and NOR are simply AND and OR followed by NOT.",
      definition:
        "A **logic gate** has one or more binary inputs (0 or 1) and one output fixed by a rule, written as a **Boolean expression** and shown by a **truth table**. The basic gates are below. To solve a combination, write the output of each gate in turn, or try each option.",
      table: {
        columns: ["Gate", "Boolean expression", "Output is 1 when"],
        rows: [
          { cells: ["AND", "Y = A · B", "All inputs are 1"], pyqExampleId: "4d682c83-0b34-40f7-a1a1-8cd6869a162a" },
          { cells: ["OR", "Y = A + B", "At least one input is 1"] },
          { cells: ["NOT", "Y = NOT A (A with a bar over it)", "The input is 0"] },
          { cells: ["NAND", "Y = (A · B) with a bar over it", "Not all inputs are 1"] },
          { cells: ["NOR", "Y = (A + B) with a bar over it", "All inputs are 0 (truth table 0 0 → 1, 0 1 → 0, 1 0 → 0, 1 1 → 0)"] },
          { cells: ["XOR", "Y = A·(NOT B) + (NOT A)·B", "The inputs differ"] },
          { cells: ["Combination (A OR B) AND C", "Y = (A + B) · C", "C is 1 and at least one of A, B is 1"], pyqExampleId: "836f317d-6d12-4b41-898b-efe693de8a31" },
        ],
      },
      practiceSet: [
        { prompt: "Write the truth table of an OR gate.", answer: "0 0 → 0; 0 1 → 1; 1 0 → 1; 1 1 → 1" },
        { prompt: "For Y = A·(NOT B) + (NOT A)·B, find Y when A = 0 and B = 1.", answer: "1" },
      ],
      pyqExampleId: "4d682c83-0b34-40f7-a1a1-8cd6869a162a",
      traps: [
        {
          title: "NOR output 1 for one high input",
          body: "NOR gives 1 ONLY when both inputs are 0; any 1 at the input makes it 0.",
        },
      ],
    },
  ],
};
