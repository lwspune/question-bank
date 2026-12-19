import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_AC_REACTANCE_NOTE: SubtopicNote = {
  subtopicName: "AC Voltage Applied to an Inductor and a Capacitor",
  title: "AC Through an Inductor and a Capacitor",
  oneLineDefinition:
    "An inductor opposes ac with reactance X_L = ωL = 2πfL and the current lags the voltage by 90°; a capacitor opposes it with X_C = 1/ωC and the current leads by 90°; both reactances are in ohm, and a capacitor blocks dc.",
  whyItMatters:
    "8 questions: three from 2022, two from 2024, one from 2025 and two from 2026. Bihar asked the formula for X_L (2022), X_L for dc (2022), the unit of reactance (2024), what a capacitor blocks (2024, and again in 2026), the phase of current in a capacitor (2025 and 2026) and capacitive reactance as a short answer (2022).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpac-inductor",
      name: "Inductive reactance",
      intuition:
        "An inductor fights changes in current. The faster the ac swings, the harder it fights, so its opposition grows with frequency; steady dc does not change at all and passes freely.",
      definition:
        "- \\(X_L = \\omega L = 2\\pi fL\\), in ohm.\n" +
        "- \\(X_L \\propto f\\): zero for dc (f = 0), large at high frequency.\n" +
        "- In a pure inductor the **current lags the voltage by 90°** (π/2).\n" +
        "- \\(I_{rms} = \\dfrac{V_{rms}}{X_L}\\).",
      formula: { label: "Inductive reactance", latex: "X_L = \\omega L = 2\\pi f L" },
      authoredExample: {
        prompt: "Find the reactance of a 0.5 H inductor at 60 Hz, and the rms current when it is joined to 120 V rms at that frequency.",
        steps: [
          "\\(X_L = 2\\pi \\times 60 \\times 0.5 = 60\\pi \\approx 188.5\\) Ω.",
          "\\(I_{rms} = \\dfrac{120}{188.5} \\approx 0.64\\) A.",
        ],
        answer: "About 188 Ω; about 0.64 A",
      },
      selfCheckExample: {
        prompt: "The frequency of the supply to an inductor is tripled. What happens to its reactance?",
        steps: ["\\(X_L \\propto f\\), so it triples."],
        answer: "It triples",
      },
      practiceSet: [
        { prompt: "What is the inductive reactance for direct current?", answer: "Zero" },
        { prompt: "What is the unit of reactance?", answer: "Ohm" },
      ],
      pyqExampleId: "9d01f2b6-9ee6-4d56-a160-6b39404f74e3",
      traps: [
        {
          title: "Squaring f or L",
          body: "X_L = 2πfL: both f and L appear to the first power.",
        },
        {
          title: "Henry for reactance",
          body: "Reactance is voltage ÷ current, like resistance: ohm. Henry is the unit of inductance.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpac-capacitor",
      name: "Capacitive reactance",
      intuition:
        "A capacitor never lets charge cross its gap; it only fills and empties. With ac it fills and empties over and over, so current flows in the wires, more easily the faster it swings. With dc it fills once and then everything stops.",
      definition:
        "- \\(X_C = \\dfrac{1}{\\omega C} = \\dfrac{1}{2\\pi fC}\\), in ohm.\n" +
        "- \\(X_C \\propto \\dfrac{1}{f}\\): infinite for dc, so a capacitor **blocks dc** and passes ac.\n" +
        "- In a pure capacitor the **current leads the voltage by 90°**.\n" +
        "- Memory aid: ELI the ICE man (in L, E leads I; in C, I leads E).",
      formula: { label: "Capacitive reactance", latex: "X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi f C}" },
      authoredExample: {
        prompt: "Find the reactance of a 20 μF capacitor at 50 Hz.",
        steps: ["\\(X_C = \\dfrac{1}{2\\pi \\times 50 \\times 20 \\times 10^{-6}} = \\dfrac{1}{2\\pi \\times 10^{-3}} \\approx 159\\) Ω."],
        answer: "About 159 Ω",
      },
      selfCheckExample: {
        prompt: "The frequency is halved. What happens to the capacitive reactance?",
        steps: ["\\(X_C \\propto 1/f\\), so it doubles."],
        answer: "It doubles",
      },
      practiceSet: [
        { prompt: "Which does a capacitor block: ac or dc?", answer: "DC" },
        { prompt: "In a pure capacitor, does the current lead or lag the voltage?", answer: "It leads, by 90°" },
      ],
      pyqExampleId: "74edbdab-9f48-4250-88f8-168b740f9863",
      traps: [
        {
          title: "Current lags in a capacitor",
          body: "In a capacitor the current LEADS the voltage by 90°; it lags in an inductor.",
        },
        {
          title: "X_C grows with frequency",
          body: "X_C = 1/2πfC falls as f rises. A capacitor passes high frequencies easily and blocks dc completely.",
        },
      ],
    },
  ],
};
