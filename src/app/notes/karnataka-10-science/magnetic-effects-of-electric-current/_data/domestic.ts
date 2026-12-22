import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_ME_DOMESTIC_NOTE: SubtopicNote = {
  subtopicName: "Domestic Electric Circuits",
  title: "Home Wiring: the Earth Wire, Overloading and the Fuse",
  oneLineDefinition:
    "Home supply comes on a live and a neutral wire, with an earth wire for safety; a fuse in series melts when overloading or a short circuit makes the current too large, and each circuit has a current rating.",
  whyItMatters:
    "5 questions, the most asked page of the chapter. The earth wire was asked in 2024, 2025 and 2026 (and with the solenoid in 2023), the causes of overloading in 2024 and 2026, the fuse and the short circuit in 2026, precautions against overloading in 2025, and in 2024 whether a heater could run on a circuit of a given current rating.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktsme-earth-wire",
      name: "The three wires and how the earth wire protects you",
      intuition:
        "If a loose live wire touches the metal body of an iron, the body becomes live and whoever touches it gets a shock. The earth wire gives that stray current an easy road into the ground instead of through your body.",
      definition:
        "- The mains supply reaches the house on a **live wire** (usually red insulation) and a **neutral wire** (black insulation). In India the potential difference between them is **220 V**.\n" +
        "- The home supply is **alternating current (AC)**: a current that reverses its direction at equal intervals of time. In India its frequency is **50 Hz**. Board 2023 asked what alternating current is.\n" +
        "- At the meter board the wires pass through the **main fuse** into the electricity meter, and through the **main switch** to the house wiring.\n" +
        "- Appliances are joined **in parallel** across the live and neutral wires, so each gets the same potential difference and has its own switch.\n" +
        "- The **earth wire**, covered in green, runs from the **metallic body** of appliances such as the electric press, toaster, table fan and refrigerator to a **metal plate set deep in the ground** close to the house.\n" +
        "- **How it protects:** it gives a **low-resistance path** for the current. If current leaks to the metal body, it flows to the earth, the body stays at the **potential of the earth**, and the user does not get a severe shock.",
      table: {
        columns: ["Wire", "Insulation colour", "Job"],
        rows: [
          { cells: ["Live wire", "Red", "Brings the current in from the mains"] },
          { cells: ["Neutral wire", "Black", "Completes the circuit back to the mains"] },
          {
            cells: ["Earth wire", "Green", "Joins metal bodies of appliances to a plate in the ground, a safety path for leaking current"],
            noteAmber: "Asked in 2023, 2024, 2025 and 2026.",
          },
        ],
      },
      practiceSet: [
        { prompt: "What is the colour of the insulation on the earth wire?", answer: "Green" },
        { prompt: "Name two appliances whose metal body is joined to the earth wire.", answer: "An electric press and a refrigerator (also a toaster or a table fan)" },
        { prompt: "Why are the appliances in a house joined in parallel?", answer: "So that each gets the same potential difference and can be switched on or off by itself" },
      ],
      pyqExampleId: "d949913e-8972-4c32-80bc-d135aeb06bbe",
      traps: [
        {
          title: "Earth wire said to carry the working current",
          body: "The earth wire carries current only when there is a leak to the metal body. The appliance works on the live and neutral wires.",
        },
        {
          title: "Wire colours swapped",
          body: "Live is red, neutral is black, earth is green. A one-mark item may test the colours alone.",
        },
        {
          title: "\"It is for safety\" with no reason",
          body: "Name the low-resistance path to the earth and say that the metal body stays at the earth's potential, so the user is not badly shocked.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktsme-overload-fuse",
      name: "Overloading, short circuits and the fuse",
      intuition:
        "Push too much current through the house wiring and the wires heat up, which can start a fire. A fuse is the weak link that is meant to melt first, so the rest of the circuit is saved.",
      definition:
        "- **Short circuit:** the live wire and the neutral wire come into **direct contact**, when the insulation is damaged or an appliance is faulty. The current in the circuit **increases abruptly**.\n" +
        "- **Overloading** can also come from an **accidental hike in the supply voltage**, or from **too many appliances on a single socket**.\n" +
        "- **Fuse:** a safety device placed **in series** in the circuit. It is a wire of a metal or alloy of suitable melting point. An unduly high current heats it (Joule heating), it **melts** and breaks the circuit, which protects the wiring and the appliances.\n" +
        "- Write causes and remedies as separate numbered points.",
      table: {
        columns: ["Point", "What to write"],
        rows: [
          {
            cells: ["Causes of overloading", "Live and neutral wires touching (short circuit), a sudden rise in supply voltage, too many appliances on one socket"],
            noteAmber: "Asked in 2024 and 2026.",
          },
          { cells: ["Short circuit", "Live and neutral touch directly; the current rises abruptly"] },
          { cells: ["How a fuse works", "In series; it heats, melts and breaks the circuit when the current is too high"] },
          {
            cells: ["Precautions against overloading", "Do not join many appliances to one socket, do not run many high-power appliances together, use a fuse of the right rating"],
            noteAmber: "Board 2025 asked these precautions.",
          },
        ],
      },
      practiceSet: [
        { prompt: "What happens to the current in a circuit at the time of a short circuit?", answer: "It increases heavily" },
        { prompt: "On which effect of electric current does a fuse work?", answer: "The heating effect" },
        { prompt: "Give two causes of overloading.", answer: "Too many appliances on a single socket, and an accidental rise in the supply voltage" },
      ],
      pyqExampleId: "6c3cf5d7-bf34-40bc-9f71-4006c1488b68",
      traps: [
        {
          title: "Fuse placed in parallel",
          body: "A fuse must be in series, so the whole current passes through it. In parallel it could never cut the circuit.",
        },
        {
          title: "Short circuit called a low current",
          body: "In a short circuit the resistance becomes very small and the current shoots up. That is why the fuse melts.",
        },
        {
          title: "Overloading and short circuit given one cause only",
          body: "When causes are asked, give each one: wires touching, a voltage surge, too many appliances on one socket.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktsme-circuit-rating",
      name: "Can this appliance run on this circuit?",
      intuition:
        "Every circuit in a house is built for a certain largest current. Work out how much current the appliance will draw and compare: below the rating it is safe, above it the fuse will blow.",
      definition:
        "- A house usually has a circuit of **15 A** rating for high-power appliances such as geysers and air coolers, and one of **5 A** for bulbs and fans.\n" +
        "- Current drawn by an appliance: \\(I = \\frac{P}{V}\\), with \\(P\\) in watts.\n" +
        "- If this current is **less than** the circuit's rating, the appliance can be used. If it is **more**, the fuse will melt.\n" +
        "- The largest power a circuit can supply is \\(P = V \\times I_{\\text{rating}}\\).",
      formula: {
        label: "Current drawn by an appliance",
        latex: "I = \\frac{P}{V}",
        symbols: [
          { symbol: "\\(I\\)", meaning: "current drawn, in ampere" },
          { symbol: "\\(P\\)", meaning: "power of the appliance, in watt" },
          { symbol: "\\(V\\)", meaning: "supply voltage, in volt" },
        ],
      },
      authoredExample: {
        prompt: "An oven rated 1.8 kW, 240 V is joined to a circuit of 5 A rating. Can it be used safely? Support your answer.",
        steps: [
          "Given: \\(P = 1.8\\) kW \\(= 1800\\) W, \\(V = 240\\) V.",
          "Current drawn: \\(I = \\frac{1800}{240} = 7.5\\) A.",
          "7.5 A is more than the 5 A rating.",
          "So it cannot be used safely: the fuse will melt. It needs the higher-rated circuit.",
        ],
        answer: "No: it draws 7.5 A, more than 5 A",
      },
      selfCheckExample: {
        prompt: "A circuit at 240 V has a current rating of 10 A. What is the largest total power of appliances it can run?",
        steps: [
          "\\(P = V \\times I = 240 \\times 10\\).",
          "\\(P = 2400\\) W.",
        ],
        answer: "2400 W (2.4 kW)",
      },
      practiceSet: [
        { prompt: "Three 40 W bulbs glow together on a 240 V supply. Find the total current.", answer: "0.5 A", method: "120 W ÷ 240 V" },
        { prompt: "A 3 kW geyser works on 240 V. Can it be joined to a 10 A circuit?", answer: "No. It draws 12.5 A, more than 10 A." },
      ],
      pyqExampleId: "01244617-15a5-44dd-9c12-a4d462ed4a2d",
      traps: [
        {
          title: "Kilowatts used as watts",
          body: "Change kW to W before dividing by the voltage. 1.2 kW is 1200 W.",
        },
        {
          title: "Answer with no support",
          body: "\"Yes\" or \"No\" alone gets no marks. Work out the current and compare it with the rating in a sentence.",
        },
      ],
    },
  ],
};
