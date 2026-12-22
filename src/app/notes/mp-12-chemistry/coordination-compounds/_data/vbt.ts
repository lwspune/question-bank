import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_CC_VBT_NOTE: SubtopicNote = {
  subtopicName: "Bonding in Coordination Compounds",
  title: "Valence Bond Theory: Hybridisation, Shape and Magnetism",
  oneLineDefinition:
    "Valence bond theory says the metal's empty orbitals hybridise to take the ligands' lone pairs; whether a strong-field ligand pairs up the d electrons decides the hybridisation, the shape and how many electrons stay unpaired, and so whether the complex is paramagnetic or diamagnetic.",
  whyItMatters:
    "1 question, a 2026 written answer: why one tetrahedral nickel complex is paramagnetic and another is diamagnetic. The answer needs the oxidation state of nickel, its d electrons, the ligand's strength and the hybridisation, in that order.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpccc-magnetism",
      name: "Hybridisation and magnetic behaviour by valence bond theory",
      intuition:
        "The metal has to empty some orbitals to accept the ligands' electron pairs. A strong ligand such as CN⁻ or CO is pushy: it forces the metal's d electrons to pair up, freeing orbitals and leaving fewer unpaired electrons. A weak ligand such as Cl⁻ or F⁻ leaves the d electrons alone. Unpaired electrons make a complex paramagnetic; none at all make it diamagnetic.",
      definition:
        "Write a valence bond answer in five steps, one a line:\n" +
        "- **1. Oxidation state** of the metal from the charges.\n" +
        "- **2. d electrons** of the metal in that state (Ni²⁺ 3d⁸, Co³⁺ 3d⁶, Fe³⁺ 3d⁵; Ni(0) 3d⁸4s²).\n" +
        "- **3. Ligand strength:** strong-field ligands (CN⁻, CO, en, NH₃ with Co³⁺) pair the d electrons; weak-field ligands (Cl⁻, F⁻, H₂O) do not.\n" +
        "- **4. Hybridisation and shape:** sp³ tetrahedral, dsp² square planar, d²sp³ octahedral (inner orbital), sp³d² octahedral (outer orbital).\n" +
        "- **5. Unpaired electrons:** any unpaired gives paramagnetic, none gives diamagnetic.",
      table: {
        columns: ["Complex", "Metal and d electrons", "Hybridisation and shape", "Unpaired electrons, magnetism"],
        rows: [
          { cells: ["[Ni(CN)₄]²⁻", "Ni²⁺, 3d⁸; CN⁻ pairs them", "dsp², square planar", "0, diamagnetic"] },
          { cells: ["[NiCl₄]²⁻", "Ni²⁺, 3d⁸; Cl⁻ does not pair them", "sp³, tetrahedral", "2, paramagnetic"] },
          { cells: ["[Ni(CO)₄]", "Ni(0); CO moves 4s electrons into 3d, giving 3d¹⁰", "sp³, tetrahedral", "0, diamagnetic"] },
          { cells: ["[Co(NH₃)₆]³⁺", "Co³⁺, 3d⁶, paired", "d²sp³, octahedral, inner orbital", "0, diamagnetic"] },
          { cells: ["[CoF₆]³⁻", "Co³⁺, 3d⁶, not paired", "sp³d², octahedral, outer orbital", "4, paramagnetic"] },
        ],
      },
      practiceSet: [
        { prompt: "How many unpaired electrons are there in square planar [Pt(CN)₄]²⁻?", answer: "None: Pt²⁺ is 5d⁸, the electrons pair up and the complex is dsp² and diamagnetic" },
        { prompt: "Why is [Fe(H₂O)₆]³⁺ strongly paramagnetic while [Fe(CN)₆]³⁻ is only weakly paramagnetic?", answer: "Fe³⁺ is 3d⁵. Water is weak, so all five d electrons stay unpaired (sp³d²). CN⁻ is strong, pairs them and leaves one unpaired (d²sp³)" },
        { prompt: "Is [Co(NH₃)₆]³⁺ an inner orbital or an outer orbital complex?", answer: "Inner orbital: it uses the inner 3d orbitals, d²sp³" },
      ],
      pyqExampleId: "24c3c6b0-dac5-4b7a-ac5e-9d97aa837b2d",
      traps: [
        {
          title: "Taking the shape as proof of the magnetism",
          body: "Two complexes of the same shape can differ in magnetism. The number of unpaired d electrons decides it, so show the electron filling, not only the shape.",
        },
        {
          title: "Wrong oxidation state of the metal",
          body: "In a neutral carbonyl the metal is zero, so start from the atom's own configuration, not the ion's. Get step 1 wrong and every later step is wrong.",
        },
      ],
    },
  ],
};
