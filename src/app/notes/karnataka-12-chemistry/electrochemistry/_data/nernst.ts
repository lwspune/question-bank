import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_EC_NERNST_NOTE: SubtopicNote = {
  subtopicName: "Nernst Equation",
  title: "Nernst Equation: emf at Any Concentration, Gibbs Energy and Kc",
  oneLineDefinition:
    "The Nernst equation, Ecell = E°cell − (0.059/n) log Q at 298 K, gives the emf when the ions are not at 1 M; the standard emf also gives the Gibbs energy, ΔrG° = −nFE°cell, and the equilibrium constant, log Kc = nE°cell/0.059.",
  whyItMatters:
    "4 questions, all 3-mark numerical problems: the emf of a nickel and silver cell at given concentrations (2024), the standard Gibbs energy of the Daniell cell (2025), and log Kc of the reaction between Fe³⁺ and I⁻ ions (2026, set in both papers that year).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kacec-nernstcell",
      name: "The Nernst equation for a cell",
      intuition:
        "The standard emf is the cell's voltage when every ion sits at 1 M. Make the reactant ions scarcer, or the product ions more crowded, and the reaction has less reason to go forward, so the voltage drops. The log term in the Nernst equation measures exactly that drop.",
      definition:
        "- For a cell reaction \\(aA + bB \\rightarrow cC + dD\\) with n electrons passing: \\(E_{\\text{cell}} = E^{\\circ}_{\\text{cell}} - \\dfrac{2.303RT}{nF}\\log\\dfrac{[C]^c[D]^d}{[A]^a[B]^b}\\).\n" +
        "- At 298 K, \\(\\dfrac{2.303RT}{F} = 0.059\\) V, so \\(E_{\\text{cell}} = E^{\\circ}_{\\text{cell}} - \\dfrac{0.059}{n}\\log Q\\).\n" +
        "- Q has product ions on top and reactant ions below, each raised to its coefficient. Pure solids (metals) are left out: their concentration is taken as unity.\n" +
        "- For one electrode, \\(\\text{M}^{n+} + ne^- \\rightarrow \\text{M}\\): \\(E = E^{\\circ} - \\dfrac{0.059}{n}\\log\\dfrac{1}{[\\text{M}^{n+}]}\\).\n" +
        "- Read n from the balanced equation: it is the number of electrons that pass, not a coefficient.",
      formula: {
        label: "Nernst equation for a cell at 298 K",
        latex: "E_{\\text{cell}} = E^{\\circ}_{\\text{cell}} - \\frac{0.059}{n}\\log\\frac{[\\text{products}]}{[\\text{reactants}]}",
        symbols: [
          { symbol: "\\(n\\)", meaning: "number of electrons passing in the balanced cell reaction" },
          { symbol: "\\(E^{\\circ}_{\\text{cell}}\\)", meaning: "standard emf, every ion at 1 M" },
          { symbol: "\\(0.059\\)", meaning: "the value of 2.303RT/F at 298 K, in volts" },
        ],
      },
      authoredExample: {
        prompt: "Find the emf at 298 K of the cell in which \\(\\text{Zn(s)} + \\text{Cu}^{2+}(0.02\\ \\text{M}) \\rightarrow \\text{Zn}^{2+}(0.5\\ \\text{M}) + \\text{Cu(s)}\\) takes place. (\\(E^{\\circ}_{\\text{cell}} = 1.10\\) V)",
        steps: [
          "Given: \\(E^{\\circ}_{\\text{cell}} = 1.10\\) V, \\(n = 2\\), \\([\\text{Zn}^{2+}] = 0.5\\) M, \\([\\text{Cu}^{2+}] = 0.02\\) M.",
          "Formula: \\(E_{\\text{cell}} = E^{\\circ}_{\\text{cell}} - \\dfrac{0.059}{2}\\log\\dfrac{[\\text{Zn}^{2+}]}{[\\text{Cu}^{2+}]}\\).",
          "Substitution: \\(E_{\\text{cell}} = 1.10 - 0.0295\\log\\dfrac{0.5}{0.02} = 1.10 - 0.0295\\log 25\\).",
          "\\(\\log 25 = 1.398\\), so \\(E_{\\text{cell}} = 1.10 - 0.0412 = 1.059\\) V.",
        ],
        answer: "1.059 V",
      },
      selfCheckExample: {
        prompt: "Calculate the emf at 298 K of the cell \\(\\text{Mg(s)} + 2\\text{Ag}^{+}(0.01\\ \\text{M}) \\rightarrow \\text{Mg}^{2+}(0.1\\ \\text{M}) + 2\\text{Ag(s)}\\), given \\(E^{\\circ}_{\\text{cell}} = 3.16\\) V.",
        steps: [
          "\\(n = 2\\) and \\(Q = \\dfrac{[\\text{Mg}^{2+}]}{[\\text{Ag}^{+}]^2} = \\dfrac{0.1}{(0.01)^2} = 1000\\).",
          "\\(E_{\\text{cell}} = 3.16 - 0.0295 \\times \\log 1000 = 3.16 - 0.0295 \\times 3 = 3.16 - 0.0885\\).",
        ],
        answer: "3.07 V",
      },
      practiceSet: [
        { prompt: "Write Q for the reaction \\(\\text{Cu(s)} + 2\\text{Ag}^{+}(aq) \\rightarrow \\text{Cu}^{2+}(aq) + 2\\text{Ag(s)}\\).", answer: "\\(Q = \\dfrac{[\\text{Cu}^{2+}]}{[\\text{Ag}^{+}]^2}\\)" },
        { prompt: "What is the value of 0.059/n for a three-electron reaction?", answer: "About 0.0197 V" },
        { prompt: "In a Daniell cell the Zn²⁺ concentration is raised while Cu²⁺ is kept the same. Does the emf rise or fall?", answer: "It falls, because Q (on top: Zn²⁺) becomes larger" },
      ],
      pyqExampleId: "5bcd5c73-48a4-45cd-815f-892523957557",
      traps: [
        {
          title: "Not squaring the silver ion",
          body: "When the equation has 2Ag⁺, Q carries \\([\\text{Ag}^{+}]^2\\). Leaving out the square changes the log term and the answer by a large amount.",
        },
        {
          title: "Taking n = 1 for a silver cell",
          body: "One Ag⁺ takes one electron, but a metal giving two electrons to two Ag⁺ ions makes n = 2 for the whole cell. Use 0.0295, not 0.059, in that case.",
        },
        {
          title: "Putting the metals into Q",
          body: "Solid metals are left out of Q; only the ions (and gases) go in. Writing [Zn] or [Ag] in the fraction loses the substitution mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kacec-gibbs",
      name: "Standard Gibbs energy from the emf",
      intuition:
        "The electrical work a cell can do is the charge it pushes round (nF coulombs for each mole of reaction) times the voltage. That work comes from the fall in the reaction's Gibbs energy, so the two are equal with a minus sign: a working cell always has ΔG below zero.",
      definition:
        "- Electrical work done by a cell \\(= nFE_{\\text{cell}}\\), and it equals the decrease in Gibbs energy: \\(\\Delta_r G = -nFE_{\\text{cell}}\\).\n" +
        "- With every species at unit concentration: \\(\\Delta_r G^{\\circ} = -nFE^{\\circ}_{\\text{cell}}\\).\n" +
        "- \\(F\\) is the Faraday constant, 96487 C mol⁻¹, taken as 96500 when the question gives that value.\n" +
        "- Volts times coulombs give joules, so the answer is in J mol⁻¹; divide by 1000 for kJ mol⁻¹.\n" +
        "- \\(E^{\\circ}_{\\text{cell}}\\) positive gives \\(\\Delta_r G^{\\circ}\\) negative: the reaction is spontaneous.",
      formula: {
        label: "Gibbs energy of the cell reaction",
        latex: "\\Delta_r G^{\\circ} = -nFE^{\\circ}_{\\text{cell}}",
        symbols: [
          { symbol: "\\(n\\)", meaning: "electrons passing in the balanced cell reaction" },
          { symbol: "\\(F\\)", meaning: "Faraday constant, 96487 C mol⁻¹ (about 96500)" },
          { symbol: "\\(E^{\\circ}_{\\text{cell}}\\)", meaning: "standard emf of the cell, V" },
        ],
      },
      authoredExample: {
        prompt: "For \\(\\text{Sn(s)} + 2\\text{Ag}^{+}(aq) \\rightarrow \\text{Sn}^{2+}(aq) + 2\\text{Ag(s)}\\), \\(E^{\\circ}_{\\text{cell}} = 0.94\\) V. Calculate \\(\\Delta_r G^{\\circ}\\). (F = 96500 C mol⁻¹)",
        steps: [
          "Given: tin gives two electrons to two Ag⁺ ions, so \\(n = 2\\); \\(E^{\\circ}_{\\text{cell}} = 0.94\\) V.",
          "Formula: \\(\\Delta_r G^{\\circ} = -nFE^{\\circ}_{\\text{cell}}\\).",
          "Substitution: \\(\\Delta_r G^{\\circ} = -2 \\times 96500 \\times 0.94\\) J mol⁻¹.",
          "Answer: \\(\\Delta_r G^{\\circ} = -181420\\) J mol⁻¹ \\(= -181.42\\) kJ mol⁻¹.",
        ],
        answer: "−181.42 kJ mol⁻¹",
      },
      selfCheckExample: {
        prompt: "For \\(2\\text{Al(s)} + 3\\text{Cu}^{2+}(aq) \\rightarrow 2\\text{Al}^{3+}(aq) + 3\\text{Cu(s)}\\), \\(E^{\\circ}_{\\text{cell}} = 2.00\\) V. Find \\(\\Delta_r G^{\\circ}\\) in kJ mol⁻¹. (F = 96500 C mol⁻¹)",
        steps: [
          "Two Al atoms each give 3 electrons, so \\(n = 6\\).",
          "\\(\\Delta_r G^{\\circ} = -6 \\times 96500 \\times 2.00 = -1158000\\) J mol⁻¹.",
        ],
        answer: "−1158 kJ mol⁻¹",
      },
      practiceSet: [
        { prompt: "A cell reaction has \\(E^{\\circ}_{\\text{cell}} = 0\\). What is its \\(\\Delta_r G^{\\circ}\\)?", answer: "Zero: the reaction is at equilibrium under standard conditions" },
        { prompt: "A two-electron cell reaction has \\(\\Delta_r G^{\\circ} = -96.5\\) kJ mol⁻¹. Find \\(E^{\\circ}_{\\text{cell}}\\). (F = 96500 C mol⁻¹)", answer: "0.50 V", method: "\\(E^{\\circ} = 96500/(2 \\times 96500)\\)" },
        { prompt: "What is the unit of the Faraday constant?", answer: "C mol⁻¹ (coulomb per mole of electrons)" },
      ],
      pyqExampleId: "f7a3abac-c886-473c-9d12-5ff506e81559",
      traps: [
        {
          title: "A positive answer for a working cell",
          body: "Keep the minus sign in \\(\\Delta_r G^{\\circ} = -nFE^{\\circ}_{\\text{cell}}\\). A cell with a positive emf must come out with a negative Gibbs energy.",
        },
        {
          title: "J and kJ mixed",
          body: "The product nFE is in joules per mole. Write it in J mol⁻¹ first, then divide by 1000 if the answer is wanted in kJ mol⁻¹; a bare number without the unit loses the last mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kacec-equilibriumk",
      name: "Equilibrium constant from the standard emf",
      intuition:
        "As a cell works, its emf falls until the reaction reaches equilibrium and the emf is zero. Put E = 0 into the Nernst equation and Q becomes Kc. So a cell with a large standard emf belongs to a reaction that goes almost to completion, with a huge Kc.",
      definition:
        "- At equilibrium the cell gives no current: \\(E_{\\text{cell}} = 0\\) and \\(Q = K_c\\).\n" +
        "- The Nernst equation then gives \\(0 = E^{\\circ}_{\\text{cell}} - \\dfrac{2.303RT}{nF}\\log K_c\\).\n" +
        "- So \\(E^{\\circ}_{\\text{cell}} = \\dfrac{2.303RT}{nF}\\log K_c\\), and at 298 K \\(\\log K_c = \\dfrac{nE^{\\circ}_{\\text{cell}}}{0.059}\\).\n" +
        "- This finds equilibrium constants that are hard to measure in any other way.\n" +
        "- A positive \\(E^{\\circ}_{\\text{cell}}\\) gives \\(K_c\\) greater than 1.",
      formula: {
        label: "Equilibrium constant at 298 K",
        latex: "\\log K_c = \\frac{nE^{\\circ}_{\\text{cell}}}{0.059}",
        symbols: [
          { symbol: "\\(K_c\\)", meaning: "equilibrium constant of the cell reaction" },
          { symbol: "\\(n\\)", meaning: "electrons passing in the balanced reaction" },
        ],
      },
      authoredExample: {
        prompt: "Calculate log Kc for \\(\\text{Fe(s)} + \\text{Cu}^{2+}(aq) \\rightleftharpoons \\text{Fe}^{2+}(aq) + \\text{Cu(s)}\\) at 298 K, given \\(E^{\\circ}_{\\text{cell}} = 0.78\\) V.",
        steps: [
          "Given: \\(n = 2\\) (Fe gives two electrons to Cu²⁺); \\(E^{\\circ}_{\\text{cell}} = 0.78\\) V.",
          "Formula: \\(\\log K_c = \\dfrac{nE^{\\circ}_{\\text{cell}}}{0.059}\\).",
          "Substitution: \\(\\log K_c = \\dfrac{2 \\times 0.78}{0.059} = \\dfrac{1.56}{0.059}\\).",
          "Answer: \\(\\log K_c = 26.44\\), so \\(K_c\\) is about \\(2.8 \\times 10^{26}\\).",
        ],
        answer: "log Kc = 26.44",
      },
      selfCheckExample: {
        prompt: "A one-electron cell reaction has \\(E^{\\circ}_{\\text{cell}} = 0.177\\) V at 298 K. Find Kc.",
        steps: [
          "\\(\\log K_c = \\dfrac{1 \\times 0.177}{0.059} = 3\\).",
          "\\(K_c = 10^3\\).",
        ],
        answer: "\\(K_c = 1000\\)",
      },
      practiceSet: [
        { prompt: "What is the emf of a cell whose reaction has reached equilibrium?", answer: "Zero" },
        { prompt: "A cell reaction has a negative \\(E^{\\circ}_{\\text{cell}}\\). Is its Kc greater or less than 1?", answer: "Less than 1" },
        { prompt: "A two-electron reaction has log Kc = 10. Find \\(E^{\\circ}_{\\text{cell}}\\) at 298 K.", answer: "0.295 V", method: "\\(E^{\\circ} = 0.059 \\times 10/2\\)" },
      ],
      pyqExampleId: "455ce81c-2a4b-47be-99f4-a34a89883aae",
      traps: [
        {
          title: "Using E instead of E°",
          body: "Only the STANDARD emf goes into \\(\\log K_c = nE^{\\circ}/0.059\\). At equilibrium the actual emf E is zero, so it cannot be used.",
        },
        {
          title: "Giving Kc when log Kc is asked",
          body: "Read what the question wants. If it asks log Kc, stop at the log value; if it asks Kc, take the antilog and write it in powers of ten.",
        },
      ],
    },
  ],
};
