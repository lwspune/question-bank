import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_EE_DOMESTIC_NOTE: SubtopicNote = {
  subtopicName: "Domestic Electric Circuits and Safety",
  title: "Home Wiring: Short Circuit, Fuse, MCB and Units Used",
  oneLineDefinition:
    "A home connection has live, neutral and earth wires with 220 V between live and neutral; a short circuit or overloading sends a large current that can start a fire, so a fuse wire or an MCB breaks the circuit.",
  whyItMatters:
    "11 questions, seven of them from board papers. The board asked the current in the main wire for 50 W and 60 W bulbs in parallel (2019), a passage on live, neutral and earth wires, short circuit and fuse (2020), to identify a fuse, an MCB and a galvanometer from figures (2023, 2025), the odd one out among safety items (2025), and the wattage and units of a bulb drawing 0.45 A on 220 V (2026, asked twice). The textbook adds how a short circuit forms and its effect.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1-ee-shortcircuit",
      name: "Live, neutral and earth wires, short circuit and overloading",
      intuition:
        "Normally the current has to pass through an appliance, whose resistance keeps it small. If the live and neutral wires touch, that resistance is skipped and a huge current rushes through, heating the wires.",
      definition:
        "- The home connection has **live**, **neutral** and **earth** wires. The live and the neutral wires have a **potential difference of 220 V**. The earth wire is connected to the **ground**.\n" +
        "- **Short circuit:** because of a fault in the equipment, or if the **plastic coating** on the live and neutral wires gives way, the two wires come in contact. A **large current** flows and produces heat. Inflammable material nearby (wood, cloth, plastic) can **catch fire**.\n" +
        "- **Overloading:** in summer evenings, lights, fans, air conditioners and shops draw huge power together. Excessive current is drawn from the transformer; if its capacity is not enough, its fuse wire melts and the supply shuts down.\n" +
        "- **Precaution:** a fuse wire is used in the circuit (see the next concept).",
      table: {
        columns: ["Term", "What happens"],
        rows: [
          {
            cells: ["Live and neutral wires", "220 V potential difference between them"],
            pyqExampleId: "53f822c8-43fd-4dbc-8fa8-24eb5ca37bdd",
            noteAmber: "Board 2020 set the textbook's own paragraph as a passage: name the two wires, define short circuit, give the use of a fuse.",
          },
          { cells: ["Earth wire", "Connected to the ground"] },
          { cells: ["Short circuit", "Live and neutral wires touch, a large current flows and heats the wires"] },
          { cells: ["Effect of a short circuit", "Inflammable material nearby can catch fire"] },
          { cells: ["Overloading", "Too much power drawn at once, so excessive current is drawn from the transformer"] },
          {
            cells: ["Odd one out: fuse wire, bad conductor, rubber gloves, generator", "Generator: it produces electricity, the other three are for safety"],
            pyqExampleId: "b0c3aebd-6a4b-4e53-8d4f-2d23586dd3fa",
          },
        ],
      },
      practiceSet: [
        { prompt: "To what is the earth wire of a home connection joined?", answer: "To the ground" },
        { prompt: "Why does the supply from a transformer shut down on summer evenings?", answer: "Overloading: excessive current is drawn and the transformer's fuse wire melts" },
        { prompt: "Give two reasons why the live and neutral wires may come in contact.", answer: "A fault in the equipment, or the plastic coating on the wires giving way" },
      ],
      pyqExampleId: "53f822c8-43fd-4dbc-8fa8-24eb5ca37bdd",
      traps: [
        {
          title: "Short circuit and overloading as the same thing",
          body: "A short circuit is live and neutral touching; overloading is too many appliances drawing current at once. Both cause a large current.",
        },
        {
          title: "Earth wire at 220 V",
          body: "The 220 V is between the live and the neutral wires. The earth wire is connected to the ground.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-ee-fuse",
      name: "Fuse wire and MCB",
      intuition:
        "A fuse is a weak link put in the circuit on purpose. When the current becomes dangerous, the weak link gives way first and the rest of the wiring is saved.",
      definition:
        "- **Fuse wire:** as soon as a high current flows in a circuit, the fuse wire **melts and breaks the circuit**, so any mishap is avoided. For the entire house the usual fuse wire is used.\n" +
        "- **Miniature circuit breaker (MCB):** a switch used in homes. When the current in the circuit **suddenly increases**, this switch **opens** and the current stops. Different types of MCBs are in use.\n" +
        "- In a figure question, a glass tube with a thin wire and metal caps is a **cartridge fuse**; a block of switches on a board is an **MCB**; a dial with a pointer at the centre zero is a **galvanometer**, which detects a small current.\n" +
        "- Write the **name and the use** for each figure: the use carries marks too.",
      table: {
        columns: ["Device", "Use"],
        rows: [
          {
            cells: ["Fuse wire", "Melts and breaks the circuit when a high current flows"],
            pyqExampleId: "a8d4b7e3-88d4-4e33-b61e-83c696c82d5d",
            noteAmber: "Board 2023 and 2025 showed a fuse, an MCB and a galvanometer and asked their names and uses.",
          },
          { cells: ["MCB", "Opens and stops the current when the current suddenly increases"] },
          { cells: ["Galvanometer", "Detects a small current; its pointer moves to either side of zero with the direction of current"] },
        ],
      },
      practiceSet: [
        { prompt: "Even in homes with MCBs, what is used for the entire house?", answer: "The usual fuse wire" },
        { prompt: "Why does a fuse wire melt when a very high current flows?", answer: "By Joule's law \\(H = I^2 R t\\), the heat produced is very large, so the wire melts and breaks the circuit" },
      ],
      pyqExampleId: "a8d4b7e3-88d4-4e33-b61e-83c696c82d5d",
      traps: [
        {
          title: "Naming the device without its use",
          body: "Identify questions ask for the name and the use. 'MCB' alone loses the mark for the use; add that it opens when the current suddenly increases.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1-ee-units",
      name: "Wattage and units used by a home appliance",
      intuition:
        "Every appliance at home gets the same 220 V. So the current it draws tells you its wattage, and its wattage and hours of use tell you the units on the bill.",
      definition:
        "- Power of an appliance: **P = V × I**. Home supply is **220 V**.\n" +
        "- Units used = power in kW × time in hours (1 unit = 1 kWh).\n" +
        "- Appliances in **parallel** each get 220 V; the current in the main wire is the sum of their currents: \\(I = \\dfrac{P_1 + P_2}{V}\\).\n" +
        "- Write the answer as a board answer: Given, Formula, Substitution with units, Answer with unit.",
      formula: {
        label: "Wattage and units",
        latex: "P = V \\times I, \\qquad \\text{units} = \\dfrac{P\\,(\\text{W}) \\times t\\,(\\text{h})}{1000}",
      },
      authoredExample: {
        prompt: "A 1000 W heater and a 100 W bulb are joined in parallel on 220 V. Find the current in the main wire.",
        steps: [
          "Given: \\(P_1 = 1000\\ \\text{W}\\), \\(P_2 = 100\\ \\text{W}\\), \\(V = 220\\ \\text{V}\\).",
          "Formula: \\(I = \\dfrac{P_1 + P_2}{V}\\).",
          "Substitution: \\(I = \\dfrac{1000 + 100}{220} = \\dfrac{1100}{220}\\).",
          "\\(I = 5\\ \\text{A}\\).",
        ],
        answer: "5 A",
      },
      selfCheckExample: {
        prompt: "A TV draws 0.5 A from the 220 V home supply and is kept on for 4 hours. Find its power and the units used.",
        steps: [
          "\\(P = V \\times I = 220 \\times 0.5 = 110\\ \\text{W}\\).",
          "Energy \\(= 110\\ \\text{W} \\times 4\\ \\text{h} = 440\\ \\text{Wh}\\).",
          "Units \\(= \\dfrac{440}{1000} = 0.44\\) unit.",
        ],
        answer: "110 W and 0.44 unit",
      },
      practiceSet: [
        { prompt: "A 660 W iron works on 220 V. What current does it draw?", answer: "\\(I = \\dfrac{660}{220} = 3\\ \\text{A}\\)" },
        { prompt: "How many units does a 40 W tube light use in 25 hours?", answer: "\\(40 \\times 25 = 1000\\ \\text{Wh} = 1\\) unit" },
        { prompt: "Two bulbs of 50 W and 150 W are joined in parallel on 200 V. Find the current in the main wire.", answer: "\\(I = \\dfrac{200}{200} = 1\\ \\text{A}\\)" },
      ],
      pyqExampleId: "cce2edec-27e8-4107-a963-5a0446ce3590",
      traps: [
        {
          title: "Answering in Wh when units are asked",
          body: "1 unit is 1 kWh. Divide watt hour by 1000 before you write the units.",
        },
        {
          title: "Adding currents of bulbs in series",
          body: "The rule \\(I = \\dfrac{P_1 + P_2}{V}\\) holds only when the appliances are in parallel, each on the full supply voltage.",
        },
      ],
    },
  ],
};
