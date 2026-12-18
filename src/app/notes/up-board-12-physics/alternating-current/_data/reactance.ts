import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_AC_REACTANCE_NOTE: SubtopicNote = {
  subtopicName: "AC Voltage Applied to an Inductor and a Capacitor",
  title: "AC Voltage Applied to an Inductor and a Capacitor",
  oneLineDefinition:
    "An inductor opposes ac with reactance ωL and makes the current lag the voltage by 90°; a capacitor opposes it with 1/ωC and makes the current lead by 90°.",
  whyItMatters:
    "6 questions, from the 2023, 2025 and 2026 papers. The phase difference in a pure inductor (2023), and why the square root of henry over farad is an ohm (2023). In 2025: the reactance and current of a 15 μF capacitor on 220 V, 50 Hz, the capacitor to put in series with a 50 W, 100 V lamp on 200 V mains, and what raising the frequency does to the currents through a resistor, an inductor and a capacitor. In 2026, picking the capacitive and the resistive circuit from V and I graphs.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppac-inductor",
      name: "AC through a pure inductor",
      intuition:
        "An inductor fights every change of current. With ac the current is always changing, so the coil pushes back all the time, and it pushes harder the faster the current swings. The current can never catch up: it peaks a quarter cycle after the voltage.",
      definition:
        "- \\(V = V_0\\sin\\omega t\\) across an inductor L gives \\(i = i_0\\sin\\left(\\omega t - \\dfrac{\\pi}{2}\\right)\\): the **voltage leads the current by π/2** (90°).\n" +
        "- **Inductive reactance:** \\(X_L = \\omega L = 2\\pi f L\\), in ohms. \\(i_0 = \\dfrac{V_0}{X_L}\\).\n" +
        "- X_L rises with frequency: an inductor passes dc freely (X_L = 0 at f = 0) and blocks high frequencies.\n" +
        "- Units: henry = Ω s and farad = s/Ω, so \\(\\sqrt{\\text{H}/\\text{F}}\\) is an ohm.\n" +
        "- Average power in a pure inductor is zero.",
      formula: {
        label: "Pure inductor",
        latex: "X_L = \\omega L = 2\\pi f L, \\qquad i_0 = \\frac{V_0}{X_L}, \\qquad \\text{V leads i by } \\frac{\\pi}{2}",
      },
      authoredExample: {
        prompt: "A 0.2 H inductor of negligible resistance is joined to a 220 V, 50 Hz supply. Find its reactance and the rms current.",
        steps: [
          "\\(X_L = 2\\pi \\times 50 \\times 0.2 = 62.8\\) Ω.",
          "\\(I_{\\text{rms}} = \\dfrac{220}{62.8} = 3.5\\) A.",
        ],
        answer: "62.8 Ω; 3.5 A",
      },
      selfCheckExample: {
        prompt: "The frequency of the supply to an inductor is doubled. What happens to the current?",
        steps: ["\\(X_L \\propto f\\) doubles, so the current halves."],
        answer: "It halves",
      },
      practiceSet: [
        { prompt: "In a pure inductive circuit, which leads and by how much?", answer: "The voltage leads the current by π/2" },
        { prompt: "What is the reactance of an inductor for dc?", answer: "Zero" },
      ],
      pyqExampleId: "3eb36cc8-ffcb-4840-8721-7b5698a8a42f",
      traps: [
        {
          title: "Which one leads",
          body: "In an inductor the VOLTAGE leads; in a capacitor the CURRENT leads. A memory aid: CIVIL, C: I before V, L: V before I.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppac-capacitor",
      name: "AC through a pure capacitor",
      intuition:
        "No charge crosses the gap of a capacitor, yet ac seems to pass: the plates charge one way, then the other, so current flows back and forth in the wires. The faster the swings, the more charge moves each second, so a capacitor lets high frequencies through more easily.",
      definition:
        "- \\(V = V_0\\sin\\omega t\\) across a capacitor C gives \\(i = i_0\\sin\\left(\\omega t + \\dfrac{\\pi}{2}\\right)\\): the **current leads the voltage by π/2**.\n" +
        "- **Capacitive reactance:** \\(X_C = \\dfrac{1}{\\omega C} = \\dfrac{1}{2\\pi f C}\\), in ohms. \\(i_0 = \\dfrac{V_0}{X_C}\\).\n" +
        "- X_C falls as frequency rises: a capacitor blocks dc (X_C infinite at f = 0) and passes high frequencies.\n" +
        "- **Capacitor in series with a lamp** (to drop voltage without heat): the lamp's and capacitor's voltages are 90° apart, so \\(V^2 = V_R^2 + V_C^2\\). Find V_C, then \\(X_C = \\dfrac{V_C}{I}\\) and C.\n" +
        "- Average power in a pure capacitor is zero.",
      formula: {
        label: "Pure capacitor",
        latex: "X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi f C}, \\qquad i_0 = \\frac{V_0}{X_C}, \\qquad \\text{i leads V by } \\frac{\\pi}{2}",
      },
      authoredExample: {
        prompt: "A 50 μF capacitor is joined to a 110 V, 60 Hz supply. Find its reactance and the rms current.",
        steps: [
          "\\(X_C = \\dfrac{1}{2\\pi \\times 60 \\times 50 \\times 10^{-6}} = \\dfrac{1}{0.01885} = 53\\) Ω.",
          "\\(I_{\\text{rms}} = \\dfrac{110}{53} = 2.1\\) A.",
        ],
        answer: "53 Ω; 2.1 A",
      },
      selfCheckExample: {
        prompt: "On a V and I against time graph, how do you recognise a capacitive circuit?",
        steps: ["The current reaches its peak a quarter cycle BEFORE the voltage."],
        answer: "The current curve leads the voltage curve by a quarter cycle",
      },
      practiceSet: [
        { prompt: "What is the reactance of a capacitor for dc?", answer: "Infinite" },
        { prompt: "Why is a capacitor rather than a resistor used to drop voltage for a lamp on ac?", answer: "It uses no average power, so no energy is wasted as heat" },
      ],
      pyqExampleId: "e1fe8282-3ae7-48e1-ba88-b739aa39bfbd",
      traps: [
        {
          title: "Subtracting voltages directly",
          body: "For a lamp and a capacitor in series, 200 V − 100 V is NOT the capacitor's voltage. They add as phasors: V_C = √(200² − 100²).",
        },
        {
          title: "Microfarads left as they are",
          body: "15 μF is 15 × 10⁻⁶ F. Put it in metres-kilogram-second units before using 1/(2πfC).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uppac-frequency",
      name: "How R, L and C respond to frequency",
      intuition:
        "Turn up the frequency of the supply and three components behave three ways. A resistor does not notice. A coil resists harder. A capacitor gives way. With the same voltage, their currents go flat, down and up.",
      definition:
        "Only the reactances depend on frequency; the resistance does not. With the supply voltage fixed, the current through each part is the voltage divided by its opposition, so the opposition decides how the current moves.",
      table: {
        columns: ["Component", "Opposition to ac", "As the frequency rises", "Current", "Phase of current"],
        rows: [
          { cells: ["Resistor", "Resistance R", "Unchanged", "Unchanged", "In phase with the voltage"] },
          { cells: ["Inductor", "Reactance ωL", "Rises in proportion to f", "Falls", "Lags by 90°"], pyqExampleId: "d9a35344-5656-4745-84cb-b81a959dcba2" },
          { cells: ["Capacitor", "Reactance 1/ωC", "Falls as 1/f", "Rises", "Leads by 90°"] },
          { cells: ["Any of them on dc", "Inductor: none; capacitor: infinite", "No change in time", "Inductor passes it; capacitor blocks it", "Not defined"] },
        ],
      },
      practiceSet: [
        { prompt: "Three circuits with R, L and C carry equal currents. The frequency is increased. What happens to each current?", answer: "R: unchanged; L: decreases; C: increases" },
      ],
      pyqExampleId: "d9a35344-5656-4745-84cb-b81a959dcba2",
      traps: [
        {
          title: "Capacitor blocks ac",
          body: "A capacitor blocks DC. It lets ac through, and more easily the higher the frequency.",
        },
      ],
    },
  ],
};
