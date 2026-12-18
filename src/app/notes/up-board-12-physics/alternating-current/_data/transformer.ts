import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_AC_TRANSFORMER_NOTE: SubtopicNote = {
  subtopicName: "Transformers",
  title: "Transformers",
  oneLineDefinition:
    "A transformer changes an ac voltage by mutual induction between two coils on one iron core; for an ideal one Vₛ/Vₚ = Nₛ/Nₚ = Iₚ/Iₛ, and a real one loses energy in its copper and its core.",
  whyItMatters:
    "9 questions, from every year from 2023 to 2026. The principle of the transformer is asked in seven of them, the step-up transformer with its diagram in 2023 and 2025, and the conditions for an ideal transformer in 2024. Energy losses came in 2023 (twice), 2025 and 2026. The sums: a 2200 V to 220 V transformer of 5000 primary turns at 90% efficiency (2024), a 10 : 1 transformer on 220 V feeding 220 Ω (2025), and a 20 : 1 step-down on 250 V giving 8 A (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppac-transformer-principle",
      name: "Principle, construction and the turns ratio",
      intuition:
        "The primary's alternating current makes an alternating flux, and the iron core carries all of it through the secondary. Every turn of either coil feels the same changing flux, so each turn gets the same emf: more turns on the secondary, more volts out.",
      definition:
        "- **Principle:** mutual induction. An alternating current in the primary sets up a changing flux in the core, which links the secondary and induces an alternating emf in it.\n" +
        "- **Construction:** primary and secondary coils of insulated copper wire wound on a laminated soft-iron core.\n" +
        "- **Ideal transformer** (no flux leakage, coils of zero resistance, no core losses, so input power = output power): \\(\\dfrac{V_s}{V_p} = \\dfrac{N_s}{N_p} = \\dfrac{I_p}{I_s}\\).\n" +
        "- **Transformation ratio** \\(k = \\dfrac{N_s}{N_p}\\). **Step-up:** N_s > N_p, voltage up, current down. **Step-down:** N_s < N_p, voltage down, current up.\n" +
        "- It works only on ac: steady dc gives no changing flux.",
      formula: {
        label: "Ideal transformer",
        latex: "\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s} = k",
      },
      authoredExample: {
        prompt: "A transformer has 100 turns on its primary and 2000 on its secondary. The primary is on 220 V ac. Find the output voltage and say what kind of transformer it is.",
        steps: ["\\(V_s = 220 \\times \\dfrac{2000}{100} = 4400\\) V; N_s > N_p, so it is step-up."],
        answer: "4400 V; step-up",
      },
      selfCheckExample: {
        prompt: "Why does a transformer not work on dc?",
        steps: ["A steady current makes a steady flux, and a steady flux induces no emf."],
        answer: "dc gives no changing flux, so no emf is induced in the secondary",
      },
      practiceSet: [
        { prompt: "On what principle does a transformer work?", answer: "Mutual induction" },
        { prompt: "In a step-up transformer, what happens to the current?", answer: "It is stepped down" },
      ],
      pyqExampleId: "f8b2b2b8-6c91-46d2-adcf-ac64540a607a",
      traps: [
        {
          title: "Current ratio the right way up",
          body: "Voltage goes WITH the turns, current goes AGAINST them: I_p/I_s = N_s/N_p.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppac-transformer-sums",
      name: "Numericals on transformers",
      intuition:
        "Two facts solve almost every transformer sum: the voltages go in the ratio of the turns, and power in equals power out (or power out is the efficiency times power in). Find the side you know fully, then cross over.",
      definition:
        "- Turns and voltage: \\(V_s = V_p \\dfrac{N_s}{N_p}\\), or \\(N_s = N_p \\dfrac{V_s}{V_p}\\).\n" +
        "- Secondary current from the load: \\(I_s = \\dfrac{V_s}{R}\\). Primary current (ideal): \\(I_p = I_s \\dfrac{N_s}{N_p}\\).\n" +
        "- Ideal: \\(V_p I_p = V_s I_s\\). Real: **efficiency** \\(\\eta = \\dfrac{P_{\\text{out}}}{P_{\\text{in}}}\\), so \\(P_{\\text{in}} = \\dfrac{P_{\\text{out}}}{\\eta}\\).",
      formula: {
        label: "Power and efficiency",
        latex: "V_p I_p = V_s I_s\\ (\\text{ideal}), \\qquad \\eta = \\frac{P_{\\text{out}}}{P_{\\text{in}}}",
      },
      authoredExample: {
        prompt: "An ideal transformer with turns ratio 10 : 1 (primary to secondary) is on 230 V and feeds a 5 Ω load. Find the secondary voltage, the two currents and the power.",
        steps: [
          "\\(V_s = \\dfrac{230}{10} = 23\\) V; \\(I_s = \\dfrac{23}{5} = 4.6\\) A.",
          "\\(I_p = \\dfrac{4.6}{10} = 0.46\\) A; \\(P = 23 \\times 4.6 = 105.8\\) W.",
        ],
        answer: "23 V; 4.6 A and 0.46 A; about 106 W",
      },
      selfCheckExample: {
        prompt: "A transformer of efficiency 90% delivers 4.5 kW. What power does it take in?",
        steps: ["\\(P_{\\text{in}} = \\dfrac{4.5}{0.9} = 5\\) kW."],
        answer: "5 kW",
      },
      practiceSet: [
        { prompt: "A step-down transformer changes 2200 V to 110 V with 4000 primary turns. Find the secondary turns.", answer: "200" },
      ],
      pyqExampleId: "e442337e-ee18-4337-a57c-15d07120bd44",
      traps: [
        {
          title: "Ratio given primary to secondary",
          body: "A ratio 20 : 1 is N_p : N_s. Check which coil is which before dividing.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uppac-transformer-losses",
      name: "Energy losses in a real transformer",
      intuition:
        "A real transformer gets warm, and the warmth is wasted energy. It leaks away in the copper of the coils, in the iron of the core, and through flux that never reaches the secondary. Each loss has its own cure.",
      definition:
        "A real transformer's output power is less than its input. The four losses and how each is reduced:",
      table: {
        columns: ["Loss", "Cause", "How it is reduced"],
        rows: [
          { cells: ["Copper loss", "Heat in the resistance of the windings", "Thick copper wire of low resistance"] },
          { cells: ["Eddy current (iron) loss", "Currents induced in the iron core heat it", "A laminated core of thin insulated sheets"], pyqExampleId: "9f8a5f35-48d8-444f-b512-bcb5efd000c9" },
          { cells: ["Hysteresis loss", "Energy used in magnetising the core again and again", "A soft-iron core with a narrow hysteresis loop"] },
          { cells: ["Flux leakage", "Not all the primary's flux passes through the secondary", "Winding the coils one over the other on a well-designed core"] },
        ],
      },
      practiceSet: [
        { prompt: "Name two energy losses in a transformer.", answer: "Copper loss and eddy current loss (also hysteresis loss and flux leakage)" },
        { prompt: "Why is the core of a transformer laminated?", answer: "To reduce eddy current loss" },
      ],
      pyqExampleId: "9f8a5f35-48d8-444f-b512-bcb5efd000c9",
      traps: [
        {
          title: "Hard steel core",
          body: "The core is SOFT iron: it is magnetised and demagnetised easily, which keeps the hysteresis loss small.",
        },
      ],
    },
  ],
};
