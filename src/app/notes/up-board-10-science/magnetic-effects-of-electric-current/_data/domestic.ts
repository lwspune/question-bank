import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_ME_DOMESTIC_NOTE: SubtopicNote = {
  subtopicName: "Domestic Electric Circuits",
  title: "Domestic Electric Circuits, Fuse and Earthing",
  oneLineDefinition:
    "A house is supplied through live, neutral and earth wires; appliances are joined in parallel, and the fuse and the earth wire keep the circuit and its users safe.",
  whyItMatters:
    "17 questions, nearly all written. Four ask you to draw or describe the domestic circuit; the others are the fuse and why it is used, the colours of the three wires, earthing, why appliances are joined in parallel, and the current in a short circuit.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utsme-domestic-circuit",
      name: "The domestic circuit and parallel wiring",
      intuition:
        "Think of the mains as a river and each appliance as a separate channel dug from it. Each channel gets the full flow and can be shut without drying up the others. That is why a house is wired in parallel.",
      definition:
        "- The supply reaches the house through the **live wire** (red, at 220 V) and the **neutral wire** (black, at zero potential), plus an **earth wire** (green). In India the supply is **220 V, 50 Hz**.\n" +
        "- The wires pass through a **main fuse** and the **electricity meter** (which records energy used), then the **main switch** into the **distribution box**.\n" +
        "- Two separate circuits leave the box: a **15 A** circuit for high-power appliances (geyser, iron, cooler) and a **5 A** circuit for bulbs and fans. Each has its own fuse.\n" +
        "- Appliances are joined in **parallel** between live and neutral, each with its own switch.\n" +
        "- **Why parallel:** (1) each appliance gets the **full 220 V**; (2) each can be switched **on or off separately**, and one failing does not stop the others; (3) each draws only the current it needs.\n" +
        "- **Diagram:** pole, meter, main fuse, main switch, distribution box, the 15 A and 5 A circuits with fuses, appliances in parallel, and the earth wire to a buried plate.",
      formula: {
        label: "Supply to a house",
        latex: "220\\ \\text{V}, \\; 50\\ \\text{Hz} \\qquad \\text{power circuit } 15\\ \\text{A} \\qquad \\text{lighting circuit } 5\\ \\text{A}",
      },
      authoredExample: {
        prompt: "Three bulbs in a room are joined in series instead of parallel, and one fuses. What happens, and why is that a reason for parallel wiring?",
        steps: [
          "In series there is only one path for the current.",
          "A fused bulb breaks that path, so all three go out.",
          "In parallel each bulb has its own path, so the other two would stay lit.",
        ],
        answer: "All go out; parallel wiring keeps each appliance independent",
      },
      practiceSet: [
        { prompt: "What is the potential difference between the live and neutral wires in India?", answer: "220 V" },
        { prompt: "Which circuit, 5 A or 15 A, is used for a geyser?", answer: "The 15 A power circuit" },
        { prompt: "Which device records the electrical energy used in a house?", answer: "The electricity meter" },
      ],
      pyqExampleId: "61d04b87-62b5-4ebb-b834-b0c4128b7317",
      traps: [
        {
          title: "One reason for two marks",
          body: "Give two separate reasons for parallel wiring: the full voltage for each, and independent switching.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utsme-wires-earthing",
      name: "Colours of the wires and earthing",
      intuition:
        "If a loose live wire touches a metal iron, the iron's body becomes live and could shock you. The earth wire gives that stray current an easy path straight into the ground, so it goes there instead of through you.",
      definition:
        "- **Live wire:** red insulation; brings current at 220 V.\n" +
        "- **Neutral wire:** black insulation; the return path, at zero potential.\n" +
        "- **Earth wire:** green insulation; joined to a **metal plate buried deep** in the ground near the house.\n" +
        "- **Earthing:** the **metal body** of an appliance (iron, toaster, fridge) is joined to the earth wire. It gives a **low-resistance path** for leakage current.\n" +
        "- If the live wire touches the metal body, the current flows to earth, the body stays at earth's potential, and the user does not get a **severe shock**. The large current usually blows the fuse too.",
      table: {
        columns: ["Wire", "Colour of insulation", "Job"],
        rows: [
          { cells: ["Live", "Red", "Brings current at 220 V"] },
          { cells: ["Neutral", "Black", "Return path, at zero potential"] },
          { cells: ["Earth", "Green", "Safety: carries leakage current to the ground"] },
        ],
      },
      practiceSet: [
        { prompt: "What colour is the insulation on the earth wire?", answer: "Green" },
        { prompt: "Which appliances need earthing?", answer: "Those with a metal body, such as an iron, toaster or refrigerator" },
        { prompt: "Why does earthing protect the user?", answer: "Leakage current flows to the ground through the low-resistance earth wire instead of through the user" },
      ],
      pyqExampleId: "48379b15-a99d-4c95-8d21-5e5833a38da6",
      traps: [
        {
          title: "Earth wire carries the normal current",
          body: "Normal current flows in the live and neutral wires. The earth wire carries current only when there is a fault.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utsme-fuse",
      name: "The fuse, short circuit and overloading",
      intuition:
        "A fuse is a deliberate weak link. It is the thinnest, easiest-melting part of the circuit, so when the current climbs too high it melts first and breaks the circuit before the wiring catches fire.",
      definition:
        "- **Short circuit:** the live and neutral wires touch directly. The resistance becomes almost **zero**, so the current becomes **very large**.\n" +
        "- **Overloading:** too many appliances on one socket, or the supply voltage rising, so too much current is drawn.\n" +
        "- **Electric fuse:** a short wire of **low melting point** (an alloy of tin and lead), joined in **series** with the **live wire**.\n" +
        "- When the current rises above the safe limit, the **heating effect** (\\(H = I^2Rt\\)) melts the fuse and **breaks the circuit**, protecting the appliances and wiring from damage and fire.\n" +
        "- Fuses are rated: 1 A, 2 A, 3 A, 5 A, 10 A, 15 A. Pick a rating just above the appliance's normal current.\n" +
        "- The two common **safety measures** are the **fuse** and **earthing**.",
      formula: {
        label: "Choosing a fuse",
        latex: "I = \\frac{P}{V} \\quad \\text{then pick the next rating above } I",
      },
      authoredExample: {
        prompt: "A 2 kW heater runs on 220 V. Which fuse should be used: 5 A, 10 A or 15 A?",
        steps: [
          "\\(I = \\frac{P}{V} = \\frac{2000}{220} \\approx 9.1\\) A.",
          "The fuse must carry this normal current without melting.",
          "The next rating above 9.1 A is 10 A.",
        ],
        answer: "A 10 A fuse",
      },
      practiceSet: [
        { prompt: "How is a fuse joined in a circuit, and in which wire?", answer: "In series, in the live wire" },
        { prompt: "What happens to the current in a short circuit?", answer: "It becomes very large" },
        { prompt: "Name two safety measures used in domestic circuits.", answer: "The electric fuse and earthing" },
      ],
      pyqExampleId: "b4982de8-5df1-443a-aa7e-0893e955a913",
      traps: [
        {
          title: "High melting point for a fuse",
          body: "A fuse wire must melt easily, so its melting point is low. High melting point is what a bulb filament needs.",
        },
        {
          title: "Fuse in the neutral wire",
          body: "The fuse goes in the live wire. In the neutral wire, a blown fuse would leave the appliance still connected to 220 V.",
        },
      ],
    },
  ],
};
