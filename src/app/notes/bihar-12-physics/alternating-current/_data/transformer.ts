import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_AC_TRANSFORMER_NOTE: SubtopicNote = {
  subtopicName: "Transformers",
  title: "Transformers",
  oneLineDefinition:
    "A transformer changes an alternating voltage by mutual induction: V_s/V_p = N_s/N_p = K, and for an ideal one V_pI_p = V_sI_s, so a step-up transformer raises the voltage and lowers the current; its losses are copper, eddy current, hysteresis and flux leakage.",
  whyItMatters:
    "7 questions: three from 2022, one each from 2024 and 2025, two from 2026. Bihar set the construction, working and uses as a long answer (2022) and the energy losses as a short answer (2024). The MCQs ask the transformation ratio (2022), V_s against V_p in step-up (2022), the secondary current in step-up (2025) and what step-down lowers (2026); 2026 also asked the use of a step-up transformer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpac-transformer",
      name: "Construction, working and the turns ratio",
      intuition:
        "The same changing flux runs through both coils, so each turn on either side gets the same emf. More turns on the secondary means more volts out. Energy cannot be created, so what you gain in voltage you pay for in current.",
      definition:
        "- **Principle:** mutual induction; works only on ac.\n" +
        "- **Construction:** primary (N_p turns) and secondary (N_s turns) wound on a **laminated soft iron core**.\n" +
        "- **Working:** \\(V_p = -N_p\\dfrac{d\\phi}{dt}\\), \\(V_s = -N_s\\dfrac{d\\phi}{dt}\\), so \\(\\dfrac{V_s}{V_p} = \\dfrac{N_s}{N_p} = K\\), the **transformation ratio**.\n" +
        "- **Ideal:** \\(V_pI_p = V_sI_s\\), so \\(\\dfrac{I_s}{I_p} = \\dfrac{N_p}{N_s}\\).\n" +
        "- **Step-up:** K > 1, voltage up, current down. **Step-down:** K < 1, voltage down, current up. Frequency and (ideally) power unchanged.\n" +
        "- **Uses:** step-up at power stations for long-distance transmission (small current, small \\(I^2R\\) loss); step-down near homes; low-voltage supplies, X-ray machines.",
      formula: { label: "Transformer relations", latex: "\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s}" },
      authoredExample: {
        prompt: "A transformer has 200 primary turns and 4000 secondary turns. With 110 V on the primary and 1 A drawn from the secondary, find the output voltage and the primary current (ideal transformer).",
        steps: [
          "\\(V_s = 110 \\times \\dfrac{4000}{200} = 2200\\) V.",
          "\\(I_p = I_s \\times \\dfrac{N_s}{N_p} = 1 \\times 20 = 20\\) A.",
        ],
        answer: "2200 V; 20 A",
      },
      selfCheckExample: {
        prompt: "A transformer steps 240 V down to 12 V. What is its transformation ratio?",
        steps: ["\\(K = \\dfrac{12}{240} = 0.05\\)."],
        answer: "0.05",
      },
      practiceSet: [
        { prompt: "Does a transformer change the frequency of ac?", answer: "No" },
        { prompt: "Why is power transmitted at high voltage?", answer: "The current is then small, so the I²R loss in the lines is small" },
        { prompt: "Can a transformer work on dc?", answer: "No. A steady current gives no changing flux." },
      ],
      pyqExampleId: "fcf6e5e3-ad6e-473d-bdb1-90168dda5fbe",
      traps: [
        {
          title: "Step-up raises the current too",
          body: "Power in = power out, so a step-up transformer LOWERS the current in the same ratio as it raises the voltage.",
        },
        {
          title: "Ratio written V_p/V_s",
          body: "The transformation ratio is K = V_s/V_p = N_s/N_p: secondary over primary.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpac-losses",
      name: "Energy losses in a transformer",
      intuition:
        "A real transformer warms up. The heat comes from the copper wires, from currents swirling in the core, from the core being magnetised back and forth, and from flux that misses the second coil.",
      definition:
        "- **Copper loss:** \\(I^2R\\) heat in the windings. Reduced by thick copper wire.\n" +
        "- **Eddy current (iron) loss:** reduced by a **laminated** core.\n" +
        "- **Hysteresis loss:** reduced by a **soft iron** core (thin loop).\n" +
        "- **Flux leakage:** not all primary flux links the secondary. Reduced by winding one coil over the other.\n" +
        "- **Efficiency** \\(\\eta = \\dfrac{\\text{output power}}{\\text{input power}} \\times 100\\%\\).",
      formula: { label: "Efficiency of a transformer", latex: "\\eta = \\frac{V_s I_s}{V_p I_p} \\times 100\\%" },
      authoredExample: {
        prompt: "A transformer takes 500 W and delivers 460 W. Find its efficiency and the power lost.",
        steps: ["\\(\\eta = \\dfrac{460}{500} \\times 100\\% = 92\\%\\); loss = 40 W."],
        answer: "92%; 40 W",
      },
      selfCheckExample: {
        prompt: "Which loss is reduced by laminating the core?",
        steps: ["Eddy current loss."],
        answer: "Eddy current loss",
      },
      practiceSet: [
        { prompt: "Which loss is reduced by using thick copper wire?", answer: "Copper (I²R) loss" },
        { prompt: "Why is the core made of soft iron?", answer: "To reduce hysteresis loss (and give high permeability)" },
      ],
      pyqExampleId: "a15f448f-467f-4269-9dc5-5638e96bbeca",
      traps: [
        {
          title: "Lamination cuts hysteresis",
          body: "Laminations cut EDDY current loss. Hysteresis loss is cut by choosing soft iron.",
        },
        {
          title: "Efficiency of 100% in practice",
          body: "Only an ideal transformer has V_pI_p = V_sI_s. A real one loses a little power, though large ones reach 95% or more.",
        },
      ],
    },
  ],
};
