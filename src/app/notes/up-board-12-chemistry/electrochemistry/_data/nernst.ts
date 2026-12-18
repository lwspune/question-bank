import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_EC_NERNST_NOTE: SubtopicNote = {
  subtopicName: "Nernst Equation",
  title: "Nernst Equation, Gibbs Energy and Equilibrium Constant",
  oneLineDefinition:
    "How the potential of an electrode or a cell changes with concentration, how to calculate the emf of a cell whose solutions are not 1 M, and how E°cell gives the standard Gibbs energy and the equilibrium constant.",
  whyItMatters:
    "13 questions, from every UP Board paper from 2023 to 2026. Most years ask for the emf of a cell with given concentrations: Ni and Cu (2023), Mg and Cu, Cu and Ag (2024), Ni and Ag, Mg and Cu (2026). Others ask you to write the Nernst equation with one use (2023, twice), relate electrode potential to standard electrode potential (2025), or write it for a cell with chromium and cadmium (2026). The Daniell cell's standard Gibbs energy came in 2023, 2024 and 2025, with its equilibrium constant in 2025, and the link between cell potential and Kc in 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcec-nernst",
      name: "The Nernst equation for an electrode and a cell",
      intuition:
        "E° is the potential when everything is at 1 M. Change the concentrations and the potential moves: more reactant ions push the reaction forward and raise the emf, more product ions hold it back and lower it. The Nernst equation measures how far it moves. The shift is only a few hundredths of a volt for a tenfold change, because the concentrations enter through a logarithm.",
      definition:
        "- **For an electrode** \\(\\text{M}^{n+}(aq) + ne^{-} \\rightarrow \\text{M(s)}\\): \\(E_{(\\text{M}^{n+}/\\text{M})} = E^\\circ_{(\\text{M}^{n+}/\\text{M})} - \\dfrac{RT}{nF}\\ln\\dfrac{1}{[\\text{M}^{n+}]}\\). This is the relation between electrode potential and standard electrode potential.\n" +
        "- At 298 K, putting R = 8.314 J K⁻¹ mol⁻¹, F = 96487 C mol⁻¹ and changing ln to log, \\(\\dfrac{2.303RT}{F} = 0.059\\,\\text{V}\\).\n" +
        "- **For a cell** with reaction \\(a\\text{A} + b\\text{B} \\rightarrow c\\text{C} + d\\text{D}\\): \\(E_{cell} = E^\\circ_{cell} - \\dfrac{0.059}{n}\\log\\dfrac{[\\text{C}]^c[\\text{D}]^d}{[\\text{A}]^a[\\text{B}]^b}\\).\n" +
        "- n is the number of electrons transferred in the balanced cell reaction. Pure solids (metals) are left out of the quotient.\n" +
        "- **Uses:** to find the emf of a cell at any concentration, to find an unknown ion concentration from a measured emf, and to find the equilibrium constant of the cell reaction.",
      formula: {
        label: "Nernst equation for a cell at 298 K",
        latex: "E_{cell} = E^\\circ_{cell} - \\frac{0.059}{n}\\log\\frac{[\\text{products}]}{[\\text{reactants}]}",
      },
      authoredExample: {
        prompt:
          "Find the emf at 298 K of the cell \\(\\text{Zn} \\mid \\text{Zn}^{2+}(0.1\\,\\text{M}) \\parallel \\text{Cu}^{2+}(0.01\\,\\text{M}) \\mid \\text{Cu}\\). \\(E^\\circ_{cell} = 1.10\\,\\text{V}\\).",
        steps: [
          "Cell reaction: \\(\\text{Zn} + \\text{Cu}^{2+} \\rightarrow \\text{Zn}^{2+} + \\text{Cu}\\), so n = 2.",
          "\\(E_{cell} = 1.10 - \\dfrac{0.059}{2}\\log\\dfrac{[\\text{Zn}^{2+}]}{[\\text{Cu}^{2+}]} = 1.10 - 0.0295\\log\\dfrac{0.1}{0.01}\\).",
          "\\(\\log 10 = 1\\), so \\(E_{cell} = 1.10 - 0.0295 = 1.0705\\,\\text{V}\\).",
        ],
        answer: "About 1.07 V",
      },
      selfCheckExample: {
        prompt:
          "Find the emf at 298 K of \\(\\text{Fe} \\mid \\text{Fe}^{2+}(0.001\\,\\text{M}) \\parallel \\text{H}^{+}(1\\,\\text{M}) \\mid \\text{H}_2(1\\,\\text{bar}) \\mid \\text{Pt}\\). \\(E^\\circ_{cell} = 0.44\\,\\text{V}\\).",
        steps: [
          "Reaction: \\(\\text{Fe} + 2\\text{H}^{+} \\rightarrow \\text{Fe}^{2+} + \\text{H}_2\\), n = 2; H₂ is at 1 bar, so it counts as 1.",
          "\\(E_{cell} = 0.44 - 0.0295\\log\\dfrac{0.001}{(1)^2} = 0.44 - 0.0295 \\times (-3)\\).",
          "\\(E_{cell} = 0.44 + 0.0885 = 0.5285\\,\\text{V}\\).",
        ],
        answer: "About 0.53 V",
      },
      practiceSet: [
        {
          prompt: "Write the Nernst equation for the cell reaction \\(2\\text{Al(s)} + 3\\text{Ni}^{2+}(aq) \\rightarrow 2\\text{Al}^{3+}(aq) + 3\\text{Ni(s)}\\).",
          answer: "\\(E_{cell} = E^\\circ_{cell} - \\dfrac{0.059}{6}\\log\\dfrac{[\\text{Al}^{3+}]^2}{[\\text{Ni}^{2+}]^3}\\)",
        },
        { prompt: "In a cell both ion concentrations are 1 M. How does Ecell compare with E°cell?", answer: "They are equal, because log 1 = 0" },
        { prompt: "What is the value of 2.303RT/F at 298 K?", answer: "0.059 V" },
      ],
      pyqExampleId: "9a8471ce-b7cf-45d5-a253-7feac4854707",
      traps: [
        {
          title: "Forgetting the powers",
          body: "In Ni + 2Ag⁺ → Ni²⁺ + 2Ag the silver ion concentration is squared in the quotient. Its coefficient becomes a power, even though E° is never multiplied.",
        },
        {
          title: "Turning the quotient upside down",
          body: "Products go on top, reactants below, exactly as in an equilibrium constant. For an anode metal M the ion Mⁿ⁺ is a product.",
        },
        {
          title: "The wrong n",
          body: "n is the number of electrons in the balanced overall reaction. For 2Cr + 3Cd²⁺ → 2Cr³⁺ + 3Cd it is 6, not 2 or 3.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcec-gibbs-k",
      name: "Standard Gibbs energy and equilibrium constant from E°cell",
      intuition:
        "The electrical work a cell can do is the charge it moves times the voltage. That work comes from the fall in Gibbs energy of its reaction, so a positive emf means a negative ΔG and a spontaneous reaction. When the cell runs down to equilibrium its emf becomes zero; putting E = 0 in the Nernst equation ties E° to the equilibrium constant.",
      definition:
        "- \\(\\Delta_r G^\\circ = -nFE^\\circ_{cell}\\), with F = 96487 C mol⁻¹ and n the electrons transferred. The answer comes in J mol⁻¹; divide by 1000 for kJ mol⁻¹.\n" +
        "- E°cell positive means ΔrG° negative: the reaction is spontaneous.\n" +
        "- At equilibrium Ecell = 0, so \\(E^\\circ_{cell} = \\dfrac{2.303RT}{nF}\\log K_c\\), and at 298 K \\(\\log K_c = \\dfrac{nE^\\circ_{cell}}{0.059}\\).\n" +
        "- Also \\(\\Delta_r G^\\circ = -2.303RT\\log K_c\\).",
      formula: {
        label: "Gibbs energy and equilibrium constant at 298 K",
        latex: "\\Delta_r G^\\circ = -nFE^\\circ_{cell}, \\qquad \\log K_c = \\frac{nE^\\circ_{cell}}{0.059}",
      },
      authoredExample: {
        prompt:
          "For \\(\\text{Cu(s)} + 2\\text{Ag}^{+}(aq) \\rightarrow \\text{Cu}^{2+}(aq) + 2\\text{Ag(s)}\\), \\(E^\\circ_{cell} = 0.46\\,\\text{V}\\). Find ΔrG° and Kc at 298 K.",
        steps: [
          "Two electrons are transferred, so n = 2.",
          "\\(\\Delta_r G^\\circ = -2 \\times 96487 \\times 0.46 = -88768\\,\\text{J mol}^{-1} \\approx -88.77\\,\\text{kJ mol}^{-1}\\).",
          "\\(\\log K_c = \\dfrac{2 \\times 0.46}{0.059} = 15.59\\), so \\(K_c = 10^{15.59} \\approx 3.9 \\times 10^{15}\\).",
        ],
        answer: "ΔrG° ≈ −88.77 kJ mol⁻¹; Kc ≈ 3.9 × 10¹⁵",
      },
      selfCheckExample: {
        prompt: "A two-electron cell reaction has E°cell = 0.236 V at 298 K. Find ΔrG° and log Kc.",
        steps: [
          "\\(\\Delta_r G^\\circ = -2 \\times 96487 \\times 0.236 = -45542\\,\\text{J mol}^{-1}\\).",
          "\\(\\log K_c = \\dfrac{2 \\times 0.236}{0.059} = 8.0\\).",
        ],
        answer: "ΔrG° ≈ −45.54 kJ mol⁻¹; log Kc = 8, so Kc = 10⁸",
      },
      practiceSet: [
        { prompt: "E°cell of a reaction is positive. What is the sign of ΔrG°, and is the reaction spontaneous?", answer: "Negative; yes, it is spontaneous" },
        { prompt: "Find Kc at 298 K for a one-electron reaction with E°cell = 0.59 V.", answer: "log Kc = 10, so Kc = 10¹⁰" },
        { prompt: "Find ΔrG° for a one-electron cell reaction with E°cell = 1.00 V.", answer: "About −96.49 kJ mol⁻¹" },
      ],
      pyqExampleId: "169197ad-f66f-472b-af57-d759f1c4d168",
      traps: [
        {
          title: "Dropping the minus sign",
          body: "ΔrG° = −nFE°. A positive emf must give a negative Gibbs energy; a positive answer here is marked wrong however good the arithmetic.",
        },
        {
          title: "Joules and kilojoules",
          body: "nFE comes out in joules per mole. Write −212271 J mol⁻¹ or −212.27 kJ mol⁻¹, never −212271 kJ.",
        },
      ],
    },
  ],
};
