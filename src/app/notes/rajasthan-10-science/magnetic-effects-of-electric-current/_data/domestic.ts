import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_ME_DOMESTIC_NOTE: SubtopicNote = {
  subtopicName: "Domestic Electric Circuits",
  title: "Wiring a House: Earth Wire, Fuse and Parallel Connection",
  oneLineDefinition:
    "A house gets electricity through a live, a neutral and an earth wire; appliances are joined in parallel, and a fuse in series melts to cut off an unsafe current.",
  whyItMatters:
    "4 questions. The fuse was asked twice: why it is used, as a written answer (2025), and its function, as a one-line answer (2026). The 2024 MCQ asked what the earth wire is used as, and the 2026 paper asked how appliances are connected in a house and why.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtsme-earth-safety",
      name: "Live, neutral and earth wires",
      intuition:
        "Electricity reaches a house through two wires that carry it, and a third wire that normally carries nothing at all. That third wire is there only for the day something goes wrong.",
      definition:
        "- The supply comes through a **live wire** (red insulation) and a **neutral wire** (black insulation). The potential difference between them is **220 V** in India.\n" +
        "- The wires pass through a **main fuse** into the electricity meter, then through the main switch to the house.\n" +
        "- The **earth wire** (green insulation) is joined to a metal plate buried deep in the earth near the house.\n" +
        "- The metal body of an appliance such as an electric press, toaster, table fan or refrigerator is joined to the earth wire. It gives a **low-resistance path**, so any current that leaks to the body flows to the earth, keeping the body at the earth's potential. The user does not get a severe shock.\n" +
        "- So the earth wire is a **safety measure**.",
      table: {
        columns: ["Wire", "Colour of insulation", "Job"],
        rows: [
          { cells: ["Live", "Red", "Brings the current in"] },
          { cells: ["Neutral", "Black", "Completes the circuit"] },
          { cells: ["Earth", "Green", "Safety: carries leaked current to the ground"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the colour of the insulation on the earth wire?", answer: "Green" },
        { prompt: "Why is the metal body of a refrigerator joined to the earth wire?", answer: "So that any leaked current flows to the earth through a low-resistance path, and the user does not get a severe shock" },
        { prompt: "What is the potential difference between the live and neutral wires in India?", answer: "220 V" },
      ],
      pyqExampleId: "60b7f8e6-c0f4-4059-8783-47ff02ac6a7a",
      traps: [
        {
          title: "Earth wire as an energy saver",
          body: "The earth wire saves no electricity and regulates nothing. Its only job is safety.",
        },
        {
          title: "Live and neutral colours swapped",
          body: "Live is red, neutral is black, earth is green.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtsme-fuse-cutoff",
      name: "The electric fuse",
      intuition:
        "A fuse is a deliberately weak link. When the current grows too large, the thin fuse wire heats up and melts first, breaking the circuit before the wiring or an appliance can be damaged.",
      definition:
        "- A **fuse** is connected **in series** in the circuit. It protects the appliances and the circuit from damage due to **overloading**.\n" +
        "- **Overloading** happens when the live and neutral wires touch directly (**short-circuiting**, when insulation is damaged or an appliance is faulty), when the supply voltage rises suddenly, or when too many appliances are joined to one socket.\n" +
        "- In these cases the current rises sharply. The **Joule heating** in the fuse wire **melts** it and **breaks the circuit**.\n" +
        "- A house has a **15 A** circuit for high-power appliances such as geysers and a **5 A** circuit for bulbs and fans.\n" +
        "- The current an appliance draws is found from its power: I = P ÷ V.",
      formula: {
        label: "Current drawn by an appliance",
        latex: "I = \\dfrac{P}{V}",
        symbols: [
          { symbol: "\\(I\\)", meaning: "current drawn, in ampere" },
          { symbol: "\\(P\\)", meaning: "power of the appliance, in watt" },
          { symbol: "\\(V\\)", meaning: "supply voltage, 220 V" },
        ],
      },
      authoredExample: {
        prompt: "A heater of 1.5 kW is plugged into a 220 V circuit rated at 5 A. What current does it draw, and what will happen?",
        steps: [
          "Given: P = 1.5 kW = 1500 W, V = 220 V.",
          "Formula: \\(I = \\dfrac{P}{V}\\).",
          "Substitution: \\(I = \\dfrac{1500\\ \\text{W}}{220\\ \\text{V}} = 6.8\\ \\text{A}\\) (about).",
          "6.8 A is more than the 5 A rating, so the circuit is overloaded and the fuse melts. The heater should be used on the 15 A circuit.",
        ],
        answer: "About 6.8 A; the circuit is overloaded and the fuse blows",
      },
      selfCheckExample: {
        prompt: "A mixer of 660 W runs on 220 V. What current does it draw? Is the 5 A circuit safe for it?",
        steps: [
          "\\(I = \\dfrac{660\\ \\text{W}}{220\\ \\text{V}} = 3\\ \\text{A}\\).",
          "3 A is below 5 A, so the 5 A circuit is safe.",
        ],
        answer: "3 A; yes, the 5 A circuit is safe",
      },
      practiceSet: [
        { prompt: "How is a fuse connected in a circuit: in series or in parallel?", answer: "In series" },
        { prompt: "What is short-circuiting?", answer: "The live and neutral wires come in direct contact, and the current rises suddenly" },
        { prompt: "What melts the fuse wire when the current is too large?", answer: "The heat produced by the current in it (Joule heating)" },
      ],
      pyqExampleId: "ca9f635e-d58c-4527-b799-27628ff1ecc4",
      traps: [
        {
          title: "Saying a fuse controls the current",
          body: "A fuse does not reduce or regulate the current. It melts and breaks the circuit when the current becomes unsafe.",
        },
        {
          title: "Naming one cause only",
          body: "For \"why is a fuse used\", name overloading and short-circuiting, then say what the fuse prevents: damage to the wiring and appliances.",
        },
        {
          title: "Power not changed to watt",
          body: "Change kW to W before dividing by the voltage: 1 kW = 1000 W. Dividing the kW figure by 220 gives a current a thousand times too small.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtsme-parallel-homes",
      name: "Why appliances are joined in parallel",
      intuition:
        "If the lights in a house were strung one after another, switching off the fan would plunge the whole house into darkness. Joining each appliance on its own branch lets each one work, or stop, by itself.",
      definition:
        "- Appliances in a house are connected **in parallel**, each with its own switch.\n" +
        "- In parallel each appliance gets the **same potential difference**, the full 220 V.\n" +
        "- Each can be switched on or off **without affecting the others**, and if one fails the rest keep working.\n" +
        "- Each appliance draws only the current it needs.",
      table: {
        columns: ["Point", "Parallel (used in houses)", "Series (not used)"],
        rows: [
          { cells: ["Voltage on each appliance", "Full 220 V", "Shared, so each gets less"] },
          { cells: ["Switching one off", "Others keep working", "All stop"] },
          { cells: ["One appliance fails", "Others keep working", "The whole circuit breaks"] },
        ],
      },
      practiceSet: [
        { prompt: "What potential difference does each appliance get when joined in parallel to the 220 V mains?", answer: "The full 220 V" },
        { prompt: "Two bulbs are joined in series and one fuses. What happens to the other?", answer: "It goes off too, because the circuit is broken" },
        { prompt: "Does each appliance in a house have its own switch?", answer: "Yes, so it can be switched on or off by itself" },
      ],
      pyqExampleId: "394069cd-1247-4be2-a6e7-c11c27988cbe",
      traps: [
        {
          title: "Answering \"series\"",
          body: "House wiring is parallel. In series, one switch or one fault would stop every appliance.",
        },
        {
          title: "A bare answer with no reason",
          body: "The question asks why. Give at least two reasons: equal voltage for each appliance, and each one switched on or off on its own.",
        },
      ],
    },
  ],
};
