import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_CC_BONDING_NOTE: SubtopicNote = {
  subtopicName: "Bonding in Coordination Compounds",
  title: "Bonding in Complexes: EAN and Valence Bond Theory",
  oneLineDefinition:
    "Sidgwick's effective atomic number counts all the electrons round the metal in a complex; valence bond theory gives the hybridisation and shape (sp³ tetrahedral, dsp² square planar, d²sp³ or sp³d² octahedral) from the metal's d electrons and the ligands' strength.",
  whyItMatters:
    "2 questions: a 2024 short answer asking you to explain effective atomic number, and a 2025 MCQ on the shape of [Ni(CN)₄]²⁻.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhccc-ean",
      name: "Effective atomic number",
      intuition:
        "Each ligand lends the metal a pair of electrons. Add those to the metal ion's own electrons and you often land exactly on the next noble gas, a hint of why the complex is stable.",
      definition:
        "- **EAN (Sidgwick):** the total number of electrons round the central metal ion in a complex.\n" +
        "- EAN = (atomic number − oxidation state) + 2 × (coordination number).\n" +
        "- Complexes whose EAN equals the atomic number of the next noble gas (36 Kr, 54 Xe, 86 Rn) tend to be stable.",
      formula: {
        label: "Effective atomic number",
        latex: "\\text{EAN} = Z - \\text{oxidation state} + 2 \\times \\text{coordination number}",
      },
      authoredExample: {
        prompt: "Find the EAN of cobalt in [Co(NH₃)₆]³⁺ (Co, Z = 27).",
        steps: [
          "Oxidation state of Co = +3; coordination number = 6.",
          "EAN = 27 − 3 + 2 × 6.",
          "EAN = 36, the atomic number of krypton.",
        ],
        answer: "36",
      },
      selfCheckExample: {
        prompt: "Find the EAN of nickel in [Ni(CO)₄] (Ni, Z = 28).",
        steps: ["Oxidation state 0; coordination number 4: 28 − 0 + 8."],
        answer: "36",
      },
      practiceSet: [
        { prompt: "Find the EAN of Pt in [Pt(NH₃)₆]⁴⁺ (Pt, Z = 78).", answer: "78 − 4 + 12 = 86" },
        { prompt: "Who proposed the idea of effective atomic number?", answer: "Sidgwick" },
      ],
      pyqExampleId: "0be55d87-79ec-4326-94cf-0314aec0c1f5",
      traps: [
        {
          title: "Adding the oxidation state",
          body: "SUBTRACT the oxidation state (electrons the metal lost), then add 2 per coordinate bond.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhccc-vbt",
      name: "Hybridisation and shape (valence bond theory)",
      intuition:
        "The metal ion makes empty orbitals ready to take the ligands' lone pairs. Strong ligands such as CN⁻ push the d electrons into pairs, freeing an inner d orbital; how many and which orbitals are used fixes the shape.",
      definition:
        "- The metal's empty orbitals hybridise and accept lone pairs from the ligands.\n" +
        "- **Strong-field ligands** (CN⁻, CO) pair up d electrons; **weak-field ligands** (F⁻, H₂O, Cl⁻) do not.\n" +
        "- **[Ni(CN)₄]²⁻:** Ni²⁺ is 3d⁸; CN⁻ pairs the electrons, one 3d orbital is free: dsp², square planar, diamagnetic.\n" +
        "- **[NiCl₄]²⁻:** Cl⁻ is weak; 4s and 4p are used: sp³, tetrahedral, paramagnetic (2 unpaired).",
      table: {
        columns: ["Hybridisation", "Shape", "Example"],
        rows: [
          { cells: ["sp³", "Tetrahedral", "[NiCl₄]²⁻, [Ni(CO)₄]"] },
          { cells: ["dsp²", "Square planar", "[Ni(CN)₄]²⁻"] },
          { cells: ["d²sp³ (inner orbital)", "Octahedral", "[Co(NH₃)₆]³⁺"] },
          { cells: ["sp³d² (outer orbital)", "Octahedral", "[CoF₆]³⁻"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the hybridisation and shape of [NiCl₄]²⁻?", answer: "sp³, tetrahedral" },
        { prompt: "Is [Ni(CN)₄]²⁻ paramagnetic or diamagnetic?", answer: "Diamagnetic: all its d electrons are paired" },
      ],
      pyqExampleId: "b8d1759e-7163-492c-8db9-3598ab115f37",
      traps: [
        {
          title: "Four ligands always tetrahedral",
          body: "Coordination number 4 can be tetrahedral (sp³) OR square planar (dsp²). Strong CN⁻ on a d⁸ ion gives square planar.",
        },
      ],
    },
  ],
};
