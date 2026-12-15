import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_CH_EC_ELECTROLYSIS_NOTE: SubtopicNote = {
  subtopicName: "Conductance, Electrolysis and Faraday's Laws",
  title: "Conductance, Electrolysis and Faraday's Laws",
  oneLineDefinition:
    "How well a solution of ions carries current and in what units it is measured, what forms at each electrode when a current is passed through it, and how much forms for a given charge.",
  whyItMatters:
    "This page has 5 of the chapter's 18 questions, all EASY. Two ask for the units of conductance, conductivity, cell constant and molar conductivity, two ask what happens at the electrodes or when a cell becomes electrolytic, and one asks how much silver a known charge deposits.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetcec-conductance",
      name: "Conductance, conductivity and molar conductivity",
      intuition:
        "A solution's resistance depends on how far apart the electrodes are and how big they are, so chemists divide those out to get a property of the solution alone, its conductivity. Dividing again by the concentration gives the molar conductivity, the conducting power of one mole of the electrolyte.",
      definition:
        "- Conductance \\(G = 1/R\\): unit ohm\\(^{-1}\\) (= siemens, S).\n" +
        "- Cell constant \\(G^{*} = l/A\\): unit cm\\(^{-1}\\).\n" +
        "- Conductivity (specific conductance) \\(\\kappa = G \\times \\dfrac{l}{A} = \\dfrac{1}{\\rho}\\): unit ohm\\(^{-1}\\) cm\\(^{-1}\\) (S cm\\(^{-1}\\)).\n" +
        "- Molar conductivity \\(\\Lambda_m = \\dfrac{\\kappa \\times 1000}{M}\\) (M in mol L\\(^{-1}\\)): unit ohm\\(^{-1}\\) cm\\(^2\\) mol\\(^{-1}\\) (S cm\\(^2\\) mol\\(^{-1}\\)).\n" +
        "- On dilution conductivity FALLS (fewer ions per cm³) but molar conductivity RISES (more ions per mole, as a weak electrolyte ionises more).",
      formula: {
        label: "Conductivity",
        latex: "\\kappa = G\\frac{l}{A}, \\qquad \\Lambda_m = \\frac{\\kappa \\times 1000}{M}",
      },
      authoredExample: {
        prompt: "A 0.02 M solution has conductivity 0.0024 S cm⁻¹. Find its molar conductivity.",
        steps: ["\\(\\Lambda_m = \\dfrac{0.0024 \\times 1000}{0.02} = 120\\ \\text{S cm}^2\\text{mol}^{-1}\\)."],
        answer: "120 S cm² mol⁻¹",
      },
      selfCheckExample: {
        prompt: "A cell with cell constant 1.5 cm⁻¹ has a resistance of 300 ohm with a solution in it. Find the conductivity.",
        steps: ["\\(\\kappa = \\dfrac{1}{R} \\times \\dfrac{l}{A} = \\dfrac{1.5}{300} = 0.005\\ \\text{S cm}^{-1}\\)."],
        answer: "0.005 S cm⁻¹",
      },
      practiceSet: [
        { prompt: "What is the SI name for ohm⁻¹?", answer: "Siemens (S)" },
        { prompt: "On dilution, does molar conductivity rise or fall?", answer: "It rises" },
        { prompt: "On dilution, does conductivity rise or fall?", answer: "It falls" },
        { prompt: "Which quantity has unit cm⁻¹?", answer: "The cell constant" },
      ],
      pyqExampleId: "3189d099-9dda-48ed-88bd-b19de0a6c577",
      traps: [
        {
          title: "cm² for molar, cm⁻¹ for specific",
          body: "Molar conductivity carries cm² mol⁻¹; conductivity carries cm⁻¹. Options swap the powers of cm and the sign of the ohm.",
        },
        {
          title: "Dilution moves the two in opposite directions",
          body: "Conductivity falls on dilution while molar conductivity rises. A statement giving both the same direction is false.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcec-electrolysis",
      name: "Electrolytic cells and the products of electrolysis",
      intuition:
        "An electrolytic cell is a galvanic cell run backwards: an outside source pushes electrons the other way and forces a reaction that would not go by itself. At each electrode the reaction that happens is the easiest one available, which in water is often water itself.",
      definition:
        "- In both kinds of cell, oxidation is at the anode and reduction at the cathode. In an electrolytic cell the anode is POSITIVE, the cathode negative.\n" +
        "- A galvanic cell becomes electrolytic when an opposing outside voltage is larger than its emf; at equal voltages no current flows.\n" +
        "- Cathode, in water: a metal ion that is easy to reduce (copper, silver) deposits; an active metal ion (sodium, potassium) stays in solution and water is reduced to hydrogen instead.\n" +
        "- Anode: an active metal anode (copper) dissolves. With an inert anode (platinum), chloride gives chlorine, but sulphate and nitrate are not oxidised and water gives oxygen instead.",
      table: {
        columns: ["Electrolysis of", "At the cathode", "At the anode"],
        rows: [
          { cells: ["Molten NaCl", "Sodium metal", "Chlorine gas"] },
          { cells: ["Aqueous NaCl (inert electrodes)", "Hydrogen gas", "Chlorine gas"] },
          { cells: ["Dilute sulphuric acid (platinum)", "Hydrogen gas", "Oxygen gas"] },
          { cells: ["Aqueous CuSO₄ (copper electrodes)", "Copper deposits", "Copper anode dissolves"] },
          { cells: ["Aqueous AgNO₃ (silver electrodes)", "Silver deposits", "Silver anode dissolves"] },
        ],
      },
      selfCheckExample: {
        prompt: "Aqueous sodium chloride is electrolysed with inert electrodes. Why does sodium not form at the cathode?",
        steps: ["Sodium ions are very hard to reduce; water is reduced first, giving hydrogen gas."],
        answer: "Water is reduced to hydrogen more easily",
      },
      practiceSet: [
        { prompt: "What is the sign of the anode in an electrolytic cell?", answer: "Positive" },
        { prompt: "With an inert anode, what forms from an aqueous sulphate solution?", answer: "Oxygen (from water)" },
        { prompt: "A cell's emf is 1.1 V and an opposing 1.1 V is applied. What happens?", answer: "No current flows" },
        { prompt: "What forms at the cathode when molten NaCl is electrolysed?", answer: "Sodium metal" },
      ],
      pyqExampleId: "0e3cd9b7-8fde-40ea-89d9-8ad225591fbb",
      traps: [
        {
          title: "Anode sign flips, the reaction does not",
          body: "Oxidation is at the anode in both kinds of cell; only the sign changes (negative in a galvanic cell, positive in an electrolytic one).",
        },
        {
          title: "Chloride beats water at the anode",
          body: "With an inert anode, aqueous chloride gives chlorine gas, not oxygen, even though water is present. Sulphate and nitrate are the ions that leave the job to water.",
        },
        {
          title: "Larger, not equal",
          body: "An outside voltage EQUAL to the emf only stops the current. It must be larger to drive the reaction backwards.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetcec-faraday",
      name: "Faraday's laws of electrolysis",
      intuition:
        "Every ion that deposits needs a fixed number of electrons, so the mass deposited is just the number of electrons passed, divided by electrons per ion, times the molar mass. One mole of electrons carries one faraday, about 96,500 coulombs.",
      definition:
        "- Charge \\(Q = It\\) (amperes × seconds). Moles of electrons \\(= Q/F\\), F = 96,500 C mol\\(^{-1}\\).\n" +
        "- Mass deposited \\(m = \\dfrac{Q}{nF} \\times M\\), n = electrons per ion (Ag⁺ 1, Cu²⁺ 2, Al³⁺ 3).\n" +
        "- Second law: the same charge through different solutions deposits masses in the ratio of their equivalent masses, M/n.",
      formula: {
        label: "Faraday's first law",
        latex: "m = \\frac{Q}{nF}M = \\frac{It}{nF}M",
      },
      authoredExample: {
        prompt: "How much copper (molar mass 63.5 g mol⁻¹) does 2 F of charge deposit from Cu²⁺ solution?",
        steps: ["Cu²⁺ + 2e⁻ → Cu: 2 mol of electrons give 1 mol of copper.", "Mass \\(= 1 \\times 63.5 = 63.5\\ \\text{g}\\)."],
        answer: "63.5 g",
      },
      selfCheckExample: {
        prompt: "A current of 2 A flows for 965 s. How many moles of electrons pass?",
        steps: ["\\(Q = 2 \\times 965 = 1930\\ \\text{C}\\); \\(1930/96500 = 0.02\\ \\text{mol}\\)."],
        answer: "0.02 mol",
      },
      practiceSet: [
        { prompt: "How many faradays are needed to deposit 1 mol of aluminium from Al³⁺?", answer: "3 F" },
        { prompt: "How many coulombs is 0.5 F?", answer: "48,250 C" },
        { prompt: "The same charge passes through Ag⁺ and Cu²⁺ solutions. Which gives more moles of metal?", answer: "Ag⁺ (one electron per ion)" },
      ],
      pyqExampleId: "e7a5414e-16f7-403f-b414-ec706fbebdf3",
      traps: [
        {
          title: "Divide by the ion's charge",
          body: "One faraday gives a whole mole of silver but only half a mole of copper and a third of a mole of aluminium.",
        },
        {
          title: "Minutes into seconds",
          body: "Q = It needs t in seconds: 10 minutes is 600 s.",
        },
      ],
    },
  ],
};
