import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_AC_TRANSFORMER_NOTE: SubtopicNote = {
  subtopicName: "Transformers",
  title: "Transformers: Principle, Types and Energy Losses",
  oneLineDefinition:
    "A transformer changes an alternating voltage to a higher or lower value by mutual induction, with V_s/V_p = N_s/N_p and, if ideal, I_s/I_p = N_p/N_s; a step-up transformer raises the voltage and lowers the current, and a real one loses energy by flux leakage, winding resistance, eddy currents and hysteresis.",
  whyItMatters:
    "4 questions, one in each paper from 2023 to 2026, all written answers. MP asked what a transformer is with its principle and energy losses (2023), two differences between step-up and step-down transformers (2024), why the core is laminated (2025) and the energy losses again (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppac-transformer",
      name: "Principle, construction and the turns ratio",
      intuition:
        "One changing flux threads both coils, so every turn on either coil gets the same emf. Put more turns on the secondary and more volts come out. Energy cannot be made from nothing, so whatever is gained in voltage is paid for in current.",
      definition:
        "- **Transformer:** a device that changes an alternating voltage to a greater or smaller value, using the principle of **mutual induction**.\n" +
        "- **Construction:** a primary coil (\\(N_p\\) turns) and a secondary coil (\\(N_s\\) turns), insulated from each other, wound on a **soft-iron core**, either one on top of the other or on separate limbs of the core.\n" +
        "- **Working:** the ac in the primary sets up an alternating flux φ in the core, which links every turn of both coils. So \\(\\varepsilon_s = -N_s\\dfrac{d\\phi}{dt}\\) and, with negligible primary resistance, \\(v_p = -N_p\\dfrac{d\\phi}{dt}\\).\n" +
        "- Dividing: \\(\\dfrac{v_s}{v_p} = \\dfrac{N_s}{N_p}\\).\n" +
        "- **Ideal transformer** (no losses): \\(i_pv_p = i_sv_s\\), so \\(\\dfrac{i_s}{i_p} = \\dfrac{N_p}{N_s}\\).\n" +
        "- It works only on ac: a steady dc gives no changing flux and so no emf in the secondary. The frequency is not changed.",
      formula: { label: "Transformer relations (ideal)", latex: "\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s}" },
      authoredExample: {
        prompt: "An ideal transformer has 150 turns on the primary and 3000 turns on the secondary. The primary is joined to 120 V ac and draws 5 A. Find the output voltage and the output current.",
        steps: [
          "Given: \\(N_p = 150\\), \\(N_s = 3000\\), \\(V_p = 120\\) V, \\(I_p = 5\\) A.",
          "Turns ratio: \\(\\dfrac{N_s}{N_p} = \\dfrac{3000}{150} = 20\\).",
          "Output voltage: \\(V_s = 20 \\times 120 = 2400\\) V.",
          "Output current: \\(I_s = I_p\\dfrac{N_p}{N_s} = \\dfrac{5}{20} = 0.25\\) A. Check: \\(120 \\times 5 = 2400 \\times 0.25 = 600\\) W.",
        ],
        answer: "2400 V; 0.25 A",
      },
      selfCheckExample: {
        prompt: "A transformer gives 6 V from a 230 V supply and its primary has 2300 turns. How many turns has its secondary?",
        steps: ["\\(N_s = N_p\\dfrac{V_s}{V_p} = 2300 \\times \\dfrac{6}{230} = 60\\)."],
        answer: "60 turns",
      },
      practiceSet: [
        { prompt: "Can a transformer step up a dc voltage?", answer: "No. A steady current gives no changing flux, so no emf is induced in the secondary." },
        { prompt: "Does a transformer change the frequency of the ac?", answer: "No" },
      ],
      pyqExampleId: "9eb564eb-93d6-4572-b993-197b530f68be",
      traps: [
        {
          title: "Self-induction named as the principle",
          body: "A transformer works on MUTUAL induction: the changing flux of one coil induces an emf in the other.",
        },
        {
          title: "Step-up gives more power",
          body: "An ideal transformer gives out the same power it takes in. A step-up transformer raises the voltage and LOWERS the current in the same ratio.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mppac-step-types",
      name: "Step-up and step-down transformers",
      intuition:
        "The two types are the same device with the turns the other way round. Whichever coil has more turns has the higher voltage and the smaller current.",
      definition:
        "- **Step-up:** \\(N_s > N_p\\), so \\(V_s > V_p\\) and \\(I_s < I_p\\).\n" +
        "- **Step-down:** \\(N_s < N_p\\), so \\(V_s < V_p\\) and \\(I_s > I_p\\).\n" +
        "- Power is stepped up at the generator so that the current, and with it the \\(I^2R\\) loss, is cut down, then stepped down at sub-stations before it reaches homes.",
      table: {
        columns: ["Point", "Step-up transformer", "Step-down transformer"],
        rows: [
          { cells: ["Turns", "Secondary has more turns: \\(N_s > N_p\\)", "Secondary has fewer turns: \\(N_s < N_p\\)"] },
          { cells: ["Voltage", "Raises it: \\(V_s > V_p\\)", "Lowers it: \\(V_s < V_p\\)"] },
          { cells: ["Current", "Lowers it: \\(I_s < I_p\\)", "Raises it: \\(I_s > I_p\\)"] },
          { cells: ["Turns ratio \\(N_s/N_p\\)", "More than 1", "Less than 1"] },
          {
            cells: ["Where used", "At the power station, before long-distance transmission", "At sub-stations and utility poles near the consumers"],
            noteAmber: "Board 2024 asked two differences: write each point for BOTH types.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A transformer has 400 turns on the primary and 80 on the secondary. Is it step-up or step-down, and by what factor does it change the voltage?",
        steps: ["\\(\\dfrac{N_s}{N_p} = \\dfrac{80}{400} = \\dfrac{1}{5}\\), less than 1."],
        answer: "Step-down; it lowers the voltage to one fifth",
      },
      practiceSet: [
        { prompt: "Why is the voltage stepped up before power is sent over long distances?", answer: "The current then becomes small, so the \\(I^2R\\) loss in the lines is cut down." },
      ],
      pyqExampleId: "e5836c21-92b3-4b0a-a76b-11d741a2d000",
      traps: [
        {
          title: "A difference told from one side only",
          body: "In 'write two differences', each point must say what the step-up does AND what the step-down does. One side alone earns half the mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mppac-losses",
      name: "Energy losses in a transformer",
      intuition:
        "A real transformer warms up a little. The lost energy goes into the copper windings, into currents swirling inside the iron core, into magnetising the core back and forth, and into flux that never reaches the secondary.",
      definition:
        "The relations above are for an ideal transformer. A real one has small losses, so its output power is a little less than its input power; a well-designed transformer can be more than 95% efficient. Learn each loss with its **cause** and **how it is reduced**.",
      table: {
        columns: ["Loss", "Cause", "How it is reduced"],
        rows: [
          { cells: ["Flux leakage", "Not all the primary's flux passes through the secondary (poor core design or air gaps)", "Winding the primary and secondary one over the other"] },
          { cells: ["Resistance of the windings (copper loss)", "The wires have resistance, so heat \\(I^2R\\) is produced", "Using thick wire for the high-current, low-voltage winding"] },
          {
            cells: ["Eddy currents", "The alternating flux induces eddy currents in the iron core, which heat it", "Using a laminated core (thin sheets insulated from each other)"],
            noteAmber: "Board 2025 asked why the core is laminated: the laminations break the paths of the eddy currents.",
            pyqExampleId: "b0b04701-2349-4a88-8d5d-4c2bb3804c51",
          },
          { cells: ["Hysteresis", "The magnetisation of the core is reversed again and again, and the energy spent appears as heat", "Using a core material with a low hysteresis loss (soft iron)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which energy loss in a transformer is cut down by winding the two coils one over the other?",
        steps: ["Winding one coil over the other lets nearly all the primary's flux pass through the secondary."],
        answer: "Flux leakage",
      },
      practiceSet: [
        { prompt: "Why is thick wire used for the high-current winding of a transformer?", answer: "Thick wire has low resistance, so less energy is lost as \\(I^2R\\) heat." },
        { prompt: "Why is the core of a transformer made of soft iron?", answer: "Soft iron has a low hysteresis loss, so little energy is lost in magnetising it again and again." },
      ],
      pyqExampleId: "21313e62-87e8-403f-b692-f8f60e0d8f1f",
      traps: [
        {
          title: "Lamination said to cut hysteresis",
          body: "Laminating the core cuts the EDDY CURRENT loss. Hysteresis loss is cut by choosing a core material such as soft iron.",
        },
        {
          title: "Losses named without their cure",
          body: "An 'explain the energy losses' answer of 3 or 4 marks wants each loss with its cause AND how it is reduced. A bare list of four names loses most of the marks.",
        },
      ],
    },
  ],
};
