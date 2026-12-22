import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_AC_TRANSFORMER_NOTE: SubtopicNote = {
  subtopicName: "Transformers",
  title: "Transformers: Turns, Voltages, Currents and Energy Losses",
  oneLineDefinition:
    "A transformer raises or lowers an alternating voltage by mutual induction between two coils on one soft-iron core: V_s/V_p = N_s/N_p, and for an ideal transformer I_s/I_p = N_p/N_s, while a real one loses some energy to flux leakage, winding resistance, eddy currents and hysteresis.",
  whyItMatters:
    "2 questions, both written answers: three energy losses in a transformer and how each is cut down (2023), and the relation between the numbers of turns and the currents in the two coils (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpac-turns-ratio",
      name: "Principle and the turns ratio for voltage and current",
      intuition:
        "Both coils sit on one iron core, so the same changing flux passes through every turn of each, and every turn gets the same emf. More turns on the output side means more volts out. The energy in cannot grow on the way through, so a rise in voltage comes with a fall in current.",
      definition:
        "Derivation (NCERT symbols), one step a line:\n" +
        "- **Principle:** mutual induction. An alternating current in the primary sets up an alternating flux in the core, which induces an emf in the secondary.\n" +
        "- **Construction:** a primary of \\(N_p\\) turns and a secondary of \\(N_s\\) turns, insulated from each other, on a soft-iron core.\n" +
        "- If φ is the flux in each turn: \\(\\varepsilon_s = -N_s\\dfrac{d\\phi}{dt}\\) and the back emf of the primary \\(\\varepsilon_p = -N_p\\dfrac{d\\phi}{dt}\\).\n" +
        "- With negligible resistance, \\(v_p = \\varepsilon_p\\) and \\(v_s = \\varepsilon_s\\), so \\(\\dfrac{v_s}{v_p} = \\dfrac{N_s}{N_p}\\).\n" +
        "- **Ideal transformer** (no energy lost): input power = output power, \\(i_pv_p = i_sv_s\\).\n" +
        "- So \\(\\dfrac{i_s}{i_p} = \\dfrac{v_p}{v_s} = \\dfrac{N_p}{N_s}\\): the currents are in the INVERSE ratio of the turns.\n" +
        "- It works only on ac; the frequency of the output is the same as the input.",
      formula: {
        label: "Ideal transformer relations",
        latex: "\\frac{V_s}{V_p} = \\frac{N_s}{N_p}, \\qquad \\frac{I_s}{I_p} = \\frac{N_p}{N_s}",
        symbols: [
          { symbol: "\\(N_p, N_s\\)", meaning: "numbers of turns in the primary and the secondary" },
          { symbol: "\\(V_p, V_s\\)", meaning: "voltages across the primary and the secondary" },
          { symbol: "\\(I_p, I_s\\)", meaning: "currents in the primary and the secondary" },
        ],
      },
      authoredExample: {
        prompt: "An ideal transformer has 4000 turns on the primary and 200 on the secondary. The primary is on a 220 V ac line and the secondary supplies 8 A. Find the secondary voltage and the primary current.",
        steps: [
          "Given: \\(N_p = 4000\\), \\(N_s = 200\\), \\(V_p = 220\\) V, \\(I_s = 8\\) A.",
          "Secondary voltage: \\(V_s = V_p\\dfrac{N_s}{N_p} = 220 \\times \\dfrac{200}{4000} = 11\\) V.",
          "Primary current: \\(I_p = I_s\\dfrac{N_s}{N_p} = 8 \\times \\dfrac{200}{4000} = 0.4\\) A.",
          "Check: \\(V_pI_p = 220 \\times 0.4 = 88\\) W and \\(V_sI_s = 11 \\times 8 = 88\\) W.",
        ],
        answer: "11 V; 0.4 A (a step-down transformer)",
      },
      selfCheckExample: {
        prompt: "A transformer gives 23 V from a 230 V line. Its secondary has 50 turns. How many turns has its primary?",
        steps: ["\\(N_p = N_s\\dfrac{V_p}{V_s} = 50 \\times \\dfrac{230}{23} = 500\\)."],
        answer: "500 turns",
      },
      practiceSet: [
        { prompt: "An ideal step-up transformer raises the voltage ten times. What happens to the current?", answer: "It becomes one tenth, so that the power stays the same" },
        { prompt: "Why does a transformer not work on a steady dc?", answer: "A steady current gives a steady flux, and a flux that does not change induces no emf in the secondary." },
        { prompt: "In which type of transformer is \\(N_s > N_p\\)?", answer: "A step-up transformer" },
      ],
      pyqExampleId: "36d85780-8168-4df3-afb2-91d39f986ef5",
      traps: [
        {
          title: "Current ratio written like the voltage ratio",
          body: "Voltage goes WITH the turns, \\(V_s/V_p = N_s/N_p\\); current goes AGAINST them, \\(I_s/I_p = N_p/N_s\\). The coil with more turns carries the smaller current.",
        },
        {
          title: "Self-induction given as the principle",
          body: "A transformer works on MUTUAL induction: the changing flux of the primary induces the emf in the other coil.",
        },
        {
          title: "Step-up said to give more power",
          body: "An ideal transformer gives out exactly the power it takes in. Raising the voltage lowers the current in the same ratio.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjpac-energy-losses",
      name: "Energy losses in a transformer and how they are reduced",
      intuition:
        "A working transformer feels warm. That heat is energy that never reached the secondary: some lost in the copper wire, some in stray currents swirling in the iron, some in magnetising the iron back and forth, and some carried by flux that misses the secondary coil.",
      definition:
        "The turns relations hold for an ideal transformer. A real one loses a little energy, so its output power is slightly less than its input. Each loss has a **cause** and a **cure**; a full answer gives both.\n" +
        "- Long-distance supply uses transformers: the voltage is stepped up at the power station so the current, and with it the \\(I^2R\\) loss in the lines, is small, then stepped down at sub-stations near the users.",
      table: {
        columns: ["Energy loss", "Cause", "How it is reduced"],
        rows: [
          { cells: ["Copper loss (resistance of the windings)", "The wire of the coils has resistance, so heat \\(I^2R\\) is produced in it", "Using thick copper wire for the high-current, low-voltage winding"] },
          {
            cells: ["Eddy current loss", "The alternating flux induces eddy currents in the iron core, which heat it", "Making the core of thin laminated sheets insulated from each other"],
            noteAmber: "Board 2023 asked any three losses with their cures: give the cause and the cure for each one.",
          },
          { cells: ["Hysteresis loss", "The core is magnetised and demagnetised again and again, and the energy spent appears as heat", "Using a core of a magnetic material with low hysteresis loss, such as soft iron"] },
          { cells: ["Flux leakage", "Some flux of the primary does not pass through the secondary, through poor core design or air gaps", "Winding the primary and the secondary one over the other"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which loss in a transformer is cut down by using thick wire for the windings?",
        steps: ["Thick wire has a low resistance, so less heat \\(I^2R\\) is produced in the coils."],
        answer: "Copper loss (the resistance of the windings)",
      },
      practiceSet: [
        { prompt: "Why is the core of a transformer laminated?", answer: "The thin insulated sheets break the paths of the eddy currents, so less heat is produced in the core." },
        { prompt: "Why is soft iron chosen for the core of a transformer?", answer: "It has a low hysteresis loss, so little energy is spent in magnetising it again and again." },
      ],
      pyqExampleId: "4428143a-36dd-4151-9cf5-794942d867dd",
      traps: [
        {
          title: "Lamination said to cut hysteresis",
          body: "A laminated core cuts the EDDY CURRENT loss. Hysteresis loss is cut by the choice of core material.",
        },
        {
          title: "Losses listed without their cures",
          body: "\"Describe three losses and how they can be minimised\" wants a cause and a cure for each. Three names alone earn only a small part of the marks.",
        },
      ],
    },
  ],
};
