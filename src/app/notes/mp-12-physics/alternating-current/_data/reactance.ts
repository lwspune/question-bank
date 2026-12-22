import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_AC_REACTANCE_NOTE: SubtopicNote = {
  subtopicName: "AC Voltage Applied to an Inductor and a Capacitor",
  title: "AC Through a Pure Inductor and a Pure Capacitor",
  oneLineDefinition:
    "An ideal inductor has zero resistance and opposes ac only by its reactance X_L = ωL, with the current lagging the voltage by π/2; a capacitor opposes ac by X_C = 1/ωC, with the current leading the voltage by π/2; both reactances are in ohm.",
  whyItMatters:
    "2 questions, both from the 2023 paper: a blank on the ohmic resistance of an ideal inductor and an MCQ on the phase difference between current and voltage in a pure capacitor. MP has not yet set a reactance numerical, but X_L and X_C are needed in every series LCR answer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppac-inductor",
      name: "A pure inductor: reactance and phase",
      intuition:
        "An inductor resists any change in its current. Alternating current changes all the time, so the inductor holds it back, and it holds back harder the faster the current swings. A steady dc does not change, so an ideal inductor lets it through freely.",
      definition:
        "- **Ideal (pure) inductor:** its windings have **zero resistance**. It opposes ac only through the self-induced emf.\n" +
        "- With \\(v = v_m\\sin\\omega t\\), the loop rule gives \\(v = L\\dfrac{di}{dt}\\), so \\(i = i_m\\sin\\left(\\omega t - \\dfrac{\\pi}{2}\\right)\\) with \\(i_m = \\dfrac{v_m}{\\omega L}\\).\n" +
        "- **Inductive reactance:** \\(X_L = \\omega L = 2\\pi\\nu L\\), SI unit ohm. It is zero for dc and grows in proportion to the frequency.\n" +
        "- **Phase:** the current **lags** the voltage by π/2 (a quarter of a cycle).",
      formula: { label: "Inductive reactance", latex: "X_L = \\omega L = 2\\pi \\nu L" },
      authoredExample: {
        prompt: "A 0.2 H inductor of negligible resistance is joined to a 100 V, 50 Hz ac supply. Find its reactance and the rms current.",
        steps: [
          "Given: \\(L = 0.2\\) H, \\(V = 100\\) V, \\(\\nu = 50\\) Hz.",
          "Reactance: \\(X_L = 2\\pi\\nu L = 2\\pi \\times 50 \\times 0.2 = 20\\pi \\approx 62.8\\) Ω.",
          "RMS current: \\(I = \\dfrac{V}{X_L} = \\dfrac{100}{62.8} \\approx 1.59\\) A.",
        ],
        answer: "About 62.8 Ω; about 1.59 A",
      },
      selfCheckExample: {
        prompt: "An inductor has a reactance of 40 Ω at 25 Hz. What is its reactance at 100 Hz?",
        steps: ["\\(X_L \\propto \\nu\\). The frequency is four times, so \\(X_L = 4 \\times 40 = 160\\) Ω."],
        answer: "160 Ω",
      },
      practiceSet: [
        { prompt: "What is the reactance of an inductor to a direct current?", answer: "Zero, because \\(\\nu = 0\\)" },
        { prompt: "In a pure inductor, by what phase does the current lag the voltage?", answer: "π/2" },
        { prompt: "What is the SI unit of inductive reactance?", answer: "Ohm" },
      ],
      pyqExampleId: "3314a194-d7ae-4185-943f-478f903834d7",
      traps: [
        {
          title: "Reactance written for resistance",
          body: "An ideal inductor has zero RESISTANCE, though its REACTANCE ωL can be large. A blank on its ohmic resistance wants zero, not ωL.",
        },
        {
          title: "Henry as the unit of reactance",
          body: "Reactance is voltage ÷ current, like resistance, so its unit is the ohm. The henry is the unit of inductance.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppac-capacitor",
      name: "A pure capacitor: reactance and phase",
      intuition:
        "No charge crosses the gap of a capacitor; its plates only charge and discharge. On ac they do this again and again, so current keeps flowing in the wires, and the faster the swing, the easier it flows. On dc the plates charge once and the current stops.",
      definition:
        "- With \\(v = v_m\\sin\\omega t\\), \\(q = Cv\\) and \\(i = \\dfrac{dq}{dt}\\) give \\(i = i_m\\sin\\left(\\omega t + \\dfrac{\\pi}{2}\\right)\\) with \\(i_m = \\omega C v_m\\).\n" +
        "- **Capacitive reactance:** \\(X_C = \\dfrac{1}{\\omega C} = \\dfrac{1}{2\\pi\\nu C}\\), SI unit ohm. It falls as the frequency rises.\n" +
        "- For dc (\\(\\nu = 0\\)) \\(X_C\\) is infinite: current flows only for the short time the capacitor charges.\n" +
        "- **Phase:** the current **leads** the voltage by π/2. In an inductor it lags; in a capacitor it leads.",
      formula: { label: "Capacitive reactance", latex: "X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi \\nu C}" },
      authoredExample: {
        prompt: "A 25 μF capacitor is joined to a 200 V, 100 Hz ac supply. Find its reactance and the rms current.",
        steps: [
          "Given: \\(C = 25 \\times 10^{-6}\\) F, \\(V = 200\\) V, \\(\\nu = 100\\) Hz.",
          "Reactance: \\(X_C = \\dfrac{1}{2\\pi \\times 100 \\times 25 \\times 10^{-6}} = \\dfrac{1}{0.0157} \\approx 63.7\\) Ω.",
          "RMS current: \\(I = \\dfrac{V}{X_C} = \\dfrac{200}{63.7} \\approx 3.14\\) A.",
        ],
        answer: "About 63.7 Ω; about 3.14 A",
      },
      selfCheckExample: {
        prompt: "The frequency of the supply to a capacitor is made three times. What happens to its reactance?",
        steps: ["\\(X_C \\propto \\dfrac{1}{\\nu}\\), so it becomes one third."],
        answer: "It becomes one third",
      },
      practiceSet: [
        { prompt: "What is the reactance of a capacitor to a direct current?", answer: "Infinite, so a steady current cannot flow" },
        { prompt: "Which reactance grows as the frequency rises: \\(X_L\\) or \\(X_C\\)?", answer: "\\(X_L\\); \\(X_C\\) falls" },
      ],
      pyqExampleId: "9a803c0a-a02c-42d3-85ac-d99b63d57a94",
      traps: [
        {
          title: "Lead and lag swapped",
          body: "In a capacitor the current LEADS the voltage by π/2; in an inductor the current LAGS by π/2. Fix one and the other follows.",
        },
        {
          title: "X_C taken to rise with frequency",
          body: "\\(X_C = 1/2\\pi\\nu C\\) falls as the frequency rises. A capacitor passes high frequencies easily and blocks a steady dc.",
        },
      ],
    },
  ],
};
