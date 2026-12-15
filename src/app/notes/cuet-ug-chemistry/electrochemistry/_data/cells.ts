import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_CH_EC_CELLS_NOTE: SubtopicNote = {
  subtopicName: "Galvanic Cells, the Nernst Equation and Gibbs Energy",
  title: "Galvanic Cells, the Nernst Equation and Gibbs Energy",
  oneLineDefinition:
    "How a galvanic cell turns a redox reaction into a current, how its emf changes with concentration (the Nernst equation), and how the emf gives the equilibrium constant and the Gibbs energy of the reaction.",
  whyItMatters:
    "This page has 7 of the chapter's 18 questions, five of them from one 2026 passage on a nickel and silver cell. Three are on the cell itself (its unit, the anode reaction, the reducing agent), three on the Nernst equation and the equilibrium constant, and one on the standard Gibbs energy.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetcec-galvanic",
      name: "Galvanic cells and electrode potentials",
      intuition:
        "Put a metal that gives up electrons easily in one beaker and a metal ion that takes them easily in another, join them with a wire and a salt bridge, and electrons flow through the wire from the first to the second. The push behind that flow, in volts, is the cell's emf.",
      definition:
        "- **Anode**: oxidation (electrons lost), the negative terminal of a galvanic cell. **Cathode**: reduction (electrons gained), the positive terminal. Electrons flow anode to cathode in the wire.\n" +
        "- The species oxidised is the **reducing agent**; the species reduced is the **oxidising agent**.\n" +
        "- Cell notation: anode on the left, cathode on the right, \\(\\mid\\) a phase boundary, \\(\\parallel\\) the salt bridge: \\(\\text{Zn}\\mid\\text{Zn}^{2+}\\parallel\\text{Cu}^{2+}\\mid\\text{Cu}\\) (the Daniell cell).\n" +
        "- \\(E^{\\circ}_{\\text{cell}} = E^{\\circ}_{\\text{cathode}} - E^{\\circ}_{\\text{anode}}\\), using standard REDUCTION potentials. The emf is a potential difference, measured in volts.\n" +
        "- The salt bridge completes the circuit and keeps each solution electrically neutral.",
      formula: {
        label: "Cell emf",
        latex: "E^{\\circ}_{\\text{cell}} = E^{\\circ}_{\\text{cathode}} - E^{\\circ}_{\\text{anode}}",
      },
      authoredExample: {
        prompt: "For the Daniell cell, E°(Cu²⁺/Cu) = +0.34 V and E°(Zn²⁺/Zn) = −0.76 V. Find E°cell and name the anode.",
        steps: [
          "Zinc has the lower reduction potential, so it is oxidised: zinc is the anode.",
          "\\(E^{\\circ}_{\\text{cell}} = 0.34 - (-0.76) = 1.10\\ \\text{V}\\).",
        ],
        answer: "1.10 V; zinc is the anode",
      },
      selfCheckExample: {
        prompt: "In the reaction Zn + Cu²⁺ → Zn²⁺ + Cu, which species is the oxidising agent?",
        steps: ["Cu²⁺ gains two electrons and is reduced, so it is the oxidising agent."],
        answer: "Cu²⁺",
      },
      practiceSet: [
        { prompt: "At which electrode does oxidation take place?", answer: "The anode" },
        { prompt: "What is the sign of the cathode in a galvanic cell?", answer: "Positive" },
        { prompt: "What does the double line in cell notation stand for?", answer: "The salt bridge" },
        { prompt: "In which direction do electrons flow in the outer wire?", answer: "From anode to cathode" },
      ],
      pyqExampleId: "bdc0232c-7fb5-43bf-95a3-130b646fd7e4",
      traps: [
        {
          title: "Subtract the ANODE, with its own sign",
          body: "\\(E^{\\circ}_{\\text{cell}} = E^{\\circ}_{\\text{cathode}} - E^{\\circ}_{\\text{anode}}\\), both as reduction potentials. Adding them, or flipping the anode's sign twice, gives a wrong emf.",
        },
        {
          title: "The reducing agent is the one OXIDISED",
          body: "The species that loses electrons reduces the other one. The ion that gains electrons is the oxidising agent, and the products are neither.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetcec-nernst",
      name: "The Nernst equation and the equilibrium constant",
      intuition:
        "A cell's emf is its standard value only at 1 M concentrations. Run it, and products pile up while reactants are used, so the emf falls; when it reaches zero the reaction is at equilibrium. The Nernst equation tracks that fall through the reaction quotient Q.",
      definition:
        "- \\(E_{\\text{cell}} = E^{\\circ}_{\\text{cell}} - \\dfrac{RT}{nF}\\ln Q = E^{\\circ}_{\\text{cell}} - \\dfrac{0.0591}{n}\\log Q\\) at 298 K.\n" +
        "- n = electrons transferred in the balanced reaction. Q = products over reactants, each raised to its coefficient; pure solids and liquids are left out.\n" +
        "- At equilibrium \\(E_{\\text{cell}} = 0\\) and \\(Q = K_c\\): \\(E^{\\circ}_{\\text{cell}} = \\dfrac{2.303RT}{nF}\\log K_c = \\dfrac{0.0591}{n}\\log K_c\\).\n" +
        "- A positive \\(E^{\\circ}\\) means \\(K_c > 1\\) and a spontaneous reaction.",
      formula: {
        label: "Nernst equation",
        latex: "E_{\\text{cell}} = E^{\\circ}_{\\text{cell}} - \\frac{0.0591}{n}\\log Q, \\qquad E^{\\circ}_{\\text{cell}} = \\frac{0.0591}{n}\\log K_c",
      },
      authoredExample: {
        prompt: "Write the Nernst equation for Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s).",
        steps: [
          "Two electrons move, so n = 2. The solids drop out of Q.",
          "\\(E_{\\text{cell}} = E^{\\circ}_{\\text{cell}} - \\dfrac{0.0591}{2}\\log\\dfrac{[\\text{Zn}^{2+}]}{[\\text{Cu}^{2+}]}\\).",
        ],
        answer: "E = E° − (0.0591/2) log ([Zn²⁺]/[Cu²⁺])",
      },
      selfCheckExample: {
        prompt: "A one-electron cell has E° = 0.0591 V at 298 K. Find K_c.",
        steps: ["\\(\\log K_c = \\dfrac{nE^{\\circ}}{0.0591} = 1\\), so \\(K_c = 10\\)."],
        answer: "10",
      },
      practiceSet: [
        { prompt: "What is E_cell at equilibrium?", answer: "Zero" },
        { prompt: "Do pure solids appear in Q?", answer: "No" },
        { prompt: "In 2Fe³⁺ + Sn²⁺ → 2Fe²⁺ + Sn⁴⁺, what is n?", answer: "2" },
        { prompt: "E°cell is negative. Is K_c more or less than 1?", answer: "Less than 1" },
      ],
      pyqExampleId: "86c53122-0b78-47b2-850d-331069df521e",
      traps: [
        {
          title: "Coefficients become powers in Q",
          body: "2Fe³⁺ in the reaction means [Fe³⁺]² in Q. Leaving out the power is the usual wrong option.",
        },
        {
          title: "2.303 goes with log, not ln",
          body: "\\(\\frac{RT}{nF}\\ln K = \\frac{2.303RT}{nF}\\log K\\). An option with 2.303 AND ln counts the factor twice.",
        },
        {
          title: "n comes from the balanced reaction",
          body: "Count the electrons in the whole reaction, not in one half written for a single ion: two Fe³⁺ ions each taking one electron is n = 2.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetcec-gibbs",
      name: "Gibbs energy of the cell reaction",
      intuition:
        "The electrical work a cell can do is the charge it moves times the push behind it. That work comes from the fall in Gibbs energy of its reaction, so a positive emf means a negative Gibbs energy change: a spontaneous reaction.",
      definition:
        "- \\(\\Delta_r G^{\\circ} = -nFE^{\\circ}_{\\text{cell}}\\), with F = 96,500 C mol\\(^{-1}\\) (one faraday). The answer is in J mol\\(^{-1}\\); divide by 1000 for kJ.\n" +
        "- E° positive gives ΔG° negative: spontaneous. E° negative gives ΔG° positive: not spontaneous as written.\n" +
        "- Also \\(\\Delta_r G^{\\circ} = -2.303RT\\log K_c\\).",
      formula: {
        label: "Gibbs energy and emf",
        latex: "\\Delta_r G^{\\circ} = -nFE^{\\circ}_{\\text{cell}}",
      },
      authoredExample: {
        prompt: "A one-electron cell has E° = 0.46 V. Find ΔG° in kJ mol⁻¹ (F = 96,500 C mol⁻¹).",
        steps: ["\\(\\Delta G^{\\circ} = -1 \\times 96500 \\times 0.46 = -44{,}390\\ \\text{J mol}^{-1} \\approx -44.4\\ \\text{kJ mol}^{-1}\\)."],
        answer: "−44.4 kJ mol⁻¹",
      },
      selfCheckExample: {
        prompt: "A cell reaction has ΔG° = +20 kJ mol⁻¹. Is its E° positive or negative, and is it spontaneous?",
        steps: ["ΔG° = −nFE°: a positive ΔG° needs a negative E°, so the reaction is not spontaneous as written."],
        answer: "Negative; not spontaneous",
      },
      practiceSet: [
        { prompt: "What is the value of one faraday?", answer: "About 96,500 C mol⁻¹" },
        { prompt: "What sign of ΔG° goes with a working galvanic cell?", answer: "Negative" },
        { prompt: "If n doubles with the same E°, what happens to ΔG°?", answer: "It doubles" },
      ],
      pyqExampleId: "b1faa07c-dd16-46c7-9b9f-7674a1899d3b",
      traps: [
        {
          title: "Keep the minus sign",
          body: "A spontaneous cell has a negative ΔG°. The same number with a plus sign is always among the options.",
        },
        {
          title: "Joules into kilojoules",
          body: "nFE gives joules. Options in kJ mol⁻¹ expect the answer divided by 1000.",
        },
      ],
    },
  ],
};
