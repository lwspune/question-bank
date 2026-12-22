import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_AC_TRANSFORMER_NOTE: SubtopicNote = {
  subtopicName: "Transformers",
  title: "Transformers: Mutual Induction, Turns Ratio and Energy Losses",
  oneLineDefinition:
    "A transformer works on mutual induction: the alternating flux of the primary links the secondary, so V_s/V_p = N_s/N_p and, for an ideal one, I_p/I_s = N_s/N_p; a real transformer loses energy by flux leakage, winding resistance, eddy currents (cut by a laminated core) and hysteresis.",
  whyItMatters:
    "4 questions, in every paper from 2024 to 2026. Karnataka asked two sources of energy loss in a real transformer as a short answer (2024), why the core is laminated as an MCQ (2025), and two fill in the blanks: the device that works on mutual induction (2026 Exam 2) and whether the primary-to-secondary current ratio of a step-down transformer is above or below unity (2026 Exam 1).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapac-turns-ratio",
      name: "Mutual induction and the turns ratio",
      intuition:
        "The same changing flux passes through every turn of both coils, so each turn gets the same emf. A coil with more turns collects more volts. Since an ideal transformer cannot create energy, the side with more volts must carry less current.",
      definition:
        "- **Principle:** mutual induction. An alternating current in the primary coil sets up an alternating flux in the soft-iron core; this changing flux induces an emf in the secondary coil.\n" +
        "- **Build:** a primary of \\(N_p\\) turns and a secondary of \\(N_s\\) turns, insulated from each other, on one soft-iron core.\n" +
        "- **Emfs:** \\(\\varepsilon_s = -N_s\\dfrac{d\\phi}{dt}\\) and, with a primary of negligible resistance, \\(v_p = -N_p\\dfrac{d\\phi}{dt}\\). Dividing gives \\(\\dfrac{v_s}{v_p} = \\dfrac{N_s}{N_p}\\).\n" +
        "- **Ideal transformer:** input power = output power, \\(i_pv_p = i_sv_s\\), so \\(\\dfrac{i_p}{i_s} = \\dfrac{v_s}{v_p} = \\dfrac{N_s}{N_p}\\).\n" +
        "- **Step-up:** \\(N_s > N_p\\), so \\(V_s > V_p\\) and \\(I_s < I_p\\). **Step-down:** \\(N_s < N_p\\), so \\(V_s < V_p\\) and \\(I_s > I_p\\), and the ratio \\(I_p/I_s\\) is less than 1.\n" +
        "- It needs ac: a steady dc makes no changing flux, so no emf in the secondary. The frequency is not changed.",
      formula: {
        label: "Ideal transformer relations",
        latex: "\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s}",
        symbols: [
          { symbol: "\\(N_p, N_s\\)", meaning: "number of turns on the primary and the secondary" },
          { symbol: "\\(V_p, V_s\\)", meaning: "primary and secondary voltages" },
          { symbol: "\\(I_p, I_s\\)", meaning: "primary and secondary currents" },
        ],
      },
      authoredExample: {
        prompt: "An ideal transformer has 2000 turns on its primary and 100 on its secondary. The primary is on a 240 V ac supply and the secondary delivers 3 A. Find the output voltage, the primary current and the ratio of primary current to secondary current.",
        steps: [
          "Given: \\(N_p = 2000\\), \\(N_s = 100\\), \\(V_p = 240\\) V, \\(I_s = 3\\) A.",
          "Output voltage: \\(V_s = V_p\\dfrac{N_s}{N_p} = 240 \\times \\dfrac{100}{2000} = 12\\) V.",
          "Primary current: \\(I_p = I_s\\dfrac{N_s}{N_p} = 3 \\times \\dfrac{100}{2000} = 0.15\\) A.",
          "Ratio: \\(\\dfrac{I_p}{I_s} = \\dfrac{0.15}{3} = 0.05\\), less than 1, as for every step-down transformer. Check: \\(240 \\times 0.15 = 12 \\times 3 = 36\\) W.",
        ],
        answer: "12 V; 0.15 A; 0.05",
      },
      selfCheckExample: {
        prompt: "A transformer lowers 11000 V to 440 V. Its primary has 5000 turns. How many turns does its secondary have?",
        steps: ["\\(N_s = N_p\\dfrac{V_s}{V_p} = 5000 \\times \\dfrac{440}{11000} = 200\\)."],
        answer: "200 turns",
      },
      practiceSet: [
        { prompt: "On which principle does a transformer work?", answer: "Mutual induction" },
        { prompt: "Can a transformer raise a steady dc voltage? Give a reason.", answer: "No. A steady current gives no changing flux, so no emf is induced in the secondary." },
        { prompt: "In a step-up transformer, is the secondary current larger or smaller than the primary current?", answer: "Smaller, by the turns ratio \\(N_p/N_s\\)" },
      ],
      pyqExampleId: "b8b21cbb-b67b-44dd-897a-837e445f4360",
      traps: [
        {
          title: "Self-induction picked as the principle",
          body: "A transformer works on MUTUAL induction: the flux of one coil induces an emf in the other. An AC generator in the same list of blanks works on electromagnetic induction in a rotating coil, not on two coils.",
        },
        {
          title: "Current ratio taken the same way as the voltage ratio",
          body: "Voltage goes with turns, current goes against them. In a step-down transformer the secondary current is LARGER, so \\(I_p/I_s\\) is less than unity, not greater.",
        },
        {
          title: "A step-up transformer said to give more power",
          body: "An ideal transformer gives out exactly the power it takes in. Raising the voltage lowers the current in the same ratio.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kapac-energy-loss",
      name: "Energy losses in a real transformer",
      intuition:
        "A transformer in use is warm to the touch. That heat is energy that never reached the secondary: some of the flux misses the secondary, the copper wires heat up, stray currents swirl through the iron, and the iron itself is magnetised back and forth every cycle.",
      definition:
        "The relations of the ideal transformer assume no losses. A real transformer gives out a little less power than it takes in. For each loss learn what **causes** it and how it is **kept small**; a 'give any two' answer needs two named losses, each with one line of cause.",
      table: {
        columns: ["Loss", "Cause", "How it is kept small"],
        rows: [
          { cells: ["Flux leakage", "Part of the primary's flux does not pass through the secondary, through poor core design or air gaps", "Winding the primary and secondary one over the other"] },
          { cells: ["Resistance of the windings", "The wires have resistance, so heat \\(I^2R\\) is produced in them", "Thick wire for the high-current, low-voltage winding"] },
          {
            cells: ["Eddy currents", "The alternating flux induces eddy currents in the iron core, and these heat it", "A laminated core: thin sheets insulated from each other break up the paths of the eddy currents"],
            noteAmber: "Board 2025 asked this as an MCQ: lamination is for eddy currents, not hysteresis or flux leakage.",
            pyqExampleId: "64754df1-369a-4f5f-8f49-a6a6a251f218",
          },
          { cells: ["Hysteresis", "The magnetisation of the core is reversed again and again by the alternating field, and the energy spent appears as heat", "A core of magnetic material with a low hysteresis loss"] },
        ],
      },
      selfCheckExample: {
        prompt: "The iron core of a transformer heats up even when the secondary is left open. Name the two losses that heat the core itself.",
        steps: ["Heat produced inside the iron comes from the currents induced in it and from its repeated magnetisation."],
        answer: "Eddy currents and hysteresis",
      },
      practiceSet: [
        { prompt: "Which energy loss in a transformer is reduced by winding one coil over the other?", answer: "Flux leakage" },
        { prompt: "Name the transformer loss that appears as heat in the copper wires of the coils, and one way to reduce it.", answer: "Resistance of the windings (\\(I^2R\\) heat); use thick wire for the high-current winding." },
      ],
      pyqExampleId: "11a276c2-aa43-4840-90f6-afe1deb8b2c9",
      traps: [
        {
          title: "Lamination said to cut hysteresis",
          body: "A laminated core cuts the EDDY CURRENT loss. Hysteresis loss is cut by choosing a core material with low hysteresis.",
        },
        {
          title: "Two losses named without a word on either",
          body: "In 'give any two sources of energy loss', write the name AND one line of cause for each (eddy currents heat the core; winding resistance produces \\(I^2R\\) heat). Two bare names can lose marks.",
        },
      ],
    },
  ],
};
